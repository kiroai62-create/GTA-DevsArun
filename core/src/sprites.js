// Pre-rendered vector sprites (cars, light pools). Rendered at 3x so they stay
// crisp at every zoom level and device pixel ratio we allow (zoom * dpr <= 3).

import { C } from './palette.js';
import { mix, rgba } from './util.js';

export const SPRITE_SCALE = 3;
const cache = new Map();

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export { roundRect };

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  return c;
}

/**
 * Car sprite, facing +x. Origin is the canvas center.
 * Body proportions are tuned per type; all cars share one drawing routine so
 * the style (outline weight, glass tint, light placement) is identical.
 */
export function carSprite(type, len, wid, color, opts = {}) {
  const key = `${type}|${len}|${wid}|${color}|${opts.player ? 1 : 0}|${opts.wrecked ? 1 : 0}`;
  if (cache.has(key)) return cache.get(key);
  const S = SPRITE_SCALE;
  const pad = 6;
  const c = canvas((len + pad * 2) * S, (wid + pad * 2) * S);
  const ctx = c.getContext('2d');
  ctx.scale(S, S);
  ctx.translate(pad + len / 2, pad + wid / 2);
  const L = len / 2;
  const Wd = wid / 2;
  const body = opts.wrecked ? mix(C.ink, C.slate, 0.6) : color;
  const outline = C.ink;
  const glass = opts.wrecked ? mix(C.ink, C.slate, 0.3) : mix(C.ink, C.teal, 0.22);
  const glassHi = rgba(C.mist, 0.22);

  if (type === 'bike') {
    // motorbike: tyres fore and aft, tank, seat and handlebar; the rider sits on top when driven
    ctx.fillStyle = C.ink;
    roundRect(ctx, L - 8, -1.6, 8, 3.2, 1.4);
    ctx.fill();
    roundRect(ctx, -L, -1.8, 8, 3.6, 1.4);
    ctx.fill();
    roundRect(ctx, -L * 0.55, -Wd * 0.45, L * 1.2, Wd * 0.9, 2.5);
    ctx.fillStyle = body;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = outline;
    ctx.stroke();
    ctx.fillStyle = mix(C.ink, C.slate, 0.4);
    roundRect(ctx, -L * 0.5, -Wd * 0.3, L * 0.55, Wd * 0.6, 2);
    ctx.fill();
    ctx.strokeStyle = mix(C.slate, C.mist, 0.5);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(L * 0.45, -Wd + 0.5);
    ctx.lineTo(L * 0.52, Wd - 0.5);
    ctx.stroke();
    ctx.fillStyle = opts.wrecked ? mix(C.slate, C.ink, 0.4) : mix(C.mist, C.amber, 0.2);
    ctx.fillRect(L - 2, -1.2, 1.6, 2.4);
    const out = { canvas: c, ox: pad + len / 2, oy: pad + wid / 2, scale: S };
    cache.set(key, out);
    return out;
  }
  if (type === 'truck') {
    // box truck: cab up front, a tall cargo box behind with roof ribs
    ctx.fillStyle = C.ink;
    for (const sx of [L * 0.62, -L * 0.35, -L * 0.62]) {
      for (const sy of [-1, 1]) {
        roundRect(ctx, sx - 4.5, sy * Wd - (sy > 0 ? 2.5 : 0.5), 9, 3, 1.2);
        ctx.fill();
      }
    }
    const cab = L * 0.42;
    roundRect(ctx, L - cab, -Wd + 1, cab, wid - 2, 4);
    ctx.fillStyle = body;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = outline;
    ctx.stroke();
    ctx.fillStyle = glass;
    ctx.fillRect(L - 7, -Wd + 3, 4, wid - 6);
    ctx.fillStyle = glassHi;
    ctx.fillRect(L - 6.5, -Wd + 4, 1.2, wid * 0.3);
    roundRect(ctx, -L, -Wd, len - cab - 2, wid, 2);
    ctx.fillStyle = mix(C.mist, C.slate, 0.18);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = rgba(C.ink, 0.18);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -L + 6; x < L - cab - 4; x += 6) {
      ctx.moveTo(x, -Wd + 1);
      ctx.lineTo(x, Wd - 1);
    }
    ctx.stroke();
    ctx.fillStyle = body;
    ctx.fillRect(-L + 4, -2.5, len - cab - 10, 5);
    ctx.fillStyle = opts.wrecked ? mix(C.slate, C.ink, 0.4) : mix(C.mist, C.amber, 0.2);
    roundRect(ctx, L - 3.2, -Wd + 3, 2.6, 4.2, 1);
    ctx.fill();
    roundRect(ctx, L - 3.2, Wd - 7.2, 2.6, 4.2, 1);
    ctx.fill();
    ctx.fillStyle = opts.wrecked ? mix(C.slate, C.ink, 0.4) : mix(C.coral, C.ink, 0.15);
    ctx.fillRect(-L + 0.6, -Wd + 2, 2, 4);
    ctx.fillRect(-L + 0.6, Wd - 6, 2, 4);
    if (opts.wrecked) {
      ctx.fillStyle = rgba(C.ink, 0.45);
      ctx.beginPath();
      ctx.ellipse(L * 0.6, 0, L * 0.3, Wd * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const out = { canvas: c, ox: pad + len / 2, oy: pad + wid / 2, scale: S };
    cache.set(key, out);
    return out;
  }

  // wheels peeking out
  ctx.fillStyle = C.ink;
  const wx = L * 0.62;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      roundRect(ctx, sx * wx - 4.5, sy * Wd - (sy > 0 ? 2.5 : 0.5), 9, 3, 1.2);
      ctx.fill();
    }
  }
  // body
  const corner = type === 'van' ? 4 : 6;
  roundRect(ctx, -L, -Wd, len, wid, corner);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = outline;
  ctx.stroke();
  // side shading (light from top-left: bottom half slightly darker)
  ctx.save();
  roundRect(ctx, -L, -Wd, len, wid, corner);
  ctx.clip();
  const g = ctx.createLinearGradient(0, -Wd, 0, Wd);
  g.addColorStop(0, rgba(C.mist, 0.2));
  g.addColorStop(0.5, rgba(C.mist, 0));
  g.addColorStop(1, rgba(C.ink, 0.3));
  ctx.fillStyle = g;
  ctx.fillRect(-L, -Wd, len, wid);
  ctx.restore();

  // cabin geometry per type
  let wsFront;
  let wsBack;
  let roofFront;
  let roofBack;
  if (type === 'van') {
    wsFront = L * 0.86; roofFront = L * 0.58; roofBack = -L * 0.92; wsBack = -L * 0.95;
  } else if (type === 'hatch') {
    wsFront = L * 0.5; roofFront = L * 0.2; roofBack = -L * 0.62; wsBack = -L * 0.86;
  } else if (type === 'coupe') {
    wsFront = L * 0.38; roofFront = L * 0.02; roofBack = -L * 0.42; wsBack = -L * 0.7;
  } else {
    wsFront = L * 0.44; roofFront = L * 0.12; roofBack = -L * 0.45; wsBack = -L * 0.72;
  }
  const cw = Wd - 3;
  // windshield
  ctx.beginPath();
  ctx.moveTo(wsFront, -cw + 2.5);
  ctx.lineTo(wsFront, cw - 2.5);
  ctx.lineTo(roofFront, cw);
  ctx.lineTo(roofFront, -cw);
  ctx.closePath();
  ctx.fillStyle = glass;
  ctx.fill();
  // rear window
  if (type !== 'van') {
    ctx.beginPath();
    ctx.moveTo(roofBack, -cw);
    ctx.lineTo(roofBack, cw);
    ctx.lineTo(wsBack, cw - 2.5);
    ctx.lineTo(wsBack, -cw + 2.5);
    ctx.closePath();
    ctx.fillStyle = glass;
    ctx.fill();
  }
  // side windows
  ctx.fillStyle = glass;
  ctx.fillRect(roofBack, -Wd + 1.2, roofFront - roofBack, 1.8);
  ctx.fillRect(roofBack, Wd - 3, roofFront - roofBack, 1.8);
  // roof
  roundRect(ctx, roofBack, -cw, roofFront - roofBack, cw * 2, 2.5);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.fillStyle = rgba(C.mist, 0.1);
  ctx.fillRect(roofBack + 1, -cw + 1, roofFront - roofBack - 2, cw * 0.8);
  // glass glint
  ctx.fillStyle = glassHi;
  ctx.beginPath();
  ctx.moveTo(wsFront - 1, -cw + 4);
  ctx.lineTo(wsFront - 3.5, -cw + 4);
  ctx.lineTo(roofFront + 1, -1);
  ctx.lineTo(roofFront + 3, -1);
  ctx.closePath();
  ctx.fill();

  // headlights & tail lights
  ctx.fillStyle = opts.wrecked ? mix(C.slate, C.ink, 0.4) : mix(C.mist, C.amber, 0.2);
  roundRect(ctx, L - 3.2, -Wd + 2.2, 2.6, 4.2, 1);
  ctx.fill();
  roundRect(ctx, L - 3.2, Wd - 6.4, 2.6, 4.2, 1);
  ctx.fill();
  ctx.fillStyle = opts.wrecked ? mix(C.slate, C.ink, 0.4) : mix(C.coral, C.ink, 0.15);
  ctx.fillRect(-L + 0.6, -Wd + 2.2, 2, 4);
  ctx.fillRect(-L + 0.6, Wd - 6.2, 2, 4);
  // mirrors
  ctx.fillStyle = body;
  ctx.fillRect(roofFront + 2, -Wd - 1.6, 3, 2);
  ctx.fillRect(roofFront + 2, Wd - 0.4, 3, 2);

  if (opts.player && !opts.wrecked) {
    // twin racing stripes identify the player's ride at a glance
    ctx.fillStyle = rgba(C.ink, 0.55);
    ctx.fillRect(roofFront + 1, -3.2, L - roofFront - 2, 2);
    ctx.fillRect(roofFront + 1, 1.2, L - roofFront - 2, 2);
    ctx.fillRect(roofBack, -3.2, roofFront - roofBack, 2);
    ctx.fillRect(roofBack, 1.2, roofFront - roofBack, 2);
  }
  if (type === 'police' && !opts.wrecked) {
    // door panels + roof bar housing (lights are drawn live)
    ctx.fillStyle = C.ink;
    ctx.fillRect(-L * 0.35, -Wd, L * 0.7, 2.2);
    ctx.fillRect(-L * 0.35, Wd - 2.2, L * 0.7, 2.2);
    roundRect(ctx, -2.5, -cw + 1, 5, cw * 2 - 2, 1.5);
    ctx.fillStyle = mix(C.ink, C.slate, 0.4);
    ctx.fill();
  }
  if (opts.wrecked) {
    // scorch marks
    ctx.fillStyle = rgba(C.ink, 0.45);
    ctx.beginPath();
    ctx.ellipse(L * 0.5, 0, L * 0.35, Wd * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const out = { canvas: c, ox: pad + len / 2, oy: pad + wid / 2, scale: S };
  cache.set(key, out);
  return out;
}

/** Soft radial light pool (additive). */
export function lightSprite(color, radius, strength = 1) {
  const key = `light|${color}|${radius}|${strength}`;
  if (cache.has(key)) return cache.get(key);
  const S = 1;
  const c = canvas(radius * 2 * S, radius * 2 * S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  g.addColorStop(0, rgba(color, 0.32 * strength));
  g.addColorStop(0.4, rgba(color, 0.14 * strength));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, radius * 2, radius * 2);
  const out = { canvas: c, r: radius };
  cache.set(key, out);
  return out;
}

/** Headlight cone (additive), pointing +x from origin. */
export function headlightSprite() {
  const key = 'headlight';
  if (cache.has(key)) return cache.get(key);
  const len = 170;
  const spread = 70;
  const c = canvas(len, spread * 2);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, rgba(C.mist, 0.26));
  g.addColorStop(1, rgba(C.mist, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, spread - 9);
  ctx.lineTo(len, 0);
  ctx.lineTo(len, spread * 2);
  ctx.lineTo(0, spread + 9);
  ctx.closePath();
  ctx.fill();
  // soften edges
  const out = { canvas: c, oy: spread };
  cache.set(key, out);
  return out;
}

export function clearSpriteCache() {
  cache.clear();
}
