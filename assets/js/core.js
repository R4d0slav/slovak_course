/* =========================================================
   core.js — shared engine: registry, progress, audio, helpers
   ========================================================= */
'use strict';

/* ---------- lesson registry (data/*.js call COURSE.add) ---------- */
window.COURSE = window.COURSE || { lessons: {}, add(obj) { this.lessons[obj.id] = obj; } };

/* ---------- tiny helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.floor(Math.random() * a.length)];
/* strip diacritics & lowercase — for search and tolerant comparisons */
const fold = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const normAns = s => String(s ?? '').trim().toLowerCase().replace(/[.!?;:,]+$/g, '').replace(/\s+/g, ' ').replace(/[„“"”]/g, '"');
const stripTags = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const qs = k => new URLSearchParams(location.search).get(k);
const wordCount = s => (String(s).trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Cannot load ' + src)); document.head.appendChild(s); });
}
async function loadAllLessons() {
  const ids = CATALOG.map(c => c.id).filter(id => !COURSE.lessons[id]);
  await Promise.all(ids.map(id => loadScript('data/' + id + '.js').catch(e => console.warn(e))));
  return COURSE.lessons;
}

/* ---------- toast ---------- */
function toast(msg, ms = 2200) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- theme ---------- */
const Theme = {
  init() { const t = localStorage.getItem('skc1:theme'); if (t) document.documentElement.dataset.theme = t; },
  toggle() {
    const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = cur; localStorage.setItem('skc1:theme', cur);
  }
};
Theme.init();

/* ---------- progress storage ---------- */
const Store = {
  key: id => 'skc1:l:' + id,
  get(id) { try { return JSON.parse(localStorage.getItem(this.key(id))) || {}; } catch (e) { return {}; } },
  set(id, obj) { localStorage.setItem(this.key(id), JSON.stringify(obj)); },
  patch(id, fn) { const o = this.get(id); fn(o); this.set(id, o); return o; },
  global() { try { return JSON.parse(localStorage.getItem('skc1:g')) || {}; } catch (e) { return {}; } },
  gpatch(fn) { const o = this.global(); fn(o); localStorage.setItem('skc1:g', JSON.stringify(o)); return o; },
  /* lesson completion 0–100: lecture read 30 · test 40 · exercises 15 · vocab 15 */
  pct(id) {
    const o = this.get(id);
    let p = 0;
    if (o.read) p += 30;
    if (o.quizTotal) p += 40 * (o.quizBest || 0) / o.quizTotal; else if (o.read) p += 0;
    if (o.exTotal) p += 15 * Math.min(1, (o.exOk || 0) / o.exTotal);
    if (o.vocabTotal) p += 15 * Math.min(1, (o.known || []).length / o.vocabTotal);
    if (o.done) p = Math.max(p, 100);
    return Math.round(Math.min(100, p));
  },
  addXP(n) { return this.gpatch(g => { g.xp = (g.xp || 0) + n; g.correct = (g.correct || 0) + (n > 0 ? 1 : 0); }); },
  exportAll() {
    const out = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('skc1:')) out[k] = localStorage.getItem(k); }
    return out;
  },
  importAll(obj) { Object.entries(obj).forEach(([k, v]) => { if (k.startsWith('skc1:')) localStorage.setItem(k, v); }); }
};

/* ---------- audio: pre-generated neural mp3 (audio/<hash>.mp3) → browser TTS fallback ---------- */
/* cyrb53 — identical implementation is used by tools/extract_texts.mjs */
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const cleanSpeech = t => stripTags(t).replace(/\s*\/\s*/g, ', ').replace(/[*_]/g, '').normalize('NFC').trim();
const audioKey = (text, voice = 'f', slow = false) => cyrb53(voice + '|' + (slow ? 's' : 'n') + '|' + cleanSpeech(text));

