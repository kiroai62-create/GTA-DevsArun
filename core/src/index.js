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

// Test builds only (scripts/build-all.js --test). Compiled out of every shipped bundle.
/* global __TEST__ */
if (typeof __TEST__ !== 'undefined' && __TEST__) window.__qrCore = () => core;

export default Game;
