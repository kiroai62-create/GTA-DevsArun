#!/usr/bin/env node
// Builds /core into a production bundle, then assembles one static, self-contained
// build per platform in platforms/<name>/dist/ (gitignored on main; published to
// release/<name> branches).
//
//   node scripts/build-all.js            build everything
//   node scripts/build-all.js gamepix    build core + one platform

const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const CORE = path.join(ROOT, 'core');
const TEST = process.argv.includes('--test');
const OUT_CORE = path.join(ROOT, 'build', TEST ? 'test-core' : 'core');
const PLATFORMS = ['crazygames', 'gamemonetize', 'gamedistribution', 'playgama', 'gamepix', 'gameflare', 'yandexgames'];
const pkg = require(path.join(ROOT, 'package.json'));

// Size budgets (bytes) per platform, from each portal's published limits, with headroom.
const LIMITS = {
  crazygames: 20 * 1024 * 1024, // initial download recommendation
  gamemonetize: 30 * 1024 * 1024,
  gamedistribution: 30 * 1024 * 1024,
  playgama: 100 * 1024 * 1024,
  gamepix: 30 * 1024 * 1024,
  gameflare: 30 * 1024 * 1024,
  yandexgames: 100 * 1024 * 1024,
};

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mkdir = (p) => fs.mkdirSync(p, { recursive: true });

function copyDir(src, dst, filter = () => true) {
  mkdir(dst);
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (!filter(s, e)) continue;
    if (e.isDirectory()) copyDir(s, d, filter);
    else fs.copyFileSync(s, d);
  }
}

function dirSize(p) {
  let total = 0;
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const f = path.join(p, e.name);
    total += e.isDirectory() ? dirSize(f) : fs.statSync(f).size;
  }
  return total;
}

function listFiles(p, base = p) {
  const out = [];
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const f = path.join(p, e.name);
    if (e.isDirectory()) out.push(...listFiles(f, base));
    else out.push(path.relative(base, f));
  }
  return out;
}

const CORE_HEAD = `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
  <meta name="description" content="Quayside Rush: a top-down getaway-driver game. Run parcels, passengers and hot cargo across a harbor city, outrun the police and tune your ride.">
  <meta name="theme-color" content="#0f1220">
  <meta name="color-scheme" content="dark">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <title>Quayside Rush</title>
  <link rel="icon" type="image/svg+xml" href="assets/icon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/icon-32.png">
  <link rel="apple-touch-icon" href="assets/icon-192.png">
  <link rel="preload" href="assets/fonts/sofiaxc-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/sofia-latin.woff2" as="font" type="font/woff2" crossorigin>
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #0f1220; overscroll-behavior: none; }
    #game { position: fixed; inset: 0; }
  </style>`;

async function buildCore() {
  rm(OUT_CORE);
  mkdir(OUT_CORE);
  const result = await esbuild.build({
    entryPoints: [path.join(CORE, 'src', 'index.js')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2019', 'chrome70', 'safari13', 'firefox68'],
    loader: { '.css': 'text' },
    drop: ['console', 'debugger'],
    legalComments: 'none',
    define: { 'process.env.NODE_ENV': '"production"', __TEST__: TEST ? 'true' : 'false' },
    banner: { js: `/* Quayside Rush v${pkg.version} */` },
    outfile: path.join(OUT_CORE, 'game.js'),
    metafile: true,
    logLevel: 'warning',
  });
  // CSS is bundled as text; minify it too
  const js = fs.readFileSync(path.join(OUT_CORE, 'game.js'), 'utf8');
  fs.writeFileSync(path.join(OUT_CORE, 'game.js'), js);
  copyDir(path.join(CORE, 'assets'), path.join(OUT_CORE, 'assets'), (s) => !s.endsWith('.txt') || s.includes('OFL') || s.includes('LICENSE'));
  const html = fs.readFileSync(path.join(CORE, 'index.html'), 'utf8').replace('<!-- @@CORE_HEAD -->', CORE_HEAD);
  fs.writeFileSync(path.join(OUT_CORE, 'index.html'), html);
  const bytes = fs.statSync(path.join(OUT_CORE, 'game.js')).size;
  console.log(`core      game.js ${(bytes / 1024).toFixed(1)} KB`);
  return result;
}

async function buildPlatform(name) {
  const src = path.join(ROOT, 'platforms', name);
  const dist = path.join(src, 'dist');
  rm(dist);
  mkdir(dist);
  copyDir(path.join(OUT_CORE, 'assets'), path.join(dist, 'assets'));
  fs.copyFileSync(path.join(OUT_CORE, 'game.js'), path.join(dist, 'game.js'));
  // wrapper: minified, but kept as its own file so reviewers can find the SDK glue
  const wrapperSrc = fs.readFileSync(path.join(src, 'wrapper.js'), 'utf8');
  const w = await esbuild.transform(wrapperSrc, { minify: true, target: 'es2019', drop: ['console', 'debugger'], legalComments: 'none' });
  fs.writeFileSync(path.join(dist, 'wrapper.js'), w.code);
  const html = fs
    .readFileSync(path.join(src, 'index.html'), 'utf8')
    .replace('<!-- @@CORE_HEAD -->', CORE_HEAD)
    .replace(/\{\{VERSION\}\}/g, pkg.version);
  fs.writeFileSync(path.join(dist, 'index.html'), html);
  for (const extra of ['playgama-bridge-config.json']) {
    const f = path.join(src, extra);
    if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dist, extra));
  }
  const readme = path.join(src, 'SUBMISSION.md');
  if (fs.existsSync(readme)) fs.copyFileSync(readme, path.join(dist, 'SUBMISSION.md'));

  // validation: size budget, no debug output, every referenced local file exists
  const size = dirSize(dist);
  if (size > LIMITS[name]) throw new Error(`${name}: build is ${size} bytes, over the ${LIMITS[name]} byte budget`);
  for (const f of listFiles(dist).filter((f) => f.endsWith('.js'))) {
    const code = fs.readFileSync(path.join(dist, f), 'utf8');
    if (/console\.(log|debug|info)\(/.test(code)) throw new Error(`${name}: ${f} still contains console output`);
  }
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((u) => !/^(https?:)?\/\//.test(u) && !u.startsWith('/') && !u.startsWith('data:'));
  for (const r of refs) if (!fs.existsSync(path.join(dist, r))) throw new Error(`${name}: index.html references missing file ${r}`);
  console.log(`${name.padEnd(17)} ${(size / 1024).toFixed(0).padStart(5)} KB  ${listFiles(dist).length} files`);
}

(async () => {
  const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
  await buildCore();
  if (TEST) return;
  for (const p of PLATFORMS) if (!only || only === p) await buildPlatform(p);
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
