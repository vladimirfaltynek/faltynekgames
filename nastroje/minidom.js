/* Faltynek Games – malý DOM pro generátor jazykových verzí (bez závislostí).
   Umí přesně to, co potřebují skripty webu (i18n.js, fx.js, *-data.js a vložené skripty stránek):
   načíst HTML, hledat prvky jednoduchými CSS selektory, měnit text, atributy a innerHTML a vrátit HTML zpět. */
'use strict';

const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const RAW = new Set(['script', 'style']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', copy: '©', reg: '®', trade: '™', laquo: '«', raquo: '»', times: '×', middot: '·', bull: '•' };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1));
  return ENT[e] !== undefined ? ENT[e] : m;
});
const encText = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const kebab = s => s.replace(/[A-Z]/g, c => '-' + c.toLowerCase());

class Node {
  constructor() { this.parentNode = null; }
  get parentElement() { return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  get previousSibling() { const p = this.parentNode; if (!p) return null; return p.childNodes[p.childNodes.indexOf(this) - 1] || null; }
  get nextSibling() { const p = this.parentNode; if (!p) return null; return p.childNodes[p.childNodes.indexOf(this) + 1] || null; }
}
class Text extends Node {
  constructor(raw) { super(); this.nodeType = 3; this.raw = raw; }
  get isRaw() { return this.parentNode && this.parentNode.nodeType === 1 && RAW.has(this.parentNode.localName); }
  get textContent() { return this.isRaw ? this.raw : decode(this.raw); }
  set textContent(v) { this.raw = this.isRaw ? String(v) : encText(v); }
  get nodeValue() { return this.textContent; }
  set nodeValue(v) { this.textContent = v; }
  serialize() { return this.raw; }
}
class Comment extends Node {
  constructor(raw) { super(); this.nodeType = 8; this.raw = raw; }
  get textContent() { return ''; }
  get data() { return this.raw; }
  serialize() { return '<!--' + this.raw + '-->'; }
}
class Doctype extends Node {
  constructor(raw) { super(); this.nodeType = 10; this.raw = raw; }
  get textContent() { return ''; }
  serialize() { return '<!' + this.raw + '>'; }
}

class EventTargetish {
  addEventListener(t, f) { (this._ls || (this._ls = {}))[t] = (this._ls[t] || []).concat(f); }
  removeEventListener(t, f) { if (this._ls && this._ls[t]) this._ls[t] = this._ls[t].filter(x => x !== f); }
  dispatchEvent(ev) {
    try { if (!ev.target) ev.target = this; } catch (x) {}
    (this._ls && this._ls[ev.type] || []).slice().forEach(f => { try { typeof f === 'function' ? f.call(this, ev) : f.handleEvent(ev); } catch (x) { (this._err || console.error)(x); } });
    return true;
  }
}

class Parent extends Node {
  constructor() { super(); this.childNodes = []; }
  appendChild(n) { if (n.nodeType === 11) { n.childNodes.slice().forEach(c => this.appendChild(c)); return n; } if (n.parentNode) n.parentNode.removeChild(n); n.parentNode = this; this.childNodes.push(n); return n; }
  insertBefore(n, ref) {
    if (!ref) return this.appendChild(n);
    if (n.nodeType === 11) { n.childNodes.slice().forEach(c => this.insertBefore(c, ref)); return n; }
    if (n.parentNode) n.parentNode.removeChild(n);
    n.parentNode = this; this.childNodes.splice(this.childNodes.indexOf(ref), 0, n); return n;
  }
  removeChild(n) { const i = this.childNodes.indexOf(n); if (i >= 0) this.childNodes.splice(i, 1); n.parentNode = null; return n; }
  append(...ns) { ns.forEach(n => this.appendChild(typeof n === 'string' ? new Text(encText(n)) : n)); }
  prepend(...ns) { const f = this.childNodes[0]; ns.forEach(n => this.insertBefore(typeof n === 'string' ? new Text(encText(n)) : n, f)); }
  replaceChildren(...ns) { this.childNodes.slice().forEach(c => this.removeChild(c)); this.append(...ns); }
  contains(n) { for (; n; n = n.parentNode) if (n === this) return true; return false; }
  get children() { return this.childNodes.filter(n => n.nodeType === 1); }
  get firstChild() { return this.childNodes[0] || null; }
  get lastChild() { return this.childNodes[this.childNodes.length - 1] || null; }
  get firstElementChild() { return this.children[0] || null; }
  get lastElementChild() { const c = this.children; return c[c.length - 1] || null; }
  get childElementCount() { return this.children.length; }
  get textContent() { return this.childNodes.map(n => n.textContent).join(''); }
  set textContent(v) { this.childNodes.slice().forEach(c => this.removeChild(c)); if (v !== '' && v != null) { const t = new Text(''); this.appendChild(t); t.textContent = v; } }
  get innerHTML() { return this.childNodes.map(n => n.serialize()).join(''); }
  set innerHTML(h) { this.childNodes.slice().forEach(c => this.removeChild(c)); parseInto(this, String(h)); }
  *walk() { for (const c of this.childNodes) if (c.nodeType === 1) { yield c; yield* c.walk(); } }
  querySelectorAll(sel) { const s = parseSelector(sel); const out = []; for (const e of this.walk()) if (matchList(e, s)) out.push(e); return out; }
  querySelector(sel) { const s = parseSelector(sel); for (const e of this.walk()) if (matchList(e, s)) return e; return null; }
  getElementsByTagName(t) { return this.querySelectorAll(t); }
  getElementsByClassName(c) { return this.querySelectorAll('.' + c.trim().split(/\s+/).join('.')); }
}
Object.getOwnPropertyNames(EventTargetish.prototype).filter(k => k !== 'constructor').forEach(k => { Parent.prototype[k] = EventTargetish.prototype[k]; });

class Element extends Parent {
  constructor(tag) { super(); this.nodeType = 1; this.localName = tag.toLowerCase(); this.attrs = []; this.selfClose = false; }
  get tagName() { return this.localName.toUpperCase(); }
  get nodeName() { return this.tagName; }
  _a(n) { n = n.toLowerCase(); return this.attrs.find(a => a[0].toLowerCase() === n); }
  getAttribute(n) { const a = this._a(n); return a ? a[1] : null; }
  hasAttribute(n) { return !!this._a(n); }
  setAttribute(n, v) { const a = this._a(n); v = String(v); if (a) { a[1] = v; a[2] = false; } else this.attrs.push([n, v, false]); }
  removeAttribute(n) { n = n.toLowerCase(); this.attrs = this.attrs.filter(a => a[0].toLowerCase() !== n); }
  toggleAttribute(n, f) { const has = this.hasAttribute(n); if (f === undefined ? has : !f) { this.removeAttribute(n); return false; } if (!has) { this.attrs.push([n, '', true]); } return true; }
  get attributes() { return this.attrs.map(a => ({ name: a[0], value: a[1] })); }
  get id() { return this.getAttribute('id') || ''; } set id(v) { this.setAttribute('id', v); }
  get className() { return this.getAttribute('class') || ''; } set className(v) { this.setAttribute('class', v); }
  get classList() {
    const el = this, get = () => el.className.split(/\s+/).filter(Boolean), set = l => el.setAttribute('class', l.join(' '));
    return {
      add: (...c) => { const l = get(); c.forEach(x => { if (!l.includes(x)) l.push(x); }); set(l); },
      remove: (...c) => { const l = get(); if (c.some(x => l.includes(x))) set(l.filter(x => !c.includes(x))); },
      contains: c => get().includes(c),
      toggle: (c, f) => { const has = get().includes(c), on = f === undefined ? !has : !!f; if (on && !has) set(get().concat(c)); if (!on && has) set(get().filter(x => x !== c)); return on; },
      get length() { return get().length; },
      forEach: f => get().forEach(f)
    };
  }
  get dataset() {
    const el = this;
    return new Proxy({}, {
      get: (_, k) => typeof k === 'string' ? (el.getAttribute('data-' + kebab(k)) ?? undefined) : undefined,
      set: (_, k, v) => { el.setAttribute('data-' + kebab(k), v); return true; },
      has: (_, k) => el.hasAttribute('data-' + kebab(k)),
      deleteProperty: (_, k) => { el.removeAttribute('data-' + kebab(k)); return true; }
    });
  }
  get style() {
    /* vzhled se při generování neukládá: při načtení stránky ho skripty nastaví znovu */
    const st = { setProperty() {}, removeProperty() {}, getPropertyValue: () => '', cssText: '' };
    return new Proxy(st, { get: (o, k) => k in o ? o[k] : '', set: () => true });
  }
  get hidden() { return this.hasAttribute('hidden'); } set hidden(v) { if (v) { if (!this.hasAttribute('hidden')) this.attrs.push(['hidden', '', true]); } else this.removeAttribute('hidden'); }
  get disabled() { return this.hasAttribute('disabled'); } set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get outerHTML() { return this.serialize(); }
  get innerText() { return this.textContent; } set innerText(v) { this.textContent = v; }
  get nextElementSibling() { const p = this.parentNode; if (!p) return null; const c = p.children; return c[c.indexOf(this) + 1] || null; }
  get previousElementSibling() { const p = this.parentNode; if (!p) return null; const c = p.children; return c[c.indexOf(this) - 1] || null; }
  get hash() { const h = this.getAttribute('href') || ''; const i = h.indexOf('#'); return i >= 0 && i < h.length - 1 ? h.slice(i) : ''; }
  matches(sel) { return matchList(this, parseSelector(sel)); }
  closest(sel) { const s = parseSelector(sel); for (let e = this; e && e.nodeType === 1; e = e.parentNode) if (matchList(e, s)) return e; return null; }
  insertAdjacentHTML(pos, html) {
    const f = new Fragment(); parseInto(f, html);
    const p = pos.toLowerCase();
    if (p === 'beforeend') this.appendChild(f);
    else if (p === 'afterbegin') this.insertBefore(f, this.firstChild);
    else if (p === 'beforebegin' && this.parentNode) this.parentNode.insertBefore(f, this);
    else if (p === 'afterend' && this.parentNode) this.parentNode.insertBefore(f, this.nextSibling);
  }
  cloneNode(deep) { const e = new Element(this.localName); e.attrs = this.attrs.map(a => a.slice()); e.selfClose = this.selfClose; if (deep) parseInto(e, this.innerHTML); return e; }
  getBoundingClientRect() { return { x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }; }
  getClientRects() { return []; }
  focus() {} blur() {} click() {} scrollIntoView() {} scrollTo() {} animate() { return { finished: Promise.resolve(), cancel() {}, onfinish: null }; }
  play() { return Promise.resolve(); } pause() {} load() {}
  getContext() { return null; }
  get scrollWidth() { return 0; } get clientWidth() { return 0; } get offsetWidth() { return 0; }
  get scrollHeight() { return 0; } get clientHeight() { return 0; } get offsetHeight() { return 0; } get offsetTop() { return 0; } get offsetLeft() { return 0; }
  serialize() {
    let s = '<' + this.localName;
    for (const [n, v, bare] of this.attrs) s += bare ? ' ' + n : ' ' + n + '="' + encAttr(v) + '"';
    if (this.selfClose && !this.childNodes.length) return s + (VOID.has(this.localName) ? '>' : '/>');
    s += '>';
    if (VOID.has(this.localName)) return s;
    return s + this.innerHTML + '</' + this.localName + '>';
  }
}
/* odraz atributů jako vlastností (img.src, a.href, meta.content …) */
['src', 'alt', 'href', 'title', 'content', 'poster', 'lang', 'type', 'rel', 'name', 'value', 'role', 'target', 'width', 'height', 'loading', 'decoding', 'srcset', 'sizes', 'hreflang', 'download', 'tabIndex'].forEach(p => {
  const a = p === 'tabIndex' ? 'tabindex' : p;
  Object.defineProperty(Element.prototype, p, { get() { return this.getAttribute(a) || ''; }, set(v) { this.setAttribute(a, v); }, configurable: true });
});

class Fragment extends Parent { constructor() { super(); this.nodeType = 11; } serialize() { return this.innerHTML; } }

class Document extends Parent {
  constructor() { super(); this.nodeType = 9; this.readyState = 'loading'; this.referrer = ''; this.cookie = ''; this.visibilityState = 'visible'; this.hidden = false; this.currentScript = null; }
  get documentElement() { return this.children.find(e => e.localName === 'html') || null; }
  get head() { return this.querySelector('head'); }
  get body() { return this.querySelector('body'); }
  get title() { const t = this.querySelector('title'); return t ? t.textContent : ''; }
  set title(v) { const t = this.querySelector('title'); if (t) t.textContent = v; }
  getElementById(id) { for (const e of this.walk()) if (e.getAttribute('id') === id) return e; return null; }
  createElement(t) { return new Element(t); }
  createElementNS(_, t) { return new Element(t); }
  createTextNode(t) { return new Text(encText(t)); }
  createComment(t) { return new Comment(t); }
  createDocumentFragment() { return new Fragment(); }
  serialize() { return this.childNodes.map(n => n.serialize()).join(''); }
}

/* ---------- parser HTML ---------- */
function parseInto(root, html) {
  const stack = [root]; let i = 0; const n = html.length;
  const top = () => stack[stack.length - 1];
  const pushText = t => { if (!t) return; const p = top(), last = p.childNodes[p.childNodes.length - 1]; if (last && last.nodeType === 3) last.raw += t; else p.appendChild(new Text(t)); };
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt < 0) { pushText(html.slice(i)); break; }
    if (lt > i) pushText(html.slice(i, lt));
    i = lt;
    if (html.startsWith('<!--', i)) { const e = html.indexOf('-->', i + 4); const end = e < 0 ? n : e; top().appendChild(new Comment(html.slice(i + 4, end))); i = end + 3; continue; }
    if (html[i + 1] === '!' || html[i + 1] === '?') { const e = html.indexOf('>', i); top().appendChild(new Doctype(html.slice(i + 2, e))); i = e + 1; continue; }
    if (html[i + 1] === '/') {
      const m = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(html.slice(i, i + 64));
      if (!m) { pushText('<'); i++; continue; }
      const t = m[1].toLowerCase();
      for (let k = stack.length - 1; k > 0; k--) if (stack[k].localName === t) { stack.length = k; break; }
      i += m[0].length; continue;
    }
    const m = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(i, i + 64));
    if (!m) { pushText('<'); i++; continue; }
    const el = new Element(m[1]); i += m[0].length;
    /* atributy */
    for (;;) {
      while (i < n && /\s/.test(html[i])) i++;
      if (html[i] === '>') { i++; break; }
      if (html[i] === '/' && html[i + 1] === '>') { el.selfClose = true; i += 2; break; }
      if (i >= n) break;
      const nm = /^[^\s=\/>]+/.exec(html.slice(i, i + 256)); if (!nm) { i++; continue; }
      const name = nm[0]; i += name.length;
      while (i < n && /\s/.test(html[i])) i++;
      if (html[i] !== '=') { el.attrs.push([name, '', true]); continue; }
      i++; while (i < n && /\s/.test(html[i])) i++;
      let v;
      if (html[i] === '"' || html[i] === "'") { const q = html[i], e = html.indexOf(q, i + 1); v = html.slice(i + 1, e); i = e + 1; }
      else { const vm = /^[^\s>]*/.exec(html.slice(i, i + 4096)); v = vm[0]; i += v.length; }
      el.attrs.push([name, decode(v), false]);
    }
    top().appendChild(el);
    const t = el.localName;
    if (RAW.has(t) || t === 'textarea' || t === 'title') {
      const re = new RegExp('</' + t + '\\s*>', 'i'); const rest = html.slice(i); const mm = re.exec(rest);
      const body = mm ? rest.slice(0, mm.index) : rest;
      if (body) el.appendChild(new Text(body));
      i += mm ? mm.index + mm[0].length : rest.length;
      continue;
    }
    if (!VOID.has(t) && !el.selfClose) stack.push(el);
  }
}

