// Geometry helpers for the WebGL renderer: a tiny mesh builder that emits
// flat-shaded triangles with per-vertex colors and UVs, so whole districts
// collapse into a handful of draw calls.
//
// Axis convention: three X = world x, three Y = height, three Z = world y.

import { BufferGeometry, Float32BufferAttribute, Color } from 'three';

const _c = new Color();

/** Palette string (#hex or rgb()) -> linear [r,g,b] for vertex colors. */
export function lin(col) {
  _c.set(col);
  return [_c.r, _c.g, _c.b];
}

/** Scale a linear color (used to darken wrecks, tint parapets, etc.). */
export function scale3(c, k) {
  return [c[0] * k, c[1] * k, c[2] * k];
}

export function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export class GeoBuilder {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.u = [];
  }

  get empty() {
    return this.p.length === 0;
  }

  tri(a, b, c, nrm, col, ua, ub, uc) {
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    for (let k = 0; k < 3; k++) {
      this.n.push(nrm[0], nrm[1], nrm[2]);
      this.c.push(col[0], col[1], col[2]);
    }
    this.u.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  }

  /**
   * Quad a-b-c-d (any winding). The winding is fixed up so the face points
   * along `nrm`; `uv` is optional [[u,v] x4] matching a..d.
   */
  quad(a, b, c, d, nrm, col, uv) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const cx = uy * vz - uz * vy;
    const cy = uz * vx - ux * vz;
    const cz = ux * vy - uy * vx;
    const t = uv || ZERO_UV;
    if (cx * nrm[0] + cy * nrm[1] + cz * nrm[2] >= 0) {
      this.tri(a, b, c, nrm, col, t[0], t[1], t[2]);
      this.tri(a, c, d, nrm, col, t[0], t[2], t[3]);
    } else {
      this.tri(a, c, b, nrm, col, t[0], t[2], t[1]);
      this.tri(a, d, c, nrm, col, t[0], t[3], t[2]);
    }
  }

  /**
   * Axis-aligned box in world units: x/z footprint, y0..y1 height.
   * `faces` skips sides (e.g. 'b' bottom is skipped by default).
   * `cols` may override per face: { top, n, s, w, e }.
   */
  box(x0, z0, x1, z1, y0, y1, col, cols = null, skipBottom = true) {
    const C = (k) => (cols && cols[k]) || col;
    this.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], UP, C('top'));
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], N, C('n'));
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], S, C('s'));
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], Wn, C('w'));
    this.quad([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], E, C('e'));
    if (!skipBottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], DOWN, C('top'));
  }

  /** Vertical prism with an n-gon cross-section (tanks, wheels use `wheel`). */
  cylinder(cx, cz, r, y0, y1, col, topCol = col, n = 10) {
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2;
      const a1 = ((k + 1) / n) * Math.PI * 2;
      const am = (a0 + a1) / 2;
      const p0 = [cx + Math.cos(a0) * r, cz + Math.sin(a0) * r];
      const p1 = [cx + Math.cos(a1) * r, cz + Math.sin(a1) * r];
      this.quad([p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], [Math.cos(am), 0, Math.sin(am)], col);
      this.tri([cx, y1, cz], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], UP, topCol, ZERO, ZERO, ZERO);
    }
  }

  /** Wheel: an n-gon disc extruded along Z (car axle direction in local space). */
  wheel(cx, cy, cz0, cz1, r, col, hub, n = 8) {
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2;
      const a1 = ((k + 1) / n) * Math.PI * 2;
      const am = (a0 + a1) / 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r];
      const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r];
      this.quad([p0[0], p0[1], cz0], [p1[0], p1[1], cz0], [p1[0], p1[1], cz1], [p0[0], p0[1], cz1], [Math.cos(am), Math.sin(am), 0], col);
      const side = cz1 > cz0 ? cz1 : cz0;
      this.tri([cx, cy, side], [p0[0], p0[1], side], [p1[0], p1[1], side], [0, 0, Math.sign(side) || 1], hub, ZERO, ZERO, ZERO);
    }
  }

  build() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new Float32BufferAttribute(this.u, 2));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

const ZERO = [0, 0];
const ZERO_UV = [ZERO, ZERO, ZERO, ZERO];
export const UP = [0, 1, 0];
export const DOWN = [0, -1, 0];
export const N = [0, 0, -1];
export const S = [0, 0, 1];
export const Wn = [-1, 0, 0];
export const E = [1, 0, 0];

/** Small offscreen canvas helper. */
export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  return c;
}
