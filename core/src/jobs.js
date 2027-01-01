// Job generation and progression. A "job" is the game's level unit.

import { rand, dist, clamp } from './util.js';
import { C } from './palette.js';
import { t } from './i18n.js';
import { Ped } from './entities.js';
import { PED_COLORS, SKINS } from './palette.js';

const STORY = ['parcel', 'fare', 'hot', 'chain'];
const BASE_PAY = { parcel: 180, fare: 220, hot: 460, chain: 520 };
const TITLES = { parcel: 'jobParcel', fare: 'jobFare', hot: 'jobHot', chain: 'jobChain' };
const ICONS = { parcel: 'box', fare: 'person', hot: 'bolt', chain: 'flag' };
const STORY_MSG = ['juno1', 'juno2', 'juno3', 'juno4'];
const RANDOM_MSG = { parcel: 'junoParcel', fare: 'junoFare', hot: 'junoHot', chain: 'junoChain' };

export class Jobs {
  constructor(game) {
    this.g = game;
    this.world = game.world;
    this.job = null;
    this.field = new Float32Array(this.world.ncols * this.world.nrows);
  }

  /** Path length (world px) between two points over the drivable grid. */
  routeLength(ax, ay, bx, by) {
    this.world.flowField(bx, by, this.field);
    const c = this.world.nearestWalkCell(ax, ay);
    const v = this.field[c];
    if (v >= 1e8) return dist(ax, ay, bx, by) * 1.5;
    return v * 20; // road cells cost 2 per 40px tile
  }

  pickSpot(fromX, fromY, minD, maxD, avoid = []) {
    const spots = this.world.spots;
    let best = null;
    for (let k = 0; k < 60; k++) {
      const s = spots[Math.floor(rand() * spots.length)];
      const d = dist(s.x, s.y, fromX, fromY);
      if (d < minD || d > maxD) continue;
      if (avoid.some((a) => dist(a.x, a.y, s.x, s.y) < 500)) continue;
      best = s;
      break;
    }
    if (!best) {
      // fallback: farthest valid spot within max
      let bd = -1;
      for (const s of spots) {
        const d = dist(s.x, s.y, fromX, fromY);
        if (d <= maxD && d > bd && !avoid.some((a) => dist(a.x, a.y, s.x, s.y) < 300)) {
          bd = d;
          best = s;
        }
      }
    }
    return best || spots[0];
  }

  chooseType() {
    const save = this.g.save.data;
    if (save.storyStep < STORY.length) return STORY[save.storyStep];
    const rank = this.g.rank();
    const pool = ['parcel', 'parcel', 'fare', 'fare', 'fare'];
    if (rank >= 1) pool.push('hot', 'hot');
    if (rank >= 2) pool.push('chain', 'chain');
    // avoid repeating the same type three times in a row
    let type = pool[Math.floor(rand() * pool.length)];
    if (this.last2 && this.last2[0] === type && this.last2[1] === type) type = pool.find((p) => p !== type) || type;
    return type;
  }

  /** Difficulty 0..1 from completed jobs. */
  difficulty() {
    return clamp(this.g.save.data.jobs / 24, 0, 1);
  }

  /** Job offers for free roam: markers around the city that start a job when driven into. */
  makeOffers(n) {
    const p = this.g.player.pos();
    const out = [];
    const rank = this.g.rank();
    const pool = ['parcel', 'fare'];
    if (rank >= 1 || this.g.save.data.storyStep >= 3) pool.push('hot');
    if (rank >= 2 || this.g.save.data.storyStep >= 4) pool.push('chain');
    // shuffle so each batch mixes job types
    for (let k = pool.length - 1; k > 0; k--) {
      const j = Math.floor(rand() * (k + 1));
      [pool[k], pool[j]] = [pool[j], pool[k]];
    }
    for (let k = 0; k < n; k++) {
      const type = pool[k % pool.length];
      const s = this.pickSpot(p.x, p.y, 380, 1250, out);
      out.push({ x: s.x, y: s.y, angle: s.angle, type, icon: ICONS[type], color: type === 'hot' ? C.coral : C.teal });
    }
    return out;
  }

