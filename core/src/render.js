// Canvas renderer: top-down city with pseudo-3D extruded buildings.

import { C, W } from './palette.js';
import { mix, rgba, lerp, clamp, TAU, hexToRgb } from './util.js';
import { carSprite, lightSprite, headlightSprite, roundRect } from './sprites.js';
import {
  WORLD_W, WORLD_H, QUAY_Y, WATER_Y, ROAD_W, NODES, roadCenter, TILE,
} from './world.js';

const CAM_H = 1500; // virtual camera height for building perspective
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
    for (const b of world.buildings) {
      b.wallLit = shade(b.roof, C.ink, 0.32);
      b.wallDark = shade(b.roof, C.ink, 0.58);
      b.rim = shade(b.roof, C.mist, 0.18);
    }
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

  // ------------------------------------------------------------ ground
  drawGround(ctx, v, game) {
    const t = this.time;
    // land base = asphalt (every non-block land tile is road)
    ctx.fillStyle = W.asphalt;
    ctx.fillRect(EDGE, EDGE, WORLD_W - EDGE * 2, QUAY_Y - EDGE);
    // quay + piers
    ctx.fillStyle = W.quay;
    ctx.fillRect(EDGE, QUAY_Y, WORLD_W - EDGE * 2, WATER_Y - QUAY_Y);
    // water
    if (v.y1 > WATER_Y) {
      ctx.fillStyle = W.water;
      ctx.fillRect(EDGE, WATER_Y, WORLD_W - EDGE * 2, WORLD_H - WATER_Y + 400);
      // drifting wave strokes
      ctx.strokeStyle = rgba(C.teal, 0.12);
      ctx.lineWidth = 2;
      ctx.beginPath();
      const y0 = Math.max(WATER_Y + 20, Math.floor(v.y0 / 40) * 40);
      for (let y = y0; y < v.y1; y += 40) {
        for (let x = Math.floor(v.x0 / 120) * 120; x < v.x1; x += 120) {
          const off = ((x * 7 + y * 13) % 97) + Math.sin(t * 0.6 + x * 0.01 + y * 0.03) * 14;
          ctx.moveTo(x + off, y);
          ctx.quadraticCurveTo(x + off + 14, y - 4, x + off + 28, y);
        }
      }
      ctx.stroke();
    }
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

    // road markings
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
    ctx.strokeStyle = W.marking;
    ctx.lineWidth = 2;
    ctx.setLineDash([18, 16]);
    ctx.beginPath();
    for (const seg of world.segments) {
      const a = world.nodes[seg.a];
      const b = world.nodes[seg.b];
      const x0 = Math.min(a.x, b.x);
      const x1 = Math.max(a.x, b.x);
      const y0 = Math.min(a.y, b.y);
      const y1 = Math.max(a.y, b.y);
      if (x0 > v.x1 + 50 || x1 < v.x0 - 50 || y0 > v.y1 + 50 || y1 < v.y0 - 50) continue;
      const m = ROAD_W / 2 + 30;
      if (a.y === b.y) {
        ctx.moveTo(x0 + m, a.y);
        ctx.lineTo(x1 - m, a.y);
      } else {
        ctx.moveTo(a.x, y0 + m);
        ctx.lineTo(a.x, y1 - m);
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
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
          if (dx !== 0) ctx.fillRect(cx - 7, cy + k * 11 - 3, 14, 6);
          else ctx.fillRect(cx + k * 11 - 3, cy - 7, 6, 14);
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
    ctx.strokeStyle = 'rgba(8,10,18,0.32)';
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
        // floating pin above the marker
        const bob = Math.sin(t * 3) * 4;
        const y = m.y - 46 + bob;
        ctx.fillStyle = rgba(C.ink, 0.35);
        ctx.beginPath();
        ctx.ellipse(m.x, m.y - 2, 10, 4, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(m.x, y, 15, Math.PI * 0.85, Math.PI * 2.15);
        ctx.lineTo(m.x, y + 26);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        this.drawPinIcon(ctx, m.icon, m.x, y);
      }
    }
  }

  drawPinIcon(ctx, icon, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = C.ink;
    ctx.fillStyle = C.ink;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    switch (icon) {
      case 'box':
        ctx.rect(-7, -6, 14, 12);
        ctx.moveTo(-7, -2);
        ctx.lineTo(7, -2);
        ctx.moveTo(0, -6);
        ctx.lineTo(0, -2);
        break;
      case 'person':
        ctx.arc(0, -4, 3.5, 0, TAU);
        ctx.moveTo(-6, 8);
        ctx.quadraticCurveTo(0, -4, 6, 8);
        break;
      case 'flag':
        ctx.moveTo(-5, 8);
        ctx.lineTo(-5, -8);
        ctx.lineTo(6, -4);
        ctx.lineTo(-5, 0);
        break;
      case 'bolt':
        ctx.moveTo(2, -8);
        ctx.lineTo(-4, 1);
        ctx.lineTo(1, 1);
        ctx.lineTo(-2, 8);
        ctx.lineTo(5, -2);
        ctx.lineTo(0, -2);
        ctx.closePath();
        break;
      case 'wrench':
        ctx.moveTo(-6, 6);
        ctx.lineTo(2, -2);
        ctx.arc(4, -4, 3.5, Math.PI * 0.75, Math.PI * 2.6);
        break;
      default:
        break;
    }
    ctx.stroke();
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

  drawBuildings(ctx, v, cam) {
    const list = [];
    for (const b of this.world.buildings) {
      const lean = Math.min(0.45, b.height / (CAM_H - b.height));
      const mx = Math.max(Math.abs(b.x - cam.x), Math.abs(b.x + b.w - cam.x)) * lean;
      const my = Math.max(Math.abs(b.y - cam.y), Math.abs(b.y + b.h - cam.y)) * lean;
      if (b.x - mx > v.x1 || b.x + b.w + mx < v.x0 || b.y - my > v.y1 || b.y + b.h + my < v.y0) continue;
      b._lean = lean;
      list.push(b);
    }
    list.sort((a, b) => a.height - b.height);
    for (const b of list) this.drawBuilding(ctx, b, cam);
  }

  drawBuilding(ctx, b, cam) {
    const k = b._lean;
    const proj = (x, y) => [x + (x - cam.x) * k, y + (y - cam.y) * k];
    const [r0x, r0y] = proj(b.x, b.y);
    const [r1x, r1y] = proj(b.x + b.w, b.y);
    const [r2x, r2y] = proj(b.x + b.w, b.y + b.h);
    const [r3x, r3y] = proj(b.x, b.y + b.h);
    const quad = (ax, ay, bx, by, cx, cy, dx, dy) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx, cy);
      ctx.lineTo(dx, dy);
      ctx.closePath();
      ctx.fill();
    };
    const windows = b.kind === 'tower' || b.kind === 'row' || b.kind === 'hall' || b.kind === 'house' || b.kind === 'warehouse';
    const walls = [];
    if (cam.y < b.y) walls.push(['n', b.x, b.y, b.x + b.w, b.y, r1x, r1y, r0x, r0y, b.wallLit]);
    if (cam.y > b.y + b.h) walls.push(['s', b.x + b.w, b.y + b.h, b.x, b.y + b.h, r3x, r3y, r2x, r2y, b.wallDark]);
    if (cam.x < b.x) walls.push(['w', b.x, b.y + b.h, b.x, b.y, r0x, r0y, r3x, r3y, b.wallLit]);
    if (cam.x > b.x + b.w) walls.push(['e', b.x + b.w, b.y, b.x + b.w, b.y + b.h, r2x, r2y, r1x, r1y, b.wallDark]);
    for (const w of walls) {
      ctx.fillStyle = w[9];
      quad(w[1], w[2], w[3], w[4], w[5], w[6], w[7], w[8]);
      if (windows && b.height > 30) this.drawWindows(ctx, b, w);
    }
    // roof
    ctx.fillStyle = b.roof;
    quad(r0x, r0y, r1x, r1y, r2x, r2y, r3x, r3y);
    ctx.strokeStyle = b.rim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r3x + 1, r3y - 1);
    ctx.lineTo(r0x + 1, r0y + 1);
    ctx.lineTo(r1x - 1, r1y + 1);
    ctx.stroke();
    ctx.strokeStyle = rgba(C.ink, 0.35);
    ctx.beginPath();
    ctx.moveTo(r1x - 1, r1y + 1);
    ctx.lineTo(r2x - 1, r2y - 1);
    ctx.lineTo(r3x + 1, r3y - 1);
    ctx.stroke();
    this.drawRoofDetail(ctx, b, r0x, r0y, r2x - r0x, r2y - r0y);
  }

  drawWindows(ctx, b, w) {
    // wall from base edge P0->P1 up to roof edge R0->R1 (w[5..8] are R1, R0 order)
    const p0x = w[1], p0y = w[2], p1x = w[3], p1y = w[4];
    const q1x = w[5], q1y = w[6], q0x = w[7], q0y = w[8];
    const len = Math.hypot(p1x - p0x, p1y - p0y);
    const floorH = b.kind === 'house' ? 18 : 24;
    const floors = Math.floor(b.height / floorH);
    const cols = Math.floor(len / (b.kind === 'house' ? 20 : 15));
    if (floors < 1 || cols < 1) return;
    const pt = (u, vv) => {
      const bx = p0x + (p1x - p0x) * u;
      const by = p0y + (p1y - p0y) * u;
      const tx = q0x + (q1x - q0x) * u;
      const ty = q0y + (q1y - q0y) * u;
      return [bx + (tx - bx) * vv, by + (ty - by) * vv];
    };
    let seed = b.detail * 9301 + w[0].charCodeAt(0) * 49297;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const lit = b.kind === 'warehouse' ? 0.12 : b.district === 'downtown' ? 0.42 : 0.3;
    const color = b.district === 'downtown' && b.detail % 3 === 0 ? W.windowCool : W.window;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let f = 0; f < floors; f++) {
      const v0 = (f * floorH + floorH * 0.3) / b.height;
      const v1 = (f * floorH + floorH * 0.75) / b.height;
      for (let c = 0; c < cols; c++) {
        if (rnd() > lit) continue;
        const u0 = (c + 0.25) / cols;
        const u1 = (c + 0.75) / cols;
        const a = pt(u0, v0);
        const bb = pt(u1, v0);
        const cc = pt(u1, v1);
        const d = pt(u0, v1);
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(bb[0], bb[1]);
        ctx.lineTo(cc[0], cc[1]);
        ctx.lineTo(d[0], d[1]);
        ctx.closePath();
      }
    }
    ctx.fill();
  }

  drawRoofDetail(ctx, b, x, y, w, h) {
    const d = b.detail;
    switch (b.kind) {
      case 'container': {
        ctx.fillStyle = W.container[b.container || 0];
        ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
        ctx.strokeStyle = rgba(C.ink, 0.3);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let xx = x + 5; xx < x + w - 2; xx += 5) {
          ctx.moveTo(xx, y + 2);
          ctx.lineTo(xx, y + h - 2);
        }
        ctx.stroke();
        break;
      }
      case 'tower': {
        const inset = Math.min(w, h) * 0.14;
        ctx.strokeStyle = rgba(C.ink, 0.25);
        ctx.lineWidth = 2;
        ctx.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);
        if (w > 90 && h > 90 && d % 2 === 0) {
          const cx = x + w / 2;
          const cy = y + h / 2;
          ctx.fillStyle = rgba(C.ink, 0.3);
          ctx.beginPath();
          ctx.arc(cx, cy, 22, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = rgba(C.amber, 0.7);
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.strokeStyle = rgba(C.mist, 0.7);
          ctx.beginPath();
          ctx.moveTo(cx - 7, cy - 9);
          ctx.lineTo(cx - 7, cy + 9);
          ctx.moveTo(cx + 7, cy - 9);
          ctx.lineTo(cx + 7, cy + 9);
          ctx.moveTo(cx - 7, cy);
          ctx.lineTo(cx + 7, cy);
          ctx.stroke();
          // aviation light
          const blink = Math.sin(this.time * 3 + d) > 0.6;
          ctx.fillStyle = blink ? C.coral : rgba(C.coral, 0.3);
          ctx.beginPath();
          ctx.arc(x + inset, y + inset, 3, 0, TAU);
          ctx.fill();
        } else {
          this.acUnits(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, d);
        }
        break;
      }
      case 'hall': {
        ctx.fillStyle = rgba(C.mist, 0.08);
        for (let xx = x + 10; xx < x + w - 10; xx += 24) ctx.fillRect(xx, y + 6, 12, h - 12);
        break;
      }
      case 'garage': {
        ctx.fillStyle = rgba(C.ink, 0.25);
        for (let yy = y + 8; yy < y + h - 6; yy += 10) ctx.fillRect(x + 6, yy, w - 12, 4);
        // roof sign
        ctx.fillStyle = C.ink;
        roundRect(ctx, x + w / 2 - 78, y + h / 2 - 17, 156, 34, 6);
        ctx.fill();
        ctx.strokeStyle = C.amber;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = C.amber;
        ctx.font = '18px "Russo One", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("JUNO'S GARAGE", x + w / 2, y + h / 2 + 1);
        break;
      }
      case 'warehouse': {
        ctx.strokeStyle = rgba(C.ink, 0.22);
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let xx = x + 16; xx < x + w; xx += 16) {
          ctx.moveTo(xx, y + 2);
          ctx.lineTo(xx, y + h - 2);
        }
        ctx.stroke();
        ctx.fillStyle = rgba(C.mist, 0.1);
        ctx.fillRect(x + w * 0.2, y + h * 0.3, w * 0.6, h * 0.12);
        break;
      }
      case 'house': {
        // pitched roof ridge
        ctx.strokeStyle = rgba(C.ink, 0.3);
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (w > h) {
          ctx.moveTo(x + 4, y + h / 2);
          ctx.lineTo(x + w - 4, y + h / 2);
        } else {
          ctx.moveTo(x + w / 2, y + 4);
          ctx.lineTo(x + w / 2, y + h - 4);
        }
        ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        if (w > h) ctx.fillRect(x, y + h / 2, w, h / 2);
        else ctx.fillRect(x + w / 2, y, w / 2, h);
        break;
      }
      case 'row': {
        this.acUnits(ctx, x + 6, y + 6, w - 12, h - 12, d);
        break;
      }
      case 'booth':
        ctx.fillStyle = rgba(C.amber, 0.5);
        ctx.fillRect(x + 4, y + 4, w - 8, 4);
        break;
      default:
        break;
    }
  }

  acUnits(ctx, x, y, w, h, d) {
    const n = 1 + (d % 3);
    for (let k = 0; k < n; k++) {
      const ux = x + ((d * (k + 3) * 37) % Math.max(1, Math.floor(w - 18)));
      const uy = y + ((d * (k + 5) * 53) % Math.max(1, Math.floor(h - 14)));
      ctx.fillStyle = rgba(C.ink, 0.28);
      ctx.fillRect(ux + 2, uy + 2, 16, 12);
      ctx.fillStyle = mix(C.slate, C.mist, 0.35);
      ctx.fillRect(ux, uy, 16, 12);
      ctx.strokeStyle = rgba(C.ink, 0.4);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ux + 8, uy + 6, 4, 0, TAU);
      ctx.stroke();
    }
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
      ctx.font = `${size}px "Russo One", sans-serif`;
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

  drawOffscreenArrow(ctx, game) {
    const tgt = game.target;
    if (!tgt || game.state !== 'playing') return;
    const cam = game.camera;
    const sx = (tgt.x - cam.x) * cam.zoom + this.w / 2;
    const sy = (tgt.y - cam.y) * cam.zoom + this.h / 2;
    // keep the arrow inside the play area, clear of the top HUD row
    const m = 56;
    const top = Math.min(this.h * 0.3, 120);
    const bottom = 64;
    if (sx > m && sx < this.w - m && sy > top && sy < this.h - bottom) return;
    const cx = this.w / 2;
    const cy = (top + this.h - bottom) / 2;
    const ang = Math.atan2(sy - cy, sx - cx);
    const hw = this.w / 2 - m;
    const hh = (this.h - bottom - top) / 2;
    const t = Math.min(hw / Math.abs(Math.cos(ang) || 1e-6), hh / Math.abs(Math.sin(ang) || 1e-6));
    const ax = cx + Math.cos(ang) * t;
    const ay = cy + Math.sin(ang) * t;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.fillStyle = rgba(C.ink, 0.75);
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = tgt.color || C.teal;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.rotate(ang);
    ctx.fillStyle = tgt.color || C.teal;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-5, -8);
    ctx.lineTo(-1, 0);
    ctx.lineTo(-5, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const d = Math.hypot(tgt.x - game.player.pos().x, tgt.y - game.player.pos().y);
    ctx.font = '600 12px Rubik, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = C.mist;
    const label = d >= 1000 ? `${(d / 1000).toFixed(1)} km` : `${Math.round(d / 10) * 10} m`;
    ctx.fillText(label, ax - Math.cos(ang) * 38, ay - Math.sin(ang) * 38);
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
    const sx = (p.x - range / 2) * s;
    const sy = (p.y - range / 2) * s;
    mctx.imageSmoothingEnabled = true;
    mctx.drawImage(mm.canvas, sx, sy, range * s, range * s, 0, 0, size, size);
    const toMap = (x, y) => [(x - p.x) * k + size / 2, (y - p.y) * k + size / 2];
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
    const a = game.player.heading();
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
    mctx.restore();
    mctx.strokeStyle = rgba(C.mist, 0.18);
    mctx.lineWidth = 1.5;
    roundRect(mctx, 0.75, 0.75, size - 1.5, size - 1.5, 12);
    mctx.stroke();
  }
}
