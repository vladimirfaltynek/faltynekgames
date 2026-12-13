/* Faltynek Games – sdílené doplňky: odznaky App Store, jazyk v adrese (?lang=), SEO popisky, animace při posouvání.
   Načítat PŘED i18n.js. */
{
/* ===== App Store: po vydání hry stačí sem doplnit její Apple ID (číslo z odkazu apps.apple.com/app/id…) ===== */
const APPS = { rezi:'6829424128', zyraball:'', driftholm:'', wickstorm:'', septarium:'' };
const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.5.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-.9-2.4-3.2zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const badge = (id, cls) => '<a class="asb' + (cls ? ' ' + cls : '') + '" href="https://apps.apple.com/app/id' + id + '">' + APPLE + '<span><small data-i="as_pre">Stáhnout v</small><b>App Store</b></span></a>';
document.querySelectorAll('[data-slot]').forEach(el => {
  const id = APPS[el.dataset.slot];
  if (!id || el.children.length) return;
  el.innerHTML = badge(id, el.dataset.size || '');
  /* hra je venku: přepnout štítek „Připravujeme“ na „Již v App Storu“ */
  const sec = document.getElementById(el.dataset.slot);
  const st = sec && sec.querySelector('.state');
  if (st) { st.classList.add('live'); st.dataset.i = 'out'; }
  const dock = document.querySelector('.app[href="#' + el.dataset.slot + '"] i');
  if (dock) dock.dataset.i = 'out';
});
window.FG_APPS = APPS;

/* ===== Jazyk v adrese a SEO popisky podle jazyka ===== */
const canon = document.querySelector('link[rel=canonical]');
const base = canon ? canon.href.split('?')[0] : '';
const md = document.querySelector('meta[name=description]');
document.addEventListener('fg-lang', e => {
  const l = e.detail, url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', l);
    try { history.replaceState(null, '', url); } catch (x) {}
    if (canon) canon.href = base + '?lang=' + l;
  }
  if (md && window.FG) {
    let d = '';
    if (md.dataset.md) d = FG.t(md.dataset.md);
    if (md.dataset.mdRezi && window.REZI) d = (REZI[l] || REZI.cs).desc;
    if (md.dataset.mdGame && window.PODPORA) {
      const g = PODPORA[md.dataset.mdGame], n = g && (g[l] || g.cs).name;
      if (n) d = FG.t('md_sup_game').replace('{g}', n);
    }
    if (d) md.content = d;
  }
});

/* ===== Jemné animace při posouvání ===== */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && 'IntersectionObserver' in window) {
  const SEL = [
    ['.hero h1, .hsub, .hero .lead-bar, .kick', ''],
    ['.dockf, .field', 'rv-s'],
    ['.world .wgrid>div:first-child', ''],
    ['.world .wgrid>.dev', 'rv-r'],
    ['.gal>a, .stc, .more, .card, aside .side, aside .pl', ''],
    ['section.s h2.disp, section.s .lead, .trailer, .feat, .plist li, .shots button, .grid2>div, .logos a, .cta h2, .cta p, .cta .asb', ''],
    ['.field .g', 'rv-s']
  ];
  const els = new Map();
  SEL.forEach(([q, c]) => document.querySelectorAll(q).forEach(el => { if (!els.has(el)) els.set(el, c); }));
  /* nevnořovat animace do sebe */
  const list = [...els.keys()].filter(el => { let p = el.parentElement; while (p) { if (els.has(p)) return false; p = p.parentElement; } return true; });
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el); el.classList.add('in');
    setTimeout(() => { el.classList.remove('rv', 'in', 'rv-r', 'rv-l', 'rv-s'); el.style.removeProperty('--fxd'); }, 1700);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.documentElement.classList.add('fx');
  list.forEach(el => {
    const sib = list.filter(x => x.parentElement === el.parentElement);
    const k = sib.indexOf(el);
    if (k > 0) el.style.setProperty('--fxd', Math.min(k * 90, 450) + 'ms');
    el.classList.add('rv'); if (els.get(el)) el.classList.add(els.get(el));
    io.observe(el);
  });
}