  create(opts = {}) {
    const g = this.g;
    const save = g.save.data;
    const story = !opts.type && save.storyStep < STORY.length;
    const type = opts.type || this.chooseType();
    this.last2 = [this.last2 ? this.last2[1] : null, type];
    const diff = this.difficulty();
    const p = g.player.pos();
    const refSpeed = 215 + diff * 75; // expected average route speed, px/s
    const slack = story ? 22 : 16 - diff * 6;
    const stages = [];
    const pick = opts.at || this.pickSpot(p.x, p.y, 350, story && save.storyStep === 0 ? 700 : 900);
    stages.push({ kind: type === 'fare' ? 'board' : 'pickup', x: pick.x, y: pick.y, angle: pick.angle });
    let legLen = this.routeLength(p.x, p.y, pick.x, pick.y);
    const legs = [legLen];
    const dropMin = story ? 700 : 800 + diff * 300;
    const dropMax = story ? 1200 : 1500 + diff * 700;
    if (type === 'chain') {
      let prev = pick;
      const used = [pick];
      for (let k = 0; k < 3; k++) {
        const s = this.pickSpot(prev.x, prev.y, 520, 1000, used);
        used.push(s);
        stages.push({ kind: 'drop', x: s.x, y: s.y, angle: s.angle, chain: k + 1 });
        legs.push(this.routeLength(prev.x, prev.y, s.x, s.y));
        prev = s;
      }
    } else {
      const s = this.pickSpot(pick.x, pick.y, dropMin, dropMax, [pick]);
      stages.push({ kind: 'drop', x: s.x, y: s.y, angle: s.angle });
      legs.push(this.routeLength(pick.x, pick.y, s.x, s.y));
    }
    const total = legs.reduce((a, b) => a + b, 0);
    let time;
    if (type === 'chain') time = legs[0] / refSpeed + legs[1] / refSpeed + slack;
    else time = total / refSpeed + slack + (type === 'hot' ? 45 : 0) + (type === 'fare' ? 6 : 0);
    const rank = g.rank();
    const pay = Math.round(((BASE_PAY[type] + total * 0.1) * (1 + 0.12 * rank)) / 10) * 10;
    this.job = {
      type,
      title: t(TITLES[type]),
      icon: ICONS[type],
      message: t(story ? STORY_MSG[save.storyStep] : RANDOM_MSG[type]),
      story,
      stages,
      legs,
      refSpeed,
      stage: 0,
      time: Math.ceil(time),
      timeMax: Math.ceil(time),
      pay,
      style: 0,
      comfort: 1,
      passenger: null,
      carried: false,
      extendUsed: false,
      boardTimer: 0,
      done: false,
      lowTimeWarned: false,
    };
    if (type === 'fare') this.spawnPassenger();
    return this.job;
  }

  spawnPassenger() {
    const j = this.job;
    const st = j.stages[0];
    // passenger waits on the sidewalk next to the curb spot
    const nx = -Math.sin(st.angle);
    const ny = Math.cos(st.angle);
    const ped = new Ped(st.x + nx * 20, st.y + ny * 20, PED_COLORS[Math.floor(rand() * PED_COLORS.length)], SKINS[1]);
    ped.state = 'wait';
    ped.keep = true;
    ped.ai = { ring: 0, s: 0, dir: 1, speed: 40, returning: false };
    ped.angle = Math.atan2(-ny, -nx);
    this.g.traffic.peds.push(ped);
    j.passenger = ped;
  }

  current() {
    return this.job;
  }

  stageInfo() {
    const j = this.job;
    if (!j) return null;
    const st = j.stages[j.stage];
    if (!st) return null;
    let text;
    let color = C.teal;
    let icon = j.icon;
    if (j.type === 'parcel') text = st.kind === 'pickup' ? t('objPickParcel') : t('objDropParcel');
    else if (j.type === 'fare') {
      const car = this.g.player.car;
      if (st.kind === 'board') text = j.boardTimer > 0 ? t('objBoarding') : car && car.type === 'bike' ? t('objNeedCar') : car ? t('objStopForFare') : t('objGetCar');
      else text = t('objDropFare');
    } else if (j.type === 'hot') {
      if (st.kind === 'pickup') text = t('objPickHot');
      else if (this.g.heat.stars > 0) {
        text = t('objLoseHeat');
        color = C.coral;
      } else text = t('objDropHot');
    } else if (j.type === 'chain') {
      text = st.kind === 'pickup' ? t('objPickParcel') : t('objChain', { n: st.chain, total: 3 });
    }
    if (st.kind === 'drop') icon = 'flag';
    return { x: st.x, y: st.y, text, color, icon, kind: st.kind };
  }

