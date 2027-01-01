// Cars and pedestrians: state + physics. AI lives in traffic.js.

import { clamp, damp, wrapAngle, TAU } from './util.js';

export const CAR_TYPES = {
  coupe: { len: 46, wid: 22, maxSpeed: 500, accel: 520, brake: 980, reverse: 190, grip: 13, steer: 3.3, mass: 1.0, health: 100 },
  sedan: { len: 48, wid: 23, maxSpeed: 430, accel: 420, brake: 900, reverse: 170, grip: 12, steer: 3.0, mass: 1.1, health: 110 },
  hatch: { len: 40, wid: 21, maxSpeed: 400, accel: 450, brake: 900, reverse: 170, grip: 12.5, steer: 3.4, mass: 0.9, health: 90 },
  van: { len: 56, wid: 26, maxSpeed: 360, accel: 330, brake: 800, reverse: 150, grip: 11, steer: 2.5, mass: 1.6, health: 150 },
  truck: { len: 72, wid: 28, maxSpeed: 310, accel: 250, brake: 700, reverse: 130, grip: 10, steer: 2.0, mass: 2.6, health: 230 },
  bike: { len: 28, wid: 11, maxSpeed: 540, accel: 640, brake: 1050, reverse: 110, grip: 14.5, steer: 3.9, mass: 0.55, health: 60 },
  police: { len: 50, wid: 23, maxSpeed: 470, accel: 500, brake: 980, reverse: 190, grip: 13, steer: 3.1, mass: 1.25, health: 140 },
};

let nextId = 1;

export class Car {
  constructor(type, x, y, angle, color) {
    const t = CAR_TYPES[type];
    this.id = nextId++;
    this.type = type;
    this.spec = t;
    this.len = t.len;
    this.wid = t.wid;
    this.r = t.wid / 2;
    this.mass = t.mass;
    this.x = x;
    this.y = y;
    this.px = x;
    this.py = y;
    this.angle = angle;
    this.pangle = angle;
    this.vx = 0;
    this.vy = 0;
    this.angVel = 0;
    this.color = color;
    this.health = t.health;
    this.maxHealth = t.health;
    this.wrecked = false;
    this.wreckTime = 0;
    this.driver = 'ai'; // 'ai' | 'player' | null (parked/abandoned)
    this.ai = null; // AI state (set by traffic manager)
    // controls
    this.throttle = 0;
    this.steer = 0;
    this.handbrake = false;
    this.braking = false;
    this.slip = 0;
    this.speed = 0;
    this.fwdSpeed = 0;
    this.lastImpact = 0;
    this.hitCooldown = 0;
    this.siren = type === 'police';
    this.sirenPhase = Math.random() * 10;
    this.mods = { power: 1, grip: 1, armor: 1 };
    this.smoke = 0;
    this.sprite = null;
  }

  get isPolice() {
    return this.type === 'police';
  }

  get healthFrac() {
    return clamp(this.health / this.maxHealth, 0, 1);
  }

  /** Centers of the two collision circles (front, rear). */
  circles(out) {
    const off = this.len / 2 - this.r;
    const c = Math.cos(this.angle);
    const s = Math.sin(this.angle);
    out[0] = this.x + c * off;
    out[1] = this.y + s * off;
    out[2] = this.x - c * off;
    out[3] = this.y - s * off;
    return out;
  }

  savePrev() {
    this.px = this.x;
    this.py = this.y;
    this.pangle = this.angle;
  }