/* ===== 3D náklon a lesk karet (jen myš, ne dotyk) ===== */
const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionOK && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const T = [['.dock .app .ic', 12, '-8px', 1.04], ['a.g', 9, '-8px', 1], ['.feat', 7, '-6px', 1], ['.world .land', 5, '0px', 1], ['.keyart', 5, '0px', 1], ['.stack img', 14, '-6px', 1.05]];
  T.forEach(([q, max, lift, sc]) => document.querySelectorAll(q).forEach(el => {
    el.classList.add('tilt'); el.style.setProperty('--lift', lift); el.style.setProperty('--sc', sc);
    if (el.tagName !== 'IMG') { const g = document.createElement('span'); g.className = 'glare'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g); }
    const host = el.closest('.app') || el;
    let raf = 0;
    host.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.classList.remove('tilt-out'); el.classList.add('tilting');
        el.style.setProperty('--ry', ((x - .5) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - y) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
    });
    host.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.classList.remove('tilting'); el.classList.add('tilt-out'); });
  }));
}

/* ===== Paralaxa v úvodu: pozadí a postavičky jedou různou rychlostí ===== */
if (motionOK) {
  const P = [];
  const add = (q, sp) => document.querySelectorAll(q).forEach((el, k) => P.push([el, typeof sp === 'function' ? sp(k, el) : sp]));
  add('.htop .blob', k => [.35, .2, .5][k % 3]);
  add('.htop .fic', k => [-.28, -.14, -.22, -.34, -.18][k % 5]);
  add('.htop .bub', -.2);
  add('.htop .spk', k => [.45, .3, .6][k % 3]);
  add('.hero .hdec .lf, .hero .hdec .spk', k => [.32, .18, .5, .26][k % 4]);
  add('.hgrid .keyart', -.06);
  add('.hgrid .hbadge', -.2);
  add('.ghero .spk', k => [.35, .2, .5][k % 3]);
  add('.gh .ic', -.12);
  add('.hero h1, .hsub, .gh>div:last-child', .08);
  add('.dockf .dock', -.05);
  if (P.length) {
    const hero = document.querySelector('.hero, .ghero');
    let tick = 0;
    const run = () => {
      tick = 0;
      const y = window.scrollY, lim = (hero ? hero.offsetHeight : 900) + 200;
      if (y > lim) return;
      P.forEach(([el, sp]) => { el.style.transform = 'translate3d(0,' + (y * sp).toFixed(1) + 'px,0)'; });
    };
    addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(run); }, { passive: true });
    run();
  }
}

/* ===== Plynulé přechody mezi stránkami ===== */
if (motionOK) {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host || !/\.html$|\/$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && (u.hash || u.search === location.search)) return; /* kotva na stejné stránce */
    e.preventDefault();
    document.documentElement.classList.add('pg-out');
    setTimeout(() => { location.href = u.href; }, 210);
  });
  addEventListener('pageshow', () => document.documentElement.classList.remove('pg-out'));
}

