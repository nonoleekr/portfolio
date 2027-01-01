/**
 * A 3D whale drawn on a grid of cells. The body is a mesh that bends along its swimming path; each frame is rasterised with a
 * depth buffer into one shade per cell, and the caller draws every filled cell as a round pixel.
 */

type Vec = [number, number, number];

/** Shades per material. A cell holds 0 when empty, otherwise `material * SHADES + shade + 1`. */
export const SHADES = 24;
export const SKIN = 0;
export const BELLY = 1;
export const EYE = 2;

// Silhouette from nose to tail, as fractions of the whale's length: [position, back height, belly depth, half width].
const PROFILE = [
  [0, 0.004, 0.004, 0.004],
  [0.012, 0.03, 0.036, 0.045],
  [0.04, 0.053, 0.072, 0.077],
  [0.1, 0.08, 0.112, 0.108],
  [0.2, 0.104, 0.142, 0.134],
  [0.3, 0.115, 0.146, 0.142],
  [0.4, 0.114, 0.13, 0.136],
  [0.5, 0.102, 0.102, 0.116],
  [0.6, 0.083, 0.073, 0.088],
  [0.7, 0.062, 0.05, 0.06],
  [0.8, 0.043, 0.033, 0.037],
  [0.9, 0.028, 0.021, 0.021],
  [1, 0.014, 0.01, 0.01],
] as const;

/** Seconds from off screen on one side to off screen on the other. Under five, so the movement never lingers (WCAG 2.2.2). */
const CROSSING = 4.8;

// Crossings take turns. Height is a fraction of the window above its middle and depth a fraction of the whale's length
// towards the viewer, each from start to end; roll leans the whale to show more of its back or belly.
const PASSES = [
  { direction: 1, height: [-0.16, 0.18], depth: [-0.35, 0.12], roll: 0.3 },
  { direction: -1, height: [0.2, -0.1], depth: [0.1, -0.35], roll: -0.3 },
  { direction: 1, height: [0.22, -0.16], depth: [-0.5, 0.1], roll: -0.15 },
  { direction: -1, height: [-0.2, 0.16], depth: [-0.4, 0.12], roll: 0.35 },
] as const;

const SPINE = 56;
const RING = 36;
const TAU = Math.PI * 2;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const add = (a: Vec, b: Vec, k = 1): Vec => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const mix = (a: Vec, b: Vec, c: Vec, x: number, y: number, z: number): Vec => [
  a[0] * x + b[0] * y + c[0] * z,
  a[1] * x + b[1] * y + c[1] * z,
  a[2] * x + b[2] * y + c[2] * z,
];

function profile(s: number): [number, number, number] {
  let i = 1;
  while (i < PROFILE.length - 1 && PROFILE[i]![0] < s) i++;
  const a = PROFILE[i - 1]!;
  const b = PROFILE[i]!;
  const t = clamp((s - a[0]) / (b[0] - a[0]), 0, 1);
  return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
}

const tilt = (p: Vec): Vec => [p[0], p[1] * TILT_COS - p[2] * TILT_SIN, p[1] * TILT_SIN + p[2] * TILT_COS];

/** Where the pale belly ends, as the cosine around the body (1 is the back, -1 the belly). Its front edge is the mouth. */
function bellyEdge(s: number) {
  if (s < 0.26) return 0.3 - 0.62 * (s / 0.26) ** 1.6;
  return -0.32 - 0.75 * ((s - 0.26) / 0.34) ** 1.4;
}

// Seen from slightly above.
const TILT_COS = Math.cos(0.2);
const TILT_SIN = Math.sin(0.2);

const LIGHT = unit([-0.3, 0.85, 0.55]);

export class Whale {
  cells = new Uint8Array(0);
  private depth = new Float32Array(0);
  private cols = 0;
  private rows = 0;
  private length = 0;
  private reach = 0;
  private camera = 0;
  private pass: (typeof PASSES)[number] = PASSES[0];
  private passes = 0;
  private progress = 0; // through the crossing, so it carries over when the window changes size
  private stroke = 0;

