#!/usr/bin/env node
/* Collects every text the site can speak and writes audio/manifest.json:
     [{ "h": "<cyrb53 hash>", "voice": "f"|"m", "slow": false, "text": "..." , "src": "t01" }, ...]
   The hash MUST match audioKey() in assets/js/core.js — the functions below are byte-for-byte copies.
   Usage:  node tools/extract_texts.mjs            (run from the repository root)            */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---- copies of core.js helpers ---- */
const stripTags = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const cleanSpeech = t => stripTags(t).replace(/\s*\/\s*/g, ', ').replace(/[*_]/g, '').normalize('NFC').trim();
const audioKey = (text, voice = 'f', slow = false) => cyrb53(voice + '|' + (slow ? 's' : 'n') + '|' + cleanSpeech(text));
const isHeader = e => Array.isArray(e) && typeof e[0] === 'string' && e[0].startsWith('#');

/* ---- load data files in a sandbox ---- */
const ctx = { window: {}, COURSE: { lessons: {}, add(o) { this.lessons[o.id] = o; } } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'data/catalog.js'), 'utf8'), ctx);
const catalog = ctx.window.CATALOG;
for (const c of catalog) {
  const f = path.join(root, 'data', c.id + '.js');
  if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  else console.warn('missing data file', f);
}
const lessons = ctx.COURSE.lessons;

/* ---- collect (mirrors what lesson.js / games.js / exam.js pass to Speech.play) ---- */
const out = new Map();
const add = (text, voice, slow, src) => {
  const t = cleanSpeech(text); if (!t) return;
  const h = audioKey(text, voice, slow);
  if (!out.has(h)) out.set(h, { h, voice, slow, text: t, src });
};
for (const [id, L] of Object.entries(lessons)) {
  (L.vocab || []).filter(v => !isHeader(v)).forEach(v => add(v[0], 'f', false, id));
  (L.phrases || []).filter(p => !isHeader(p)).forEach(p => add(p[0], 'f', false, id));
  (L.dialogues || []).forEach(d => {
    const voices = {}; let n = 0;
    d.lines.forEach(l => { if (!(l[0] in voices)) voices[l[0]] = (d.people && d.people[l[0]]) || (n++ % 2 === 0 ? 'f' : 'm'); });
    d.lines.forEach(l => add(l[1], voices[l[0]], false, id));
  });
  (L.listening || []).forEach(x => { add(x.text, x.voice || 'f', false, id); add(x.text, x.voice || 'f', true, id); });
  (L.speaking || []).forEach(s => add(stripTags(s[1]), 'f', false, id));
  (L.translate || []).forEach(t => add(t[1], 'f', false, id));
}

const list = [...out.values()];
fs.mkdirSync(path.join(root, 'audio'), { recursive: true });
fs.writeFileSync(path.join(root, 'audio/manifest.json'), JSON.stringify(list, null, 0));
const chars = list.reduce((a, x) => a + x.text.length, 0);
console.log(`audio/manifest.json: ${list.length} texts, ${chars.toLocaleString('en')} characters`);
