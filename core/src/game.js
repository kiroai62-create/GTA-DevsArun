// GameCore: owns the simulation, the state machine and the platform-facing events.

import { World } from './world.js';
import { Traffic } from './traffic.js';
import { Car, Ped, collideCarStatic, collideCars, collidePedCar, CAR_TYPES } from './entities.js';
import { Renderer } from './render.js';
import { Renderer3D } from './render3d.js';
import { carSprite } from './sprites.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { Fx } from './fx.js';
import { Jobs } from './jobs.js';
import { SaveStore, rankFor, RANK_JOBS, UPGRADES, upgradeCost } from './save.js';
import { UI } from './ui.js';
import { t, setLanguage } from './i18n.js';
import { C, CAR_COLORS, SKINS } from './palette.js';
import { clamp, damp, wrapAngle, dist, rand, formatCash, lerp, rgba } from './util.js';

const STEP = 1 / 60;
const MAX_STEPS = 5;

const noopProvider = {
  preroll: (done) => done(),
  interstitial: (done) => done(),
  rewarded: (ok, fail) => fail && fail('unavailable'),
  isRewardedAvailable: () => false,
};

// ------------------------------------------------------------------ player
class Player {
  constructor(game) {
    this.g = game;
    this.ped = new Ped(0, 0, C.amber, SKINS[1]);
    this.ped.isPlayer = true;
    this.car = null;
    this.ownCar = null;
    this.down = 0;
    this.ejectTimer = 0;
  }

  pos() {
    return this.car || this.ped;
  }

  vel() {
    const o = this.car || this.ped;
    return { x: o.vx, y: o.vy };
  }

  speed() {
    return this.car ? this.car.speed : this.ped.speed;
  }

  heading() {
    return this.car ? this.car.angle : this.ped.angle;
  }
}

// ------------------------------------------------------------------ heat
class Heat {
  constructor(game) {
    this.g = game;
    this.reset();
  }

  reset() {
    this.value = 0;
    this.stars = 0;
    this.evade = 0;
    this.seen = false;
    this.bust = 0;
    this.minLock = 0; // hot cargo keeps a floor until first escape
    this.known = null; // where the police believe the player is
    this.ping = 0;
    this.hide = 0; // time spent lying low at the safehouse
  }

  /** Police learn the player's current position (crime reported, spotted, tracked). */
  report() {
    const p = this.g.player.pos();
    this.known = { x: p.x, y: p.y };
  }

  /** Clear all heat at once (safehouse). */
  clear() {
    const had = this.stars > 0;
    this.value = 0;
    this.stars = 0;
    this.evade = 0;
    this.bust = 0;
    this.seen = false;
    this.known = null;
    this.hide = 0;
    if (had) this.g.ui.bumpHeat();
  }

  get evadeNeeded() {
    const cool = this.g.save.data.upgrades.cool;
    return 6.5 - cool * 1.1;
  }

  add(v, silentFloor) {
    const before = this.stars;
    this.value = clamp(this.value + v, 0, 5);
    if (silentFloor) this.value = Math.max(this.value, 2);
    this.stars = Math.floor(this.value + 1e-6);
    if (this.stars > 0) this.report();
    if (this.stars > before) {
      this.evade = 0;
      this.g.audio.heatUp();
      this.g.ui.toast(t('heatUp'), 'danger', 1.4);
      this.g.ui.bumpHeat();
    }
  }

  update(dt) {
    const g = this.g;
    if (this.stars === 0) {
      this.value = Math.max(0, this.value - dt * 0.04);
      this.bust = Math.max(0, this.bust - dt);
      this.seen = false;
      return null;
    }
    const p = g.player.pos();
    let seen = false;
    let nearest = Infinity;
    for (const c of g.traffic.cars) {
      if (!c.isPolice || c.wrecked || c.ai.leaving) continue;
      const d = Math.hypot(c.x - p.x, c.y - p.y);
      nearest = Math.min(nearest, d);
      if (!seen && d < 560 && g.world.lineOfSight(c.x, c.y, p.x, p.y)) seen = true;
    }
    this.seen = seen;
    if (seen) this.report();
    // at four stars and up, dispatch keeps a rough fix on the player even out of sight
    this.ping -= dt;
    if (!seen && this.stars >= 4 && this.ping <= 0) {
      this.ping = 6 - this.stars * 0.6;
      this.report();
    }
    if (seen) this.evade = Math.max(0, this.evade - dt * 3);
    else {
      this.evade += dt;
      if (this.evade >= this.evadeNeeded) {
        this.value = this.stars - 1;
        this.stars = Math.max(0, this.stars - 1);
        this.evade = this.stars > 0 ? this.evadeNeeded * 0.45 : 0;
        if (this.stars === 0) {
          this.value = 0;
          this.known = null;
          g.audio.heatLost();
          g.ui.toast(t('heatLost'), 'good');
          g.emit('happyMoment', { reason: 'heat_lost' });
        }
        g.ui.bumpHeat();
      }
    }
    // bust: a cruiser right next to a (nearly) stopped player
    const onFoot = !g.player.car;
    const slow = g.player.speed() < (onFoot ? 90 : 55);
    if (nearest < (onFoot ? 70 : 80) && slow) this.bust += dt / (onFoot ? 1.3 : 2.2);
    else this.bust = Math.max(0, this.bust - dt * 0.9);
    if (this.bust >= 1) {
      this.bust = 1;
      return 'busted';
    }
    return null;
  }
}

