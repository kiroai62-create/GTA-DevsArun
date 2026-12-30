// City generation: roads, blocks, buildings, colliders, navigation data.
// The city ("Port Halden") is generated deterministically from a fixed seed so
// every player gets the same map and landmarks are learnable.

import { makeRng, clamp } from './util.js';
import { ROOFS } from './palette.js';

export const TILE = 40;
const O = 2; // hedge margin in tiles
const PERIOD = 8; // tiles between road lines
export const NODES = 9; // road lines per axis
export const ROAD_W = 80;
export const LANE_OFF = 20;
export const SIDEWALK = 20;

export const COLS = 70;
export const ROWS = 78;
export const WORLD_W = COLS * TILE;
export const WORLD_H = ROWS * TILE;
export const QUAY_Y = 68 * TILE; // top of quay strip
export const WATER_Y = 70 * TILE; // top of open water

/** Left/top coordinate of road line k. */
export const roadStart = (k) => (O + k * PERIOD) * TILE;
/** Center of road line k (and of intersection coordinate). */
export const roadCenter = (k) => roadStart(k) + ROAD_W / 2;

// Road segments removed to create larger "super blocks" (park, plaza, yard).
// v: vertical road column c between node rows r and r+1. h: horizontal road row r between columns c and c+1.
const REMOVED = [
  { t: 'v', c: 4, r: 1 }, // Halden Park
  { t: 'h', c: 4, r: 4 }, // Civic Plaza
  { t: 'v', c: 6, r: 7 }, // Freight Yard
];

const isRemoved = (t, c, r) => REMOVED.some((s) => s.t === t && s.c === c && s.r === r);

export const DISTRICTS = ['hillside', 'oldtown', 'downtown', 'docks', 'midtown'];

function districtOf(i, j) {
  if (j <= 1) return 'hillside';
  if (j >= 6 && i >= 4) return 'docks';
  if (i <= 2) return 'oldtown';
  if (i >= 3 && i <= 6 && j >= 2 && j <= 5) return 'downtown';
  return 'midtown';
}

export class World {
  constructor() {
    this.rng = makeRng(0x51a7e);
    this.buildings = []; // {x,y,w,h,height,roof,district,kind}
    this.boxes = []; // static AABB colliders {x,y,w,h, kind}
    this.circles = []; // static circle colliders {x,y,r, kind}
    this.trees = []; // visual trees {x,y,r,shade}
    this.ground = []; // baked ground features {kind,x,y,w,h,...}
    this.lamps = []; // {x,y}
    this.blocks = []; // {i,j,x,y,w,h,district,type}
    this.parkingSpots = []; // {x,y,angle}
    this.spots = []; // job spots {x,y,angle,district,seg}
    this.cranes = [];
    this.nodes = []; // road graph nodes
    this.segments = [];
    this.garage = null;
    this.landmarks = [];
    this.build();
  }

  // ---------------------------------------------------------------- generation
  build() {
    this.buildRoadGraph();
    this.buildBlocks();
    this.buildBoundaries();
    this.buildLamps();
    this.buildSpots();
    this.buildCollisionGrid();
    this.buildNavGrid();
  }

  buildRoadGraph() {
    for (let r = 0; r < NODES; r++) {
      for (let c = 0; c < NODES; c++) {
        this.nodes.push({ id: r * NODES + c, c, r, x: roadCenter(c), y: roadCenter(r), links: [] });
      }
    }
    const node = (c, r) => this.nodes[r * NODES + c];
    for (let r = 0; r < NODES; r++) {
      for (let c = 0; c < NODES; c++) {
        if (c < NODES - 1 && !isRemoved('h', c, r)) this.link(node(c, r), node(c + 1, r));
        if (r < NODES - 1 && !isRemoved('v', c, r)) this.link(node(c, r), node(c, r + 1));
      }
    }
    this.node = node;
  }

  link(a, b) {
    const seg = { id: this.segments.length, a: a.id, b: b.id };
    this.segments.push(seg);
    a.links.push(b.id);
    b.links.push(a.id);
  }

  /** True if the road strip at this world rectangle exists (used for drawing). */
  hasSegment(t, c, r) {
    return !isRemoved(t, c, r);
  }

