// Save data: versioned, validated, and backed by a pluggable storage adapter.
// Platforms that require their own storage (e.g. Playgama Bridge) pass an adapter
// to Game.init; everyone else uses localStorage with a safe in-memory fallback.

export const SAVE_KEY = 'quayside-rush.save.v1';

export const UPGRADES = {
  engine: { max: 5, base: 400, mult: 1.75 },
  grip: { max: 5, base: 350, mult: 1.75 },
  armor: { max: 5, base: 300, mult: 1.75 },
  cool: { max: 3, base: 600, mult: 2 },
};

export function upgradeCost(key, level) {
  const u = UPGRADES[key];
  return Math.round((u.base * Math.pow(u.mult, level)) / 50) * 50;
}

export const RANK_JOBS = [0, 3, 7, 12, 18, 26];

export function rankFor(jobs) {
  let r = 0;
  for (let k = 0; k < RANK_JOBS.length; k++) if (jobs >= RANK_JOBS[k]) r = k;
  return r;
}

export function defaultSave() {
  return {
    v: 1,
    cash: 0,
    jobs: 0,
    best: 0,
    totalEarned: 0,
    upgrades: { engine: 0, grip: 0, armor: 0, cool: 0 },
    settings: { music: true, sfx: true, touch: 'auto', radio: 0, map: 'rotate' },
    seenHowTo: false,
    storyStep: 0,
  };
}

const num = (v, d, lo = 0, hi = 1e12) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const bool = (v, d) => (typeof v === 'boolean' ? v : d);

/** Merge untrusted parsed data onto defaults, clamping every field. Never throws. */
export function sanitize(raw) {
  const d = defaultSave();
  if (!raw || typeof raw !== 'object') return d;
  d.cash = Math.floor(num(raw.cash, 0));
  d.jobs = Math.floor(num(raw.jobs, 0, 0, 1e6));
  d.best = Math.floor(num(raw.best, 0));
  d.totalEarned = Math.floor(num(raw.totalEarned, 0));
  d.storyStep = Math.floor(num(raw.storyStep, 0, 0, 10));
  d.seenHowTo = bool(raw.seenHowTo, false);
  const up = raw.upgrades && typeof raw.upgrades === 'object' ? raw.upgrades : {};
  for (const k of Object.keys(UPGRADES)) d.upgrades[k] = Math.floor(num(up[k], 0, 0, UPGRADES[k].max));
  const st = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  d.settings.music = bool(st.music, true);
  d.settings.sfx = bool(st.sfx, true);
  d.settings.touch = ['auto', 'on', 'off'].includes(st.touch) ? st.touch : 'auto';
  d.settings.radio = [0, 1, 2].includes(st.radio) ? st.radio : 0;
  d.settings.map = ['rotate', 'north'].includes(st.map) ? st.map : 'rotate';
  return d;
}

/** Default adapter: localStorage, falling back to memory if storage is blocked (e.g. sandboxed iframes). */
export function localStorageAdapter() {
  let memory = null;
  let ok = true;
  try {
    const probe = '__qr_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch (e) {
    ok = false;
  }
  return {
    load() {
      if (!ok) return Promise.resolve(memory);
      try {
        return Promise.resolve(window.localStorage.getItem(SAVE_KEY));
      } catch (e) {
        return Promise.resolve(memory);
      }
    },
    save(str) {
      memory = str;
      if (!ok) return Promise.resolve();
      try {
        window.localStorage.setItem(SAVE_KEY, str);
      } catch (e) {
        /* quota or privacy mode: keep the in-memory copy */
      }
      return Promise.resolve();
    },
  };
}

export class SaveStore {
  constructor(adapter) {
    this.adapter = adapter || localStorageAdapter();
    this.data = defaultSave();
    this.pending = null;
  }

  async load() {
    try {
      const str = await this.adapter.load();
      if (typeof str === 'string' && str.length) this.data = sanitize(JSON.parse(str));
      else if (str && typeof str === 'object') this.data = sanitize(str);
    } catch (e) {
      this.data = defaultSave();
    }
    return this.data;
  }

  /** Persist (coalesced so bursts of changes write once). */
  save() {
    if (this.pending) return;
    this.pending = setTimeout(() => {
      this.pending = null;
      this.flush();
    }, 120);
  }

  flush() {
    if (this.pending) {
      clearTimeout(this.pending);
      this.pending = null;
    }
    try {
      const p = this.adapter.save(JSON.stringify(this.data));
      if (p && p.catch) p.catch(() => {});
    } catch (e) {
      /* adapter failure must never break the game */
    }
  }

  reset() {
    const settings = this.data.settings;
    this.data = defaultSave();
    this.data.settings = settings;
    this.data.seenHowTo = true;
    this.flush();
  }
}
