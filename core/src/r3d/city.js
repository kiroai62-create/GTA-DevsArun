// Static city for the WebGL renderer: baked ground tiles, merged buildings,
// rooftop plant, instanced trees and street lamps, the gantry crane, water and sky.

import {
  Group, Mesh, PlaneGeometry, MeshBasicMaterial, MeshLambertMaterial, InstancedMesh, Object3D,
  IcosahedronGeometry, BoxGeometry, CylinderGeometry, Points, PointsMaterial, BufferGeometry,
  Float32BufferAttribute, ShaderMaterial, UniformsLib, UniformsUtils, Color, SphereGeometry, BackSide,
  AdditiveBlending, CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter, DoubleSide,
} from 'three';
import { C, W } from '../palette.js';
import { mix, rgba, makeRng } from '../util.js';
import { WORLD_W, WORLD_H, WATER_Y, TILE } from '../world.js';
import { GeoBuilder, lin, scale3, mix3, makeCanvas, UP, N, S, Wn, E } from './geo.js';
import { windowAtlas, ATLAS_CELLS, glowTexture, helipadTexture, signTexture, skyColors } from './textures.js';

const TILES_X = 4;
const TILES_Y = 4;

/** Window layout per building kind: atlas, bay width and floor height (world units). */
const FACADE = {
  tower: { atlas: 'office', bay: 10, floor: 12 },
  hall: { atlas: 'res', bay: 14, floor: 18 },
  row: { atlas: 'res', bay: 12, floor: 14 },
  building: { atlas: 'res', bay: 12, floor: 14 },
  house: { atlas: 'res', bay: 16, floor: 15 },
  warehouse: { atlas: 'shed', bay: 24, floor: 30 },
  garage: { atlas: 'shed', bay: 20, floor: 30 },
  booth: { atlas: 'res', bay: 12, floor: 13 },
};

