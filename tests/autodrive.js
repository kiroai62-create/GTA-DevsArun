#!/usr/bin/env node
// Difficulty check: a simple autopilot follows the GPS route through real traffic.
// Reports time left per job so the timers can be tuned (an average player should
// finish with some margin; the bot drives cautiously and does not cut corners).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const port = 9900 + Math.floor(Math.random() * 90);
  const server = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), 'build/test-core', String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  page.on('pageerror', (e) => console.log('ERR', e.message));
  await page.goto(`http://localhost:${port}/index.html`);
  await page.waitForSelector('.menu.is-open');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.menu.is-open');
  await page.evaluate(() => {
    const g = window.__qrCore();
    g.input.read = () => {
      const car = g.player.car;
      const r = g.route;
      const res = { mx: 0, my: 0, throttle: 0, steer: 0, handbrake: false, absolute: null };
      if (!car || !r || r.length < 2) return res;
      // aim at a point ~90px along the route
      let tx = r[r.length - 1].x, ty = r[r.length - 1].y, acc = 0;
      for (let i = 1; i < r.length; i++) {
        acc += Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y);
        if (acc > 90) { tx = r[i].x; ty = r[i].y; break; }
      }
      let d = Math.atan2(ty - car.y, tx - car.x) - car.angle;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      res.steer = Math.max(-1, Math.min(1, d * 2.5));
      const left = Math.hypot(r[r.length - 1].x - car.x, r[r.length - 1].y - car.y);
      const want = left < 28 ? 0 : left < 180 ? 80 : Math.abs(d) > 0.6 ? 170 : 330;
      res.throttle = want === 0 ? (car.fwdSpeed > 5 ? -1 : 0) : car.speed < want ? 1 : -0.6;
      if (g._stuck > 1.5) { res.throttle = -1; res.steer = -res.steer; }
      g._stuck = car.speed < 15 ? (g._stuck || 0) + 1 / 60 : 0;
      if (g._stuck > 2.4) g._stuck = 0;
      return res;
    };
  });
  await page.click('[data-a="play"]');
  for (let k = 0; k < 7; k++) {
    const t0 = Date.now();
    let res = null;
    while (Date.now() - t0 < 120000) {
      await page.waitForTimeout(250);
      res = await page.evaluate(() => {
        const g = window.__qrCore();
        if (g.state === 'result') return { car: g.player.car ? Math.round(g.player.car.health) : 'foot', stage: g.jobs.current().stage, legs: g.jobs.current().legs.map(Math.round), r: g.lastResult.kind, left: g.jobs.current() ? g.jobs.current().time : 0, max: g.jobs.current().timeMax, type: g.jobs.current().type };
        // hot cargo: the bot can't shake police, so let heat expire to test the timer only
        if (g.heat.stars > 0 && g.jobs.current() && g.jobs.current().carried) g.heat.reset();
        return null;
      });
      if (res) break;
    }
    console.log(`job ${k + 1}: ${res ? `${res.type} ${res.r} with ${res.left.toFixed(1)}s of ${res.max}s left car=${res.car} stage=${res.stage} legs=${res.legs}` : 'timeout'}`);
    const btn = (await page.$('.screen.is-open [data-a="next"]'));
    if (!btn) break;
    await btn.click();
    await page.waitForTimeout(300);
  }
  await browser.close();
  server.kill();
})();
