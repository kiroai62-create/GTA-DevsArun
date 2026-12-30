// GameMonetize wrapper (same SDK family as GameDistribution).
// SDK_OPTIONS is defined in index.html before the SDK script. sdk.showBanner()
// runs when the player presses Play and between jobs; SDK_GAME_PAUSE /
// SDK_GAME_START pause and resume the game around the ad. The GameMonetize
// HTML5 SDK has no documented rewarded format, so rewarded buttons stay hidden.
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');
  var state = window.__qrGM;
  var pendingBreak = null; // { done, started, timer }

  function sdk() {
    return typeof window.sdk !== 'undefined' && window.sdk && typeof window.sdk.showBanner === 'function' ? window.sdk : null;
  }

  function endBreak() {
    if (!pendingBreak) return;
    var b = pendingBreak;
    pendingBreak = null;
    clearTimeout(b.timer);
    b.done();
  }

  state.onEvent = function (event) {
    switch (event.name) {
      case 'SDK_GAME_PAUSE':
        Game.pause('platform');
        if (pendingBreak) {
          pendingBreak.started = true;
          clearTimeout(pendingBreak.timer);
          // hard cap in case SDK_GAME_START never arrives
          pendingBreak.timer = setTimeout(endBreak, 40000);
        }
        break;
      case 'SDK_GAME_START':
        Game.resume('platform');
        endBreak();
        break;
      case 'SDK_READY':
        state.ready = true;
        break;
      default:
        break;
    }
  };

  // events that arrived before this script ran (usually SDK_READY)
  state.queue.splice(0).forEach(state.onEvent);

  function adBreak(done) {
    var s = sdk();
    if (!s) return done();
    pendingBreak = { done: done, started: false, timer: 0 };
    // showBanner is fire-and-forget; if no ad starts shortly, carry on
    pendingBreak.timer = setTimeout(endBreak, 1800);
    try {
      s.showBanner();
    } catch (e) {
      endBreak();
    }
  }

  Game.setAdProvider({
    preroll: adBreak,
    interstitial: adBreak,
    rewarded: function (onSuccess, onFail) { onFail('unsupported'); },
    isRewardedAvailable: function () { return false; },
  });

  Game.init(container, { language: navigator.language });
})();