export function buildCity(painter, world, opts) {
  const root = new Group();
  const maxAniso = opts.maxAniso || 1;
  const disposables = [];
  const keep = (o) => (disposables.push(o), o);

  // ------------------------------------------------------------ ground tiles
  // The 2D painter already knows how to draw every road, kerb, lot, park and
  // worn marking; bake it, with static shadows and lamp pools, into textures.
  const pxPerUnit = opts.groundScale || 1.2;
  const tw = WORLD_W / TILES_X;
  const th = WORLD_H / TILES_Y;
  const groundMats = [];
  for (let ty = 0; ty < TILES_Y; ty++) {
    for (let tx = 0; tx < TILES_X; tx++) {
      const x0 = tx * tw;
      const y0 = ty * th;
      const cw = Math.round(tw * pxPerUnit);
      const ch = Math.round(th * pxPerUnit);
      const cv = makeCanvas(cw, ch);
      const g = cv.getContext('2d');
      g.fillStyle = W.grass;
      g.fillRect(0, 0, cw, ch);
      g.setTransform(pxPerUnit, 0, 0, pxPerUnit, -x0 * pxPerUnit, -y0 * pxPerUnit);
      const v = { x0: x0 - 4, y0: y0 - 4, x1: x0 + tw + 4, y1: y0 + th + 4 };
      painter.drawGround(g, v, { camera: { x: 0, y: 0, zoom: 1 } });
      bakeShadows(g, painter, world, v);
      bakeLampPools(g, painter, world, v);
      const t = new CanvasTexture(cv);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = maxAniso;
      t.minFilter = LinearMipmapLinearFilter;
      const m = keep(new MeshBasicMaterial({ map: t }));
      keep(t);
      groundMats.push(m);
      const geo = keep(new PlaneGeometry(tw, th));
      const mesh = new Mesh(geo, m);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x0 + tw / 2, 0, y0 + th / 2);
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      root.add(mesh);
    }
  }
  // land beyond the city edge (hedgerows, fields) so low camera angles never see void
  {
    const m = keep(new MeshBasicMaterial({ color: new Color(mix(C.ink, C.teal, 0.2)) }));
    const geo = keep(new PlaneGeometry(14000, 14000));
    const mesh = new Mesh(geo, m);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(WORLD_W / 2, -1.5, WORLD_H / 2 - 4000);
    root.add(mesh);
  }

  // ------------------------------------------------------------ buildings
  const atlases = {
    office: windowAtlas('office', 11),
    res: windowAtlas('res', 23),
    shed: windowAtlas('shed', 37),
  };
  const bWin = { office: new GeoBuilder(), res: new GeoBuilder(), shed: new GeoBuilder() };
  const plain = new GeoBuilder();
  const glow = new GeoBuilder();
  const decals = [];
  const helipadTex = keep(helipadTexture());
  let garageSign = null;

  for (const b of world.buildings) {
    const spec = FACADE[b.kind];
    const seed = (b.detail + 7) * 31;
    const offU = (seed % ATLAS_CELLS) / ATLAS_CELLS;
    const offV = (Math.floor(seed / ATLAS_CELLS) % ATLAS_CELLS) / ATLAS_CELLS;
    b.parts.forEach((p, i) => {
      const roof = lin(p.roof);
      const wall = lin(b.kind === 'container' ? p.roof : shadeWall(p.roof));
      const x0 = p.x, z0 = p.y, x1 = p.x + p.w, z1 = p.y + p.h;
      const y0 = p.z0, y1 = p.z1;
      const gable = b.kind === 'house' && i === 0;
      // roof slab (houses get a pitched roof instead)
      if (!gable) plain.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], UP, p.parapet ? scale3(roof, 0.86) : roof);
      const useWin = spec && p.windows && y1 - y0 > 16;
      const walls = [
        [[x0, z0], [x1, z0], N, p.w],
        [[x1, z1], [x0, z1], S, p.w],
        [[x0, z1], [x0, z0], Wn, p.h],
        [[x1, z0], [x1, z1], E, p.h],
      ];
      for (const [a, c, nrm, len] of walls) {
        const A0 = [a[0], y0, a[1]], B0 = [c[0], y0, c[1]], B1 = [c[0], y1, c[1]], A1 = [a[0], y1, a[1]];
        if (useWin) {
          const cols = Math.max(1, Math.round(len / spec.bay));
          const u0 = offU + (nrm === S || nrm === E ? 0.5 : 0);
          const u1 = u0 + cols / ATLAS_CELLS;
          const v0 = offV + y0 / spec.floor / ATLAS_CELLS;
          const v1 = offV + y1 / spec.floor / ATLAS_CELLS;
          bWin[spec.atlas].quad(A0, B0, B1, A1, nrm, wall, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
        } else {
          plain.quad(A0, B0, B1, A1, nrm, b.kind === 'container' ? containerWall(wall, nrm) : wall);
        }
      }
      // parapet walls and coping
      if (p.parapet && p.w > 14 && p.h > 14) {
        const t = 2.2;
        const ph = 3.2;
        const pc = lin(p.rim || p.roof);
        plain.box(x0, z0, x1, z0 + t, y1, y1 + ph, pc);
        plain.box(x0, z1 - t, x1, z1, y1, y1 + ph, pc);
        plain.box(x0, z0 + t, x0 + t, z1 - t, y1, y1 + ph, pc);
        plain.box(x1 - t, z0 + t, x1, z1 - t, y1, y1 + ph, pc);
      }
      if (b.kind === 'container') {
        // corrugation ribs on the long sides and door bars at the ends
        const rib = scale3(wall, 0.7);
        for (let xx = x0 + 4; xx < x1 - 2; xx += 5) {
          plain.quad([xx, y0, z0 - 0.3], [xx + 1.4, y0, z0 - 0.3], [xx + 1.4, y1, z0 - 0.3], [xx, y1, z0 - 0.3], N, rib);
          plain.quad([xx, y0, z1 + 0.3], [xx + 1.4, y0, z1 + 0.3], [xx + 1.4, y1, z1 + 0.3], [xx, y1, z1 + 0.3], S, rib);
        }
      }
      if (gable) houseRoof(plain, b, p, roof, wall);
    });

    // rooftop plant
    for (const pr of b.props || []) {
      if (pr.type === 'tank') {
        const legs = lin(mix(C.ink, C.slate, 0.6));
        const tank = lin(mix(C.slate, C.mist, 0.32));
        plain.box(pr.x - pr.r * 0.7, pr.y - 1, pr.x - pr.r * 0.7 + 2, pr.y + 1, pr.z0, pr.z0 + 6, legs);
        plain.box(pr.x + pr.r * 0.7 - 2, pr.y - 1, pr.x + pr.r * 0.7, pr.y + 1, pr.z0, pr.z0 + 6, legs);
        plain.cylinder(pr.x, pr.y, pr.r, pr.z0 + 6, pr.z1 + 6, tank, scale3(tank, 1.1), 10);
        plain.cylinder(pr.x, pr.y, pr.r * 0.55, pr.z1 + 6, pr.z1 + 9, scale3(tank, 0.8), scale3(tank, 0.9), 8);
      } else if (pr.type === 'board') {
        const frame = lin(mix(C.ink, C.slate, 0.4));
        const horiz = pr.w > pr.h;
        plain.box(pr.x, pr.y, pr.x + pr.w, pr.y + pr.h, pr.z0 - 8, pr.z1, frame);
        const face = lin(mix(pr.face, C.mist, 0.15));
        const dim = scale3(face, 0.55);
        const { x, y, w, h, z0: bz0, z1: bz1 } = pr;
        if (horiz) {
          glow.quad([x + 1, bz0 + 1, y - 0.2], [x + w - 1, bz0 + 1, y - 0.2], [x + w - 1, bz1 - 1, y - 0.2], [x + 1, bz1 - 1, y - 0.2], N, dim);
          glow.quad([x + 1, bz0 + 1, y + h + 0.2], [x + w - 1, bz0 + 1, y + h + 0.2], [x + w - 1, bz1 - 1, y + h + 0.2], [x + 1, bz1 - 1, y + h + 0.2], S, face);
        } else {
          glow.quad([x - 0.2, bz0 + 1, y + 1], [x - 0.2, bz0 + 1, y + h - 1], [x - 0.2, bz1 - 1, y + h - 1], [x - 0.2, bz1 - 1, y + 1], Wn, face);
          glow.quad([x + w + 0.2, bz0 + 1, y + 1], [x + w + 0.2, bz0 + 1, y + h - 1], [x + w + 0.2, bz1 - 1, y + h - 1], [x + w + 0.2, bz1 - 1, y + 1], E, dim);
        }
      } else {
        const col = lin(pr.roof || mix(C.slate, C.mist, 0.4));
        plain.box(pr.x, pr.y, pr.x + pr.w, pr.y + pr.h, pr.z0, pr.z1, col, { top: scale3(col, 1.12) });
        if (pr.type === 'ac') {
          // fan grille
          const fan = lin(mix(C.ink, C.slate, 0.4));
          plain.cylinder(pr.x + pr.w * 0.5, pr.y + pr.h * 0.5, Math.min(pr.w, pr.h) * 0.32, pr.z1, pr.z1 + 0.4, fan, fan, 8);
        } else if (pr.type === 'box') {
          // stair housing door facing south
          const door = lin(mix(C.ink, C.slate, 0.5));
          plain.quad([pr.x + pr.w * 0.35, pr.z0, pr.y + pr.h + 0.2], [pr.x + pr.w * 0.65, pr.z0, pr.y + pr.h + 0.2], [pr.x + pr.w * 0.65, pr.z0 + 9, pr.y + pr.h + 0.2], [pr.x + pr.w * 0.35, pr.z0 + 9, pr.y + pr.h + 0.2], S, door);
        }
      }
    }
    // skylights, patches and hatches on the roof plane
    for (const m of b.roofMarks || []) {
      const y = m.z + 0.25;
      if (m.kind === 'sky') glow.quad([m.x, y, m.y], [m.x + m.w, y, m.y], [m.x + m.w, y, m.y + m.h], [m.x, y, m.y + m.h], UP, lin(mix(C.teal, C.ink, 0.55)));
      else if (m.kind === 'patch') plain.quad([m.x, y, m.y], [m.x + m.w, y, m.y], [m.x + m.w, y, m.y + m.h], [m.x, y, m.y + m.h], UP, lin(mix(C.ink, C.slate, 0.45)));
      else plain.box(m.x, m.y, m.x + m.w, m.y + m.h, m.z, m.z + 1.6, lin(mix(C.slate, C.mist, 0.3)));
    }
    if (b.chimney) {
      const p = b.parts[0];
      const cx = p.x + p.w * 0.72;
      const cz = p.y + p.h * 0.3;
      plain.box(cx - 3, cz - 3, cx + 3, cz + 3, p.z1, p.z1 + Math.min(p.w, p.h) * 0.3 + 8, lin(mix(C.coral, C.ink, 0.55)));
    }
    if (b.helipad) {
      const R = b.parts[b.parts.length - 1];
      const s = Math.min(R.w, R.h) * 0.7;
      decals.push({ x: R.x + R.w / 2, z: R.y + R.h / 2, y: R.z1 + 0.35, s, tex: helipadTex });
    }
    if (b.awning) addAwning(plain, glow, b);
    if (b.kind === 'garage') garageSign = garage(plain, glow, b);
  }

  const wallMats = {};
  for (const k of Object.keys(bWin)) {
    if (bWin[k].empty) continue;
    const m = keep(new MeshLambertMaterial({ vertexColors: true, map: atlases[k].map, emissiveMap: atlases[k].emissive, emissive: new Color(0xffffff), emissiveIntensity: 1.15 }));
    wallMats[k] = m;
    const mesh = new Mesh(keep(bWin[k].build()), m);
    mesh.matrixAutoUpdate = false;
    root.add(mesh);
  }
  const plainMat = keep(new MeshLambertMaterial({ vertexColors: true }));
  root.add(freeze(new Mesh(keep(plain.build()), plainMat)));
  const glowMat = keep(new MeshBasicMaterial({ vertexColors: true }));
  if (!glow.empty) root.add(freeze(new Mesh(keep(glow.build()), glowMat)));
  for (const d of decals) {
    const m = keep(new MeshBasicMaterial({ map: d.tex, transparent: true }));
    const mesh = new Mesh(keep(new PlaneGeometry(d.s, d.s)), m);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(d.x, d.y, d.z);
    root.add(freeze(mesh));
  }
  if (garageSign) root.add(garageSign);

  // ------------------------------------------------------------ trees
  {
    const geo = keep(new IcosahedronGeometry(1, 1));
    const mat = keep(new MeshLambertMaterial({ flatShading: true }));
    const list = world.trees;
    const canopy = new InstancedMesh(geo, mat, list.length * 2);
    const dummy = new Object3D();
    const base = new Color(W.tree);
    const light = new Color(W.treeLight);
    const col = new Color();
    let i = 0;
    for (const t of list) {
      const h = t.r * 0.9 + 8;
      dummy.position.set(t.x, h, t.y);
      dummy.rotation.set(0, t.shade * 6, 0);
      dummy.scale.set(t.r, t.r * 0.82, t.r);
      dummy.updateMatrix();
      canopy.setMatrixAt(i, dummy.matrix);
      col.copy(base).lerp(light, 0.1 + t.shade * 0.3);
      canopy.setColorAt(i++, col);
      // a smaller lit crown on the moon side
      dummy.position.set(t.x - t.r * 0.22, h + t.r * 0.45, t.y - t.r * 0.22);
      dummy.scale.set(t.r * 0.6, t.r * 0.5, t.r * 0.6);
      dummy.updateMatrix();
      canopy.setMatrixAt(i, dummy.matrix);
      col.copy(light).lerp(new Color(C.teal), 0.08 + t.shade * 0.1);
      canopy.setColorAt(i++, col);
    }
    canopy.instanceMatrix.needsUpdate = true;
    canopy.computeBoundingSphere();
    root.add(canopy);
    // trunks
    const tgeo = keep(new CylinderGeometry(1.6, 2.2, 1, 6));
    tgeo.translate(0, 0.5, 0);
    const trunks = new InstancedMesh(tgeo, keep(new MeshLambertMaterial({ color: new Color(mix(C.ink, C.amber, 0.18)) })), list.length);
    list.forEach((t, k) => {
      dummy.position.set(t.x, 0, t.y);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, t.r * 0.9 + 2, 1);
      dummy.updateMatrix();
      trunks.setMatrixAt(k, dummy.matrix);
    });
    trunks.instanceMatrix.needsUpdate = true;
    trunks.computeBoundingSphere();
    root.add(trunks);
  }

  // ------------------------------------------------------------ street lamps
  const lampH = 30;
  {
    const lamps = world.lamps;
    const pole = keep(new BoxGeometry(1.6, lampH, 1.6));
    pole.translate(0, lampH / 2, 0);
    const poleMesh = new InstancedMesh(pole, keep(new MeshLambertMaterial({ color: new Color(mix(C.ink, C.slate, 0.7)) })), lamps.length);
    const head = keep(new BoxGeometry(7, 2.2, 4));
    head.translate(0, lampH + 0.5, 0);
    const headMesh = new InstancedMesh(head, keep(new MeshBasicMaterial({ color: new Color(mix(C.amber, C.mist, 0.5)) })), lamps.length);
    const dummy = new Object3D();
    const pos = [];
    lamps.forEach((l, k) => {
      dummy.position.set(l.x, 0, l.y);
      dummy.updateMatrix();
      poleMesh.setMatrixAt(k, dummy.matrix);
      headMesh.setMatrixAt(k, dummy.matrix);
      pos.push(l.x, lampH - 1, l.y);
    });
    poleMesh.computeBoundingSphere();
    headMesh.computeBoundingSphere();
    root.add(poleMesh, headMesh);
    const pg = keep(new BufferGeometry());
    pg.setAttribute('position', new Float32BufferAttribute(pos, 3));
    const pm = keep(new PointsMaterial({ map: keep(glowTexture(C.amber, 0.18)), size: 34, transparent: true, depthWrite: false, blending: AdditiveBlending, color: new Color(mix(C.amber, C.mist, 0.3)) }));
    root.add(new Points(pg, pm));
  }

  // ------------------------------------------------------------ cranes
  const cranes = [];
  {
    const mat = keep(new MeshLambertMaterial({ vertexColors: true }));
    for (const cr of world.cranes) {
      const h = 150;
      const gb = new GeoBuilder();
      const amber = lin(C.amber);
      const dark = lin(mix(C.amber, C.ink, 0.35));
      const x0 = cr.x - cr.w / 2, x1 = cr.x + cr.w / 2;
      const z0 = cr.y - cr.span / 2, z1 = cr.y + cr.span / 2;
      for (const [lx, lz] of [[x0, z0], [x0, z1], [x1, z0], [x1, z1]]) gb.box(lx - 4, lz - 4, lx + 4, lz + 4, 0, h, dark);
      gb.box(x0 - 6, z0 - 5, x1 + 6, z0 + 5, h, h + 10, amber);
      gb.box(x0 - 6, z1 - 5, x1 + 6, z1 + 5, h, h + 10, amber);
      // cross bracing on the legs
      for (const lx of [x0, x1]) gb.box(lx - 2, z0, lx + 2, z1, h * 0.45, h * 0.45 + 5, dark);
      root.add(freeze(new Mesh(keep(gb.build()), mat)));
      const tb = new GeoBuilder();
      tb.box(-9, z0 - 2, 9, z1 + 2, h + 10, h + 18, lin(mix(C.amber, C.mist, 0.15)));
      tb.box(-1, cr.y - 1, 1, cr.y + 1, 60, h + 10, lin(C.ink));
      tb.box(-14, cr.y - 30, 14, cr.y + 30, 52, 60, lin(mix(C.ink, C.slate, 0.6)));
      const trolley = new Mesh(keep(tb.build()), mat);
      root.add(trolley);
      // aviation warning lights on the top beams
      const beacon = new Mesh(keep(new BoxGeometry(3, 3, 3)), keep(new MeshBasicMaterial({ color: new Color(C.coral) })));
      beacon.position.set(x1 + 4, h + 12, z0);
      root.add(beacon);
      cranes.push({ cr, x0, x1, trolley, beacon });
    }
  }

  // ------------------------------------------------------------ water
  const water = buildWater(world, keep);
  root.add(water.mesh);

  // ------------------------------------------------------------ sky
  const skyc = skyColors();
  const sky = new Mesh(
    keep(new SphereGeometry(9000, 24, 12)),
    keep(new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { uZenith: { value: new Color(skyc.zenith) }, uHorizon: { value: new Color(skyc.horizon) }, uGlow: { value: new Color(skyc.glow) } },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; varying vec3 vDir;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        void main(){
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.45));
          // the city lights the haze to the north (toward -z)
          col += uGlow * 0.35 * pow(1.0 - h, 6.0) * smoothstep(0.2, -0.8, vDir.z);
          // sparse stars
          vec2 g = floor(vDir.xz / max(0.15, vDir.y + 0.15) * 180.0);
          float s = step(0.9965, h21(g)) * smoothstep(0.15, 0.5, h);
          col += vec3(s * 0.5);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,
    })),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;

  return {
    root,
    sky,
    water,
    wallMats,
    update(time) {
      water.uniforms.uTime.value = time;
      for (const c of cranes) {
        const t = (Math.sin(time * 0.25 + c.cr.phase) + 1) / 2;
        c.trolley.position.x = c.x0 + (c.x1 - c.x0) * t;
        c.beacon.visible = Math.floor(time * 1.2) % 2 === 0;
      }
    },
    dispose() {
      for (const d of disposables) if (d && d.dispose) d.dispose();
    },
  };
}

