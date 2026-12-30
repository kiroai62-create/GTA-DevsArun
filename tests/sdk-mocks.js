// Recording mocks of each portal SDK, served in place of the real SDK URLs.
// Each mock pushes every call into window.__calls so tests can assert the wiring.
const log = `window.__calls = window.__calls || []; const L = (s) => window.__calls.push(s);`;

module.exports = {
  crazygames: {
    url: /sdk\.crazygames\.com/,
    body: `${log}
      window.CrazyGames = { SDK: {
        environment: 'crazygames',
        init: () => { L('init'); return Promise.resolve(); },
        game: {
          settings: { muteAudio: false, disableChat: false },
          loadingStart: () => L('loadingStart'), loadingStop: () => L('loadingStop'),
          gameplayStart: () => L('gameplayStart'), gameplayStop: () => L('gameplayStop'),
          happytime: () => L('happytime'),
          addSettingsChangeListener: (fn) => { window.__cgSettings = fn; L('settingsListener'); },
        },
        ad: { requestAd: (type, cb) => { L('requestAd:' + type); cb.adStarted(); setTimeout(cb.adFinished, 60); } },
        data: { _s: {}, getItem(k) { L('data.getItem'); return this._s[k] || null; }, setItem(k, v) { L('data.setItem'); this._s[k] = v; } },
      } };`,
  },
  gamedistribution: {
    url: /html5\.api\.gamedistribution\.com/,
    body: `${log}
      const ev = (name) => window.GD_OPTIONS.onEvent({ name });
      window.gdsdk = {
        showAd: (t) => { L('showAd:' + (t || 'default')); ev('SDK_GAME_PAUSE'); return new Promise((r) => setTimeout(() => { ev('SDK_GAME_START'); r(); }, 60)); },
        preloadAd: (t) => { L('preloadAd:' + t); return Promise.resolve(); },
      };
      L('sdk-loaded:' + window.GD_OPTIONS.gameId);
      setTimeout(() => ev('SDK_READY'), 10);`,
  },
  gamemonetize: {
    url: /api\.gamemonetize\.com/,
    body: `${log}
      const ev = (name) => window.SDK_OPTIONS.onEvent({ name });
      window.sdk = { showBanner: () => { L('showBanner'); ev('SDK_GAME_PAUSE'); setTimeout(() => ev('SDK_GAME_START'), 60); } };
      L('sdk-loaded:' + window.SDK_OPTIONS.gameId);
      setTimeout(() => ev('SDK_READY'), 10);`,
  },
  playgama: {
    url: /bridge\.playgama\.com/,
    body: `${log}
      const handlers = {};
      const on = (e, fn) => { (handlers[e] = handlers[e] || []).push(fn); };
      const off = (e, fn) => { handlers[e] = (handlers[e] || []).filter((f) => f !== fn); };
      const fire = (e, v) => (handlers[e] || []).slice().forEach((f) => f(v));
      window.bridge = {
        EVENT_NAME: { INTERSTITIAL_STATE_CHANGED: 'i', REWARDED_STATE_CHANGED: 'r', PAUSE_STATE_CHANGED: 'p', AUDIO_STATE_CHANGED: 'a' },
        initialize: () => { L('initialize'); return new Promise((r) => setTimeout(r, 30)); },
        setGameLoadingProgress: (p) => L('progress'),
        platform: { language: 'en', isAudioEnabled: true, sendMessage: (m) => L('msg:' + m), on },
        advertisement: {
          isInterstitialSupported: true, isRewardedSupported: true, interstitialState: 'closed', on, off,
          showInterstitial: (p) => { L('showInterstitial:' + p); fire('p', true); fire('i', 'opened'); setTimeout(() => { fire('i', 'closed'); fire('p', false); }, 60); },
          showRewarded: (p) => { L('showRewarded:' + p); fire('r', 'opened'); setTimeout(() => { fire('r', 'rewarded'); fire('r', 'closed'); }, 60); },
        },
        storage: { _s: {}, get(keys) { L('storage.get'); return Promise.resolve(keys.map((k) => this._s[k] || null)); }, set(keys, vals) { L('storage.set'); keys.forEach((k, i) => (this._s[k] = vals[i])); return Promise.resolve(); } },
      };`,
  },
  gamepix: {
    url: /integration\.gamepix\.com/,
    body: `${log}
      L('config:' + (window.GamePixConfig && window.GamePixConfig.lifecycle));
      window.GamePix = {
        lifecycle: { loading: (p) => L('loading'), loaded: () => { L('loaded'); return Promise.resolve({}); }, gameStart: () => { L('gameStart'); return true; } },
        events: { on: (e, fn) => { L('on:' + e); } },
        ads: {
          interstitial: () => { L('interstitial'); return new Promise((r) => setTimeout(() => r({ success: true }), 60)); },
          reward: () => { L('reward'); return new Promise((r) => setTimeout(() => r({ success: true }), 60)); },
        },
        happyMoment: (t) => L('happy:' + t), sadMoment: (t) => L('sad:' + t), lang: () => 'en',
      };`,
  },
  gameflare: { url: null, body: '' },
  yandexgames: {
    url: /\/sdk\.js$/,
    body: `${log}
      const ysdk = {
        features: { LoadingAPI: { ready: () => L('ready') }, GameplayAPI: { start: () => L('gpStart'), stop: () => L('gpStop') } },
        adv: {
          showFullscreenAdv: ({ callbacks }) => { L('fullscreen'); callbacks.onOpen && callbacks.onOpen(); setTimeout(() => callbacks.onClose(true), 60); },
          showRewardedVideo: ({ callbacks }) => { L('rewardedVideo'); callbacks.onOpen && callbacks.onOpen(); setTimeout(() => { callbacks.onRewarded(); callbacks.onClose(); }, 60); },
        },
        on: (e) => L('on:' + e),
        environment: { i18n: { lang: 'ru' } },
        getPlayer: () => { L('getPlayer'); return Promise.resolve({ _d: {}, getData(k) { L('getData'); return Promise.resolve(this._d); }, setData(o) { L('setData'); Object.assign(this._d, o); return Promise.resolve(); } }); },
      };
      window.YaGames = { init: () => { L('init'); return Promise.resolve(ysdk); } };`,
  },
};
