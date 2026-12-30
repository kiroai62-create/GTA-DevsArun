#!/usr/bin/env node
// Headless playthrough: boots a build, walks the menus, drives, and fails on any page error.
//   node tests/smoke.js [dir=build/core] [width=1280] [height=720] [touch=0]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const dir = process.argv[2] || 'build/core';
const W = +(process.argv[3] || 1280);
const H = +(process.argv[4] || 720);
const touch = process.argv[5] === '1';
const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
const tag = (process.env.LOCALE || '') + `${path.basename(dir === 'build/core' ? 'core' : path.dirname(dir))}-${W}x${H}${touch ? '-touch' : ''}`;

(async () => {
  const port = 8100 + Math.floor(Math.random() * 800);
  const server = spawn('node', [path.join(__dirname, '..', 'scripts', 'serve.js'), dir, String(port)], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 400));
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ locale: process.env.LOCALE || 'en-US', viewport: { width: W, height: H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });
  const shot = (n) => page.screenshot({ path: path.join(out, `${tag}-${n}.png`) });
  await page.goto(`http://localhost:${port}/index.html`);
  await page.waitForTimeout(300);
  await shot('0-loading');
  await page.waitForSelector('.menu.is-open', { timeout: 15000 });
  await page.waitForTimeout(1500);
  await shot('1-menu');
  const click = async (sel) => (touch ? page.tap(sel) : page.click(sel));
  await click('[data-a="play"]');
  await page.waitForTimeout(1200);
  await shot('2-play');
  // drive: hold up, steer a bit
  if (!touch) {
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1500);
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(500);
    await page.keyboard.up('KeyD');
    await page.waitForTimeout(1000);
    await shot('3-driving');
    await page.keyboard.down('Space');
    await page.keyboard.down('KeyA');
    await page.waitForTimeout(900);
    await page.keyboard.up('Space');
    await page.keyboard.up('KeyA');
    await page.keyboard.up('KeyW');
    await page.waitForTimeout(1500);
    await shot('4-after-drift');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    await shot('5-pause');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
  } else {
    await page.waitForTimeout(800);
    await shot('3-touch');
  }
  const state = await page.evaluate(() => ({ active: window.QuaysideRush.isGameplayActive() }));
  await browser.close();
  server.kill();
  console.log(tag, JSON.stringify(state), errors.length ? '\n' + errors.join('\n') : 'no errors');
  process.exit(errors.length ? 1 : 0);
})();
