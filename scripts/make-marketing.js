#!/usr/bin/env node
// Renders store artwork from real in-game frames (no mock-ups), so the listing
// shows exactly what ships. Requires the test build: node scripts/build-all.js --test
//   node scripts/make-marketing.js  ->  marketing/*.png
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'marketing');
const fontsDir = path.join(ROOT, 'core', 'assets', 'fonts');
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(fontsDir, f)).toString('base64')}`;

const SIZES = [
  { name: 'cover-1920x1080', w: 1920, h: 1080, layout: 'landscape' },
  { name: 'cover-1280x720', w: 1280, h: 720, layout: 'landscape' },
  { name: 'thumb-800x470', w: 800, h: 470, layout: 'landscape' },
  { name: 'thumb-512x384', w: 512, h: 384, layout: 'landscape' },
  { name: 'cover-800x1200', w: 800, h: 1200, layout: 'portrait' },
];

async function frame(page, port, w, h, scene) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(`http://localhost:${port}/index.html`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.menu.is-open');
  await page.click('[data-a="play"]');
  await page.waitForTimeout(400);
  await page.evaluate((sc) => {
    const g = window.__qrCore();
    const w = g.world;
    // a straight stretch of the waterfront road, heading east, cops in pursuit
    const y = w.nodes[8 * 9].y + 20;
    const x = w.nodes[8 * 9 + (sc === 'portrait' ? 3 : 2)].x + (sc === 'portrait' ? 120 : 40);
    const car = g.player.car;
    car.x = car.px = x;
    car.y = car.py = y;
    car.angle = car.pangle = -0.18;
    car.vx = 420;
    car.vy = -70;
    g.heat.add(2.2);
    for (let i = 0; i < 3; i++) {
      const cop = g.traffic.spawnPolice();
      if (!cop) continue;
      cop.x = cop.px = x - 150 - i * 90;
      cop.y = cop.py = y + (i % 2 ? -26 : 10);
      cop.angle = cop.pangle = -0.1;
      cop.vx = 380;
    }
    g.save.data.cash = 12450;
  }, scene);
  await page.waitForTimeout(900);
  await page.addStyleTag({ content: '.hud,.touch-ui,.screen{display:none!important}' });
  await page.waitForTimeout(100);
  return (await page.screenshot({ type: 'png' })).toString('base64');
}

function compose(bg, s) {
  const portrait = s.layout === 'portrait';
  const unit = Math.min(s.w, s.h) / 22;
  return `<!doctype html><html><head><style>
    @font-face { font-family: 'Russo One'; src: url('${font('russoone-latin.woff2')}'); }
    @font-face { font-family: 'Rubik'; src: url('${font('rubik-latin.woff2')}'); font-weight: 300 800; }
    html,body{margin:0;width:${s.w}px;height:${s.h}px;overflow:hidden;background:#0f1220}
    .bg{position:absolute;inset:0;background:url(data:image/png;base64,${bg}) ${portrait ? 'center/cover' : 'left center/auto 100%'} no-repeat}
    .shade{position:absolute;inset:0;background:${portrait ? 'linear-gradient(180deg, rgba(15,18,32,.88) 0%, rgba(15,18,32,.35) 38%, rgba(15,18,32,0) 60%)' : 'linear-gradient(90deg, rgba(15,18,32,.9) 0%, rgba(15,18,32,.55) 40%, rgba(15,18,32,0) 65%)'}}
    .brand{position:absolute;${portrait ? `left:0;right:0;top:${unit * 2.2}px;text-align:center;display:flex;flex-direction:column;align-items:center` : `left:${unit * 1.6}px;top:50%;transform:translateY(-50%)`};font-size:${unit}px;color:#e8ecf6}
    .logo{display:inline-flex;flex-direction:column;line-height:.9;transform:skewX(-8deg)}
    .l1,.l2{font-family:'Russo One';font-size:${portrait ? 3.1 : 2.6}em}
    .l1{text-shadow:0 .06em 0 #2a3048,0 .12em 0 rgba(0,0,0,.35)}
    .l2{color:#ffb547;display:flex;align-items:center;gap:.18em;text-shadow:0 .06em 0 #a86c14,0 .12em 0 rgba(0,0,0,.35)}
    .st{display:inline-flex;flex-direction:column;gap:.09em}.st i{display:block;height:.12em;border-radius:.06em}
    .st i:nth-child(1){width:1.4em;background:#3ad1c3}.st i:nth-child(2){width:1em;margin-left:.4em;background:#ffb547}.st i:nth-child(3){width:.6em;margin-left:.8em;background:#ff4d6a}
    .tag{font-family:Rubik;font-weight:500;font-size:1.05em;margin-top:.9em;color:rgba(232,236,246,.85);max-width:16em}
  </style></head><body><div class="bg"></div><div class="shade"></div>
  <div class="brand"><div class="logo"><span class="l1">QUAYSIDE</span><span class="l2">RUSH<span class="st"><i></i><i></i><i></i></span></span></div>
  ${s.w >= 800 ? '<div class="tag">Drive the jobs. Lose the heat. Own the harbor.</div>' : ''}</div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = 9800 + Math.floor(Math.random() * 90);
  const server = spawn('node', [path.join(ROOT, 'scripts', 'serve.js'), path.join(ROOT, 'build', 'test-core'), String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const s of SIZES) {
    // render the game frame at a size where the city reads well, then scale into the artwork
    const scale = s.w < 1000 ? 1.6 : 1;
    // landscape: render 1.5x wider and keep the left 2/3, which puts the car right of the logo
    const wide = s.layout === 'landscape' ? 1.5 : 1;
    const bg = await frame(page, port, Math.round(s.w * scale * wide), Math.round(s.h * scale), s.layout);
    const art = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    await art.setContent(compose(bg, s));
    await art.waitForTimeout(300);
    await art.screenshot({ path: path.join(OUT, `${s.name}.png`) });
    await art.close();
  }
  // gameplay screenshots with the HUD, for the listing gallery
  for (const [i, setup] of ['menu', 'chase'].entries()) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(`http://localhost:${port}/index.html`);
    await page.waitForSelector('.menu.is-open');
    await page.waitForTimeout(1500);
    if (setup === 'chase') {
      await frame(page, port, 1280, 720, 'landscape');
      await page.evaluate(() => {
        document.querySelectorAll('style').forEach((s) => s.textContent.includes('.hud,.touch-ui') && s.remove());
        window.__qrCore().ui.hideQuickHint();
      });
      await page.waitForTimeout(300);
    }
    await page.screenshot({ path: path.join(OUT, `screenshot-${i + 1}-${setup}.png`) });
  }
  fs.copyFileSync(path.join(ROOT, 'core', 'assets', 'icon-512.png'), path.join(OUT, 'icon-512x512.png'));
  await browser.close();
  server.kill();
})();
