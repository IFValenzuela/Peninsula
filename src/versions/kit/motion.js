import { asset } from './hooks';

// Real recorded movement (mocap.cs.cmu.edu, NSF EIA-0196217), drawn the way Marey photographed walking in the 1880s
const J = Object.fromEntries(['head', 'neck', 'throat', 'chest', 'back', 'root', 'shL', 'elL', 'wrL', 'haL', 'shR', 'elR', 'wrR', 'haR', 'hipL', 'knL', 'anL', 'toL', 'hipR', 'knR', 'anR', 'toR'].map((k, i) => [k, i]));
// Flesh on the recorded joints: [from, to, radius, radius], metres
const LIMBS = [['throat', 'chest', .062, .118], ['chest', 'back', .118, .104], ['back', 'root', .104, .112], ['hipL', 'hipR', .1, .1], ['shL', 'shR', .062, .062], ['shL', 'chest', .06, .1], ['shR', 'chest', .06, .1],
  ['neck', 'throat', .05, .062], ['shL', 'elL', .056, .042], ['elL', 'wrL', .042, .028], ['wrL', 'haL', .032, .02], ['shR', 'elR', .056, .042], ['elR', 'wrR', .042, .028], ['wrR', 'haR', .032, .02],
  ['hipL', 'knL', .092, .058], ['knL', 'anL', .06, .036], ['anL', 'toL', .042, .026], ['hipR', 'knR', .092, .058], ['knR', 'anR', .06, .036], ['anR', 'toR', .042, .026]].map(([a, b, r, q]) => [J[a], J[b], r, q]);
export const JOINTS = { rodilla: [J.knL, J.knR], cadera: [J.hipL, J.hipR], columna: [J.chest, J.back], hombro: [J.shL, J.shR], pie: [J.anL, J.anR] };

let data;
export const loadMotion = () => (data ??= fetch(asset('v/mov.json')).then((r) => r.json()));

/** Glue clips end to end; `slide` moves the film under someone who stays in place (metres per second); `prone` lays them on the water */
export function strip(d, list) {
  const frames = []; let off = 0;
  for (const { clip, slide = 0, gap = 0.15, from = 0, to = 1, prone } of list) {
    const c = d.clips[clip], a = Math.floor(from * c.n), b = Math.floor(to * c.n), set = [];
    for (let f = a; f < b; f++) {
      const p = new Float32Array(66);
      for (let j = 0; j < 22; j++) {
        const i = (f * 22 + j) * 3, x = c.p[i] / d.scale, y = c.p[i + 1] / d.scale;
        p[j * 3] = (prone ? y : x) + (f - a) / 30 * slide; p[j * 3 + 1] = prone ? 1.05 - x : y; p[j * 3 + 2] = c.p[i + 2] / d.scale;
      }
      set.push(p);
    }
    let min = Infinity, max = -Infinity; for (const p of set) for (let j = 0; j < 66; j += 3) { min = Math.min(min, p[j]); max = Math.max(max, p[j]); }
    for (const p of set) { for (let j = 0; j < 66; j += 3) p[j] += off - min; frames.push(p); }
    off += max - min + gap;
  }
  return { frames, bodies: [], width: off, height: Math.max(...frames.map((p) => { let m = 0; for (let j = 1; j < 66; j += 3) m = Math.max(m, p[j]); return m; })) + .05 };
}

/** One person as a single outline, in metres */
function body(s, f) {
  if (s.bodies[f]) return s.bodies[f];
  const p = s.frames[f], b = new Path2D();
  for (const [i, j, r, q] of LIMBS) {
    const x0 = p[i * 3], y0 = p[i * 3 + 1], x1 = p[j * 3], y1 = p[j * 3 + 1], a = Math.atan2(y1 - y0, x1 - x0), l = Math.hypot(x1 - x0, y1 - y0), k = l > Math.abs(r - q) ? Math.acos((r - q) / l) : 0;
    if (!k) { const [cx, cy, m] = r > q ? [x0, y0, r] : [x1, y1, q]; b.moveTo(cx + m, cy); b.arc(cx, cy, m, 0, 7); b.closePath(); continue; }
    b.moveTo(x0 + Math.cos(a + k) * r, y0 + Math.sin(a + k) * r); b.arc(x0, y0, r, a + k, a - k + 2 * Math.PI); b.arc(x1, y1, q, a - k, a + k); b.closePath();
  }
  const nx = p[J.neck * 3], ny = p[J.neck * 3 + 1], hx = p[0] - nx, hy = p[1] - ny, a = Math.atan2(hy, hx), cx = nx + hx * .66, cy = ny + hy * .66;
  b.moveTo(cx + Math.cos(a) * .122, cy + Math.sin(a) * .122); b.ellipse(cx, cy, .122, .094, a, 0, 2 * Math.PI); b.closePath();
  return (s.bodies[f] = b);
}

/**
 * Draw frames [0, upTo]. o: scale, x, y (ground), w, step, ink, light, joints + hot (paths to bring out), now, nowInk
 */
export function drawStrip(g, s, upTo, o) {
  const { scale, x, y, step = 4, ink, light, joints, hot, w } = o, F = s.frames, n = Math.min(F.length - 1, Math.floor(upTo));
  if (n < 0) return;
  const X = (p, j) => x + p[j * 3] * scale, Y = (p, j) => y - p[j * 3 + 1] * scale, seen = (p) => { const q = X(p, 5); return q > -scale && q < w + scale; };
  g.lineJoin = g.lineCap = 'round'; g.globalCompositeOperation = light ? 'lighter' : 'multiply';
  g.save(); g.translate(x, y); g.scale(scale, -scale); g.fillStyle = g.strokeStyle = ink; g.lineWidth = 1 / scale;
  for (let f = n - (n % step); f >= 0; f -= step) {
    if (!seen(F[f])) continue;
    const age = o.now === false ? .45 : Math.exp(-(n - f) / 34), b = body(s, f);
    g.globalAlpha = (light ? .05 + .17 * age : .045 + .09 * age); g.fill(b);
  }
  g.restore();
  const trail = (j, col, a, lw) => { g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let f = 0; f <= n; f++) (f ? g.lineTo(X(F[f], j), Y(F[f], j)) : g.moveTo(X(F[f], j), Y(F[f], j))); g.stroke(); };
  if (joints) {
    g.globalCompositeOperation = 'source-over';
    joints.forEach((j, i) => { trail(j, hot, i ? .45 : 1, i ? 2 : 4); if (i) return; g.globalAlpha = 1; for (let f = 0; f <= n; f += step) { g.beginPath(); g.arc(X(F[f], j), Y(F[f], j), 6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.stroke(); } });
  } else for (const j of [J.head, J.knL, J.anL, J.anR]) trail(j, ink, light ? .5 : .45, 1.25);
  if (o.now !== false) {
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.save(); g.shadowColor = light ? 'rgba(150,205,255,.75)' : 'transparent'; g.shadowBlur = scale * .16;
    g.translate(x, y); g.scale(scale, -scale); const q = g.createLinearGradient(0, s.height, 0, 0); q.addColorStop(0, o.nowInk[0]); q.addColorStop(1, o.nowInk[1]); g.fillStyle = q; g.fill(body(s, n)); g.restore();
  }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}

/** Match the canvas to its box; returns [ctx, width, height] in CSS pixels, cleared */
export function sheet(c) {
  const d = Math.min(innerWidth > 1600 ? 1.5 : 2, devicePixelRatio), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  return [g, w, h];
}
