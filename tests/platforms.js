#!/usr/bin/env node
// Wrapper integration test. For each platform build:
//   1. mock mode: the SDK URL is answered by a recording mock and game.js is swapped
//      for the test build, then a scripted session asserts the SDK call sequence;
//   2. live mode: the real SDK is loaded from its CDN (outside the portal) and the
//      game must still boot to the menu and start without page errors.
//   node tests/platforms.js [platform]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const mocks = require('./sdk-mocks');

const ROOT = path.join(__dirname, '..');
const only = process.argv[2];
const PLATFORMS = ['crazygames', 'gamemonetize', 'gamedistribution', 'playgama', 'gamepix', 'gameflare', 'yandexgames'];
const testCore = fs.readFileSync(path.join(ROOT, 'build', 'test-core', 'game.js'));
let failures = 0;
const ok = (c, m) => {
  if (!c) failures++;
  console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`);
};

async function serve(dir) {
  const port = 9300 + Math.floor(Math.random() * 600);
  const p = spawn('node', [path.join(ROOT, 'scripts', 'serve.js'), dir, String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 350));
  return { port, kill: () => p.kill() };
}

async function mockRun(browser, name) {
  const srv = await serve(path.join(ROOT, 'platforms', name, 'dist'));
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const m = mocks[name];
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (m.url && m.url.test(url)) return route.fulfill({ contentType: 'text/javascript', body: m.body });
    if (url.endsWith('/game.js')) return route.fulfill({ contentType: 'text/javascript', body: testCore });
    if (!url.startsWith(`http://localhost:${srv.port}`)) return route.abort();
    return route.continue();
  });
  await page.goto(`http://localhost:${srv.port}/index.html`);
  await page.waitForSelector('.menu.is-open', { timeout: 20000 });
  const core = (fn) => page.evaluate(`(${fn})(window.__qrCore())`);
  const calls = () => page.evaluate(() => (window.__calls || []).slice());
  const mark = async () => (await calls()).length;
  const since = async (n) => (await calls()).slice(n);

  const boot = await calls();
  await page.click('[data-a="play"]');
  await page.waitForTimeout(700);
  const play = await since(boot.length);
  let n = await mark();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const paused = await since(n);
  n = await mark();
  await page.click('[data-a="resume"]');
  await page.waitForTimeout(200);
  const resumed = await since(n);
  // finish the current (first) job
  n = await mark();
  for (let i = 0; i < 6 && (await core((g) => g.state)) !== 'result'; i++) {
    await core((g) => {
      const j = g.jobs.current();
      const s = j.stages[j.stage];
      const o = g.player.car || g.player.ped;
      o.x = o.px = s.x;
      o.y = o.py = s.y;
      o.vx = o.vy = 0;
    });
    await page.waitForTimeout(350);
  }
  await page.waitForTimeout(300);
  const completed = await since(n);
  await page.click('.screen.is-open [data-a="next"]');
  await page.waitForTimeout(500);
  // time up -> rewarded (+30 s) where available
  n = await mark();
  await core((g) => { g.jobs.current().time = 0.1; });
  await page.waitForTimeout(600);
  const failed = await since(n);
  const rewardBtn = await page.$('.screen.is-open [data-a="reward"]');
  n = await mark();
  if (rewardBtn) {
    await rewardBtn.click();
    await page.waitForTimeout(600);
  }
  const rewarded = await since(n);
  const afterReward = await core((g) => ({ state: g.state, time: g.jobs.current() ? g.jobs.current().time : 0 }));
  // second time-up -> "New job" -> ad break
  await core((g) => { g.jobs.current().time = 0.1; });
  await page.waitForTimeout(600);
  n = await mark();
  await page.click('.screen.is-open [data-a="next"]');
  await page.waitForTimeout(700);
  const brk = await since(n);
  const finalState = await core((g) => ({ state: g.state, active: g.gameplayActive, reasons: [...g.pauseReasons], lang: document.documentElement.lang }));
  await page.close();
  srv.kill();
  return { boot, play, paused, resumed, completed, failed, rewarded, rewardBtn: !!rewardBtn, afterReward, brk, finalState, errors };
}

