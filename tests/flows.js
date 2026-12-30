#!/usr/bin/env node
// End-to-end flow test against the test build (node scripts/build-all.js --test).
// Plays every job type to completion, then bust / time-up / rewarded / workshop /
// settings persistence / corrupted save / tab-hide, and checks lifecycle events.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const W = +(process.argv[2] || 1280);
const H = +(process.argv[3] || 720);
const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
let failures = 0;
const ok = (cond, msg) => {
  if (!cond) failures++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
};

(async () => {
  const port = 9100 + Math.floor(Math.random() * 800);
  const server = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), 'build/test-core', String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  // record lifecycle events + install a fake ad provider before init
  await page.addInitScript(() => {
    window.__events = [];
    let G0;
    Object.defineProperty(window, 'QuaysideRush', {
      configurable: true,
      get: () => G0,
      set: (G) => {
        G0 = G;
        for (const n of ['LoadStart', 'LoadComplete', 'GameplayStart', 'GameplayPause', 'GameplayResume', 'LevelComplete', 'GameOver']) G['on' + n](() => window.__events.push(n));
        window.__ads = { inter: 0, rew: 0 };
        G.setAdProvider({
          interstitial: (done) => { window.__ads.inter++; setTimeout(done, 50); },
          rewarded: (okCb) => { window.__ads.rew++; setTimeout(okCb, 50); },
          isRewardedAvailable: () => true,
        });
      },
    });
  });
  const shot = (n) => page.screenshot({ path: path.join(out, `flow-${W}x${H}-${n}.png`) });
  await page.goto(`http://localhost:${port}/index.html`);
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });

  const core = (fn, arg) => page.evaluate(`(${fn})(window.__qrCore(), ${JSON.stringify(arg)})`);
  const teleport = (x, y) =>
    core((g, p) => {
      const o = g.player.car || g.player.ped;
      o.x = o.px = p.x;
      o.y = o.py = p.y;
      o.vx = o.vy = 0;
      if (g.player.car) g.player.car.speed = 0;
    }, { x, y });
  const stage = () => core((g) => { const j = g.jobs.current(); if (!j) return null; const s = j.stages[j.stage]; return { type: j.type, stage: j.stage, kind: s && s.kind, x: s && s.x, y: s && s.y, px: j.passenger && j.passenger.x, py: j.passenger && j.passenger.y }; });
  const state = () => core((g) => g.state);

  await page.click('[data-a="play"]');
  await page.waitForTimeout(600);
  ok((await state()) === 'playing', 'Play starts gameplay in one click');

  async function finishJob(label) {
    for (let guard = 0; guard < 8; guard++) {
      const s = await stage();
      if (!s) break;
      if (s.kind === 'board') {
        await teleport(s.px + 30, s.py + 30);
        await page.waitForTimeout(2800);
      } else {
        await core((g) => { g.heat.reset(); }, null);
        await teleport(s.x, s.y);
        await page.waitForTimeout(400);
      }
      if ((await state()) === 'result') break;
    }
    await page.waitForTimeout(1600);
    const dbg = await core((g) => { const j = g.jobs.current(); const s = j && j.stages[j.stage]; const p = g.player.pos(); return { state: g.state, res: g.lastResult && g.lastResult.kind, stage: j && j.stage, stars: g.heat.stars, d: s ? Math.hypot(s.x - p.x, s.y - p.y) : -1, sp: g.player.speed(), foot: !g.player.car }; });
    if (dbg.state !== 'result' || dbg.res !== 'complete') console.log('DEBUG', JSON.stringify(dbg));
    ok((await page.$('.screen.is-open .result-head .tag.solid')) !== null, `${label}: job completes and shows the result screen`);
    await shot(`result-${label}`);
    await page.click('.screen.is-open [data-a="next"]');
    await page.waitForTimeout(500);
    ok((await state()) === 'playing', `${label}: Next job starts the next job`);
  }

  const types = [];
  for (let k = 0; k < 4; k++) {
    const s = await stage();
    types.push(s.type);
    if (s.type === 'hot') {
      // grab the cargo and check the chase starts
      await teleport(s.x, s.y);
      await page.waitForTimeout(500);
      const stars = await core((g) => g.heat.stars);
      ok(stars >= 2, 'hot cargo pickup raises heat to 2+ stars');
      // wait for dispatch; keep the parked test car from being busted meanwhile
      for (let i = 0; i < 10; i++) {
        await core((g) => { g.heat.bust = 0; }, null);
        await page.waitForTimeout(500);
      }
      const cops = await core((g) => g.traffic.cars.filter((c) => c.isPolice).length);
      ok(cops > 0, `police dispatched during a chase (${cops})`);
      await shot('chase');
    }
    if (s.type === 'fare') {
      await teleport(s.px + 30, s.py + 30);
      await page.waitForTimeout(300);
      await shot('fare-boarding');
    }
    await finishJob(s.type);
  }
  ok(JSON.stringify(types) === JSON.stringify(['parcel', 'fare', 'hot', 'chain']), `story order ${types.join(',')}`);
  const ads1 = await page.evaluate(() => window.__ads.inter);
  ok(ads1 === 2, `interstitials only after the first two story jobs (${ads1})`);

  // time up -> rewarded extend
  await core((g) => { g.jobs.current().time = 0.2; }, null);
  await page.waitForTimeout(800);
  ok((await state()) === 'result', 'running out of time ends the job');
  await shot('timeup');
  await page.click('[data-a="reward"]');
  await page.waitForTimeout(600);
  ok((await state()) === 'playing' && (await core((g) => g.jobs.current().time)) > 25, 'rewarded "+30 s" resumes the same job');

  // bust -> lawyer rewarded
  await core((g) => {
    g.save.data.cash = 2000;
    g.heat.add(2);
    const p = g.player.pos();
    let cop = g.traffic.cars.find((c) => c.isPolice && !c.wrecked);
    for (let i = 0; i < 40 && !cop; i++) cop = g.traffic.spawnPolice();
    if (cop) { cop.x = cop.px = p.x + 60; cop.y = cop.py = p.y; cop.vx = cop.vy = 0; }
  }, null);
  for (let i = 0; i < 40 && (await state()) !== 'result'; i++) {
    await core((g) => { const p = g.player.pos(); const cop = g.traffic.cars.find((c) => c.isPolice && !c.ai.leaving); if (cop) { cop.x = cop.px = p.x + 55; cop.y = cop.py = p.y; cop.vx = cop.vy = 0; } p.vx = p.vy = 0; if (g.heat.stars < 1) g.heat.add(2); }, null);
    await page.waitForTimeout(150);
  }
  ok((await state()) === 'result', 'standing next to a cruiser gets you busted');
  await shot('busted');
  const cashBefore = await core((g) => g.save.data.cash);
  await page.click('[data-a="reward"]');
  await page.waitForTimeout(700);
  ok((await core((g) => g.save.data.cash)) === cashBefore, 'lawyer (rewarded) keeps all cash');
  ok((await state()) === 'playing', 'after bust a new job starts');

  // workshop purchase
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok(await page.$('.screen.is-open .dialog-title'), 'Esc opens the pause menu');
  await shot('pause');
  await page.click('.screen.is-open [data-a="menu"]');
  await page.waitForTimeout(300);
  await shot('confirm');
  await page.click('.screen.is-open [data-a="yes"]');
  await page.waitForTimeout(500);
  ok((await state()) === 'menu', 'Main menu (confirmed) returns to the title screen');
  await page.click('[data-a="workshop"]');
  await page.waitForTimeout(400);
  await shot('workshop');
  await page.click('[data-u="engine"]');
  await page.waitForTimeout(200);
  const lvl = await core((g) => g.save.data.upgrades.engine);
  ok(lvl === 1, 'buying an upgrade raises its level');
  await page.click('.screen.is-open [data-a="back"]');

  const ev = await page.evaluate(() => window.__events);
  ok(['LoadStart', 'LoadComplete', 'GameplayStart', 'GameplayPause', 'GameplayResume', 'LevelComplete', 'GameOver'].every((e) => ev.includes(e)), 'all lifecycle events fired ' + JSON.stringify([...new Set(ev)]));

  // settings persist across reload
  await page.click('[data-a="settings"]');
  await page.waitForTimeout(300);
  await shot('settings');
  await page.click('[data-s="music"]');
  await page.waitForTimeout(400);
  await page.click('.screen.is-open [data-a="back"]');
  await page.click('[data-a="howto"]');
  await page.waitForTimeout(400);
  await shot('howto');
  await page.click('.screen.is-open [data-a="ok"]');
  const saved = await core((g) => { g.save.flush(); return g.save.data; }, null);
  await page.reload();
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });
  const after = await core((g) => g.save.data);
  ok(after.settings.music === false && after.cash === saved.cash && after.upgrades.engine === 1 && after.jobs === saved.jobs, 'progress and settings survive a reload');

  // corrupted save
  const writeRaw = async (v) => {
    await page.goto(`http://localhost:${port}/assets/icon.svg`);
    await page.evaluate((s) => localStorage.setItem('quayside-rush.save.v1', s), v);
    await page.goto(`http://localhost:${port}/index.html`);
  };
  await writeRaw('{"cash":"lots",broken');
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });
  ok((await core((g) => g.save.data.cash)) === 0, 'corrupted save falls back to a fresh profile without crashing');
  await writeRaw(JSON.stringify({ cash: -50, jobs: 1e99, upgrades: { engine: 99 }, settings: { touch: 'x' } }));
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });
  const san = await core((g) => g.save.data);
  ok(san.cash === 0 && san.upgrades.engine === 5 && san.settings.touch === 'auto', 'out-of-range save values are clamped');

  // tab hide -> pause menu
  await page.click('[data-a="play"]');
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(200);
  const hiddenState = await core((g) => ({ active: g.gameplayActive, reasons: [...g.pauseReasons] }));
  ok(!hiddenState.active && hiddenState.reasons.includes('hidden'), 'hiding the tab stops gameplay');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(200);
  ok(await page.$('.screen.is-open [data-a="resume"]'), 'returning to the tab lands on the pause menu');
  await page.click('[data-a="resume"]');

  // frame time
  const fps = await page.evaluate(() => new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / 3); }; requestAnimationFrame(f); }));
  console.log(`INFO  headless fps ~${fps.toFixed(0)}`);

  ok(errors.length === 0, `no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await browser.close();
  server.kill();
  console.log(failures ? `${failures} FAILED` : 'ALL PASSED');
  process.exit(failures ? 1 : 0);
})();