/* ---------- CSS selektory (tag, #id, .třída, [atribut], [a=b], [a^=b], [a$=b], [a*=b], [a~=b], potomek, >, čárka, :not(), :first-child) ---------- */
const selCache = new Map();
function splitTop(s, sep) { const out = []; let d = 0, q = '', cur = ''; for (const c of s) { if (q) { if (c === q) q = ''; cur += c; continue; } if (c === '"' || c === "'") { q = c; cur += c; continue; } if (c === '[' || c === '(') d++; if (c === ']' || c === ')') d--; if (d === 0 && sep.test(c)) { out.push(cur); cur = ''; continue; } cur += c; } out.push(cur); return out; }
function parseSelector(sel) {
  if (selCache.has(sel)) return selCache.get(sel);
  const list = splitTop(sel, /,/).map(part => {
    const toks = []; let s = part.trim().replace(/\s*([>+~])\s*/g, ' $1 ');
    const words = splitTop(s, /\s/).filter(Boolean);
    let comb = ' ';
    for (const w of words) { if (w === '>' || w === '+' || w === '~') { comb = w; continue; } toks.push([comb, parseCompound(w)]); comb = ' '; }
    return toks;
  });
  selCache.set(sel, list); return list;
}
function parseCompound(w) {
  const c = { tag: null, id: null, cls: [], attrs: [], pseudo: [] };
  const re = /^(\*|[a-zA-Z][\w-]*)|^#([\w-]+)|^\.([\w-]+)|^\[\s*([^\s~|^$*=\]]+)\s*(?:([~|^$*]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\]\s]+)))?\s*\]|^:([\w-]+)(?:\((.*?)\))?/;
  let s = w;
  while (s) {
    const m = re.exec(s); if (!m) { c.bad = true; break; }
    if (m[1]) c.tag = m[1] === '*' ? null : m[1].toLowerCase();
    else if (m[2]) c.id = m[2];
    else if (m[3]) c.cls.push(m[3]);
    else if (m[4]) c.attrs.push([m[4], m[5], m[6] ?? m[7] ?? m[8]]);
    else if (m[9]) c.pseudo.push([m[9], m[10]]);
    s = s.slice(m[0].length);
  }
  return c;
}
function matchCompound(e, c) {
  if (c.bad) return false;
  if (c.tag && e.localName !== c.tag) return false;
  if (c.id && e.getAttribute('id') !== c.id) return false;
  if (c.cls.length) { const l = (e.getAttribute('class') || '').split(/\s+/); if (!c.cls.every(x => l.includes(x))) return false; }
  for (const [n, op, v] of c.attrs) {
    const a = e.getAttribute(n); if (a === null) return false;
    if (!op) continue;
    if (op === '=' && a !== v) return false;
    if (op === '^=' && !a.startsWith(v)) return false;
    if (op === '$=' && !a.endsWith(v)) return false;
    if (op === '*=' && !a.includes(v)) return false;
    if (op === '~=' && !a.split(/\s+/).includes(v)) return false;
    if (op === '|=' && !(a === v || a.startsWith(v + '-'))) return false;
  }
  for (const [p, arg] of c.pseudo) {
    const sib = e.parentNode ? e.parentNode.children : [e];
    if (p === 'first-child') { if (sib[0] !== e) return false; }
    else if (p === 'last-child') { if (sib[sib.length - 1] !== e) return false; }
    else if (p === 'not') { if (matchList(e, parseSelector(arg))) return false; }
    else return false;
  }
  return true;
}
function matchComplex(e, toks, k) {
  if (!matchCompound(e, toks[k][1])) return false;
  if (k === 0) return true;
  const comb = toks[k][0];
  if (comb === '>') { const p = e.parentNode; return !!(p && p.nodeType === 1 && matchComplex(p, toks, k - 1)); }
  if (comb === '+') { const p = e.previousElementSibling; return !!(p && matchComplex(p, toks, k - 1)); }
  if (comb === '~') { for (let p = e.previousElementSibling; p; p = p.previousElementSibling) if (matchComplex(p, toks, k - 1)) return true; return false; }
  for (let p = e.parentNode; p && p.nodeType === 1; p = p.parentNode) if (matchComplex(p, toks, k - 1)) return true;
  return false;
}
function matchList(e, list) { return list.some(t => t.length && matchComplex(e, t, t.length - 1)); }

function parseDocument(html) { const d = new Document(); parseInto(d, html); return d; }

module.exports = { parseDocument, Document, Element, Text, Comment, Fragment, EventTargetish, encText };
