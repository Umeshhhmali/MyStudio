// Seeded random + midpoint-displacement ridges, run at build time to draw mountains as static SVG.
export const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Peak = [x: number, height: number, width: number];

/** n must be 2^k + 1 (33, 65, 129…) */
export function ridge(n: number, base: number, amp: number, rough: number, seed: number, peaks: Peak[] = []) {
  const r = rng(seed);
  const a = new Array<number>(n).fill(0);
  a[0] = base + (r() - 0.5) * amp;
  a[n - 1] = base + (r() - 0.5) * amp;
  let step = n - 1, s = amp;
  while (step > 1) {
    const h = step / 2;
    for (let i = h; i < n; i += step) a[i] = (a[i - h] + a[i + h]) / 2 + (r() - 0.5) * s;
    s *= rough; step = h;
  }
  return a.map((y, i) => {
    const x = i / (n - 1);
    let d = 0;
    for (const [px, ph, pw] of peaks) d += ph * Math.exp(-(((x - px) / pw) ** 2));
    return y - d;
  });
}

export function toPath(ys: number[], W: number, H: number, closed = true) {
  const st = W / (ys.length - 1);
  const pts = ys.map((y, i) => `${(i * st).toFixed(1)} ${y.toFixed(1)}`);
  return closed ? `M0 ${H} L${pts.join(' L')} L${W} ${H} Z` : `M${pts.join(' L')}`;
}

export interface Layer { base: number; amp: number; rough: number; seed: number; col: string; bot: string; rim: number; k: number; peaks: Peak[] }

export const heroLayers: Layer[] = [
  { base: 410, amp: 120, rough: .6, seed: 7, col: '#7a7da3', bot: '#3f4663', rim: .5, k: .38, peaks: [[.14, 70, .06], [.42, 40, .05]] },
  { base: 455, amp: 140, rough: .62, seed: 21, col: '#565b7e', bot: '#262c40', rim: .42, k: .28, peaks: [[.55, 90, .07], [.9, 60, .05]] },
  { base: 510, amp: 150, rough: .64, seed: 5, col: '#3c4360', bot: '#1e2332', rim: .48, k: .2, peaks: [[.72, 200, .05], [.79, 110, .04], [.66, 70, .03]] },
  { base: 585, amp: 120, rough: .64, seed: 13, col: '#232839', bot: '#141822', rim: .3, k: .1, peaks: [[.28, 80, .08], [.08, 50, .05]] },
  { base: 640, amp: 70, rough: .66, seed: 3, col: '#161a25', bot: '#0f1218', rim: .2, k: 0, peaks: [[.95, 60, .05]] },
];

/** Shallower range for inner-page headers, varied by seed. */
export const pageLayers = (seed: number): Layer[] => {
  const r = rng(seed);
  return [
    { base: 500, amp: 130, rough: .6, seed: seed + 1, col: '#7a7da3', bot: '#3f4663', rim: .45, k: .3, peaks: [[.15 + r() * .3, 80, .06]] },
    { base: 560, amp: 130, rough: .62, seed: seed + 2, col: '#4a4f70', bot: '#1e2332', rim: .42, k: .18, peaks: [[.5 + r() * .35, 140, .05], [.3 + r() * .2, 60, .04]] },
    { base: 615, amp: 100, rough: .64, seed: seed + 3, col: '#232839', bot: '#141822', rim: .3, k: .08, peaks: [[r(), 50, .06]] },
    { base: 655, amp: 50, rough: .66, seed: seed + 4, col: '#161a25', bot: '#0f1218', rim: .18, k: 0, peaks: [] },
  ];
};

/**
 * Rock detail for a ridge: lit faces (moonlight from the upper left), shadowed faces and gullies.
 * Returns SVG path strings to lay over the ridge fill.
 */
export function crags(ys: number[], W: number, seed = 1, minProm = 22, depthK = 1.5) {
  const n = ys.length, st = W / (n - 1), r = rng(seed);
  const lit: string[] = [], shade: string[] = [], gul: string[] = [];
  for (let j = 1; j < n - 1; j++) {
    if (!(ys[j] < ys[j - 1] && ys[j] <= ys[j + 1])) continue;
    let k = j; while (k > 0 && ys[k - 1] >= ys[k]) k--;
    let m = j; while (m < n - 1 && ys[m + 1] >= ys[m]) m++;
    const prom = Math.min(ys[k], ys[m]) - ys[j];
    if (prom < minProm) continue;
    const px = j * st, py = ys[j], depth = prom * depthK;
    const bx = (px + (m - j) * st * .22).toFixed(1), by = (py + depth).toFixed(1);
    let d = `M${(k * st).toFixed(1)} ${ys[k].toFixed(1)}`;
    for (let i = k + 1; i <= j; i++) d += ` L${(i * st).toFixed(1)} ${ys[i].toFixed(1)}`;
    lit.push(d + ` L${bx} ${by} Z`);
    let s = `M${px.toFixed(1)} ${py.toFixed(1)}`;
    for (let i = j + 1; i <= m; i++) s += ` L${(i * st).toFixed(1)} ${ys[i].toFixed(1)}`;
    shade.push(s + ` L${bx} ${by} Z`);
    const count = 2 + Math.floor(r() * 3);
    for (let g = 0; g < count; g++) {
      let x = px + (r() - .5) * (m - k) * st * .35, y = py + prom * (.12 + r() * .2);
      let p = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const segs = 3 + Math.floor(r() * 3), len = depth * (.35 + r() * .4);
      for (let q = 0; q < segs; q++) { x += (r() - .5) * 12; y += len / segs; p += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
      gul.push(p);
    }
  }
  return { lit: lit.join(' '), shade: shade.join(' '), gul: gul.join(' ') };
}
