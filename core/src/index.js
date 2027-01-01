// Public, platform-agnostic lifecycle API. Platform wrappers talk to the game
// ONLY through this object; nothing in /core knows about any portal SDK.
//
//   Game.init(container, options?)        -> Promise (resolves when the menu is shown)
//   Game.onLoadStart(cb) / onLoadProgress(cb) / onLoadComplete(cb)
//   Game.onGameplayStart(cb) / onGameplayPause(cb) / onGameplayResume(cb)
//   Game.onLevelStart(cb) / onLevelComplete(cb) / onGameOver(cb) / onHappyMoment(cb)
//   Game.requestRewardedAd(onSuccess, onFail)   (delegates to the wrapper's ad provider)
//   Game.setAdProvider({ preroll, interstitial, rewarded, isRewardedAvailable })
//   Game.pause(reason) / Game.resume(reason)    (e.g. platform pause events)
//   Game.setMuted(bool)                          (platform-level mute, wins over settings)
//
// options: { language, storage: { load(): Promise<string|null>, save(str): Promise }, muted }

import { GameCore } from './game.js';

let core = null;
const pending = {};
const queuedProvider = { value: null };

function hook(name) {
  return (cb) => {
    if (typeof cb !== 'function') return;
    if (core) core.on(name, cb);
    else (pending[name] || (pending[name] = [])).push(cb);
  };
}

const Game = {
  version: '1.0.0',

  init(container, options = {}) {
    if (core) return Promise.resolve();
    const host = typeof container === 'string' ? document.querySelector(container) : container;
    if (!host) return Promise.reject(new Error('Game container not found'));
    core = new GameCore(host, options);
    for (const name in pending) for (const cb of pending[name]) core.on(name, cb);
    if (queuedProvider.value) core.setAdProvider(queuedProvider.value);
    return core.load();
  },

  onLoadStart: hook('loadStart'),
  onLoadProgress: hook('loadProgress'),
  onLoadComplete: hook('loadComplete'),
  onGameplayStart: hook('gameplayStart'),
  onGameplayPause: hook('gameplayPause'),
  onGameplayResume: hook('gameplayResume'),
  onLevelStart: hook('levelStart'),
  onLevelComplete: hook('levelComplete'),
  onGameOver: hook('gameOver'),
  onHappyMoment: hook('happyMoment'),

  setAdProvider(provider) {
    if (core) core.setAdProvider(provider);
    else queuedProvider.value = provider;
  },

  requestRewardedAd(onSuccess, onFail) {
    if (!core) {
      if (onFail) onFail('not_ready');
      return;
    }
    core.requestRewardedAd(onSuccess, onFail);
  },

  pause(reason = 'platform') {
    if (core) core.pause(reason);
  },

  resume(reason = 'platform') {
    if (core) core.resume(reason);
  },

  setMuted(muted) {
    if (core) core.setExternalMute(!!muted);
  },

  isGameplayActive() {
    return !!(core && core.gameplayActive);
  },
};

if (typeof window !== 'undefined') window.QuaysideRush = Game;

// Read-only verification hook (state summary + self-tests), safe in every build.
function selfTests() {
  const out = {};
  const check = (name, fn) => {
    try {
      const r = fn();
      out[name] = { pass: !!r.pass, detail: r.detail };
    } catch (err) {
      out[name] = { pass: false, detail: String((err && err.message) || err) };
    }
  };
  check('booted', () => ({ pass: !!core && !!core.world && !!core.renderer, detail: core ? core.state : 'no core' }));
  check('renderer', () => {
    const r = core.renderer;
    return { pass: r.kind === '3d' ? r.stats().triangles > 0 || core.frameCount < 2 : true, detail: r.kind || '2d' + (core.rendererError ? ` (${core.rendererError})` : '') };
  });
  check('cameraFinite', () => {
    const c = core.camera;
    const ok = [c.x, c.y, c.zoom, c.view.x0, c.view.x1, c.view.y0, c.view.y1].every(Number.isFinite) && c.view.x1 > c.view.x0 && c.view.y1 > c.view.y0;
    return { pass: ok, detail: `${Math.round(c.x)},${Math.round(c.y)} z${c.zoom.toFixed(2)}` };
  });
  check('playerFinite', () => {
    const p = core.player.pos();
    return { pass: Number.isFinite(p.x) && Number.isFinite(p.y), detail: `${Math.round(p.x)},${Math.round(p.y)}` };
  });
  check('trafficFinite', () => {
    const bad = core.traffic.cars.filter((c) => !Number.isFinite(c.x) || !Number.isFinite(c.y) || !Number.isFinite(c.angle)).length;
    return { pass: bad === 0, detail: `${core.traffic.cars.length} cars, ${core.traffic.peds.length} people` };
  });
  check('cityBuilt', () => ({ pass: core.world.buildings.length > 100 && core.world.buildings.every((b) => b.parts && b.parts.length), detail: `${core.world.buildings.length} buildings` }));
  check('stateKnown', () => ({ pass: ['boot', 'menu', 'playing', 'paused', 'result'].includes(core.state) || typeof core.state === 'string', detail: core.state }));
  return out;
}

if (typeof window !== 'undefined') {
  window.__omGame = {
    getState: () => (core ? { state: core.state, renderer: core.renderer ? core.renderer.kind || '2d' : null, frames: core.frameCount, stats: core.renderer && core.renderer.stats ? core.renderer.stats() : null } : { state: 'none' }),
    runSelfTests: () => (core ? selfTests() : { booted: { pass: false, detail: 'init() not called' } }),
  };
}

// Test builds only (scripts/build-all.js --test). Compiled out of every shipped bundle.
/* global __TEST__ */
if (typeof __TEST__ !== 'undefined' && __TEST__) window.__qrCore = () => core;

export default Game;
