// Canvas renderer: top-down city with pseudo-3D extruded buildings.

import { C, W } from './palette.js';
import { mix, rgba, lerp, clamp, TAU, hexToRgb } from './util.js';
import { carSprite, lightSprite, headlightSprite, roundRect } from './sprites.js';
import { PIN_ICON_PATHS } from './icons.js';
import { makeRng } from './util.js';
import {
  WORLD_W, WORLD_H, QUAY_Y, WATER_Y, ROAD_W, NODES, roadCenter, TILE,
} from './world.js';

const CAM_H = 900; // virtual camera height for building perspective (lower = deeper facades)
const EDGE = 2 * TILE;

function shade(color, toward, t) {
  const a = hexToRgb(color);
  const b = hexToRgb(toward);
  return `rgb(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))})`;
}

export class Renderer {
  constructor(canvas, world) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.world = world;
    this.w = 1;
    this.h = 1;
    this.dpr = 1;
    this.time = 0;
    this.buildArchitecture();
    this.buildSurfaces();
    this.lampSprite = lightSprite(C.amber, 92, 1);
    this.tealSprite = lightSprite(C.teal, 70, 1.2);
    this.coralSprite = lightSprite(C.coral, 70, 1.2);
    this.head = headlightSprite();
    this.buildMinimap();
  }

  resize(w, h, dpr) {
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  // ------------------------------------------------------------ minimap bake
  buildMinimap() {
    const s = 0.1;
    const c = document.createElement('canvas');
    c.width = Math.ceil(WORLD_W * s * 2);
    c.height = Math.ceil(WORLD_H * s * 2);
    const ctx = c.getContext('2d');
    ctx.scale(s * 2, s * 2);
    ctx.fillStyle = W.grass;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    ctx.fillStyle = mix(C.slate, C.mist, 0.35);
    ctx.fillRect(EDGE, EDGE, WORLD_W - EDGE * 2, WATER_Y - EDGE);
    ctx.fillStyle = W.water;
    ctx.fillRect(EDGE, WATER_Y, WORLD_W - EDGE * 2, WORLD_H - WATER_Y);
    for (const p of this.world.piers) {
      ctx.fillStyle = W.quay;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
    for (const b of this.world.blocks) {
      ctx.fillStyle = b.type === 'park' || b.type === 'houses' ? W.grass : mix(C.ink, C.slate, 0.7);
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }
    ctx.fillStyle = mix(C.ink, C.slate, 0.35);
    for (const b of this.world.buildings) ctx.fillRect(b.x, b.y, b.w, b.h);
    const g = this.world.garage;
    ctx.fillStyle = C.amber;
    ctx.fillRect(g.x - 40, g.y - 40, 80, 80);
    this.minimap = { canvas: c, scale: s * 2 };
  }

  // ------------------------------------------------------------ main draw
  draw(game, alpha) {
    const ctx = this.ctx;
    const cam = game.camera;
    const z = cam.zoom;
    const dpr = this.dpr;
    this.time = game.time;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = W.grass;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    const shakeX = cam.shakeX || 0;
    const shakeY = cam.shakeY || 0;
    ctx.setTransform(z * dpr, 0, 0, z * dpr, (this.w / 2 - cam.x * z + shakeX) * dpr, (this.h / 2 - cam.y * z + shakeY) * dpr);
    const v = cam.view;
    this.drawGround(ctx, v, game);
    this.drawSkids(ctx, game);
    this.drawMarkers(ctx, game, 'ground');
    this.drawRoute(ctx, game);
    this.drawBuildingShadows(ctx, v);
    this.drawEntities(ctx, game, alpha, v);
    this.drawLights(ctx, game, alpha, v);
    this.drawLampPosts(ctx, v, cam);
    this.drawSignals(ctx, v, game);
    this.drawTrees(ctx, v, cam);
    this.drawBuildings(ctx, v, cam);
    this.drawCranes(ctx, v, cam);
    this.drawParticles(ctx, game);
    this.drawMarkers(ctx, game, 'top');
    this.drawFloaters(ctx, game);

    // screen space
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.drawVignette(ctx, game);
    this.drawOffscreenArrow(ctx, game);
  }

  // ------------------------------------------------------------ surfaces
  // Baked once: an asphalt texture tile, a fine grain overlay, and per-segment road
  // wear (cracks, patches, manholes, oil stains, worn paint) so no two streets match.
  buildSurfaces() {
    const tile = (size, paint) => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      paint(c.getContext('2d'), size);
      return this.ctx.createPattern(c, 'repeat');
    };
    const rng = makeRng(4242);
    this.asphaltPat = tile(256, (g, n) => {
      g.fillStyle = W.asphalt;
      g.fillRect(0, 0, n, n);
      for (let k = 0; k < 10; k++) {
        g.fillStyle = rgba(k % 2 ? C.ink : C.slate, 0.12);
        g.beginPath();
        g.arc(rng() * n, rng() * n, 20 + rng() * 40, 0, TAU);
        g.fill();
      }
      for (let k = 0; k < 2600; k++) {
        g.fillStyle = rng() < 0.5 ? rgba(C.mist, 0.03 + rng() * 0.05) : rgba(C.ink, 0.12 + rng() * 0.12);
        const sz = rng() < 0.85 ? 1 : 2;
        g.fillRect(Math.floor(rng() * n), Math.floor(rng() * n), sz, sz);
      }
    });
    this.grainPat = tile(128, (g, n) => {
      for (let k = 0; k < 900; k++) {
        g.fillStyle = rng() < 0.5 ? rgba(C.mist, 0.025) : rgba(C.ink, 0.06);
        g.fillRect(Math.floor(rng() * n), Math.floor(rng() * n), 1, 1);
      }
    });
    const w = this.world;
    this.wear = [];
    for (const seg of w.segments) {
      const a = w.nodes[seg.a];
      const b = w.nodes[seg.b];
      const horiz = a.y === b.y;
      const L = horiz ? Math.abs(b.x - a.x) : Math.abs(b.y - a.y);
      const r = makeRng(seg.id * 977 + 13);
      const at = (t, off) => (horiz ? { x: Math.min(a.x, b.x) + t, y: a.y + off } : { x: a.x + off, y: Math.min(a.y, b.y) + t });
      const item = { horiz, x0: Math.min(a.x, b.x) - ROAD_W / 2, y0: Math.min(a.y, b.y) - ROAD_W / 2, x1: Math.max(a.x, b.x) + ROAD_W / 2, y1: Math.max(a.y, b.y) + ROAD_W / 2, dashes: [], cracks: [], patches: [], holes: [], oil: [], a: at(0, 0), L, at };
      // worn centre-line dashes: length, brightness and chips vary per dash
      const m = ROAD_W / 2 + 30;
      for (let t = m; t < L - m; t += 34) {
        const len = 16 + r() * 4;
        const alpha = 0.22 + r() * 0.3;
        const chip = r() < 0.22 ? 0.3 + r() * 0.4 : -1;
        item.dashes.push({ t, len, alpha, chip });
      }
      for (let k = 0, n = Math.floor(r() * 3); k < n; k++) {
        const t = 60 + r() * (L - 120);
        const off = (r() - 0.5) * 60;
        const pts = [];
        let pt = 0, po = off;
        for (let s2 = 0; s2 < 6; s2++) {
          pts.push([t + pt, po]);
          pt += 6 + r() * 10;
          po += (r() - 0.5) * 10;
        }
        item.cracks.push(pts);
      }
      if (r() < 0.45) item.patches.push({ t: 50 + r() * (L - 140), off: -30 + r() * 20, len: 30 + r() * 50, wid: 18 + r() * 22, tone: r() < 0.5 });
      if (r() < 0.6) item.holes.push({ t: 70 + r() * (L - 140), off: (r() < 0.5 ? -1 : 1) * 20 });
      // oil drips where cars wait at junctions
      for (const end of [0, 1]) if (r() < 0.6) item.oil.push({ t: end ? L - 62 - r() * 20 : 62 + r() * 20, off: (end ? 1 : -1) * 20 * (horiz ? 1 : -1), rx: 6 + r() * 6, ry: 4 + r() * 3 });
      this.wear.push(item);
    }
  }

  drawRoadWear(ctx, v) {
    for (const it of this.wear) {
      if (it.x0 > v.x1 || it.x1 < v.x0 || it.y0 > v.y1 || it.y1 < v.y0) continue;
      // tyre polish along the four wheel tracks
      ctx.fillStyle = rgba(C.ink, 0.07);
      for (const off of [-27, -13, 13, 27]) {
        const p = it.at(ROAD_W / 2, off);
        if (it.horiz) ctx.fillRect(p.x, p.y - 3, it.L - ROAD_W, 6);
        else ctx.fillRect(p.x - 3, p.y, 6, it.L - ROAD_W);
      }
      for (const pa of it.patches) {
        const p = it.at(pa.t, pa.off);
        const w = it.horiz ? pa.len : pa.wid;
        const h = it.horiz ? pa.wid : pa.len;
        ctx.fillStyle = pa.tone ? rgba(C.ink, 0.16) : rgba(C.slate, 0.35);
        ctx.fillRect(p.x, p.y, w, h);
        ctx.strokeStyle = rgba(C.ink, 0.3);
        ctx.lineWidth = 1;
        ctx.strokeRect(p.x + 0.5, p.y + 0.5, w - 1, h - 1);
      }
      ctx.strokeStyle = rgba(C.ink, 0.45);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const cr of it.cracks) {
        cr.forEach(([t, o], i) => {
          const p = it.at(t, o);
          if (i) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        });
      }
      ctx.stroke();
      for (const o of it.oil) {
        const p = it.at(o.t, o.off);
        ctx.fillStyle = rgba(C.ink, 0.22);
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, it.horiz ? o.rx : o.ry, it.horiz ? o.ry : o.rx, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgba(C.teal, 0.05);
        ctx.beginPath();
        ctx.ellipse(p.x - 1, p.y - 1, (it.horiz ? o.rx : o.ry) * 0.5, (it.horiz ? o.ry : o.rx) * 0.5, 0, 0, TAU);
        ctx.fill();
      }
      for (const hcv of it.holes) {
        const p = it.at(hcv.t, hcv.off);
        ctx.fillStyle = rgba(C.mist, 0.08);
        ctx.beginPath();
        ctx.arc(p.x - 0.8, p.y - 0.8, 7, 0, TAU);
        ctx.fill();
        ctx.fillStyle = mix(C.ink, C.slate, 0.55);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6.5, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = rgba(C.ink, 0.5);
        ctx.beginPath();
        ctx.moveTo(p.x - 4, p.y - 2);
        ctx.lineTo(p.x + 4, p.y - 2);
        ctx.moveTo(p.x - 4, p.y + 1.5);
        ctx.lineTo(p.x + 4, p.y + 1.5);
        ctx.stroke();
      }
      // worn paint
      for (const d of it.dashes) {
        ctx.fillStyle = rgba(C.mist, d.alpha);
        const p = it.at(d.t, 0);
        if (d.chip < 0) {
          if (it.horiz) ctx.fillRect(p.x, p.y - 1, d.len, 2);
          else ctx.fillRect(p.x - 1, p.y, 2, d.len);
        } else {
          const l1 = d.len * d.chip;
          const l2 = d.len - l1 - 3;
          if (it.horiz) {
            ctx.fillRect(p.x, p.y - 1, l1, 2);
            ctx.fillRect(p.x + l1 + 3, p.y - 1, l2, 2);
          } else {
            ctx.fillRect(p.x - 1, p.y, 2, l1);
            ctx.fillRect(p.x - 1, p.y + l1 + 3, 2, l2);
          }
        }
      }
    }
  }

  drawWater(ctx, v) {
    const t = this.time;
    const top = WATER_Y;
    const g = ctx.createLinearGradient(0, top, 0, top + 400);
    g.addColorStop(0, W.waterLight);
    g.addColorStop(0.35, W.water);
    g.addColorStop(1, mix(C.ink, C.teal, 0.1));
    ctx.fillStyle = g;
    ctx.fillRect(EDGE, top, WORLD_W - EDGE * 2, WORLD_H - top + 400);
    // two layers of swell crossing at different speeds
    ctx.lineCap = 'round';
    for (const [sp, al, gap, len, ph] of [[0.5, 0.1, 34, 26, 0], [0.9, 0.06, 22, 14, 2]]) {
      ctx.strokeStyle = rgba(C.teal, al * 1.8);
      ctx.lineWidth = 2;
      ctx.beginPath();
      const y0 = Math.max(top + 14, Math.floor(v.y0 / gap) * gap);
      for (let y = y0; y < v.y1; y += gap) {
        for (let x = Math.floor(v.x0 / 90) * 90 - 90; x < v.x1 + 90; x += 90) {
          const hsh = (x * 73856093) ^ (y * 19349663);
          const off = (hsh & 63) + Math.sin(t * sp + x * 0.013 + y * 0.05 + ph) * 16 + t * sp * 10;
          const ox = x + (off % 90);
          const lift = Math.sin(t * sp * 2 + hsh) * 1.5;
          ctx.moveTo(ox, y + lift);
          ctx.quadraticCurveTo(ox + len / 2, y - 3 + lift, ox + len, y + lift);
        }
      }
      ctx.stroke();
    }
    // quay-lamp reflections: broken amber streaks that shimmer
    ctx.globalCompositeOperation = 'lighter';
    for (const l of this.world.lamps) {
      if (l.y < WATER_Y - 40 || l.x < v.x0 - 40 || l.x > v.x1 + 40) continue;
      for (let k = 0; k < 7; k++) {
        const yy = WATER_Y + 10 + k * 11;
        const w = (10 - k) * 1.6 * (0.7 + 0.3 * Math.sin(t * 3 + k * 1.7 + l.x));
        ctx.fillStyle = rgba(C.amber, 0.16 - k * 0.018);
        ctx.fillRect(l.x - w / 2 + Math.sin(t * 2 + k) * 2, yy, w, 3);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    // lapping foam against the quay wall
    ctx.strokeStyle = rgba(C.mist, 0.22);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = Math.max(EDGE, Math.floor(v.x0 / 18) * 18); x < Math.min(WORLD_W - EDGE, v.x1); x += 18) {
      const y = WATER_Y + 4 + Math.sin(t * 1.6 + x * 0.09) * 1.8;
      ctx.moveTo(x, y);
      ctx.lineTo(x + 10, y + Math.sin(t * 1.6 + x * 0.09 + 1) * 1.2);
    }
    ctx.stroke();
    // quay wall casts a shadow onto the water (light from the north-west)
    ctx.fillStyle = rgba(C.ink, 0.35);
    ctx.fillRect(EDGE, WATER_Y, WORLD_W - EDGE * 2, 6);
    ctx.lineCap = 'butt';
  }

  /** Signal heads at every signalled junction approach: [x, y, node, horizontal]. */
  signalHeads() {
    if (this._heads) return this._heads;
    const out = [];
    for (const n of this.world.nodes) {
      if (!n.signal && n.links.length < 3) continue;
      for (const id of n.links) {
        const o = this.world.nodes[id];
        const dx = Math.sign(o.x - n.x);
        const dy = Math.sign(o.y - n.y);
        // kerb corner on the right of traffic arriving from `o`
        const x = n.x + dx * (ROAD_W / 2 + 10) + dy * (ROAD_W / 2 + 6);
        const y = n.y + dy * (ROAD_W / 2 + 10) - dx * (ROAD_W / 2 + 6);
        out.push({ x, y, node: n, horizontal: dx !== 0, dx, dy });
      }
    }
    this._heads = out;
    return out;
  }

  signalColor(state) {
    return state === 'go' ? C.teal : state === 'amber' ? C.amber : C.coral;
  }

  drawSignals(ctx, v, game) {
    if (!game.traffic || !game.traffic.lightState) return;
    for (const h of this.signalHeads()) {
      if (h.x < v.x0 - 20 || h.x > v.x1 + 20 || h.y < v.y0 - 20 || h.y > v.y1 + 20) continue;
      const st = game.traffic.lightState(h.node, h.horizontal);
      ctx.fillStyle = rgba(C.ink, 0.45);
      ctx.fillRect(h.x - 2, h.y - 2, 8, 8);
      ctx.fillStyle = mix(C.ink, C.slate, 0.4);
      ctx.fillRect(h.x - 4, h.y - 4, 8, 8);
      ctx.fillStyle = this.signalColor(st);
      ctx.beginPath();
      ctx.arc(h.x, h.y, 2.6, 0, TAU);
      ctx.fill();
    }
  }

  drawLampPosts(ctx, v, cam) {
    // seen from above a street lamp is its housing: a dark lens cap with a lit
    // underside glow, plus a short shadow falling down-right
    for (const l of this.world.lamps) {
      if (l.x < v.x0 - 40 || l.x > v.x1 + 40 || l.y < v.y0 - 40 || l.y > v.y1 + 40) continue;
      const top = this.pz(l.x, l.y, 30, cam);
      ctx.fillStyle = rgba(C.ink, 0.4);
      ctx.beginPath();
      ctx.ellipse(top[0] + 9, top[1] + 9, 5, 3.5, Math.PI / 4, 0, TAU);
      ctx.fill();
      ctx.fillStyle = mix(C.ink, C.slate, 0.55);
      ctx.beginPath();
      ctx.ellipse(top[0], top[1], 5.5, 4, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = mix(C.amber, C.mist, 0.45);
      ctx.beginPath();
      ctx.ellipse(top[0] + 0.5, top[1] + 0.8, 3, 2, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba(C.mist, 0.35);
      ctx.fillRect(top[0] - 3.5, top[1] - 2.5, 3, 1);
    }
  }

  // ------------------------------------------------------------ ground
  drawGround(ctx, v, game) {
    const t = this.time;
    // land base = asphalt (every non-block land tile is road)
    ctx.fillStyle = this.asphaltPat;
    ctx.fillRect(Math.max(EDGE, v.x0 - 10), Math.max(EDGE, v.y0 - 10), Math.min(WORLD_W - EDGE, v.x1 + 10) - Math.max(EDGE, v.x0 - 10), Math.min(QUAY_Y, v.y1 + 10) - Math.max(EDGE, v.y0 - 10));
    // quay + piers
    ctx.fillStyle = W.quay;
    ctx.fillRect(EDGE, QUAY_Y, WORLD_W - EDGE * 2, WATER_Y - QUAY_Y);
    if (v.y1 > WATER_Y) this.drawWater(ctx, v);
    for (const p of this.world.piers) {
      if (p.x > v.x1 || p.x + p.w < v.x0 || p.y > v.y1) continue;
      ctx.fillStyle = W.quay;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = W.quayEdge;
      ctx.lineWidth = 3;
      ctx.strokeRect(p.x + 1.5, p.y - 2, p.w - 3, p.h + 0.5);
      ctx.strokeStyle = rgba(C.ink, 0.25);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = p.y + 16; y < p.y + p.h; y += 16) {
        ctx.moveTo(p.x + 4, y);
        ctx.lineTo(p.x + p.w - 4, y);
      }
      ctx.stroke();
    }
    // quay edge
    ctx.fillStyle = W.quayEdge;
    ctx.fillRect(EDGE, WATER_Y - 4, WORLD_W - EDGE * 2, 4);

    // blocks & features
    for (const f of this.world.ground) {
      if (f.kind === 'bollard' || f.kind === 'fountain') continue;
      if (f.x > v.x1 || f.x + f.w < v.x0 || f.y > v.y1 || f.y + f.h < v.y0) continue;
      this.drawFeature(ctx, f);
    }
    for (const f of this.world.ground) {
      if (f.kind !== 'bollard' && f.kind !== 'fountain') continue;
      if (f.x < v.x0 - 50 || f.x > v.x1 + 50 || f.y < v.y0 - 50 || f.y > v.y1 + 50) continue;
      this.drawFeature(ctx, f);
    }

    // road wear, then a fine grain over every surface so nothing reads as flat fill
    this.drawRoadWear(ctx, v);
    ctx.fillStyle = this.grainPat;
    ctx.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    this.drawMarkings(ctx, v);
    void game;
  }

  drawFeature(ctx, f) {
    switch (f.kind) {
      case 'sidewalk': {
        ctx.fillStyle = W.sidewalk;
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.strokeStyle = W.curb;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(f.x + 1.25, f.y + 1.25, f.w - 2.5, f.h - 2.5);
        // paving joints
        ctx.strokeStyle = rgba(C.ink, 0.12);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = f.x + 20; x < f.x + f.w; x += 20) {
          ctx.moveTo(x, f.y);
          ctx.lineTo(x, f.y + 20);
          ctx.moveTo(x, f.y + f.h - 20);
          ctx.lineTo(x, f.y + f.h);
        }
        for (let y = f.y + 20; y < f.y + f.h; y += 20) {
          ctx.moveTo(f.x, y);
          ctx.lineTo(f.x + 20, y);
          ctx.moveTo(f.x + f.w - 20, y);
          ctx.lineTo(f.x + f.w, y);
        }
        ctx.stroke();
        break;
      }
      case 'grass':
        ctx.fillStyle = W.grass;
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.fillStyle = rgba(C.teal, 0.05);
        for (let y = f.y; y < f.y + f.h; y += 24) ctx.fillRect(f.x, y, f.w, 12);
        break;
      case 'path':
        ctx.fillStyle = mix(C.slate, C.mist, 0.3);
        ctx.fillRect(f.x, f.y, f.w, f.h);
        break;
      case 'pond':
        ctx.fillStyle = W.waterLight;
        roundRect(ctx, f.x, f.y, f.w, f.h, 30);
        ctx.fill();
        ctx.strokeStyle = W.curb;
        ctx.lineWidth = 3;
        ctx.stroke();
        break;
      case 'plaza':
        ctx.fillStyle = mix(C.slate, C.mist, 0.17);
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.strokeStyle = rgba(C.ink, 0.14);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = f.x + 30; x < f.x + f.w; x += 30) {
          ctx.moveTo(x, f.y);
          ctx.lineTo(x, f.y + f.h);
        }
        for (let y = f.y + 30; y < f.y + f.h; y += 30) {
          ctx.moveTo(f.x, y);
          ctx.lineTo(f.x + f.w, y);
        }
        ctx.stroke();
        break;
      case 'concrete':
        ctx.fillStyle = mix(C.slate, C.mist, 0.12);
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.strokeStyle = rgba(C.ink, 0.18);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = f.x + 80; x < f.x + f.w; x += 80) {
          ctx.moveTo(x, f.y);
          ctx.lineTo(x, f.y + f.h);
        }
        ctx.stroke();
        break;
      case 'lot':
        ctx.fillStyle = W.lot;
        ctx.fillRect(f.x, f.y, f.w, f.h);
        break;
      case 'stall':
        ctx.strokeStyle = W.marking;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(f.x, f.y + f.h);
        ctx.moveTo(f.x + f.w, f.y);
        ctx.lineTo(f.x + f.w, f.y + f.h);
        ctx.stroke();
        break;
      case 'garagePad': {
        ctx.fillStyle = mix(C.ink, C.amber, 0.12);
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.save();
        ctx.beginPath();
        ctx.rect(f.x, f.y, f.w, f.h);
        ctx.clip();
        ctx.strokeStyle = rgba(C.amber, 0.28);
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let x = f.x - f.h; x < f.x + f.w; x += 22) {
          ctx.moveTo(x, f.y + f.h);
          ctx.lineTo(x + f.h, f.y);
        }
        ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = C.amber;
        ctx.lineWidth = 3;
        ctx.strokeRect(f.x + 1.5, f.y + 1.5, f.w - 3, f.h - 3);
        break;
      }
      case 'pool':
        ctx.fillStyle = mix(C.teal, C.mist, 0.2);
        roundRect(ctx, f.x, f.y, f.w, f.h, 4);
        ctx.fill();
        ctx.strokeStyle = C.mist;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        break;
      case 'fountain': {
        ctx.fillStyle = W.curb;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = W.waterLight;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r - 5, 0, TAU);
        ctx.fill();
        const k = (this.time * 0.8) % 1;
        ctx.strokeStyle = rgba(C.mist, 0.35 * (1 - k));
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 6 + k * (f.r - 10), 0, TAU);
        ctx.stroke();
        ctx.fillStyle = rgba(C.mist, 0.7);
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4, 0, TAU);
        ctx.fill();
        break;
      }
      case 'bollard':
        ctx.fillStyle = rgba(C.ink, 0.4);
        ctx.beginPath();
        ctx.arc(f.x + 2.5, f.y + 2.5, 3.5, 0, TAU);
        ctx.fill();
        ctx.fillStyle = mix(C.amber, C.ink, 0.35);
        ctx.beginPath();
        ctx.arc(f.x, f.y, 3.5, 0, TAU);
        ctx.fill();
        break;
      default:
        break;
    }
  }

  drawMarkings(ctx, v) {
    const world = this.world;
    // crosswalks at intersection approaches
    ctx.fillStyle = rgba(C.mist, 0.28);
    for (const n of world.nodes) {
      if (n.x < v.x0 - 80 || n.x > v.x1 + 80 || n.y < v.y0 - 80 || n.y > v.y1 + 80) continue;
      if (n.links.length < 3) continue;
      for (const id of n.links) {
        const o = world.nodes[id];
        const dx = Math.sign(o.x - n.x);
        const dy = Math.sign(o.y - n.y);
        const cx = n.x + dx * (ROAD_W / 2 + 12);
        const cy = n.y + dy * (ROAD_W / 2 + 12);
        for (let k = -3; k <= 3; k++) {
          const wear = ((n.id * 31 + id * 17 + k * 7) % 10) / 10;
          ctx.fillStyle = rgba(C.mist, 0.14 + wear * 0.18);
          const cut = wear < 0.25 ? 5 : 0; // tyres have scrubbed part of some bars away
          if (dx !== 0) ctx.fillRect(cx - 7, cy + k * 11 - 3, 14 - cut, 6);
          else ctx.fillRect(cx + k * 11 - 3, cy - 7, 6, 14 - cut);
        }
      }
    }
    // stop lines on quay road edge (amber hazard strip along the quay)
    ctx.fillStyle = W.markingAmber;
    for (let x = Math.max(EDGE, Math.floor(v.x0 / 40) * 40); x < Math.min(WORLD_W - EDGE, v.x1); x += 40) {
      ctx.fillRect(x, QUAY_Y + 2, 20, 4);
    }
    void NODES;
    void roadCenter;
  }

  drawSkids(ctx, game) {
    const sk = game.fx.skids;
    if (!sk.length) return;
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = rgba(C.ink, 0.32);
    ctx.beginPath();
    for (const s of sk) {
      ctx.moveTo(s.x0, s.y0);
      ctx.lineTo(s.x1, s.y1);
    }
    ctx.stroke();
    ctx.lineCap = 'butt';
  }

  drawRoute(ctx, game) {
    const r = game.route;
    if (!r || r.length < 2) return;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(C.teal, 0.22);
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(r[0].x, r[0].y);
    for (let k = 1; k < r.length; k++) ctx.lineTo(r[k].x, r[k].y);
    ctx.stroke();
    ctx.strokeStyle = rgba(C.teal, 0.75);
    ctx.lineWidth = 4;
    ctx.setLineDash([2, 16]);
    ctx.lineDashOffset = -this.time * 40;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineCap = 'butt';
  }

  drawMarkers(ctx, game, layer) {
    const t = this.time;
    for (const m of game.markers) {
      const col = m.color || C.teal;
      if (layer === 'ground') {
        const pulse = (t * 1.2) % 1;
        ctx.fillStyle = rgba(col, 0.14);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = rgba(col, 0.9);
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = -t * 20;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = rgba(col, 0.5 * (1 - pulse));
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * (0.4 + pulse * 0.6), 0, TAU);
        ctx.stroke();
      } else if (m.icon) {
        this.drawTagPin(ctx, m.x, m.y, col, m.icon, Math.sin(t * 2.6) * 3);
      }
    }
  }

  /** Cargo-tag outline (48-unit space, centred), the same shape as the HUD badges. */
  tagPath(ctx, s) {
    const k = s / 48;
    const P = (x, y) => [(x - 24) * k, (y - 24) * k];
    const pts = [[10, 3], [40, 3], [45, 8], [45, 40], [40, 45], [10, 45], [3, 38], [3, 10]];
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      const [px, py] = P(x, y);
      if (i) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    });
    ctx.closePath();
  }

  /** Job marker: a cargo tag hanging from a stake, with a string, a hole and the job icon. */
  drawTagPin(ctx, x, y, col, icon, bob) {
    const size = 38;
    const lift = 52 + bob;
    // stake shadow and stake
    ctx.strokeStyle = rgba(C.ink, 0.45);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 16, y + 10);
    ctx.stroke();
    ctx.fillStyle = rgba(C.ink, 0.45);
    ctx.save();
    ctx.translate(x + 22, y + 14);
    this.tagPath(ctx, size * 0.9);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = mix(C.mist, C.slate, 0.4);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - lift + size / 2);
    ctx.stroke();
    ctx.save();
    ctx.translate(x, y - lift);
    ctx.rotate(Math.sin(this.time * 1.8) * 0.06);
    this.tagPath(ctx, size);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = C.ink;
    ctx.stroke();
    // top-left highlight on the tag face
    ctx.save();
    ctx.clip();
    ctx.fillStyle = rgba(C.mist, 0.22);
    ctx.fillRect(-size / 2, -size / 2, size, size * 0.22);
    ctx.restore();
    // punched eyelet
    const k = size / 48;
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    ctx.arc((10.5 - 24) * k, (10.5 - 24) * k, 2.6 * k + 0.6, 0, TAU);
    ctx.fill();
    this.drawPinIcon(ctx, icon, 1.5, 1.5, 0.72);
    ctx.restore();
  }

  drawPinIcon(ctx, icon, x, y, scale = 0.7) {
    const paths = PIN_ICON_PATHS[icon];
    if (!paths) return;
    if (!this._pinPaths) this._pinPaths = {};
    if (!this._pinPaths[icon]) this._pinPaths[icon] = paths.map((d) => new Path2D(d));
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.translate(-12, -12);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    for (const p of this._pinPaths[icon]) ctx.stroke(p);
    ctx.restore();
  }

  drawBuildingShadows(ctx, v) {
    ctx.fillStyle = W.shadow;
    ctx.beginPath();
    for (const b of this.world.buildings) {
      const s = Math.min(70, b.height * 0.28);
      if (b.x > v.x1 + 20 || b.x + b.w + s < v.x0 - 20 || b.y > v.y1 + 20 || b.y + b.h + s < v.y0 - 20) continue;
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + b.w, b.y);
      ctx.lineTo(b.x + b.w + s, b.y + s);
      ctx.lineTo(b.x + b.w + s, b.y + b.h + s);
      ctx.lineTo(b.x + s, b.y + b.h + s);
      ctx.lineTo(b.x, b.y + b.h);
      ctx.closePath();
    }
    ctx.fill();
  }

  // ------------------------------------------------------------ entities
  drawEntities(ctx, game, alpha, v) {
    const player = game.player;
    // pedestrians
    for (const p of game.traffic.peds) {
      if (p.x < v.x0 - 20 || p.x > v.x1 + 20 || p.y < v.y0 - 20 || p.y > v.y1 + 20) continue;
      this.drawPed(ctx, p, alpha);
    }
    if (!player.car && player.ped) this.drawPed(ctx, player.ped, alpha, true);

    for (const car of game.traffic.cars) {
      if (car.x < v.x0 - 60 || car.x > v.x1 + 60 || car.y < v.y0 - 60 || car.y > v.y1 + 60) continue;
      this.drawCar(ctx, car, alpha, car === player.car || car === player.ownCar);
    }
  }

  drawCar(ctx, car, alpha, isPlayer) {
    const x = lerp(car.px, car.x, alpha);
    const y = lerp(car.py, car.y, alpha);
    let da = car.angle - car.pangle;
    if (da > Math.PI) da -= TAU;
    if (da < -Math.PI) da += TAU;
    const a = car.pangle + da * alpha;
    const spr = carSprite(car.type, car.len, car.wid, car.color, { player: isPlayer && car.type !== 'police', wrecked: car.wrecked });
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    // contact shadow
    ctx.fillStyle = W.shadow;
    roundRect(ctx, -car.len / 2 + 3, -car.wid / 2 + 3, car.len, car.wid, 6);
    ctx.fill();
    ctx.drawImage(spr.canvas, -spr.ox, -spr.oy, spr.canvas.width / spr.scale, spr.canvas.height / spr.scale);
    if (car.type === 'bike' && car.driver !== null && !car.wrecked) {
      ctx.fillStyle = isPlayer ? C.amber : mix(C.slate, C.mist, 0.3);
      ctx.beginPath();
      ctx.ellipse(-3, 0, 4, 6.5, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = mix(C.ink, C.slate, 0.55);
      ctx.beginPath();
      ctx.arc(-2, 0, 3.4, 0, TAU);
      ctx.fill();
    }
    // brake lights
    if (car.braking && !car.wrecked) {
      ctx.fillStyle = C.coral;
      ctx.fillRect(-car.len / 2 - 1, -car.wid / 2 + 2, 3, 4.5);
      ctx.fillRect(-car.len / 2 - 1, car.wid / 2 - 6.5, 3, 4.5);
    }
    // damage: dents darken the body as health drops
    if (!car.wrecked && car.healthFrac < 0.6) {
      ctx.fillStyle = `rgba(15,18,32,${(0.6 - car.healthFrac) * 0.6})`;
      ctx.beginPath();
      ctx.ellipse(car.len * 0.3, 0, car.len * 0.18, car.wid * 0.35, 0, 0, TAU);
      ctx.fill();
    }
    if (car.isPolice && !car.wrecked && car.siren) {
      const on = Math.floor(car.sirenPhase * 6) % 2 === 0;
      ctx.fillStyle = on ? C.coral : rgba(C.coral, 0.25);
      ctx.fillRect(-2.5, -car.wid / 2 + 3, 5, car.wid / 2 - 3);
      ctx.fillStyle = !on ? C.teal : rgba(C.teal, 0.25);
      ctx.fillRect(-2.5, 0, 5, car.wid / 2 - 3);
    }
    ctx.restore();
  }

  drawPed(ctx, p, alpha, isPlayer) {
    const x = lerp(p.px, p.x, alpha);
    const y = lerp(p.py, p.y, alpha);
    ctx.save();
    ctx.translate(x, y);
    if (p.state === 'down') {
      ctx.rotate(p.angle);
      ctx.fillStyle = W.shadow;
      ctx.beginPath();
      ctx.ellipse(2, 2, 10, 6, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 5.5, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = p.skin;
      ctx.beginPath();
      ctx.arc(9, 0, 3.5, 0, TAU);
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.rotate(p.angle);
    const swing = Math.sin(p.walkPhase) * Math.min(1, p.speed / 40) * 4;
    ctx.fillStyle = W.shadow;
    ctx.beginPath();
    ctx.arc(2, 2, 7.5, 0, TAU);
    ctx.fill();
    // feet
    ctx.fillStyle = mix(C.ink, C.slate, 0.3);
    ctx.beginPath();
    ctx.ellipse(swing, -3, 3, 2, 0, 0, TAU);
    ctx.ellipse(-swing, 3, 3, 2, 0, 0, TAU);
    ctx.fill();
    // shoulders
    ctx.fillStyle = isPlayer ? C.amber : p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.5, 7.5, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = rgba(C.ink, 0.6);
    ctx.lineWidth = 1;
    ctx.stroke();
    // head
    ctx.fillStyle = p.skin;
    ctx.beginPath();
    ctx.arc(0.5, 0, 3.6, 0, TAU);
    ctx.fill();
    ctx.fillStyle = mix(C.ink, C.slate, 0.2);
    ctx.beginPath();
    ctx.arc(-0.4, 0, 3.6, Math.PI * 0.5, Math.PI * 1.5);
    ctx.fill();
    ctx.restore();
    if (isPlayer) {
      // ring so the player stands out among pedestrians
      ctx.strokeStyle = rgba(C.amber, 0.8);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 13 + Math.sin(this.time * 5) * 1.5, 0, TAU);
      ctx.stroke();
    }
  }

  drawLights(ctx, game, alpha, v) {
    ctx.globalCompositeOperation = 'lighter';
    const L = this.lampSprite;
    for (const l of this.world.lamps) {
      if (l.x < v.x0 - L.r || l.x > v.x1 + L.r || l.y < v.y0 - L.r || l.y > v.y1 + L.r) continue;
      ctx.drawImage(L.canvas, l.x - L.r, l.y - L.r);
    }
    const H = this.head;
    for (const car of game.traffic.cars) {
      if (car.x < v.x0 - 200 || car.x > v.x1 + 200 || car.y < v.y0 - 200 || car.y > v.y1 + 200) continue;
      if (car.wrecked) continue;
      const x = lerp(car.px, car.x, alpha);
      const y = lerp(car.py, car.y, alpha);
      if (car.driver !== null || car === game.player.car) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(car.angle);
        ctx.globalAlpha = car === game.player.car ? 1 : 0.7;
        ctx.drawImage(H.canvas, car.len / 2 - 2, -H.oy);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      if (car.isPolice && car.siren) {
        const on = Math.floor(car.sirenPhase * 6) % 2 === 0;
        const S = on ? this.coralSprite : this.tealSprite;
        ctx.drawImage(S.canvas, x - S.r, y - S.r);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  drawTrees(ctx, v, cam) {
    for (const t of this.world.trees) {
      if (t.x < v.x0 - 40 || t.x > v.x1 + 40 || t.y < v.y0 - 40 || t.y > v.y1 + 40) continue;
      const k = 34 / (CAM_H - 34);
      const ox = (t.x - cam.x) * k;
      const oy = (t.y - cam.y) * k;
      ctx.fillStyle = W.shadow;
      ctx.beginPath();
      ctx.arc(t.x + 6, t.y + 6, t.r, 0, TAU);
      ctx.fill();
      ctx.fillStyle = W.tree;
      ctx.beginPath();
      ctx.arc(t.x + ox, t.y + oy, t.r, 0, TAU);
      ctx.fill();
      ctx.fillStyle = W.treeLight;
      ctx.beginPath();
      ctx.arc(t.x + ox - t.r * 0.25, t.y + oy - t.r * 0.25, t.r * 0.62, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba(C.mist, 0.08 + t.shade * 0.05);
      ctx.beginPath();
      ctx.arc(t.x + ox - t.r * 0.38, t.y + oy - t.r * 0.38, t.r * 0.28, 0, TAU);
      ctx.fill();
    }
  }

  // ------------------------------------------------------------ architecture
  // Every building is a stack of prisms (base + optional setback tiers) carrying
  // rooftop props (stair/lift housings, water tanks, AC units, billboards) and a
  // street entrance with an awning. Light comes from the top-left everywhere:
  // north/west walls lit, south/east walls in shade, shadows fall down-right.
  buildArchitecture() {
    const ACCENTS = [C.amber, C.teal, C.coral];
    for (const b of this.world.buildings) {
      let seed = (b.detail + 1) * 7919;
      const rnd = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      const tone = (col) => ({ roof: col, lit: shade(col, C.ink, 0.3), dark: shade(col, C.ink, 0.56), rim: shade(col, C.mist, 0.2), well: shade(col, C.ink, 0.14) });
      const base = { x: b.x, y: b.y, w: b.w, h: b.h, z0: 0, z1: b.height, ...tone(b.roof), windows: true, parapet: b.kind !== 'container' && b.kind !== 'house' };
      b.parts = [base];
      b.props = [];
      b.awning = null;
      if (b.kind === 'container') {
        base.windows = false;
        base.roof = W.container[b.container || 0];
        Object.assign(base, tone(base.roof));
        continue;
      }
      if (b.kind === 'house') {
        base.windows = true;
        b.chimney = rnd() < 0.7;
      }
      // setback tiers on tall towers
      let top = base;
      if (b.kind === 'tower' && b.height > 170 && b.w > 70 && b.h > 70) {
        const tiers = b.height > 250 ? 2 : 1;
        let z = b.height * (tiers === 2 ? 0.55 : 0.68);
        base.z1 = z;
        let rect = { x: b.x, y: b.y, w: b.w, h: b.h };
        for (let k = 0; k < tiers; k++) {
          const ix = rect.w * (0.1 + rnd() * 0.08);
          const iy = rect.h * (0.1 + rnd() * 0.08);
          rect = { x: rect.x + ix, y: rect.y + iy, w: rect.w - ix * 2, h: rect.h - iy * 2 };
          const z1 = k === tiers - 1 ? b.height : z + (b.height - z) * 0.55;
          const col = k === 0 ? shade(b.roof, C.mist, 0.06) : shade(b.roof, C.ink, 0.06);
          const part = { ...rect, z0: z, z1, ...tone(col), windows: true, parapet: true };
          b.parts.push(part);
          top = part;
          z = z1;
        }
      }
      const R = top;
      const area = R.w * R.h;
      const roofZ = R.z1;
      // rooftop props (positions in world space on the top prism)
      b.helipad = b.kind === 'tower' && b.parts.length > 1 && b.detail % 2 === 0 && R.w > 50 && R.h > 50;
      const pad = b.helipad ? { x: R.x + R.w * 0.15, y: R.y + R.h * 0.15, w: R.w * 0.7, h: R.h * 0.7 } : null;
      const place = (pw, ph) => {
        for (let k = 0; k < 8; k++) {
          const q = { x: R.x + 6 + rnd() * Math.max(1, R.w - pw - 12), y: R.y + 6 + rnd() * Math.max(1, R.h - ph - 12) };
          const hitPad = pad && q.x < pad.x + pad.w && q.x + pw > pad.x && q.y < pad.y + pad.h && q.y + ph > pad.y;
          const hitProp = b.props.some((o) => o.w && q.x < o.x + o.w + 3 && q.x + pw > o.x - 3 && q.y < o.y + o.h + 3 && q.y + ph > o.y - 3);
          if (!hitPad && !hitProp) return q;
        }
        return null;
      };
      const push = (q, o) => q && b.props.push({ ...o, x: q.x, y: q.y });
      // roof surface variety: skylights, repair patches, hatches (flat, drawn on the roof plane)
      b.roofMarks = [];
      if (b.kind === 'row' || b.kind === 'hall' || b.kind === 'tower') {
        const n = 1 + Math.floor(rnd() * 3);
        for (let k = 0; k < n; k++) {
          const kind = rnd() < 0.45 ? 'sky' : rnd() < 0.6 ? 'patch' : 'hatch';
          const mw = kind === 'hatch' ? 7 : 10 + rnd() * 16;
          const mh = kind === 'hatch' ? 7 : 8 + rnd() * 12;
          const q = place(mw, mh);
          if (q) b.roofMarks.push({ kind, x: q.x, y: q.y, w: mw, h: mh, z: R.z1 });
        }
      }
      if (b.kind !== 'house' && b.kind !== 'booth' && b.kind !== 'garage' && b.kind !== 'hall' && area > 1800) {
        if (rnd() < 0.85) {
          const pw = 16 + rnd() * 10;
          const ph = 12 + rnd() * 8;
          push(place(pw, ph), { type: 'box', w: pw, h: ph, z0: roofZ, z1: roofZ + 12 + rnd() * 6, ...tone(shade(R.roof, C.mist, 0.12)) });
        }
        if ((b.kind === 'row' || b.kind === 'tower') && rnd() < 0.45) {
          const q = place(16, 16);
          if (q) b.props.push({ type: 'tank', x: q.x + 8, y: q.y + 8, w: 16, h: 16, r: 7 + rnd() * 2, z0: roofZ, z1: roofZ + 16 });
        }
        const ac = Math.min(4, Math.floor(area / 2200));
        for (let k = 0; k < ac; k++) {
          push(place(13, 10), { type: 'ac', w: 13, h: 10, z0: roofZ, z1: roofZ + 5, ...tone(mix(C.slate, C.mist, 0.42)) });
        }
        if (b.kind === 'row' && R.w > 60 && rnd() < 0.3) {
          const horiz = R.w >= R.h;
          const len = Math.min(70, (horiz ? R.w : R.h) * 0.7);
          const col = ACCENTS[Math.floor(rnd() * 3)];
          b.props.push({ type: 'board', x: horiz ? R.x + (R.w - len) / 2 : R.x + R.w * 0.5, y: horiz ? R.y + R.h * 0.5 : R.y + (R.h - len) / 2, w: horiz ? len : 3, h: horiz ? 3 : len, z0: roofZ + 8, z1: roofZ + 30, roof: mix(C.slate, C.ink, 0.3), lit: col, dark: col, face: col });
        }
        if (b.kind === 'warehouse') {
          for (let xx = R.x + 20; xx < R.x + R.w - 24; xx += 46) b.props.push({ type: 'vent', x: xx, y: R.y + R.h * 0.5 - 5, w: 18, h: 10, z0: roofZ, z1: roofZ + 4, ...tone(mix(C.slate, C.mist, 0.35)) });
        }
      }
      // street entrance on the side facing the nearest block edge
      const blk = this.world.blocks.find((k) => b.x >= k.x && b.x <= k.x + k.w && b.y >= k.y && b.y <= k.y + k.h);
      if (blk && b.kind !== 'booth' && b.kind !== 'garage') {
        const dN = b.y - blk.y;
        const dS = blk.y + blk.h - (b.y + b.h);
        const dW = b.x - blk.x;
        const dE = blk.x + blk.w - (b.x + b.w);
        const m = Math.min(dN, dS, dW, dE);
        const side = m === dS ? 's' : m === dN ? 'n' : m === dW ? 'w' : 'e';
        const along = side === 'n' || side === 's' ? b.w : b.h;
        if (along > 34) {
          const len = Math.min(along - 12, b.kind === 'house' ? 14 : 22 + rnd() * 14);
          const t0 = 6 + rnd() * (along - len - 12);
          const col = b.kind === 'house' ? mix(C.slate, C.mist, 0.3) : ACCENTS[Math.floor(rnd() * 3)];
          b.awning = { side, t0, len, depth: b.kind === 'house' ? 5 : 8, color: col, stripe: shade(col, C.ink, 0.35) };
        }
      }
    }
  }

  drawBuildings(ctx, v, cam) {
    const list = [];
    for (const b of this.world.buildings) {
      const lean = Math.min(0.45, b.height / (CAM_H - b.height));
      const mx = Math.max(Math.abs(b.x - cam.x), Math.abs(b.x + b.w - cam.x)) * lean + 40;
      const my = Math.max(Math.abs(b.y - cam.y), Math.abs(b.y + b.h - cam.y)) * lean + 40;
      if (b.x - mx > v.x1 || b.x + b.w + mx < v.x0 || b.y - my > v.y1 || b.y + b.h + my < v.y0) continue;
      list.push(b);
    }
    list.sort((a, b) => a.height - b.height);
    for (const b of list) {
      if (b.awning) this.drawAwning(ctx, b, cam);
      for (let i = 0; i < b.parts.length; i++) this.drawPrism(ctx, b, b.parts[i], cam, i === 0);
      this.drawRoofDetail(ctx, b, cam);
    }
  }

  /** Project a world point at height z through the virtual camera. */
  pz(x, y, z, cam) {
    const k = Math.min(0.45, z / (CAM_H - z));
    return [x + (x - cam.x) * k, y + (y - cam.y) * k];
  }

  drawPrism(ctx, b, p, cam, isBase) {
    const P = (x, y, z) => this.pz(x, y, z, cam);
    const x0 = p.x, y0 = p.y, x1 = p.x + p.w, y1 = p.y + p.h;
    const quad = (a, bb, c, d) => {
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(bb[0], bb[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.closePath();
      ctx.fill();
    };
    const walls = [];
    // [side, base edge A, base edge B, lit?]; A->B runs left-to-right as seen from outside
    if (cam.y < y0) walls.push(['n', x1, y0, x0, y0, true]);
    if (cam.y > y1) walls.push(['s', x0, y1, x1, y1, false]);
    if (cam.x < x0) walls.push(['w', x0, y0, x0, y1, true]);
    if (cam.x > x1) walls.push(['e', x1, y1, x1, y0, false]);
    for (const w of walls) {
      const a0 = P(w[1], w[2], p.z0), b0 = P(w[3], w[4], p.z0);
      const a1 = P(w[1], w[2], p.z1), b1 = P(w[3], w[4], p.z1);
      ctx.fillStyle = w[5] ? p.lit : p.dark;
      quad(a0, b0, b1, a1);
      if (p.face) {
        this.drawBillboardFace(ctx, a0, b0, b1, a1, p.face);
        continue;
      }
      if (p.windows && p.z1 - p.z0 > 20) this.drawFacade(ctx, b, p, w, a0, b0, b1, a1, isBase);
      // corner edge highlight on lit walls, contact shade at the base
      ctx.strokeStyle = w[5] ? rgba(C.mist, 0.1) : rgba(C.ink, 0.25);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a1[0], a1[1]);
      ctx.lineTo(b1[0], b1[1]);
      ctx.stroke();
    }
    // roof slab
    const r0 = P(x0, y0, p.z1), r2 = P(x1, y1, p.z1);
    const rw = r2[0] - r0[0], rh = r2[1] - r0[1];
    ctx.fillStyle = p.roof;
    ctx.fillRect(r0[0], r0[1], rw, rh);
    if (p.parapet && rw > 14 && rh > 14) {
      // recessed roof inside a parapet; the parapet throws a sliver of shade inward from the top-left
      const pt = 3;
      ctx.fillStyle = p.well;
      ctx.fillRect(r0[0] + pt, r0[1] + pt, rw - pt * 2, rh - pt * 2);
      ctx.fillStyle = rgba(C.ink, 0.22);
      ctx.fillRect(r0[0] + pt, r0[1] + pt, rw - pt * 2, 3);
      ctx.fillRect(r0[0] + pt, r0[1] + pt + 3, 3, rh - pt * 2 - 3);
      // roof membrane seams
      ctx.strokeStyle = rgba(C.ink, 0.1);
      ctx.lineWidth = 1;
      ctx.beginPath();
      const step = 14;
      if (rw > rh) for (let xx = r0[0] + pt + step; xx < r2[0] - pt; xx += step) { ctx.moveTo(xx, r0[1] + pt); ctx.lineTo(xx, r2[1] - pt); }
      else for (let yy = r0[1] + pt + step; yy < r2[1] - pt; yy += step) { ctx.moveTo(r0[0] + pt, yy); ctx.lineTo(r2[0] - pt, yy); }
      ctx.stroke();
    }
    // coping stones along the parapet
    if (p.parapet && rw > 30 && rh > 30) {
      ctx.fillStyle = rgba(C.ink, 0.16);
      for (let xx = r0[0] + 8; xx < r2[0] - 4; xx += 8) {
        ctx.fillRect(xx, r0[1], 1, 3);
        ctx.fillRect(xx, r2[1] - 3, 1, 3);
      }
    }
    // cap lighting: lit top-left rim, shaded bottom-right rim
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = p.rim;
    ctx.beginPath();
    ctx.moveTo(r0[0] + 0.75, r2[1]);
    ctx.lineTo(r0[0] + 0.75, r0[1] + 0.75);
    ctx.lineTo(r2[0], r0[1] + 0.75);
    ctx.stroke();
    ctx.strokeStyle = rgba(C.ink, 0.4);
    ctx.beginPath();
    ctx.moveTo(r2[0] - 0.75, r0[1]);
    ctx.lineTo(r2[0] - 0.75, r2[1] - 0.75);
    ctx.lineTo(r0[0], r2[1] - 0.75);
    ctx.stroke();
  }

  /** Window grid, floor ledges, ground-floor shopfront and doorway on one wall. */
  drawFacade(ctx, b, p, w, a0, b0, b1, a1, isBase) {
    const len = Math.hypot(w[3] - w[1], w[4] - w[2]);
    const house = b.kind === 'house';
    const floorH = house ? 15 : b.kind === 'warehouse' ? 30 : 13;
    const floors = Math.floor((p.z1 - p.z0) / floorH);
    const bay = house ? 16 : b.kind === 'warehouse' ? 22 : 11;
    const cols = Math.floor(len / bay);
    if (floors < 1 || cols < 1) return;
    // bilinear point on the wall quad: u along the wall, v up the wall (z0..z1)
    const pt = (u, vv) => {
      const bx = a0[0] + (b0[0] - a0[0]) * u, by = a0[1] + (b0[1] - a0[1]) * u;
      const tx = a1[0] + (b1[0] - a1[0]) * u, ty = a1[1] + (b1[1] - a1[1]) * u;
      return [bx + (tx - bx) * vv, by + (ty - by) * vv];
    };
    const cell = (u0, u1, v0, v1) => {
      const a = pt(u0, v0), bb = pt(u1, v0), c = pt(u1, v1), d = pt(u0, v1);
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(bb[0], bb[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.closePath();
    };
    let seed = b.detail * 9301 + w[0].charCodeAt(0) * 49297 + Math.round(p.z0);
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const H = p.z1 - p.z0;
    const litP = b.kind === 'warehouse' ? 0.15 : b.district === 'downtown' ? 0.38 : 0.28;
    const cool = b.district === 'downtown' && b.detail % 3 === 0;
    const glassDark = mix(C.ink, C.slate, 0.45);
    const shopfront = isBase && b.awning && b.awning.side === w[0] && !house && b.kind !== 'warehouse';
    const startFloor = shopfront ? 1 : 0;
    // floor ledges
    ctx.strokeStyle = rgba(C.ink, 0.18);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let f = 1; f < floors; f++) {
      const vv = (f * floorH) / H;
      const a = pt(0, vv), bb = pt(1, vv);
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(bb[0], bb[1]);
    }
    ctx.stroke();
    // window glass: dark panes everywhere, warm or cool light in some
    const lit = new Path2D();
    const dark = new Path2D();
    const prev = ctx;
    for (let f = startFloor; f < floors; f++) {
      const v0 = (f * floorH + floorH * 0.28) / H;
      const v1 = (f * floorH + floorH * 0.78) / H;
      // blocks of lit windows read as occupied flats rather than noise
      let run = 0;
      let on = false;
      for (let c = 0; c < cols; c++) {
        if (run <= 0) {
          on = rnd() < litP;
          run = 1 + Math.floor(rnd() * 3);
        }
        run--;
        const u0 = (c + 0.2) / cols;
        const u1 = (c + 0.8) / cols;
        const target = on ? lit : dark;
        const a = pt(u0, v0), bb = pt(u1, v0), cc = pt(u1, v1), d = pt(u0, v1);
        target.moveTo(a[0], a[1]);
        target.lineTo(bb[0], bb[1]);
        target.lineTo(cc[0], cc[1]);
        target.lineTo(d[0], d[1]);
        target.closePath();
      }
    }
    prev.fillStyle = glassDark;
    prev.fill(dark);
    prev.fillStyle = cool ? W.windowCool : W.window;
    prev.fill(lit);
    if (shopfront) {
      // continuous lit glazing at street level and a door under the awning
      const aw = b.awning;
      const v0 = 2 / H;
      const v1 = (floorH - 2) / H;
      ctx.fillStyle = rgba(C.amber, 0.55);
      ctx.beginPath();
      cell(0.06, 0.94, v0, v1);
      ctx.fill();
      ctx.fillStyle = rgba(C.mist, 0.75);
      ctx.beginPath();
      const du0 = this.awningU(b, w, aw.t0 + aw.len * 0.35, len);
      const du1 = this.awningU(b, w, aw.t0 + aw.len * 0.65, len);
      cell(Math.min(du0, du1), Math.max(du0, du1), 0, v1);
      ctx.fill();
    } else if (isBase && b.awning && b.awning.side === w[0]) {
      const aw = b.awning;
      const du0 = this.awningU(b, w, aw.t0 + aw.len * 0.3, len);
      const du1 = this.awningU(b, w, aw.t0 + aw.len * 0.7, len);
      ctx.fillStyle = rgba(C.amber, 0.7);
      ctx.beginPath();
      cell(Math.min(du0, du1), Math.max(du0, du1), 0, Math.min(0.9, 11 / H));
      ctx.fill();
    }
  }

  /** Convert an awning offset (from the wall's west/north end) into the wall's u parameter. */
  awningU(b, w, t, len) {
    // walls n and e run in reverse direction (see drawPrism)
    const rev = w[0] === 'n' || w[0] === 'e';
    const u = t / len;
    return rev ? 1 - u : u;
  }

  drawBillboardFace(ctx, a0, b0, b1, a1, color) {
    const pt = (u, vv) => [a0[0] + (b0[0] - a0[0]) * u + (a1[0] - a0[0]) * vv, a0[1] + (b0[1] - a0[1]) * u + (a1[1] - a0[1]) * vv];
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    let q = [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)];
    ctx.moveTo(q[0][0], q[0][1]);
    for (const c of q) ctx.lineTo(c[0], c[1]);
    ctx.fill();
    // lit panel with a simple wordmark rhythm (bars), glowing
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    q = [pt(0.06, 0.15), pt(0.94, 0.15), pt(0.94, 0.85), pt(0.06, 0.85)];
    ctx.moveTo(q[0][0], q[0][1]);
    for (const c of q) ctx.lineTo(c[0], c[1]);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.ink;
    for (const [u0, u1] of [[0.14, 0.42], [0.5, 0.6], [0.66, 0.86]]) {
      ctx.beginPath();
      q = [pt(u0, 0.4), pt(u1, 0.4), pt(u1, 0.62), pt(u0, 0.62)];
      ctx.moveTo(q[0][0], q[0][1]);
      for (const c of q) ctx.lineTo(c[0], c[1]);
      ctx.fill();
    }
  }

  drawAwning(ctx, b, cam) {
    const a = b.awning;
    const z = 9;
    let x, y, w, h;
    if (a.side === 's') { x = b.x + a.t0; y = b.y + b.h; w = a.len; h = a.depth; }
    else if (a.side === 'n') { x = b.x + a.t0; y = b.y - a.depth; w = a.len; h = a.depth; }
    else if (a.side === 'w') { x = b.x - a.depth; y = b.y + a.t0; w = a.depth; h = a.len; }
    else { x = b.x + b.w; y = b.y + a.t0; w = a.depth; h = a.len; }
    // shadow on the pavement (down-right)
    ctx.fillStyle = W.shadow;
    ctx.fillRect(x + 4, y + 4, w, h);
    const p0 = this.pz(x, y, z, cam);
    const p1 = this.pz(x + w, y + h, z, cam);
    ctx.fillStyle = a.color;
    ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
    // canvas stripes across the awning
    ctx.fillStyle = a.stripe;
    const horiz = a.side === 'n' || a.side === 's';
    const n = Math.max(2, Math.round((horiz ? w : h) / 6));
    for (let k = 0; k < n; k += 2) {
      if (horiz) ctx.fillRect(p0[0] + ((p1[0] - p0[0]) * k) / n, p0[1], (p1[0] - p0[0]) / n, p1[1] - p0[1]);
      else ctx.fillRect(p0[0], p0[1] + ((p1[1] - p0[1]) * k) / n, p1[0] - p0[0], (p1[1] - p0[1]) / n);
    }
    ctx.strokeStyle = rgba(C.ink, 0.45);
    ctx.lineWidth = 1;
    ctx.strokeRect(p0[0] + 0.5, p0[1] + 0.5, p1[0] - p0[0] - 1, p1[1] - p0[1] - 1);
  }

  /** Small prisms and tanks on the roof, each with its own shadow on the roof plane. */
  drawProps(ctx, b, cam) {
    for (const p of b.props) {
      const dz = p.z1 - p.z0;
      const sh = dz * 0.45; // shadow length on the roof, light from top-left
      if (p.type === 'tank') {
        const base = this.pz(p.x, p.y, p.z0, cam);
        const top = this.pz(p.x, p.y, p.z1, cam);
        const kb = Math.min(0.45, p.z0 / (CAM_H - p.z0));
        const r = p.r * (1 + kb);
        ctx.fillStyle = rgba(C.ink, 0.35);
        ctx.beginPath();
        ctx.arc(base[0] + sh, base[1] + sh, r, 0, TAU);
        ctx.fill();
        // legs
        ctx.strokeStyle = mix(C.ink, C.slate, 0.5);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (const [ox, oy] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) {
          ctx.moveTo(base[0] + ox * r, base[1] + oy * r);
          ctx.lineTo(base[0] + (top[0] - base[0]) * 0.5 + ox * r, base[1] + (top[1] - base[1]) * 0.5 + oy * r);
        }
        ctx.stroke();
        // barrel body as a swept circle, then the lid
        const mid = [base[0] + (top[0] - base[0]) * 0.45, base[1] + (top[1] - base[1]) * 0.45];
        ctx.strokeStyle = mix(C.amber, C.ink, 0.62);
        ctx.lineWidth = r * 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(mid[0], mid[1]);
        ctx.lineTo(top[0], top[1]);
        ctx.stroke();
        ctx.lineCap = 'butt';
        ctx.fillStyle = mix(C.amber, C.ink, 0.45);
        ctx.beginPath();
        ctx.arc(top[0], top[1], r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = rgba(C.ink, 0.35);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(top[0], top[1], r * 0.6, 0, TAU);
        ctx.stroke();
        ctx.fillStyle = rgba(C.mist, 0.16);
        ctx.beginPath();
        ctx.arc(top[0] - r * 0.3, top[1] - r * 0.3, r * 0.4, 0, TAU);
        ctx.fill();
        continue;
      }
      const s0 = this.pz(p.x, p.y, p.z0, cam);
      const s1 = this.pz(p.x + p.w, p.y + p.h, p.z0, cam);
      ctx.fillStyle = rgba(C.ink, 0.35);
      ctx.beginPath();
      ctx.moveTo(s0[0], s0[1]);
      ctx.lineTo(s1[0], s0[1]);
      ctx.lineTo(s1[0] + sh, s0[1] + sh);
      ctx.lineTo(s1[0] + sh, s1[1] + sh);
      ctx.lineTo(s0[0] + sh, s1[1] + sh);
      ctx.lineTo(s0[0], s1[1]);
      ctx.closePath();
      ctx.fill();
      this.drawPrism(ctx, b, { ...p, windows: false, parapet: false, well: p.roof, rim: p.rim || rgba(C.mist, 0.3) }, cam, false);
      const t0 = this.pz(p.x, p.y, p.z1, cam);
      const t1 = this.pz(p.x + p.w, p.y + p.h, p.z1, cam);
      if (p.type === 'ac') {
        ctx.strokeStyle = rgba(C.ink, 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc((t0[0] + t1[0]) / 2, (t0[1] + t1[1]) / 2, Math.min(t1[0] - t0[0], t1[1] - t0[1]) * 0.34, 0, TAU);
        ctx.stroke();
      } else if (p.type === 'box') {
        // stair housing door, facing the light
        ctx.fillStyle = rgba(C.ink, 0.3);
        ctx.fillRect(t0[0] + 3, t0[1] + 3, (t1[0] - t0[0]) * 0.35, (t1[1] - t0[1]) - 6);
      } else if (p.type === 'vent') {
        ctx.fillStyle = rgba(C.ink, 0.35);
        for (let k = 1; k < 4; k++) ctx.fillRect(t0[0] + ((t1[0] - t0[0]) * k) / 4 - 0.5, t0[1] + 1, 1, t1[1] - t0[1] - 2);
      }
    }
  }

  drawRoofDetail(ctx, b, cam) {
    const top = b.parts[b.parts.length - 1];
    const r0 = this.pz(top.x, top.y, top.z1, cam);
    const r2 = this.pz(top.x + top.w, top.y + top.h, top.z1, cam);
    const x = r0[0], y = r0[1], w = r2[0] - r0[0], h = r2[1] - r0[1];
    const d = b.detail;
    switch (b.kind) {
      case 'container': {
        ctx.strokeStyle = rgba(C.ink, 0.3);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let xx = x + 4; xx < x + w - 2; xx += 4) {
          ctx.moveTo(xx, y + 1.5);
          ctx.lineTo(xx, y + h - 1.5);
        }
        ctx.stroke();
        ctx.fillStyle = rgba(C.mist, 0.12);
        ctx.fillRect(x + 1, y + 1, w - 2, 2);
        // corner castings
        ctx.fillStyle = rgba(C.ink, 0.45);
        for (const [cx, cy] of [[x, y], [x + w - 3, y], [x, y + h - 3], [x + w - 3, y + h - 3]]) ctx.fillRect(cx, cy, 3, 3);
        break;
      }
      case 'tower': {
        if (b.helipad) {
          // helipad on the crown of the tallest towers
          const cx = x + w / 2, cy = y + h / 2;
          const r = Math.min(w, h) * 0.32;
          ctx.fillStyle = mix(C.slate, C.ink, 0.35);
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = rgba(C.amber, 0.85);
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = rgba(C.mist, 0.75);
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          const s = r * 0.38;
          ctx.moveTo(cx - s, cy - s);
          ctx.lineTo(cx - s, cy + s);
          ctx.moveTo(cx + s, cy - s);
          ctx.lineTo(cx + s, cy + s);
          ctx.moveTo(cx - s, cy);
          ctx.lineTo(cx + s, cy);
          ctx.stroke();
        }
        const blink = Math.sin(this.time * 2.4 + d) > 0.55;
        ctx.fillStyle = blink ? C.coral : rgba(C.coral, 0.25);
        ctx.beginPath();
        ctx.arc(x + 5, y + 5, 2.2, 0, TAU);
        ctx.arc(x + w - 5, y + h - 5, 2.2, 0, TAU);
        ctx.fill();
        break;
      }
      case 'hall': {
        // skylight bays
        ctx.fillStyle = rgba(C.teal, 0.18);
        for (let xx = x + 12; xx < x + w - 18; xx += 24) ctx.fillRect(xx, y + 10, 12, h - 20);
        ctx.strokeStyle = rgba(C.ink, 0.3);
        ctx.lineWidth = 1;
        for (let xx = x + 12; xx < x + w - 18; xx += 24) ctx.strokeRect(xx + 0.5, y + 10.5, 11, h - 21);
        break;
      }
      case 'garage': {
        ctx.fillStyle = rgba(C.ink, 0.2);
        for (let yy = y + 8; yy < y + h - 6; yy += 9) ctx.fillRect(x + 6, yy, w - 12, 3);
        const sw = Math.min(150, w - 16);
        ctx.fillStyle = rgba(C.ink, 0.55);
        ctx.fillRect(x + w / 2 - sw / 2 + 4, y + h / 2 - 15, sw, 34);
        ctx.fillStyle = C.ink;
        ctx.fillRect(x + w / 2 - sw / 2, y + h / 2 - 19, sw, 34);
        ctx.strokeStyle = C.amber;
        ctx.lineWidth = 2;
        ctx.strokeRect(x + w / 2 - sw / 2 + 3, y + h / 2 - 16, sw - 6, 28);
        ctx.fillStyle = C.amber;
        ctx.font = '800 20px "QR Display", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("JUNO'S GARAGE", x + w / 2, y + h / 2 - 1);
        break;
      }
      case 'warehouse': {
        ctx.strokeStyle = rgba(C.ink, 0.2);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let xx = x + 8; xx < x + w; xx += 8) {
          ctx.moveTo(xx, y + 3);
          ctx.lineTo(xx, y + h - 3);
        }
        ctx.stroke();
        ctx.fillStyle = rgba(C.teal, 0.14);
        ctx.fillRect(x + 6, y + h * 0.22, w - 12, h * 0.1);
        break;
      }
      case 'house': {
        // hipped roof: ridge plus a shaded far half, tiles, chimney
        const horiz = w > h;
        ctx.fillStyle = rgba(C.ink, 0.18);
        if (horiz) ctx.fillRect(x, y + h / 2, w, h / 2);
        else ctx.fillRect(x + w / 2, y, w / 2, h);
        ctx.strokeStyle = rgba(C.ink, 0.12);
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (horiz) for (let yy = y + 4; yy < y + h; yy += 4) { ctx.moveTo(x + 2, yy); ctx.lineTo(x + w - 2, yy); }
        else for (let xx = x + 4; xx < x + w; xx += 4) { ctx.moveTo(xx, y + 2); ctx.lineTo(xx, y + h - 2); }
        ctx.stroke();
        ctx.strokeStyle = rgba(C.mist, 0.25);
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (horiz) { ctx.moveTo(x + h / 2, y + h / 2); ctx.lineTo(x + w - h / 2, y + h / 2); }
        else { ctx.moveTo(x + w / 2, y + w / 2); ctx.lineTo(x + w / 2, y + h - w / 2); }
        ctx.stroke();
        if (b.chimney) {
          const cx = x + w * 0.72, cy = y + h * 0.25;
          ctx.fillStyle = rgba(C.ink, 0.35);
          ctx.fillRect(cx + 3, cy + 3, 7, 7);
          ctx.fillStyle = mix(C.coral, C.ink, 0.5);
          ctx.fillRect(cx, cy, 7, 7);
          ctx.fillStyle = C.ink;
          ctx.fillRect(cx + 2, cy + 2, 3, 3);
        }
        break;
      }
      case 'booth':
        ctx.fillStyle = rgba(C.amber, 0.6);
        ctx.fillRect(x + 3, y + 3, w - 6, 3);
        break;
      default:
        break;
    }
    if (b.roofMarks && b.roofMarks.length) {
      for (const m of b.roofMarks) {
        const a = this.pz(m.x, m.y, m.z, cam);
        const c = this.pz(m.x + m.w, m.y + m.h, m.z, cam);
        const mw = c[0] - a[0], mh = c[1] - a[1];
        if (m.kind === 'sky') {
          ctx.fillStyle = rgba(C.ink, 0.35);
          ctx.fillRect(a[0] + 2, a[1] + 2, mw, mh);
          ctx.fillStyle = mix(C.teal, C.ink, 0.55);
          ctx.fillRect(a[0], a[1], mw, mh);
          ctx.fillStyle = rgba(C.mist, 0.18);
          ctx.fillRect(a[0] + 1, a[1] + 1, mw * 0.4, mh - 2);
          ctx.strokeStyle = mix(C.slate, C.mist, 0.35);
          ctx.lineWidth = 1;
          ctx.strokeRect(a[0] + 0.5, a[1] + 0.5, mw - 1, mh - 1);
          ctx.beginPath();
          ctx.moveTo(a[0] + mw / 2, a[1]);
          ctx.lineTo(a[0] + mw / 2, a[1] + mh);
          ctx.stroke();
        } else if (m.kind === 'patch') {
          ctx.fillStyle = rgba(C.ink, 0.12);
          ctx.fillRect(a[0], a[1], mw, mh);
          ctx.strokeStyle = rgba(C.ink, 0.18);
          ctx.lineWidth = 1;
          ctx.strokeRect(a[0] + 0.5, a[1] + 0.5, mw - 1, mh - 1);
        } else {
          ctx.fillStyle = rgba(C.ink, 0.3);
          ctx.fillRect(a[0] + 1.5, a[1] + 1.5, mw, mh);
          ctx.fillStyle = mix(C.slate, C.mist, 0.3);
          ctx.fillRect(a[0], a[1], mw, mh);
          ctx.fillStyle = rgba(C.ink, 0.35);
          ctx.fillRect(a[0] + 2, a[1] + 2, mw - 4, mh - 4);
        }
      }
    }
    if (b.props.length) this.drawProps(ctx, b, cam);
  }

  drawCranes(ctx, v, cam) {
    for (const cr of this.world.cranes) {
      const h = 150;
      const k = h / (CAM_H - h);
      const x0 = cr.x - cr.w / 2;
      const x1 = cr.x + cr.w / 2;
      const yTop = cr.y - cr.span / 2;
      const yBot = cr.y + cr.span / 2;
      if (x0 > v.x1 + 200 || x1 < v.x0 - 200 || yTop > v.y1 + 200 || yBot < v.y0 - 200) continue;
      const P = (x, y) => [x + (x - cam.x) * k, y + (y - cam.y) * k];
      const legs = [[x0, yTop], [x0, yBot], [x1, yTop], [x1, yBot]];
      ctx.strokeStyle = mix(C.amber, C.ink, 0.25);
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (const [lx, ly] of legs) {
        const [px, py] = P(lx, ly);
        ctx.moveTo(lx, ly);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
      // top beams
      const a = P(x0, yTop);
      const b = P(x0, yBot);
      const c = P(x1, yTop);
      const d = P(x1, yBot);
      ctx.strokeStyle = C.amber;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.moveTo(b[0], b[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.stroke();
      // moving trolley + spreader
      const tt = (Math.sin(this.time * 0.25 + cr.phase) + 1) / 2;
      const tx0 = lerp(a[0], c[0], tt);
      const ty0 = lerp(a[1], c[1], tt);
      const tx1 = lerp(b[0], d[0], tt);
      const ty1 = lerp(b[1], d[1], tt);
      ctx.strokeStyle = mix(C.amber, C.ink, 0.1);
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(tx0, ty0);
      ctx.lineTo(tx1, ty1);
      ctx.stroke();
      ctx.fillStyle = C.ink;
      ctx.fillRect((tx0 + tx1) / 2 - 10, (ty0 + ty1) / 2 - 8, 20, 16);
    }
  }

  // ------------------------------------------------------------ fx
  drawParticles(ctx, game) {
    for (const p of game.fx.parts) {
      const life = p.t / p.life;
      ctx.globalAlpha = clamp(1 - life, 0, 1) * (p.alpha || 1);
      ctx.fillStyle = p.color;
      if (p.kind === 'smoke') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.6 + life * 1.6), 0, TAU);
        ctx.fill();
      } else if (p.kind === 'spark') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
        ctx.stroke();
      } else if (p.kind === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3 * (1 - life);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.3 + life), 0, TAU);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  drawFloaters(ctx, game) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const z = game.camera.zoom;
    for (const f of game.fx.floaters) {
      const life = f.t / f.life;
      const pop = life < 0.15 ? 0.6 + (life / 0.15) * 0.4 : 1;
      ctx.globalAlpha = clamp((1 - life) * 2, 0, 1);
      const size = (f.size || 18) / Math.max(0.7, z) * pop;
      ctx.font = `800 ${size * 1.2}px "QR Display", sans-serif`;
      ctx.lineWidth = size * 0.22;
      ctx.strokeStyle = C.ink;
      ctx.lineJoin = 'round';
      const y = f.y - life * 40;
      ctx.strokeText(f.text, f.x, y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, y);
    }
    ctx.globalAlpha = 1;
  }

  drawVignette(ctx, game) {
    const w = this.w;
    const h = this.h;
    if (!this.vig || this.vig.w !== w || this.vig.h !== h) {
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      g.addColorStop(0, 'rgba(15,18,32,0)');
      g.addColorStop(1, 'rgba(15,18,32,0.55)');
      this.vig = { w, h, g };
    }
    ctx.fillStyle = this.vig.g;
    ctx.fillRect(0, 0, w, h);
    const flash = game.fx.flash;
    if (flash.a > 0.01) {
      ctx.fillStyle = rgba(flash.color, flash.a);
      ctx.fillRect(0, 0, w, h);
    }
    // heat tint pulses at screen edges during a chase
    if (game.heat.stars > 0 && game.state === 'playing') {
      const a = 0.08 + 0.06 * Math.sin(this.time * 6);
      const g2 = ctx.createLinearGradient(0, 0, 0, h);
      g2.addColorStop(0, rgba(C.coral, a));
      g2.addColorStop(0.12, rgba(C.coral, 0));
      g2.addColorStop(0.88, rgba(C.coral, 0));
      g2.addColorStop(1, rgba(C.coral, a));
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
    }
  }

  drawOffscreenArrow(ctx, game, project) {
    const tgt = game.target;
    if (!tgt || game.state !== 'playing') return;
    const cam = game.camera;
    let sx = (tgt.x - cam.x) * cam.zoom + this.w / 2;
    let sy = (tgt.y - cam.y) * cam.zoom + this.h / 2;
    if (project) [sx, sy] = project(tgt.x, tgt.y);
    // keep the arrow inside the play area, clear of the top HUD row
    const m = 56;
    const top = Math.min(this.h * 0.3, 120);
    const bottom = Math.max(96, this.h * 0.2); // clears the control hint and speedometer
    if (sx > m && sx < this.w - m && sy > top && sy < this.h - bottom) return;
    const cx = this.w / 2;
    const cy = (top + this.h - bottom) / 2;
    const ang = Math.atan2(sy - cy, sx - cx);
    const hw = this.w / 2 - m;
    const hh = (this.h - bottom - top) / 2;
    const t = Math.min(hw / Math.abs(Math.cos(ang) || 1e-6), hh / Math.abs(Math.sin(ang) || 1e-6));
    const ax = cx + Math.cos(ang) * t;
    const ay = cy + Math.sin(ang) * t;
    const col = tgt.color || C.teal;
    ctx.save();
    ctx.translate(ax, ay);
    // drop shadow down-right, then a cargo tag pointing at the target
    ctx.save();
    ctx.translate(3, 4);
    this.tagPath(ctx, 40);
    ctx.fillStyle = rgba(C.ink, 0.5);
    ctx.fill();
    ctx.restore();
    this.tagPath(ctx, 40);
    ctx.fillStyle = mix(C.ink, C.slate, 0.55);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.rotate(ang);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-3, -9);
    ctx.lineTo(-3, -4);
    ctx.lineTo(-9, -4);
    ctx.lineTo(-9, 4);
    ctx.lineTo(-3, 4);
    ctx.lineTo(-3, 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const d = Math.hypot(tgt.x - game.player.pos().x, tgt.y - game.player.pos().y);
    const label = d >= 1000 ? `${(d / 1000).toFixed(1)} KM` : `${Math.round(d / 10) * 10} M`;
    ctx.font = '800 15px "QR Display", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lx = ax - Math.cos(ang) * 44;
    const ly = ay - Math.sin(ang) * 36;
    const tw = ctx.measureText(label).width + 14;
    ctx.fillStyle = rgba(C.ink, 0.82);
    roundRect(ctx, lx - tw / 2, ly - 10, tw, 20, 4);
    ctx.fill();
    ctx.fillStyle = C.mist;
    ctx.fillText(label, lx, ly + 1);
  }

  // ------------------------------------------------------------ minimap
  drawMinimap(mctx, size, game) {
    const mm = this.minimap;
    const s = mm.scale;
    const p = game.player.pos();
    const range = 900; // world px visible across the map
    const k = size / range;
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.clearRect(0, 0, mctx.canvas.width, mctx.canvas.height);
    const dpr = mctx.canvas.width / size;
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mctx.save();
    roundRect(mctx, 0, 0, size, size, 12);
    mctx.clip();
    mctx.fillStyle = W.grass;
    mctx.fillRect(0, 0, size, size);
    // rotate with the player's heading (heading points up), or keep north up
    const rotate = !game.save || game.save.data.settings.map !== 'north';
    const rot = rotate ? -Math.PI / 2 - game.player.heading() : 0;
    const cr = Math.cos(rot);
    const sr = Math.sin(rot);
    mctx.imageSmoothingEnabled = true;
    mctx.save();
    mctx.translate(size / 2, size / 2);
    mctx.rotate(rot);
    const ext = rotate ? range * 0.75 : range / 2; // cover the corners when rotated
    mctx.drawImage(mm.canvas, (p.x - ext) * s, (p.y - ext) * s, ext * 2 * s, ext * 2 * s, -ext * k, -ext * k, ext * 2 * k, ext * 2 * k);
    mctx.restore();
    const toMap = (x, y) => {
      const dx = (x - p.x) * k;
      const dy = (y - p.y) * k;
      return [dx * cr - dy * sr + size / 2, dx * sr + dy * cr + size / 2];
    };
    // job offers in free roam
    for (const o of game.offers || []) {
      const [x, y] = toMap(o.x, o.y);
      if (x < 6 || y < 6 || x > size - 6 || y > size - 6) continue;
      mctx.fillStyle = o.color;
      mctx.strokeStyle = C.ink;
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(x, y, 4.5, 0, TAU);
      mctx.fill();
      mctx.stroke();
    }
    // route
    if (game.route && game.route.length > 1) {
      mctx.strokeStyle = C.teal;
      mctx.lineWidth = 3;
      mctx.lineJoin = 'round';
      mctx.beginPath();
      const [x0, y0] = toMap(game.route[0].x, game.route[0].y);
      mctx.moveTo(x0, y0);
      for (let i = 1; i < game.route.length; i++) {
        const [x, y] = toMap(game.route[i].x, game.route[i].y);
        mctx.lineTo(x, y);
      }
      mctx.stroke();
    }
    // police
    for (const c of game.traffic.cars) {
      if (!c.isPolice || c.wrecked) continue;
      const [x, y] = toMap(c.x, c.y);
      if (x < -4 || y < -4 || x > size + 4 || y > size + 4) continue;
      const on = Math.floor(c.sirenPhase * 6) % 2 === 0;
      mctx.fillStyle = on ? C.coral : C.mist;
      mctx.beginPath();
      mctx.arc(x, y, 3.5, 0, TAU);
      mctx.fill();
    }
    // garage icon
    {
      const g = this.world.garage;
      let [x, y] = toMap(g.x, g.y);
      x = clamp(x, 8, size - 8);
      y = clamp(y, 8, size - 8);
      mctx.fillStyle = C.ink;
      roundRect(mctx, x - 7, y - 7, 14, 14, 3);
      mctx.fill();
      mctx.strokeStyle = C.amber;
      mctx.lineWidth = 1.5;
      mctx.stroke();
      mctx.strokeStyle = C.amber;
      mctx.beginPath();
      mctx.moveTo(x - 3, y + 3);
      mctx.lineTo(x + 2, y - 2);
      mctx.stroke();
    }
    // target
    if (game.target) {
      let [x, y] = toMap(game.target.x, game.target.y);
      const inside = x > 8 && y > 8 && x < size - 8 && y < size - 8;
      x = clamp(x, 8, size - 8);
      y = clamp(y, 8, size - 8);
      mctx.fillStyle = game.target.color || C.teal;
      mctx.strokeStyle = C.ink;
      mctx.lineWidth = 2;
      mctx.beginPath();
      mctx.arc(x, y, inside ? 6 : 5, 0, TAU);
      mctx.fill();
      mctx.stroke();
    }
    // player arrow
    const a = rotate ? -Math.PI / 2 : game.player.heading();
    mctx.save();
    mctx.translate(size / 2, size / 2);
    mctx.rotate(a);
    mctx.fillStyle = C.amber;
    mctx.strokeStyle = C.ink;
    mctx.lineWidth = 2;
    mctx.beginPath();
    mctx.moveTo(8, 0);
    mctx.lineTo(-6, -6);
    mctx.lineTo(-3, 0);
    mctx.lineTo(-6, 6);
    mctx.closePath();
    mctx.fill();
    mctx.stroke();
    mctx.restore();
    if (rotate) {
      // north marker riding the rim
      const nx = size / 2 + -sr * -1 * (size / 2 - 11) * 1;
      const ny = size / 2 + cr * -1 * (size / 2 - 11);
      mctx.fillStyle = C.ink;
      mctx.beginPath();
      mctx.arc(nx, ny, 8, 0, TAU);
      mctx.fill();
      mctx.fillStyle = C.mist;
      mctx.font = '800 11px "QR Display", sans-serif';
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillText('N', nx, ny + 0.5);
    }
    mctx.restore();
    mctx.strokeStyle = rgba(C.mist, 0.18);
    mctx.lineWidth = 1.5;
    roundRect(mctx, 0.75, 0.75, size - 1.5, size - 1.5, 12);
    mctx.stroke();
  }
}
