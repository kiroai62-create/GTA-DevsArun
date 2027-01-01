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
    // snap the camera onto the chase (the 3D renderer otherwise eases in from the menu shot)
    g.camera.x = x + 60;
    g.camera.y = y;
    if (g.renderer.kind === '3d') g.renderer.blend = 1;
  }, scene);
  await page.waitForTimeout(1600);
  await page.addStyleTag({ content: '.hud,.touch-ui,.screen,.qr-overlay{display:none!important}' });
  await page.waitForTimeout(100);
  return (await page.screenshot({ type: 'png' })).toString('base64');
}

function compose(bg, s) {
  const portrait = s.layout === 'portrait';
  const unit = Math.min(s.w, s.h) / 22;
  return `<!doctype html><html><head><style>
    @font-face { font-family: 'QR Display'; src: url('${font('sofiaxc-latin.woff2')}'); font-weight: 500 900; }
    @font-face { font-family: 'QR Text'; src: url('${font('sofia-latin.woff2')}'); font-weight: 400 700; }
    html,body{margin:0;width:${s.w}px;height:${s.h}px;overflow:hidden;background:#0f1220}
    .bg{position:absolute;inset:0;background:url(data:image/png;base64,${bg}) ${portrait ? 'center/cover' : 'left center/auto 100%'} no-repeat}
    .shade{position:absolute;inset:0;background:${portrait ? 'linear-gradient(180deg, rgba(15,18,32,.88) 0%, rgba(15,18,32,.35) 38%, rgba(15,18,32,0) 60%)' : 'linear-gradient(90deg, rgba(15,18,32,.9) 0%, rgba(15,18,32,.55) 40%, rgba(15,18,32,0) 65%)'}}
    .brand{position:absolute;${portrait ? `left:0;right:0;top:${unit * 2.2}px;text-align:center;display:flex;flex-direction:column;align-items:center` : `left:${unit * 1.6}px;top:50%;transform:translateY(-50%)`};font-size:${unit}px;color:#e8ecf6}
    .logo{display:inline-flex;flex-direction:column;align-items:${portrait ? 'center' : 'flex-start'};line-height:.82;font-size:${portrait ? 1.15 : 1}em;filter:drop-shadow(.06em .1em 0 rgba(15,18,32,.85)) drop-shadow(.1em .3em .6em rgba(15,18,32,.55))}
    .l1{font-family:'QR Display';font-weight:700;font-size:1.5em;letter-spacing:.52em;margin-right:-.52em;padding-left:.12em;color:#e8ecf6}
    .l2{font-family:'QR Display';font-weight:900;font-size:6.2em;letter-spacing:.01em;margin-top:.02em;background:linear-gradient(180deg,#f9c373 0%,#ffb547 55%,#ab7c39 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
    .route{display:flex;align-items:center;gap:.3em;width:100%;margin-top:.25em;height:.9em}
    .route i{flex:1;height:.22em;background:repeating-linear-gradient(90deg,#3ad1c3 0 .5em,transparent .5em .85em);border-radius:.11em}
    .route b{width:.9em;height:.9em;flex:none;background:#3ad1c3;clip-path:polygon(30% 0,100% 0,100% 100%,30% 100%,0 70%,0 30%);position:relative}
    .route b::after{content:'';position:absolute;left:22%;top:50%;width:.2em;height:.2em;margin-top:-.1em;border-radius:50%;background:#0f1220}
    .tag{font-family:'QR Text';font-weight:500;font-size:1.05em;margin-top:1.1em;text-shadow:0 .08em .3em rgba(15,18,32,.8);color:rgba(232,236,246,.85);max-width:26em}
  </style></head><body><div class="bg"></div><div class="shade"></div>
  <div class="brand"><div class="logo"><span class="l1">QUAYSIDE</span><span class="l2">RUSH</span><span class="route"><i></i><b></b></span></div>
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