  /** `cols` and `rows` are the grid, `length` the whale's length; all distances are in cells. */
  resize(cols: number, rows: number, length: number) {
    this.cols = cols;
    this.rows = rows;
    this.length = length;
    this.cells = new Uint8Array(cols * rows);
    this.depth = new Float32Array(cols * rows);
    this.camera = length * 2.2;
    this.fitPass();
  }

  /** How far from the middle a crossing starts and ends: just off screen, which is further out the deeper the whale swims. */
  private fitPass() {
    const deepest = Math.min(...this.pass.depth) * this.length;
    this.reach = this.cols * 0.5 * (1 - deepest / this.camera) + this.length * 0.2;
  }

  /** Where the nose is after swimming `a` cells across; 0 is the middle of the window. */
  private path(a: number): Vec {
    const { direction, height, depth } = this.pass;
    // Tall windows, such as phones, have free space above and below the text, so it takes those in turn.
    const tall = this.rows > this.cols;
    const lane = tall ? (direction > 0 ? 0.32 : -0.39) : 0;
    const slope = tall ? 0.2 : 1;
    const turn = 0.5 + 0.5 * Math.sin((a / this.reach) * Math.PI * 0.5);
    return [
      direction * a,
      this.rows * (lane + slope * (height[0] + (height[1] - height[0]) * turn)),
      this.length * (depth[0] + (depth[1] - depth[0]) * turn),
    ];
  }

  private speed(a: number) {
    const p = this.path(a - 0.01);
    const q = this.path(a + 0.01);
    return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / 0.02;
  }

  /** Waits just off screen, ready for the next crossing. */
  nextPass() {
    this.pass = PASSES[this.passes++ % PASSES.length]!;
    this.progress = 0;
    this.fitPass();
  }

  /** Swims on by `seconds`, and returns whether the crossing is still under way. */
  advance(seconds: number) {
    this.progress += seconds / CROSSING;
    this.stroke += seconds * 3.6;
    return this.progress < 1;
  }

