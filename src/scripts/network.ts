// Page background: a very faint neural network. Neurons sit in loose columns, each linked to
// a few neurons in the next column, and drift slowly.
//  - The cursor pushes nearby neurons aside; they ease back once it has passed.
//  - The few neurons nearest the cursor lose the links between them: each link pulls back
//    into its two neurons until nothing is left, and grows back when the cursor moves on.

const COL = 128;       // distance between columns of neurons
const ROW = 92;        // distance between neurons in a column
const NEAREST = 6;     // how many neurons around the cursor lose the links between them
const DRIFT = 5;       // how far a neuron wanders from its place, px
const REACH = 190;     // how far from the cursor neurons are pushed, px
const PUSH = 30;       // how far a neuron right next to the cursor is pushed, px
const LINK = 0.1;      // opacity of a link
const NODE = 0.26;     // opacity of a neuron
const RADIUS = 2.8;    // neuron size, px
const TEXT_DIM = 0.5;  // how much fainter the network is underneath the text column
const TEXT_HALF = 360; // half the width of that column, px

// A repeatable pseudo-random number in [0, 1) for a grid position, so the same network
// is drawn on every frame, at every scroll position and on every visit.
function rand(a: number, b: number, salt: number): number {
  let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(salt, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const odd = (n: number) => ((n % 2) + 2) % 2 === 1;
const key = (c: number, r: number) => (c + 1000) * 100000 + (r + 1000);

export function initNetwork(canvas: HTMLCanvasElement, animate: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1, color = '#000';
  let px = 0, py = 0;     // cursor
  let sx = 0, sy = 0;     // cursor, smoothed
  let present = false;    // is the cursor over the page?
  let busyUntil = 0;      // draw every frame until then (cursor or scroll activity)
  let lastDraw = 0;
  const broken = new Map<number, number>();           // link → how far it has pulled apart, 0..1
  const lifted = new Map<number, number>();           // neuron → how strongly it stands out, 0..1
  const pushed = new Map<number, [number, number]>(); // neuron → how far the cursor has moved it

  const readColor = () => {
    color = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#000';
  };
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  };
  // Move a stored 0..1 value towards its target; forget it once it is back at rest.
  const ease = (map: Map<number, number>, id: number, target: number, rate: number) => {
    const v = map.get(id) ?? 0;
    if (!target && v < 0.004) { map.delete(id); return 0; }
    const next = v + (target - v) * rate;
    map.set(id, next);
    return next;
  };

  const draw = (t: number, dt: number) => {
    const scroll = window.scrollY;
    const c0 = Math.floor((-w / 2 - COL) / COL - 0.5), c1 = Math.ceil((w / 2 + COL) / COL - 0.5);
    const r0 = Math.floor((scroll - ROW * 1.5) / ROW), r1 = Math.ceil((scroll + h + ROW * 1.5) / ROW);
    const rows = r1 - r0 + 1;
    const X = new Float32Array((c1 - c0 + 1) * rows), Y = new Float32Array(X.length);
    const at = (c: number, r: number) => (c - c0) * rows + (r - r0);
    const each = (fn: (c: number, r: number, i: number, id: number) => void) => {
      for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) fn(c, r, at(c, r), key(c, r));
    };
    const quick = 1 - Math.pow(0.0015, dt); // easing per frame, whatever the frame rate
    const lazy = 1 - Math.pow(0.03, dt);    // neurons move aside, and come back, more slowly

    // 1. Where every visible neuron is right now: its place on the grid, plus a slow drift.
    each((c, r, i) => {
      const phase = rand(c, r, 3) * Math.PI * 2, speed = 0.35 + rand(c, r, 4) * 0.4;
      X[i] = w / 2 + (c + 0.5) * COL + (rand(c, r, 1) - 0.5) * COL * 0.34 + Math.cos(t * speed + phase) * DRIFT;
      Y[i] = r * ROW + (odd(c) ? ROW / 2 : 0) + (rand(c, r, 2) - 0.5) * ROW * 0.42 - scroll
        + Math.sin(t * speed * 0.8 + phase * 1.7) * DRIFT;
    });

    // 2. The neurons nearest the cursor.
    const near = new Set<number>();
    if (present) {
      const all: [number, number][] = [];
      each((_c, _r, i, id) => all.push([(X[i] - sx) ** 2 + (Y[i] - sy) ** 2, id]));
      all.sort((a, b) => a[0] - b[0]).slice(0, NEAREST).forEach(([, id]) => near.add(id));
    }

    // 3. The cursor pushes neurons within reach away from itself.
    each((_c, _r, i, id) => {
      const dx = X[i] - sx, dy = Y[i] - sy;
      const d = Math.hypot(dx, dy) || 1;
      const force = present && d < REACH ? PUSH * (1 - d / REACH) ** 2 : 0;
      const [ox, oy] = pushed.get(id) ?? [0, 0];
      if (!force && !ox && !oy) return;
      const nx = ox + ((dx / d) * force - ox) * lazy, ny = oy + ((dy / d) * force - oy) * lazy;
      if (!force && Math.abs(nx) + Math.abs(ny) < 0.05) pushed.delete(id);
      else pushed.set(id, [nx, ny]);
      X[i] += nx;
      Y[i] += ny;
    });

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';

    // 4. Links. Whole ones go into one path; the ones pulling apart are drawn individually.
    const parting: number[][] = [];
    ctx.lineWidth = 0.7;
    ctx.globalAlpha = LINK;
    ctx.beginPath();
    each((c, r, a, id) => {
      if (c === c1) return;
      const base = odd(c) ? r : r - 1; // the two closest neurons in the next column
      for (let k = 0; k < 4; k++) {
        const r2 = [base, base + 1, base - 1, base + 2][k];
        if (r2 < r0 || r2 > r1 || rand(c, r, 10 + k) > (k < 2 ? 0.9 : 0.36)) continue; // not every pair is linked
        const b = at(c + 1, r2), link = id * 4 + k;
        const target = near.has(id) && near.has(key(c + 1, r2)) ? 1 : 0;
        const gap = target || broken.has(link) ? ease(broken, link, target, quick) : 0;
        // Stop the line at the rim of each neuron.
        const len = Math.hypot(X[b] - X[a], Y[b] - Y[a]) || 1;
        const ux = ((X[b] - X[a]) / len) * RADIUS, uy = ((Y[b] - Y[a]) / len) * RADIUS;
        const ax = X[a] + ux, ay = Y[a] + uy, bx = X[b] - ux, by = Y[b] - uy;
        if (gap < 0.01) { ctx.moveTo(ax, ay); ctx.lineTo(bx, by); }
        else parting.push([ax, ay, bx, by, gap]);
      }
    });
    ctx.stroke();
    for (const [ax, ay, bx, by, gap] of parting) {
      // Each half shrinks back into its own neuron; fully broken, nothing of the link is left.
      const left = 0.5 * (1 - gap * gap * (3 - 2 * gap));
      if (left < 0.012) continue;
      ctx.globalAlpha = LINK * (1 + gap);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + (bx - ax) * left, ay + (by - ay) * left);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (ax - bx) * left, by + (ay - by) * left);
      ctx.stroke();
    }

    // 5. Neurons: small open circles; the ones near the cursor stand out a little.
    const standing: number[][] = [];
    ctx.lineWidth = 0.8;
    ctx.globalAlpha = NODE;
    ctx.beginPath();
    each((_c, _r, i, id) => {
      const target = near.has(id) ? 1 : 0;
      const lift = target || lifted.has(id) ? ease(lifted, id, target, quick) : 0;
      if (lift > 0.01) { standing.push([X[i], Y[i], lift]); return; }
      ctx.moveTo(X[i] + RADIUS, Y[i]);
      ctx.arc(X[i], Y[i], RADIUS, 0, Math.PI * 2);
    });
    ctx.stroke();
    for (const [x, y, lift] of standing) {
      ctx.globalAlpha = NODE + (0.75 - NODE) * lift;
      ctx.beginPath();
      ctx.arc(x, y, RADIUS + 0.7 * lift, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 6. Thin the drawing out underneath the text column, so reading is undisturbed.
    if (w > TEXT_HALF * 2 + 160) {
      const edge = 110, left = w / 2 - TEXT_HALF - edge, span = (TEXT_HALF + edge) * 2;
      const fade = ctx.createLinearGradient(left, 0, left + span, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(edge / span, `rgba(0,0,0,${TEXT_DIM})`);
      fade.addColorStop(1 - edge / span, `rgba(0,0,0,${TEXT_DIM})`);
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = fade;
      ctx.fillRect(left, 0, span, h);
      ctx.globalCompositeOperation = 'source-over';
    }
  };

  readColor();
  resize();

  if (!animate) {
    // Reduced motion: a still network that does not react.
    const still = () => draw(0, 1);
    still();
    window.addEventListener('resize', () => { resize(); still(); });
    window.addEventListener('scroll', still, { passive: true });
    document.addEventListener('themechange', () => { readColor(); still(); });
    return;
  }

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    // Half speed while nothing is happening; every frame while the cursor or the page moves.
    if (now >= busyUntil && now - lastDraw < 30) return;
    const dt = Math.min((now - (lastDraw || now)) / 1000, 0.1) || 0.016;
    lastDraw = now;
    sx += (px - sx) * Math.min(1, dt * 14);
    sy += (py - sy) * Math.min(1, dt * 14);
    draw(now / 1000, dt);
  };
  requestAnimationFrame(frame);

  const busy = () => { busyUntil = performance.now() + 700; };
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', busy, { passive: true });
  document.addEventListener('themechange', readColor);
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    px = e.clientX;
    py = e.clientY;
    if (!present) { sx = px; sy = py; present = true; }
    busy();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { present = false; busy(); });
}