// ------------------------------------------------------------------ core
export class GameCore {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;
    this.handlers = {};
    this.state = 'boot';
    this.pauseReasons = new Set();
    this.time = 0;
    this.simTime = 0;
    this.acc = 0;
    this.ads = { ...noopProvider };
    this.gameplayActive = false;
    this.sessionStarted = false;
    this.route = null;
    this.target = null;
    this.markers = [];
    this.raf = 0;
    this.last = 0;
    this.saveTimer = 0;
    this.lastResult = null;
    this.interact = null;
    this.drift = { t: 0, off: 0 };
    this.frameCount = 0;
    this.destroyed = false;
  }

  // ------------------------------------------------------------ events
  on(name, fn) {
    (this.handlers[name] || (this.handlers[name] = [])).push(fn);
  }

  emit(name, data) {
    const list = this.handlers[name];
    if (!list) return;
    for (const fn of list) {
      try {
        fn(data);
      } catch (e) {
        /* a failing platform hook must never break the game loop */
      }
    }
  }

  setAdProvider(p) {
    this.ads = { ...noopProvider, ...p };
    if (this.ui) this.ui.refreshAdButtons();
  }

  // ------------------------------------------------------------ boot
  async load() {
    this.emit('loadStart');
    this.ui = new UI(this, this.container);
    const progress = (p) => {
      this.ui.setLoading(p);
      this.emit('loadProgress', p);
    };
    progress(2);
    await this.ui.loadFonts();
    progress(30);
    this.save = new SaveStore(this.options.storage);
    await this.save.load();
    setLanguage(this.options.language || navigator.language || 'en');
    this.ui.applyLanguage();
    progress(45);
    await frame();
    this.world = new World();
    progress(65);
    await frame();
    this.renderer = this.makeRenderer();
    this.fx = new Fx();
    this.audio = new Audio();
    this.audio.musicOn = this.save.data.settings.music;
    this.audio.sfxOn = this.save.data.settings.sfx;
    this.audio.station = this.save.data.settings.radio;
    if (this.options.muted) this.audio.externalMute = true;
    this.input = new Input(this.container);
    this.input.onAnyInput = () => this.ui.onAnyInput();
    this.traffic = new Traffic(this);
    this.jobs = new Jobs(this);
    this.heat = new Heat(this);
    this.player = new Player(this);
    this.camera = { x: 0, y: 0, zoom: 1, view: { x0: 0, y0: 0, x1: 1, y1: 1 }, attract: 0, shakeX: 0, shakeY: 0 };
    progress(80);
    await frame();
    // warm the sprite cache so the first seconds of play never hitch
    for (const type of Object.keys(CAR_TYPES)) {
      for (const col of type === 'police' ? [C.mist] : CAR_COLORS) {
        const s = CAR_TYPES[type];
        carSprite(type, s.len, s.wid, col, {});
        carSprite(type, s.len, s.wid, col, { wrecked: true });
      }
    }
    carSprite('coupe', CAR_TYPES.coupe.len, CAR_TYPES.coupe.wid, C.amber, { player: true });
    progress(95);
    this.spawnAtGarage();
    this.camera.x = this.world.garage.x;
    this.camera.y = this.world.garage.y;
    this.traffic.prime();
    this.ui.resize();
    this.bindLifecycle();
    progress(100);
    await new Promise((r) => setTimeout(r, 250));
    this.state = 'menu';
    this.ui.showMenu();
    this.last = performance.now();
    this.raf = requestAnimationFrame((ts) => this.frame(ts));
    this.emit('loadComplete');
  }

  bindLifecycle() {
    const onVis = () => {
      if (document.hidden) {
        this.pause('hidden');
        // returning to an active game lands on the pause menu, not straight into traffic
        if (this.state === 'playing' && !this.pauseReasons.has('user')) this.ui.openPause();
        this.save.flush();
      } else {
        this.resume('hidden');
        this.last = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', () => this.save.flush());
    const unlock = () => this.audio.unlock();
    this.container.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    this._unbind = () => {
      document.removeEventListener('visibilitychange', onVis);
      this.container.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }

  // ------------------------------------------------------------ pause model
  pause(reason) {
    this.pauseReasons.add(reason);
    this.syncPause();
  }

  resume(reason) {
    this.pauseReasons.delete(reason);
    this.syncPause();
  }

  syncPause() {
    const hard = this.pauseReasons.has('ad') || this.pauseReasons.has('platform') || this.pauseReasons.has('hidden');
    if (this.audio) {
      this.audio.setSuspended(hard);
      if (this.pauseReasons.size) this.audio.silenceLoops();
    }
    if (this.input && this.pauseReasons.size) this.input.clear();
    this.updateGameplayFlag();
  }

  updateGameplayFlag() {
    const active = this.state === 'playing' && this.pauseReasons.size === 0;
    if (active === this.gameplayActive) return;
    this.gameplayActive = active;
    // midLevel: true when gameplay stopped inside a job (pause menu, ad, tab switch)
    const info = { state: this.state, reasons: [...this.pauseReasons], midLevel: this.state === 'playing' };
    if (active) {
      if (!this.sessionStarted) {
        this.sessionStarted = true;
        this.emit('gameplayStart', info);
      } else this.emit('gameplayResume', info);
    } else this.emit('gameplayPause', info);
  }

  setState(s) {
    this.state = s;
    this.updateGameplayFlag();
  }

  setExternalMute(m) {
    if (this.audio) this.audio.setExternalMute(m);
    else this.options.muted = m;
  }

  // ------------------------------------------------------------ helpers
  rank() {
    return rankFor(this.save.data.jobs);
  }

  rankProgress() {
    const j = this.save.data.jobs;
    const r = this.rank();
    if (r >= RANK_JOBS.length - 1) return 1;
    return (j - RANK_JOBS[r]) / (RANK_JOBS[r + 1] - RANK_JOBS[r]);
  }

  focusPoint() {
    if (this.state === 'menu' || this.state === 'boot') return this.camera;
    return this.player.pos();
  }

  applyMods(car) {
    const u = this.save.data.upgrades;
    car.mods = { power: 1 + 0.07 * u.engine, grip: 1 + 0.07 * u.grip, armor: 1 + 0.18 * u.armor };
  }

  spawnAtGarage() {
    const g = this.world.garage;
    const pl = this.player;
    if (pl.ownCar) {
      const idx = this.traffic.cars.indexOf(pl.ownCar);
      if (idx >= 0) this.traffic.cars.splice(idx, 1);
    }
    // clear anything parked on the pad
    this.traffic.cars = this.traffic.cars.filter((c) => dist(c.x, c.y, g.carX, g.carY) > 90);
    const car = new Car('coupe', g.carX, g.carY, g.carAngle, C.amber);
    car.driver = 'player';
    car.keep = true;
    car.ai = null;
    this.applyMods(car);
    this.traffic.cars.push(car);
    pl.ownCar = car;
    pl.car = car;
    pl.down = 0;
    pl.ejectTimer = 0;
    pl.ped.x = car.x;
    pl.ped.y = car.y;
  }

  give(amount, x, y, label) {
    if (amount <= 0) return;
    const d = this.save.data;
    d.cash += amount;
    d.totalEarned += amount;
    const j = this.jobs.current();
    if (j && !j.done) j.style += amount;
    this.fx.floater(x, y - 26, `${label} +${formatCash(amount)}`, C.amber, 17);
    this.audio.cash();
    this.ui.bumpCash();
    this.dirty = true;
  }

  // ------------------------------------------------------------ flow: menu -> play
  play() {
    if (this.state !== 'menu') return;
    this.audio.unlock();
    this.ui.hideMenu();
    this.ads.preroll(() => this.beginSession());
  }

  beginSession() {
    this.heat.reset();
    this.fx.reset();
    this.ui.showHud(true);
    this.startJob();
    if (!this.save.data.seenHowTo) {
      this.ui.showQuickHint();
      this.save.data.seenHowTo = true;
      this.save.save();
    }
  }

  // ------------------------------------------------------------ free roam
  enterFreeRoam() {
    this.jobs.clear();
    this.freeRoam = true;
    this.setState('playing');
    this.audio.intensity = 0.5;
    this.offers = this.jobs.makeOffers(3);
    this.refreshRoute(true);
    this.ui.onFreeRoam();
    this.ui.junoMessage(t('junoRoam'));
  }

  updateFreeRoam(dt) {
    const p = this.player.pos();
    for (const o of this.offers) {
      if (dist(p.x, p.y, o.x, o.y) < 46 && this.player.speed() < 260) {
        // mission trigger: rolling into a marker starts that job on the spot
        this.freeRoam = false;
        this.offers = [];
        this.startJob({ type: o.type, at: o });
        return;
      }
    }
    this.routeTimer = (this.routeTimer || 0) - dt;
    if (this.routeTimer <= 0) this.refreshRoute(false);
    this.updateInteract();
  }

  bustInFreeRoam() {
    const d = this.save.data;
    const bail = Math.min(d.cash, Math.round((150 + d.cash * 0.12) / 10) * 10);
    d.cash -= bail;
    this.save.save();
    this.audio.bustedHit();
    this.fx.doFlash(C.coral, 0.35);
    this.respawnAfterBust();
    this.ui.toast(t('bustedRoam', { cost: formatCash(bail) }), 'danger', 2.6);
    this.offers = this.jobs.makeOffers(3);
    this.refreshRoute(true);
  }

  startJob(opts) {
    this._jobStartAt = this.simTime;
    this.freeRoam = false;
    this.offers = [];
    const job = this.jobs.create(opts);
    this.setState('playing');
    this.audio.intensity = 0.5;
    this.refreshRoute(true);
    this.ui.junoMessage(job.message);
    this.ui.onJobStart(job);
    this.emit('levelStart', { level: this.save.data.jobs + 1, type: job.type });
  }

  toMenu() {
    this.jobs.clear();
    this.freeRoam = false;
    this.offers = [];
    this.heat.reset();
    for (const c of this.traffic.cars) if (c.isPolice) c.ai.leaving = true;
    this.route = null;
    this.target = null;
    this.markers = [];
    this.pauseReasons.delete('user');
    this.setState('menu');
    this.syncPause();
    this.audio.intensity = 0;
    this.ui.showHud(false);
    this.ui.showMenu();
    this.save.flush();
  }

  openPause() {
    if (this.state !== 'playing') return;
    this.pause('user');
  }

  closePause() {
    this.resume('user');
  }

  // ------------------------------------------------------------ job results
  completeJob() {
    const job = this.jobs.current();
    const pay = this.jobs.payout();
    const d = this.save.data;
    const rankBefore = this.rank();
    d.cash += pay.pay + pay.timeBonus + pay.tip;
    d.totalEarned += pay.pay + pay.timeBonus + pay.tip;
    d.jobs += 1;
    if (d.storyStep < 4) d.storyStep += 1;
    const newBest = pay.total > d.best;
    if (newBest) d.best = pay.total;
    const rankUp = this.rank() > rankBefore;
    this.save.save();
    this.audio.success();
    if (rankUp) this.audio.rankUp();
    const p = this.player.pos();
    this.fx.confetti(p.x, p.y, 50);
    this.fx.shake(0.25);
    this.lastResult = { kind: 'complete', job, pay, rankUp, newBest, rank: this.rank() };
    this.emit('levelComplete', { level: d.jobs, type: job.type, payout: pay.total, rankUp });
    this.endJobCommon();
    this.ui.showResult(this.lastResult);
    if (rankUp || newBest) this.emit('happyMoment', { reason: rankUp ? 'rank_up' : 'best_payout' });
  }

  failJob(reason) {
    const job = this.jobs.current();
    const d = this.save.data;
    let bail = 0;
    if (reason === 'busted') {
      bail = Math.min(d.cash, Math.round((150 + d.cash * 0.12) / 10) * 10);
      this.audio.bustedHit();
      this.fx.doFlash(C.coral, 0.35);
    } else this.audio.fail();
    this.lastResult = { kind: reason, job, bail, canExtend: reason === 'timeup' && !job.extendUsed };
    this.emit('gameOver', { reason, level: d.jobs + 1, type: job.type });
    this.endJobCommon();
    this.ui.showResult(this.lastResult);
  }

  endJobCommon() {
    this.setState('result');
    this.audio.intensity = 0.2;
    this.audio.silenceLoops();
    this.markers = [];
    this.route = null;
    this.target = null;
    this.input.clear();
  }

  /** Leave the result screen. `choice`: 'next' | 'bail' | 'workshop'. */
  continueFromResult(after) {
    const r = this.lastResult;
    if (!r) return;
    const resolve = () => {
      if (r.kind === 'busted') {
        this.save.data.cash -= r.bail || 0;
        this.respawnAfterBust();
      }
      this.jobs.clear();
      this.save.save();
      this.lastResult = null;
      if (after === 'workshop') {
        this.ui.showWorkshop(() => this.startJob());
        return;
      }
      if (after === 'roam') {
        this.enterFreeRoam();
        return;
      }
      this.startJob();
    };
    // natural break between jobs; skipped during the first two story jobs
    if (this.save.data.jobs > 2 || r.kind !== 'complete') this.adBreak(r.kind === 'complete' ? 'levelComplete' : 'gameOver', resolve);
    else resolve();
  }

  respawnAfterBust() {
    this.heat.reset();
    this.traffic.cars = this.traffic.cars.filter((c) => !c.isPolice);
    this.spawnAtGarage();
    const g = this.world.garage;
    this.camera.x = g.carX;
    this.camera.y = g.carY;
    this.fx.reset();
  }

  /** Rewarded: lawyer (no bail) or +30 s. */
  rewardedFor(kind, button) {
    const r = this.lastResult;
    if (!r) return;
    this.requestRewardedAd(
      () => {
        if (kind === 'lawyer') {
          r.bail = 0;
          this.ui.toast(t('watchAdLawyer'), 'good');
          this.continueAfterReward();
        } else if (kind === 'extend') {
          const job = this.jobs.current();
          job.extendUsed = true;
          job.time = 30;
          job.lowTimeWarned = false;
          this.lastResult = null;
          this.ui.hideResult();
          this.setState('playing');
          this.audio.intensity = 0.5;
          this.refreshRoute(true);
        }
      },
      () => {
        this.ui.toast(t('adUnavailable'), 'warn');
        if (button) this.ui.setButtonLoading(button, false);
      },
      button,
    );
  }

  continueAfterReward() {
    const r = this.lastResult;
    this.ui.hideResult();
    if (r.kind === 'busted') this.respawnAfterBust();
    this.jobs.clear();
    this.lastResult = null;
    this.save.save();
    this.startJob();
  }

  // ------------------------------------------------------------ ads
  adBreak(kind, done) {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(guard);
      this.resume('ad');
      done();
    };
    // a stuck SDK must never soft-lock the game
    const guard = setTimeout(finish, 45000);
    this.pause('ad');
    try {
      this.ads.interstitial(finish, kind);
    } catch (e) {
      finish();
    }
  }

  isRewardedAvailable() {
    try {
      return !!this.ads.isRewardedAvailable();
    } catch (e) {
      return false;
    }
  }

  requestRewardedAd(onSuccess, onFail, button) {
    if (!this.isRewardedAvailable()) {
      onFail && onFail('unavailable');
      return;
    }
    let settled = false;
    if (button) this.ui.setButtonLoading(button, true);
    const settle = (ok, err) => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      this.resume('ad');
      if (button) this.ui.setButtonLoading(button, false);
      if (ok) onSuccess && onSuccess();
      else onFail && onFail(err);
    };
    const guard = setTimeout(() => settle(false, 'timeout'), 60000);
    this.pause('ad');
    try {
      this.ads.rewarded(() => settle(true), (e) => settle(false, e));
    } catch (e) {
      settle(false, e);
    }
  }

  // ------------------------------------------------------------ workshop / settings
  buyUpgrade(key) {
    const d = this.save.data;
    const lvl = d.upgrades[key];
    if (lvl >= UPGRADES[key].max) return false;
    const cost = upgradeCost(key, lvl);
    if (d.cash < cost) {
      this.audio.denied();
      return false;
    }
    d.cash -= cost;
    d.upgrades[key] = lvl + 1;
    this.save.save();
    if (this.player.car) this.applyMods(this.player.car);
    this.audio.cash(2);
    return true;
  }

  setSetting(key, value) {
    const s = this.save.data.settings;
    s[key] = value;
    if (key === 'music') this.audio.setMusic(value);
    if (key === 'sfx') this.audio.setSfx(value);
    if (key === 'radio') this.audio.setStation(value);
    this.save.save();
  }

  resetProgress() {
    this.save.reset();
    this.audio.setMusic(this.save.data.settings.music);
    this.audio.setSfx(this.save.data.settings.sfx);
    this.ui.showMenu();
  }

  /** WebGL city when the device supports it; the 2D renderer otherwise. */
  makeRenderer() {
    const want = this.options.renderer || (typeof location !== 'undefined' && /[?&]renderer=2d/.test(location.search) ? '2d' : '3d');
    if (want !== '2d') {
      try {
        const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
        const lowPower = coarse || (navigator.hardwareConcurrency || 8) <= 4;
        return new Renderer3D(this.ui.canvas, this.world, { lowPower });
      } catch (err) {
        // a canvas that tried WebGL cannot give a 2D context: swap in a fresh one
        const fresh = this.ui.canvas.cloneNode(false);
        this.ui.canvas.replaceWith(fresh);
        this.ui.canvas = fresh;
        this.rendererError = String((err && err.message) || err);
      }
    }
    return new Renderer(this.ui.canvas, this.world);
  }

  // ------------------------------------------------------------ main loop
  frame(ts) {
    if (this.destroyed) return;
    this.raf = requestAnimationFrame((n) => this.frame(n));
    let dt = (ts - this.last) / 1000;
    this.last = ts;
    if (!(dt > 0)) dt = 0;
    dt = Math.min(dt, 0.1);
    const hardPaused = this.pauseReasons.has('hidden') || this.pauseReasons.has('ad') || this.pauseReasons.has('platform');
    if (!hardPaused) this.time += dt;
    const simRunning = (this.state === 'playing' || this.state === 'menu') && this.pauseReasons.size === 0;
    if (simRunning) {
      this.acc += dt;
      let n = 0;
      while (this.acc >= STEP && n < MAX_STEPS) {
        this.savePrev();
        this.step(STEP);
        this.acc -= STEP;
        n++;
      }
      if (n === MAX_STEPS) this.acc = 0;
    }
    else if (!hardPaused) {
      // keep screen flash / shake settling while the world is frozen behind a menu
      this.fx.flash.a *= Math.exp(-6 * dt);
      this.fx.trauma = Math.max(0, this.fx.trauma - dt * 1.6);
    }
    const alpha = simRunning ? this.acc / STEP : 1;
    this.updateCamera(dt, alpha);
    this.renderer.draw(this, alpha);
    this.frameCount++;
    this.ui.update(dt);
    const pl = this.player;
    const car = pl.car;
    this.audio.listener.x = this.camera.x;
    this.audio.listener.y = this.camera.y;
    const active = this.gameplayActive;
    this.audio.update(dt, {
      inCar: active && !!car && !car.wrecked,
      throttle: car ? Math.abs(car.throttle) : 0,
      speedFrac: car ? clamp(car.speed / car.spec.maxSpeed, 0, 1) : 0,
      slip: car && active ? (car.slip > 0 ? car.slip : 0) : 0,
      sirenDist: active || this.state === 'menu' ? this.traffic.nearestSirenDist(this.camera.x, this.camera.y) : Infinity,
    });
    if (active) {
      this.audio.intensity = this.heat.stars > 0 ? 1 : 0.5;
      this.saveTimer += dt;
      if (this.saveTimer > 30 && this.dirty) {
        this.saveTimer = 0;
        this.dirty = false;
        this.save.save();
      }
    }
    this.input.endFrame();
  }

  savePrev() {
    for (const c of this.traffic.cars) c.savePrev();
    for (const p of this.traffic.peds) p.savePrev();
    this.player.ped.savePrev();
  }

  step(dt) {
    this.simTime += dt;
    const playing = this.state === 'playing';
    if (playing) this.controlPlayer(dt);
    this.traffic.update(dt);
    this.physics(dt);
    this.fx.update(dt);
    if (!playing || this.state !== 'playing') return;
    const bust = this.heat.update(dt);
    if (bust === 'busted') {
      if (this.freeRoam) this.bustInFreeRoam();
      else this.failJob('busted');
      return;
    }
    this.styleChecks(dt);
    this.garageService(dt);
    if (this.state !== 'playing') return;
    if (this.freeRoam) {
      this.updateFreeRoam(dt);
      return;
    }
    const res = this.jobs.update(dt);
    if (res === 'complete') this.completeJob();
    else if (res === 'timeup') this.failJob('timeup');
    if (this.state === 'playing') {
      this.routeTimer = (this.routeTimer || 0) - dt;
      if (this.routeTimer <= 0) this.refreshRoute(false);
      this.updateInteract();
    }
  }

  // ------------------------------------------------------------ player control
  controlPlayer(dt) {
    const pl = this.player;
    const inp = this.input.read();
    if (this.input.consume('pause')) {
      this.ui.openPause();
      return;
    }
    if (this.input.consume('horn')) {
      if (pl.car) {
        this.audio.playerHorn();
        this.traffic.alarm(pl.car.x, pl.car.y, 160);
      }
    }
    const wantsEnter = this.input.consume('enter');
    if (this.input.consume('radio')) this.cycleRadio();
    const wantsRecover = this.input.consume('recover');
    if (pl.car) {
      const car = pl.car;
      // stuck-vehicle detection: throttle held, going nowhere
      if (!car.wrecked && Math.abs(car.throttle) > 0.3 && car.speed < 14) pl.stuck = (pl.stuck || 0) + dt;
      else pl.stuck = Math.max(0, (pl.stuck || 0) - dt * 2);
      if (wantsRecover && !car.wrecked && car.speed < 60) {
        this.recoverCar(car);
        return;
      }
      if (car.wrecked) {
        car.throttle = 0;
        car.steer = 0;
        pl.ejectTimer += dt;
        if (pl.ejectTimer > 0.7) this.exitCar(true);
        return;
      }
      if (wantsEnter && car.speed < 120) {
        this.exitCar(false);
        return;
      }
      if (inp.absolute) {
        // touch: point the stick where you want to go
        const diff = wrapAngle(inp.absolute.angle - car.angle);
        const reversing = car.fwdSpeed < -5;
        car.steer = clamp((reversing ? -diff : diff) * 2.2, -1, 1);
        car.throttle = inp.throttle < 0 ? -1 : clamp(inp.absolute.mag * 1.15, 0, 1) * (Math.abs(diff) > 2.4 && car.speed > 120 ? 0.3 : 1);
      } else {
        car.steer = inp.steer;
        car.throttle = inp.throttle;
      }
      car.handbrake = inp.handbrake;
    } else {
      const ped = pl.ped;
      if (pl.down > 0) {
        pl.down -= dt;
        ped.move(0, 0, dt, 4);
      } else {
        ped.move(inp.mx * 140, inp.my * 140, dt, 14);
        if (wantsEnter) this.tryEnterCar();
      }
    }
  }

  /** Put a stuck car back on the nearest clear lane, facing along the road. */
  recoverCar(car) {
    const tr = this.traffic;
    const n = this.world.nearestNode(car.x, car.y);
    let best = null;
    let bd = Infinity;
    const cands = [n, ...n.links.map((id) => this.world.nodes[id])];
    for (const a of cands) {
      for (const id of a.links) {
        const lane = tr.laneAt(a.id, id, 0);
        for (let s = 60; s < lane.len - 60; s += 30) {
          const q = tr.laneAt(a.id, id, s);
          const d = dist(q.x, q.y, car.x, car.y);
          if (d >= bd) continue;
          if (!this.world.isFree(q.x, q.y, 16)) continue;
          if (tr.cars.some((o) => o !== car && dist(o.x, o.y, q.x, q.y) < 56)) continue;
          bd = d;
          best = { x: q.x, y: q.y, angle: Math.atan2(q.dy, q.dx) };
        }
      }
    }
    if (!best) return false;
    car.x = car.px = best.x;
    car.y = car.py = best.y;
    car.angle = car.pangle = best.angle;
    car.vx = car.vy = car.angVel = 0;
    this.player.stuck = 0;
    this.fx.ring(best.x, best.y, C.amber, 50);
    this.audio.pickup();
    this.camera.x = best.x;
    this.camera.y = best.y;
    return true;
  }

  cycleRadio() {
    const name = this.audio.nextStation();
    this.save.data.settings.radio = this.audio.station;
    this.save.save();
    this.ui.toast(name ? `${t('radio')}: ${name}` : `${t('radio')}: ${t('off')}`, '', 1.4);
  }

  nearestEnterable() {
    const ped = this.player.ped;
    let best = null;
    let bd = Infinity;
    for (const c of this.traffic.cars) {
      if (c.isPolice || c.wrecked) continue;
      const d = dist(c.x, c.y, ped.x, ped.y);
      if (d < c.len / 2 + 22 && d < bd && c.speed < 140) {
        bd = d;
        best = c;
      }
    }
    return best;
  }

  tryEnterCar() {
    const car = this.nearestEnterable();
    if (!car) return;
    const pl = this.player;
    if (car.driver === 'ai') {
      // the driver hops out and runs; taking an occupied car draws attention
      const side = { x: -Math.sin(car.angle), y: Math.cos(car.angle) };
      const ped = this.traffic.addPed(car.x - side.x * 24, car.y - side.y * 24, 0, 0);
      ped.state = 'flee';
      ped.timer = 2.5;
      ped.fleeX = car.x;
      ped.fleeY = car.y;
      // a carjacking in front of a cruiser is an instant star; unseen, it is only reported later
      this.heat.add(this.traffic.policeWitness(car.x, car.y) ? 1.2 : 0.4);
    }
    if (car.parkedSpot) {
      car.parkedSpot.car = null;
      car.parkedSpot = null;
    }
    car.driver = 'player';
    car.ai = null;
    car.keep = true;
    this.applyMods(car);
    pl.car = car;
    this.audio.door();
    this.ui.toast(null);
  }

  exitCar(forced) {
    const pl = this.player;
    const car = pl.car;
    if (!car) return;
    const side = { x: -Math.sin(car.angle), y: Math.cos(car.angle) };
    const ped = pl.ped;
    const candidates = [
      [car.x - side.x * (car.wid / 2 + 12), car.y - side.y * (car.wid / 2 + 12)],
      [car.x + side.x * (car.wid / 2 + 12), car.y + side.y * (car.wid / 2 + 12)],
      [car.x - Math.cos(car.angle) * (car.len / 2 + 12), car.y - Math.sin(car.angle) * (car.len / 2 + 12)],
      [car.x + Math.cos(car.angle) * (car.len / 2 + 12), car.y + Math.sin(car.angle) * (car.len / 2 + 12)],
    ];
    let placed = candidates.find(([x, y]) => this.world.isFree(x, y, 8));
    if (!placed) placed = candidates[0];
    ped.x = ped.px = placed[0];
    ped.y = ped.py = placed[1];
    ped.vx = car.vx * 0.3;
    ped.vy = car.vy * 0.3;
    ped.angle = car.angle;
    car.driver = null;
    car.throttle = 0;
    car.steer = 0;
    car.keep = car === pl.ownCar;
    pl.car = null;
    pl.ejectTimer = 0;
    this.audio.door();
    if (forced) {
      this.ui.toast(t('carWrecked'), 'danger', 2.4);
      const j = this.jobs.current();
      if (j && j.type === 'fare' && j.carried && !j.done) {
        const r = this.jobs.onImpact(1);
        if (r === 'fareleft') this.failJob('fareleft');
      }
    }
  }

  updateInteract() {
    const pl = this.player;
    let next = null;
    if (pl.car) {
      if (!pl.car.wrecked && (pl.stuck || 0) > 2.2) next = 'recoverCar';
      else if (pl.car.speed < 25 && !pl.car.wrecked && this.simTime - (this._jobStartAt || 0) > 6) next = 'exitCar';
    } else {
      const c = this.nearestEnterable();
      if (c) next = c.driver === 'ai' ? 'stealCar' : 'enterCar';
    }
    if (next !== this.interact) {
      this.interact = next;
      this.ui.setInteract(next);
    }
  }

  // ------------------------------------------------------------ physics & collisions
  physics(dt) {
    const cars = this.traffic.cars;
    const pl = this.player;
    const playing = this.state === 'playing';
    for (const c of cars) {
      c.step(dt);
      if (c.wrecked) {
        c.wreckTime += dt;
        if (c.wreckTime < 6 && this.traffic.inView(c.x, c.y) && Math.random() < 0.3) this.fx.smoke(c.x, c.y, 0, -10, rgba(C.slate, 0.6), 8);
      } else if (c.healthFrac < 0.4 && Math.random() < (0.4 - c.healthFrac) * 0.9 && this.traffic.inView(c.x, c.y)) {
        // a damaged engine smokes from under the bonnet
        const fx = c.x + Math.cos(c.angle) * c.len * 0.3;
        const fy = c.y + Math.sin(c.angle) * c.len * 0.3;
        this.fx.smoke(fx, fy, c.vx * 0.2, c.vy * 0.2, rgba(c.healthFrac < 0.2 ? C.ink : C.mist, 0.45), 5);
      }
      const impact = collideCarStatic(c, this.world);
      if (impact > 110) this.onCarImpact(c, null, impact, c._hitNx, c._hitNy);
      // keep cars inside the playable rectangle even in pathological cases
      if (!(Number.isFinite(c.x) && Number.isFinite(c.y))) {
        c.x = c.px;
        c.y = c.py;
        c.vx = c.vy = 0;
      }
    }
    for (let i = 0; i < cars.length; i++) {
      for (let j = i + 1; j < cars.length; j++) {
        const a = cars[i];
        const b = cars[j];
        const imp = collideCars(a, b);
        if (imp > 90) this.onCarImpact(a, b, imp);
      }
    }
    // pedestrians (and the on-foot player)
    const peds = this.traffic.peds;
    const pedList = pl.car ? peds : peds.concat([pl.ped]);
    for (const p of pedList) {
      if (p.state === 'board') continue;
      for (const c of cars) {
        const sp = collidePedCar(p, c);
        if (sp < 0) continue;
        if (p.isPlayer) {
          if (sp > 150 && pl.down <= 0) {
            pl.down = 1.1;
            p.vx = c.vx * 0.5;
            p.vy = c.vy * 0.5;
            this.fx.shake(0.4);
            this.audio.thud(p.x, p.y);
          }
          continue;
        }
        if (sp > 100 && p.state !== 'down') {
          p.state = 'down';
          p.timer = 2.2;
          p.vx = c.vx * 0.7;
          p.vy = c.vy * 0.7;
          p.angle = Math.atan2(c.vy, c.vx);
          this.audio.thud(p.x, p.y);
          if (c === pl.car && playing) {
            if (!p._hitByPlayer) this.heat.add(this.traffic.policeWitness(p.x, p.y) ? 1.05 : 0.5);
            p._hitByPlayer = true;
            this.fx.shake(0.15);
            const r = this.jobs.onImpact(0.15);
            if (r === 'fareleft') {
              this.failJob('fareleft');
              return;
            }
          }
        }
      }
    }
    if (!pl.car) {
      const hit = this.world.resolveCircle(pl.ped, pl.ped.r);
      void hit;
    } else {
      pl.ped.x = pl.car.x;
      pl.ped.y = pl.car.y;
    }
  }

  onCarImpact(a, b, impact, nx, ny) {
    const pl = this.player;
    const playing = this.state === 'playing';
    const involvesPlayer = !!pl.car && (a === pl.car || b === pl.car);
    const dmg = Math.max(0, (impact - 90) * 0.1);
    const wreckedA = a.damage(dmg * (b ? b.mass / a.mass : 1));
    const wreckedB = b ? b.damage(dmg * (a.mass / b.mass)) : false;
    const x = b ? (a.x + b.x) / 2 : a.x;
    const y = b ? (a.y + b.y) / 2 : a.y;
    if (this.traffic.inView(x, y, 100)) {
      if (impact > 160) this.fx.sparks(x, y, nx || (b ? a.x - b.x : 0), ny || (b ? a.y - b.y : 0), Math.min(14, Math.round(impact / 40)));
      if (impact > 300) this.fx.debris(x, y, a.color, 5);
      this.audio.crash(impact / 600, x, y);
      if (impact > 200) this.traffic.alarm(x, y, 180);
    }
    if (!playing) return;
    if (involvesPlayer) {
      this.fx.shake(Math.min(0.55, impact / 900));
      if (impact > 380) this.fx.doFlash(C.coral, 0.12);
      this.drift.t = 0; // a crash ends a drift
      const other = a === pl.car ? b : a;
      if (other && other.isPolice && pl.car.speed > 140 && pl.car.speed >= other.speed * 0.8 && (other._ramCool || 0) < this.simTime) {
        other._ramCool = this.simTime + 1;
        this.heat.add(0.55);
      }
      if (other && other.isPolice && (a === pl.car ? wreckedB : wreckedA)) {
        this.heat.add(1);
        this.traffic.requestBackup();
      }
      const r = this.jobs.onImpact(impact / 2200);
      if (r === 'fareleft') this.failJob('fareleft');
    }
  }

  // ------------------------------------------------------------ style & services
  styleChecks(dt) {
    const pl = this.player;
    const car = pl.car;
    const dr = this.drift;
    if (!car || car.wrecked) {
      dr.t = 0;
      return;
    }
    const drifting = car.speed > 170 && car.slip > 105;
    // skid marks and smoke from the rear wheels
    if (car.slip > 95 || (car.braking && car.speed > 220)) {
      const c = Math.cos(car.angle);
      const s = Math.sin(car.angle);
      const rx = car.x - c * car.len * 0.32;
      const ry = car.y - s * car.len * 0.32;
      const ox = -s * car.wid * 0.38;
      const oy = c * car.wid * 0.38;
      if (car._skid) {
        this.fx.skid(car._skid[0], car._skid[1], rx + ox, ry + oy);
        this.fx.skid(car._skid[2], car._skid[3], rx - ox, ry - oy);
      }
      car._skid = [rx + ox, ry + oy, rx - ox, ry - oy];
      if (Math.random() < 0.5) this.fx.smoke(rx, ry, -car.vx * 0.1, -car.vy * 0.1);
    } else car._skid = null;

    if (drifting) {
      dr.t += dt;
      dr.off = 0;
    } else if (dr.t > 0) {
      dr.off += dt;
      if (dr.off > 0.3) {
        if (dr.t > 0.8) {
          const amount = Math.min(300, Math.round((dr.t * 30) / 5) * 5);
          this.give(amount, car.x, car.y, t('drift'));
          this.emit('happyMoment', { reason: 'drift' });
        }
        dr.t = 0;
        dr.off = 0;
      }
    }
    // near misses: a close pass at speed pays out if no crash follows within 0.3 s
    if (car.speed > 240) {
      for (const o of this.traffic.cars) {
        if (o === car || o.wrecked || (o._nm || 0) > this.simTime) continue;
        const dx = o.x - car.x;
        const dy = o.y - car.y;
        const reach = (o.len + car.len) / 2 + 14;
        if (dx * dx + dy * dy > reach * reach) continue;
        const gap = Math.hypot(dx, dy) - (o.wid + car.wid) / 2;
        const rel = Math.hypot(o.vx - car.vx, o.vy - car.vy);
        if (gap > 2 && gap < 14 && rel > 230) {
          o._nm = this.simTime + 4;
          o._nmPending = this.simTime + 0.3;
          o._nmHp = o.health;
          o._nmMine = car.health;
        }
      }
    }
    for (const o of this.traffic.cars) {
      if (!o._nmPending || o._nmPending > this.simTime) continue;
      o._nmPending = 0;
      if (o.health === o._nmHp && car.health === o._nmMine) {
        this.give(25, car.x, car.y, t('nearMiss'));
        this.audio.whoosh();
      }
    }
  }

  garageService(dt) {
    const g = this.world.garage;
    const pl = this.player;
    const inPad = (x, y) => Math.abs(x - g.carX) < 60 && y > g.doorY && y < g.y + 60;
    // safehouse: lying low at Juno's with no cruiser in sight clears the heat
    const me = pl.pos();
    const heat = this.heat;
    if (heat.stars > 0 && inPad(me.x, me.y) && !heat.seen && pl.speed() < 60) {
      heat.hide += dt;
      if (heat.hide > 1.6) {
        heat.clear();
        for (const c of this.traffic.cars) if (c.isPolice && c.ai) c.ai.leaving = true;
        this.audio.heatLost();
        this.ui.toast(t('safehouse'), 'good', 2);
        this.emit('happyMoment', { reason: 'heat_lost' });
      }
    } else heat.hide = Math.max(0, heat.hide - dt * 2);
    if (pl.car && !pl.car.wrecked && inPad(pl.car.x, pl.car.y) && pl.car.speed < 90 && pl.car.health < pl.car.maxHealth) {
      pl.car.health = Math.min(pl.car.maxHealth, pl.car.health + pl.car.maxHealth * 0.6 * dt);
      if (!this._repairToast) {
        this._repairToast = true;
        this.audio.pickup();
        this.ui.toast('\u2714', 'good', 0.8);
      }
    } else this._repairToast = false;
    // on foot at the garage without a working car: Juno rolls out a fresh one
    if (!pl.car && inPad(pl.ped.x, pl.ped.y)) {
      const own = pl.ownCar;
      if (!own || own.wrecked || dist(own.x, own.y, g.carX, g.carY) > 500) {
        const blocked = this.traffic.cars.some((c) => c !== own && dist(c.x, c.y, g.carX, g.carY) < 50);
        if (!blocked && dist(pl.ped.x, pl.ped.y, g.carX, g.carY) > 40) {
          if (own) {
            const idx = this.traffic.cars.indexOf(own);
            if (idx >= 0 && (own.wrecked || !this.traffic.inView(own.x, own.y))) this.traffic.cars.splice(idx, 1);
            else own.keep = false;
          }
          const car = new Car('coupe', g.carX, g.carY, g.carAngle, C.amber);
          car.driver = null;
          car.keep = true;
          this.traffic.cars.push(car);
          pl.ownCar = car;
          this.fx.ring(g.carX, g.carY, C.amber, 60);
        }
      }
    }
  }

  // ------------------------------------------------------------ route / target
  refreshRoamRoute(force) {
    const p = this.player.pos();
    const offers = this.offers || [];
    this.markers = offers.map((o) => ({ x: o.x, y: o.y, r: 46, color: o.color, icon: o.icon }));
    let best = null;
    let bd = Infinity;
    for (const o of offers) {
      const d = dist(p.x, p.y, o.x, o.y);
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
    this.ui.setObjective(t('roamObjective'), C.teal);
    if (!best) {
      this.route = null;
      this.target = null;
      return;
    }
    this.target = { x: best.x, y: best.y, color: best.color };
    const key = `roam|${Math.round(best.x)}|${Math.round(best.y)}`;
    if (force || key !== this._fieldKey) {
      this._fieldKey = key;
      this.routeField = this.world.flowField(best.x, best.y, this.routeField);
    }
    this.route = this.simplifyRoute(this.world.tracePath(this.routeField, p.x, p.y, 260), p, best.x, best.y);
  }

  simplifyRoute(raw, p, tx, ty) {
    const out = [{ x: p.x, y: p.y }];
    for (let k = 1; k < raw.length - 1; k++) {
      const a = raw[k - 1];
      const b = raw[k];
      const c = raw[k + 1];
      if ((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) !== 0) out.push(b);
    }
    if (raw.length) out.push(raw[raw.length - 1]);
    out.push({ x: tx, y: ty });
    if (out.length > 1 && dist(out[0].x, out[0].y, out[1].x, out[1].y) < 30) out.splice(1, 1);
    return out;
  }

  refreshRoute(force) {
    this.routeTimer = 0.3;
    if (this.freeRoam) {
      this.refreshRoamRoute(force);
      return;
    }
    const info = this.jobs.stageInfo();
    if (!info) {
      this.route = null;
      this.target = null;
      this.markers = [];
      return;
    }
    const j = this.jobs.current();
    let tx = info.x;
    let ty = info.y;
    if (info.kind === 'board' && j.passenger) {
      tx = j.passenger.x;
      ty = j.passenger.y;
    }
    this.target = { x: tx, y: ty, color: info.color };
    this.markers = [{ x: tx, y: ty, r: info.kind === 'board' ? 40 : 46, color: info.color, icon: info.icon }];
    const key = `${j.stage}|${Math.round(tx)}|${Math.round(ty)}`;
    if (force || key !== this._fieldKey) {
      this._fieldKey = key;
      this.routeField = this.world.flowField(tx, ty, this.routeField);
    }
    const p = this.player.pos();
    const raw = this.world.tracePath(this.routeField, p.x, p.y, 260);
    // simplify: drop collinear points, then anchor to the exact target
    const out = [{ x: p.x, y: p.y }];
    for (let k = 1; k < raw.length - 1; k++) {
      const a = raw[k - 1];
      const b = raw[k];
      const c = raw[k + 1];
      if ((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) !== 0) out.push(b);
    }
    if (raw.length) out.push(raw[raw.length - 1]);
    out.push({ x: tx, y: ty });
    if (out.length > 1 && dist(out[0].x, out[0].y, out[1].x, out[1].y) < 30) out.splice(1, 1);
    this.route = out;
    this.ui.setObjective(info.text, info.color);
  }

  // ------------------------------------------------------------ camera
  updateCamera(dt, alpha) {
    const cam = this.camera;
    const w = this.renderer.w;
    const h = this.renderer.h;
    const base = clamp(Math.min(w, h) / 680, 0.5, 1.8);
    if (this.state === 'menu' || this.state === 'boot') {
      // slow glide between landmarks behind the title screen
      const lm = this.world.landmarks;
      cam.attract += dt * 0.045;
      const i = Math.floor(cam.attract) % lm.length;
      const a = lm[i];
      const b = lm[(i + 1) % lm.length];
      const f = cam.attract % 1;
      const e = f * f * (3 - 2 * f);
      const tx = lerp(a.x, b.x, e);
      const ty = lerp(a.y, b.y, e);
      const k = damp(0.8, dt);
      cam.x += (tx - cam.x) * k;
      cam.y += (ty - cam.y) * k;
      cam.zoom += (base * 0.82 - cam.zoom) * damp(2, dt);
    } else {
      const pl = this.player;
      const o = pl.car || pl.ped;
      const x = lerp(o.px, o.x, alpha);
      const y = lerp(o.py, o.y, alpha);
      const look = pl.car ? 0.42 : 0.2;
      let lx = o.vx * look;
      let ly = o.vy * look;
      const ll = Math.hypot(lx, ly);
      if (ll > 190) {
        lx *= 190 / ll;
        ly *= 190 / ll;
      }
      cam.lx = (cam.lx || 0) + (lx - (cam.lx || 0)) * damp(2.5, dt);
      cam.ly = (cam.ly || 0) + (ly - (cam.ly || 0)) * damp(2.5, dt);
      const tx = x + cam.lx;
      const ty = y + cam.ly;
      const k = damp(9, dt);
      cam.x += (tx - cam.x) * k;
      cam.y += (ty - cam.y) * k;
      const sf = pl.car ? clamp(pl.car.speed / 480, 0, 1) : 0;
      const tz = base * (1 - 0.2 * sf) * (pl.car ? 1 : 1.12);
      cam.zoom += (tz - cam.zoom) * damp(1.6, dt);
    }
    const sh = this.fx.shakeOffset(this.time);
    cam.shakeX = sh.x;
    cam.shakeY = sh.y;
    const hw = w / 2 / cam.zoom;
    const hh = h / 2 / cam.zoom;
    cam.view.x0 = cam.x - hw;
    cam.view.x1 = cam.x + hw;
    cam.view.y0 = cam.y - hh;
    cam.view.y1 = cam.y + hh;
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    if (this._unbind) this._unbind();
    if (this.input) this.input.destroy();
  }
}

function frame() {
  // yield to the browser between loading steps (timer fallback for hidden tabs)
  return new Promise((r) => {
    let done = false;
    const f = () => {
      if (!done) {
        done = true;
        r();
      }
    };
    requestAnimationFrame(f);
    setTimeout(f, 60);
  });
}

export { rand };
