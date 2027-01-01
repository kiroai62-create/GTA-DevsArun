// Procedural textures for the WebGL renderer. Everything is painted at load
// time from the six-color palette, so the game ships no bitmap art.

import { CanvasTexture, SRGBColorSpace, RepeatWrapping, LinearMipmapLinearFilter, LinearFilter } from 'three';
import { C } from '../palette.js';
import { mix, rgba, makeRng } from '../util.js';
import { makeCanvas } from './geo.js';

export const ATLAS_CELLS = 16; // windows per atlas row/column

function tex(canvas, { repeat = false, srgb = true, mip = true } = {}) {
  const t = new CanvasTexture(canvas);
  if (srgb) t.colorSpace = SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = mip ? LinearMipmapLinearFilter : LinearFilter;
  t.generateMipmaps = mip;
  return t;
}

/**
 * Window atlas: a diffuse map (wall white, glass dark, floor ledges) and an
 * emissive map (lit panes). Office floors light up in runs, homes window by window.
 */
export function windowAtlas(style, seed) {
  const cell = 32;
  const n = ATLAS_CELLS;
  const size = cell * n;
  const dif = makeCanvas(size, size);
  const emi = makeCanvas(size, size);
  const d = dif.getContext('2d');
  const e = emi.getContext('2d');
  const rng = makeRng(seed);
  d.fillStyle = '#ffffff';
  d.fillRect(0, 0, size, size);
  e.fillStyle = '#000000';
  e.fillRect(0, 0, size, size);
  const warm = [mix(C.amber, C.mist, 0.35), C.amber, mix(C.amber, C.coral, 0.2), mix(C.amber, C.mist, 0.6)];
  const cool = [mix(C.teal, C.mist, 0.45), mix(C.mist, C.teal, 0.2), C.mist];
  for (let r = 0; r < n; r++) {
    // each floor has its own occupancy, which gives offices their lit bands
    const floorOn = style === 'office' ? (rng() < 0.45 ? 0.85 : 0.12) : 0.34;
    const floorTone = style === 'office' && rng() < 0.55 ? cool : warm;
    for (let k = 0; k < n; k++) {
      const x = k * cell;
      const y = r * cell;
      // floor ledge / sill under each row
      d.fillStyle = 'rgba(15,18,32,0.22)';
      d.fillRect(x, y + cell - 3, cell, 3);
      let wx, wy, ww, wh;
      if (style === 'office') {
        wx = x + 2; wy = y + 5; ww = cell - 4; wh = cell - 11;
        d.fillStyle = 'rgba(15,18,32,0.35)';
        d.fillRect(x + cell - 2, y, 2, cell); // mullion
      } else if (style === 'shed') {
        wx = x + 4; wy = y + 8; ww = cell - 8; wh = 8;
      } else {
        wx = x + 8; wy = y + 6; ww = cell - 16; wh = cell - 13;
      }
      const lit = rng() < floorOn;
      d.fillStyle = lit ? mix(C.amber, C.mist, 0.5) : mix(C.ink, C.slate, 0.55);
      d.fillRect(wx, wy, ww, wh);
      if (style !== 'office') {
        // sill highlight from the top-left key light
        d.fillStyle = 'rgba(232,236,246,0.35)';
        d.fillRect(wx - 1, wy + wh, ww + 2, 2);
      }
      if (lit) {
        const col = floorTone[Math.floor(rng() * floorTone.length)];
        const g = e.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, col);
        g.addColorStop(1, mix(col, C.ink, 0.35));
        e.fillStyle = g;
        e.globalAlpha = 0.55 + rng() * 0.45;
        e.fillRect(wx, wy, ww, wh);
        e.globalAlpha = 1;
        // some rooms have blinds half drawn
        if (rng() < 0.3) {
          e.fillStyle = 'rgba(0,0,0,0.6)';
          e.fillRect(wx, wy, ww, wh * (0.25 + rng() * 0.4));
        }
      } else if (rng() < 0.15) {
        // a faint TV glow deep inside a dark room
        e.fillStyle = rgba(C.teal, 0.25);
        e.fillRect(wx + ww * 0.3, wy + wh * 0.4, ww * 0.35, wh * 0.4);
      }
    }
  }
  return { map: tex(dif, { repeat: true }), emissive: tex(emi, { repeat: true }) };
}

/** Soft radial glow for additive light sprites and ground pools. */
export function glowTexture(color, inner = 0.32) {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  gr.addColorStop(0, rgba(color, 1));
  gr.addColorStop(inner, rgba(color, 0.35));
  gr.addColorStop(1, rgba(color, 0));
  g.fillStyle = gr;
  g.fillRect(0, 0, s, s);
  return tex(c);
}

