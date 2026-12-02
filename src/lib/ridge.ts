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
  { base: 430, amp: 110, rough: .55, seed: 7, col: '#67698c', bot: '#373e57', rim: .35, k: .38, peaks: [[.18, 60, .08]] },
  { base: 470, amp: 130, rough: .56, seed: 21, col: '#4f5473', bot: '#1e2332', rim: .28, k: .28, peaks: [[.55, 70, .1]] },
  { base: 520, amp: 140, rough: .58, seed: 5, col: '#373e57', bot: '#1e2332', rim: .32, k: .2, peaks: [[.72, 170, .06], [.78, 90, .05]] },
  { base: 590, amp: 120, rough: .6, seed: 13, col: '#1e2332', bot: '#0f1218', rim: .22, k: .1, peaks: [[.3, 60, .12]] },
  { base: 650, amp: 80, rough: .62, seed: 3, col: '#151924', bot: '#0f1218', rim: .14, k: 0, peaks: [] },
];

/** Shallower range for inner-page headers, varied by seed. */
export const pageLayers = (seed: number): Layer[] => {
  const r = rng(seed);
  return [
    { base: 520, amp: 120, rough: .55, seed: seed + 1, col: '#67698c', bot: '#373e57', rim: .3, k: .3, peaks: [[.2 + r() * .6, 90, .08]] },
    { base: 575, amp: 120, rough: .57, seed: seed + 2, col: '#373e57', bot: '#1e2332', rim: .28, k: .18, peaks: [[.2 + r() * .6, 110, .07]] },
    { base: 620, amp: 90, rough: .6, seed: seed + 3, col: '#1e2332', bot: '#0f1218', rim: .2, k: .08, peaks: [] },
    { base: 655, amp: 50, rough: .62, seed: seed + 4, col: '#151924', bot: '#0f1218', rim: .12, k: 0, peaks: [] },
  ];
};
