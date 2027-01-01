// Ambient population: civilian traffic, parked cars, pedestrians, police.

import { Car, Ped } from './entities.js';
import { clamp, wrapAngle, rand, dist2, mix } from './util.js';
import { CAR_COLORS, PED_COLORS, SKINS, C } from './palette.js';
import { LANE_OFF, SIDEWALK, ROAD_W } from './world.js';
import { t } from './i18n.js';

const CIV_TYPES = ['sedan', 'sedan', 'sedan', 'hatch', 'hatch', 'coupe', 'van', 'truck', 'bike', 'bike'];
const PARKED_TYPES = ['sedan', 'sedan', 'hatch', 'hatch', 'coupe', 'van', 'bike'];
// Box trucks carry fleet liveries; everything else uses the civilian paint set.
const TRUCK_COLORS = [mix(C.mist, C.slate, 0.2), mix(C.amber, C.ink, 0.35), mix(C.teal, C.ink, 0.4)];

// Signal cycle (seconds): north-south green, amber, then east-west green, amber.
const SIG_GREEN = 7.5;
const SIG_AMBER = 2;
const SIG_CYCLE = (SIG_GREEN + SIG_AMBER) * 2;

/** Dispatch tuning per heat level (index = stars). */
const DISPATCH = [
  { units: 0, gap: 0 },
  { units: 1, gap: 4 },
  { units: 2, gap: 3.2 },
  { units: 3, gap: 2.6 },
  { units: 4, gap: 2 },
  { units: 5, gap: 1.5 },
];

export class Traffic {
  constructor(game) {
    this.g = game;
    this.world = game.world;
    this.cars = [];
    this.peds = [];
    this.civTarget = 16;
    this.pedTarget = 26;
    this.spawnTimer = 0;
    this.policeTimer = 0;
    this.flowTimer = 0;
    this.flow = new Float32Array(this.world.ncols * this.world.nrows);
    this.flowValid = false;
    this.patrolTimer = 6;
    this.blockTimer = 12;
    this.backupUntil = 0;
    // traffic signals on every junction where three or more roads meet
    this.signals = [];
    for (const n of this.world.nodes) {
      if (n.links.length < 3) continue;
      n.signal = { offset: ((n.c * 3 + n.r * 5) % 4) * (SIG_CYCLE / 4) };
      this.signals.push(n);
    }
    this.rings = this.world.blocks.map((b) => {
      const x = b.x + 12;
      const y = b.y + 12;
      const w = b.w - 24;
      const h = b.h - 24;
      return { x, y, w, h, per: 2 * (w + h) };
    });
  }

  reset() {
    this.cars.length = 0;
    this.peds.length = 0;
    for (const s of this.world.parkingSpots) s.car = null;
    this.flowValid = false;
  }

  // ------------------------------------------------------------------ helpers
  viewRect(margin) {
    const v = this.g.camera.view;
    return { x0: v.x0 - margin, y0: v.y0 - margin, x1: v.x1 + margin, y1: v.y1 + margin };
  }

  inView(x, y, margin = 60) {
    const v = this.g.camera.view;
    return x > v.x0 - margin && x < v.x1 + margin && y > v.y0 - margin && y < v.y1 + margin;
  }

  focus() {
    return this.g.focusPoint();
  }

  ringPoint(ring, s) {
    s = ((s % ring.per) + ring.per) % ring.per;
    if (s < ring.w) return { x: ring.x + s, y: ring.y };
    s -= ring.w;
    if (s < ring.h) return { x: ring.x + ring.w, y: ring.y + s };
    s -= ring.h;
    if (s < ring.w) return { x: ring.x + ring.w - s, y: ring.y + ring.h };
    s -= ring.w;
    return { x: ring.x, y: ring.y + ring.h - s };
  }

  ringNearest(ring, x, y) {
    // param of nearest point on rectangle perimeter
    const cx = clamp(x, ring.x, ring.x + ring.w);
    const cy = clamp(y, ring.y, ring.y + ring.h);
    const dl = Math.abs(cx - ring.x);
    const dr = Math.abs(ring.x + ring.w - cx);
    const dt = Math.abs(cy - ring.y);
    const db = Math.abs(ring.y + ring.h - cy);
    const m = Math.min(dl, dr, dt, db);
    if (m === dt) return cx - ring.x;
    if (m === dr) return ring.w + (cy - ring.y);
    if (m === db) return ring.w + ring.h + (ring.x + ring.w - cx);
    return 2 * ring.w + ring.h + (ring.y + ring.h - cy);
  }