function freeze(mesh) {
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  return mesh;
}

/** Walls read a touch lighter and cooler than the roof membrane. */
function shadeWall(roof) {
  return mix(roof, C.mist, 0.08);
}

function containerWall(c, nrm) {
  return nrm === N || nrm === S ? c : scale3(c, 0.82);
}

function houseRoof(gb, b, p, roof, wall) {
  const x0 = p.x - 2, z0 = p.y - 2, x1 = p.x + p.w + 2, z1 = p.y + p.h + 2;
  const y = p.z1;
  const alongX = p.w >= p.h;
  const rise = Math.min(p.w, p.h) * 0.36 + 4;
  const tile = roof;
  const tileShade = scale3(roof, 0.8);
  if (alongX) {
    const zm = (z0 + z1) / 2;
    const nN = normal3([0, rise, -(zm - z0)]);
    const nS = normal3([0, rise, z1 - zm]);
    gb.quad([x0, y, z0], [x1, y, z0], [x1, y + rise, zm], [x0, y + rise, zm], nN, tile);
    gb.quad([x0, y, z1], [x1, y, z1], [x1, y + rise, zm], [x0, y + rise, zm], nS, tileShade);
    gb.tri([x0 + 2, y, z0 + 2], [x0 + 2, y, z1 - 2], [x0 + 2, y + rise - 1, zm], Wn, wall, [0, 0], [0, 0], [0, 0]);
    gb.tri([x1 - 2, y, z0 + 2], [x1 - 2, y + rise - 1, zm], [x1 - 2, y, z1 - 2], E, wall, [0, 0], [0, 0], [0, 0]);
    gb.box(x0, zm - 0.8, x1, zm + 0.8, y + rise - 0.5, y + rise + 0.8, scale3(roof, 0.65));
  } else {
    const xm = (x0 + x1) / 2;
    const nW = normal3([-(xm - x0), rise, 0]);
    const nE = normal3([x1 - xm, rise, 0]);
    gb.quad([x0, y, z0], [x0, y, z1], [xm, y + rise, z1], [xm, y + rise, z0], nW, tile);
    gb.quad([x1, y, z0], [x1, y, z1], [xm, y + rise, z1], [xm, y + rise, z0], nE, tileShade);
    gb.tri([x0 + 2, y, z0 + 2], [xm, y + rise - 1, z0 + 2], [x1 - 2, y, z0 + 2], N, wall, [0, 0], [0, 0], [0, 0]);
    gb.tri([x0 + 2, y, z1 - 2], [x1 - 2, y, z1 - 2], [xm, y + rise - 1, z1 - 2], S, wall, [0, 0], [0, 0], [0, 0]);
    gb.box(xm - 0.8, z0, xm + 0.8, z1, y + rise - 0.5, y + rise + 0.8, scale3(roof, 0.65));
  }
}