  draw() {
    this.cells.fill(0);
    this.depth.fill(-Infinity);
    const L = this.length;

    // Lay the spine along the path behind the nose, then add the up-and-down tail stroke.
    const spine: Vec[] = [];
    const at = this.progress * (this.reach * 2 + this.length) - this.reach;
    let a = at;
    for (let i = 0; i <= SPINE; i++) {
      const s = i / SPINE;
      const p = this.path(a);
      p[1] += L * (0.008 + 0.06 * s * s) * Math.sin(this.stroke - s * 3.4);
      spine.push(p);
      a -= L / SPINE / this.speed(a);
    }
    const roll = this.pass.roll * Math.cos((at / (this.reach + this.length)) * 2);
    const cosRoll = Math.cos(roll);
    const sinRoll = Math.sin(roll);
    const frame = (i: number) => {
      const forward = unit(add(spine[Math.max(0, i - 1)]!, spine[Math.min(SPINE, i + 1)]!, -1));
      const level = unit(cross(forward, [0, 1, 0]));
      const upright = cross(level, forward);
      const side = mix(level, upright, upright, cosRoll, sinRoll, 0);
      return { at: spine[i]!, forward, side, up: cross(side, forward) };
    };

    const body: Vec[][] = [];
    const along: number[] = [];
    for (let i = 0; i <= SPINE; i++) {
      // Rings sit closer together at the nose, where the shape curves most.
      const s = (i / SPINE) ** 1.35;
      along.push(s);
      const at = s * SPINE;
      const k = Math.min(SPINE - 1, Math.floor(at));
      const f = frame(k);
      const centre = mix(spine[k]!, spine[k + 1]!, [0, 0, 0], 1 - at + k, at - k, 0);
      const [top, bottom, width] = profile(s);
      const ring: Vec[] = [];
      for (let j = 0; j <= RING; j++) {
        const t = (j / RING) * TAU;
        const c = Math.cos(t);
        ring.push(add(add(centre, f.side, Math.sin(t) * width * L), f.up, c * (c > 0 ? top : bottom) * L));
      }
      body.push(ring);
    }
    this.mesh(body, along, true);

    const beat = Math.sin(this.stroke * 0.5);
    for (const sign of [1, -1]) {
      // Flippers: long blades swept back and down from behind the head.
      const f = frame(Math.round(SPINE * 0.3));
      const root = add(add(f.at, f.side, sign * 0.105 * L), f.up, -0.085 * L);
      const droop = 0.62 + 0.2 * beat;
      const out = unit(add(add([0, 0, 0], f.side, sign * Math.cos(droop)), f.up, -Math.sin(droop)));
      const flat = unit(cross(f.forward, out));
      this.blade(root, out, f.forward, flat, { span: 0.24, chord: 0.056, sweep: 0.15, thick: 0.014 });

      // Tail flukes: horizontal, and tilted by the stroke.
      const t = frame(SPINE);
      const pitch = 0.6 * Math.cos(this.stroke - 3.4);
      const forward = unit(add(t.forward, t.up, -pitch));
      const up = unit(cross(t.side, forward));
      const from = add(t.at, forward, 0.02 * L);
      this.blade(from, mix(t.side, t.side, t.side, sign, 0, 0), forward, up, {
        span: 0.2, chord: 0.066, sweep: 0.11, thick: 0.014,
      });
    }

    const d = frame(Math.round(SPINE * 0.68));
    this.blade(add(d.at, d.up, 0.05 * L), d.up, d.forward, d.side, { span: 0.05, chord: 0.034, sweep: 0.055, thick: 0.01 });
  }

  /** A fin: an elliptical cross-section that tapers from root to tip and sweeps backwards. */
  private blade(
    root: Vec, out: Vec, forward: Vec, flat: Vec,
    size: { span: number; chord: number; sweep: number; thick: number }
  ) {
    const L = this.length;
    const rings: Vec[][] = [];
    const along: number[] = [];
    for (let i = 0; i <= 14; i++) {
      const v = i / 14;
      const centre = add(add(root, out, v * size.span * L), forward, -(v ** 1.5) * size.sweep * L);
      const chord = size.chord * L * Math.sqrt(1 - v ** 2.6) * (0.8 + 0.5 * v * (1 - v)) + 0.01;
      const thick = size.thick * L * Math.sqrt(1 - v * v) + 0.01;
      const ring: Vec[] = [];
      for (let j = 0; j <= 12; j++) {
        const t = (j / 12) * TAU;
        ring.push(add(add(centre, forward, Math.cos(t) * chord), flat, Math.sin(t) * thick));
      }
      rings.push(ring);
      along.push(v);
    }
    this.mesh(rings, along, false);
  }