  step(dt) {
    const t = this.spec;
    const c = Math.cos(this.angle);
    const s = Math.sin(this.angle);
    let vF = this.vx * c + this.vy * s;
    let vL = -this.vx * s + this.vy * c;

    const maxSpeed = t.maxSpeed * this.mods.power;
    const accel = t.accel * this.mods.power;
    const healthPenalty = this.wrecked ? 0 : 0.65 + 0.35 * Math.min(1, this.healthFrac * 2.5);
    const thr = this.wrecked ? 0 : this.throttle;
    this.braking = false;

    if (thr > 0) {
      if (vF < -8) {
        vF = Math.min(0, vF + t.brake * thr * dt);
        this.braking = true;
      } else {
        const f = 1 - clamp(vF / (maxSpeed * healthPenalty), 0, 1) ** 2;
        vF += accel * thr * f * dt;
      }
    } else if (thr < 0) {
      if (vF > 8) {
        vF = Math.max(0, vF + t.brake * thr * dt);
        this.braking = true;
      } else {
        const f = 1 - clamp(-vF / t.reverse, 0, 1) ** 2;
        vF += accel * 0.6 * thr * f * dt;
      }
    } else {
      // engine braking / rolling resistance
      const roll = 140 * dt;
      vF = Math.abs(vF) <= roll ? 0 : vF - Math.sign(vF) * roll;
    }
    // aerodynamic drag keeps top speed stable
    vF -= vF * 0.15 * dt;

    if (this.handbrake && !this.wrecked) {
      const hb = 380 * dt;
      vF = Math.abs(vF) <= hb ? 0 : vF - Math.sign(vF) * hb;
      this.braking = true;
    }

    // lateral grip: strong normally, weak with handbrake (drift)
    const grip = (this.handbrake ? 2.2 : t.grip * this.mods.grip) * (this.wrecked ? 0.6 : 1);
    vL *= Math.exp(-grip * dt);

    // steering: needs some speed, softens at high speed, reverses when backing up
    const sp = Math.abs(vF);
    const steerAuth = clamp(sp / 110, 0, 1) * (1 - 0.32 * clamp(sp / maxSpeed, 0, 1));
    const dir = vF >= 0 ? 1 : -1;
    const steerRate = t.steer * (this.handbrake ? 1.25 : 1) * (0.9 + 0.1 * this.mods.grip);
    const targetAng = (this.wrecked ? 0 : this.steer) * steerRate * steerAuth * dir;
    this.angVel += (targetAng - this.angVel) * damp(10, dt);
    this.angle = wrapAngle(this.angle + this.angVel * dt);

    const c2 = Math.cos(this.angle);
    const s2 = Math.sin(this.angle);
    this.vx = c2 * vF - s2 * vL;
    this.vy = s2 * vF + c2 * vL;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.fwdSpeed = vF;
    this.slip = Math.abs(vL);
    this.speed = Math.hypot(this.vx, this.vy);
    if (this.hitCooldown > 0) this.hitCooldown -= dt;
    this.sirenPhase += dt;
  }

  /** Apply damage; returns true if this hit wrecked the car. */
  damage(amount) {
    if (this.wrecked) return false;
    this.health -= amount / this.mods.armor;
    if (this.health <= 0) {
      this.health = 0;
      this.wrecked = true;
      this.wreckTime = 0;
      this.throttle = 0;
      this.steer = 0;
      return true;
    }
    return false;
  }
}

export class Ped {
  constructor(x, y, color, skin) {
    this.id = nextId++;
    this.x = x;
    this.y = y;
    this.px = x;
    this.py = y;
    this.angle = 0;
    this.pangle = 0;
    this.vx = 0;
    this.vy = 0;
    this.r = 7;
    this.color = color;
    this.skin = skin;
    this.walkPhase = Math.random() * TAU;
    this.speed = 0;
    this.state = 'walk'; // walk | flee | down | wait | board
    this.timer = 0;
    this.ai = null;
    this.isPlayer = false;
  }

  savePrev() {
    this.px = this.x;
    this.py = this.y;
    this.pangle = this.angle;
  }

  /** Move toward a desired velocity. */
  move(dvx, dvy, dt, accel = 12) {
    const k = damp(accel, dt);
    this.vx += (dvx - this.vx) * k;
    this.vy += (dvy - this.vy) * k;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.speed = Math.hypot(this.vx, this.vy);
    if (this.speed > 8) {
      const target = Math.atan2(this.vy, this.vx);
      this.angle = wrapAngle(this.angle + wrapAngle(target - this.angle) * damp(14, dt));
    }
    this.walkPhase += this.speed * dt * 0.11;
  }
}

// ------------------------------------------------------------- collisions

const tmpA = new Float32Array(4);
const tmpB = new Float32Array(4);
const tmpP = { x: 0, y: 0 };

/**
 * Resolve a car against static geometry. Returns impact speed (px/s) of the
 * strongest contact this step, or 0.
 */
