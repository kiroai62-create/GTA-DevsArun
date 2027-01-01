// DOM UI: loading screen, menus, HUD, dialogs and touch controls.

import css from './ui.css';
import { icon, tag } from './icons.js';
import { t, getLanguage } from './i18n.js';
import { UPGRADES, upgradeCost, RANK_JOBS } from './save.js';
import { formatCash, formatTime, clamp } from './util.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function el(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

const LOGO = `<div class="logo" aria-label="Quayside Rush"><span class="l1">QUAYSIDE</span><span class="l2">RUSH</span><span class="route"><i></i><b></b></span></div>`;

export class UI {
  constructor(game, container) {
    this.g = game;
    this.container = container;
    this.stack = []; // open dialog names (top = last)
    this.hudCache = {};
    this.toastTimers = [];
    this.isTouch = false;
    if (!document.getElementById('qr-style')) {
      const style = document.createElement('style');
      style.id = 'qr-style';
      style.textContent = css;
      document.head.appendChild(style);
    }
    const root = el('<div class="qr-root" role="application"></div>');
    this.root = root;
    container.appendChild(root);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    this.canvas = el('<canvas class="qr-view"></canvas>');
    root.appendChild(this.canvas);
    this.buildLoading();
    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(container);
    window.addEventListener('resize', () => this.resize());
    // detect touch from the first real interaction, not just capability
    root.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') this.setTouch(true);
      else if (e.pointerType === 'mouse') this.setTouch(false);
    });
    window.addEventListener('keydown', (e) => this.onKey(e));
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) this.setTouch(true);
  }

  // ------------------------------------------------------------ fonts
  async loadFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const sample = 'QUAYSIDE RUSH $0123 Прогрев';
    const loads = [
      document.fonts.load(`800 1em "QR Display"`, sample),
      document.fonts.load(`900 1em "QR Display"`, sample),
      document.fonts.load(`400 1em "QR Text"`, sample),
      document.fonts.load(`700 1em "QR Text"`, sample),
    ];
    // never let a slow font request hold the game hostage
    await Promise.race([Promise.all(loads).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
  }

  // ------------------------------------------------------------ loading
  buildLoading() {
    const tip = t(`tip${Math.floor(Math.random() * 4)}`);
    this.loading = el(`<div class="screen loading is-open" aria-live="polite">
      ${LOGO}
      <div class="load-box">
        <div class="load-bar"><div class="load-fill"></div></div>
        <div class="load-meta xs"><span class="load-label">${esc(t('loading'))}</span><span class="load-pct">0%</span></div>
      </div>
      <div class="load-tip xs">${esc(tip)}</div>
    </div>`);
    this.root.appendChild(this.loading);
  }

  setLoading(p) {
    const v = Math.round(clamp(p, 0, 100));
    this.loading.querySelector('.load-fill').style.width = v + '%';
    this.loading.querySelector('.load-pct').textContent = v + '%';
  }

  /** Re-render text that was created before the language was known. */
  applyLanguage() {
    this.loading.querySelector('.load-label').textContent = t('loading');
    this.loading.querySelector('.load-tip').textContent = t(`tip${Math.floor(Math.random() * 4)}`);
    this.buildAll();
  }

  // ------------------------------------------------------------ build all screens
  buildAll() {
    if (this.built) return;
    this.built = true;
    this.buildHud();
    this.buildTouch();
    this.buildMenu();
    this.dialogs = {};
    this.root.appendChild((this.dialogs.pause = this.buildPause()));
    this.root.appendChild((this.dialogs.settings = this.buildSettings()));
    this.root.appendChild((this.dialogs.howto = this.buildHowTo()));
    this.root.appendChild((this.dialogs.workshop = this.buildWorkshop()));
    this.root.appendChild((this.dialogs.result = el('<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog"></div></div>')));
    this.root.appendChild((this.dialogs.confirm = el('<div class="screen modal" role="alertdialog" aria-modal="true"><div class="panel dialog"></div></div>')));
    this.root.appendChild(this.loading); // keep loading on top until it fades
    this.wireSounds(this.root);
  }

  wireSounds(scope) {
    scope.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = e.target.closest && e.target.closest('.btn, .switch, .seg button');
      if (b && !b.disabled) this.g.audio.hover();
    }, true);
  }

  btn(label, ico, cls = '', attrs = '') {
    return `<button type="button" class="btn ${cls}" ${attrs}>${ico ? icon(ico) : ''}<span>${esc(label)}</span></button>`;
  }

  bind(root, sel, fn, sound = 'click') {
    const node = root.querySelector(sel);
    if (!node) return;
    node.addEventListener('click', (e) => {
      if (node.disabled || node.classList.contains('is-loading')) return;
      this.g.audio.unlock();
      if (sound === 'click') this.g.audio.click();
      else if (sound === 'back') this.g.audio.back();
      fn(e);
      if (this.g.state === 'playing' && !this.stack.length) this.blurFocus();
    });
  }

  // ------------------------------------------------------------ menu
  buildMenu() {
    this.menu = el(`<div class="screen menu">
      <div class="menu-col">
        ${LOGO}
        <p class="menu-tag">${esc(t('tagline'))}</p>
        <div class="menu-actions">
          ${this.btn(t('play'), 'play', 'btn-primary btn-lg pulse', 'data-a="play"')}
          <div class="sub">
            ${this.btn(t('workshop'), 'wrench', '', 'data-a="workshop"')}
            ${this.btn(t('howToPlay'), 'help', '', 'data-a="howto"')}
            ${this.btn(t('settings'), 'gear', '', 'data-a="settings"')}
          </div>
        </div>
      </div>
      <div class="panel menu-stats">
        <div class="stat"><span class="lbl">${esc(t('cash'))}</span><b class="amber" data-s="cash"></b></div>
        <div class="stat"><span class="lbl">${esc(t('jobs'))}</span><b data-s="jobs"></b></div>
        <div class="stat wide"><span class="lbl">${esc(t('rank'))}</span><b class="teal" data-s="rank"></b><div class="rankbar"><i data-s="rankbar"></i></div></div>
        <div class="stat wide"><span class="lbl">${esc(t('bestRun'))}</span><b data-s="best"></b></div>
      </div>
    </div>`);
    this.root.appendChild(this.menu);
    this.bind(this.menu, '[data-a="play"]', () => this.g.play());
    this.bind(this.menu, '[data-a="workshop"]', () => this.showWorkshop());
    this.bind(this.menu, '[data-a="howto"]', () => this.open('howto'));
    this.bind(this.menu, '[data-a="settings"]', () => this.open('settings'));
  }

  showMenu() {
    this.closeAll();
    this.hideResult();
    const d = this.g.save.data;
    const play = this.menu.querySelector('[data-a="play"] span');
    play.textContent = d.jobs > 0 ? t('continue') : t('play');
    this.menu.querySelector('[data-s="cash"]').textContent = formatCash(d.cash);
    this.menu.querySelector('[data-s="jobs"]').textContent = String(d.jobs);
    const r = this.g.rank();
    this.menu.querySelector('[data-s="rank"]').textContent = `${r + 1} · ${t('rank' + r)}`;
    this.menu.querySelector('[data-s="rankbar"]').style.width = Math.round(this.g.rankProgress() * 100) + '%';
    this.menu.querySelector('[data-s="best"]').textContent = formatCash(d.best);
    this.showHud(false);
    if (this.loading.classList.contains('is-open')) {
      // fade the loader out fully before the title screen fades in
      this.loading.classList.remove('is-open');
      setTimeout(() => this.menu.classList.add('is-open'), 300);
    } else this.menu.classList.add('is-open');
  }

  hideMenu() {
    this.menu.classList.remove('is-open');
  }

  // ------------------------------------------------------------ HUD
  buildHud() {
    this.hud = el(`<div class="hud" aria-hidden="true">
      <div class="hud-tl">
        <div class="pill cash">${icon('cash')}<span data-h="cash">$0</span></div>
        <div class="rankchip">${icon('rank')}<span>${esc(t('rank'))}</span><b data-h="rank"></b></div>
        <div class="panel juno">${tag('phone', 'solid')}<p data-h="juno"></p></div>
      </div>
      <div class="panel jobcard" data-h="jobcard">
        <div class="jico" data-h="jico"></div>
        <div class="jtxt">
          <div class="jtitle" data-h="jtitle"></div>
          <div class="jobj" data-h="jobj"></div>
          <div class="comfort" data-h="comfort" hidden><span>${esc(t('comfort'))}</span><div class="bar"><i data-h="comfortbar"></i></div></div>
        </div>
        <div class="timer" data-h="timer">0:00</div>
      </div>
      <div class="hud-tr">
        <div class="pill heat" data-h="heat">
          <div class="heatbar" data-h="stars" aria-label="${esc(t('heat'))}">${icon('beacon')}<div class="segs">${'<i></i>'.repeat(5)}</div></div>
          <div class="hlabel" data-h="hlabel" hidden><span data-h="htext"></span><div class="hbar" data-h="hbar"><i data-h="hfill"></i></div></div>
        </div>
        <button type="button" class="btn icon-btn pe" data-a="pause" aria-label="${esc(t('paused'))}">${icon('pause')}</button>
      </div>
      <div class="hud-bl">
        <canvas class="minimap" data-h="minimap"></canvas>
        <div class="carhp" data-h="carhp">${icon('car')}<div class="bar"><i data-h="hpbar"></i></div></div>
      </div>
      <div class="hud-br"><div class="speed"><span data-h="speed">0</span><small>KM/H</small></div></div>
      <div class="panel prompt pe" data-h="prompt" role="button" tabindex="-1"><span class="kbd" data-h="pkey">E</span><span data-h="ptext"></span></div>
      <div class="toasts" data-h="toasts"></div>
      <div class="panel hint" data-h="hint">
        <div class="hk kb"><span class="kbd dark">W</span><span class="kbd dark">A</span><span class="kbd dark">S</span><span class="kbd dark">D</span>${esc(t('ctlDrive'))}</div>
        <div class="hk kb"><span class="kbd dark">Space</span>${esc(t('ctlHandbrake'))}</div>
        <div class="hk kb"><span class="kbd dark">E</span>${esc(t('ctlEnter'))}</div>
        <div class="hk tc">${icon('touch')}${esc(t('ctlStick'))}</div>
        <div class="hk tc">${icon('drift')}${esc(t('ctlPedals'))}</div>
        <button type="button" class="btn icon-btn pe" data-a="hint-x" aria-label="${esc(t('gotIt'))}">${icon('close')}</button>
      </div>
    </div>`);
    this.root.appendChild(this.hud);
    const q = (k) => this.hud.querySelector(`[data-h="${k}"]`);
    this.h = {};
    for (const k of ['cash', 'rank', 'juno', 'jobcard', 'jico', 'jtitle', 'jobj', 'comfort', 'comfortbar', 'timer', 'heat', 'stars', 'hlabel', 'htext', 'hbar', 'hfill', 'minimap', 'carhp', 'hpbar', 'speed', 'prompt', 'pkey', 'ptext', 'toasts', 'hint']) this.h[k] = q(k);
    this.h.starIcons = Array.from(this.h.stars.querySelectorAll('.segs i'));
    this.h.junoCard = this.hud.querySelector('.juno');
    this.h.cashPill = this.hud.querySelector('.cash');
    this.mctx = this.h.minimap.getContext('2d');
    this.bind(this.hud, '[data-a="pause"]', () => this.openPause());
    this.bind(this.hud, '[data-a="hint-x"]', () => this.hideQuickHint());
    // the interaction prompt doubles as a button on touch screens
    this.h.prompt.addEventListener('pointerdown', (e) => {
      if (!this.interactKind) return;
      e.preventDefault();
      this.g.input.press(this.interactKind === 'recoverCar' ? 'recover' : 'enter');
    });
  }

  showHud(on) {
    this.hud.classList.toggle('is-on', on);
    this.touchUi.classList.toggle('is-on', on);
    if (!on) {
      this.hideQuickHint();
      this.h.junoCard.classList.remove('is-on');
      this.toast(null);
    }
  }

  onJobStart(job) {
    this.blurFocus();
    this.h.jtitle.textContent = job.title;
    this.h.jico.innerHTML = tag(job.icon, job.type === 'hot' ? 'coral' : '');
    this.h.comfort.hidden = job.type !== 'fare';
    this.hudCache = {};
  }

  onFreeRoam() {
    this.blurFocus();
    this.h.jtitle.textContent = t('freeRoamTitle');
    this.h.jico.innerHTML = tag('roam', '');
    this.h.comfort.hidden = true;
    this.hudCache = {};
    this.h.timer.textContent = '';
    this.h.timer.classList.remove('low');
  }

  setObjective(text, color) {
    if (this.hudCache.obj === text) return;
    this.hudCache.obj = text;
    this.h.jobj.textContent = text;
    this.h.jobj.classList.toggle('coral', color === '#ff4d6a');
  }

  junoMessage(text) {
    this.h.juno.textContent = text;
    this.h.junoCard.classList.add('is-on');
    clearTimeout(this.junoTimer);
    this.junoTimer = setTimeout(() => this.h.junoCard.classList.remove('is-on'), 6000);
  }

  bumpCash() {
    const p = this.h.cashPill;
    p.classList.remove('bump');
    void p.offsetWidth;
    p.classList.add('bump');
  }

  bumpHeat() {
    const p = this.h.heat;
    p.classList.remove('bump');
    void p.offsetWidth;
    p.classList.add('bump');
  }

  toast(text, kind = '', dur = 1.8) {
    const box = this.h.toasts;
    if (text === null) {
      box.innerHTML = '';
      return;
    }
    while (box.children.length >= 2) box.firstElementChild.remove();
    const n = el(`<div class="toast ${kind}"></div>`);
    n.textContent = text;
    box.appendChild(n);
    setTimeout(() => n.classList.add('out'), dur * 1000);
    setTimeout(() => n.remove(), dur * 1000 + 350);
  }

  setInteract(kind) {
    const on = !!kind;
    this.interactKind = kind;
    this.h.prompt.classList.toggle('is-on', on);
    this.h.prompt.classList.toggle('recover', kind === 'recoverCar');
    if (on) {
      this.h.ptext.textContent = t(kind);
      this.h.pkey.textContent = kind === 'recoverCar' ? 'R' : 'E';
    }
    if (this.carBtn) {
      this.carBtn.classList.toggle('is-hot', kind === 'enterCar' || kind === 'stealCar');
      this.carBtn.style.opacity = on ? '1' : '.35';
    }
  }

  showQuickHint() {
    this.h.hint.classList.add('is-on');
    clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => this.hideQuickHint(), 14000);
  }

  hideQuickHint() {
    this.h.hint.classList.remove('is-on');
  }

  onAnyInput() {}

  update(dt) {
    if (!this.built) return;
    const g = this.g;
    const c = this.hudCache;
    const set = (k, v, fn) => {
      if (c[k] !== v) {
        c[k] = v;
        fn(v);
      }
    };
    if (g.state === 'playing' || g.state === 'result') {
      const d = g.save.data;
      set('cash', d.cash, (v) => (this.h.cash.textContent = formatCash(v)));
      const r = g.rank();
      set('rank', r, (v) => (this.h.rank.textContent = `${v + 1} · ${t('rank' + v)}`));
      const job = g.jobs.current();
      if (job) {
        const secs = Math.ceil(job.time);
        set('timer', secs, (v) => {
          this.h.timer.textContent = formatTime(v);
          this.h.timer.classList.toggle('low', v <= 10);
        });
        if (job.type === 'fare') set('comfort', Math.round(job.comfort * 100), (v) => {
          this.h.comfortbar.style.width = v + '%';
          this.h.comfortbar.style.backgroundColor = v < 35 ? '#ff4d6a' : v < 65 ? '#ffb547' : '#3ad1c3';
        });
      }
      const hs = g.heat;
      set('stars', hs.stars, (v) => {
        this.h.starIcons.forEach((s, i) => s.classList.toggle('on', i < v));
        this.h.stars.classList.toggle('on', v > 0);
      });
      let label = '';
      let frac = 0;
      let bust = false;
      if (hs.stars > 0) {
        if (hs.bust > 0.05) {
          label = t('busting');
          frac = hs.bust;
          bust = true;
        } else if (!hs.seen) {
          label = t('evading');
          frac = clamp(hs.evade / hs.evadeNeeded, 0, 1);
        }
      }
      set('hlabel', label, (v) => {
        this.h.hlabel.hidden = !v;
        this.h.htext.textContent = v;
      });
      set('hbust', bust, (v) => this.h.hbar.classList.toggle('bust', v));
      set('hfrac', Math.round(frac * 50), (v) => (this.h.hfill.style.width = v * 2 + '%'));
      const car = g.player.car;
      const hp = car ? Math.round(car.healthFrac * 100) : -1;
      set('hp', hp, (v) => {
        this.h.carhp.style.visibility = v < 0 ? 'hidden' : 'visible';
        this.h.hpbar.style.width = Math.max(0, v) + '%';
        this.h.carhp.classList.toggle('low', v >= 0 && v < 30);
      });
      set('speed', car ? Math.round(car.speed * 0.36) : 0, (v) => (this.h.speed.textContent = String(v)));
      if (g.frameCount % 2 === 0) this.drawMinimap();
    }
  }

  drawMinimap() {
    const cv = this.h.minimap;
    const size = cv.clientWidth || 140;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(size * dpr)) {
      cv.width = Math.round(size * dpr);
      cv.height = Math.round(size * dpr);
    }
    this.g.renderer.drawMinimap(this.mctx, size, this.g);
  }

  // ------------------------------------------------------------ touch controls
  buildTouch() {
    this.touchUi = el(`<div class="touch-ui">
      <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
      <div class="tbtns">
        <button type="button" class="tbtn small" data-t="horn" aria-label="${esc(t('ctlHorn'))}">${icon('horn')}</button>
        <button type="button" class="tbtn small radio" data-t="radio" aria-label="${esc(t('ctlRadio'))}">${icon('radio')}</button>
        <button type="button" class="tbtn car" data-t="enter" aria-label="${esc(t('ctlEnter'))}">${icon('car')}</button>
        <button type="button" class="tbtn" data-t="brake" aria-label="brake">${icon('brake')}</button>
        <button type="button" class="tbtn big" data-t="drift" aria-label="${esc(t('ctlHandbrake'))}">${icon('drift')}</button>
      </div>
    </div>`);
    this.root.appendChild(this.touchUi);
    this.carBtn = this.touchUi.querySelector('[data-t="enter"]');
    const input = () => this.g.input;
    const zone = this.touchUi.querySelector('.stick-zone');
    const stick = zone.querySelector('.stick');
    const knob = stick.querySelector('.knob');
    let id = null;
    let ox = 0;
    let oy = 0;
    const R = () => stick.clientWidth / 2;
    const homeStyle = () => {
      stick.style.left = '';
      stick.style.top = '';
      stick.style.bottom = '';
    };
    zone.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId;
      zone.setPointerCapture(id);
      const rect = this.root.getBoundingClientRect();
      ox = e.clientX - rect.left;
      oy = e.clientY - rect.top;
      stick.style.left = ox + 'px';
      stick.style.top = oy + 'px';
      stick.style.bottom = 'auto';
      stick.classList.add('is-active');
      const ti = input().touch;
      ti.active = true;
      ti.stickX = ti.stickY = ti.mag = 0;
      knob.style.transform = '';
      e.preventDefault();
    });
    const move = (e) => {
      if (e.pointerId !== id) return;
      const rect = this.root.getBoundingClientRect();
      let dx = e.clientX - rect.left - ox;
      let dy = e.clientY - rect.top - oy;
      const r = R();
      const l = Math.hypot(dx, dy);
      if (l > r) {
        dx = (dx / l) * r;
        dy = (dy / l) * r;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      const ti = input().touch;
      ti.stickX = dx / r;
      ti.stickY = dy / r;
      ti.mag = Math.min(1, l / r);
      input().lastDevice = 'touch';
    };
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      knob.style.transform = '';
      stick.classList.remove('is-active');
      homeStyle();
      const ti = input().touch;
      ti.stickX = ti.stickY = ti.mag = 0;
    };
    zone.addEventListener('pointermove', move);
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    for (const b of this.touchUi.querySelectorAll('.tbtn')) {
      const kind = b.dataset.t;
      const down = (e) => {
        e.preventDefault();
        b.setPointerCapture && b.setPointerCapture(e.pointerId);
        b.classList.add('is-down');
        const ti = input().touch;
        ti.active = true;
        if (kind === 'brake') ti.brake = true;
        else if (kind === 'drift') ti.drift = true;
        else input().press(kind);
        this.g.audio.unlock();
      };
      const up = () => {
        b.classList.remove('is-down');
        const ti = input().touch;
        if (kind === 'brake') ti.brake = false;
        if (kind === 'drift') ti.drift = false;
      };
      b.addEventListener('pointerdown', down);
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('lostpointercapture', up);
    }
  }

  setTouch(detected) {
    this.detectedTouch = detected;
    const pref = this.g.save ? this.g.save.data.settings.touch : 'auto';
    const v = pref === 'on' ? true : pref === 'off' ? false : detected;
    this.isTouch = v;
    this.root.classList.toggle('touch', v);
    if (this.g.input) this.g.input.touch.active = v;
  }

  // ------------------------------------------------------------ dialogs
  open(name) {
    const d = this.dialogs[name];
    if (name === 'settings') this.refreshSettings();
    if (!this.stack.includes(name)) this.stack.push(name);
    d.classList.add('is-open');
    setTimeout(() => {
      if (this.isTouch) return;
      const f = d.querySelector('.btn-primary, .btn, .switch');
      if (f) f.focus({ preventScroll: true });
    }, 30);
  }

  close(name) {
    const d = this.dialogs[name];
    d.classList.remove('is-open');
    this.stack = this.stack.filter((n) => n !== name);
  }

  closeAll() {
    for (const n of [...this.stack]) if (n !== 'result') this.close(n);
  }

  back() {
    const top = this.stack[this.stack.length - 1];
    if (!top) return false;
    if (top === 'result') return false;
    this.g.audio.back();
    if (top === 'pause') this.closePause();
    else if (top === 'workshop') this.closeWorkshop();
    else this.close(top);
    return true;
  }

  onKey(e) {
    if (e.code !== 'Escape' && e.code !== 'KeyP') return;
    if (this.stack.length) {
      if (e.code === 'Escape') this.back();
      e.preventDefault();
    }
  }

  // pause
  buildPause() {
    const d = el(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog" style="width:min(24em,100%)">
      <div class="dialog-head"><h2 class="dialog-title">${esc(t('paused'))}</h2></div>
      <div class="stack">
        ${this.btn(t('resume'), 'play', 'btn-primary btn-lg', 'data-a="resume"')}
        ${this.btn(t('settings'), 'gear', '', 'data-a="settings"')}
        ${this.btn(t('howToPlay'), 'help', '', 'data-a="howto"')}
        ${this.btn(t('mainMenu'), 'home', '', 'data-a="menu"')}
      </div>
    </div></div>`);
    this.bind(d, '[data-a="resume"]', () => this.closePause());
    this.bind(d, '[data-a="settings"]', () => this.open('settings'));
    this.bind(d, '[data-a="howto"]', () => this.open('howto'));
    this.bind(d, '[data-a="menu"]', () =>
      this.confirm(t('quitConfirmTitle'), t('quitConfirmBody'), t('leave'), () => {
        this.close('pause');
        this.g.toMenu();
      }),
    );
    return d;
  }

  openPause() {
    if (this.g.state !== 'playing' || this.stack.includes('pause')) return;
    this.g.openPause();
    this.open('pause');
  }

  closePause() {
    this.closeAll();
    this.blurFocus();
    this.g.closePause();
  }

  /** Drop focus from UI buttons so Space (handbrake) can never activate them mid-drive. */
  blurFocus() {
    const a = document.activeElement;
    if (a && a !== document.body && this.root.contains(a) && a.blur) a.blur();
  }

  // settings
  buildSettings() {
    const d = el(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog settings-dlg">
      <div class="dialog-head"><h2 class="dialog-title">${esc(t('settings'))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${esc(t('back'))}">${icon('close')}</button></div>
      <div class="setlist">
        <div class="setting"><div class="lab">${icon('music')}<span>${esc(t('music'))}</span></div><button type="button" class="switch" role="switch" data-s="music" aria-label="${esc(t('music'))}"></button></div>
        <div class="setting"><div class="lab">${icon('speaker')}<span>${esc(t('sfx'))}</span></div><button type="button" class="switch" role="switch" data-s="sfx" aria-label="${esc(t('sfx'))}"></button></div>
        <div class="setting"><div class="lab">${icon('touch')}<span>${esc(t('touchControls'))}</span></div>
          <div class="seg" data-s="touch">
            <button type="button" data-v="auto">${esc(t('auto'))}</button><button type="button" data-v="on">${esc(t('on'))}</button><button type="button" data-v="off">${esc(t('off'))}</button>
          </div></div>
        <div class="setting"><div class="lab">${icon('map')}<span>${esc(t('minimap'))}</span></div>
          <div class="seg" data-s="map">
            <button type="button" data-v="rotate">${esc(t('mapRotate'))}</button><button type="button" data-v="north">${esc(t('mapNorth'))}</button>
          </div></div>
        <div class="setting"><div class="lab">${icon('radio')}<span>${esc(t('radio'))}</span></div>
          <div class="seg" data-s="radio">
            <button type="button" data-v="0">Quay 97.1</button><button type="button" data-v="1">Lowtide 88.4</button><button type="button" data-v="2">${esc(t('off'))}</button>
          </div></div>
      </div>
      <div class="row">
        ${this.btn(t('controls'), 'key', '', 'data-a="controls"')}
        ${this.btn(t('resetProgress'), 'reset', 'btn-danger', 'data-a="reset"')}
      </div>
      ${this.btn(t('back'), 'back', 'btn-primary', 'data-a="back"')}
    </div></div>`);
    this.bind(d, '[data-a="close"]', () => this.close('settings'), 'back');
    this.bind(d, '[data-a="back"]', () => this.close('settings'), 'back');
    this.bind(d, '[data-a="controls"]', () => this.open('howto'));
    this.bind(d, '[data-a="reset"]', () =>
      this.confirm(t('resetConfirmTitle'), t('resetConfirmBody'), t('reset'), () => {
        this.closeAll();
        this.g.resetProgress();
      }),
    );
    for (const key of ['music', 'sfx']) {
      const sw = d.querySelector(`[data-s="${key}"]`);
      sw.addEventListener('click', () => {
        const v = sw.getAttribute('aria-checked') !== 'true';
        this.g.audio.unlock();
        this.g.setSetting(key, v);
        this.refreshSettings();
        this.g.audio.click();
      });
    }
    for (const b of d.querySelectorAll('[data-s="map"] button')) {
      b.addEventListener('click', () => {
        this.g.setSetting('map', b.dataset.v);
        this.g.audio.click();
        this.refreshSettings();
      });
    }
    for (const b of d.querySelectorAll('[data-s="radio"] button')) {
      b.addEventListener('click', () => {
        this.g.audio.unlock();
        this.g.setSetting('radio', Number(b.dataset.v));
        this.g.audio.click();
        this.refreshSettings();
      });
    }
    for (const b of d.querySelectorAll('[data-s="touch"] button')) {
      b.addEventListener('click', () => {
        this.g.setSetting('touch', b.dataset.v);
        this.g.audio.click();
        this.setTouch(!!this.detectedTouch);
        this.refreshSettings();
      });
    }
    return d;
  }

  refreshSettings() {
    const s = this.g.save.data.settings;
    const d = this.dialogs.settings;
    d.querySelector('[data-s="music"]').setAttribute('aria-checked', String(!!s.music));
    d.querySelector('[data-s="sfx"]').setAttribute('aria-checked', String(!!s.sfx));
    for (const b of d.querySelectorAll('[data-s="touch"] button')) b.setAttribute('aria-pressed', String(b.dataset.v === s.touch));
    for (const b of d.querySelectorAll('[data-s="map"] button')) b.setAttribute('aria-pressed', String(b.dataset.v === s.map));
    for (const b of d.querySelectorAll('[data-s="radio"] button')) b.setAttribute('aria-pressed', String(Number(b.dataset.v) === s.radio));
  }

  // how to play
  buildHowTo() {
    const step = (ico, title, body) => `<div class="step">${tag(ico, 'amber')}<div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></div>`;
    const k = (s) => `<span class="kbd dark">${esc(s)}</span>`;
    const d = el(`<div class="screen modal howto" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><h2 class="dialog-title">${esc(t('howToPlay'))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${esc(t('back'))}">${icon('close')}</button></div>
      <div class="steps">
        ${step('phone', t('howTo1Title'), t('howTo1'))}
        ${step('clock', t('howTo2Title'), t('howTo2'))}
        ${step('beacon', t('howTo3Title'), t('howTo3'))}
        ${step('drift', t('howTo4Title'), t('howTo4'))}
      </div>
      <div class="steps">
        <div class="stack">
          <h4>${esc(t('keyboard'))}</h4>
          <div class="controls">
            <div class="keys">${k('W')}${k('A')}${k('S')}${k('D')}</div><span>${esc(t('ctlDrive'))}</span>
            <div class="keys">${k('Space')}</div><span>${esc(t('ctlHandbrake'))}</span>
            <div class="keys">${k('E')}</div><span>${esc(t('ctlEnter'))}</span>
            <div class="keys">${k('H')}</div><span>${esc(t('ctlHorn'))}</span>
            <div class="keys">${k('T')}</div><span>${esc(t('ctlRadio'))}</span>
            <div class="keys">${k('R')}</div><span>${esc(t('ctlRecover'))}</span>
            <div class="keys">${k('Esc')}</div><span>${esc(t('ctlPause'))}</span>
          </div>
        </div>
        <div class="stack">
          <h4>${esc(t('touch'))}</h4>
          <div class="controls">
            <div class="keys">${icon('touch')}</div><span>${esc(t('ctlStick'))}</span>
            <div class="keys">${icon('drift')}${icon('brake')}</div><span>${esc(t('ctlPedals'))}</span>
            <div class="keys">${icon('car')}</div><span>${esc(t('ctlCarBtn'))}</span>
          </div>
        </div>
      </div>
      ${this.btn(t('gotIt'), 'check', 'btn-primary', 'data-a="ok"')}
    </div></div>`);
    this.bind(d, '[data-a="close"]', () => this.close('howto'), 'back');
    this.bind(d, '[data-a="ok"]', () => this.close('howto'));
    return d;
  }

  // workshop
  buildWorkshop() {
    const d = el(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><div><h2 class="dialog-title">${esc(t('workshop'))}</h2><p class="dialog-sub">${esc(t('workshopSub'))}</p></div>
        <div class="pill cash">${icon('cash')}<span data-w="cash"></span></div></div>
      <div class="shop" data-w="list"></div>
      ${this.btn(t('back'), 'back', '', 'data-a="back"')}
    </div></div>`);
    this.bind(d, '[data-a="back"]', () => this.closeWorkshop(), 'back');
    return d;
  }

  showWorkshop(onClose) {
    this.workshopClose = onClose || null;
    this.renderWorkshop();
    this.open('workshop');
  }

  closeWorkshop() {
    this.close('workshop');
    const cb = this.workshopClose;
    this.workshopClose = null;
    if (cb) cb();
  }

  renderWorkshop(just) {
    const d = this.dialogs.workshop;
    const save = this.g.save.data;
    d.querySelector('[data-w="cash"]').textContent = formatCash(save.cash);
    const meta = {
      engine: ['engine', 'upEngine', 'upEngineDesc'],
      grip: ['tire', 'upGrip', 'upGripDesc'],
      armor: ['shield', 'upArmor', 'upArmorDesc'],
      cool: ['snow', 'upCool', 'upCoolDesc'],
    };
    const list = d.querySelector('[data-w="list"]');
    list.innerHTML = Object.keys(UPGRADES)
      .map((key) => {
        const u = UPGRADES[key];
        const lvl = save.upgrades[key];
        const maxed = lvl >= u.max;
        const cost = maxed ? 0 : upgradeCost(key, lvl);
        const afford = save.cash >= cost;
        const [ico, name, desc] = meta[key];
        const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('');
        const label = maxed ? t('maxed') : `${t('buy')} · ${formatCash(cost)}`;
        return `<div class="up ${just === key ? 'just' : ''}">
          <div class="up-head">${tag(ico)}<div><h3>${esc(t(name))}</h3><p>${esc(t(desc))}</p></div></div>
          <div class="pips">${pips}</div>
          <button type="button" class="btn ${maxed ? '' : afford ? 'btn-buy' : ''}" data-u="${key}" ${maxed || !afford ? 'aria-disabled="true"' : ''}>${icon(maxed ? 'check' : 'wrench')}<span>${esc(label)}</span></button>
        </div>`;
      })
      .join('');
    for (const b of list.querySelectorAll('[data-u]')) {
      b.addEventListener('click', () => {
        const key = b.dataset.u;
        if (b.getAttribute('aria-disabled') === 'true') {
          this.g.audio.denied();
          b.animate([{ transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' }, { transform: 'none' }], { duration: 180 });
          return;
        }
        if (this.g.buyUpgrade(key)) {
          this.renderWorkshop(key);
          const nb = list.querySelector(`[data-u="${key}"]`);
          if (nb && !this.isTouch) nb.focus({ preventScroll: true });
        }
      });
    }
  }

  // confirm
  confirm(title, body, okLabel, onOk) {
    const d = this.dialogs.confirm;
    const p = d.querySelector('.dialog');
    p.style.width = 'min(26em,100%)';
    p.innerHTML = `<h2 class="dialog-title">${esc(title)}</h2><p class="dialog-sub">${esc(body)}</p>
      <div class="row">${this.btn(t('cancel'), 'back', '', 'data-a="no"')}${this.btn(okLabel, 'check', 'btn-danger', 'data-a="yes"')}</div>`;
    this.bind(p, '[data-a="no"]', () => this.close('confirm'), 'back');
    this.bind(p, '[data-a="yes"]', () => {
      this.close('confirm');
      onOk();
    });
    this.open('confirm');
  }

  // ------------------------------------------------------------ results
  showResult(r) {
    if (!r) return;
    const d = this.dialogs.result;
    const p = d.querySelector('.dialog');
    p.style.width = 'min(28em,100%)';
    this.hideQuickHint();
    this.toast(null);
    const rewarded = this.g.isRewardedAvailable();
    if (r.kind === 'complete') {
      const pay = r.pay;
      const lines = [
        [t('pay'), pay.pay],
        [t('timeBonus'), pay.timeBonus],
      ];
      if (r.job.type === 'fare') lines.push([t('tip'), pay.tip]);
      if (pay.style > 0) lines.push([t('styleBonus'), pay.style]);
      p.innerHTML = `<div class="result-head">${tag('check', 'solid lg')}
          <h2 class="dialog-title">${esc(t('jobComplete'))}</h2><p class="dialog-sub">${esc(r.job.title)}</p></div>
        <div class="lines">
          ${lines.map(([l, v]) => `<div class="line"><span>${esc(l)}</span><b data-v="${v}">$0</b></div>`).join('')}
          <div class="line total"><span>${esc(t('total'))}</span><b data-v="${pay.total}">$0</b></div>
        </div>
        ${r.rankUp ? `<div class="rankup">${icon('rank')}<span>${esc(t('rankUp'))} ${esc(t('rank' + r.rank))}</span></div>` : ''}
        <div class="row">${this.btn(t('workshop'), 'wrench', '', 'data-a="shop"')}${this.btn(t('freeRoam'), 'roam', '', 'data-a="roam"')}</div>
        ${this.btn(t('nextJob'), 'next', 'btn-primary pulse btn-block', 'data-a="next"')}`;
      this.countUp(p);
      this.bind(p, '[data-a="next"]', () => {
        this.hideResult();
        this.g.continueFromResult('next');
      });
      this.bind(p, '[data-a="shop"]', () => {
        this.hideResult();
        this.g.continueFromResult('workshop');
      });
      this.bind(p, '[data-a="roam"]', () => {
        this.hideResult();
        this.g.continueFromResult('roam');
      });
    } else {
      const map = {
        busted: [t('busted'), t('bustedBody', { cost: formatCash(r.bail) }), 'shield'],
        timeup: [t('timeUp'), t('timeUpBody'), 'clock'],
        fareleft: [t('fareLeft'), t('fareLeftBody'), 'person'],
      };
      const [title, body, ico] = map[r.kind];
      let reward = '';
      if (rewarded && r.kind === 'busted' && r.bail > 0) reward = this.btn(t('watchAdLawyer'), 'video', 'btn-reward btn-block', 'data-a="reward" data-r="lawyer"');
      if (rewarded && r.kind === 'timeup' && r.canExtend) reward = this.btn(t('watchAdTime'), 'video', 'btn-reward btn-block', 'data-a="reward" data-r="extend"');
      p.innerHTML = `<div class="result-head">${tag(ico, 'coral lg')}
          <h2 class="dialog-title">${esc(title)}</h2><p class="dialog-sub">${esc(body)}</p></div>
        ${reward}
        <div class="row">${this.btn(t('mainMenu'), 'home', '', 'data-a="menu"')}${this.btn(r.kind === 'busted' && r.bail > 0 ? t('payBail', { cost: formatCash(r.bail) }) : t('retry'), 'next', reward ? '' : 'btn-primary pulse', 'data-a="next"')}</div>`;
      this.bind(p, '[data-a="next"]', () => {
        this.hideResult();
        this.g.continueFromResult('next');
      });
      this.bind(p, '[data-a="menu"]', () => {
        if (r.kind === 'busted') {
          this.g.save.data.cash -= r.bail || 0;
          this.g.respawnAfterBust();
        }
        this.g.lastResult = null;
        this.hideResult();
        this.g.toMenu();
      });
      const rb = p.querySelector('[data-a="reward"]');
      if (rb) this.bind(p, '[data-a="reward"]', () => this.g.rewardedFor(rb.dataset.r, rb));
    }
    if (!this.stack.includes('result')) this.stack.push('result');
    d.classList.add('is-open');
    setTimeout(() => {
      if (this.isTouch) return;
      const f = p.querySelector('.btn-primary, .btn-reward');
      if (f) f.focus({ preventScroll: true });
    }, 60);
  }

  countUp(p) {
    const lines = Array.from(p.querySelectorAll('.line'));
    lines.forEach((ln, i) => {
      setTimeout(() => {
        ln.classList.add('is-on');
        const b = ln.querySelector('b');
        const target = +b.dataset.v;
        const t0 = performance.now();
        const dur = 420;
        const tick = (now) => {
          const k = Math.min(1, (now - t0) / dur);
          b.textContent = formatCash(target * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        this.g.audio.tick(false);
        if (ln.classList.contains('total')) this.g.audio.cash(2);
      }, 260 + i * 220);
    });
  }

  hideResult() {
    this.dialogs.result.classList.remove('is-open');
    this.stack = this.stack.filter((n) => n !== 'result');
  }

  refreshAdButtons() {
    if (this.stack.includes('result') && this.g.lastResult) this.showResult(this.g.lastResult);
  }

  setButtonLoading(b, on) {
    b.classList.toggle('is-loading', on);
    const span = b.querySelector('span');
    if (on) {
      b.dataset.label = span.textContent;
      span.textContent = t('adLoading');
      b.querySelector('.ico').outerHTML = icon('reset');
    } else if (b.dataset.label) {
      span.textContent = b.dataset.label;
      b.querySelector('.ico').outerHTML = icon('video');
    }
  }

  // ------------------------------------------------------------ layout
  resize() {
    const r = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    const fs = clamp(Math.min(w / 860, h / 500) * 16, 12, 18);
    this.root.style.fontSize = fs.toFixed(2) + 'px';
    if (this.g.renderer) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      this.g.renderer.resize(w, h, dpr);
    }
  }

  get lang() {
    return getLanguage();
  }
}

export { RANK_JOBS };