  buildBlocks() {
    const merged = new Set();
    const blockRect = (i, j) => ({ x: roadStart(i) + ROAD_W, y: roadStart(j) + ROAD_W, w: PERIOD * TILE - ROAD_W, h: PERIOD * TILE - ROAD_W });
    const defs = [];
    for (const s of REMOVED) {
      if (s.t === 'v') {
        // merges block (c-1, r) and (c, r)
        const a = blockRect(s.c - 1, s.r);
        const b = blockRect(s.c, s.r);
        merged.add(`${s.c - 1},${s.r}`).add(`${s.c},${s.r}`);
        defs.push({ i: s.c - 1, j: s.r, x: a.x, y: a.y, w: b.x + b.w - a.x, h: a.h, merged: true });
      } else {
        const a = blockRect(s.c, s.r - 1);
        const b = blockRect(s.c, s.r);
        merged.add(`${s.c},${s.r - 1}`).add(`${s.c},${s.r}`);
        defs.push({ i: s.c, j: s.r - 1, x: a.x, y: a.y, w: a.w, h: b.y + b.h - a.y, merged: true });
      }
    }
    for (let j = 0; j < NODES - 1; j++) {
      for (let i = 0; i < NODES - 1; i++) {
        if (merged.has(`${i},${j}`)) continue;
        defs.push({ i, j, ...blockRect(i, j), merged: false });
      }
    }
    for (const d of defs) {
      const district = districtOf(d.i, d.j);
      const blk = { ...d, district, type: 'buildings' };
      this.blocks.push(blk);
    }
    // Assign special block types.
    const find = (i, j) => this.blocks.find((b) => b.i === i && b.j === j);
    find(3, 1).type = 'park';
    find(4, 3).type = 'plaza';
    find(5, 7).type = 'yard';
    find(2, 6).type = 'garage';
    for (const b of this.blocks) {
      if (b.type !== 'buildings') continue;
      const r = makeRng(b.i * 131 + b.j * 977 + 7);
      if (b.district === 'hillside') b.type = r() < 0.18 ? 'park' : 'houses';
      else if (b.district === 'docks') b.type = r() < 0.3 ? 'lot' : 'docks';
      else if (b.district === 'downtown') b.type = r() < 0.2 ? 'lot' : 'towers';
      else if (b.district === 'oldtown') b.type = r() < 0.16 ? 'lot' : 'rows';
      else b.type = r() < 0.25 ? 'lot' : r() < 0.5 ? 'towers' : 'rows';
    }
    for (const b of this.blocks) this.fillBlock(b);
  }

  addBuilding(x, y, w, h, height, district, kind = 'building', roof) {
    const r = this.rng;
    const palette = ROOFS[district] || ROOFS.mixed;
    const bld = {
      x, y, w, h, height,
      roof: roof || r.pick(palette),
      district,
      kind,
      detail: Math.floor(r() * 1000),
    };
    this.buildings.push(bld);
    this.boxes.push({ x, y, w, h, kind });
    return bld;
  }

  addTree(x, y, rad, solid = true) {
    this.trees.push({ x, y, r: rad, shade: this.rng() });
    if (solid) this.circles.push({ x, y, r: Math.max(6, rad * 0.42), kind: 'tree' });
  }