  private mesh(rings: Vec[][], along: number[], body: boolean) {
    const last = rings.length - 1;
    const around = rings[0]!.length - 1;
    const centres = rings.map((ring) => {
      const p = ring[0]!;
      const q = ring[around / 2]!;
      return mix(p, q, p, 0.5, 0.5, 0);
    });
    const vertices = rings.map((ring, i) =>
      ring.map((p, j) => {
        const at = tilt(p);
        const du = add(rings[Math.min(last, i + 1)]![j]!, rings[Math.max(0, i - 1)]![j]!, -1);
        const dv = add(ring[(j + 1) % around]!, ring[(j + around - 1) % around]!, -1);
        let normal = unit(cross(du, dv));
        const away = add(p, centres[i]!, -1);
        if (normal[0] * away[0] + normal[1] * away[1] + normal[2] * away[2] < 0) normal = [-normal[0], -normal[1], -normal[2]];
        normal = tilt(normal);
        const scale = this.camera / (this.camera - at[2]);
        return {
          x: this.cols / 2 + at[0] * scale,
          y: this.rows / 2 - at[1] * scale,
          z: at[2],
          normal,
          s: along[i]!,
          t: j / around,
        };
      })
    );
    type Vertex = (typeof vertices)[number][number];

    const triangle = (a: Vertex, b: Vertex, c: Vertex) => {
      const area = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (Math.abs(area) < 1e-6) return;
      const x0 = Math.max(0, Math.ceil(Math.min(a.x, b.x, c.x) - 0.5));
      const x1 = Math.min(this.cols - 1, Math.floor(Math.max(a.x, b.x, c.x) - 0.5));
      const y0 = Math.max(0, Math.ceil(Math.min(a.y, b.y, c.y) - 0.5));
      const y1 = Math.min(this.rows - 1, Math.floor(Math.max(a.y, b.y, c.y) - 0.5));
      for (let row = y0; row <= y1; row++) {
        for (let col = x0; col <= x1; col++) {
          const px = col + 0.5;
          const py = row + 0.5;
          const wb = ((px - a.x) * (c.y - a.y) - (py - a.y) * (c.x - a.x)) / area;
          const wc = ((b.x - a.x) * (py - a.y) - (b.y - a.y) * (px - a.x)) / area;
          const wa = 1 - wb - wc;
          if (wa < -1e-6 || wb < -1e-6 || wc < -1e-6) continue;
          const z = a.z * wa + b.z * wb + c.z * wc;
          const index = row * this.cols + col;
          if (z <= this.depth[index]!) continue;
          this.depth[index] = z;
          const normal = unit(mix(a.normal, b.normal, c.normal, wa, wb, wc));
          this.cells[index] = this.shade(normal, z, body, a.s * wa + b.s * wb + c.s * wc, a.t * wa + b.t * wb + c.t * wc);
        }
      }
    };

    for (let i = 0; i < last; i++) {
      for (let j = 0; j < around; j++) {
        const a = vertices[i]![j]!;
        const b = vertices[i + 1]![j]!;
        const c = vertices[i + 1]![j + 1]!;
        const d = vertices[i]![j + 1]!;
        triangle(a, b, c);
        triangle(a, c, d);
      }
    }
  }

  private shade(n: Vec, z: number, body: boolean, s: number, t: number) {
    const light = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const rim = (1 - clamp(n[2], 0, 1)) ** 2.5 * clamp(n[1] + 0.25, 0, 1);
    // Further away is dimmer, which helps the turns read as depth.
    const haze = clamp(1 + (z / this.length) * 0.25, 0.7, 1.1);
    let value = (0.06 + 0.5 * light ** 1.4 + 0.75 * rim) * haze;
    let material = SKIN;

    if (body) {
      const c = Math.cos(t * TAU);
      const edge = bellyEdge(s);
      // Distance around the body from the eye, in whale lengths; the same on both sides.
      const around = Math.acos(clamp(c, -1, 1));
      const eye = Math.hypot(s - 0.25, (around - Math.acos(-0.06)) * 0.14);
      const cell = 1 / this.length;
      const pupil = Math.max(0.012, cell * 0.9);
      if (eye < pupil) return EYE * SHADES + (eye < pupil * 0.6 ? SHADES : 1);
      if (eye < Math.max(0.024, cell * 1.8)) return SKIN * SHADES + 1;
      if (s < 0.29 && Math.abs(c - edge) < 0.075) return SKIN * SHADES + 1;
      if (s < 0.6 && c < edge) {
        material = BELLY;
        const pleat = (around / Math.PI) * 12;
        value = (0.3 + 0.35 * clamp(n[2], 0, 1) + 0.35 * light) * haze;
        if (pleat - Math.floor(pleat) < 0.36) value -= 0.27;
      }
    }
    return material * SHADES + Math.round(clamp(value, 0, 1) * (SHADES - 1)) + 1;
  }
}
