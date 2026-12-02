// Client behaviour shared by every page: star sky, reveal, nav, parallax, ascent trail, pointer effects, form.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

export function init() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  let mx = 0;

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.rv').forEach((el) => io.observe(el));

  /* mobile menu */
  const menu = $('#menu'), links = $('#links'), nav = $('#nav');
  menu?.addEventListener('click', () => { const o = links!.classList.toggle('open'); menu.setAttribute('aria-expanded', String(o)); });

  /* parallax ranges + hero fade + ascent trail */
  const ranges = $$<SVGGElement>('[data-range] g');
  const fades = $$('[data-fade]');
  const ascent = $('[data-ascent]');
  let trail: SVGPathElement | null = null, L = 0, stops: number[] = [], dots: SVGGElement[] = [], campEls: HTMLElement[] = [];
  if (ascent) {
    trail = $<SVGPathElement>('.trail', ascent)!; L = trail.getTotalLength();
    trail.style.strokeDasharray = String(L); trail.style.strokeDashoffset = String(L);
    stops = JSON.parse(ascent.dataset.stops || '[]');
    const g = $<SVGGElement>('.dots', ascent)!;
    g.innerHTML = stops.map((s, i) => { const p = trail!.getPointAtLength(L * s); return `<g><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="13" fill="#0f1218" stroke="#67698c"/><text x="${p.x.toFixed(1)}" y="${(p.y + 5).toFixed(1)}" text-anchor="middle" font-family="Big Shoulders Display,sans-serif" font-weight="800" font-size="15" fill="#b8a2c6">${i + 1}</text></g>`; }).join('');
    dots = $$<SVGGElement>('g', g); campEls = $$('.camps li', ascent);
  }
  let last = 0;
  const onScroll = () => {
    const y = scrollY, h = innerHeight;
    if (!reduce && y < h * 1.3) {
      ranges.forEach((g) => (g.style.transform = `translateY(${(y * +(g.dataset.k || 0)).toFixed(1)}px)`));
      fades.forEach((f) => { f.style.transform = `translateY(${y * .4}px)`; f.style.opacity = String(Math.max(0, 1 - y / (h * .6))); });
    }
    if (ascent && trail) {
      const r = ascent.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (h * .75 - r.top) / (r.height * .8)));
      trail.style.strokeDashoffset = String(L * (1 - p));
      stops.forEach((s, i) => {
        const on = p >= s - .02;
        campEls[i]?.classList.toggle('on', on);
        dots[i]?.querySelector('circle')?.setAttribute('fill', on ? '#b8a2c6' : '#0f1218');
        dots[i]?.querySelector('text')?.setAttribute('fill', on ? '#0f1218' : '#b8a2c6');
      });
      $('.flag', ascent)?.setAttribute('opacity', p >= .99 ? '1' : '0');
    }
    nav?.classList.toggle('hide', y > last && y > 300 && !links?.classList.contains('open'));
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* pointer effects */
  if (fine && !reduce) {
    const glow = $('#glow');
    addEventListener('pointermove', (e) => { if (glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; } mx = e.clientX / innerWidth - .5; });
    $$('.card').forEach((c) => {
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 7}deg)`; });
      c.addEventListener('pointerleave', () => (c.style.transform = ''));
    });
    $$('.mag').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
  }

  /* work filter (work page) */
  const filters = $$('[data-filter]');
  filters.forEach((f) => f.addEventListener('click', () => {
    const v = f.dataset.filter!;
    filters.forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
    $$('.proj').forEach((p) => p.classList.toggle('hidden', v !== 'All' && p.dataset.tag !== v));
  }));

  /* enquiry form (demo — connect to your email/CRM) */
  const form = $<HTMLFormElement>('#form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $<HTMLInputElement>('#fname')!, m = $<HTMLInputElement>('#femail')!, ok = $('#ok')!;
    if (!n.value.trim()) { n.focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(m.value)) { m.focus(); return; }
    ok.textContent = `Thanks, ${n.value.trim()}. This demo form doesn't send yet — connect it to your email or CRM to receive enquiries.`;
    ok.style.display = 'block';
  });

  /* star sky */
  const cv = $<HTMLCanvasElement>('#sky');
  const ctx = cv?.getContext('2d');
  if (!cv || !ctx) return;
  type Star = [x: number, y: number, r: number, ph: number, sp: number, lilac: boolean];
  let W = 0, H = 0, stars: Star[] = [], shoot: { x: number; y: number; l: number } | null = null, nextShoot = 2500;
  const rand = (() => { let s = 99; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  const build = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round((W * H) / 2600); stars = [];
    for (let i = 0; i < n; i++) {
      let x = rand() * W, y = rand() * H;
      if (rand() < .45) { const t = rand(); x = t * W * 1.2 - W * .1; y = H * .62 - t * H * .5 + (rand() - .5) * H * .18; }
      stars.push([x, y, rand() * 1.3 + .2, rand() * 6.28, .5 + rand() * 1.5, rand() < .12]);
    }
  };
  build(); addEventListener('resize', build);
  const sky = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const off = (scrollY * .04) % H;
    for (const s of stars) {
      const a = reduce ? .8 : .45 + .55 * Math.sin(t * .001 * s[4] + s[3]);
      let y = s[1] - off; if (y < 0) y += H;
      const x = s[0] + mx * s[2] * -6;
      ctx.globalAlpha = Math.max(.08, a); ctx.fillStyle = s[5] ? '#b8a2c6' : '#ece8f3';
      ctx.beginPath(); ctx.arc(x, y, s[2], 0, 6.29); ctx.fill();
      if (s[2] > 1.25) { ctx.globalAlpha = a * .25; ctx.beginPath(); ctx.arc(x, y, s[2] * 3, 0, 6.29); ctx.fill(); }
    }
    if (!reduce) {
      if (!shoot && t > nextShoot) { shoot = { x: Math.random() * W * .7 + W * .2, y: Math.random() * H * .35, l: 0 }; nextShoot = t + 4000 + Math.random() * 5000; }
      if (shoot) {
        shoot.l += 14; const len = Math.min(shoot.l, 140), x = shoot.x - shoot.l * .9, y = shoot.y + shoot.l * .45;
        const g = ctx.createLinearGradient(x, y, x + len * .9, y - len * .45);
        g.addColorStop(0, 'rgba(236,232,243,.9)'); g.addColorStop(1, 'rgba(236,232,243,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * .9, y - len * .45); ctx.stroke();
        if (shoot.l > 520) shoot = null;
      }
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(sky);
  };
  requestAnimationFrame(sky);
}
