#!/usr/bin/env node
/* Faltynek Games – generátor statických jazykových verzí webu.

   Spuštění (ze složky webu):   node nastroje/generuj-jazyky.js

   Co dělá:
   - vezme každou stránku *.html v kořeni webu (česká předloha) a pro každý jazyk ji „předvykreslí“:
     spustí skripty webu (i18n.js, fx.js, *-data.js, vložené skripty stránky) a uloží výsledné HTML
     s textem už vloženým přímo ve stránce (Google tak vidí přeložený obsah bez čekání na JavaScript);
   - čeština zůstává v kořeni (/, /rezi.html …), ostatní jazyky jdou do složek /sk/, /de/, /it/, /es/,
     /pl/, /en/, /pt-br/, /fr/;
   - do hlavičky každé stránky doplní kanonickou adresu, hreflang odkazy na všechny jazyky + x-default,
     html lang, og:url/og:locale a malý skript, který staré odkazy ?lang=xx přesměruje na novou adresu;
   - přepíše sitemap.xml (bez ?lang=, s hreflang odkazy).

   Po každé změně textu v i18n.js, rezi-data.js, zyraball-data.js, sudoku-data.js, podpora-data.js
   nebo v HTML stránek stačí generátor spustit znovu. Nic nestahuje a nepotřebuje žádné balíčky. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { parseDocument, Fragment, EventTargetish } = require('./minidom');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://faltynekgames.cz/';
const LANGS = ['cs', 'sk', 'de', 'it', 'es', 'pl', 'en', 'pt-BR', 'fr'];
const LOCALE = { cs: 'cs_CZ', sk: 'sk_SK', de: 'de_DE', it: 'it_IT', es: 'es_ES', pl: 'pl_PL', en: 'en_US', 'pt-BR': 'pt_BR', fr: 'fr_FR' };
const SKIP_SCRIPTS = new Set(['menu.js']); /* mobilní menu se staví až v prohlížeči */
const dir = l => l === 'cs' ? '' : l.toLowerCase() + '/';
const rel = (l, page) => dir(l) + (page === 'index.html' ? '' : page);      /* cesta od kořene webu, např. de/rezi.html */
const abs = (l, page) => SITE + rel(l, page);
const SEO = {                                                                   /* sitemap: priorita a frekvence změn */
  'index.html': ['1.0', 'weekly'], 'podpora.html': ['0.6', 'monthly']
};
const seoOf = p => SEO[p] || (/^podpora-/.test(p) ? ['0.5', 'monthly'] : ['0.9', 'monthly']);
const today = new Date().toISOString().slice(0, 10);

/* skript do hlavičky: jazyk stránky + přesměrování starých adres ?lang=xx a první návštěvy podle jazyka prohlížeče */
const headScript = (l, page) => 'window.FG_PAGE={lang:' + JSON.stringify(l) + ',page:' + JSON.stringify(page) + '};'
  + '(function(){var P=FG_PAGE,L=' + JSON.stringify(LANGS) + ','
  + 'f=function(v){v=(v||"").toLowerCase();for(var i=0;i<L.length;i++)if(L[i].toLowerCase()===v)return L[i];return /^pt/.test(v)?"pt-BR":null},'
  + 'u=function(l){return "/"+(l==="cs"?"":l.toLowerCase()+"/")+(P.page==="index.html"?"":P.page)+location.hash};'
  + 'var q=null;try{q=new URLSearchParams(location.search).get("lang")}catch(e){}'
  + 'if(q){q=f(q)||P.lang;try{localStorage.setItem("fg-lang",q)}catch(e){}location.replace(u(q));return}'
  /* první návštěva české stránky: zvolený nebo prohlížečový jazyk (vyhledávače se nepřesměrovávají) */
  + 'if(P.lang!=="cs"||/bot|crawl|spider|slurp|google|bing|seznam|yandex|baidu|duckduck|facebookexternalhit|lighthouse|headless|prerender/i.test(navigator.userAgent))return;'
  + 'try{if(document.referrer&&new URL(document.referrer).host===location.host)return}catch(e){}'
  + 'var s=null;try{s=f(localStorage.getItem("fg-lang"))}catch(e){}'
  + 'var n=(navigator.language||"").toLowerCase(),t=s||(n?(f(n.slice(0,2))||(/^pt/.test(n)?"pt-BR":"en")):null);'
  + 'if(t&&t!=="cs")location.replace(u(t))})();';