/* ===== Sezónní sníh: od 1. prosince do 6. ledna (Tři králové), pak se sám vypne ===== */
const now = new Date(), mo = now.getMonth(), day = now.getDate();
if (motionOK && (mo === 11 || (mo === 0 && day <= 6))) {
  const cv = document.createElement('canvas'); cv.className = 'snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const cx = cv.getContext('2d');
  let W = 0, H = 0, flakes = [], run = true;
  const dk = matchMedia('(prefers-color-scheme: dark)'); let edge = dk.matches ? .35 : .85; dk.addEventListener && dk.addEventListener('change', () => edge = dk.matches ? .35 : .85);
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, Math.max(28, W / 18)));
    while (flakes.length < n) flakes.push(mk(true)); flakes.length = n;
  };
  const mk = any => ({ x: Math.random() * W, y: any ? Math.random() * H : -10, r: 1.8 + Math.random() * 3.4, v: .35 + Math.random() * .9, w: Math.random() * 6.28, ws: .006 + Math.random() * .014, a: .55 + Math.random() * .4 });
  const draw = () => {
    if (!run) return;
    cx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v; f.w += f.ws; f.x += Math.sin(f.w) * .45;
      if (f.y > H + 10) Object.assign(f, mk(false));
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      const g = cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      g.addColorStop(0, 'rgba(255,255,255,' + f.a + ')'); g.addColorStop(.5, 'rgba(255,255,255,' + f.a * .9 + ')'); g.addColorStop(1, 'rgba(120,160,210,' + f.a * edge + ')');
      cx.fillStyle = g; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    }
    requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { const r = !document.hidden; if (r && !run) { run = true; draw(); } else run = r; });
  draw();
}

