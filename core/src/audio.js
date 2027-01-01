// All audio is synthesized with WebAudio at boot: no audio files to download,
// identical loudness across effects, and a music loop rendered offline so the
// loop point is sample-accurate (no seam, no click).

import { clamp } from './util.js';

const BPM = 96;
const BEAT = 60 / BPM;
const BARS = 8;
const LOOP = BARS * 4 * BEAT; // seconds

// A minor: Am - F - C - G (two bars each)
const CHORDS = [
  [57, 60, 64], // Am
  [53, 57, 60], // F
  [48, 52, 55], // C
  [55, 59, 62], // G
];
const BASS = [45, 41, 36, 43];
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// In-car radio. Station 0 is the game's own adaptive score; station 1 is a
// slower late-night track; station 2 switches the radio off.
export const STATIONS = ['Quay 97.1', 'Lowtide 88.4', null];
const LO_BPM = 78;
const LO_BEAT = 60 / LO_BPM;
const LO_LOOP = 8 * 4 * LO_BEAT;
// D minor ii-V-I-vi colour: Dm9 - G13 - Cmaj9 - A7(b9), two bars each
const LO_CHORDS = [
  [50, 53, 57, 60, 64],
  [43, 53, 57, 59, 64],
  [48, 52, 55, 59, 62],
  [45, 49, 55, 58, 61],
];
const LO_BASS = [38, 43, 36, 45];

