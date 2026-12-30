// Playgama Bridge wrapper. One integration; Bridge maps it to the native SDK of
// whichever portal the build is published to.
// Startup order (mandatory for plain JS games):
//   1. bridge.initialize()  2. load the game, reporting setGameLoadingProgress()
//   3. platform.sendMessage('game_ready') once the first playable screen is up.
// Progress is stored ONLY through bridge.storage; language comes from
// bridge.platform.language; audio/pause follow the platform state events.
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');
  var KEY = 'quayside_rush_save';

  function safe(fn) {
    try {
      return fn();
    } catch (e) {
      return undefined;
    }
  }

  function start(bridge) {
    var B = bridge;
    var msg = function (m, p) {
      if (B) safe(function () { return p ? B.platform.sendMessage(m, p) : B.platform.sendMessage(m); });
    };
    var level = 0;
    var inLevel = false;

    Game.onLoadProgress(function (p) {
      if (B) safe(function () { B.setGameLoadingProgress(Math.round(p)); });
    });
    Game.onLoadComplete(function () { msg('game_ready'); });
    Game.onLevelStart(function (e) {
      level = e.level;
      inLevel = true;
      msg('level_started', { level: String(level) });
    });
    Game.onLevelComplete(function (e) {
      inLevel = false;
      msg('level_completed', { level: String(e.level) });
    });
    Game.onGameOver(function (e) {
      inLevel = false;
      msg('level_failed', { level: String(e.level) });
    });
    // pause menu / tab switch inside a job
    Game.onGameplayPause(function (e) {
      if (inLevel && e && e.midLevel && e.reasons.indexOf('user') >= 0) msg('level_paused', { level: String(level) });
    });
    Game.onGameplayResume(function (e) {
      if (inLevel && e && e.midLevel) msg('level_resumed', { level: String(level) });
    });
    Game.onHappyMoment(function (e) {
      if (e && e.reason === 'rank_up') msg('player_got_achievement');
    });

    function adv() {
      return B && B.advertisement ? B.advertisement : null;
    }

    Game.setAdProvider({
      preroll: function (done) { done(); },
      interstitial: function (done) {
        var a = adv();
        if (!a || !a.isInterstitialSupported) return done();
        var finished = false;
        var finish = function () {
          if (finished) return;
          finished = true;
          safe(function () { a.off(B.EVENT_NAME.INTERSTITIAL_STATE_CHANGED, onState); });
          done();
        };
        var onState = function (s) {
          if (s === 'closed' || s === 'failed') finish();
        };
        safe(function () { a.on(B.EVENT_NAME.INTERSTITIAL_STATE_CHANGED, onState); });
        // Bridge enforces the platform's ad interval itself; a too-early call simply fails
        if (safe(function () { a.showInterstitial('job_break'); return true; }) !== true) finish();
        setTimeout(function () {
          // if the ad never even started loading, don't hold the player
          if (!finished && a.interstitialState !== 'opened' && a.interstitialState !== 'loading') finish();
        }, 1500);
      },
      rewarded: function (onSuccess, onFail) {
        var a = adv();
        if (!a || !a.isRewardedSupported) return onFail('unsupported');
        var rewarded = false;
        var finished = false;
        var finish = function () {
          if (finished) return;
          finished = true;
          safe(function () { a.off(B.EVENT_NAME.REWARDED_STATE_CHANGED, onState); });
          // reward ONLY if the platform reported the 'rewarded' state
          if (rewarded) onSuccess();
          else onFail('not_rewarded');
        };
        var onState = function (s) {
          if (s === 'rewarded') rewarded = true;
          if (s === 'closed' || s === 'failed') finish();
        };
        safe(function () { a.on(B.EVENT_NAME.REWARDED_STATE_CHANGED, onState); });
        if (safe(function () { a.showRewarded('second_chance'); return true; }) !== true) finish();
      },
      isRewardedAvailable: function () {
        var a = adv();
        return !!(a && a.isRewardedSupported);
      },
    });

    var storage = {
      load: function () {
        if (!B || !B.storage) return Promise.resolve(null);
        return B.storage
          .get([KEY])
          .then(function (data) {
            var v = Array.isArray(data) ? data[0] : data && data[KEY];
            if (v && typeof v === 'object') return JSON.stringify(v);
            return typeof v === 'string' ? v : null;
          })
          .catch(function () { return null; });
      },
      save: function (str) {
        if (!B || !B.storage) return Promise.resolve();
        return Promise.resolve(safe(function () { return B.storage.set([KEY], [str]); })).catch(function () {});
      },
    };

    var language = (B && safe(function () { return B.platform.language; })) || navigator.language;
    var audioOn = B ? safe(function () { return B.platform.isAudioEnabled; }) : true;

    if (B) {
      safe(function () {
        B.platform.on(B.EVENT_NAME.PAUSE_STATE_CHANGED, function (isPaused) {
          if (isPaused) Game.pause('platform');
          else Game.resume('platform');
        });
      });
      safe(function () {
        B.platform.on(B.EVENT_NAME.AUDIO_STATE_CHANGED, function (isEnabled) {
          Game.setMuted(!isEnabled);
        });
      });
      // an ad may already be on screen when the game starts
      if (safe(function () { return B.advertisement.interstitialState; }) === 'opened') Game.pause('platform');
    }

    Game.init(container, { language: language, storage: storage, muted: audioOn === false });
  }

  var bridge = window.bridge;
  if (!bridge || typeof bridge.initialize !== 'function') return start(null);
  bridge
    .initialize()
    .then(function () { start(bridge); })
    .catch(function () { start(null); });
})();