export function collideCarStatic(car, world) {
  let impact = 0;
  let nx = 0;
  let ny = 0;
  car.circles(tmpA);
  for (let k = 0; k < 2; k++) {
    tmpP.x = tmpA[k * 2];
    tmpP.y = tmpA[k * 2 + 1];
    const ox = tmpP.x;
    const oy = tmpP.y;
    const hit = world.resolveCircle(tmpP, car.r);
    if (!hit) continue;
    const dx = tmpP.x - ox;
    const dy = tmpP.y - oy;
    car.x += dx;
    car.y += dy;
    if (k === 0) {
      tmpA[2] += dx;
      tmpA[3] += dy;
    }
    const vn = car.vx * hit.nx + car.vy * hit.ny;
    if (vn < 0) {
      const e = 0.3;
      car.vx -= (1 + e) * vn * hit.nx;
      car.vy -= (1 + e) * vn * hit.ny;
      // scrape friction along the wall
      const tx = -hit.ny;
      const ty = hit.nx;
      const vt = car.vx * tx + car.vy * ty;
      car.vx -= vt * 0.12 * tx;
      car.vy -= vt * 0.12 * ty;
      // glancing hits rotate the car a little
      const side = k === 0 ? 1 : -1;
      const fx = Math.cos(car.angle);
      const fy = Math.sin(car.angle);
      const cross = fx * hit.ny - fy * hit.nx;
      car.angVel += cross * side * Math.min(-vn, 400) * 0.004;
      if (-vn > impact) {
        impact = -vn;
        nx = hit.nx;
        ny = hit.ny;
      }
    }
  }
  car._hitNx = nx;
  car._hitNy = ny;
  return impact;
}

/** Resolve two cars against each other. Returns relative impact speed or 0. */
export function collideCars(a, b) {
  const reach = (a.len + b.len) / 2;
  const ddx = a.x - b.x;
  const ddy = a.y - b.y;
  if (ddx * ddx + ddy * ddy > reach * reach) return 0;
  a.circles(tmpA);
  b.circles(tmpB);
  let best = 0;
  let bnx = 0;
  let bny = 0;
  let bdepth = 0;
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      const dx = tmpA[i * 2] - tmpB[j * 2];
      const dy = tmpA[i * 2 + 1] - tmpB[j * 2 + 1];
      const rr = a.r + b.r;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 0.001;
      const depth = rr - d;
      if (depth > bdepth) {
        bdepth = depth;
        bnx = dx / d;
        bny = dy / d;
      }
    }
  }
  if (bdepth <= 0) return 0;
  const ma = a.wrecked ? a.mass * 1.5 : a.mass;
  const mb = b.wrecked ? b.mass * 1.5 : b.mass;
  const inv = 1 / (ma + mb);
  a.x += bnx * bdepth * mb * inv;
  a.y += bny * bdepth * mb * inv;
  b.x -= bnx * bdepth * ma * inv;
  b.y -= bny * bdepth * ma * inv;
  const rvx = a.vx - b.vx;
  const rvy = a.vy - b.vy;
  const vn = rvx * bnx + rvy * bny;
  if (vn < 0) {
    const e = 0.35;
    const j = (-(1 + e) * vn) / (1 / ma + 1 / mb);
    a.vx += (j / ma) * bnx;
    a.vy += (j / ma) * bny;
    b.vx -= (j / mb) * bnx;
    b.vy -= (j / mb) * bny;
    const spin = clamp(-vn, 0, 400) * 0.003;
    a.angVel += (Math.random() - 0.5) * spin;
    b.angVel += (Math.random() - 0.5) * spin;
    best = -vn;
  }
  return best;
}

/** Push a pedestrian out of a car. Returns car speed at contact, or -1 if no contact. */
export function collidePedCar(p, car) {
  const dx0 = p.x - car.x;
  const dy0 = p.y - car.y;
  const reach = car.len / 2 + p.r;
  if (dx0 * dx0 + dy0 * dy0 > reach * reach) return -1;
  // transform to car local space and test against the oriented box
  const c = Math.cos(car.angle);
  const s = Math.sin(car.angle);
  const lx = dx0 * c + dy0 * s;
  const ly = -dx0 * s + dy0 * c;
  const hx = car.len / 2;
  const hy = car.wid / 2;
  const cx = clamp(lx, -hx, hx);
  const cy = clamp(ly, -hy, hy);
  let ex = lx - cx;
  let ey = ly - cy;
  let d2 = ex * ex + ey * ey;
  if (d2 >= p.r * p.r) return -1;
  let nx;
  let ny;
  let depth;
  if (d2 > 1e-6) {
    const d = Math.sqrt(d2);
    nx = ex / d;
    ny = ey / d;
    depth = p.r - d;
  } else {
    const px = hx - Math.abs(lx);
    const py = hy - Math.abs(ly);
    if (px < py) {
      nx = Math.sign(lx) || 1;
      ny = 0;
      depth = px + p.r;
    } else {
      nx = 0;
      ny = Math.sign(ly) || 1;
      depth = py + p.r;
    }
  }
  const wx = nx * c - ny * s;
  const wy = nx * s + ny * c;
  p.x += wx * depth;
  p.y += wy * depth;
  return car.speed;
}