/* ===== Galerie v rámečku iPhonu ===== */
{
  const SH = {cs:'CZ',sk:'SK',de:'DE',it:'IT',es:'ES',pl:'PL',en:'EN','pt-BR':'PT'};
  const ARR = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
  const tr = k => (window.FG && FG.t(k)) || '';
  let lb = null, lbList = [], lbK = 0;
  const lbShow = k => { lbK = (k + lbList.length) % lbList.length; lb.querySelector('img').src = lbList[lbK]; lb.querySelector('.c').textContent = (lbK + 1) + ' / ' + lbList.length; };
  const lbOpen = (list, k) => {
    if (!list.length) return;
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'iplb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<img alt=""><button type="button" class="x">×</button><button type="button" class="p">' + ARR(-1) + '</button><button type="button" class="n">' + ARR(1) + '</button><div class="c"></div>';
      document.body.appendChild(lb);
      const close = () => { lb.classList.remove('open'); document.documentElement.style.overflow = ''; };
      lb.addEventListener('click', e => { if (e.target.closest('.p')) lbShow(lbK - 1); else if (e.target.closest('.n')) lbShow(lbK + 1); else if (e.target.closest('.x') || e.target === lb) close(); });
      document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') lbShow(lbK - 1); if (e.key === 'ArrowRight') lbShow(lbK + 1); });
      let sx = null; lb.addEventListener('pointerdown', e => sx = e.clientX); lb.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) lbShow(lbK + (e.clientX < sx ? 1 : -1)); sx = null; });
    }
    lb.querySelector('.x').setAttribute('aria-label', tr('g_close')); lb.querySelector('.p').setAttribute('aria-label', tr('g_prev')); lb.querySelector('.n').setAttribute('aria-label', tr('g_next'));
    lbList = list; lbShow(k); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden';
  };
  document.querySelectorAll('[data-iph]').forEach(box => {
    box.classList.add('iph'); if (box.hasAttribute('data-port')) box.classList.add('port');
    box.innerHTML = '<div class="iph-frame"><div class="iph-scr" tabindex="0" role="region" aria-roledescription="carousel"><span class="iph-isl"></span><div class="iph-trk"></div></div></div>'
      + '<button type="button" class="iph-nav iph-prev">' + ARR(-1) + '</button><button type="button" class="iph-nav iph-next">' + ARR(1) + '</button><div class="iph-dots"></div>';
    const scr = box.querySelector('.iph-scr'), trk = box.querySelector('.iph-trk'), dots = box.querySelector('.iph-dots');
    let list = [], k = 0, timer = 0, hover = false;
    const auto = +box.dataset.auto || 0;
    const go = (n, user) => {
      if (!list.length) return;
      k = (n + list.length) % list.length; trk.style.transform = 'translateX(' + (-k * 100) + '%)';
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === k));
      if (user) restart();
    };
    const restart = () => { clearInterval(timer); if (auto && motionOK) timer = setInterval(() => { if (!hover && !document.hidden && inView) go(k + 1); }, auto); };
    const build = () => {
      if (box.dataset.video) {
        if (trk.querySelector('video')) return;
        trk.innerHTML = '<video muted loop playsinline preload="metadata" poster="' + (box.dataset.poster || '') + '" src="' + box.dataset.video + '"></video>';
        dots.hidden = true; box.querySelectorAll('.iph-nav').forEach(b => b.hidden = true); box.classList.add('iph-vid');
        const v = trk.querySelector('video'); v.muted = true;
        const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && motionOK) play(); else v.pause(); }), { threshold: .25 }).observe(box);
        else if (motionOK) play();
        scr.addEventListener('click', () => v.paused ? play() : v.pause());
        return;
      }
      const l = (window.FG && FG.lang) || 'cs';
      list = box.dataset.iph === 'rezi' ? Array.from({ length: 10 }, (_, i) => 'img/rezi/Rezi_' + SH[l] + '_' + String(i + 1).padStart(2, '0') + '.jpg') : (box.dataset.shots || '').split(',').filter(Boolean);
      trk.innerHTML = list.map((s, i) => '<img src="' + s + '" alt="" ' + (i > 1 ? 'loading="lazy"' : '') + ' draggable="false">').join('');
      trk.querySelectorAll('img').forEach(im => im.loading = 'eager');
      dots.innerHTML = list.map((_, i) => '<button type="button" aria-label="' + tr('g_shot') + ' ' + (i + 1) + '"></button>').join('');
      box.querySelector('.iph-prev').setAttribute('aria-label', tr('g_prev')); box.querySelector('.iph-next').setAttribute('aria-label', tr('g_next'));
      box.querySelector('.iph-nav.iph-prev').hidden = box.querySelector('.iph-nav.iph-next').hidden = list.length < 2;
      dots.hidden = list.length < 2;
      go(Math.min(k, list.length - 1));
    };
    let inView = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => inView = e.isIntersecting)).observe(box);
    box.querySelector('.iph-prev').addEventListener('click', () => go(k - 1, true));
    box.querySelector('.iph-next').addEventListener('click', () => go(k + 1, true));
    dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go([...dots.children].indexOf(b), true); });
    scr.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { go(k - 1, true); e.preventDefault(); } if (e.key === 'ArrowRight') { go(k + 1, true); e.preventDefault(); } if (e.key === 'Enter') lbOpen(list, k); });
    box.addEventListener('mouseenter', () => hover = true); box.addEventListener('mouseleave', () => hover = false);
    /* tažení prstem / myší */
    let sx = null, sy = 0, dx = 0, axis = '';
    scr.addEventListener('pointerdown', e => { if (e.button || box.dataset.video) return; sx = e.clientX; sy = e.clientY; dx = 0; axis = ''; });
    scr.addEventListener('pointermove', e => {
      if (sx === null) return;
      const mx = e.clientX - sx, my = e.clientY - sy;
      if (!axis && (Math.abs(mx) > 6 || Math.abs(my) > 6)) { axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'; if (axis === 'x') { scr.classList.add('drag'); try { scr.setPointerCapture(e.pointerId); } catch (x) {} } }
      if (axis !== 'x') return;
      dx = mx; trk.style.transform = 'translateX(calc(' + (-k * 100) + '% + ' + dx + 'px))';
    });
    const end = e => {
      if (sx === null) return;
      const was = axis; sx = null; scr.classList.remove('drag');
      if (was === 'x') { const w = scr.offsetWidth; go(Math.abs(dx) > Math.min(70, w * .15) ? k + (dx < 0 ? 1 : -1) : k, true); }
      else if (!was && e.type === 'pointerup') lbOpen(list, k);
    };
    scr.addEventListener('pointerup', end); scr.addEventListener('pointercancel', end);
    document.addEventListener('fg-lang', () => setTimeout(build, 0));
    build(); restart();
  });
}
}