  laneAt(fromId, toId, t) {
    const a = this.world.nodes[fromId];
    const b = this.world.nodes[toId];
    const len = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    const dx = (b.x - a.x) / len;
    const dy = (b.y - a.y) / len;
    return { x: a.x + dx * t - dy * LANE_OFF, y: a.y + dy * t + dx * LANE_OFF, dx, dy, len };
  }

  chooseNext(fromId, toId) {
    const node = this.world.nodes[toId];
    const options = node.links.filter((id) => id !== fromId);
    if (options.length === 0) return fromId;
    const a = this.world.nodes[fromId];
    const dirx = Math.sign(node.x - a.x);
    const diry = Math.sign(node.y - a.y);
    const weights = options.map((id) => {
      const n = this.world.nodes[id];
      const straight = Math.sign(n.x - node.x) === dirx && Math.sign(n.y - node.y) === diry;
      return straight ? 2.2 : 1;
    });
    let total = weights.reduce((s, w) => s + w, 0);
    let pick = rand() * total;
    for (let k = 0; k < options.length; k++) {
      pick -= weights[k];
      if (pick <= 0) return options[k];
    }
    return options[0];
  }

  // ------------------------------------------------------------------ spawning
  spawnCivilian(force = false) {
    const f = this.focus();
    const segs = this.world.segments;
    for (let attempt = 0; attempt < 12; attempt++) {
      const seg = segs[Math.floor(rand() * segs.length)];
      const forward = rand() < 0.5;
      const from = forward ? seg.a : seg.b;
      const to = forward ? seg.b : seg.a;
      const lane = this.laneAt(from, to, 0);
      const t = rand.range(60, lane.len - 60);
      const p = this.laneAt(from, to, t);
      const d2 = dist2(p.x, p.y, f.x, f.y);
      if (d2 < 600 * 600 || d2 > 1350 * 1350) continue;
      if (!force && this.inView(p.x, p.y, 120)) continue;
      if (this.cars.some((c) => dist2(c.x, c.y, p.x, p.y) < 90 * 90)) continue;
      const type = rand.pick(CIV_TYPES);
      const car = new Car(type, p.x, p.y, Math.atan2(p.dy, p.dx), this.paintFor(type));
      const cruise = type === 'truck' ? rand.range(140, 170) : type === 'bike' ? rand.range(200, 250) : rand.range(165, 230);
      car.vx = p.dx * cruise * 0.6;
      car.vy = p.dy * cruise * 0.6;
      car.ai = { kind: 'civ', from, to, next: this.chooseNext(from, to), cruise, wait: 0, stuck: 0, spook: 0, honk: 0, ignore: 0, reverse: 0 };
      car.driver = 'ai';
      this.cars.push(car);
      return car;
    }
    return null;
  }

  paintFor(type) {
    return type === 'truck' ? rand.pick(TRUCK_COLORS) : rand.pick(CAR_COLORS);
  }

  // ------------------------------------------------------------------ signals
  /** 'go' | 'amber' | 'stop' for traffic entering `node` along a horizontal or vertical road. */
  lightState(node, horizontal, time = this.g.simTime || 0) {
    if (!node.signal) return 'go';
    const ph = (((time + node.signal.offset) % SIG_CYCLE) + SIG_CYCLE) % SIG_CYCLE;
    const half = SIG_GREEN + SIG_AMBER;
    const mine = horizontal ? ph >= half : ph < half; // NS runs first in each cycle
    if (!mine) return 'stop';
    const local = horizontal ? ph - half : ph;
    return local < SIG_GREEN ? 'go' : 'amber';
  }

  /** True if a working, non-leaving unit can see this point (used for witnessed crimes). */
  policeWitness(x, y, range = 520) {
    for (const c of this.cars) {
      if (!c.isPolice || c.wrecked || (c.ai && c.ai.leaving)) continue;
      if (dist2(c.x, c.y, x, y) < range * range && this.world.lineOfSight(c.x, c.y, x, y)) return true;
    }
    return false;
  }

  /** A cruiser went down: dispatch sends one more unit for a while. */
  requestBackup() {
    const now = this.g.simTime || 0;
    if (this.backupUntil > now) return;
    this.backupUntil = now + 20;
    this.policeTimer = 0;
    this.g.ui.toast(t('backup'), 'danger', 1.6);
  }

