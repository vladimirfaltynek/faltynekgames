/* Faltynek Games – mobilní menu (pod 900 px). Položky bere z horní nabídky .idx, takže sedí na každé stránce i v každém jazyce. */
{
const css = `
.mbtn{display:none;flex:none;width:52px;height:52px;border:0;border-radius:26px;background:#fff;box-shadow:0 10px 24px -12px #0006,0 0 0 1px #0000000f;cursor:pointer;place-items:center;padding:0}
.mbtn span{display:block;width:20px;height:2.5px;border-radius:2px;background:#141310;box-shadow:0 -6px 0 #141310,0 6px 0 #141310}
@media(max-width:900px){.mbtn{display:grid}}
.msheet{position:fixed;inset:0;z-index:60;display:none;overflow-y:auto;background:#fbfaf7;padding:16px max(5vw,16px) 32px}
.msheet.open{display:block;animation:mIn .28s ease-out}
.msheet:before{content:"";position:fixed;inset:-20% -20% auto auto;width:90vw;height:90vw;border-radius:50%;background:radial-gradient(circle,#ff8fb1aa,#ffb36b55 45%,transparent 70%);filter:blur(30px);pointer-events:none;z-index:-1}
@keyframes mIn{from{opacity:0;transform:translateY(-12px)}}
.mtop{display:flex;align-items:center;justify-content:space-between;height:52px;margin-bottom:22px}
.mtop img{height:38px;width:auto}
.mclose{width:52px;height:52px;border:0;border-radius:26px;background:#141310;color:#fff;font-size:26px;line-height:1;cursor:pointer}
.mh{font:850 34px/1 Archivo,sans-serif;font-stretch:118%;letter-spacing:-.025em;margin:0 0 16px}
.mlist{display:grid;gap:10px;margin:0 0 26px}
.mi{display:flex;align-items:center;gap:14px;padding:12px 16px 12px 12px;border-radius:22px;text-decoration:none;font:700 18px/1.2 Archivo,sans-serif;color:#141310;background:#fff;box-shadow:0 1px 0 #0000000f,0 10px 24px -18px #0006}
.mi img{width:48px;height:48px;border-radius:23%;object-fit:cover;box-shadow:0 0 0 2px #fff8}
.mi:after{content:"";margin-left:auto;width:9px;height:9px;border-right:2.5px solid;border-top:2.5px solid;transform:rotate(45deg);opacity:.6;flex:none}
.mi.game{background:var(--gc);color:#fff}
.mi.cur{outline:3px solid #141310;outline-offset:2px}
.mi.plain{padding-left:20px}
.mgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px}
.mgrid .mi{flex-direction:column;align-items:flex-start;gap:10px;padding:14px}
.mgrid .mi:after{display:none}
.mgrid .mi span{font-size:16px}
.mfoot{display:grid;gap:16px;padding:20px;border-radius:24px;background:#141310;color:#fff}
.mfoot a.mm{display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 18px;border-radius:999px;background:linear-gradient(110deg,#ffb36b,#ff6f9c 52%,#7cc8ff);color:#141310;font-weight:800;text-decoration:none;overflow-wrap:anywhere}
.mfoot .fl{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
.mfoot .lng{display:flex;padding:8px;border:0;border-radius:10px;background:none;cursor:pointer}
.mfoot .lng span{display:none}
.mfoot .lng .flag{width:30px;height:20px}
.mfoot .lng[aria-pressed=true]{background:#ffffff26}
@media(prefers-reduced-motion:reduce){.msheet.open{animation:none}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
const bar = document.querySelector('.hbar'), idx = document.querySelector('.idx');
if (bar && idx) {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'mbtn'; btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span>';
  bar.appendChild(btn);
  const lgi = bar.querySelector('.logo img'); const logo = lgi ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'img/brand/logo-light.webp' : lgi.getAttribute('src')) : '';
  const home = (bar.querySelector('.logo') || {}).getAttribute ? bar.querySelector('.logo').getAttribute('href') : 'index.html';
  const sh = document.createElement('div');
  sh.className = 'msheet'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
  sh.innerHTML = '<div class="mtop"><a href="' + home + '"><img src="' + logo + '" alt="Faltynek Games"></a><button type="button" class="mclose" aria-label="×">×</button></div>'
    + '<div class="mbody"></div>'
    + '<div class="mfoot"><a class="mm" href="mailto:faltynekgames@icloud.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>faltynekgames@icloud.com</a><div class="fl" data-langs></div></div>';
  document.body.appendChild(sh);
  const body = sh.querySelector('.mbody');
  const item = (a) => {
    const n = document.createElement('a');
    n.href = a.getAttribute('href'); n.className = 'mi';
    if (a.dataset.i) n.dataset.i = a.dataset.i;
    if (a.dataset.r) n.dataset.r = a.dataset.r;
    const img = a.querySelector('img');
    const gc = a.style.getPropertyValue('--gc');
    if (img) { n.classList.add('game'); n.style.setProperty('--gc', gc || '#141310'); n.innerHTML = '<img src="' + img.getAttribute('src') + '" alt=""><span>' + a.textContent.trim() + '</span>'; }
    else { n.classList.add('plain'); n.textContent = a.textContent.trim(); }
    if (a.classList.contains('on') || a.hasAttribute('aria-current')) n.classList.add('cur');
    return n;
  };
  const fill = () => {
    body.innerHTML = '';
    const links = [...idx.querySelectorAll('a')];
    const games = links.filter(a => a.querySelector('img')), rest = links.filter(a => !a.querySelector('img'));
    const h = document.createElement('p'); h.className = 'mh'; h.dataset.i = 'nav_menu'; h.textContent = (window.FG && FG.t ? FG.t('nav_menu') : 'Menu'); body.appendChild(h);
    const G = [['rezi.html','img/rezi-icon.webp','Rézi','#e8772a'],['zyraball.html','img/zyra-icon.webp','Zyraball','#c22a62'],['sudoku-zalud.html','img/sudoku-icon.webp','Sudoku','#2f7a3e'],['acorn-brain-games.html','img/acorn-icon.webp','Acorn','#a8652a'],['acorn-ludo.html','img/ludo-icon.webp','Acorn Ludo','#5f6f14'],['acorn-mahjong.html','img/mahjong-icon.webp','Acorn: Mahjong','#a5342a'],['acorn-special-solitaire.html','img/solitaire-icon.webp','Acorn: Solitaire','#1c5b38'],['saltgrid.html','img/saltgrid-icon.webp','Saltgrid','#123a6b'],['index.html#driftholm','img/drift-icon.webp','Driftholm','#2b86c9'],['wickstorm.html','img/wick-icon.webp','Wickstorm','#151a30'],['index.html#septarium','img/sept-icon.webp','Septarium','#16493d']];
    /* odkaz na stránku ve stejném jazyce (/de/rezi.html …) */
    const loc = h => { if (!(window.FG && FG.url)) return h; const [p, x] = h.split('#'); return FG.url(FG.lang, p) + (x ? '#' + x : ''); };
    if (!games.length) G.forEach(([h,i,n,c]) => { const a = document.createElement('a'); a.href = loc(h); a.style.setProperty('--gc', c); a.innerHTML = '<img src="' + i + '" alt="">' + n; games.push(a); });
    if (games.length) { const g = document.createElement('div'); g.className = 'mgrid'; games.forEach(a => g.appendChild(item(a))); body.appendChild(g); }
    const l = document.createElement('div'); l.className = 'mlist'; rest.forEach(a => l.appendChild(item(a))); body.appendChild(l);
  };
  const open = () => { fill(); sh.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden'; };
  const close = () => { sh.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
  btn.addEventListener('click', open);
  sh.querySelector('.mclose').addEventListener('click', close);
  sh.addEventListener('click', e => { if (e.target.closest('.mi') || e.target.closest('.lng')) setTimeout(close, 60); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('fg-lang', () => { if (sh.classList.contains('open')) setTimeout(fill, 0); });
}
}