const has = (list, s) => list.some((c) => c === s || c.startsWith(s));

function check(name, r) {
  const P = `[${name}]`;
  ok(r.errors.length === 0, `${P} no page errors ${r.errors.join(' | ')}`);
  ok(r.finalState.state === 'playing' && r.finalState.active, `${P} game is playing at the end of the session (${JSON.stringify(r.finalState)})`);
  switch (name) {
    case 'crazygames':
      ok(r.boot[0] === 'init' && has(r.boot, 'loadingStart') && has(r.boot, 'loadingStop'), `${P} init -> loadingStart -> loadingStop (${r.boot.join(',')})`);
      ok(has(r.boot, 'data.getItem') && has(r.boot, 'settingsListener'), `${P} save via SDK data module; muteAudio listener registered`);
      ok(has(r.play, 'gameplayStart'), `${P} gameplayStart when the first job starts`);
      ok(has(r.paused, 'gameplayStop') && has(r.resumed, 'gameplayStart'), `${P} gameplayStop on pause menu, gameplayStart on resume`);
      ok(has(r.completed, 'gameplayStop'), `${P} gameplayStop on job complete`);
      ok(r.rewardBtn && has(r.rewarded, 'requestAd:rewarded') && r.afterReward.time > 25, `${P} rewarded ad grants +30 s`);
      ok(has(r.brk, 'requestAd:midgame') && has(r.brk, 'gameplayStart'), `${P} midgame ad at the job break, then gameplay resumes (${r.brk.join(',')})`);
      ok(r.brk.indexOf('requestAd:midgame') < r.brk.lastIndexOf('gameplayStart'), `${P} gameplay restarts only after the midgame ad`);
      break;
    case 'gamedistribution':
      ok(has(r.boot, 'sdk-loaded') && has(r.boot, 'preloadAd:rewarded'), `${P} SDK loaded at page start with GD_OPTIONS, rewarded preloaded (${r.boot.join(',')})`);
      ok(has(r.play, 'showAd:default'), `${P} showAd() on Play`);
      ok(r.rewardBtn && has(r.rewarded, 'showAd:rewarded') && r.afterReward.time > 25, `${P} rewarded ad grants +30 s`);
      ok(has(r.brk, 'showAd:interstitial'), `${P} interstitial at the job break`);
      break;
    case 'gamemonetize':
      ok(has(r.boot, 'sdk-loaded'), `${P} SDK loaded with SDK_OPTIONS`);
      ok(has(r.play, 'showBanner'), `${P} showBanner() on Play`);
      ok(!r.rewardBtn, `${P} rewarded button hidden (no rewarded format in the SDK)`);
      ok(has(r.brk, 'showBanner'), `${P} showBanner() at the job break`);
      break;
    case 'playgama':
      ok(r.boot[0] === 'initialize' && has(r.boot, 'storage.get') && has(r.boot, 'progress') && r.boot[r.boot.length - 1] === 'msg:game_ready', `${P} initialize -> storage.get -> progress -> game_ready (${[...new Set(r.boot)].join(',')})`);
      ok(r.boot.indexOf('storage.get') < r.boot.indexOf('msg:game_ready') && r.play.indexOf('msg:level_started') >= 0, `${P} saved progress restored before the menu and gameplay are shown`);
      ok(has(r.play, 'msg:level_started'), `${P} level_started on job start`);
      ok(has(r.paused, 'msg:level_paused') && has(r.resumed, 'msg:level_resumed'), `${P} level_paused / level_resumed on pause menu`);
      ok(has(r.completed, 'msg:level_completed') && has(r.completed, 'storage.set'), `${P} level_completed + storage.set on job complete`);
      ok(has(r.failed, 'msg:level_failed'), `${P} level_failed on time up`);
      ok(r.rewardBtn && has(r.rewarded, 'showRewarded') && r.afterReward.time > 25, `${P} reward granted only after 'rewarded' state`);
      ok(has(r.brk, 'showInterstitial'), `${P} interstitial at the job break`);
      break;
    case 'gamepix':
      ok(r.boot[0] === 'config:manual' && has(r.boot, 'on:pause') && has(r.boot, 'on:resume'), `${P} manual lifecycle, pause/resume handlers registered`);
      ok(has(r.boot, 'loading') && r.boot[r.boot.length - 1] === 'loaded', `${P} loading(%) then loaded() (${[...new Set(r.boot)].join(',')})`);
      ok(has(r.play, 'gameStart'), `${P} gameStart() when gameplay starts`);
      ok(has(r.failed, 'sad:'), `${P} sadMoment on failure`);
      ok(r.rewardBtn && has(r.rewarded, 'reward') && r.afterReward.time > 25, `${P} reward() success grants +30 s`);
      ok(has(r.brk, 'interstitial'), `${P} interstitial at the job break`);
      break;
    case 'gameflare':
      ok(!r.rewardBtn, `${P} no rewarded button without an ad SDK`);
      break;
    case 'yandexgames':
      ok(r.boot[0] === 'init' && has(r.boot, 'getPlayer') && has(r.boot, 'getData') && r.boot[r.boot.length - 1] === 'ready', `${P} init -> player data -> LoadingAPI.ready (${[...new Set(r.boot)].join(',')})`);
      ok(has(r.boot, 'on:game_api_pause') && has(r.boot, 'on:game_api_resume'), `${P} game_api_pause/resume handled`);
      ok(r.finalState.lang === 'ru', `${P} language from environment.i18n.lang`);
      ok(has(r.play, 'gpStart') && has(r.paused, 'gpStop') && has(r.resumed, 'gpStart'), `${P} GameplayAPI start/stop around pause`);
      ok(has(r.completed, 'gpStop') && has(r.completed, 'setData'), `${P} GameplayAPI.stop + cloud save on job complete`);
      ok(r.rewardBtn && has(r.rewarded, 'rewardedVideo') && r.afterReward.time > 25, `${P} rewarded video grants +30 s`);
      ok(has(r.brk, 'fullscreen') && r.brk.indexOf('fullscreen') < r.brk.lastIndexOf('gpStart'), `${P} fullscreen ad at the job break, gameplay resumes after`);
      break;
    default:
      break;
  }
}

async function liveRun(browser, name) {
  if (name === 'yandexgames') return; // the SDK is only served from the Yandex host
  const srv = await serve(path.join(ROOT, 'platforms', name, 'dist'));
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`http://localhost:${srv.port}/index.html`);
  let menu = true;
  try {
    await page.waitForSelector('.menu.is-open', { timeout: 25000 });
    await page.click('[data-a="play"]');
    await page.waitForTimeout(4000);
  } catch (e) {
    menu = false;
  }
  const active = await page.evaluate(() => window.QuaysideRush && window.QuaysideRush.isGameplayActive());
  await page.screenshot({ path: path.join(__dirname, 'out', `live-${name}.png`) });
  ok(menu && errors.length === 0, `[${name}] live SDK: boots to menu and starts with no page errors${errors.length ? ' ' + errors.join(' | ') : ''} (active=${active})`);
  await page.close();
  srv.kill();
}

(async () => {
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const browser = await chromium.launch();
  for (const name of PLATFORMS) {
    if (only && only !== name) continue;
    check(name, await mockRun(browser, name));
    await liveRun(browser, name);
  }
  await browser.close();
  console.log(failures ? `${failures} FAILED` : 'ALL PASSED');
  process.exit(failures ? 1 : 0);
})();