  fillBlock(b) {
    const r = makeRng(b.i * 7919 + b.j * 104729 + 3);
    const ix = b.x + SIDEWALK;
    const iy = b.y + SIDEWALK;
    const iw = b.w - SIDEWALK * 2;
    const ih = b.h - SIDEWALK * 2;
    this.ground.push({ kind: 'sidewalk', x: b.x, y: b.y, w: b.w, h: b.h });
    switch (b.type) {
      case 'park': {
        this.ground.push({ kind: 'grass', x: ix, y: iy, w: iw, h: ih });
        const cx = ix + iw / 2;
        const cy = iy + ih / 2;
        this.ground.push({ kind: 'path', x: ix, y: cy - 10, w: iw, h: 20 });
        this.ground.push({ kind: 'path', x: cx - 10, y: iy, w: 20, h: ih });
        if (b.merged) {
          // a pond in the larger park
          const pw = 150;
          const ph = 90;
          const px = ix + iw * 0.25 - pw / 2;
          const py = iy + ih * 0.3 - ph / 2;
          this.ground.push({ kind: 'pond', x: px, y: py, w: pw, h: ph });
          this.boxes.push({ x: px + 8, y: py + 8, w: pw - 16, h: ph - 16, kind: 'pond' });
          this.landmarks.push({ name: 'park', x: cx, y: cy });
        }
        this.ground.push({ kind: 'fountain', x: cx, y: cy, r: 26 });
        this.circles.push({ x: cx, y: cy, r: 24, kind: 'fountain' });
        const n = Math.round((iw * ih) / 5200);
        for (let k = 0; k < n; k++) {
          const tx = r.range(ix + 16, ix + iw - 16);
          const ty = r.range(iy + 16, iy + ih - 16);
          if (Math.abs(tx - cx) < 34 || Math.abs(ty - cy) < 34) continue;
          if (this.boxes.some((bx) => bx.kind === 'pond' && tx > bx.x - 30 && tx < bx.x + bx.w + 30 && ty > bx.y - 30 && ty < bx.y + bx.h + 30)) continue;
          if (this.trees.some((t) => (t.x - tx) ** 2 + (t.y - ty) ** 2 < 900)) continue;
          this.addTree(tx, ty, r.range(15, 22));
        }
        break;
      }
      case 'plaza': {
        this.ground.push({ kind: 'plaza', x: ix, y: iy, w: iw, h: ih });
        const cx = ix + iw / 2;
        const cy = iy + ih / 2;
        this.ground.push({ kind: 'fountain', x: cx, y: cy, r: 40 });
        this.circles.push({ x: cx, y: cy, r: 38, kind: 'fountain' });
        // civic hall on top and a tower at the bottom
        this.addBuilding(ix + 30, iy + 10, iw - 60, 80, 120, 'downtown', 'hall');
        this.addBuilding(ix + 40, iy + ih - 100, iw - 80, 90, 260, 'downtown', 'tower');
        for (const [dx, dy] of [[-80, 0], [80, 0]]) this.addTree(cx + dx, cy + dy, 16);
        this.landmarks.push({ name: 'plaza', x: cx, y: cy });
        break;
      }
      case 'yard': {
        this.ground.push({ kind: 'concrete', x: ix, y: iy, w: iw, h: ih });
        this.fillContainers(ix + 10, iy + 10, iw - 20, ih - 20, r, true);
        this.landmarks.push({ name: 'yard', x: ix + iw / 2, y: iy + ih / 2 });
        break;
      }
      case 'garage': {
        this.ground.push({ kind: 'lot', x: ix, y: iy, w: iw, h: ih });
        // workshop on the north half, forecourt opening onto the south road
        const g = this.addBuilding(ix + 20, iy + 10, iw - 40, 92, 60, 'oldtown', 'garage');
        g.roof = ROOFS.oldtown[1];
        this.addBuilding(ix, iy + 120, 46, ih - 120, 70, 'oldtown');
        this.addBuilding(ix + iw - 46, iy + 120, 46, ih - 120, 70, 'oldtown');
        this.ground.push({ kind: 'garagePad', x: ix + 56, y: iy + 108, w: iw - 112, h: ih - 108 });
        this.garage = {
          x: ix + iw / 2,
          y: iy + ih - 50,
          carX: ix + iw / 2,
          carY: iy + 150,
          carAngle: Math.PI / 2,
          doorX: ix + iw / 2,
          doorY: iy + 104,
        };
        this.landmarks.push({ name: 'garage', x: this.garage.x, y: this.garage.y });
        break;
      }
      case 'houses': {
        this.ground.push({ kind: 'grass', x: ix, y: iy, w: iw, h: ih });
        const cols = 2;
        const rows = 2;
        const lw = iw / cols;
        const lh = ih / rows;
        for (let a = 0; a < cols; a++) {
          for (let c = 0; c < rows; c++) {
            const lx = ix + a * lw;
            const ly = iy + c * lh;
            const hw = r.range(48, 62);
            const hh = r.range(46, 60);
            const hx = lx + (lw - hw) / 2 + r.range(-6, 6);
            const hy = ly + (lh - hh) / 2 + r.range(-6, 6);
            this.addBuilding(hx, hy, hw, hh, r.range(26, 40), 'hillside', 'house');
            if (r() < 0.35) this.ground.push({ kind: 'pool', x: lx + 8, y: ly + 8, w: 26, h: 18 });
            else this.addTree(lx + r.range(10, 22), ly + r.range(10, 22), r.range(12, 16));
            if (r() < 0.6) this.addTree(lx + lw - r.range(10, 20), ly + lh - r.range(10, 20), r.range(11, 15));
          }
        }
        break;
      }
      case 'lot': {
        this.ground.push({ kind: 'lot', x: ix, y: iy, w: iw, h: ih });
        // two rows of stalls, facing a central aisle
        const stallW = 30;
        const n = Math.floor((iw - 20) / stallW);
        const sx = ix + (iw - n * stallW) / 2;
        for (let k = 0; k < n; k++) {
          const x = sx + k * stallW + stallW / 2;
          this.ground.push({ kind: 'stall', x: sx + k * stallW, y: iy + 6, w: stallW, h: 52 });
          this.ground.push({ kind: 'stall', x: sx + k * stallW, y: iy + ih - 58, w: stallW, h: 52 });
          this.parkingSpots.push({ x, y: iy + 32, angle: Math.PI / 2 });
          this.parkingSpots.push({ x, y: iy + ih - 32, angle: -Math.PI / 2 });
        }
        // a booth so the lot reads as a place
        this.addBuilding(ix + iw / 2 - 16, iy + ih / 2 - 12, 32, 24, 26, b.district, 'booth');
        break;
      }
      case 'docks': {
        this.ground.push({ kind: 'concrete', x: ix, y: iy, w: iw, h: ih });
        if (r() < 0.5) {
          this.addBuilding(ix + 10, iy + 10, iw - 20, ih * 0.48, r.range(58, 72), 'docks', 'warehouse');
          this.fillContainers(ix + 10, iy + ih * 0.55 + 6, iw - 20, ih * 0.45 - 16, r, false);
        } else {
          this.fillContainers(ix + 10, iy + 10, iw - 20, ih - 20, r, false);
        }
        break;
      }
      case 'towers': {
        this.ground.push({ kind: 'plaza', x: ix, y: iy, w: iw, h: ih });
        const variant = r();
        if (variant < 0.4) {
          const m = 18;
          this.addBuilding(ix + m, iy + m, iw - m * 2, ih - m * 2, r.range(200, 320), b.district, 'tower');
        } else if (variant < 0.75) {
          const split = r.range(0.42, 0.58);
          this.addBuilding(ix + 8, iy + 8, iw * split - 20, ih - 16, r.range(150, 280), b.district, 'tower');
          this.addBuilding(ix + iw * split + 12, iy + 8, iw * (1 - split) - 20, ih - 16, r.range(120, 240), b.district, 'tower');
        } else {
          const hw = (iw - 36) / 2;
          const hh = (ih - 36) / 2;
          for (let a = 0; a < 2; a++) {
            for (let c = 0; c < 2; c++) {
              if (r() < 0.2) {
                this.addTree(ix + 12 + a * (hw + 12) + hw / 2, iy + 12 + c * (hh + 12) + hh / 2, 18);
                continue;
              }
              this.addBuilding(ix + 12 + a * (hw + 12), iy + 12 + c * (hh + 12), hw, hh, r.range(110, 230), b.district, 'tower');
            }
          }
        }
        break;
      }
      case 'rows':
      default: {
        this.ground.push({ kind: 'lot', x: ix, y: iy, w: iw, h: ih });
        // perimeter buildings with an alley through the middle in one axis
        const alley = 30;
        const vertical = r() < 0.5;
        const heightBase = b.district === 'oldtown' ? [44, 96] : [70, 150];
        const halves = vertical
          ? [
              { x: ix, y: iy, w: (iw - alley) / 2, h: ih },
              { x: ix + (iw + alley) / 2, y: iy, w: (iw - alley) / 2, h: ih },
            ]
          : [
              { x: ix, y: iy, w: iw, h: (ih - alley) / 2 },
              { x: ix, y: iy + (ih + alley) / 2, w: iw, h: (ih - alley) / 2 },
            ];
        for (const hf of halves) {
          const parts = r.int(1, 3);
          const along = vertical ? hf.h : hf.w;
          const gap = 4;
          let cursor = 0;
          for (let p = 0; p < parts; p++) {
            const len = p === parts - 1 ? along - cursor : Math.round(along / parts + r.range(-14, 14));
            const bx = vertical ? hf.x : hf.x + cursor;
            const by = vertical ? hf.y + cursor : hf.y;
            const bw = vertical ? hf.w : len - (p === parts - 1 ? 0 : gap);
            const bh = vertical ? len - (p === parts - 1 ? 0 : gap) : hf.h;
            this.addBuilding(bx, by, bw, bh, r.range(heightBase[0], heightBase[1]), b.district, 'row');
            cursor += len;
          }
        }
        break;
      }
    }
  }