function normal3(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

/** Street entrance: shopfront glow on the wall plus a striped awning above it. */
function addAwning(gb, glow, b) {
  const a = b.awning;
  const shop = b.kind !== 'house';
  const y0 = 1;
  const y1 = shop ? 9 : 10;
  const ay = shop ? 11 : 12;
  const d = a.depth;
  const col = lin(a.color);
  const stripe = lin(a.stripe);
  const front = lin(mix(C.amber, C.mist, 0.35));
  const door = lin(mix(C.amber, C.ink, 0.25));
  const seg = (t0, t1, fn) => {
    const n = Math.max(1, Math.round((t1 - t0) / 4));
    for (let k = 0; k < n; k++) fn(t0 + ((t1 - t0) * k) / n, t0 + ((t1 - t0) * (k + 1)) / n, k);
  };
  const { t0, len, side } = a;
  if (side === 's' || side === 'n') {
    const z = side === 's' ? b.y + b.h : b.y;
    const dir = side === 's' ? 1 : -1;
    const nrm = side === 's' ? S : N;
    const x0 = b.x + t0, x1 = b.x + t0 + len;
    (shop ? glow : glow).quad([x0, y0, z + dir * 0.3], [x1, y0, z + dir * 0.3], [x1, y1, z + dir * 0.3], [x0, y1, z + dir * 0.3], nrm, shop ? front : door);
    seg(x0 - 1, x1 + 1, (s0, s1, k) => gb.quad([s0, ay, z], [s1, ay, z], [s1, ay - 3, z + dir * d], [s0, ay - 3, z + dir * d], normal3([0, d, dir * 3]), k % 2 ? stripe : col));
  } else {
    const x = side === 'e' ? b.x + b.w : b.x;
    const dir = side === 'e' ? 1 : -1;
    const nrm = side === 'e' ? E : Wn;
    const z0 = b.y + t0, z1 = b.y + t0 + len;
    glow.quad([x + dir * 0.3, y0, z0], [x + dir * 0.3, y0, z1], [x + dir * 0.3, y1, z1], [x + dir * 0.3, y1, z0], nrm, shop ? front : door);
    seg(z0 - 1, z1 + 1, (s0, s1, k) => gb.quad([x, ay, s0], [x, ay, s1], [x + dir * d, ay - 3, s1], [x + dir * d, ay - 3, s0], normal3([dir * 3, d, 0]), k % 2 ? stripe : col));
  }
}

/** Juno's Garage: roller door, hazard lintel and a lit roof sign facing the forecourt. */
function garage(gb, glow, b) {
  const z = b.y + b.h;
  const dx0 = b.x + b.w * 0.3;
  const dx1 = b.x + b.w * 0.7;
  const door = lin(mix(C.slate, C.mist, 0.25));
  for (let y = 1; y < 24; y += 3) gb.quad([dx0, y, z + 0.3], [dx1, y, z + 0.3], [dx1, y + 2.2, z + 0.3], [dx0, y + 2.2, z + 0.3], S, door);
  glow.quad([dx0 - 2, 24, z + 0.4], [dx1 + 2, 24, z + 0.4], [dx1 + 2, 27, z + 0.4], [dx0 - 2, 27, z + 0.4], S, lin(C.amber));
  glow.quad([dx0, 0.2, z + 0.2], [dx1, 0.2, z + 0.2], [dx1, 1, z + 0.2], [dx0, 1, z + 0.2], S, lin(mix(C.amber, C.mist, 0.4)));
  const tex = signTexture("JUNO'S GARAGE");
  const w = Math.min(b.w * 0.62, 150);
  const h = w * (112 / 512);
  const sign = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, side: DoubleSide }));
  sign.position.set(b.x + b.w / 2, b.height + h / 2 + 6, z - 8);
  sign.rotation.x = -0.18;
  // posts
  const posts = new GeoBuilder();
  const pc = lin(mix(C.ink, C.slate, 0.6));
  posts.box(-w * 0.35 - 1.5, -1.5, -w * 0.35 + 1.5, 1.5, -h / 2 - 6, -h / 2, pc);
  posts.box(w * 0.35 - 1.5, -1.5, w * 0.35 + 1.5, 1.5, -h / 2 - 6, -h / 2, pc);
  const pm = new Mesh(posts.build(), new MeshLambertMaterial({ vertexColors: true }));
  sign.add(pm);
  return sign;
}