  /** Per-step job logic. Returns 'complete' | 'timeup' | 'fareleft' | null. */
  update(dt) {
    const j = this.job;
    if (!j || j.done) return null;
    const g = this.g;
    j.time -= dt;
    if (j.time <= 10 && !j.lowTimeWarned) {
      j.lowTimeWarned = true;
      g.ui.toast(t('hurryUp'), 'danger');
    }
    if (j.time <= 10 && j.time > 0) {
      const sec = Math.ceil(j.time);
      if (sec !== j._lastTick) {
        j._lastTick = sec;
        g.audio.tick(sec <= 5);
      }
    }
    if (j.time <= 0) {
      j.time = 0;
      return 'timeup';
    }
    const st = j.stages[j.stage];
    const p = g.player.pos();
    const car = g.player.car;
    const speed = g.player.speed();
    const d = dist(p.x, p.y, st.x, st.y);

    if (st.kind === 'board') {
      const ped = j.passenger;
      if (j.boardTimer > 0) {
        // passenger walks to the car door
        j.boardTimer -= dt;
        if (!car || car.speed > 60) {
          // drove off before they got in: they go back to waiting
          j.boardTimer = 0;
          ped.state = 'wait';
          return null;
        }
        const dx = car.x - ped.x;
        const dy = car.y - ped.y;
        const l = Math.hypot(dx, dy) || 1;
        ped.move((dx / l) * 70, (dy / l) * 70, dt, 10);
        if (l < 26 || j.boardTimer <= 0) {
          ped.state = 'board';
          ped.hidden = true;
          const idx = g.traffic.peds.indexOf(ped);
          if (idx >= 0) g.traffic.peds.splice(idx, 1);
          j.carried = true;
          j.boardTimer = 0;
          g.ui.hideQuickHint();
          g.audio.door();
          this.advance();
        }
        return null;
      }
      if (car && !car.wrecked && car.type !== 'bike' && dist(car.x, car.y, ped.x, ped.y) < 90 && car.speed < 45) {
        j.boardTimer = 2.2;
        ped.state = 'boarding';
      }
      return null;
    }

    const radius = 46;
    if (d < radius) {
      if (st.kind === 'drop' && j.type === 'hot' && g.heat.stars > 0) return null;
      const maxSpeed = st.kind === 'pickup' ? 260 : 150;
      if (speed > maxSpeed) {
        if (!j._slowWarn || g.time - j._slowWarn > 2) {
          j._slowWarn = g.time;
          g.fx.floater(p.x, p.y - 30, '\u25BC', C.mist, 22);
        }
        return null;
      }
      if (j.type === 'fare' && st.kind === 'drop') {
        if (!car) return null;
        if (speed > 60) {
          if (!j._stopWarn || g.time - j._stopWarn > 2) {
            j._stopWarn = g.time;
            g.fx.floater(p.x, p.y - 30, '\u25BC', C.mist, 22);
          }
          return null;
        }
        this.dropPassenger();
      }
      if (st.kind === 'pickup') {
        j.carried = true;
        g.audio.pickup();
        g.fx.ring(st.x, st.y, C.teal, 70);
        g.ui.toast(t('pickedUp'), 'good');
        g.ui.hideQuickHint();
        if (j.type === 'hot') g.heat.add(2.2, true);
      } else if (j.type === 'chain' && j.stage < j.stages.length - 1) {
        g.audio.pickup();
        g.fx.ring(st.x, st.y, C.teal, 70);
        const add = Math.ceil(j.legs[j.stage + 1] / j.refSpeed + 6);
        j.time += add;
        g.ui.toast(`${t('stopReached')}  +${add}s`, 'good');
      }
      return this.advance();
    }
    return null;
  }

  dropPassenger() {
    const j = this.job;
    const car = this.g.player.car;
    const ped = j.passenger;
    if (!ped || !car) return;
    const nx = -Math.sin(car.angle);
    const ny = Math.cos(car.angle);
    ped.x = car.x + nx * 22;
    ped.y = car.y + ny * 22;
    ped.px = ped.x;
    ped.py = ped.y;
    ped.state = 'flee';
    ped.fleeX = car.x;
    ped.fleeY = car.y;
    ped.timer = 1.2;
    ped.keep = false;
    ped.hidden = false;
    this.g.traffic.peds.push(ped);
    this.g.audio.door();
  }

  advance() {
    const j = this.job;
    j.stage++;
    if (j.stage >= j.stages.length) {
      j.done = true;
      return 'complete';
    }
    this.g.refreshRoute(true);
    return null;
  }

  /** Called when the player's car takes a hit (fare comfort). */
  onImpact(strength) {
    const j = this.job;
    if (!j || j.type !== 'fare' || !j.carried || j.done) return null;
    j.comfort = Math.max(0, j.comfort - strength);
    if (strength > 0.04) this.g.ui.toast(t('passengerHurt'), 'warn', 1.2);
    if (j.comfort <= 0) return 'fareleft';
    return null;
  }

  /** Payout breakdown for a finished job. */
  payout() {
    const j = this.job;
    const timeBonus = Math.round(Math.max(0, j.time) * 6);
    const tip = j.type === 'fare' ? Math.round(j.pay * 0.45 * j.comfort) : 0;
    return { pay: j.pay, timeBonus, tip, style: j.style, total: j.pay + timeBonus + tip + j.style };
  }

  clear() {
    const j = this.job;
    if (j && j.passenger) {
      const idx = this.g.traffic.peds.indexOf(j.passenger);
      if (idx >= 0) {
        j.passenger.keep = false;
        if (j.passenger.state === 'wait' || j.passenger.state === 'boarding') {
          // wander off: a short flee hands the ped back to the sidewalk AI
          j.passenger.state = 'flee';
          j.passenger.timer = 0.05;
          j.passenger.fleeX = j.passenger.x + 1;
          j.passenger.fleeY = j.passenger.y;
        }
      }
    }
    this.job = null;
  }
}