/* ---------- prostředí prohlížeče pro skripty webu ---------- */
function makeWindow(doc, l, page, errors) {
  const store = new Map();
  const storage = { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k), clear: () => store.clear(), key: i => [...store.keys()][i] ?? null, get length() { return store.size; } };
  const url = new URL(abs(l, page));
  const loc = { href: url.href, origin: url.origin, protocol: url.protocol, host: url.host, hostname: url.hostname, port: '', pathname: url.pathname, search: '', hash: '', replace() {}, assign() {}, reload() {}, toString() { return url.href; } };
  class Ev { constructor(type, o = {}) { this.type = type; this.detail = o.detail; this.defaultPrevented = false; this.target = null; } preventDefault() { this.defaultPrevented = true; } stopPropagation() {} stopImmediatePropagation() {} }
  class Obs { constructor() {} observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
  const win = new EventTargetish();
  doc._err = e => errors.push(e);
  Object.assign(win, {
    document: doc, location: loc, localStorage: storage, sessionStorage: storage,
    navigator: { language: 'cs', languages: ['cs'], userAgent: 'FaltynekGames-prerender bot', platform: '', maxTouchPoints: 0, clipboard: {} },
    history: { replaceState() {}, pushState() {}, back() {}, state: null },
    matchMedia: q => ({ matches: /reduce/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
    IntersectionObserver: Obs, ResizeObserver: Obs, MutationObserver: Obs,
    requestAnimationFrame: () => 0, cancelAnimationFrame() {}, requestIdleCallback: () => 0,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, queueMicrotask() {},
    getComputedStyle: () => new Proxy({ getPropertyValue: () => '' }, { get: (o, k) => k in o ? o[k] : '' }),
    CustomEvent: Ev, Event: Ev, KeyboardEvent: Ev, MouseEvent: Ev,
    Image: class { constructor() { return doc.createElement('img'); } },
    URL, URLSearchParams, console, Promise, performance: { now: () => 0 },
    innerWidth: 1280, innerHeight: 800, outerWidth: 1280, devicePixelRatio: 1, scrollX: 0, scrollY: 0, pageYOffset: 0,
    scrollTo() {}, scroll() {}, scrollBy() {}, open() {}, alert() {}, fetch: () => Promise.reject(new Error('offline')),
    screen: { width: 1280, height: 800 }
  });
  ['addEventListener', 'removeEventListener', 'dispatchEvent'].forEach(k => { win[k] = EventTargetish.prototype[k].bind(win); });
  win.window = win; win.self = win; win.globalThis = win; win.top = win; win.parent = win;
  return win;
}

/* ---------- úpravy odkazů ---------- */
function rewriteHref(h, l, page) {
  if (!h || /^(?:[a-z][\w+.-]*:|\/\/|\/)/i.test(h)) return h;          /* http:, mailto:, //, /… nechat být */
  const i = h.indexOf('#'), p = i < 0 ? h : h.slice(0, i), hash = i < 0 ? '' : h.slice(i);
  let target = p;
  if (target === '' ) { if (l === 'cs') return h; target = page; }      /* #kotva na stejné stránce */
  target = target.replace(/^\.\//, '');
  if (target === '' || target === 'index.html') target = 'index.html';
  else if (!/^[\w-]+\.html$/.test(target)) return h;                      /* obrázky, videa … zůstávají */
  if (!fs.existsSync(path.join(ROOT, target))) return h;
  return (rel(l, target) || './') + hash;
}

/* ---------- jedna stránka v jednom jazyce ---------- */
function render(src, page, l) {
  const doc = parseDocument(src);
  const head = doc.head, html = doc.documentElement;
  /* odstranit starou SEO výbavu (i z dřívějších běhů generátoru) */
  doc.querySelectorAll('link[rel=canonical], link[rel=alternate][hreflang], base, script#fg-page').forEach(e => e.remove());
  doc.querySelectorAll('script:not([src])').forEach(s => { if (/^\s*\/\*\s*kanonická adresa podle jazyka/.test(s.textContent)) s.remove(); });
  /* nová hlavička: <base> (jen ve složkách jazyků), jazyk stránky, kanonická adresa, hreflang */
  let block = '';
  if (l !== 'cs') block += '\n<base href="../">';
  block += '\n<script id="fg-page">' + headScript(l, page) + '</script>';
  block += '\n<link rel="canonical" href="' + abs(l, page) + '">';
  LANGS.forEach(x => { block += '\n<link rel="alternate" hreflang="' + x + '" href="' + abs(x, page) + '">'; });
  block += '\n<link rel="alternate" hreflang="x-default" href="' + abs('cs', page) + '">';
  const frag = new Fragment(); frag.innerHTML = block;
  const charset = head.querySelector('meta[charset]');
  head.insertBefore(frag, charset ? charset.nextSibling : head.firstChild);
  /* vyčistit prázdné řádky po odstraněných značkách */
  head.childNodes.slice().forEach(n => {
    const p = n.previousSibling;
    if (n.nodeType === 3 && p && p.nodeType === 3) { p.raw += n.raw; n.remove(); }
  });
  head.childNodes.forEach(n => { if (n.nodeType === 3) n.raw = n.raw.replace(/\n[ \t]*(\n[ \t]*)+/g, '\n'); });
  html.setAttribute('lang', l);

  /* spustit skripty webu stejně jako prohlížeč */
  const errors = [];
  const win = makeWindow(doc, l, page, errors);
  const ctx = vm.createContext(win);
  const keepHead = new Set(head.childNodes), keepBody = new Set(doc.body.childNodes);
  for (const s of doc.querySelectorAll('script')) {
    const type = (s.getAttribute('type') || '').toLowerCase();
    if (type && !/javascript|module/.test(type)) continue;
    const srcAttr = s.getAttribute('src');
    let code, name;
    if (srcAttr) {
      if (/^(https?:)?\/\//.test(srcAttr) || SKIP_SCRIPTS.has(srcAttr)) continue;
      name = srcAttr; code = fs.readFileSync(path.join(ROOT, srcAttr), 'utf8');
    } else { name = page + ' (vložený skript)'; code = s.textContent; }
    doc.currentScript = s;
    try { vm.runInContext(code, ctx, { filename: name }); } catch (e) { errors.push(e); }
  }
  doc.currentScript = null;
  doc.readyState = 'interactive';
  doc.dispatchEvent(new win.CustomEvent('DOMContentLoaded'));
  doc.readyState = 'complete';
  if (errors.length) throw new Error(page + ' [' + l + ']: ' + errors.map(e => e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : String(e)).join(' ;; '));
  /* co skripty připojily přímo do <head>/<body> (styly, plátna …), se vytvoří znovu v prohlížeči */
  head.childNodes.slice().forEach(n => { if (!keepHead.has(n)) n.remove(); });
  doc.body.childNodes.slice().forEach(n => { if (!keepBody.has(n)) n.remove(); });

  /* sociální sítě */
  const meta = (attr, key) => head.querySelector('meta[' + attr + '="' + key + '"]');
  const set = (attr, key, v) => { const m = meta(attr, key); if (m && v) m.setAttribute('content', v); };
  set('property', 'og:url', abs(l, page));
  set('property', 'og:locale', LOCALE[l]);
  const alts = head.querySelectorAll('meta[property="og:locale:alternate"]');
  const others = LANGS.filter(x => x !== l).map(x => LOCALE[x]);
  alts.forEach((m, k) => { if (k < others.length) m.setAttribute('content', others[k]); else m.remove(); });
  if (l !== 'cs') {
    const title = doc.title, md = meta('name', 'description'), d = md && md.getAttribute('content');
    ['og:title', 'og:image:alt'].forEach(k => set('property', k, title));
    ['twitter:title', 'twitter:image:alt'].forEach(k => set('name', k, title));
    set('property', 'og:description', d); set('name', 'twitter:description', d);
  }
  /* odkazy mezi stránkami vedou na stejný jazyk */
  doc.querySelectorAll('a[href]').forEach(a => { if (!a.hasAttribute('data-lang')) a.setAttribute('href', rewriteHref(a.getAttribute('href'), l, page)); });

  return doc.serialize();
}

/* ---------- celý web ---------- */
function main() {
  const pages = fs.readdirSync(ROOT).filter(f => /\.html$/.test(f) && !f.startsWith('.')).sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
  const sources = Object.fromEntries(pages.map(p => [p, fs.readFileSync(path.join(ROOT, p), 'utf8')]));
  /* předchozí lastmod ze sitemap, aby se datum měnilo jen u opravdu změněných stránek */
  const oldMap = {};
  try { const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'); for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) oldMap[m[1]] = m[2]; } catch (e) {}
  const out = {}, lastmod = {};
  let changed = 0;
  for (const p of pages) for (const l of LANGS) {
    const html = render(sources[p], p, l);
    const file = path.join(ROOT, dir(l), p);
    const prev = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    out[file] = html;
    lastmod[abs(l, p)] = prev === html && oldMap[abs(l, p)] ? oldMap[abs(l, p)] : today;
    if (prev !== html) changed++;
  }
  /* zapsat až po úspěšném vygenerování všeho */
  for (const [file, html] of Object.entries(out)) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); }

  let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  for (const p of pages) for (const l of LANGS) {
    const [pr, cf] = seoOf(p);
    sm += '  <url>\n    <loc>' + abs(l, p) + '</loc>\n    <lastmod>' + lastmod[abs(l, p)] + '</lastmod>\n    <changefreq>' + cf + '</changefreq>\n    <priority>' + pr + '</priority>\n';
    LANGS.forEach(x => { sm += '    <xhtml:link rel="alternate" hreflang="' + x + '" href="' + abs(x, p) + '"/>\n'; });
    sm += '    <xhtml:link rel="alternate" hreflang="x-default" href="' + abs('cs', p) + '"/>\n  </url>\n';
  }
  sm += '</urlset>\n';
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
  console.log('Hotovo: ' + pages.length + ' stránek × ' + LANGS.length + ' jazyků = ' + pages.length * LANGS.length + ' souborů (' + changed + ' změněno), sitemap.xml aktualizována.');
}

if (require.main === module) main();
module.exports = { render };