  spawnPolice() {
    const f = this.focus();
    const segs = this.world.segments;
    let best = null;
    for (let attempt = 0; attempt < 24; attempt++) {
      const seg = segs[Math.floor(rand() * segs.length)];
      const forward = rand() < 0.5;
      const from = forward ? seg.a : seg.b;
      const to = forward ? seg.b : seg.a;
      const p = this.laneAt(from, to, this.laneAt(from, to, 0).len * 0.5);
      const d2 = dist2(p.x, p.y, f.x, f.y);
      if (d2 < 650 * 650 || d2 > 1150 * 1150) continue;
      if (this.inView(p.x, p.y, 80)) continue;
      if (this.cars.some((c) => dist2(c.x, c.y, p.x, p.y) < 100 * 100)) continue;
      best = { p, from, to };
      break;
    }
    if (!best) return null;
    const { p, from, to } = best;
    const car = new Car('police', p.x, p.y, Math.atan2(p.dy, p.dx), C.mist);
    car.ai = { kind: 'police', from, to, next: this.chooseNext(from, to), cruise: 200, wait: 0, stuck: 0, reverse: 0, revSteer: 0, leaving: false, lost: 0 };
    car.driver = 'ai';
    this.cars.push(car);
    return car;
  }

  spawnPeds() {
    const f = this.focus();
    let count = this.peds.length;
    let guard = 0;
    while (count < this.pedTarget && guard++ < 20) {
      const k = Math.floor(rand() * this.rings.length);
      const ring = this.rings[k];
      const blk = this.world.blocks[k];
      const s = rand() * ring.per;
      const p = this.ringPoint(ring, s);
      const d2 = dist2(p.x, p.y, f.x, f.y);
      if (d2 > 1000 * 1000 || d2 < 300 * 300) continue;
      if (this.inView(p.x, p.y, 30) && this.g.time > 1) continue;
      if (blk.type === 'yard') continue;
      this.addPed(p.x, p.y, k, s);
      count++;
    }
  }

  addPed(x, y, ringIdx, s) {
    const ped = new Ped(x, y, rand.pick(PED_COLORS), rand.pick(SKINS));
    ped.ai = { ring: ringIdx, s, dir: rand() < 0.5 ? 1 : -1, speed: rand.range(34, 50), returning: false };
    this.peds.push(ped);
    return ped;
  }

  /** Populate the area near the player at the start of a session. */
  prime() {
    for (let k = 0; k < this.civTarget; k++) this.spawnCivilian(true);
    // a few close-by cars so the street feels alive immediately
    const f = this.focus();
    const segs = this.world.segments;
    let added = 0;
    for (let k = 0; k < 200 && added < 5; k++) {
      const seg = segs[Math.floor(rand() * segs.length)];
      const forward = rand() < 0.5;
      const from = forward ? seg.a : seg.b;
      const to = forward ? seg.b : seg.a;
      const len = this.laneAt(from, to, 0).len;
      const p = this.laneAt(from, to, rand.range(60, len - 60));
      const d = Math.sqrt(dist2(p.x, p.y, f.x, f.y));
      if (d < 260 || d > 650) continue;
      if (this.cars.some((c) => dist2(c.x, c.y, p.x, p.y) < 100 * 100)) continue;
      const type = rand.pick(CIV_TYPES);
      const car = new Car(type, p.x, p.y, Math.atan2(p.dy, p.dx), this.paintFor(type));
      car.ai = { kind: 'civ', from, to, next: this.chooseNext(from, to), cruise: type === 'truck' ? 150 : rand.range(165, 230), wait: 0, stuck: 0, spook: 0, honk: 0, ignore: 0, reverse: 0 };
      this.cars.push(car);
      added++;
    }
    this.pedTarget = 26;
    for (let k = 0; k < 40; k++) this.spawnPeds();
  }

  updateParked() {
    const f = this.focus();
    for (const s of this.world.parkingSpots) {
      const d2 = dist2(s.x, s.y, f.x, f.y);
      if (!s.car && d2 < 950 * 950 && !this.inView(s.x, s.y, 40)) {
        if (s.roll === undefined) s.roll = rand();
        if (s.roll < 0.5) {
          const type = rand.pick(PARKED_TYPES);
          const car = new Car(type, s.x, s.y, s.angle + (rand() < 0.5 ? 0 : Math.PI), this.paintFor(type));
          car.driver = null;
          car.parkedSpot = s;
          s.car = car;
          this.cars.push(car);
        }
      } else if (s.car && d2 > 1500 * 1500) {
        s.roll = undefined;
      }
    }
  }