export class Audio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.musicOn = true;
    this.sfxOn = true;
    this.externalMute = false; // platform-requested mute (has priority)
    this.suspended = false; // paused (tab hidden, ad, pause menu)
    this.intensity = 0; // 0 menu, 0.5 driving, 1 chase
    this.engine = null;
    this.listener = { x: 0, y: 0 };
    this.lastPlay = {};
    this.station = 0;
    this.inCar = false;
  }

  /** Advance to the next radio station; returns its name, or null when the radio is off. */
  nextStation() {
    this.setStation((this.station + 1) % STATIONS.length);
    return STATIONS[this.station];
  }

  setStation(i) {
    this.station = i;
    if (i === 1) this.renderLofi();
    this.applyStation();
  }

  /** Crossfade between the score, the late-night station and silence. */
  applyStation(instant) {
    if (!this.ready || !this.scoreBus) return;
    const t = this.ctx.currentTime;
    const st = this.inCar ? this.station : 0;
    const k = instant ? 0.01 : 0.35;
    this.scoreBus.gain.setTargetAtTime(st === 0 ? 1 : 0, t, k);
    this.lofiBus.gain.setTargetAtTime(st === 1 ? 0.9 : 0, t, k);
  }

  /** Create the context. Must be called from a user gesture on some browsers; safe to call repeatedly. */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC({ latencyHint: 'interactive' });
      } catch (e) {
        return;
      }
      this.build();
    }
    this.applySuspend();
  }

  build() {
    const ctx = this.ctx;
    this.out = ctx.createDynamicsCompressor();
    this.out.threshold.value = -10;
    this.out.knee.value = 8;
    this.out.ratio.value = 4;
    this.out.attack.value = 0.003;
    this.out.release.value = 0.2;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(this.out);
    this.out.connect(ctx.destination);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicOn ? 0.5 : 0;
    this.musicBus.connect(this.master);
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxOn ? 0.85 : 0;
    this.sfxBus.connect(this.master);

    // shared noise buffer
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this.buildLoops();
    this.renderMusic();
    this.ready = true;
    if (this.station === 1) this.renderLofi();
    this.applyStation(true);
    this.applyMute(true);
  }

  // ---------------------------------------------------------------- mute / pause
  setMusic(on) {
    this.musicOn = on;
    this.applyMute();
  }

  setSfx(on) {
    this.sfxOn = on;
    this.applyMute();
  }

  setExternalMute(m) {
    this.externalMute = !!m;
    this.applyMute();
  }

  applyMute(instant) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const muted = this.externalMute;
    const mus = muted || !this.musicOn ? 0 : 0.5;
    const sfx = muted || !this.sfxOn ? 0 : 0.85;
    const ramp = instant ? 0.001 : 0.015;
    for (const [node, v] of [
      [this.musicBus, mus],
      [this.sfxBus, sfx],
    ]) {
      node.gain.cancelScheduledValues(t);
      node.gain.setValueAtTime(node.gain.value, t);
      node.gain.linearRampToValueAtTime(v, t + ramp);
    }
  }

  setSuspended(s) {
    this.suspended = s;
    this.applySuspend();
  }

  applySuspend() {
    if (!this.ctx) return;
    if (this.suspended) {
      if (this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    } else if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
    }
  }

  // ---------------------------------------------------------------- continuous loops
  buildLoops() {
    const ctx = this.ctx;
    // engine: two detuned oscillators through a lowpass, plus filtered noise rumble
    const eg = ctx.createGain();
    eg.gain.value = 0;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 600;
    lp.Q.value = 2;
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    const o2 = ctx.createOscillator();
    o2.type = 'square';
    const g1 = ctx.createGain();
    g1.gain.value = 0.35;
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    o1.connect(g1).connect(lp);
    o2.connect(g2).connect(lp);
    lp.connect(eg).connect(this.sfxBus);
    o1.frequency.value = 40;
    o2.frequency.value = 20;
    o1.start();
    o2.start();
    this.engine = { gain: eg, lp, o1, o2, rpm: 0 };

    // tyre screech: band-passed noise
    const sn = ctx.createBufferSource();
    sn.buffer = this.noise;
    sn.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1700;
    bp.Q.value = 6;
    const sg = ctx.createGain();
    sg.gain.value = 0;
    sn.connect(bp).connect(sg).connect(this.sfxBus);
    sn.start();
    this.screech = { gain: sg, bp };

    // siren: a single oscillator swept between two tones
    const so = ctx.createOscillator();
    so.type = 'triangle';
    so.frequency.value = 700;
    const sf = ctx.createBiquadFilter();
    sf.type = 'lowpass';
    sf.frequency.value = 2400;
    const sgain = ctx.createGain();
    sgain.gain.value = 0;
    so.connect(sf).connect(sgain).connect(this.sfxBus);
    so.start();
    this.siren = { gain: sgain, osc: so, phase: 0 };
  }

  /** Per-frame update of continuous sounds. */
  update(dt, s) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    if (s.inCar !== this.inCar) {
      this.inCar = s.inCar;
      this.applyStation();
    }
    const e = this.engine;
    const target = s.inCar ? clamp(s.throttle, 0, 1) * 0.4 + s.speedFrac * 0.75 : 0;
    e.rpm += (target - e.rpm) * Math.min(1, dt * 6);
    // gear simulation: rpm drops at each gear threshold
    const gears = [0.25, 0.5, 0.75, 1.01];
    let g = 0;
    while (g < gears.length - 1 && s.speedFrac > gears[g]) g++;
    const lo = g === 0 ? 0 : gears[g - 1];
    const inGear = (s.speedFrac - lo) / (gears[g] - lo);
    const rpm = 0.25 + 0.75 * clamp(inGear * 0.7 + s.throttle * 0.15, 0, 1);
    const f = 32 + rpm * 70 + g * 6;
    e.o1.frequency.setTargetAtTime(f, t, 0.05);
    e.o2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
    e.lp.frequency.setTargetAtTime(320 + rpm * 900 + s.throttle * 300, t, 0.05);
    e.gain.gain.setTargetAtTime(s.inCar ? 0.06 + rpm * 0.07 : 0, t, 0.08);

    this.screech.gain.gain.setTargetAtTime(s.inCar ? clamp((s.slip - 120) / 300, 0, 1) * 0.09 : 0, t, 0.05);
    this.screech.bp.frequency.setTargetAtTime(1400 + s.speedFrac * 800, t, 0.1);

    // siren volume falls off with distance to the nearest unit
    const sd = s.sirenDist;
    const sv = sd < 1100 ? clamp(1 - sd / 1100, 0, 1) ** 1.5 * 0.085 : 0;
    this.siren.phase += dt;
    const tone = Math.sin(this.siren.phase * Math.PI * 1.3) > 0 ? 960 : 720;
    this.siren.osc.frequency.setTargetAtTime(tone, t, 0.03);
    this.siren.gain.gain.setTargetAtTime(sv, t, 0.15);

    // music intensity crossfade
    if (this.beatGain) {
      this.beatGain.gain.setTargetAtTime(this.intensity > 0.2 ? 0.75 + 0.25 * this.intensity : 0, t, 0.6);
      this.padGain.gain.setTargetAtTime(this.intensity > 0.8 ? 0.6 : 0.85, t, 0.6);
    }
  }

  silenceLoops() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.engine.gain.gain.setTargetAtTime(0, t, 0.03);
    this.screech.gain.gain.setTargetAtTime(0, t, 0.03);
    this.siren.gain.gain.setTargetAtTime(0, t, 0.03);
  }

  // ---------------------------------------------------------------- music
  /** Render `fn` twice into an offline context and keep the second pass, so tails wrap seamlessly. */
  renderLoop(loop, fn) {
    const rate = 44100;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return Promise.reject(new Error('no OfflineAudioContext'));
    const total = Math.ceil(loop * 2 * rate);
    const off = new OAC(2, total, rate);
    const bus = off.createGain();
    bus.connect(off.destination);
    const nb = off.createBuffer(1, rate, rate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < rate; i++) nd[i] = Math.random() * 2 - 1;
    for (let k = 0; k < 2; k++) fn(off, bus, k * loop, nb);
    return off.startRendering().then((buf) => {
      const start = Math.floor(loop * rate);
      const len = Math.floor(loop * rate);
      const out = this.ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) out.copyToChannel(buf.getChannelData(ch).subarray(start, start + len), ch);
      return out;
    });
  }

  renderLofi() {
    if (this.lofiRequested || !this.ready) return;
    this.lofiRequested = true;
    this.renderLoop(LO_LOOP, (ctx, bus, t0, nb) => this.writeLofi(ctx, bus, t0, nb))
      .then((buf) => {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.connect(this.lofiBus);
        src.start(this.ctx.currentTime + 0.05);
      })
      .catch(() => {
        this.lofiRequested = false;
      });
  }

  writeLofi(ctx, bus, t0, nb) {
    const keys = ctx.createGain();
    keys.gain.value = 0.11;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1500;
    keys.connect(lp).connect(bus);
    for (let c = 0; c < 4; c++) {
      const start = t0 + c * 8 * LO_BEAT;
      // electric-piano stabs: sine + soft triangle, pushed slightly behind the beat
      for (let hit = 0; hit < 4; hit++) {
        const at = start + [0, 2.5, 4, 6.5][hit] * LO_BEAT + 0.02;
        const dur = hit % 2 ? LO_BEAT * 1.2 : LO_BEAT * 2.2;
        for (const m of LO_CHORDS[c]) {
          for (const type of ['sine', 'triangle']) {
            const o = ctx.createOscillator();
            o.type = type;
            o.frequency.value = mtof(m + 12);
            const g = ctx.createGain();
            const v = type === 'sine' ? 0.2 : 0.07;
            g.gain.setValueAtTime(0, at);
            g.gain.linearRampToValueAtTime(v, at + 0.012);
            g.gain.exponentialRampToValueAtTime(v * 0.35, at + 0.25);
            g.gain.exponentialRampToValueAtTime(0.001, at + dur);
            o.connect(g).connect(keys);
            o.start(at);
            o.stop(at + dur + 0.05);
          }
        }
      }
      // round bass, root then fifth
      for (let b = 0; b < 8; b += 2) {
        const bt = start + b * LO_BEAT;
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = mtof(LO_BASS[c] + (b === 6 ? 7 : 0));
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, bt);
        g.gain.linearRampToValueAtTime(0.3, bt + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, bt + LO_BEAT * 1.8);
        o.connect(g).connect(bus);
        o.start(bt);
        o.stop(bt + LO_BEAT * 2);
      }
    }
    // dusty drums: soft kick on 1 and the "and" of 2, brushed snare on 2 and 4
    const beats = 32;
    for (let b = 0; b < beats; b++) {
      const t = t0 + b * LO_BEAT;
      for (const kt of b % 4 === 0 ? [t] : b % 4 === 1 ? [t + LO_BEAT * 0.5] : []) {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(110, kt);
        o.frequency.exponentialRampToValueAtTime(45, kt + 0.14);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, kt);
        g.gain.linearRampToValueAtTime(0.42, kt + 0.006);
        g.gain.exponentialRampToValueAtTime(0.001, kt + 0.3);
        o.connect(g).connect(bus);
        o.start(kt);
        o.stop(kt + 0.32);
      }
      if (b % 2 === 1) {
        const n = ctx.createBufferSource();
        n.buffer = nb;
        const f = ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = 2600;
        f.Q.value = 0.6;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.16, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        n.connect(f).connect(g).connect(bus);
        n.start(t, (b * 0.017) % 0.5);
        n.stop(t + 0.3);
      }
      // swung shaker
      for (const sw of [0, 0.58]) {
        const ht = t + sw * LO_BEAT;
        const n = ctx.createBufferSource();
        n.buffer = nb;
        const f = ctx.createBiquadFilter();
        f.type = 'highpass';
        f.frequency.value = 6500;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, ht);
        g.gain.linearRampToValueAtTime(sw ? 0.045 : 0.03, ht + 0.004);
        g.gain.exponentialRampToValueAtTime(0.001, ht + 0.06);
        n.connect(f).connect(g).connect(bus);
        n.start(ht, ((b * 2) * 0.031) % 0.5);
        n.stop(ht + 0.07);
      }
    }
    // vinyl crackle bed
    const cr = ctx.createBufferSource();
    cr.buffer = nb;
    cr.loop = true;
    const cf = ctx.createBiquadFilter();
    cf.type = 'highpass';
    cf.frequency.value = 3000;
    const cg = ctx.createGain();
    cg.gain.value = 0.012;
    cr.connect(cf).connect(cg).connect(bus);
    cr.start(t0);
    cr.stop(t0 + LO_LOOP);
  }

  renderMusic() {
    const rate = 44100;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return;
    this.scoreBus = this.ctx.createGain();
    this.lofiBus = this.ctx.createGain();
    this.lofiBus.gain.value = 0;
    this.scoreBus.connect(this.musicBus);
    this.lofiBus.connect(this.musicBus);
    // render two loops; keep the second so release tails from loop 1 wrap into its start
    const total = Math.ceil(LOOP * 2 * rate);
    const renderStem = (fn) => {
      const off = new OAC(2, total, rate);
      const bus = off.createGain();
      bus.gain.value = 1;
      bus.connect(off.destination);
      const nb = off.createBuffer(1, rate, rate);
      const nd = nb.getChannelData(0);
      for (let i = 0; i < rate; i++) nd[i] = Math.random() * 2 - 1;
      for (let loop = 0; loop < 2; loop++) fn(off, bus, loop * LOOP, nb);
      return off.startRendering().then((buf) => {
        const start = Math.floor(LOOP * rate);
        const len = Math.floor(LOOP * rate);
        const out = this.ctx.createBuffer(2, len, this.ctx.sampleRate === rate ? rate : rate);
        for (let ch = 0; ch < 2; ch++) out.copyToChannel(buf.getChannelData(ch).subarray(start, start + len), ch);
        return out;
      });
    };
    const pad = renderStem((ctx, bus, t0) => this.writePad(ctx, bus, t0));
    const beat = renderStem((ctx, bus, t0, nb) => this.writeBeat(ctx, bus, t0, nb));
    Promise.all([pad, beat])
      .then(([p, b]) => {
        const start = this.ctx.currentTime + 0.05;
        this.padGain = this.ctx.createGain();
        this.padGain.gain.value = 0.85;
        this.beatGain = this.ctx.createGain();
        this.beatGain.gain.value = 0;
        this.padGain.connect(this.scoreBus);
        this.beatGain.connect(this.scoreBus);
        for (const [buf, gain] of [
          [p, this.padGain],
          [b, this.beatGain],
        ]) {
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          src.connect(gain);
          src.start(start);
        }
      })
      .catch(() => {});
  }

  writePad(ctx, bus, t0) {
    // warm pad: detuned saws through a slow lowpass, plus a soft arpeggio
    const padBus = ctx.createGain();
    padBus.gain.value = 0.16;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1100;
    lp.Q.value = 0.7;
    padBus.connect(lp).connect(bus);
    for (let c = 0; c < 4; c++) {
      const start = t0 + c * 8 * BEAT;
      const dur = 8 * BEAT;
      for (const m of CHORDS[c]) {
        for (const det of [-7, 7]) {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.value = mtof(m);
          o.detune.value = det;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0, start);
          g.gain.linearRampToValueAtTime(0.22, start + 0.6);
          g.gain.setValueAtTime(0.22, start + dur - 0.5);
          g.gain.linearRampToValueAtTime(0, start + dur + 0.25);
          o.connect(g).connect(padBus);
          o.start(start);
          o.stop(start + dur + 0.3);
        }
      }
      // bass: soft sine on beats 1 and 3, with octave on the "and" of 4
      for (let b = 0; b < 8; b++) {
        const bt = start + b * BEAT;
        const note = b % 4 === 3 ? BASS[c] + 12 : BASS[c];
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = mtof(note);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, bt);
        g.gain.linearRampToValueAtTime(0.32, bt + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, bt + BEAT * 0.9);
        o.connect(g).connect(bus);
        o.start(bt);
        o.stop(bt + BEAT);
      }
      // arpeggio in 8ths: chord tones up an octave
      for (let k = 0; k < 16; k++) {
        const at = start + k * BEAT * 0.5;
        const tones = CHORDS[c];
        const m = tones[k % 3] + 12 + (k % 6 === 5 ? 12 : 0);
        const o = ctx.createOscillator();
        o.type = 'square';
        o.frequency.value = mtof(m);
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 1800;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(0.035, at + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, at + BEAT * 0.45);
        o.connect(f).connect(g).connect(bus);
        o.start(at);
        o.stop(at + BEAT * 0.5);
      }
    }
  }

  writeBeat(ctx, bus, t0, nb) {
    const beats = BARS * 4;
    for (let b = 0; b < beats; b++) {
      const t = t0 + b * BEAT;
      // kick on every beat
      {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(140, t);
        o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.55, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        o.connect(g).connect(bus);
        o.start(t);
        o.stop(t + 0.35);
      }
      // snare/clap on 2 and 4
      if (b % 2 === 1) {
        const n = ctx.createBufferSource();
        n.buffer = nb;
        const f = ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = 1900;
        f.Q.value = 0.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.32, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        n.connect(f).connect(g).connect(bus);
        n.start(t, (b * 0.013) % 0.5);
        n.stop(t + 0.22);
      }
      // closed hats on 8ths
      for (let h = 0; h < 2; h++) {
        const ht = t + h * BEAT * 0.5;
        const n = ctx.createBufferSource();
        n.buffer = nb;
        const f = ctx.createBiquadFilter();
        f.type = 'highpass';
        f.frequency.value = 7000;
        const g = ctx.createGain();
        const v = h === 1 ? 0.11 : 0.06;
        g.gain.setValueAtTime(0.0001, ht);
        g.gain.linearRampToValueAtTime(v, ht + 0.002);
        g.gain.exponentialRampToValueAtTime(0.001, ht + 0.05);
        n.connect(f).connect(g).connect(bus);
        n.start(ht, ((b * 2 + h) * 0.021) % 0.5);
        n.stop(ht + 0.06);
      }
      // driving bass pulse in 16ths
      const c = Math.floor(b / 8) % 4;
      for (let s = 0; s < 4; s++) {
        if (s === 0) continue; // leave room for the kick
        const st = t + s * BEAT * 0.25;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = mtof(BASS[c] + 12);
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 520;
        f.Q.value = 3;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.12, st + 0.005);
        g.gain.exponentialRampToValueAtTime(0.001, st + BEAT * 0.22);
        o.connect(f).connect(g).connect(bus);
        o.start(st);
        o.stop(st + BEAT * 0.25);
      }
    }
  }

  // ---------------------------------------------------------------- one-shots
  canPlay(key, gap) {
    const now = performance.now();
    if (this.lastPlay[key] && now - this.lastPlay[key] < gap) return false;
    this.lastPlay[key] = now;
    return true;
  }

  attenuation(x, y) {
    if (x === undefined) return 1;
    const d = Math.hypot(x - this.listener.x, y - this.listener.y);
    return clamp(1 - d / 900, 0, 1);
  }

  tone(type, f0, f1, dur, vol, delay = 0, filter) {
    if (!this.ready || this.suspended) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filter;
      node = o.connect(f);
    }
    node.connect(g).connect(this.sfxBus);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  noiseHit(freq, q, dur, vol, type = 'bandpass', delay = 0) {
    if (!this.ready || this.suspended) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(this.sfxBus);
    n.start(t, Math.random() * 1.5);
    n.stop(t + dur + 0.02);
  }

  hover() {
    if (this.canPlay('hover', 60)) this.tone('sine', 1300, 1500, 0.05, 0.05);
  }

  click() {
    if (!this.canPlay('click', 40)) return;
    this.tone('triangle', 720, 980, 0.07, 0.16);
    this.noiseHit(4200, 1, 0.03, 0.05);
  }

  back() {
    if (this.canPlay('back', 40)) this.tone('triangle', 820, 560, 0.08, 0.14);
  }

  denied() {
    if (!this.canPlay('denied', 120)) return;
    this.tone('square', 220, 180, 0.12, 0.08, 0, 1200);
    this.tone('square', 180, 150, 0.14, 0.08, 0.1, 1200);
  }

  cash(amount = 1) {
    if (!this.canPlay('cash', 70)) return;
    const notes = amount > 1 ? [1046, 1318, 1568, 2093] : [1318, 1760];
    notes.forEach((f, i) => this.tone('square', f, f, 0.11, 0.06, i * 0.055, 3200));
  }

  pickup() {
    if (!this.canPlay('pickup', 100)) return;
    [659, 880, 1174].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.14, i * 0.07));
  }

  success() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone('triangle', f, f, 0.32, 0.13, i * 0.08));
    this.tone('sine', 262, 262, 0.7, 0.12, 0.05);
  }

  rankUp() {
    [784, 988, 1175, 1568].forEach((f, i) => this.tone('square', f, f, 0.22, 0.07, 0.5 + i * 0.09, 2600));
  }

  fail() {
    [392, 330, 262].forEach((f, i) => this.tone('triangle', f, f * 0.97, 0.3, 0.14, i * 0.16));
    this.tone('sine', 98, 70, 0.8, 0.14, 0.3);
  }

  crash(strength, x, y) {
    const att = this.attenuation(x, y);
    if (att <= 0.02 || !this.canPlay('crash', 90)) return;
    const v = clamp(strength, 0.15, 1) * att;
    this.noiseHit(900, 0.6, 0.18 + v * 0.25, 0.34 * v, 'lowpass');
    this.tone('sine', 120, 45, 0.25, 0.32 * v);
    if (v > 0.5) this.noiseHit(3500, 2, 0.25, 0.1 * v, 'bandpass', 0.02);
  }

  thud(x, y) {
    const att = this.attenuation(x, y);
    if (att <= 0.02 || !this.canPlay('thud', 120)) return;
    this.tone('sine', 180, 70, 0.16, 0.22 * att);
    this.noiseHit(500, 1, 0.1, 0.12 * att, 'lowpass');
  }

  horn(x, y, vol = 1) {
    const att = this.attenuation(x, y) * vol;
    if (att <= 0.02 || !this.canPlay('horn' + Math.round(x || 0), 300)) return;
    this.tone('square', 392, 392, 0.32, 0.05 * att, 0, 1500);
    this.tone('square', 494, 494, 0.32, 0.045 * att, 0, 1500);
  }

  playerHorn() {
    if (!this.canPlay('phorn', 250)) return;
    this.tone('sawtooth', 349, 349, 0.36, 0.06, 0, 1400);
    this.tone('sawtooth', 440, 440, 0.36, 0.055, 0, 1400);
  }

  door() {
    if (!this.canPlay('door', 150)) return;
    this.noiseHit(1200, 1.5, 0.05, 0.16);
    this.tone('sine', 160, 90, 0.12, 0.2, 0.03);
  }

  whoosh() {
    if (!this.canPlay('whoosh', 200)) return;
    this.noiseHit(1800, 1.2, 0.3, 0.12, 'bandpass');
    this.tone('sine', 900, 1400, 0.12, 0.05, 0.02);
  }

  tick(urgent) {
    if (!this.canPlay('tick', 200)) return;
    this.tone('square', urgent ? 1760 : 1320, urgent ? 1760 : 1320, 0.05, 0.05, 0, 3000);
  }

  heatUp() {
    if (!this.canPlay('heatup', 400)) return;
    this.tone('sawtooth', 523, 523, 0.12, 0.06, 0, 2000);
    this.tone('sawtooth', 659, 659, 0.16, 0.06, 0.11, 2000);
  }

  heatLost() {
    if (!this.canPlay('heatlost', 400)) return;
    [880, 740, 587].forEach((f, i) => this.tone('triangle', f, f, 0.2, 0.1, i * 0.08));
  }

  bustedHit() {
    this.tone('square', 196, 196, 0.25, 0.08, 0, 900);
    this.tone('square', 147, 147, 0.5, 0.08, 0.22, 900);
  }
}
