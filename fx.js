/* Faltynek Games – sdílené doplňky: odznaky App Store, SEO popisky, animace při posouvání.
   Načítat PŘED i18n.js. */
{
/* ===== App Store: po vydání hry stačí sem doplnit její Apple ID (číslo z odkazu apps.apple.com/app/id…) ===== */
const APPS = { rezi:'6829424128', zyraball:'6838043397', sudoku:'6848313660', acorn:'6849767468', ludo:'6853034376', mahjong:'', solitaire:'', saltgrid:'', driftholm:'', wickstorm:'', septarium:'' };
const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.5.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-.9-2.4-3.2zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const badge = (id, cls) => '<a class="asb' + (cls ? ' ' + cls : '') + '" href="https://apps.apple.com/app/id' + id + '">' + APPLE + '<span><small data-i="as_pre">Stáhnout v</small><b>App Store</b></span></a>';
document.querySelectorAll('[data-slot]').forEach(el => {
  const id = APPS[el.dataset.slot];
  /* tlačítko „Připravujeme“ (.soon) se po doplnění ID samo vymění za odznak App Store */
  if (!id || (el.children.length && !el.querySelector('.soon'))) return;
  el.innerHTML = badge(id, el.dataset.size || '');
  /* hra je venku: přepnout štítek „Připravujeme“ na „Již v App Storu“ */
  const sec = document.getElementById(el.dataset.slot);
  const st = sec && sec.querySelector('.state');
  if (st) { st.classList.add('live'); st.dataset.i = 'out'; }
  const dock = document.querySelector('.app[href$="#' + el.dataset.slot + '"] i');
  if (dock) dock.dataset.i = 'out';
});
window.FG_APPS = APPS;

/* ===== SEO popisky podle jazyka =====
   Každý jazyk má vlastní statickou stránku (/de/, /en/rezi.html …), kterou vyrábí nastroje/generuj-jazyky.js. */
const page = (window.FG_PAGE && FG_PAGE.page) || 'index.html';
const md = document.querySelector('meta[name=description]');
document.addEventListener('fg-lang', e => {
  const l = e.detail;
  if (md && window.FG) {
    let d = '';
    if (md.dataset.md) d = FG.t(md.dataset.md);
    if (md.dataset.mdRezi && window.REZI) d = (REZI[l] || REZI.cs).desc;
    if (md.dataset.mdZyra && window.ZYRA) d = (ZYRA[l] || ZYRA.cs).desc;
    if (md.dataset.mdSudoku && window.SUDOKU) d = (SUDOKU[l] || SUDOKU.cs).desc;
    if (md.dataset.mdAcorn && window.ACORN) d = (ACORN[l] || ACORN.cs).desc;
    if (md.dataset.mdLudo && window.LUDO) d = (LUDO[l] || LUDO.cs).desc;
    if (md.dataset.mdMahjong && window.MAHJONG) d = (MAHJONG[l] || MAHJONG.cs).desc;
    if (md.dataset.mdSolitaire && window.SOLITAIRE) d = (SOLITAIRE[l] || SOLITAIRE.cs).desc;
    if (md.dataset.mdSaltgrid && window.SALTGRID) d = (SALTGRID[l] || SALTGRID.cs).desc;
    if (md.dataset.mdWick && window.WICK) d = (WICK[l] || WICK.cs).desc;
    if (md.dataset.mdGame && window.PODPORA) {
      const g = PODPORA[md.dataset.mdGame], n = g && (g[l] || g.cs).name;
      if (n) d = FG.t('md_sup_game').replace('{g}', n);
    }
    if (d) md.content = d;
  }
  const tt = document.querySelector('title[data-tt]');
  if (tt && window.FG && FG.t(tt.dataset.tt)) document.title = FG.t(tt.dataset.tt);
  if (window.FG) schema(l);
});
/* strukturovaná data (schema.org): názvy a popisy her v jazyce stránky + drobečková navigace */
const schema = l => {
  const el = document.getElementById('ld'); if (!el) return;
  let d; try { d = JSON.parse(el.textContent); } catch (x) { return; }
  const K = { rezi:'rezi_d', zyraball:'zyra_d', sudoku:'sudoku_d', acorn:'acorn_d', ludo:'ludo_d', mahjong:'mj_d', solitaire:'so_d', saltgrid:'sg_d', driftholm:'drift_d', wickstorm:'wick_d', septarium:'sept_d' };
  const site = 'https://faltynekgames.cz/', u = p => site + (FG.url ? FG.url(l, p || 'index.html').replace(/^\.\/$/, '') : p);
  d['@graph'] = d['@graph'].filter(n => n['@type'] !== 'BreadcrumbList');
  d['@graph'].forEach(n => {
    const k = (n['@id'] || '').split('#')[1]; if (K[k]) n.description = FG.t(K[k]); if (k === 'rezi') n.name = FG.t('rezi_n'); if (k === 'zyraball') n.name = FG.t('zyra_n'); if (k === 'sudoku') n.name = FG.t('sudoku_n'); if (k === 'acorn') n.name = FG.t('acorn_n'); if (k === 'wickstorm') n.name = FG.t('wick_n');
    /* odkaz na stránku hry v jazyce této stránky (identifikátory @id zůstávají stejné) */
    if (k && k !== 'org' && typeof n.url === 'string' && n.url.indexOf(site) === 0) { const m = n.url.slice(site.length).replace(/^[a-z]{2}(-br)?\//, ''); if (m === '' || /^[\w-]+\.html$/.test(m)) n.url = u(m || 'index.html'); }
  });
  const C = [['Faltynek Games', '']];
  if (/^podpora/.test(page)) C.push([FG.t('nav_support'), 'podpora.html']);
  if (page === 'podpora-rezi.html' || page === 'rezi.html') C.push([FG.t('rezi_n'), page]);
  if (page === 'podpora-zyraball.html' || page === 'zyraball.html') C.push([FG.t('zyra_n'), page]);
  if (page === 'podpora-sudoku-zalud.html' || page === 'sudoku-zalud.html') C.push([FG.t('sudoku_n'), page]);
  if (page === 'podpora-acorn-brain-games.html' || page === 'acorn-brain-games.html') C.push([FG.t('acorn_n'), page]);
  if (page === 'podpora-acorn-ludo.html' || page === 'acorn-ludo.html') C.push([FG.t('ludo_n'), page]);
  if (page === 'podpora-acorn-mahjong.html' || page === 'acorn-mahjong.html') C.push([FG.t('mj_n'), page]);
  if (page === 'podpora-acorn-special-solitaire.html' || page === 'acorn-special-solitaire.html') C.push([FG.t('so_n'), page]);
  if (page === 'podpora-saltgrid.html' || page === 'saltgrid.html') C.push([FG.t('sg_n'), page]);
  if (page === 'podpora-wickstorm.html' || page === 'wickstorm.html') C.push([FG.t('wick_n'), page]);
  if (C.length > 1) d['@graph'].push({ '@type': 'BreadcrumbList', itemListElement: C.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: u(c[1]) })) });
  el.textContent = JSON.stringify(d);
};
/* spustit, až když se prvek blíží k obrazovce (odložené načítání) */
const near = (el, fn) => {
  if (!('IntersectionObserver' in window)) { fn(); return; }
  const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: '600px 0px' });
  o.observe(el.closest('section') || el); /* sekce, ne prvek: ten může být před animací vysunutý mimo okraj */
};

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
  const SH = {cs:'CZ',sk:'SK',de:'DE',it:'IT',es:'ES',pl:'PL',en:'EN','pt-BR':'PT',fr:'FR'};
  const ARR = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
  const tr = k => (window.FG && FG.t(k)) || '';
  let lb = null, lbList = [], lbAlt = [], lbK = 0;
  const lbShow = k => { lbK = (k + lbList.length) % lbList.length; lb.querySelector('img').src = lbList[lbK]; lb.querySelector('img').alt = lbAlt[lbK] || ''; lb.querySelector('.c').textContent = (lbK + 1) + ' / ' + lbList.length; };
  const lbOpen = (list, k, alts) => {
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
    lbList = list; lbAlt = alts || []; lbShow(k); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden';
  };
  document.querySelectorAll('[data-iph]').forEach(box => {
    box.classList.add('iph'); if (box.hasAttribute('data-port')) box.classList.add('port');
    box.innerHTML = '<div class="iph-frame"><div class="iph-scr" tabindex="0" role="region" aria-roledescription="carousel"><span class="iph-isl"></span><div class="iph-trk"></div></div></div>'
      + '<button type="button" class="iph-nav iph-prev">' + ARR(-1) + '</button><button type="button" class="iph-nav iph-next">' + ARR(1) + '</button><div class="iph-dots"></div>';
    const scr = box.querySelector('.iph-scr'), trk = box.querySelector('.iph-trk'), dots = box.querySelector('.iph-dots');
    let list = [], alts = [], k = 0, timer = 0, hover = false, close = false, ready = !!box.dataset.video;
    /* stáhnout jen zobrazený snímek a jeho sousedy, zbytek až při zájmu o galerii */
    const load = all => { if (!close || !ready) return; const n = list.length; trk.querySelectorAll('img[data-src]').forEach(im => { const d = Math.abs(im.dataset.n - k); if (all || d < 2 || d === n - 1) { im.src = im.dataset.src; im.removeAttribute('data-src'); } }); };
    const auto = +box.dataset.auto || 0;
    const go = (n, user) => {
      if (!list.length) return;
      k = (n + list.length) % list.length; trk.style.transform = 'translateX(' + (-k * 100) + '%)';
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === k));
      load(user);
      if (user) restart();
    };
    const restart = () => { clearInterval(timer); if (auto && motionOK) timer = setInterval(() => { if (!hover && !document.hidden && inView) go(k + 1); }, auto); };
    const build = () => {
      if (box.dataset.video) {
        if (trk.querySelector('video')) return;
        trk.innerHTML = '<video muted loop playsinline preload="none"></video>';
        dots.hidden = true; box.querySelectorAll('.iph-nav').forEach(b => b.hidden = true); box.classList.add('iph-vid');
        const v = trk.querySelector('video'); v.muted = true;
        const attach = () => { if (v.getAttribute('src')) return; if (box.dataset.poster) v.poster = box.dataset.poster; v.preload = 'metadata'; v.src = box.dataset.video; };
        near(box, attach);
        const play = () => { attach(); const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && motionOK) play(); else v.pause(); }), { threshold: .25 }).observe(box);
        else if (motionOK) play();
        scr.addEventListener('click', () => v.paused ? play() : v.pause());
        return;
      }
      const l = (window.FG && FG.lang) || 'cs';
      /* data-tpl: snímky podle jazyka, {L} = kód jazyka (CZ, EN…), {N} = 01, 02…; data-n = počet; data-altp = předpona překladů popisků */
      const tpl = box.dataset.iph === 'rezi' ? 'img/rezi/Rezi_{L}_{N}.webp' : box.dataset.tpl;
      if (tpl) {
        list = Array.from({ length: +box.dataset.n || 10 }, (_, i) => tpl.replace('{L}', SH[l]).replace('{N}', String(i + 1).padStart(2, '0')));
        alts = list.map((_, i) => tr((box.dataset.iph === 'rezi' ? 'alt_s' : box.dataset.altp) + (i + 1)));
      } else {
        list = (box.dataset.shots || '').split(',').filter(Boolean);
        alts = (box.dataset.alts || '').split(',').map(a => a && tr(a));
      }
      trk.innerHTML = list.map((s, i) => '<img data-src="' + s + '" data-n="' + i + '" alt="' + (alts[i] || '') + '" draggable="false">').join('');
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
    scr.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { go(k - 1, true); e.preventDefault(); } if (e.key === 'ArrowRight') { go(k + 1, true); e.preventDefault(); } if (e.key === 'Enter') lbOpen(list, k, alts); });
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
      else if (!was && e.type === 'pointerup') lbOpen(list, k, alts);
    };
    scr.addEventListener('pointerup', end); scr.addEventListener('pointercancel', end);
    document.addEventListener('fg-lang', () => { ready = true; setTimeout(build, 0); });
    near(box, () => { close = true; load(); });
    ['pointerenter', 'pointerdown', 'focusin'].forEach(n => box.addEventListener(n, () => load(true)));
    build(); restart();
  });
}
}