  fillContainers(x, y, w, h, r, withCrane) {
    const cw = 64;
    const ch = 24;
    const cols = Math.floor(w / (cw + 22));
    const rows = Math.floor(h / (ch + 8));
    const offX = x + (w - cols * (cw + 22) + 22) / 2;
    for (let a = 0; a < cols; a++) {
      for (let c = 0; c < rows; c++) {
        // leave lanes so the yard can be driven through
        if (c % 3 === 2) continue;
        if (r() < 0.22) continue;
        const stack = r() < 0.4 ? 2 : 1;
        const bx = offX + a * (cw + 22);
        const by = y + c * (ch + 8);
        const b = this.addBuilding(bx, by, cw, ch, 22 * stack, 'docks', 'container', null);
        b.container = r.int(0, 3);
      }
    }
    if (withCrane) {
      this.cranes.push({ x: x + w / 2, y: y + h / 2, w: w * 0.9, span: h + 40, phase: r() * 6 });
    }
  }

  buildBoundaries() {
    // hedges on north / west / east
    this.boxes.push({ x: -200, y: -200, w: WORLD_W + 400, h: 200 + O * TILE, kind: 'edge' });
    this.boxes.push({ x: -200, y: -200, w: 200 + O * TILE, h: WORLD_H + 400, kind: 'edge' });
    this.boxes.push({ x: WORLD_W - O * TILE, y: -200, w: 200 + O * TILE, h: WORLD_H + 400, kind: 'edge' });
    // decorative tree line along the land edges (collision comes from the edge boxes)
    const er = makeRng(99);
    const edge = O * TILE;
    for (let x = 10; x < WORLD_W; x += 34) {
      this.trees.push({ x: x + er.range(-6, 6), y: edge - 22 + er.range(-6, 6), r: er.range(18, 24), shade: er() });
      this.trees.push({ x: x + er.range(-6, 6), y: edge - 60 + er.range(-6, 6), r: er.range(18, 24), shade: er() });
    }
    for (let y = edge - 40; y < WATER_Y + 20; y += 34) {
      for (const xx of [edge - 22, edge - 60, WORLD_W - edge + 22, WORLD_W - edge + 60]) {
        this.trees.push({ x: xx + er.range(-6, 6), y: y + er.range(-6, 6), r: er.range(18, 24), shade: er() });
      }
    }
    // water to the south, with two piers cut out
    this.piers = [
      { x: roadCenter(2) - 50, y: WATER_Y, w: 100, h: 150 },
      { x: roadCenter(6) - 70, y: WATER_Y, w: 140, h: 210 },
    ];
    const pierEdges = [O * TILE, ...this.piers.flatMap((p) => [p.x, p.x + p.w]), WORLD_W - O * TILE];
    for (let k = 0; k < pierEdges.length; k += 2) {
      this.boxes.push({ x: pierEdges[k], y: WATER_Y, w: pierEdges[k + 1] - pierEdges[k], h: WORLD_H - WATER_Y + 200, kind: 'water' });
    }
    for (const p of this.piers) {
      this.boxes.push({ x: p.x, y: p.y + p.h, w: p.w, h: WORLD_H - p.y - p.h + 200, kind: 'water' });
      // bollards along the pier
      for (let yy = p.y + 30; yy < p.y + p.h - 10; yy += 50) {
        this.ground.push({ kind: 'bollard', x: p.x + 6, y: yy });
        this.ground.push({ kind: 'bollard', x: p.x + p.w - 6, y: yy });
      }
    }
    // bollards along the quay edge
    for (let xx = O * TILE + 30; xx < WORLD_W - O * TILE; xx += 70) {
      if (this.piers.some((p) => xx > p.x - 10 && xx < p.x + p.w + 10)) continue;
      this.ground.push({ kind: 'bollard', x: xx, y: WATER_Y - 6 });
    }
    this.landmarks.push({ name: 'pier', x: this.piers[1].x + this.piers[1].w / 2, y: this.piers[1].y + 120 });
  }

