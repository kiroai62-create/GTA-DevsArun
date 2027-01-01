// Captures the open-world systems in the 3D renderer: a roadblock, mixed traffic at
// a signalled junction and free roam. Writes tests/out/showcase/*.png.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const out = path.join(__dirname, 'out', 'showcase');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const port = 9600 + Math.floor(Math.random() * 90);
  const srv = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), 'build/test-core', String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 500));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${port}/`);
  await p.waitForSelector('.menu.is-open', { timeout: 30000 });
  await p.click('[data-a="play"]');
  await p.waitForTimeout(1500);
  const core = (fn, arg) => p.evaluate(`(${fn})(window.__qrCore(), ${JSON.stringify(arg === undefined ? null : arg)})`);
  await core((g) => g.ui.hideQuickHint());
  // mixed traffic around a junction
  await core((g) => {
    const tr = g.traffic;
    const n = tr.signals[20];
    const Car = g.player.car.constructor;
    const car = g.player.car;
    car.x = car.px = n.x - 150;
    car.y = car.py = n.y + 20;
    car.angle = car.pangle = 0;
    car.vx = car.vy = 0;
    g.camera.x = n.x - 60;
    g.camera.y = n.y;
    const kinds = ['truck', 'bike', 'sedan', 'van', 'bike', 'hatch'];
    let k = 0;
    for (const id of n.links) {
      for (let q = 0; q < 2; q++) {
        const lane = tr.laneAt(id, n.id, 0);
        const pt = tr.laneAt(id, n.id, lane.len - 90 - q * 70);
        const type = kinds[k++ % kinds.length];
        const c = new Car(type, pt.x, pt.y, Math.atan2(pt.dy, pt.dx), tr.paintFor(type));
        c.ai = { kind: 'civ', from: id, to: n.id, next: tr.chooseNext(id, n.id), cruise: 190, wait: 0, stuck: 0, spook: 0, honk: 0, ignore: 0, reverse: 0 };
        c.driver = 'ai';
        tr.cars.push(c);
      }
    }
  });
  await p.waitForTimeout(3500);
  await p.screenshot({ path: path.join(out, 'junction.png') });
  // roadblock at four stars
  await core((g) => {
    g.heat.add(4.3);
    const car = g.player.car;
    car.vx = Math.cos(car.angle) * 300;
    car.vy = Math.sin(car.angle) * 300;
    for (let k = 0; k < 8 && !g.traffic.placeRoadblock(); k++) {
      car.angle += Math.PI / 2;
      car.vx = Math.cos(car.angle) * 300;
      car.vy = Math.sin(car.angle) * 300;
    }
    const rb = g.traffic.cars.find((c) => c.ai && c.ai.block);
    if (rb) {
      car.x = car.px = rb.x - Math.cos(car.angle) * 170;
      car.y = car.py = rb.y - Math.sin(car.angle) * 170;
      car.vx = car.vy = 0;
      g.camera.x = car.x;
      g.camera.y = car.y;
    }
  });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: path.join(out, 'roadblock.png') });
  // free roam with job markers
  await core((g) => {
    g.heat.clear();
    g.traffic.cars = g.traffic.cars.filter((c) => !c.isPolice);
    g.jobs.clear();
    g.enterFreeRoam();
    const o = g.offers[0];
    const car = g.player.car;
    car.x = car.px = o.x - 220;
    car.y = car.py = o.y + 10;
    g.camera.x = car.x + 100;
    g.camera.y = car.y;
  });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: path.join(out, 'freeroam.png') });
  console.log('showcase', errs.length ? errs : 'no errors');
  await b.close();
  srv.kill();
})();