  // ------------------------------------------------------------------ update
  update(dt) {
    const g = this.g;
    const f = this.focus();
    const stars = g.heat.stars;

    // population control
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 0.35;
      const civ = this.cars.filter((c) => c.ai && c.ai.kind === 'civ').length;
      if (civ < this.civTarget) this.spawnCivilian();
      this.spawnPeds();
      this.updateParked();
      // despawn far entities
      for (let k = this.cars.length - 1; k >= 0; k--) {
        const c = this.cars[k];
        if (c === g.player.car || c.keep) continue;
        const d2 = dist2(c.x, c.y, f.x, f.y);
        const limit = c.isPolice ? 1700 : 1500;
        if (d2 > limit * limit && !this.inView(c.x, c.y, 100)) {
          if (c.parkedSpot) c.parkedSpot.car = null;
          this.cars.splice(k, 1);
        }
      }
      for (let k = this.peds.length - 1; k >= 0; k--) {
        const p = this.peds[k];
        if (p.keep) continue;
        if (dist2(p.x, p.y, f.x, f.y) > 1300 * 1300 && !this.inView(p.x, p.y, 60)) this.peds.splice(k, 1);
      }
    }

    // police dispatch: pursuers scale with heat, plus backup after a cruiser goes down
    const d = DISPATCH[Math.min(5, stars)];
    const backup = stars > 0 && this.backupUntil > (g.simTime || 0) ? 1 : 0;
    const wanted = d.units + backup;
    const pursuers = this.cars.filter((c) => c.isPolice && !c.wrecked && !c.ai.leaving && !c.ai.patrol && !c.ai.block);
    this.policeTimer -= dt;
    if (stars > 0 && pursuers.length < wanted && this.policeTimer <= 0) {
      if (this.spawnPolice()) this.policeTimer = d.gap;
      else this.policeTimer = 0.5;
    }
    if (stars === 0) {
      for (const p of pursuers) p.ai.leaving = true;
    } else {
      // any patrol unit joins the chase once the heat is on
      for (const c of this.cars) if (c.isPolice && c.ai && c.ai.patrol) this.toPursuit(c);
      if (pursuers.length > wanted + 1) pursuers[pursuers.length - 1].ai.leaving = true;
    }
    // one quiet patrol car cruises the streets while the heat is off
    if (stars === 0 && g.state === 'playing') {
      this.patrolTimer -= dt;
      const patrols = this.cars.filter((c) => c.isPolice && c.ai && c.ai.patrol && !c.wrecked).length;
      if (patrols < 1 && this.patrolTimer <= 0) {
        const c = this.spawnPolice();
        this.patrolTimer = c ? 8 : 0.6;
        if (c) Object.assign(c.ai, { patrol: true, kind: 'police', cruise: 185, spook: 0, honk: 0, ignore: 0 });
      }
    }
    // roadblocks at four stars and up, placed on the player's way
    if (stars >= 4 && g.state === 'playing') {
      this.blockTimer -= dt;
      if (this.blockTimer <= 0) this.blockTimer = this.placeRoadblock() ? 24 : 3;
    } else this.blockTimer = Math.min(this.blockTimer, 8);

    // shared flow field toward where the police think the player is
    this.flowTimer -= dt;
    if (stars > 0 && this.flowTimer <= 0) {
      this.flowTimer = 0.5;
      const k = g.heat.known || f;
      this.world.flowField(k.x, k.y, this.flow);
      this.flowValid = true;
    }

    for (const car of this.cars) {
      if (car === g.player.car || !car.ai || car.driver !== 'ai') {
        if (car.driver === null && car !== g.player.car) {
          car.throttle = 0;
          car.steer = 0;
          car.handbrake = car.speed < 20;
        }
        continue;
      }
      if (car.wrecked) {
        car.throttle = 0;
        car.steer = 0;
        continue;
      }
      if (car.ai.kind === 'police') this.drivePolice(car, dt);
      else this.driveCivilian(car, dt);
    }

