#!/usr/bin/env node
// Renders every screen of the game for visual review: node tests/gallery.js [w] [h]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const W = +(process.argv[2] || 1280);
const H = +(process.argv[3] || 720);
const out = path.join(__dirname, 'out', 'gallery');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const port = 9600 + Math.floor(Math.random() * 90);
  const srv = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), 'build/test-core', String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const shot = (n) => page.screenshot({ path: path.join(out, `${W}x${H}-${n}.png`) });
  const core = (fn) => page.evaluate(`(${fn})(window.__qrCore())`);
  await page.goto(`http://localhost:${port}/index.html`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(450);
  await shot('00-loading');
  await page.waitForSelector('.menu.is-open');
  await page.waitForTimeout(1600);
  await shot('01-menu');
  await page.click('[data-a="howto"]');
  await page.waitForTimeout(500);
  await shot('02-howto');
  await page.click('.screen.is-open [data-a="ok"]');
  await page.click('[data-a="settings"]');
  await page.waitForTimeout(500);
  await shot('03-settings');
  await page.click('.screen.is-open [data-a="back"]');
  await core((g) => { g.save.data.cash = 1800; g.save.data.upgrades.engine = 2; });
  await page.click('[data-a="workshop"]');
  await page.waitForTimeout(500);
  await shot('04-workshop');
  await page.click('.screen.is-open [data-a="back"]');
  await page.click('[data-a="play"]');
  await page.waitForTimeout(1200);
  await shot('05-hud');
  // waterfront chase
  await core((g) => {
    const w = g.world;
    const car = g.player.car;
    car.x = car.px = w.nodes[8 * 9 + 4].x + 60;
    car.y = car.py = w.nodes[8 * 9].y + 20;
    car.angle = car.pangle = 0;
    car.vx = 330;
    g.heat.add(3.2);
    g.ui.hideQuickHint();
    for (let i = 0; i < 2; i++) {
      const c = g.traffic.spawnPolice();
      if (c) { c.x = c.px = car.x - 120 - i * 80; c.y = c.py = car.y + (i ? -22 : 8); c.angle = 0; c.vx = 320; }
    }
  });
  await page.waitForTimeout(700);
  await shot('06-chase-waterfront');
  await core((g) => { g.heat.reset(); for (const c of g.traffic.cars) if (c.isPolice) c.ai.leaving = true; });
  // finish job -> result
  for (let i = 0; i < 6 && (await core((g) => g.state)) !== 'result'; i++) {
    await core((g) => { const j = g.jobs.current(); const s = j.stages[j.stage]; const o = g.player.car; o.x = o.px = s.x; o.y = o.py = s.y; o.vx = o.vy = 0; });
    await page.waitForTimeout(350);
  }
  await page.waitForTimeout(1800);
  await shot('07-result-complete');
  await page.click('.screen.is-open [data-a="next"]');
  await page.waitForTimeout(600);
  await core((g) => { g.jobs.current().time = 0.1; });
  await page.waitForTimeout(900);
  await shot('08-result-timeup');
  await page.click('.screen.is-open [data-a="next"]');
  await page.waitForTimeout(600);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  await shot('09-pause');
  await page.click('[data-a="resume"]');
  // on foot near traffic
  await page.keyboard.press('KeyE');
  await page.waitForTimeout(800);
  await shot('10-on-foot');
  await browser.close();
  srv.kill();
  console.log(errors.length ? errors.join('\n') : 'gallery ok');
})();
