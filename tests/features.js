#!/usr/bin/env node
// Open-world systems test against the test build (node scripts/build-all.js --test):
// traffic signals, vehicle variety, police patrol / search / roadblocks / backup,
// safehouse cooldown, stuck-car recovery, radio, minimap modes and free roam with
// mission triggers. Drives the real simulation through window.__qrCore().
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

let failures = 0;
const ok = (cond, msg, detail) => {
  if (!cond) failures++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}${detail !== undefined ? `  (${typeof detail === 'string' ? detail : JSON.stringify(detail)})` : ''}`);
};

(async () => {
  const port = 9300 + Math.floor(Math.random() * 500);
  const server = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), 'build/test-core', String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://localhost:${port}/index.html?renderer=2d`);
  await page.waitForSelector('.menu.is-open', { timeout: 20000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForSelector('.menu.is-open', { timeout: 20000 });
  const core = (fn, arg) => page.evaluate(`(${fn})(window.__qrCore(), ${JSON.stringify(arg === undefined ? null : arg)})`);
  /** Advance the simulation by `secs` of game time in fixed steps (fast, deterministic). */
  const sim = (secs) => core((g, s) => {
    const n = Math.round(s * 60);
    for (let k = 0; k < n && g.state === 'playing'; k++) {
      g.savePrev();
      g.step(1 / 60);
      g.input.endFrame();
    }
    return g.state;
  }, secs);

  await page.click('[data-a="play"]');
  await page.waitForTimeout(700);
  ok((await core((g) => g.state)) === 'playing', 'session starts');

  // ---------------------------------------------------------------- vehicles
  const types = await core((g) => {
    const seen = {};
    for (let k = 0; k < 400; k++) {
      const c = g.traffic.spawnCivilian(true);
      if (c) seen[c.type] = (seen[c.type] || 0) + 1;
      if (g.traffic.cars.length > 60) g.traffic.cars.splice(0, 20);
    }
    return seen;
  });
  ok(types.truck > 0 && types.bike > 0 && types.sedan > 0, 'traffic spawns sedans, trucks and bikes', types);
  const handling = await core((g) => {
    // same input, different machines: compare 2 s acceleration runs on open asphalt
    const Car = g.player.car.constructor;
    const out = {};
    for (const type of ['bike', 'coupe', 'truck']) {
      const c = new Car(type, 0, 0, 0, '#ffffff');
      c.throttle = 1;
      for (let k = 0; k < 120; k++) c.step(1 / 60);
      out[type] = Math.round(c.speed);
    }
    return out;
  });
  ok(handling.bike > handling.coupe && handling.coupe > handling.truck, 'each vehicle type has its own acceleration', handling);

  // ---------------------------------------------------------------- signals
  const sig = await core((g) => {
    const tr = g.traffic;
    const n = tr.signals[0];
    const states = new Set();
    let conflicts = 0;
    for (let t = 0; t < 40; t += 0.25) {
      const h = tr.lightState(n, true, t);
      const v = tr.lightState(n, false, t);
      states.add(h);
      if (h !== 'stop' && v !== 'stop') conflicts++;
    }
    return { count: tr.signals.length, states: [...states], conflicts };
  });
  ok(sig.count > 20 && sig.states.length === 3 && sig.conflicts === 0, 'junction signals cycle go/amber/stop with no crossing greens', sig);
  const stopped = await core((g) => {
    // put a civilian 120 px before a red light and let it drive
    const tr = g.traffic;
    const n = tr.signals.find((s) => s.links.some((id) => tr.world.nodes[id].r === s.r));
    const fromId = n.links.find((id) => tr.world.nodes[id].r === n.r);
    const lane0 = tr.laneAt(fromId, n.id, 0);
    const p = tr.laneAt(fromId, n.id, lane0.len - 150);
    const horizontal = lane0.dx !== 0;
    // find a time where this approach is red for the next 4 s
    let t0 = 0;
    for (; t0 < 40; t0 += 0.25) {
      let red = true;
      for (let d = 0; d <= 4; d += 0.25) if (tr.lightState(n, horizontal, t0 + d) !== 'stop') red = false;
      if (red) break;
    }
    g.simTime = t0 - 0.01;
    const Car = g.player.car.constructor;
    const car = new Car('sedan', p.x, p.y, Math.atan2(p.dy, p.dx), '#e8ecf6');
    car.ai = { kind: 'civ', wait: 0, stuck: 0, spook: 0, honk: 0, ignore: 0, reverse: 0 };
    car.driver = 'ai';
    tr.cars.push(car);
    car.vx = p.dx * 150;
    car.vy = p.dy * 150;
    Object.assign(car.ai, { from: fromId, to: n.id, next: tr.chooseNext(fromId, n.id), spook: 0, ignore: 0, cruise: 200 });
    for (const o of tr.cars) if (o !== car && Math.hypot(o.x - p.x, o.y - p.y) < 260) o.x = o.px = -5000;
    for (let k = 0; k < 240; k++) {
      car.savePrev();
      tr.driveCivilian(car, 1 / 60);
      car.step(1 / 60);
      g.simTime += 1 / 60;
    }
    const toNode = Math.hypot(n.x - car.x, n.y - car.y);
    return { speed: Math.round(car.speed), toNode: Math.round(toNode), atLight: !!car.ai.atLight };
  });
  ok(stopped.speed < 10 && stopped.toNode > 40 && stopped.atLight, 'civilian traffic stops at a red light before the junction', stopped);

  // ---------------------------------------------------------------- police states
  const patrol = await core((g) => {
    g.heat.reset();
    g.traffic.patrolTimer = 0;
    g.traffic.cars = g.traffic.cars.filter((c) => !c.isPolice);
    return null;
  });
  void patrol;
  await sim(1);
  const pat = await core((g) => g.traffic.cars.filter((c) => c.isPolice && c.ai.patrol).map((c) => ({ siren: c.siren })));
  ok(pat.length === 1 && pat[0].siren === false, 'a quiet patrol car cruises while heat is zero', pat);
  await core((g) => g.heat.add(2));
  await sim(0.5);
  const pursuit = await core((g) => g.traffic.cars.filter((c) => c.isPolice && !c.ai.leaving).map((c) => ({ patrol: !!c.ai.patrol, siren: c.siren })));
  ok(pursuit.length > 0 && pursuit.every((c) => !c.patrol && c.siren), 'patrol units switch to pursuit when heat rises', pursuit);
  const known = await core((g) => {
    const p = g.player.pos();
    g.heat.report();
    return { ok: !!g.heat.known && Math.abs(g.heat.known.x - p.x) < 1 };
  });
  ok(known.ok, 'police track a last-known position for the search phase');
  const backup = await core((g) => {
    const before = g.traffic.backupUntil;
    g.traffic.requestBackup();
    return { before, after: g.traffic.backupUntil > g.simTime };
  });
  ok(backup.after, 'a downed cruiser calls in backup');
  const block = await core((g) => {
    g.heat.value = 4.2;
    g.heat.stars = 4;
    // give the player a heading so the roadblock goes ahead of them
    const car = g.player.car;
    car.vx = Math.cos(car.angle) * 300;
    car.vy = Math.sin(car.angle) * 300;
    let placed = false;
    for (let k = 0; k < 20 && !placed; k++) {
      placed = g.traffic.placeRoadblock();
      if (!placed) car.angle += Math.PI / 2;
      car.vx = Math.cos(car.angle) * 300;
      car.vy = Math.sin(car.angle) * 300;
    }
    const units = g.traffic.cars.filter((c) => c.ai && c.ai.block);
    return { placed, units: units.length, parked: units.every((c) => c.siren) };
  });
  ok(block.placed && block.units >= 1 && block.parked, 'roadblocks are placed at four stars', block);

  // ---------------------------------------------------------------- safehouse
  const safe = await core((g) => {
    g.heat.value = 2.5;
    g.heat.stars = 2;
    g.traffic.cars = g.traffic.cars.filter((c) => !c.isPolice);
    const gar = g.world.garage;
    const car = g.player.car;
    car.x = car.px = gar.carX;
    car.y = car.py = gar.carY + 40;
    car.vx = car.vy = 0;
    car.throttle = 0;
    for (let k = 0; k < 150; k++) {
      g.savePrev();
      g.step(1 / 60);
    }
    return { stars: g.heat.stars, state: g.state };
  });
  ok(safe.stars === 0 && safe.state === 'playing', 'lying low at the safehouse clears heat', safe);

  // ---------------------------------------------------------------- stuck-car recovery
  const rec = await core((g) => {
    const car = g.player.car;
    // drive it nose-first into a building and hold the throttle
    const b = g.world.buildings.find((x) => x.kind === 'row' && x.w > 60);
    car.x = car.px = b.x - 24;
    car.y = car.py = b.y + b.h / 2;
    car.angle = car.pangle = 0;
    car.vx = car.vy = 0;
    g.input.keys.add('up');
    for (let k = 0; k < 200; k++) {
      g.savePrev();
      g.step(1 / 60);
      g.input.endFrame();
    }
    const prompt = g.interact;
    g.input.keys.delete('up');
    g.input.press('recover');
    g.savePrev();
    g.step(1 / 60);
    const onRoad = g.world.isFree(car.x, car.y, 14);
    return { prompt, onRoad, stuck: g.player.stuck };
  });
  ok(rec.prompt === 'recoverCar', 'a car pinned against a wall offers recovery', rec.prompt);
  ok(rec.onRoad && rec.stuck === 0, 'recovery puts the car back on a clear lane', rec);

  // ---------------------------------------------------------------- radio + minimap setting
  const radio = await core((g) => {
    g.audio.unlock();
    const names = [];
    for (let k = 0; k < 3; k++) {
      g.input.press('radio');
      g.savePrev();
      g.step(1 / 60);
      names.push(g.audio.station);
    }
    return { names, saved: g.save.data.settings.radio };
  });
  ok(radio.names.join(',') === '1,2,0' && radio.saved === 0, 'radio cycles stations and remembers the choice', radio);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await page.click('.screen.is-open [data-a="settings"]');
  await page.waitForTimeout(300);
  await page.click('[data-s="map"] [data-v="north"]');
  const mapSet = await core((g) => g.save.data.settings.map);
  ok(mapSet === 'north', 'minimap can be switched to north-up', mapSet);
  await page.click('[data-s="map"] [data-v="rotate"]');
  await page.click('[data-s="radio"] [data-v="1"]');
  const radioSet = await core((g) => [g.save.data.settings.radio, g.audio.station]);
  ok(radioSet[0] === 1 && radioSet[1] === 1, 'radio station is selectable in settings', radioSet);
  await page.click('.screen.is-open [data-a="back"]');
  await page.click('[data-a="resume"]');
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- bikes and passengers
  const bikeFare = await core((g) => {
    const car = g.player.car;
    const type = car.type;
    car.type = 'bike';
    g.jobs.clear();
    g.startJob({ type: 'fare' });
    g.refreshRoute(true);
    const text = g.jobs.stageInfo().text;
    car.type = type;
    return text;
  });
  ok(/bike/i.test(bikeFare), 'passengers refuse to ride on a bike', bikeFare);

  // ---------------------------------------------------------------- free roam + mission trigger
  const roam = await core((g) => {
    g.heat.reset();
    g.jobs.clear();
    g.enterFreeRoam();
    const offers = g.offers.map((o) => o.type);
    const markers = g.markers.length;
    const o = g.offers[0];
    const car = g.player.car;
    car.x = car.px = o.x;
    car.y = car.py = o.y;
    car.vx = car.vy = 0;
    g.savePrev();
    g.step(1 / 60);
    const j = g.jobs.current();
    return { offers, markers, started: !!j, type: j && j.type, expected: o.type, freeRoam: g.freeRoam, state: g.state };
  });
  ok(roam.offers.length === 3 && roam.markers === 3, 'free roam shows three job markers', roam.offers);
  ok(roam.started && roam.type === roam.expected && !roam.freeRoam && roam.state === 'playing', 'driving into a marker starts that job', roam);
  const roamBust = await core((g) => {
    g.jobs.clear();
    g.enterFreeRoam();
    const cash0 = g.save.data.cash;
    g.heat.value = 2;
    g.heat.stars = 2;
    g.heat.bust = 0.99;
    const car = g.player.car;
    const cop = g.traffic.spawnPolice() || g.traffic.cars.find((c) => c.isPolice);
    if (cop) {
      cop.x = cop.px = car.x + 40;
      cop.y = cop.py = car.y;
    }
    car.vx = car.vy = 0;
    for (let k = 0; k < 90 && g.heat.stars > 0; k++) {
      if (cop) {
        cop.x = cop.px = car.x + 40;
        cop.y = cop.py = car.y;
        cop.vx = cop.vy = 0;
      }
      car.vx = car.vy = 0;
      g.savePrev();
      g.step(1 / 60);
    }
    return { state: g.state, freeRoam: g.freeRoam, stars: g.heat.stars, paid: cash0 - g.save.data.cash };
  });
  ok(roamBust.state === 'playing' && roamBust.freeRoam && roamBust.stars === 0, 'a bust in free roam respawns at the garage and keeps roaming', roamBust);

  // ---------------------------------------------------------------- result screen offers free roam
  await core((g) => {
    g.jobs.clear();
    g.startJob({ type: 'parcel' });
    g.jobs.current().done = true;
    g.completeJob();
  });
  await page.waitForTimeout(500);
  const hasRoam = await page.$('.screen.is-open [data-a="roam"]');
  ok(!!hasRoam, 'job-complete screen offers free roam');
  if (hasRoam) {
    await hasRoam.click();
    await page.waitForTimeout(900);
    const st = await core((g) => ({ state: g.state, freeRoam: !!g.freeRoam, title: document.querySelector('[data-h="jtitle"]').textContent }));
    ok(st.state === 'playing' && st.freeRoam && /free roam/i.test(st.title), 'free roam continues from the result screen', st);
  }
  await sim(8);
  const health = await page.evaluate(() => window.__omGame.runSelfTests());
  ok(Object.values(health).every((r) => r.pass), 'self-tests pass after the systems run', Object.keys(health).filter((k) => !health[k].pass));
  ok(errors.length === 0, 'no page errors', errors.slice(0, 3));

  console.log(failures ? `${failures} FAILED` : 'ALL PASSED');
  await browser.close();
  server.kill();
  process.exit(failures ? 1 : 0);
})();