/** Headlight throw on the road surface, pointing +x (u) from the bumper. */
export function beamTexture() {
  const w = 256;
  const h = 128;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const lg = g.createLinearGradient(0, 0, w, 0);
  lg.addColorStop(0, rgba(C.mist, 0.55));
  lg.addColorStop(0.35, rgba(C.mist, 0.22));
  lg.addColorStop(1, rgba(C.mist, 0));
  g.fillStyle = lg;
  g.beginPath();
  g.moveTo(0, h / 2 - 12);
  g.lineTo(w, 0);
  g.lineTo(w, h);
  g.lineTo(0, h / 2 + 12);
  g.closePath();
  g.fill();
  // soften the cone edges
  g.globalCompositeOperation = 'destination-in';
  const vg = g.createLinearGradient(0, 0, 0, h);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.3, 'rgba(0,0,0,1)');
  vg.addColorStop(0.7, 'rgba(0,0,0,1)');
  vg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = vg;
  g.fillRect(0, 0, w, h);
  return tex(c);
}

/** Contact shadow: soft rounded rectangle. */
export function shadowTexture() {
  const s = 64;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  g.filter = 'blur(6px)';
  g.fillStyle = 'rgba(15,18,32,0.9)';
  g.fillRect(12, 12, s - 24, s - 24);
  g.filter = 'none';
  return tex(c);
}

/** Helipad decal: ring, H and corner lights. */
export function helipadTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  g.fillStyle = mix(C.ink, C.slate, 0.6);
  g.beginPath();
  g.arc(s / 2, s / 2, s * 0.46, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = C.amber;
  g.lineWidth = 8;
  g.setLineDash([18, 12]);
  g.beginPath();
  g.arc(s / 2, s / 2, s * 0.42, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = C.mist;
  g.lineWidth = 14;
  g.lineCap = 'square';
  g.beginPath();
  g.moveTo(s * 0.36, s * 0.32);
  g.lineTo(s * 0.36, s * 0.68);
  g.moveTo(s * 0.64, s * 0.32);
  g.lineTo(s * 0.64, s * 0.68);
  g.moveTo(s * 0.36, s * 0.5);
  g.lineTo(s * 0.64, s * 0.5);
  g.stroke();
  return tex(c);
}

/** Lit shop sign / building sign with the display face. */
export function signTexture(text, fg = C.amber, bg = C.ink) {
  const w = 512;
  const h = 112;
  const c = makeCanvas(w, h);
  const paint = () => {
    const g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = fg;
    g.lineWidth = 6;
    g.strokeRect(9, 9, w - 18, h - 18);
    g.fillStyle = fg;
    g.font = '900 62px "QR Display", "Arial Narrow", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 3);
  };
  paint();
  const t = tex(c);
  // the display face may still be loading; repaint once it is ready
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      paint();
      t.needsUpdate = true;
    });
  }
  return t;
}

/** Job marker ring painted flat on the ground (dashed rim + soft fill). */
export function markerRingTexture(color) {
  const s = 256;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const r = s * 0.44;
  g.fillStyle = rgba(color, 0.16);
  g.beginPath();
  g.arc(s / 2, s / 2, r, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = color;
  g.lineWidth = 10;
  g.setLineDash([26, 18]);
  g.beginPath();
  g.arc(s / 2, s / 2, r, 0, Math.PI * 2);
  g.stroke();
  return tex(c);
}

/** Thin solid ring for pulses (player ring, marker pulse). */
export function ringTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  g.strokeStyle = '#ffffff';
  g.lineWidth = 7;
  g.beginPath();
  g.arc(s / 2, s / 2, s * 0.44, 0, Math.PI * 2);
  g.stroke();
  return tex(c);
}

/**
 * Cargo-tag pin face, painted with the 2D painter's own tag routine so the 3D
 * marker matches the HUD badges exactly.
 */
export function tagPinTexture(painter, color, icon) {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const size = 96;
  g.translate(s / 2, s / 2);
  // drop shadow toward the bottom-right
  g.save();
  g.translate(5, 6);
  painter.tagPath(g, size);
  g.fillStyle = rgba(C.ink, 0.45);
  g.fill();
  g.restore();
  painter.tagPath(g, size);
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = C.ink;
  g.stroke();
  g.save();
  g.clip();
  g.fillStyle = rgba(C.mist, 0.22);
  g.fillRect(-size / 2, -size / 2, size, size * 0.22);
  g.restore();
  const k = size / 48;
  g.fillStyle = C.ink;
  g.beginPath();
  g.arc((10.5 - 24) * k, (10.5 - 24) * k, 2.6 * k + 1.2, 0, Math.PI * 2);
  g.fill();
  painter.drawPinIcon(g, icon, 3, 3, 1.8);
  return tex(c, { mip: false });
}

/** Vertical sky gradient for the skydome (north sky glows faintly from the city). */
export function skyColors() {
  return {
    zenith: mix(C.ink, C.slate, 0.15),
    horizon: mix(C.slate, C.coral, 0.12),
    glow: mix(C.slate, C.amber, 0.22),
  };
}
