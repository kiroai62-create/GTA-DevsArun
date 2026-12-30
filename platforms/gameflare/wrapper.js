// GameFlare wrapper. GameFlare takes a plain HTML5 build with no portal SDK.
// The game makes no network requests after load (no multiplayer, no remote
// leaderboards), so there is nothing that needs an HTTPS endpoint. Ads are not
// integrated here: rewarded buttons stay hidden and job breaks continue at once.
(function () {
  'use strict';
  window.QuaysideRush.init(document.getElementById('game'), { language: navigator.language });
})();