const Speech = {
  cur: null, queue: [], onLine: null, rate: 1,
  available: () => window.AUDIO_OK instanceof Set ? window.AUDIO_OK : new Set(window.AUDIO_OK || []),
  stop() {
    this.queue = [];
    if (this.cur) { try { this.cur.pause(); } catch (e) {} this.cur = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    $$('.spk.playing').forEach(b => b.classList.remove('playing'));
    $$('.dlg-line.now').forEach(b => b.classList.remove('now'));
  },
  /* play one text; returns a promise resolved when finished */
  play(text, voice = 'f', slow = false, btn = null) {
    return new Promise(resolve => {
      const done = () => { if (btn) btn.classList.remove('playing'); resolve(); };
      if (btn) btn.classList.add('playing');
      const h = audioKey(text, voice, slow);
      const hasFile = this.available().has(h);
      if (hasFile) {
        const a = new Audio('audio/' + h + '.mp3');
        a.playbackRate = this.rate; this.cur = a;
        a.onended = done; a.onerror = () => { this.tts(text, voice, slow).then(done); };
        a.play().catch(() => this.tts(text, voice, slow).then(done));
      } else this.tts(text, voice, slow).then(done);
    });
  },
  tts(text, voice, slow) {
    return new Promise(resolve => {
      if (!window.speechSynthesis) { toast('Audio nie je dostupné v tomto prehliadači.'); return resolve(); }
      const u = new SpeechSynthesisUtterance(cleanSpeech(text));
      u.lang = 'sk-SK'; u.rate = slow ? .72 : .95 * this.rate;
      const vs = speechSynthesis.getVoices().filter(v => /^sk/i.test(v.lang));
      if (vs.length) u.voice = vs[voice === 'm' && vs.length > 1 ? 1 : 0];
      else if (!Speech._warned) { Speech._warned = true; toast('Slovenský hlas v prehliadači chýba – spusti tools/build_audio.py pre neurónové nahrávky.', 4500); }
      u.onend = resolve; u.onerror = resolve;
      speechSynthesis.speak(u);
    });
  },
  async sequence(items, onLine) { /* items: [{text, voice, slow, el}] */
    this.stop(); const token = {}; this._tok = token;
    for (let i = 0; i < items.length; i++) {
      if (this._tok !== token) return;
      const it = items[i];
      if (it.el) { $$('.dlg-line.now').forEach(b => b.classList.remove('now')); it.el.classList.add('now'); it.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      await this.play(it.text, it.voice, it.slow);
      await new Promise(r => setTimeout(r, 250));
    }
    $$('.dlg-line.now').forEach(b => b.classList.remove('now'));
  }
};
if (window.speechSynthesis) speechSynthesis.getVoices();

/* speaker button factory: <button class="spk" data-say="..." data-v="f"> */
function spk(text, voice = 'f', slow = false) {
  return `<button class="spk" title="Vypočuť" data-say="${esc(text)}" data-v="${voice}"${slow ? ' data-slow="1"' : ''}>🔊</button>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('.spk[data-say]');
  if (!b) return;
  Speech.stop(); Speech.play(b.dataset.say, b.dataset.v || 'f', !!b.dataset.slow, b);
});

/* ---------- service worker (offline / installable) ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

/* every table gets a sideways-scroll wrapper (tables in lesson HTML are written without one) */
function wrapTables(root = document) {
  root.querySelectorAll('table').forEach(t => {
    let w = t.parentElement;
    if (!w.classList.contains('tbl-wrap')) { w = document.createElement('div'); w.className = 'tbl-wrap'; t.replaceWith(w); w.appendChild(t); }
    const upd = () => { const sc = w.scrollWidth > w.clientWidth + 2; w.classList.toggle('scrolls', sc); w.classList.toggle('at-end', w.scrollLeft + w.clientWidth >= w.scrollWidth - 2);
      const h = w.nextElementSibling && w.nextElementSibling.classList.contains('tbl-hint');
      if (sc && !h) w.insertAdjacentHTML('afterend', '<div class="tbl-hint">↔ tabuľku posuň do strany</div>'); else if (!sc && h) w.nextElementSibling.remove(); };
    if (!w._wired) { w._wired = true; w.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); }
    upd();
  });
}

/* sticky pills sit exactly under the topbar, whatever its height on this device */
function fitBars() { const t = document.querySelector('.topbar'); if (t) document.documentElement.style.setProperty('--tbh', t.offsetHeight + 'px'); }
window.addEventListener('resize', fitBars);
window.addEventListener('load', fitBars);
if (document.fonts) document.fonts.ready.then(fitBars);

/* ---------- common topbar ---------- */
function topbar(title, extra = '') {
  return `<header class="topbar">
    <a class="home" href="index.html">🇸🇰 C1</a>
    <div class="ttl">${esc(title)}</div>
    ${extra}
    <button class="tb-btn" onclick="Theme.toggle()" title="Svetlý / tmavý režim">◐</button>
  </header>`;
}
const TRACKS = {
  exam: { name: 'O skúške', color: 'var(--red)', chip: 't-skills' },
  topic: { name: 'Konverzačné témy', color: 'var(--t-topic)', chip: 't-topic' },
  grammar: { name: 'Gramatika', color: 'var(--t-grammar)', chip: 't-grammar' },
  skills: { name: 'Písanie a hovorenie', color: 'var(--t-skills)', chip: 't-skills' },
  lit: { name: 'Literatúra', color: 'var(--t-lit)', chip: 't-lit' }
};
