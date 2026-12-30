// Yandex Games wrapper (SDK v2).
// YaGames.init() -> ysdk. LoadingAPI.ready() when the menu is interactive,
// GameplayAPI.start()/stop() on every gameplay boundary (ads, menus, pause,
// tab switch), fullscreen ads between jobs, rewarded video on explicit opt-in,
// game_api_pause/resume honoured, language from environment.i18n.lang, and
// progress mirrored to player data so it follows the player across devices.
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');
  var KEY = 'quayside-rush.save.v1';

  function safe(fn) {
    try {
      return fn();
    } catch (e) {
      return undefined;
    }
  }

  function localAdapter() {
    var mem = null;
    return {
      get: function () {
        var v = safe(function () { return window.localStorage.getItem(KEY); });
        return v === undefined ? mem : v;
      },
      set: function (s) {
        mem = s;
        safe(function () { window.localStorage.setItem(KEY, s); });
      },
    };
  }

  function start(ysdk) {
    var local = localAdapter();
    var player = null;
    var running = false;

    function gpStart() {
      if (ysdk && !running) {
        running = true;
        safe(function () { ysdk.features.GameplayAPI.start(); });
      }
    }
    function gpStop() {
      if (ysdk && running) {
        running = false;
        safe(function () { ysdk.features.GameplayAPI.stop(); });
      }
    }

    Game.onLoadComplete(function () {
      if (ysdk) safe(function () { ysdk.features.LoadingAPI.ready(); });
    });
    Game.onGameplayStart(gpStart);
    Game.onGameplayResume(gpStart);
    Game.onGameplayPause(gpStop);

    if (ysdk) {
      safe(function () { ysdk.on('game_api_pause', function () { Game.pause('platform'); }); });
      safe(function () { ysdk.on('game_api_resume', function () { Game.resume('platform'); }); });
    }

    Game.setAdProvider({
      preroll: function (done) { done(); },
      interstitial: function (done) {
        if (!ysdk) return done();
        var finished = false;
        var finish = function () {
          if (!finished) {
            finished = true;
            done();
          }
        };
        try {
          ysdk.adv.showFullscreenAdv({
            callbacks: {
              onClose: finish, // also called when the SDK skips the ad (frequency limit)
              onError: finish,
              onOffline: finish,
            },
          });
        } catch (e) {
          finish();
        }
      },
      rewarded: function (onSuccess, onFail) {
        if (!ysdk) return onFail('unavailable');
        var rewarded = false;
        var finished = false;
        var finish = function (err) {
          if (finished) return;
          finished = true;
          if (rewarded) onSuccess();
          else onFail(err || 'closed');
        };
        try {
          ysdk.adv.showRewardedVideo({
            callbacks: {
              onRewarded: function () { rewarded = true; },
              onClose: function () { finish(); },
              onError: function (e) { finish(e || 'error'); },
            },
          });
        } catch (e) {
          finish(e);
        }
      },
      isRewardedAvailable: function () { return !!ysdk; },
    });

    // storage: newest of player data (cloud) and localStorage
    var storage = {
      load: function () {
        var localStr = local.get();
        if (!player) return Promise.resolve(localStr);
        return Promise.resolve(player.getData([KEY]))
          .then(function (data) {
            var cloud = data && typeof data[KEY] === 'string' ? data[KEY] : null;
            if (!cloud) return localStr;
            if (!localStr) return cloud;
            // keep whichever profile has more completed jobs
            var jc = safe(function () { return JSON.parse(cloud).jobs || 0; }) || 0;
            var jl = safe(function () { return JSON.parse(localStr).jobs || 0; }) || 0;
            return jl > jc ? localStr : cloud;
          })
          .catch(function () { return localStr; });
      },
      save: function (str) {
        local.set(str);
        if (!player) return Promise.resolve();
        var o = {};
        o[KEY] = str;
        return Promise.resolve(safe(function () { return player.setData(o, false); })).catch(function () {});
      },
    };

    var lang = (ysdk && safe(function () { return ysdk.environment.i18n.lang; })) || navigator.language;
    var boot = function () { Game.init(container, { language: lang, storage: storage }); };
    if (!ysdk) return boot();
    // unauthorised players still get a (lite) player object with cloud data
    Promise.race([
      Promise.resolve(safe(function () { return ysdk.getPlayer({ scopes: false }); })),
      new Promise(function (r) { setTimeout(r, 3000); }),
    ])
      .then(function (p) { player = p || null; })
      .catch(function () { player = null; })
      .then(boot);
  }

  if (typeof window.YaGames === 'undefined') return start(null);
  var done = false;
  var go = function (y) {
    if (!done) {
      done = true;
      start(y);
    }
  };
  setTimeout(function () { go(null); }, 8000);
  window.YaGames.init().then(go, function () { go(null); });
})();