  buildLamps() {
    for (const seg of this.segments) {
      const a = this.nodes[seg.a];
      const b = this.nodes[seg.b];
      const horiz = a.r === b.r;
      const len = horiz ? b.x - a.x : b.y - a.y;
      for (let t = 100; t < len - 60; t += 160) {
        if (horiz) {
          this.lamps.push({ x: a.x + t, y: a.y - ROAD_W / 2 - 8 });
          this.lamps.push({ x: a.x + t + 80, y: a.y + ROAD_W / 2 + 8 });
        } else {
          this.lamps.push({ x: a.x - ROAD_W / 2 - 8, y: a.y + t + 80 });
          this.lamps.push({ x: a.x + ROAD_W / 2 + 8, y: a.y + t });
        }
      }
    }
    // quay lamps
    for (let x = O * TILE + 60; x < WORLD_W - O * TILE; x += 180) this.lamps.push({ x, y: WATER_Y - 20 });
  }

  buildSpots() {
    for (const seg of this.segments) {
      const a = this.nodes[seg.a];
      const b = this.nodes[seg.b];
      const dx = Math.sign(b.x - a.x);
      const dy = Math.sign(b.y - a.y);
      const len = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
      for (const t of [0.35, 0.65]) {
        for (const side of [1, -1]) {
          // curbside: lane offset to the right of travel direction (dx,dy)*side
          const ddx = dx * side;
          const ddy = dy * side;
          const rx = -ddy;
          const ry = ddx;
          const base = side === 1 ? t : 1 - t;
          const x = a.x + (b.x - a.x) * base + rx * 30;
          const y = a.y + (b.y - a.y) * base + ry * 30;
          const district = this.districtAt(x + rx * 60, y + ry * 60);
          this.spots.push({ x, y, angle: Math.atan2(ddy, ddx), district, seg: seg.id });
        }
      }
      void len;
    }
  }