function bakeShadows(g, painter, world, v) {
  painter.drawBuildingShadows(g, v);
  g.fillStyle = W.shadow;
  g.beginPath();
  for (const t of world.trees) {
    if (t.x < v.x0 - 40 || t.x > v.x1 + 40 || t.y < v.y0 - 40 || t.y > v.y1 + 40) continue;
    g.moveTo(t.x + 10 + t.r, t.y + 10);
    g.arc(t.x + 10, t.y + 10, t.r, 0, Math.PI * 2);
  }
  g.fill();
  // lamp pole shadows
  g.strokeStyle = rgba(C.ink, 0.35);
  g.lineWidth = 2;
  g.beginPath();
  for (const l of world.lamps) {
    if (l.x < v.x0 - 40 || l.x > v.x1 + 40 || l.y < v.y0 - 40 || l.y > v.y1 + 40) continue;
    g.moveTo(l.x, l.y);
    g.lineTo(l.x + 16, l.y + 16);
  }
  g.stroke();
}

function bakeLampPools(g, painter, world, v) {
  const L = painter.lampSprite;
  g.globalCompositeOperation = 'lighter';
  for (const l of world.lamps) {
    if (l.x < v.x0 - L.r || l.x > v.x1 + L.r || l.y < v.y0 - L.r || l.y > v.y1 + L.r) continue;
    g.drawImage(L.canvas, l.x - L.r, l.y - L.r);
    g.drawImage(L.canvas, l.x - L.r * 0.6, l.y - L.r * 0.6, L.r * 1.2, L.r * 1.2);
  }
  g.globalCompositeOperation = 'source-over';
}