    for (const p of this.peds) this.updatePed(p, dt);
  }

  blockingAhead(car, range) {
    const c = Math.cos(car.angle);
    const s = Math.sin(car.angle);
    let nearest = Infinity;
    let who = null;
    const check = (x, y, rad, ent) => {
      const dx = x - car.x;
      const dy = y - car.y;
      const fwd = dx * c + dy * s;
      if (fwd <= 0 || fwd > range) return;
      const lat = -dx * s + dy * c;
      if (Math.abs(lat) > car.wid / 2 + rad + 4) return;
      if (fwd < nearest) {
        nearest = fwd;
        who = ent;
      }
    };
    for (const o of this.cars) {
      if (o === car) continue;
      if (Math.abs(o.x - car.x) > range + 40 || Math.abs(o.y - car.y) > range + 40) continue;
      check(o.x, o.y, o.wid / 2, o);
    }
    for (const p of this.peds) {
      if (p.state === 'board') continue;
      if (Math.abs(p.x - car.x) > range || Math.abs(p.y - car.y) > range) continue;
      check(p.x, p.y, p.r + 4, p);
    }
    const pl = this.g.player;
    if (!pl.car) check(pl.ped.x, pl.ped.y, pl.ped.r + 6, pl.ped);
    return { dist: nearest, who };
  }

  followLane(car, dt) {
    const ai = car.ai;
    const lane = this.laneAt(ai.from, ai.to, 0);
    // projection along lane
    const a = this.world.nodes[ai.from];
    const t = (car.x - a.x) * lane.dx + (car.y - a.y) * lane.dy;
    const look = 46 + car.speed * 0.26;
    let target;
    if (t + look < lane.len - 28) {
      target = this.laneAt(ai.from, ai.to, t + look);
    } else {
      const over = t + look - (lane.len - 28);
      target = this.laneAt(ai.to, ai.next, 28 + over * 0.9);
    }
    if (t > lane.len - 18) {
      ai.from = ai.to;
      ai.to = ai.next;
      ai.next = this.chooseNext(ai.from, ai.to);
    }
    // is the upcoming node a turn?
    const nb = this.world.nodes[ai.next];
    const nt = this.world.nodes[ai.to];
    const turnDot = ((nb.x - nt.x) * lane.dx + (nb.y - nt.y) * lane.dy) / (Math.abs(nb.x - nt.x) + Math.abs(nb.y - nt.y) || 1);
    const remain = lane.len - t;
    return { target, remain, turning: turnDot < 0.5, lane };
  }

  steerToward(car, tx, ty, targetSpeed, dt) {
    const ang = Math.atan2(ty - car.y, tx - car.x);
    const diff = wrapAngle(ang - car.angle);
    car.steer = clamp(diff * 2.4, -1, 1);
    const v = car.fwdSpeed;
    if (v < targetSpeed - 10) car.throttle = clamp((targetSpeed - v) / 80, 0.25, 1);
    else if (v > targetSpeed + 25) car.throttle = -clamp((v - targetSpeed) / 160, 0.2, 1);
    else car.throttle = 0;
    void dt;
  }

  driveCivilian(car, dt) {
    const ai = car.ai;
    if (ai.reverse > 0) {
      ai.reverse -= dt;
      car.throttle = -0.7;
      car.steer = ai.revSteer || 0;
      car.handbrake = false;
      return;
    }
    const { target, remain, turning, lane } = this.followLane(car, dt);
    let speed = ai.cruise * (ai.spook > 0 ? 1.5 : 1);
    if (ai.spook > 0) ai.spook -= dt;
    if (turning && remain < 140) speed = Math.min(speed, 105);
    // traffic signals: stop at the line on red, and on amber unless too close to stop
    ai.atLight = false;
    const node = this.world.nodes[ai.to];
    if (node.signal && ai.spook <= 0) {
      const st = this.lightState(node, lane.dx !== 0);
      const toLine = remain - (ROAD_W / 2 + 14);
      const canStop = toLine > car.speed * car.speed / (2 * car.spec.brake * 0.55) - 4;
      if (toLine > -6 && (st === 'stop' || (st === 'amber' && canStop))) {
        speed = Math.min(speed, Math.max(0, toLine * 1.7));
        ai.atLight = toLine < 60;
      }
    }
    if (ai.ignore > 0) ai.ignore -= dt;
    const ahead = this.blockingAhead(car, 34 + car.speed * 0.5);
    ai.queued = false;
    if (ahead.who && ai.ignore <= 0) {
      const ahAi = ahead.who.ai;
      const waitingInLine = !!(ahAi && (ahAi.atLight || ahAi.queued));
      ai.queued = waitingInLine && car.speed < 25;
      const gap = ahead.dist - car.len / 2 - 14;
      const otherSpeed = ahead.who.fwdSpeed !== undefined ? Math.max(0, ahead.who.fwdSpeed) : 0;
      speed = Math.min(speed, gap <= 0 ? 0 : Math.max(0, Math.min(otherSpeed, gap * 2.2)));
      if (car.speed < 15) {
        ai.wait += dt;
        if (ahead.who === this.g.player.car || ahead.who === this.g.player.ped) {
          ai.honk -= dt;
          if (ai.honk <= 0 && ai.wait > 1.4) {
            ai.honk = rand.range(2.5, 4.5);
            this.g.audio.horn(car.x, car.y, 0.5);
          }
        }
        if (ai.wait > 3 && !(ahead.who instanceof Ped) && !waitingInLine) {
          ai.ignore = 1.6;
          ai.wait = 0;
        }
      }
    } else {
      ai.wait = Math.max(0, ai.wait - dt);
    }
    car.handbrake = false;
    this.steerToward(car, target.x, target.y, speed, dt);
    // stuck against geometry (e.g. pushed onto a sidewalk)
    if (car.throttle > 0.2 && car.speed < 8 && !ai.atLight && !ai.queued) {
      ai.stuck += dt;
      if (ai.stuck > 2.2) {
        ai.stuck = 0;
        ai.reverse = 0.9;
        ai.revSteer = -car.steer;
      }
    } else ai.stuck = Math.max(0, ai.stuck - dt);
  }

  toPursuit(car) {
    car.ai.patrol = false;
    car.ai.searching = false;
    car.siren = true;
  }

  /** Two cruisers parked across a junction approach the player is heading for. */
  placeRoadblock() {
    const g = this.g;
    const pl = g.player;
    const p = pl.pos();
    const v = pl.vel();
    const sp = Math.hypot(v.x, v.y);
    const hx = sp > 40 ? v.x / sp : Math.cos(pl.heading());
    const hy = sp > 40 ? v.y / sp : Math.sin(pl.heading());
    const ahead = { x: p.x + hx * 620, y: p.y + hy * 620 };
    const n = this.world.nearestNode(ahead.x, ahead.y);
    if (!n || dist2(n.x, n.y, p.x, p.y) < 420 * 420) return false;
    // block the approach that faces the player
    let best = null;
    let bd = -Infinity;
    for (const id of n.links) {
      const o = this.world.nodes[id];
      const dx = Math.sign(o.x - n.x);
      const dy = Math.sign(o.y - n.y);
      const score = dx * (p.x - n.x) + dy * (p.y - n.y);
      if (score > bd) {
        bd = score;
        best = { dx, dy };
      }
    }
    if (!best) return false;
    const off = ROAD_W / 2 + 34;
    const cx = n.x + best.dx * off;
    const cy = n.y + best.dy * off;
    if (this.inView(cx, cy, 40)) return false;
    const px = -best.dy;
    const py = best.dx;
    const ang = Math.atan2(py, px);
    const placed = [];
    for (const k of [-1, 1]) {
      const x = cx + px * k * 21;
      const y = cy + py * k * 21;
      if (this.cars.some((c) => dist2(c.x, c.y, x, y) < 40 * 40)) continue;
      const car = new Car('police', x, y, ang + k * 0.35 + Math.PI / 2 - Math.PI / 2, C.mist);
      car.ai = { kind: 'police', block: true, life: 45, from: n.id, to: n.links[0], next: n.links[0], cruise: 200, wait: 0, stuck: 0, reverse: 0, revSteer: 0, leaving: false, lost: 0 };
      car.driver = 'ai';
      car.siren = true;
      this.cars.push(car);
      placed.push(car);
    }
    if (placed.length) g.ui.toast(t('roadblock'), 'danger', 1.8);
    return placed.length > 0;
  }

  drivePolice(car, dt) {
    const ai = car.ai;
    const g = this.g;
    const pl = g.player;
    if (ai.patrol) {
      car.siren = false;
      this.driveCivilian(car, dt);
      return;
    }
    if (ai.block) {
      car.siren = true;
      car.throttle = 0;
      car.steer = 0;
      car.handbrake = true;
      ai.life -= dt;
      const p = pl.pos();
      const far = dist2(car.x, car.y, p.x, p.y) > 1500 * 1500;
      if (ai.life <= 0 || far || g.heat.stars < 3) {
        ai.block = false;
        ai.leaving = g.heat.stars === 0 || far;
        car.handbrake = false;
      }
      return;
    }
    car.siren = !ai.leaving;
    if (ai.reverse > 0) {
      ai.reverse -= dt;
      car.throttle = -0.8;
      car.steer = ai.revSteer;
      car.handbrake = false;
      return;
    }
    if (ai.leaving) {
      if (!ai.anchored) this.anchorToRoad(car);
      const { target } = this.followLane(car, dt);
      car.handbrake = false;
      this.steerToward(car, target.x, target.y, 200, dt);
      return;
    }
    const p = pl.pos();
    const pv = pl.vel();
    const d = Math.hypot(p.x - car.x, p.y - car.y);
    const lead = clamp(d / 500, 0, 0.8);
    let tx = p.x + pv.x * lead;
    let ty = p.y + pv.y * lead;
    const los = d < 520 && this.world.lineOfSight(car.x, car.y, p.x, p.y);
    // lost sight: drive to the last known position, then sweep the nearby streets
    const known = g.heat.known;
    if (!los && known && !g.heat.seen) {
      if (!ai.searching && dist2(car.x, car.y, known.x, known.y) < 140 * 140) {
        ai.searching = true;
        ai.anchored = false;
      }
      if (ai.searching) {
        if (!ai.anchored) this.anchorToRoad(car);
        const { target } = this.followLane(car, dt);
        car.handbrake = false;
        this.steerToward(car, target.x, target.y, 230, dt);
        return;
      }
    } else if (los) ai.searching = false;
    if (!los && this.flowValid) {
      const path = this.world.tracePath(this.flow, car.x, car.y, 4);
      const pt = path[path.length - 1];
      if (pt) {
        tx = pt.x;
        ty = pt.y;
      }
    }
    const stars = g.heat.stars;
    const maxV = car.spec.maxSpeed * (0.8 + 0.05 * stars);
    let speed = maxV;
    if (los && d < 140) speed = Math.max(140, pl.speed() + 60);
    if (!pl.car && d < 120) speed = 0; // stop and step out rather than running the suspect over
    // slow for sharp turns along the path
    const diff = Math.abs(wrapAngle(Math.atan2(ty - car.y, tx - car.x) - car.angle));
    if (diff > 1.1 && !los) speed = Math.min(speed, 160);
    car.handbrake = diff > 1.4 && car.speed > 200;
    this.steerToward(car, tx, ty, speed, dt);
    if (car.throttle > 0.2 && car.speed < 12) {
      ai.stuck += dt;
      if (ai.stuck > 1.1) {
        ai.stuck = 0;
        ai.reverse = 0.85;
        ai.revSteer = -Math.sign(wrapAngle(Math.atan2(ty - car.y, tx - car.x) - car.angle)) || 1;
      }
    } else ai.stuck = Math.max(0, ai.stuck - dt * 0.5);
    // rubber band: units far behind and off-screen get re-dispatched
    if (d > 1200 && !this.inView(car.x, car.y, 120)) {
      ai.lost += dt;
      if (ai.lost > 3) {
        car.ai.leaving = true;
      }
    } else ai.lost = 0;
  }

  /** Re-attach a car that left its lane (e.g. after a chase) to the nearest road segment. */
  anchorToRoad(car) {
    const n = this.world.nearestNode(car.x, car.y);
    const fx = Math.cos(car.angle);
    const fy = Math.sin(car.angle);
    let best = n.links[0];
    let bd = -Infinity;
    for (const id of n.links) {
      const o = this.world.nodes[id];
      const l = Math.hypot(o.x - n.x, o.y - n.y) || 1;
      const d = ((o.x - n.x) * fx + (o.y - n.y) * fy) / l;
      if (d > bd) {
        bd = d;
        best = id;
      }
    }
    car.ai.from = n.id;
    car.ai.to = best;
    car.ai.next = this.chooseNext(n.id, best);
    car.ai.anchored = true;
  }

  updatePed(p, dt) {
    const ai = p.ai;
    if (!ai) return;
    p.timer -= dt;
    if (p.state === 'down') {
      p.move(0, 0, dt, 3);
      this.world.resolveCircle(p, p.r);
      if (p.timer <= 0 && p.keep) {
        p.state = 'wait'; // a job passenger picks themselves up and keeps waiting
        return;
      }
      if (p.timer <= 0) {
        p.state = 'flee';
        p.timer = 2.5;
        p.fleeX = p.x - p.vx;
        p.fleeY = p.y - p.vy;
      }
      return;
    }
    if (p.state === 'board' || p.state === 'wait' || p.state === 'boarding') {
      return; // controlled by jobs
    }
    // threat detection: fast cars nearby, police chase, player horn
    const pl = this.g.player;
    const threat = pl.car && pl.car.speed > 160 ? pl.car : null;
    if (threat) {
      const d2 = dist2(threat.x, threat.y, p.x, p.y);
      if (d2 < 90 * 90 && p.state !== 'flee') {
        p.state = 'flee';
        p.timer = 1.8;
        p.fleeX = threat.x;
        p.fleeY = threat.y;
      }
    }
    if (p.state === 'flee') {
      let dx = p.x - p.fleeX;
      let dy = p.y - p.fleeY;
      const l = Math.hypot(dx, dy) || 1;
      p.move((dx / l) * 130, (dy / l) * 130, dt, 8);
      this.world.resolveCircle(p, p.r);
      if (p.timer <= 0) {
        p.state = 'walk';
        ai.returning = true;
        // join the nearest ring
        let best = ai.ring;
        let bd = Infinity;
        for (let k = 0; k < this.rings.length; k++) {
          const r = this.rings[k];
          const cx = clamp(p.x, r.x, r.x + r.w);
          const cy = clamp(p.y, r.y, r.y + r.h);
          const d = dist2(cx, cy, p.x, p.y);
          if (d < bd) {
            bd = d;
            best = k;
          }
        }
        ai.ring = best;
        ai.s = this.ringNearest(this.rings[best], p.x, p.y);
      }
      return;
    }
    // walk along the block ring
    const ring = this.rings[ai.ring];
    if (ai.returning) {
      const tgt = this.ringPoint(ring, ai.s);
      const dx = tgt.x - p.x;
      const dy = tgt.y - p.y;
      const l = Math.hypot(dx, dy);
      if (l < 6) ai.returning = false;
      else p.move((dx / l) * ai.speed * 1.4, (dy / l) * ai.speed * 1.4, dt);
      this.world.resolveCircle(p, p.r);
      return;
    }
    ai.s += ai.dir * ai.speed * dt;
    const tgt = this.ringPoint(ring, ai.s + ai.dir * 10);
    const dx = tgt.x - p.x;
    const dy = tgt.y - p.y;
    const l = Math.hypot(dx, dy) || 1;
    if (l > 40) {
      ai.returning = true;
      ai.s = this.ringNearest(ring, p.x, p.y);
    }
    p.move((dx / l) * ai.speed, (dy / l) * ai.speed, dt, 6);
  }

  /** Spook peds and civilian drivers around a point (horn, crash). */
  alarm(x, y, radius) {
    for (const p of this.peds) {
      if (p.state === 'walk' && dist2(p.x, p.y, x, y) < radius * radius) {
        p.state = 'flee';
        p.timer = 1.6 + rand() * 0.8;
        p.fleeX = x;
        p.fleeY = y;
      }
    }
    for (const c of this.cars) {
      if (c.ai && c.ai.kind === 'civ' && dist2(c.x, c.y, x, y) < radius * radius) c.ai.spook = 3;
    }
  }

  /** Distance to the nearest unit with its siren running (drives the siren audio). */
  nearestSirenDist(x, y) {
    let best = Infinity;
    for (const c of this.cars) {
      if (!c.isPolice || c.wrecked || !c.siren || (c.ai && c.ai.leaving)) continue;
      best = Math.min(best, Math.hypot(c.x - x, c.y - y));
    }
    return best;
  }

  nearestPoliceDist(x, y) {
    let best = Infinity;
    for (const c of this.cars) {
      if (!c.isPolice || c.wrecked || c.ai.leaving) continue;
      best = Math.min(best, Math.hypot(c.x - x, c.y - y));
    }
    return best;
  }
}

export { SIDEWALK };
