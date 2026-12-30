// Particles, skid marks, floating text, screen flash and camera shake.

import { rand, clamp, rgba } from './util.js';
import { C } from './palette.js';

const MAX_PARTS = 360;
const MAX_SKIDS = 900;

export class Fx {
  constructor() {
    this.parts = [];
    this.skids = [];
    this.floaters = [];
    this.flash = { a: 0, color: C.mist };
    this.trauma = 0;
  }

  reset() {
    this.parts.length = 0;
    this.skids.length = 0;
    this.floaters.length = 0;
    this.flash.a = 0;
    this.trauma = 0;
  }

  add(p) {
    if (this.parts.length >= MAX_PARTS) this.parts.shift();
    p.t = 0;
    this.parts.push(p);
  }

  smoke(x, y, vx = 0, vy = 0, color = rgba(C.mist, 0.5), size = 6) {
    this.add({ kind: 'smoke', x, y, vx: vx + rand.range(-14, 14), vy: vy + rand.range(-14, 14), life: rand.range(0.6, 1.1), size, color, alpha: 0.55, drag: 2 });
  }

  sparks(x, y, nx, ny, n = 8) {
    for (let k = 0; k < n; k++) {
      const a = Math.atan2(ny, nx) + rand.range(-1.1, 1.1);
      const s = rand.range(160, 420);
      this.add({ kind: 'spark', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand.range(0.18, 0.4), color: k % 3 ? C.amber : C.mist, drag: 4 });
    }
  }

  debris(x, y, color, n = 6) {
    for (let k = 0; k < n; k++) {
      const a = rand() * Math.PI * 2;
      const s = rand.range(60, 200);
      this.add({ kind: 'chip', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand.range(0.5, 0.9), size: rand.range(3, 6), color, rot: rand() * 6, spin: rand.range(-12, 12), drag: 3 });
    }
  }

  ring(x, y, color, size = 60) {
    this.add({ kind: 'ring', x, y, vx: 0, vy: 0, life: 0.6, size, color });
  }

  confetti(x, y, n = 40) {
    const cols = [C.amber, C.teal, C.coral, C.mist];
    for (let k = 0; k < n; k++) {
      const a = rand() * Math.PI * 2;
      const s = rand.range(80, 300);
      this.add({ kind: 'chip', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand.range(0.8, 1.4), size: rand.range(4, 8), color: cols[k % 4], rot: rand() * 6, spin: rand.range(-10, 10), drag: 2.2 });
    }
  }

  skid(x0, y0, x1, y1) {
    if (this.skids.length >= MAX_SKIDS) this.skids.shift();
    this.skids.push({ x0, y0, x1, y1 });
  }

  floater(x, y, text, color = C.amber, size = 18) {
    if (this.floaters.length > 14) this.floaters.shift();
    this.floaters.push({ x, y, text, color, size, t: 0, life: 1.3 });
  }

  doFlash(color, a) {
    this.flash.color = color;
    this.flash.a = Math.max(this.flash.a, a);
  }

  shake(amount) {
    this.trauma = clamp(this.trauma + amount, 0, 1);
  }

  update(dt) {
    for (let k = this.parts.length - 1; k >= 0; k--) {
      const p = this.parts[k];
      p.t += dt;
      if (p.t >= p.life) {
        this.parts.splice(k, 1);
        continue;
      }
      const d = Math.exp(-(p.drag || 0) * dt);
      p.vx *= d;
      p.vy *= d;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.spin) p.rot += p.spin * dt;
    }
    for (let k = this.floaters.length - 1; k >= 0; k--) {
      const f = this.floaters[k];
      f.t += dt;
      if (f.t >= f.life) this.floaters.splice(k, 1);
    }
    this.flash.a *= Math.exp(-6 * dt);
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
  }

  /** Screen-space shake offset (px). */
  shakeOffset(time) {
    const s = this.trauma * this.trauma * 14;
    return {
      x: s * (Math.sin(time * 71.3) * 0.6 + Math.sin(time * 37.1) * 0.4),
      y: s * (Math.cos(time * 63.7) * 0.6 + Math.sin(time * 29.3) * 0.4),
    };
  }
}
