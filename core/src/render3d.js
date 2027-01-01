// WebGL renderer: the same Port Halden, built as a lit 3D city.
// Keeps the 2D renderer's interface (resize, draw, drawMinimap, w, h) so the
// simulation, UI and platform wrappers do not know which one is running.
// The 2D painter is reused for the baked ground, the minimap and the overlay.

import {
  WebGLRenderer, Scene, PerspectiveCamera, Fog, Color, HemisphereLight, DirectionalLight, AmbientLight,
  Vector3, Raycaster, Plane, Vector2, SRGBColorSpace, ACESFilmicToneMapping, NoToneMapping,
} from 'three';
import { C } from './palette.js';
import { mix, rgba, clamp, lerp, damp, TAU } from './util.js';
import { Renderer as Painter } from './render.js';
import { buildCity } from './r3d/city.js';
import { Actors } from './r3d/actors.js';

const FOV = 38;
const PLAY_PITCH = (64 * Math.PI) / 180;
const MENU_PITCH = (27 * Math.PI) / 180;

export class Renderer3D {
  constructor(canvas, world, opts = {}) {
    this.kind = '3d';
    this.canvas = canvas;
    this.world = world;
    this.w = 1;
    this.h = 1;
    this.dpr = 1;
    this.time = 0;
    this.lowPower = !!opts.lowPower;
    // WebGL first: if this throws, the caller falls back to the 2D renderer
    this.gl = new WebGLRenderer({ canvas, antialias: !this.lowPower, alpha: false, powerPreference: 'high-performance', stencil: false });
    if (!this.gl.capabilities.isWebGL2) throw new Error('WebGL2 unavailable');
    this.gl.outputColorSpace = SRGBColorSpace;
    this.gl.toneMapping = NoToneMapping;
    this.gl.setClearColor(new Color(mix(C.ink, C.slate, 0.2)), 1);

    // the 2D painter: bakes the ground, draws the minimap and the screen overlay
    this.painter = new Painter(document.createElement('canvas'), world);

    this.scene = new Scene();
    const fogCol = new Color(mix(C.ink, C.slate, 0.3));
    this.scene.fog = new Fog(fogCol, 900, 2400);
    this.camera = new PerspectiveCamera(FOV, 1, 5, 12000);

    // moonlight key from the north-west, cool sky fill, warm bounce from the streets
    const hemi = new HemisphereLight(new Color(mix(C.slate, C.teal, 0.25)), new Color(mix(C.ink, C.amber, 0.2)), 1.5);
    const amb = new AmbientLight(new Color(mix(C.slate, C.mist, 0.2)), 0.45);
    const key = new DirectionalLight(new Color(mix(C.mist, C.teal, 0.12)), 2.1);
    key.position.set(-0.62, 1, -0.5);
    this.scene.add(hemi, amb, key);

    this.city = buildCity(this.painter, world, {
      maxAniso: Math.min(8, this.gl.capabilities.getMaxAnisotropy()),
      groundScale: this.lowPower ? 0.9 : 1.25,
    });
    this.scene.add(this.city.root, this.city.sky);
    this.actors = new Actors(this.painter, this.scene);

    // 2D overlay for particles, floating payouts, the target arrow, vignette and flashes
    this.overlay = document.createElement('canvas');
    this.overlay.className = 'qr-view qr-overlay';
    this.overlay.style.pointerEvents = 'none';
    canvas.insertAdjacentElement('afterend', this.overlay);
    this.octx = this.overlay.getContext('2d');

    this.blend = 0; // 0 = menu cinematic, 1 = chase camera
    this.perf = { acc: 0, n: 0, scale: 1, cool: 0 };
    this.tmp = new Vector3();
    this.fwd = new Vector3();
    this.ray = new Raycaster();
    this.groundPlane = new Plane(new Vector3(0, 1, 0), 0);
    this.lost = false;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.lost = true;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.lost = false;
    });
    // compile every shader up front so the first chase never hitches
    this.gl.compile(this.scene, this.camera);
  }

  get minimap() {
    return this.painter.minimap;
  }

  resize(w, h, dpr) {
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.applySize();
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.painter.w = w;
    this.painter.h = h;
    this.painter.dpr = dpr;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  applySize() {
    const ratio = Math.max(0.5, this.dpr * this.perf.scale);
    this.gl.setPixelRatio(ratio);
    this.gl.setSize(this.w, this.h, false);
  }

  // ------------------------------------------------------------ camera
  placeCamera(game, dt) {
    const cam = game.camera;
    const playing = game.state !== 'menu' && game.state !== 'boot';
    this.blend += ((playing ? 1 : 0) - this.blend) * damp(playing ? 2.6 : 1.4, dt);
    if (Math.abs(this.blend - (playing ? 1 : 0)) < 0.002) this.blend = playing ? 1 : 0;
    const b = this.blend;
    const e = b * b * (3 - 2 * b);
    const tanH = Math.tan(((FOV / 2) * Math.PI) / 180);
    // distance so the chase view keeps the 2D game's framing (zoom = px per world unit)
    const playD = this.h / (2 * tanH * Math.max(0.3, cam.zoom)) * 1.02;
    const menuD = 620;
    const D = lerp(menuD, playD, e);
    const pitch = lerp(MENU_PITCH, PLAY_PITCH, e);
    const yaw = lerp(Math.sin(this.time * 0.05) * 0.9 + 0.35, 0, e);
    const shake = 1 / Math.max(0.3, cam.zoom);
    const tx = cam.x + (cam.shakeX || 0) * shake;
    const tz = cam.y + (cam.shakeY || 0) * shake + lerp(-60, 0, e);
    const horiz = Math.cos(pitch) * D;
    this.camera.position.set(tx + Math.sin(yaw) * horiz, Math.sin(pitch) * D, tz + Math.cos(yaw) * horiz);
    this.camera.lookAt(tx, lerp(30, 0, e), tz);
    this.camera.updateMatrixWorld();
    this.D = D;
    const fog = this.scene.fog;
    fog.near = lerp(700, D * 0.95, e);
    fog.far = lerp(2600, D * 2.3, e);
    this.city.sky.position.copy(this.camera.position);
    this.updateView(cam, tx, tz);
  }

  /** Ground footprint of the view, so traffic spawns and culling match what is on screen. */
  updateView(cam, tx, tz) {
    const lim = this.blend > 0.5 ? 1500 : 1100;
    let x0 = tx, x1 = tx, y0 = tz, y1 = tz;
    const v2 = new Vector2();
    for (const [nx, ny] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1]]) {
      v2.set(nx, ny);
      this.ray.setFromCamera(v2, this.camera);
      const hit = this.ray.ray.intersectPlane(this.groundPlane, this.tmp);
      let px, pz;
      if (hit && hit.distanceTo(this.camera.position) < 6000) {
        px = hit.x;
        pz = hit.z;
      } else {
        const d = this.ray.ray.direction;
        px = this.camera.position.x + d.x * lim * 2;
        pz = this.camera.position.z + d.z * lim * 2;
      }
      x0 = Math.min(x0, px);
      x1 = Math.max(x1, px);
      y0 = Math.min(y0, pz);
      y1 = Math.max(y1, pz);
    }
    const v = cam.view;
    v.x0 = Math.max(x0, tx - lim);
    v.x1 = Math.min(x1, tx + lim);
    v.y0 = Math.max(y0, tz - lim);
    v.y1 = Math.min(y1, tz + lim);
  }

  /** World point -> [screenX, screenY, pxPerUnit, inFront]. */
  project(x, y, h = 0) {
    const p = this.tmp.set(x, h, y);
    const depth = this.fwd.copy(p).sub(this.camera.position).dot(this.camera.getWorldDirection(new Vector3()));
    p.project(this.camera);
    const tanH = Math.tan(((FOV / 2) * Math.PI) / 180);
    const k = this.h / (2 * tanH * Math.max(1, Math.abs(depth)));
    return [(p.x + 1) * 0.5 * this.w, (1 - p.y) * 0.5 * this.h, k, depth > 0];
  }

  // ------------------------------------------------------------ frame
  draw(game, alpha) {
    const dt = clamp(game.time - this.time, 0, 0.1) || 1 / 60;
    this.time = game.time;
    this.painter.time = game.time;
    if (this.lost) return;
    const t0 = performance.now();
    this.placeCamera(game, dt);
    this.city.update(this.time);
    this.actors.sync(game, alpha, this.time);
    this.gl.render(this.scene, this.camera);
    this.drawOverlay(game);
    this.adapt(performance.now() - t0, dt);
  }

  /** Step render resolution down when frames run long, back up when there is headroom. */
  adapt(ms, dt) {
    const p = this.perf;
    p.acc += dt;
    p.n++;
    p.cool -= dt;
    if (p.acc < 1.5 || p.cool > 0) return;
    const avg = p.acc / p.n;
    p.acc = 0;
    p.n = 0;
    let s = p.scale;
    if (avg > 1 / 40) s = Math.max(0.55, s - 0.15);
    else if (avg < 1 / 57 && s < 1) s = Math.min(1, s + 0.1);
    if (s !== p.scale) {
      p.scale = s;
      p.cool = 2;
      this.applySize();
    }
    void ms;
  }

  drawOverlay(game) {
    const ctx = this.octx;
    const dpr = this.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.drawParticles(ctx, game);
    this.drawFloaters(ctx, game);
    this.painter.drawVignette(ctx, game);
    this.painter.drawOffscreenArrow(ctx, game, (x, y) => {
      const [sx, sy, , front] = this.project(x, y, 0);
      if (front) return [sx, sy];
      // behind the camera the projection flips: mirror it and push it far off screen
      return [this.w / 2 + (this.w / 2 - sx) * 100, this.h / 2 + (this.h / 2 - sy) * 100];
    });
  }

  drawParticles(ctx, game) {
    for (const p of game.fx.parts) {
      const [sx, sy, k, front] = this.project(p.x, p.y, p.kind === 'smoke' ? 6 : 3);
      if (!front || sx < -60 || sy < -60 || sx > this.w + 60 || sy > this.h + 60) continue;
      const life = p.t / p.life;
      ctx.globalAlpha = clamp(1 - life, 0, 1) * (p.alpha || 1);
      ctx.fillStyle = p.color;
      if (p.kind === 'smoke') {
        ctx.beginPath();
        ctx.arc(sx, sy - life * 14 * k, p.size * (0.6 + life * 1.6) * k, 0, TAU);
        ctx.fill();
      } else if (p.kind === 'spark') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1, 2 * k);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - p.vx * 0.03 * k, sy - p.vy * 0.03 * k * 0.85);
        ctx.stroke();
      } else if (p.kind === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3 * (1 - life) * k + 0.5;
        ctx.beginPath();
        ctx.ellipse(sx, sy, p.size * (0.3 + life) * k, p.size * (0.3 + life) * k * 0.86, 0, 0, TAU);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(sx, sy - (1 - life) * 10 * k);
        ctx.rotate(p.rot || 0);
        const s = p.size * k;
        ctx.fillRect(-s / 2, -s / 4, s, s / 2);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  drawFloaters(ctx, game) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const f of game.fx.floaters) {
      const life = f.t / f.life;
      const [sx, sy, , front] = this.project(f.x, f.y, 26 + life * 40);
      if (!front) continue;
      const pop = life < 0.15 ? 0.6 + (life / 0.15) * 0.4 : 1;
      ctx.globalAlpha = clamp((1 - life) * 2, 0, 1);
      const size = (f.size || 18) * 1.25 * pop;
      ctx.font = `800 ${size}px "QR Display", sans-serif`;
      ctx.lineWidth = size * 0.2;
      ctx.strokeStyle = C.ink;
      ctx.lineJoin = 'round';
      ctx.strokeText(f.text, sx, sy);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, sx, sy);
    }
    ctx.globalAlpha = 1;
  }

  drawMinimap(mctx, size, game) {
    this.painter.drawMinimap(mctx, size, game);
  }

  stats() {
    const info = this.gl.info;
    return {
      kind: this.kind,
      calls: info.render.calls,
      triangles: info.render.triangles,
      actors: this.actors.liveCount,
      scale: this.perf.scale,
      blend: this.blend,
      cam: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
    };
  }

  destroy() {
    this.city.dispose();
    this.gl.dispose();
    if (this.overlay.parentNode) this.overlay.parentNode.removeChild(this.overlay);
  }
}

export { rgba };
