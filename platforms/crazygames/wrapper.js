// CrazyGames wrapper (SDK v3, Full Launch).
// Lifecycle: loadingStart/Stop around boot, gameplayStart/Stop on every real
// play/pause boundary, midgame ads between jobs, rewarded ads on explicit opt-in,
// muteAudio setting respected, progress saved through the SDK data module.
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');

  function sdkOrNull() {
    var cg = window.CrazyGames;
    return cg && cg.SDK ? cg.SDK : null;
  }

  function safe(fn) {
    try {
      return fn();
    } catch (e) {
      return undefined;
    }
  }

  function start(sdk) {
    var live = !!sdk && sdk.environment !== 'disabled';
    var playing = false;

    function gameplayStart() {
      if (live && !playing) {
        playing = true;
        safe(function () { sdk.game.gameplayStart(); });
      }
    }
    function gameplayStop() {
      if (live && playing) {
        playing = false;
        safe(function () { sdk.game.gameplayStop(); });
      }
    }

    Game.onLoadComplete(function () {
      if (live) safe(function () { sdk.game.loadingStop(); });
    });
    Game.onGameplayStart(gameplayStart);
    Game.onGameplayResume(gameplayStart);
    Game.onGameplayPause(gameplayStop);
    Game.onHappyMoment(function (e) {
      // happytime is for rare, genuinely celebratory moments only
      if (live && e && (e.reason === 'rank_up' || e.reason === 'best_payout')) safe(function () { sdk.game.happytime(); });
    });

    function requestAd(type, onDone, onError) {
      if (!live) return onError('unavailable');
      var settled = false;
      var finish = function (ok, err) {
        if (settled) return;
        settled = true;
        if (ok) onDone();
        else onError(err);
      };
      try {
        sdk.ad.requestAd(type, {
          adStarted: function () {},
          adFinished: function () { finish(true); },
          adError: function (err) { finish(false, err); },
        });
      } catch (e) {
        finish(false, e);
      }
    }

    Game.setAdProvider({
      // CrazyGames shows its own preroll; nothing extra before the first job
      preroll: function (done) { done(); },
      interstitial: function (done) {
        requestAd('midgame', done, function () { done(); });
      },
      rewarded: function (onSuccess, onFail) {
        requestAd('rewarded', onSuccess, onFail);
      },
      isRewardedAvailable: function () { return live; },
    });

    // muteAudio has priority over the in-game audio toggles
    var applySettings = function (s) {
      if (s && typeof s.muteAudio === 'boolean') Game.setMuted(s.muteAudio);
    };
    if (live) {
      safe(function () { applySettings(sdk.game.settings); });
      safe(function () { sdk.game.addSettingsChangeListener(applySettings); });
    }

    // progress: SDK data module (synced to the player's account), localStorage otherwise
    var storage;
    var data = live && safe(function () { return sdk.data; });
    if (data && typeof data.getItem === 'function') {
      var KEY = 'quayside-rush.save.v1';
      storage = {
        load: function () { return Promise.resolve(safe(function () { return data.getItem(KEY); }) || null); },
        save: function (str) {
          safe(function () { data.setItem(KEY, str); });
          return Promise.resolve();
        },
      };
    }

    if (live) safe(function () { sdk.game.loadingStart(); });
    Game.init(container, {
      language: navigator.language,
      storage: storage,
      muted: live && safe(function () { return sdk.game.settings.muteAudio; }) === true,
    });
  }

  var sdk = sdkOrNull();
  if (!sdk) return start(null); // SDK blocked (e.g. ad blocker): the game still runs
  var booted = false;
  var boot = function (s) {
    if (booted) return;
    booted = true;
    start(s);
  };
  // init can hang if the SDK host is unreachable; never let that block the game
  var guard = setTimeout(function () { boot(null); }, 8000);
  sdk
    .init()
    .then(function () {
      clearTimeout(guard);
      boot(sdk);
    })
    .catch(function () {
      clearTimeout(guard);
      boot(null);
    });
})();
