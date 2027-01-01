// Dynamic scene for the WebGL renderer: vehicles, pedestrians, job markers,
// the GPS route ribbon and tyre marks. Meshes are pooled and reused.

import {
  Group, Mesh, InstancedMesh, Object3D, MeshLambertMaterial, MeshBasicMaterial, PlaneGeometry, BufferGeometry, BufferAttribute,
  AdditiveBlending, DoubleSide, GreaterDepth, Color, Sprite, SpriteMaterial, ShaderMaterial, DynamicDrawUsage, BoxGeometry,
} from 'three';
import { C } from '../palette.js';
import { mix, lerp, TAU } from '../util.js';
import { GeoBuilder, lin, scale3, mix3, UP, S } from './geo.js';
import { glowTexture, beamTexture, shadowTexture, markerRingTexture, ringTexture, tagPinTexture } from './textures.js';

const HEIGHT = { coupe: 11, sedan: 12.5, hatch: 13.5, van: 18, police: 13, truck: 24, bike: 10 };

export class Actors {
  constructor(painter, root) {
    this.painter = painter;
    this.root = root;
    this.bodyMat = new MeshLambertMaterial({ vertexColors: true });
    this.lightMat = new MeshBasicMaterial({ vertexColors: true });
    this.carGeo = new Map();
    this.lightGeo = new Map();
    this.pool = new Map(); // key -> [mesh group]
    this.live = new Map(); // entity -> group
    this.seen = new Set();
    const planeXZ = () => {
      const g = new PlaneGeometry(1, 1);
      g.rotateX(-Math.PI / 2);
      return g;
    };
    this.plane = planeXZ();
    this.beamGeo = planeXZ();
    this.beamGeo.translate(0.5, 0, 0);
    this.beamMat = new MeshBasicMaterial({ map: beamTexture(), transparent: true, depthWrite: false, blending: AdditiveBlending });
    this.beamMatDim = this.beamMat.clone();
    this.beamMatDim.opacity = 0.55;
    this.shadowMat = new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.75 });
    this.coralGlow = new MeshBasicMaterial({ map: glowTexture(C.coral), transparent: true, depthWrite: false, blending: AdditiveBlending });
    this.tealGlow = new MeshBasicMaterial({ map: glowTexture(C.teal), transparent: true, depthWrite: false, blending: AdditiveBlending });
    this.brakeGlow = new MeshBasicMaterial({ map: glowTexture(C.coral, 0.2), transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.8 });
    this.sirenOn = { coral: new MeshBasicMaterial({ color: new Color(mix(C.coral, C.mist, 0.25)) }), teal: new MeshBasicMaterial({ color: new Color(mix(C.teal, C.mist, 0.25)) }) };
    this.sirenOff = { coral: new MeshBasicMaterial({ color: new Color(mix(C.coral, C.ink, 0.55)) }), teal: new MeshBasicMaterial({ color: new Color(mix(C.teal, C.ink, 0.55)) }) };
    this.sirenBox = new BoxGeometry(1, 1, 1);
    // x-ray silhouette: drawn only where a building hides the player
    this.xrayMat = new MeshBasicMaterial({ color: new Color(C.amber), transparent: true, opacity: 0.4, depthWrite: false, depthFunc: GreaterDepth });
    this.ringTex = ringTexture();
    this.playerRing = new Mesh(this.plane, new MeshBasicMaterial({ map: this.ringTex, transparent: true, depthWrite: false, color: new Color(C.amber) }));
    this.playerRing.visible = false;
    root.add(this.playerRing);
    this.markers = new Group();
    root.add(this.markers);
    this.markerCache = new Map();
    this.buildRoute();
    this.buildSkids();
    this.buildSignals();
  }

  // ------------------------------------------------------------ traffic signals
  buildSignals() {
    const heads = this.painter.signalHeads();
    this.heads = heads;
    const n = heads.length;
    const poleGeo = new BoxGeometry(1.6, 22, 1.6);
    poleGeo.translate(0, 11, 0);
    const poles = new InstancedMesh(poleGeo, new MeshLambertMaterial({ color: new Color(mix(C.ink, C.slate, 0.6)) }), n);
    const houseGeo = new BoxGeometry(5, 6, 5);
    houseGeo.translate(0, 24, 0);
    const houses = new InstancedMesh(houseGeo, new MeshLambertMaterial({ color: new Color(mix(C.ink, C.slate, 0.35)) }), n);
    const lensGeo = new BoxGeometry(3.4, 1.2, 3.4);
    lensGeo.translate(0, 27.6, 0);
    this.lenses = new InstancedMesh(lensGeo, new MeshBasicMaterial({ color: 0xffffff }), n);
    const dummy = new Object3D();
    heads.forEach((h, k) => {
      dummy.position.set(h.x, 0, h.y);
      dummy.updateMatrix();
      poles.setMatrixAt(k, dummy.matrix);
      houses.setMatrixAt(k, dummy.matrix);
      this.lenses.setMatrixAt(k, dummy.matrix);
      this.lenses.setColorAt(k, new Color(C.coral));
    });
    for (const m of [poles, houses, this.lenses]) {
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
      this.root.add(m);
    }
    this.lensState = new Array(n).fill('');
    this.lensCols = { go: new Color(mix(C.teal, C.mist, 0.2)), amber: new Color(C.amber), stop: new Color(C.coral) };
  }

  syncSignals(game) {
    if (!this.lenses || !game.traffic.lightState) return;
    let dirty = false;
    for (let k = 0; k < this.heads.length; k++) {
      const h = this.heads[k];
      const st = game.traffic.lightState(h.node, h.horizontal);
      if (st === this.lensState[k]) continue;
      this.lensState[k] = st;
      this.lenses.setColorAt(k, this.lensCols[st]);
      dirty = true;
    }
    if (dirty) this.lenses.instanceColor.needsUpdate = true;
  }

  // ------------------------------------------------------------ vehicles
  carGeometry(type, len, wid, color, wrecked, player, damaged = false) {
    const key = `${type}|${color}|${wrecked ? 1 : 0}|${player ? 1 : 0}|${damaged ? 1 : 0}`;
    if (this.carGeo.has(key)) return this.carGeo.get(key);
    if (type === 'bike') return this.cacheGeo(key, this.bikeGeometry(len, wid, color, wrecked));
    if (type === 'truck') return this.cacheGeo(key, this.truckGeometry(len, wid, color, wrecked, damaged));
    const gb = new GeoBuilder();
    const H = HEIGHT[type] || 12;
    const L = len / 2;
    const Wd = wid / 2;
    let paint = lin(color);
    if (wrecked) paint = mix3(scale3(paint, 0.35), lin(C.ink), 0.3);
    else if (damaged) paint = scale3(paint, 0.82);
    const paintDark = scale3(paint, 0.7);
    const glass = wrecked ? lin(C.ink) : lin(mix(C.ink, C.slate, 0.55));
    const glassLit = lin(mix(C.slate, C.teal, 0.22));
    const tyre = lin(mix(C.ink, C.slate, 0.15));
    const hub = lin(mix(C.slate, C.mist, 0.45));
    const trim = lin(mix(C.ink, C.slate, 0.35));
    const belt = H * 0.5;
    // chassis and body
    gb.box(-L + 1, -Wd + 0.6, L - 1, Wd - 0.6, 2.2, 4, trim);
    gb.box(-L, -Wd, L, Wd, 3.5, belt, paint, { s: paintDark, e: paint, n: paint, w: paintDark });
    // cabin (greenhouse) proportions by body style
    let c0 = -L * 0.5, c1 = L * 0.28, cw = Wd * 0.86;
    if (type === 'van') { c0 = -L * 0.92; c1 = L * 0.52; cw = Wd * 0.96; }
    if (type === 'hatch') { c0 = -L * 0.72; c1 = L * 0.26; }
    if (type === 'coupe') { c0 = -L * 0.38; c1 = L * 0.22; cw = Wd * 0.8; }
    const roofY = H;
    // sloped windscreen and rear glass
    const ws = type === 'van' ? 2 : 7;
    const rs = type === 'van' || type === 'hatch' ? 1.5 : 5;
    const q = (a, b, c, d, n, col) => gb.quad(a, b, c, d, n, col);
    q([c1 + ws, belt, -cw], [c1 + ws, belt, cw], [c1, roofY, cw], [c1, roofY, -cw], norm([roofY - belt, ws, 0]), glassLit);
    q([c0 - rs, belt, -cw], [c0 - rs, belt, cw], [c0, roofY, cw], [c0, roofY, -cw], norm([-(roofY - belt), rs, 0]), glass);
    // side glass
    q([c0 - rs, belt, -cw], [c1 + ws, belt, -cw], [c1, roofY, -cw], [c0, roofY, -cw], [0, 0, -1], glass);
    q([c0 - rs, belt, cw], [c1 + ws, belt, cw], [c1, roofY, cw], [c0, roofY, cw], [0, 0, 1], glass);
    // roof panel
    gb.box(c0, -cw, c1, cw, roofY - 0.3, roofY + 0.5, scale3(paint, 1.08));
    // B-pillars
    const pil = type === 'van' ? paint : trim;
    gb.box((c0 + c1) / 2 - 0.8, -cw - 0.1, (c0 + c1) / 2 + 0.8, cw + 0.1, belt, roofY, pil);
    if (player && !wrecked) {
      // twin hood and roof stripes make the player's car readable at a glance
      const st = lin(C.ink);
      gb.box(c1 + ws, -2.6, L - 0.4, -1, belt, belt + 0.25, st);
      gb.box(c1 + ws, 1, L - 0.4, 2.6, belt, belt + 0.25, st);
      gb.box(c0, -2.6, c1, -1, roofY + 0.5, roofY + 0.75, st);
      gb.box(c0, 1, c1, 2.6, roofY + 0.5, roofY + 0.75, st);
      gb.box(-L - 0.5, -Wd + 1, -L + 3, Wd - 1, belt - 1, belt + 1.2, paintDark); // spoiler
    }
    if (type === 'police' && !wrecked) {
      // two-tone doors
      const ink = lin(mix(C.ink, C.slate, 0.3));
      gb.box(-L * 0.45, -Wd - 0.05, L * 0.3, -Wd + 0.2, 3.6, belt - 0.5, ink);
      gb.box(-L * 0.45, Wd - 0.2, L * 0.3, Wd + 0.05, 3.6, belt - 0.5, ink);
      gb.box(c0 + 2, -cw + 1, c1 - 2, cw - 1, roofY + 0.5, roofY + 1.4, ink);
    }
    if (type === 'van' && !wrecked) {
      // roof rack
      const r = lin(mix(C.ink, C.slate, 0.5));
      for (const x of [c0 + 4, (c0 + c1) / 2, c1 - 4]) gb.box(x - 0.6, -cw, x + 0.6, cw, roofY + 0.5, roofY + 2, r);
    }
    // wheels
    const wr = type === 'van' ? 4.2 : 3.6;
    const wx = L * 0.62;
    for (const sx of [-wx, wx]) {
      gb.wheel(sx, wr, -Wd - 0.8, -Wd + 2.4, wr, tyre, hub);
      gb.wheel(sx, wr, Wd + 0.8, Wd - 2.4, wr, tyre, hub);
    }
    if (damaged && !wrecked) this.dents(gb, L, Wd, belt, paint);
    const geo = gb.build();
    this.carGeo.set(key, geo);
    return geo;
  }

  cacheGeo(key, geo) {
    this.carGeo.set(key, geo);
    return geo;
  }

  /** Crumpled bonnet, scraped flanks and a cracked light: reads as "this car has been in a fight". */
  dents(gb, L, Wd, belt, paint) {
    const crease = scale3(paint, 0.55);
    const scrape = lin(mix(C.slate, C.mist, 0.35));
    gb.box(L * 0.55, -Wd * 0.7, L - 0.5, -Wd * 0.1, belt, belt + 0.6, crease);
    gb.box(L * 0.7, Wd * 0.2, L - 1, Wd * 0.6, belt - 0.3, belt + 0.4, crease);
    gb.box(-L * 0.3, -Wd - 0.15, L * 0.2, -Wd + 0.1, belt * 0.55, belt * 0.75, scrape);
    gb.box(-L * 0.8, Wd - 0.1, -L * 0.35, Wd + 0.15, belt * 0.5, belt * 0.7, scrape);
  }

  truckGeometry(len, wid, color, wrecked, damaged) {
    const gb = new GeoBuilder();
    const L = len / 2;
    const Wd = wid / 2;
    let paint = lin(color);
    if (wrecked) paint = mix3(scale3(paint, 0.35), lin(C.ink), 0.3);
    else if (damaged) paint = scale3(paint, 0.82);
    const boxCol = wrecked ? scale3(lin(C.slate), 0.6) : lin(mix(C.mist, C.slate, 0.2));
    const trim = lin(mix(C.ink, C.slate, 0.35));
    const glass = lin(mix(C.slate, C.teal, 0.22));
    const tyre = lin(mix(C.ink, C.slate, 0.15));
    const hub = lin(mix(C.slate, C.mist, 0.45));
    const cab = len * 0.27;
    const cx0 = L - cab;
    gb.box(-L + 1, -Wd + 1, L - 1, Wd - 1, 2.5, 5, trim);
    // cab with a raked windscreen
    gb.box(cx0, -Wd + 0.5, L - 3, Wd - 0.5, 5, 17, paint, { s: scale3(paint, 0.75), w: scale3(paint, 0.8) });
    gb.quad([L - 3, 9, -Wd + 1.5], [L - 3, 9, Wd - 1.5], [L - 6, 17, Wd - 1.5], [L - 6, 17, -Wd + 1.5], norm([8, 3, 0]), glass);
    gb.box(L - 3, -Wd + 0.5, L, Wd - 0.5, 4.5, 9, paint);
    gb.box(cx0 + 1, -Wd * 0.6, L - 7, Wd * 0.6, 17, 18.5, scale3(paint, 0.9));
    // cargo box with ribs and a livery band
    gb.box(-L, -Wd, cx0 - 1.5, Wd, 5, 24, boxCol, { s: scale3(boxCol, 0.78), w: scale3(boxCol, 0.86), top: scale3(boxCol, 1.05) });
    const rib = scale3(boxCol, 0.8);
    for (let x = -L + 5; x < cx0 - 3; x += 7) gb.box(x, -Wd + 0.5, x + 1.2, Wd - 0.5, 24, 24.6, rib);
    gb.box(-L + 2, -Wd - 0.15, cx0 - 4, -Wd + 0.1, 11, 16, paint);
    gb.box(-L + 2, Wd - 0.1, cx0 - 4, Wd + 0.15, 11, 16, paint);
    gb.box(-L - 0.3, -Wd + 2, -L + 0.1, Wd - 2, 6, 23, scale3(boxCol, 0.7)); // roller door
    const wr = 4.6;
    for (const sx of [L * 0.66, -L * 0.42, -L * 0.7]) {
      gb.wheel(sx, wr, -Wd - 0.6, -Wd + 2.6, wr, tyre, hub);
      gb.wheel(sx, wr, Wd + 0.6, Wd - 2.6, wr, tyre, hub);
    }
    if (damaged && !wrecked) this.dents(gb, L, Wd, 9, paint);
    return gb.build();
  }

  bikeGeometry(len, wid, color, wrecked) {
    const gb = new GeoBuilder();
    const L = len / 2;
    let paint = lin(color);
    if (wrecked) paint = mix3(scale3(paint, 0.35), lin(C.ink), 0.3);
    const tyre = lin(mix(C.ink, C.slate, 0.15));
    const hub = lin(mix(C.slate, C.mist, 0.5));
    const metal = lin(mix(C.slate, C.mist, 0.45));
    const seat = lin(mix(C.ink, C.slate, 0.3));
    const r = 4.2;
    for (const sx of [L - r, -L + r]) gb.wheel(sx, r, -1.3, 1.3, r, tyre, hub, 10);
    gb.box(-L * 0.55, -1.6, L * 0.55, 1.6, 4, 7.5, metal); // frame and engine
    gb.box(-L * 0.05, -2.6, L * 0.42, 2.6, 7.5, 10, paint, { top: scale3(paint, 1.12) }); // tank
    gb.box(-L * 0.62, -2.2, -L * 0.02, 2.2, 8, 9.6, seat);
    gb.box(-L * 0.9, -1.8, -L * 0.55, 1.8, 7, 9.2, paint); // tail
    gb.box(L * 0.5, -1.2, L * 0.62, 1.2, 6, 12, metal); // forks
    gb.box(L * 0.44, -5.2, L * 0.56, 5.2, 12, 12.8, lin(C.ink)); // handlebar
    return gb.build();
  }

  riderGeometry(color, skin) {
    const key = `rider|${color}|${skin}`;
    if (this.carGeo.has(key)) return this.carGeo.get(key);
    const gb = new GeoBuilder();
    const shirt = lin(color);
    const legs = lin(mix(C.ink, C.slate, 0.45));
    const helmet = lin(mix(C.ink, C.slate, 0.55));
    gb.box(-5, -3.4, 2, -1, 7, 10.5, legs);
    gb.box(-5, 1, 2, 3.4, 7, 10.5, legs);
    gb.box(-5.5, -3.8, -0.5, 3.8, 10.5, 17.5, shirt, { top: scale3(shirt, 1.1) });
    gb.box(-1, -4.6, 5.5, -3, 14, 15.6, scale3(shirt, 0.85)); // arms to the bars
    gb.box(-1, 3, 5.5, 4.6, 14, 15.6, scale3(shirt, 0.85));
    gb.box(-4.8, -2.4, 0, 2.4, 17.5, 22, helmet);
    gb.box(-0.2, -1.8, 0.4, 1.8, 18.5, 20.5, lin(mix(C.teal, C.ink, 0.4))); // visor
    void skin;
    return this.cacheGeo(key, gb.build());
  }

  lightGeometry(type, len, wid) {
    const key = `${type}|${len}|${wid}`;
    if (this.lightGeo.has(key)) return this.lightGeo.get(key);
    const gb = new GeoBuilder();
    const L = len / 2;
    const Wd = wid / 2;
    const H = HEIGHT[type] || 12;
    const y0 = type === 'truck' ? 5.5 : H * 0.3;
    const y1 = type === 'truck' ? 8.5 : H * 0.46;
    const head = lin(mix(C.mist, C.amber, 0.12));
    const tail = lin(mix(C.coral, C.ink, 0.35));
    if (type === 'bike') {
      gb.box(L * 0.55, -1.4, L * 0.72, 1.4, 9, 11, head);
      gb.box(-L * 0.95, -1, -L * 0.85, 1, 8, 9.2, tail);
      const geo = gb.build();
      this.lightGeo.set(key, geo);
      return geo;
    }
    gb.box(L - 0.2, -Wd + 1.2, L + 0.5, -Wd + 5, y0, y1, head);
    gb.box(L - 0.2, Wd - 5, L + 0.5, Wd - 1.2, y0, y1, head);
    gb.box(-L - 0.5, -Wd + 1, -L + 0.2, -Wd + 5.5, y0, y1, tail);
    gb.box(-L - 0.5, Wd - 5.5, -L + 0.2, Wd - 1, y0, y1, tail);
    const geo = gb.build();
    this.lightGeo.set(key, geo);
    return geo;
  }

  makeCar(car, isPlayer) {
    const g = new Group();
    const shadow = new Mesh(this.plane, this.shadowMat);
    shadow.scale.set(car.len + 10, 1, car.wid + 10);
    shadow.position.set(3, 0.3, 3);
    shadow.renderOrder = 1;
    g.add(shadow);
    const body = new Mesh(this.carGeometry(car.type, car.len, car.wid, car.color, false, isPlayer), this.bodyMat);
    g.add(body);
    const lights = new Mesh(this.lightGeometry(car.type, car.len, car.wid), this.lightMat);
    g.add(lights);
    const beam = new Mesh(this.beamGeo, isPlayer ? this.beamMat : this.beamMatDim);
    beam.scale.set(isPlayer ? 190 : 150, 1, isPlayer ? 120 : 96);
    beam.position.set(car.len / 2, 0.5, 0);
    beam.renderOrder = 2;
    g.add(beam);
    const brake = new Mesh(this.plane, this.brakeGlow);
    brake.scale.set(18, 1, car.wid + 10);
    brake.position.set(-car.len / 2 - 5, 0.6, 0);
    brake.renderOrder = 2;
    g.add(brake);
    const parts = { body, lights, beam, brake, shadow, sirens: null, key: '', xray: null, rider: null };
    if (car.type === 'bike') {
      const rider = new Mesh(this.riderGeometry(isPlayer ? C.amber : mix(C.slate, C.mist, 0.3), ''), this.bodyMat);
      g.add(rider);
      parts.rider = rider;
      shadow.scale.set(car.len + 8, 1, 16);
    }
    if (isPlayer) {
      const xray = new Mesh(body.geometry, this.xrayMat);
      xray.renderOrder = 40;
      g.add(xray);
      parts.xray = xray;
    }
    if (car.type === 'police') {
      const H = HEIGHT.police;
      const a = new Mesh(this.sirenBox, this.sirenOn.coral);
      const b = new Mesh(this.sirenBox, this.sirenOn.teal);
      a.scale.set(3.4, 2, car.wid * 0.36);
      b.scale.set(3.4, 2, car.wid * 0.36);
      a.position.set(-2, H + 2.2, -car.wid * 0.2);
      b.position.set(-2, H + 2.2, car.wid * 0.2);
      const pool = new Mesh(this.plane, this.coralGlow);
      pool.scale.set(150, 1, 150);
      pool.position.y = 0.7;
      pool.renderOrder = 2;
      g.add(a, b, pool);
      parts.sirens = { a, b, pool };
    }
    g.userData = parts;
    this.root.add(g);
    return g;
  }

  syncCar(car, alpha, game) {
    const isPlayer = car === game.player.car || car === game.player.ownCar;
    let g = this.live.get(car);
    const key = `${car.type}|${car.color}|${isPlayer ? 1 : 0}`;
    if (!g) {
      const list = this.pool.get(key);
      g = list && list.length ? list.pop() : this.makeCar(car, isPlayer);
      g.visible = true;
      g.userData.poolKey = key;
      this.live.set(car, g);
    }
    const u = g.userData;
    const damaged = !car.wrecked && car.healthFrac < 0.5;
    const wkey = car.wrecked ? 'w' : damaged ? 'd' : 'ok';
    if (u.key !== wkey) {
      u.key = wkey;
      u.body.geometry = this.carGeometry(car.type, car.len, car.wid, car.color, car.wrecked, isPlayer, damaged);
      u.lights.visible = !car.wrecked;
      if (u.xray) u.xray.geometry = u.body.geometry;
    }
    if (u.xray) u.xray.visible = car === game.player.car;
    const x = lerp(car.px, car.x, alpha);
    const y = lerp(car.py, car.y, alpha);
    let da = car.angle - car.pangle;
    if (da > Math.PI) da -= TAU;
    if (da < -Math.PI) da += TAU;
    const a = car.pangle + da * alpha;
    g.position.set(x, 0, y);
    g.rotation.y = -a;
    // body roll from slip and pitch from braking give weight to the handling
    const roll = car.wrecked ? 0 : Math.max(-0.08, Math.min(0.08, (car.slip || 0) * 0.0007 * Math.sign(car.steer || 0)));
    u.body.rotation.x = roll;
    u.body.rotation.z = car.braking && car.speed > 60 ? -0.025 : car.throttle > 0.5 && car.speed < 200 ? 0.02 : 0;
    const driven = !car.wrecked && (car.driver !== null || car === game.player.car);
    if (u.rider) {
      u.rider.visible = driven;
      // riders lean into corners
      u.rider.rotation.x = -(car.steer || 0) * Math.min(1, car.speed / 300) * 0.3;
      u.body.rotation.x = u.rider.rotation.x * 0.8;
    }
    u.beam.visible = driven;
    u.brake.visible = driven && !!car.braking && car.speed > 8;
    if (u.sirens) {
      const on = car.siren && !car.wrecked;
      const ph = Math.floor(car.sirenPhase * 6) % 2 === 0;
      u.sirens.a.material = on && ph ? this.sirenOn.coral : this.sirenOff.coral;
      u.sirens.b.material = on && !ph ? this.sirenOn.teal : this.sirenOff.teal;
      u.sirens.pool.visible = on;
      u.sirens.pool.material = ph ? this.coralGlow : this.tealGlow;
    }
    this.seen.add(car);
  }

  // ------------------------------------------------------------ pedestrians
  pedGeometry(color, skin) {
    const key = `ped|${color}|${skin}`;
    if (this.carGeo.has(key)) return this.carGeo.get(key);
    const gb = new GeoBuilder();
    const shirt = lin(color);
    const legs = lin(mix(C.ink, C.slate, 0.45));
    const sk = lin(skin);
    const hair = lin(mix(C.ink, C.slate, 0.2));
    gb.box(-1.6, -3.4, 1.6, -0.6, 0, 8, legs);
    gb.box(-1.6, 0.6, 1.6, 3.4, 0, 8, legs);
    gb.box(-2.4, -4.4, 2.4, 4.4, 8, 14.5, shirt, { top: scale3(shirt, 1.1) });
    gb.box(-1.2, -5.4, 1.2, -4.2, 8.5, 14, scale3(shirt, 0.85));
    gb.box(-1.2, 4.2, 1.2, 5.4, 8.5, 14, scale3(shirt, 0.85));
    gb.box(-2, -2, 2, 2, 14.5, 18.4, sk);
    gb.box(-2.2, -2.2, 1, 2.2, 17.4, 19, hair);
    const geo = gb.build();
    this.carGeo.set(key, geo);
    return geo;
  }

  syncPed(p, alpha, isPlayer) {
    let g = this.live.get(p);
    const color = isPlayer ? C.amber : p.color;
    const key = `ped|${color}|${p.skin}`;
    if (!g) {
      const list = this.pool.get(key);
      if (list && list.length) g = list.pop();
      else {
        g = new Group();
        const shadow = new Mesh(this.plane, this.shadowMat);
        shadow.scale.set(14, 1, 14);
        shadow.position.set(3, 0.3, 3);
        const body = new Mesh(this.pedGeometry(color, p.skin), this.bodyMat);
        g.add(shadow, body);
        if (isPlayer) {
          const xray = new Mesh(body.geometry, this.xrayMat);
          xray.renderOrder = 40;
          body.add(xray);
        }
        g.userData = { body, shadow };
        this.root.add(g);
      }
      g.visible = true;
      g.userData.poolKey = key;
      this.live.set(p, g);
    }
    const x = lerp(p.px, p.x, alpha);
    const y = lerp(p.py, p.y, alpha);
    g.position.set(x, 0, y);
    g.rotation.y = -p.angle;
    const body = g.userData.body;
    if (p.state === 'down') {
      body.rotation.set(Math.PI / 2, 0, 0);
      body.position.set(0, 2, 0);
    } else {
      const k = Math.min(1, (p.speed || 0) / 40);
      const sw = Math.sin(p.walkPhase || 0);
      body.rotation.set(sw * 0.12 * k, 0, -0.08 * k);
      body.position.set(0, Math.abs(sw) * 1.2 * k, 0);
    }
    this.seen.add(p);
  }

  // ------------------------------------------------------------ frame sync
  sync(game, alpha, time) {
    this.seen.clear();
    const v = game.camera.view;
    for (const car of game.traffic.cars) {
      if (car.x < v.x0 - 120 || car.x > v.x1 + 120 || car.y < v.y0 - 120 || car.y > v.y1 + 120) continue;
      this.syncCar(car, alpha, game);
    }
    for (const p of game.traffic.peds) {
      if (p.x < v.x0 - 40 || p.x > v.x1 + 40 || p.y < v.y0 - 40 || p.y > v.y1 + 40) continue;
      this.syncPed(p, alpha, false);
    }
    const pl = game.player;
    if (!pl.car && pl.ped) {
      this.syncPed(pl.ped, alpha, true);
      const r = this.playerRing;
      r.visible = true;
      const s = 30 + Math.sin(time * 5) * 3;
      r.scale.set(s, 1, s);
      r.position.set(lerp(pl.ped.px, pl.ped.x, alpha), 0.8, lerp(pl.ped.py, pl.ped.y, alpha));
    } else this.playerRing.visible = false;
    // return meshes for entities that left the view or the world
    for (const [ent, g] of this.live) {
      if (this.seen.has(ent)) continue;
      g.visible = false;
      this.live.delete(ent);
      const k = g.userData.poolKey;
      if (!this.pool.has(k)) this.pool.set(k, []);
      this.pool.get(k).push(g);
    }
    this.syncSignals(game);
    this.syncMarkers(game, time);
    this.syncRoute(game, time);
    this.syncSkids(game);
  }

  // ------------------------------------------------------------ markers
  markerParts(color, icon) {
    const key = `${color}|${icon}`;
    if (this.markerCache.has(key)) return this.markerCache.get(key);
    const g = new Group();
    const ring = new Mesh(this.plane, new MeshBasicMaterial({ map: markerRingTexture(color), transparent: true, depthWrite: false }));
    ring.position.y = 0.9;
    const pulse = new Mesh(this.plane, new MeshBasicMaterial({ map: this.ringTex, transparent: true, depthWrite: false, color: new Color(color) }));
    pulse.position.y = 1;
    const beacon = new Mesh(this.plane, new MeshBasicMaterial({ map: glowTexture(color, 0.25), transparent: true, depthWrite: false, blending: AdditiveBlending }));
    beacon.position.y = 1.1;
    const stake = new Mesh(new BoxGeometry(1.4, 1, 1.4), new MeshLambertMaterial({ color: new Color(mix(C.mist, C.slate, 0.4)) }));
    const pin = new Sprite(new SpriteMaterial({ map: tagPinTexture(this.painter, color, icon || 'parcel'), depthTest: false, transparent: true }));
    pin.renderOrder = 20;
    g.add(ring, pulse, beacon, stake, pin);
    const parts = { g, ring, pulse, beacon, stake, pin, hasIcon: !!icon };
    this.markers.add(g);
    this.markerCache.set(key, parts);
    return parts;
  }

  syncMarkers(game, t) {
    for (const p of this.markerCache.values()) p.g.visible = false;
    for (const m of game.markers || []) {
      const p = this.markerParts(m.color || C.teal, m.icon);
      p.g.visible = true;
      p.g.position.set(m.x, 0, m.y);
      const d = m.r * 2.15;
      p.ring.scale.set(d, 1, d);
      p.ring.rotation.y = t * 0.35;
      const k = (t * 1.2) % 1;
      const pd = m.r * 2 * (0.4 + k * 0.6);
      p.pulse.scale.set(pd, 1, pd);
      p.pulse.material.opacity = 0.6 * (1 - k);
      p.beacon.scale.set(m.r * 3.2, 1, m.r * 3.2);
      const bob = Math.sin(t * 2.6) * 3;
      const lift = 58 + bob;
      p.stake.visible = p.hasIcon;
      p.pin.visible = p.hasIcon;
      p.stake.scale.set(1, lift - 14, 1);
      p.stake.position.y = (lift - 14) / 2;
      p.pin.position.y = lift;
      p.pin.scale.set(44, 44, 1);
      p.pin.material.rotation = Math.sin(t * 1.8) * 0.06;
    }
  }

  // ------------------------------------------------------------ GPS route
  buildRoute() {
    const geo = new BufferGeometry();
    this.routeCap = 512;
    this.routePos = new Float32Array(this.routeCap * 12);
    this.routeUv = new Float32Array(this.routeCap * 8);
    const idx = [];
    for (let k = 0; k < this.routeCap; k++) {
      const o = k * 4;
      idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
    }
    geo.setIndex(idx);
    geo.setAttribute('position', new BufferAttribute(this.routePos, 3).setUsage(DynamicDrawUsage));
    geo.setAttribute('uv', new BufferAttribute(this.routeUv, 2).setUsage(DynamicDrawUsage));
    geo.setDrawRange(0, 0);
    this.routeMat = new ShaderMaterial({
      side: DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uColor: { value: new Color(C.teal) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
        void main(){
          float across = abs(vUv.y - 0.5) * 2.0;
          float band = (1.0 - smoothstep(0.7, 1.0, across)) * 0.24;
          float cell = fract((vUv.x + uTime * 40.0) / 18.0);
          float dot = (1.0 - smoothstep(0.12, 0.26, abs(cell - 0.5) * 2.0 * 0.5 + across * 0.55)) * 0.95;
          float a = max(band, dot);
          gl_FragColor = vec4(uColor * (1.0 + dot * 0.4), a);
          #include <colorspace_fragment>
        }`,
    });
    this.routeMesh = new Mesh(geo, this.routeMat);
    this.routeMesh.frustumCulled = false;
    this.routeMesh.renderOrder = 3;
    this.root.add(this.routeMesh);
    this.routeRef = null;
  }

  syncRoute(game, t) {
    this.routeMat.uniforms.uTime.value = t;
    const r = game.route;
    if (r === this.routeRef) return;
    this.routeRef = r;
    const geo = this.routeMesh.geometry;
    if (!r || r.length < 2) {
      geo.setDrawRange(0, 0);
      return;
    }
    const w = 8;
    let dist = 0;
    let n = 0;
    const P = this.routePos;
    const U = this.routeUv;
    for (let k = 0; k < r.length - 1 && n < this.routeCap; k++) {
      const a = r[k];
      const b = r[k + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const l = Math.hypot(dx, dy);
      if (l < 0.01) continue;
      const nx = (-dy / l) * w;
      const ny = (dx / l) * w;
      // extend each segment by half the width so corners overlap cleanly
      const ex = (dx / l) * w * 0.5;
      const ey = (dy / l) * w * 0.5;
      const ax = a.x - (k ? ex : 0), ay = a.y - (k ? ey : 0);
      const bx = b.x + ex, by = b.y + ey;
      const o = n * 12;
      P.set([ax + nx, 0.7, ay + ny, ax - nx, 0.7, ay - ny, bx + nx, 0.7, by + ny, bx - nx, 0.7, by - ny], o);
      const d0 = dist - (k ? w * 0.5 : 0);
      const d1 = dist + l + w * 0.5;
      U.set([-d0, 0, -d0, 1, -d1, 0, -d1, 1], n * 8);
      dist += l;
      n++;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.uv.needsUpdate = true;
    geo.setDrawRange(0, n * 6);
  }

  // ------------------------------------------------------------ skid marks
  buildSkids() {
    this.skidCap = 900;
    const geo = new BufferGeometry();
    this.skidPos = new Float32Array(this.skidCap * 12);
    const idx = [];
    for (let k = 0; k < this.skidCap; k++) {
      const o = k * 4;
      idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
    }
    geo.setIndex(idx);
    geo.setAttribute('position', new BufferAttribute(this.skidPos, 3).setUsage(DynamicDrawUsage));
    geo.setDrawRange(0, 0);
    this.skidMesh = new Mesh(geo, new MeshBasicMaterial({ color: new Color(C.ink), transparent: true, opacity: 0.38, depthWrite: false, side: DoubleSide }));
    this.skidMesh.frustumCulled = false;
    this.skidMesh.renderOrder = 1;
    this.root.add(this.skidMesh);
    this.skidSig = '';
  }

  syncSkids(game) {
    const sk = game.fx.skids;
    const last = sk[sk.length - 1];
    const sig = `${sk.length}|${last ? last.x1 : 0}|${last ? last.y1 : 0}`;
    if (sig === this.skidSig) return;
    this.skidSig = sig;
    const P = this.skidPos;
    const n = Math.min(sk.length, this.skidCap);
    for (let k = 0; k < n; k++) {
      const s = sk[k];
      const dx = s.x1 - s.x0;
      const dy = s.y1 - s.y0;
      const l = Math.hypot(dx, dy) || 1;
      const nx = (-dy / l) * 1.6;
      const ny = (dx / l) * 1.6;
      P.set([s.x0 + nx, 0.35, s.y0 + ny, s.x0 - nx, 0.35, s.y0 - ny, s.x1 + nx, 0.35, s.y1 + ny, s.x1 - nx, 0.35, s.y1 - ny], k * 12);
    }
    const geo = this.skidMesh.geometry;
    geo.attributes.position.needsUpdate = true;
    geo.setDrawRange(0, n * 6);
  }

  get liveCount() {
    return this.live.size;
  }
}

function norm(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

export { UP, S };
