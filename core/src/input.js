// Keyboard, gamepad and touch input merged into one control state.

import { clamp } from './util.js';

const KEYMAP = {
  KeyW: 'up', ArrowUp: 'up',
  KeyS: 'down', ArrowDown: 'down',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  Space: 'handbrake',
  ShiftLeft: 'handbrake', ShiftRight: 'handbrake',
  KeyE: 'enter', KeyF: 'enter',
  KeyH: 'horn', KeyQ: 'horn',
  Escape: 'pause', KeyP: 'pause',
  KeyT: 'radio', KeyR: 'recover',
};

export class Input {
  constructor(root) {
    this.root = root;
    this.keys = new Set();
    this.pressed = new Set(); // edge-triggered actions this frame
    this.touch = { active: false, stickX: 0, stickY: 0, mag: 0, gas: false, brake: false, drift: false };
    this.lastDevice = 'keyboard';
    this.enabled = true;
    this.listeners = [];
    this.pad = { prev: {} };
    this.onAnyInput = null;

    this.on(window, 'keydown', (e) => {
      const a = KEYMAP[e.code];
      if (!a || e.defaultPrevented) return;
      // keep the page from scrolling inside the portal iframe
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      if (!this.enabled) return;
      if (!e.repeat) this.pressed.add(a);
      this.keys.add(a);
      this.lastDevice = 'keyboard';
      this.onAnyInput && this.onAnyInput('keyboard');
    });
    this.on(window, 'keyup', (e) => {
      const a = KEYMAP[e.code];
      if (a) this.keys.delete(a);
    });
    this.on(window, 'blur', () => this.clear());
  }

  on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    this.listeners.push(() => target.removeEventListener(type, fn, opts));
  }

  clear() {
    this.keys.clear();
    this.pressed.clear();
    this.touch.gas = this.touch.brake = this.touch.drift = false;
    this.touch.stickX = this.touch.stickY = this.touch.mag = 0;
  }

  /** Called by the touch UI. */
  press(action) {
    if (!this.enabled) return;
    this.pressed.add(action);
    this.lastDevice = 'touch';
  }

  consume(action) {
    if (this.pressed.has(action)) {
      this.pressed.delete(action);
      return true;
    }
    return false;
  }

  endFrame() {
    this.pressed.clear();
  }

  pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (const p of pads) if (p && p.connected) { gp = p; break; }
    if (!gp) return null;
    const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
    const b = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
    const val = (i) => (gp.buttons[i] ? gp.buttons[i].value : 0);
    const state = {
      x: dz(gp.axes[0] || 0),
      y: dz(gp.axes[1] || 0),
      gas: Math.max(val(7), b(0) ? 1 : 0),
      brake: Math.max(val(6), b(2) ? 1 : 0),
      handbrake: b(1) || b(5),
    };
    const edges = { enter: b(3), horn: b(4), pause: b(9), radio: b(8), recover: b(13) };
    for (const k in edges) {
      if (edges[k] && !this.pad.prev[k]) this.pressed.add(k);
      this.pad.prev[k] = edges[k];
    }
    if (state.x || state.y || state.gas || state.brake || state.handbrake) this.lastDevice = 'gamepad';
    return state;
  }

  /** Merge everything into a control snapshot. */
  read() {
    const k = this.keys;
    const gp = this.pollGamepad();
    let mx = (k.has('right') ? 1 : 0) - (k.has('left') ? 1 : 0);
    let my = (k.has('down') ? 1 : 0) - (k.has('up') ? 1 : 0);
    let throttle = (k.has('up') ? 1 : 0) - (k.has('down') ? 1 : 0);
    let steer = mx;
    let handbrake = k.has('handbrake');
    let absolute = null; // touch stick: desired heading + magnitude
    if (gp) {
      if (gp.x) { mx = gp.x; steer = gp.x; }
      if (gp.y) my = gp.y;
      if (gp.gas || gp.brake) throttle = gp.gas - gp.brake;
      handbrake = handbrake || gp.handbrake;
    }
    const t = this.touch;
    if (t.active) {
      if (t.mag > 0.12) {
        mx = t.stickX;
        my = t.stickY;
        absolute = { angle: Math.atan2(t.stickY, t.stickX), mag: t.mag };
      }
      if (t.gas) throttle = 1;
      if (t.brake) throttle = -1;
      handbrake = handbrake || t.drift;
    }
    const ml = Math.hypot(mx, my);
    if (ml > 1) { mx /= ml; my /= ml; }
    return { mx, my, throttle: clamp(throttle, -1, 1), steer: clamp(steer, -1, 1), handbrake, absolute };
  }

  destroy() {
    for (const off of this.listeners) off();
    this.listeners.length = 0;
  }
}
