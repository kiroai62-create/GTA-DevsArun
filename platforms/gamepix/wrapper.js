// GamePix wrapper (JavaScript SDK v3, manual lifecycle).
// index.html sets GamePixConfig = { lifecycle: 'manual' } before the SDK loads.
// Loading progress -> lifecycle.loading(%), menu ready -> lifecycle.loaded(),
// first real gameplay -> lifecycle.gameStart(). pause/resume events stop the
// game and its audio. Progress uses localStorage, which GamePix syncs itself
// (the save key is read with getItem, never by enumerating storage).
(function () {
  'use strict';
  var Game = window.QuaysideRush;
  var container = document.getElementById('game');
  var GP = window.GamePix && window.GamePix.lifecycle ? window.GamePix : null;
  var loaded = false;

  function safe(fn) {
    try {
      return fn();
    } catch (e) {
      return undefined;
    }
  }

  if (GP) {
    // handlers must be idempotent: the SDK and the Player may both send pause
    safe(function () { GP.events.on('pause', function () { Game.pause('platform'); }); });
    safe(function () { GP.events.on('resume', function () { Game.resume('platform'); }); });
    safe(function () { GP.events.on('soundOff', function () { Game.setMuted(true); }); });
    safe(function () { GP.events.on('soundOn', function () { Game.setMuted(false); }); });

    Game.onLoadStart(function () { safe(function () { GP.lifecycle.loading(0); }); });
    Game.onLoadProgress(function (p) { safe(function () { GP.lifecycle.loading(Math.round(p)); }); });
    Game.onLoadComplete(function () {
      Promise.resolve(safe(function () { return GP.lifecycle.loaded(); })).then(function () { loaded = true; }, function () { loaded = true; });
    });
    Game.onGameplayStart(function () { safe(function () { GP.lifecycle.gameStart(); }); });
    Game.onLevelComplete(function (e) {
      if (loaded && e && e.rankUp) safe(function () { GP.happyMoment('rank_up'); });
    });
    Game.onGameOver(function (e) {
      if (loaded) safe(function () { GP.sadMoment(e && e.reason === 'busted' ? 'busted' : 'level_failed'); });
    });
  }

  Game.setAdProvider({
    preroll: function (done) { done(); },
    interstitial: function (done) {
      if (!GP || !loaded) return done();
      Promise.resolve(safe(function () { return GP.ads.interstitial(); })).then(done, done);
    },
    rewarded: function (onSuccess, onFail) {
      if (!GP || !loaded) return onFail('unavailable');
      Promise.resolve(safe(function () { return GP.ads.reward(); })).then(
        function (res) {
          if (res && res.success) onSuccess();
          else onFail(res && res.message);
        },
        onFail,
      );
    },
    isRewardedAvailable: function () { return !!GP && loaded; },
  });

  var lang = (GP && safe(function () { return GP.lang(); })) || navigator.language;
  Game.init(container, { language: lang });
})();