  districtAt(x, y) {
    if (y > QUAY_Y - 40) return 'docks';
    for (const b of this.blocks) {
      if (x >= b.x - 40 && x <= b.x + b.w + 40 && y >= b.y - 40 && y <= b.y + b.h + 40) return b.district;
    }
    return 'midtown';
  }

  // ---------------------------------------------------------------- collision
  buildCollisionGrid() {
    this.cell = 160;
    this.gcols = Math.ceil((WORLD_W + 400) / this.cell);
    this.grows = Math.ceil((WORLD_H + 400) / this.cell);
    this.grid = Array.from({ length: this.gcols * this.grows }, () => ({ boxes: [], circles: [] }));
    const add = (minx, miny, maxx, maxy, fn) => {
      const c0 = clamp(Math.floor((minx + 200) / this.cell), 0, this.gcols - 1);
      const c1 = clamp(Math.floor((maxx + 200) / this.cell), 0, this.gcols - 1);
      const r0 = clamp(Math.floor((miny + 200) / this.cell), 0, this.grows - 1);
      const r1 = clamp(Math.floor((maxy + 200) / this.cell), 0, this.grows - 1);
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) fn(this.grid[r * this.gcols + c]);
    };
    for (const b of this.boxes) add(b.x, b.y, b.x + b.w, b.y + b.h, (g) => g.boxes.push(b));
    for (const c of this.circles) add(c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r, (g) => g.circles.push(c));
    this._stamp = 0;
    for (const b of this.boxes) b._s = 0;
    for (const c of this.circles) c._s = 0;
  }

  /** Calls fn for each static collider overlapping the given circle bounds (deduplicated). */
  query(x, y, r, fnBox, fnCircle) {
    const stamp = ++this._stamp;
    const c0 = clamp(Math.floor((x - r + 200) / this.cell), 0, this.gcols - 1);
    const c1 = clamp(Math.floor((x + r + 200) / this.cell), 0, this.gcols - 1);
    const r0 = clamp(Math.floor((y - r + 200) / this.cell), 0, this.grows - 1);
    const r1 = clamp(Math.floor((y + r + 200) / this.cell), 0, this.grows - 1);
    for (let rr = r0; rr <= r1; rr++) {
      for (let cc = c0; cc <= c1; cc++) {
        const g = this.grid[rr * this.gcols + cc];
        for (const b of g.boxes) {
          if (b._s === stamp) continue;
          b._s = stamp;
          fnBox(b);
        }
        if (fnCircle) {
          for (const c of g.circles) {
            if (c._s === stamp) continue;
            c._s = stamp;
            fnCircle(c);
          }
        }
      }
    }
  }

  /**
   * Resolve a circle against static geometry. Returns the deepest contact
   * normal {nx, ny, depth} or null. Mutates out.x/out.y to the resolved position.
   */
  resolveCircle(out, r) {
    let hit = null;
    for (let iter = 0; iter < 3; iter++) {
      let moved = false;
      this.query(
        out.x,
        out.y,
        r,
        (b) => {
          const cx = clamp(out.x, b.x, b.x + b.w);
          const cy = clamp(out.y, b.y, b.y + b.h);
          let dx = out.x - cx;
          let dy = out.y - cy;
          let d2 = dx * dx + dy * dy;
          if (d2 >= r * r) return;
          let nx;
          let ny;
          let depth;
          if (d2 > 1e-6) {
            const d = Math.sqrt(d2);
            nx = dx / d;
            ny = dy / d;
            depth = r - d;
          } else {
            // center is inside the box: push out along the shallowest axis
            const left = out.x - b.x;
            const right = b.x + b.w - out.x;
            const top = out.y - b.y;
            const bottom = b.y + b.h - out.y;
            const m = Math.min(left, right, top, bottom);
            if (m === left) { nx = -1; ny = 0; depth = left + r; }
            else if (m === right) { nx = 1; ny = 0; depth = right + r; }
            else if (m === top) { nx = 0; ny = -1; depth = top + r; }
            else { nx = 0; ny = 1; depth = bottom + r; }
          }
          out.x += nx * depth;
          out.y += ny * depth;
          moved = true;
          if (!hit || depth > hit.depth) hit = { nx, ny, depth, kind: b.kind };
        },
        (c) => {
          const dx = out.x - c.x;
          const dy = out.y - c.y;
          const rr = r + c.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= rr * rr || d2 < 1e-6) return;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const depth = rr - d;
          out.x += nx * depth;
          out.y += ny * depth;
          moved = true;
          if (!hit || depth > hit.depth) hit = { nx, ny, depth, kind: c.kind };
        },
      );
      if (!moved) break;
    }
    return hit;
  }

  /** True if a point is free of static geometry (with margin). */
  isFree(x, y, margin = 0) {
    let free = true;
    this.query(
      x,
      y,
      margin + 1,
      (b) => {
        if (x > b.x - margin && x < b.x + b.w + margin && y > b.y - margin && y < b.y + b.h + margin) free = false;
      },
      (c) => {
        if ((x - c.x) ** 2 + (y - c.y) ** 2 < (c.r + margin) ** 2) free = false;
      },
    );
    return free;
  }

  /** Line of sight test against buildings only (sampled). */
  lineOfSight(ax, ay, bx, by) {
    const d = Math.hypot(bx - ax, by - ay);
    const steps = Math.ceil(d / 24);
    for (let k = 1; k < steps; k++) {
      const t = k / steps;
      const x = ax + (bx - ax) * t;
      const y = ay + (by - ay) * t;
      let blocked = false;
      this.query(x, y, 1, (b) => {
        if (b.kind === 'water' || b.kind === 'pond' || b.kind === 'container') return;
        if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) blocked = true;
      });
      if (blocked) return false;
    }
    return true;
  }

  // ---------------------------------------------------------------- navigation
  buildNavGrid() {
    this.ncols = COLS;
    this.nrows = ROWS;
    const n = COLS * ROWS;
    this.walk = new Uint8Array(n); // 1 = drivable cell
    this.roadCell = new Uint8Array(n);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * TILE + TILE / 2;
        const y = r * TILE + TILE / 2;
        this.walk[r * COLS + c] = this.isFree(x, y, 10) ? 1 : 0;
      }
    }
    for (const seg of this.segments) {
      const a = this.nodes[seg.a];
      const b = this.nodes[seg.b];
      const x0 = Math.min(a.x, b.x) - ROAD_W / 2;
      const x1 = Math.max(a.x, b.x) + ROAD_W / 2;
      const y0 = Math.min(a.y, b.y) - ROAD_W / 2;
      const y1 = Math.max(a.y, b.y) + ROAD_W / 2;
      for (let y = y0 + TILE / 2; y < y1; y += TILE) {
        for (let x = x0 + TILE / 2; x < x1; x += TILE) {
          const c = Math.floor(x / TILE);
          const r = Math.floor(y / TILE);
          this.roadCell[r * COLS + c] = 1;
        }
      }
    }
    this._queue = new Int32Array(n);
  }

  cellOf(x, y) {
    const c = clamp(Math.floor(x / TILE), 0, COLS - 1);
    const r = clamp(Math.floor(y / TILE), 0, ROWS - 1);
    return r * COLS + c;
  }

  /** Nearest drivable cell to a point (spiral search). */
  nearestWalkCell(x, y) {
    const c0 = clamp(Math.floor(x / TILE), 0, COLS - 1);
    const r0 = clamp(Math.floor(y / TILE), 0, ROWS - 1);
    for (let rad = 0; rad < 6; rad++) {
      for (let dr = -rad; dr <= rad; dr++) {
        for (let dc = -rad; dc <= rad; dc++) {
          if (Math.max(Math.abs(dr), Math.abs(dc)) !== rad) continue;
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= ROWS || c >= COLS) continue;
          if (this.walk[r * COLS + c]) return r * COLS + c;
        }
      }
    }
    return r0 * COLS + c0;
  }

  /**
   * Breadth-first distance field to a target point over drivable cells.
   * Road cells cost 1, off-road cells cost 2 (approximated with a two-queue BFS).
   */
  flowField(x, y, out) {
    const n = COLS * ROWS;
    const dist = out || new Float32Array(n);
    dist.fill(1e9);
    const start = this.nearestWalkCell(x, y);
    // Dijkstra-lite using a bucket queue (costs are small integers)
    const buckets = [[start]];
    dist[start] = 0;
    let bi = 0;
    const dirs = [1, -1, COLS, -COLS];
    while (bi < buckets.length) {
      const bucket = buckets[bi];
      if (!bucket || bucket.length === 0) {
        bi++;
        continue;
      }
      const cur = bucket.pop();
      if (dist[cur] < bi) continue;
      const cc = cur % COLS;
      for (const d of dirs) {
        const nxt = cur + d;
        if (nxt < 0 || nxt >= n) continue;
        if ((d === 1 && cc === COLS - 1) || (d === -1 && cc === 0)) continue;
        if (!this.walk[nxt]) continue;
        const cost = this.roadCell[nxt] ? 2 : 5;
        const nd = bi + cost;
        if (nd < dist[nxt]) {
          dist[nxt] = nd;
          (buckets[nd] || (buckets[nd] = [])).push(nxt);
        }
      }
    }
    return dist;
  }

  /** Follow a flow field from a point; returns a list of world points (cell centers). */
  tracePath(field, x, y, maxSteps = 400) {
    const pts = [];
    let cur = this.nearestWalkCell(x, y);
    const dirs = [1, -1, COLS, -COLS, COLS + 1, COLS - 1, -COLS + 1, -COLS - 1];
    for (let s = 0; s < maxSteps; s++) {
      pts.push({ x: (cur % COLS) * TILE + TILE / 2, y: Math.floor(cur / COLS) * TILE + TILE / 2 });
      if (field[cur] === 0) break;
      let best = cur;
      let bestD = field[cur];
      const cc = cur % COLS;
      for (const d of dirs) {
        const nxt = cur + d;
        if (nxt < 0 || nxt >= field.length) continue;
        const nc = nxt % COLS;
        if (Math.abs(nc - cc) > 1) continue;
        // diagonal moves only if both orthogonal neighbours are open
        if (Math.abs(d) !== 1 && Math.abs(d) !== COLS) {
          const h = cur + (nc - cc);
          const v = cur + (d - (nc - cc));
          if (!this.walk[h] || !this.walk[v]) continue;
        }
        if (field[nxt] < bestD) {
          bestD = field[nxt];
          best = nxt;
        }
      }
      if (best === cur) break;
      cur = best;
    }
    return pts;
  }

  /** Nearest road graph node to a point. */
  nearestNode(x, y) {
    let best = null;
    let bd = Infinity;
    for (const nd of this.nodes) {
      if (nd.links.length === 0) continue;
      const d = (nd.x - x) ** 2 + (nd.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = nd;
      }
    }
    return best;
  }

  /** Is the point on a road strip? */
  onRoad(x, y) {
    return this.roadCell[this.cellOf(x, y)] === 1;
  }
}