function buildWater(world, keep) {
  const gb = new GeoBuilder();
  const rects = [];
  const FAR = WORLD_H + 6000;
  const piers = world.piers.slice().sort((a, b) => a.x - b.x);
  let x = -6000;
  for (const p of piers) {
    rects.push([x, WATER_Y, p.x, FAR]);
    rects.push([p.x, p.y + p.h, p.x + p.w, FAR]);
    x = p.x + p.w;
  }
  rects.push([x, WATER_Y, WORLD_W + 6000, FAR]);
  const white = [1, 1, 1];
  for (const [x0, z0, x1, z1] of rects) gb.quad([x0, 0.4, z0], [x1, 0.4, z0], [x1, 0.4, z1], [x0, 0.4, z1], UP, white);
  const lampXs = [];
  for (let lx = 2 * TILE + 60; lx < WORLD_W - 2 * TILE; lx += 180) lampXs.push(lx);
  const uniforms = UniformsUtils.merge([
    UniformsLib.fog,
    {
      uTime: { value: 0 },
      uNear: { value: new Color(mix(C.ink, C.teal, 0.26)) },
      uFar: { value: new Color(mix(C.ink, C.teal, 0.1)) },
      uSwell: { value: new Color(mix(C.teal, C.mist, 0.35)) },
      uLamp: { value: new Color(mix(C.amber, C.mist, 0.25)) },
      uFoam: { value: new Color(C.mist) },
      uQuay: { value: WATER_Y },
      uLampX0: { value: lampXs[0] || 140 },
      uLampX1: { value: lampXs[lampXs.length - 1] || WORLD_W },
    },
  ]);
  const mat = keep(new ShaderMaterial({
    uniforms,
    fog: true,
    vertexShader: `varying vec3 vW;
      #include <fog_pars_vertex>
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform float uTime; uniform vec3 uNear; uniform vec3 uFar; uniform vec3 uSwell; uniform vec3 uLamp; uniform vec3 uFoam;
      uniform float uQuay; uniform float uLampX0; uniform float uLampX1; varying vec3 vW;
      #include <fog_pars_fragment>
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vW.xz;
        float d = max(0.0, p.y - uQuay);
        vec3 col = mix(uNear, uFar, smoothstep(0.0, 900.0, d));
        float t = uTime;
        // two crossing swell trains
        float s1 = sin(p.x * 0.021 + t * 0.7 + sin(p.y * 0.012 + t * 0.35) * 2.2);
        float s2 = sin(p.y * 0.05 - t * 1.25 + p.x * 0.013 + vn(p * 0.01) * 3.0);
        float crest = smoothstep(0.55, 0.98, s1 * 0.55 + s2 * 0.45);
        col += uSwell * crest * 0.09;
        // fine chop
        float chop = vn(p * 0.09 + vec2(t * 0.6, -t * 0.4)) * vn(p * 0.05 - vec2(t * 0.3, t * 0.2));
        col += uSwell * smoothstep(0.35, 0.6, chop) * 0.07;
        // wobbling reflections of the quay lamps
        float lx = mod(p.x - uLampX0 + 90.0, 180.0) - 90.0;
        float inRange = step(uLampX0 - 90.0, p.x) * step(p.x, uLampX1 + 90.0);
        float wob = sin(d * 0.16 - t * 3.0) * 4.0 + sin(d * 0.05 + t) * 3.0;
        float streak = exp(-pow((lx + wob) / (6.0 + d * 0.05), 2.0)) * exp(-d / 190.0);
        float broken = 0.55 + 0.45 * step(0.35, fract(d * 0.045 - t * 0.5 + h21(vec2(floor(p.x / 180.0), 1.0))));
        col += uLamp * streak * broken * 0.55 * inRange;
        // glints
        float g = pow(vn(p * 0.12 + vec2(t * 0.9, t * 0.5)), 18.0) * smoothstep(0.0, 300.0, d);
        col += uFoam * g * 0.22;
        // foam line against the quay wall
        float foam = exp(-d / 5.0) * (0.55 + 0.45 * sin(p.x * 0.12 + t * 2.2));
        col = mix(col, uFoam * 0.7, clamp(foam, 0.0, 0.6));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  }));
  const mesh = new Mesh(keep(gb.build()), mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
