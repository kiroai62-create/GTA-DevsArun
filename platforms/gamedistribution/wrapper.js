// GameDistribution wrapper (GD-HTML5 SDK).
// GD_OPTIONS is defined in index.html before the SDK script so the SDK loads at
// page start. SDK_GAME_PAUSE / SDK_GAME_START pause and resume the game (and its
// audio) around every ad. showAd() runs when the player presses Play and at each
// break between jobs; rewarded ads only run from an explicit button press.
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');
  var state = (window.__qrGD = window.__qrGD || { ready: false, rewardedReady: false, onEvent: null });

  function sdk() {
    return typeof window.gdsdk !== 'undefined' && window.gdsdk && typeof window.gdsdk.showAd === 'function' ? window.gdsdk : null;
  }

  function preloadRewarded() {
    var s = sdk();
    if (!s || typeof s.preloadAd !== 'function') return;
    try {
      s.preloadAd('rewarded')
        .then(function () { state.rewardedReady = true; })
        .catch(function () { state.rewardedReady = false; });
    } catch (e) {
      state.rewardedReady = false;
    }
  }

  // Events from GD_OPTIONS.onEvent (see index.html) land here.
  state.onEvent = function (event) {
    switch (event.name) {
      case 'SDK_READY':
        state.ready = true;
        preloadRewarded();
        break;
      case 'SDK_GAME_PAUSE':
        Game.pause('platform');
        break;
      case 'SDK_GAME_START':
        Game.resume('platform');
        break;
      default:
        break;
    }
  };
  if (state.pendingReady) state.onEvent({ name: 'SDK_READY' });

  function show(type) {
    var s = sdk();
    if (!s) return Promise.reject(new Error('sdk unavailable'));
    try {
      return Promise.resolve(type ? s.showAd(type) : s.showAd());
    } catch (e) {
      return Promise.reject(e);
    }
  }

  Game.setAdProvider({
    preroll: function (done) {
      show().then(done, done);
    },
    interstitial: function (done) {
      show('interstitial').then(done, done);
    },
    rewarded: function (onSuccess, onFail) {
      show('rewarded').then(
        function () {
          state.rewardedReady = false;
          preloadRewarded();
          onSuccess();
        },
        function (e) {
          state.rewardedReady = false;
          preloadRewarded();
          onFail(e);
        },
      );
    },
    isRewardedAvailable: function () {
      return !!sdk() && state.rewardedReady;
    },
  });

  Game.init(container, { language: navigator.language });
})();
