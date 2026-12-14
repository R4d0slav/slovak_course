/* =========================================================
   lesson.js — renders data/<id>.js into an interactive lesson
   ========================================================= */
'use strict';

const L = {}; // current lesson
let LID = null;

const SECTIONS = [
  // key, icon, title, renderer
  ['intro', '📋', 'Úvod'],
  ['lecture', '🎓', 'Prednáška'],
  ['works', '📚', 'Autori a diela'],
  ['timeline', '🕰️', 'Časová os'],
  ['vocab', '🗂️', 'Slovná zásoba'],
  ['flash', '🃏', 'Kartičky'],
  ['phrases', '💬', 'Frázy a obraty'],
  ['dialogues', '🎭', 'Dialógy'],
  ['listening', '🎧', 'Počúvanie'],
  ['reading', '📖', 'Čítanie s porozumením'],
  ['speaking', '🎤', 'Ústna skúška'],
  ['roleplay', '🤝', 'Hranie rolí'],
  ['writing', '✍️', 'Písanie'],
  ['errors', '🛠️', 'Oprav chyby'],
  ['translate', '🔁', 'Preklad'],
  ['fill', '✏️', 'Doplňovačka'],
  ['games', '🎮', 'Hry'],
  ['quiz', '🎯', 'Test'],
  ['summary', '📌', 'Zhrnutie']
];

/* ---------- boot ---------- */
(async function boot() {
  LID = qs('id') || 'x00';
  const meta = CATALOG.find(c => c.id === LID);
  if (!meta) { document.body.innerHTML = '<p style="padding:2rem">Lekcia neexistuje. <a href="index.html">Späť</a></p>'; return; }
  try { await loadScript('data/' + LID + '.js'); } catch (e) { document.body.innerHTML = '<p style="padding:2rem">Nepodarilo sa načítať lekciu ' + esc(LID) + '. <a href="index.html">Späť</a></p>'; return; }
  Object.assign(L, meta, COURSE.lessons[LID] || {});
  document.title = L.title + ' — Slovenčina C1';
  render();
})();

function has(k) {
  if (k === 'flash') return (L.vocab || []).filter(v => !isHeader(v)).length >= 4;
  if (k === 'games') return (L.vocab || []).filter(v => !isHeader(v)).length >= 6 || (L.works || []).length >= 4 || (L.timeline || []).length >= 4;
  if (k === 'intro') return true;
  const v = L[k]; return Array.isArray(v) ? v.length > 0 : !!v;
}
const isHeader = v => typeof v[0] === 'string' && v[0].startsWith('#');

function render() {
  const idx = CATALOG.findIndex(c => c.id === LID);
  const prev = CATALOG[idx - 1], next = CATALOG[idx + 1];
  const tr = TRACKS[L.track];
  const secs = SECTIONS.filter(([k]) => has(k));
  document.body.innerHTML = `
  ${topbar(L.title, `<div class="tb-progress" title="Pokrok v lekcii"><div id="tbp"></div></div>
     <a class="tb-btn" href="games.html">🎮</a>`)}
  <nav class="pills" id="pills">${secs.map(([k, i, t]) => `<a href="#s-${k}">${i} ${t}</a>`).join('')}</nav>
  <section class="hero"><div class="hero-inner lesson-hero">
    <div class="kicker">${esc(tr.name)} · ${esc(L.num)}</div>
    <h1>${L.emoji} ${esc(L.title)}</h1>
    <div class="en">${esc(L.en)}</div>
  </div></section>
  <main class="main narrow" id="main"></main>
  <footer>Slovenčina C1 · štátna skúška · stredoeurópske štúdiá</footer>`;
  const main = $('#main');
  secs.forEach(([k, i, t]) => {
    const body = R[k]();
    if (!body) return;
    const s = document.createElement('section');
    s.className = 'section'; s.id = 's-' + k;
    s.innerHTML = `<div class="section-head"><span class="ico">${i}</span><h2>${t}</h2><span class="sub">${subFor(k)}</span></div><div class="section-body">${body}</div>`;
    main.appendChild(s);
    if (After[k]) After[k](s);
  });
  main.insertAdjacentHTML('beforeend', `<div class="lesson-nav">
    ${prev ? `<a class="btn" href="lesson.html?id=${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
    <a class="btn" href="index.html">⌂ Prehľad kurzu</a>
    ${next ? `<a class="btn primary" href="lesson.html?id=${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
  </div>`);
  if (location.hash) setTimeout(() => { const el = $(location.hash); if (el) el.scrollIntoView(); }, 50);
  wrapTables($('main') || document); spyPills(); updateProgress(); fitBars();
}

function subFor(k) {
  const n = { vocab: (L.vocab || []).filter(v => !isHeader(v)).length + ' slov', phrases: (L.phrases || []).length + ' fráz', quiz: (L.quiz || []).length + ' otázok', speaking: (L.speaking || []).length + ' otázok', works: (L.works || []).length + ' diel', fill: (L.fill || []).length + ' viet', errors: (L.errors || []).length + ' viet' };
  return n[k] || '';
}

/* scroll only the sticky pill bar sideways — scrollIntoView() here would also move the page and fight the user's scrolling */
function centerPill(a) {
  const bar = a.parentElement;
  bar.scrollTo({ left: a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
}
function spyPills() {
  const links = $$('#pills a');
  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); const on = links.find(a => a.classList.contains('on')); if (on) centerPill(on); } });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('.section').forEach(s => obs.observe(s));
}

function updateProgress() {
  Store.patch(LID, o => {
    o.vocabTotal = (L.vocab || []).filter(v => !isHeader(v)).length;
    o.quizTotal = (L.quiz || []).length;
    o.exTotal = (L.fill || []).length + (L.errors || []).length;
  });
  const p = Store.pct(LID);
  const b = $('#tbp'); if (b) b.style.width = p + '%';
  Store.patch(LID, o => { o.pct = p; o.seen = Date.now(); });
}

/* =========================================================
   Renderers — each returns HTML for the section body
   ========================================================= */
const R = {
  intro() {
    const st = Store.get(LID);
    return `<div class="prose">${L.intro || `<p>${esc(L.desc)}</p>`}</div>
      ${L.goals ? `<div class="box key"><b>Po tejto lekcii budeš vedieť:</b><ul style="margin:.3rem 0 0 1.2rem">${L.goals.map(g => `<li>${g}</li>`).join('')}</ul></div>` : ''}
      ${L.thesis ? `<div class="box tip"><b>Zadanie z téz štátnej skúšky:</b>${L.thesis}</div>` : ''}
      ${L.pages ? `<p class="muted" style="font-size:.9rem">📖 Skriptá / učebný text: ${esc(L.pages)}</p>` : ''}
      <p class="muted" style="font-size:.88rem">Pokrok v lekcii: <b>${Store.pct(LID)} %</b>${st.done ? ' · ✅ označené ako preštudované' : ''}</p>`;
  },

  lecture() {
    return L.lecture.map((s, i) => `<div class="lec prose"><h3><span class="lec-num">${i + 1}</span>${s.h}</h3>${s.html}</div>`).join('') +
      `<div class="btn-row"><button class="btn primary" id="readBtn">✓ Prednášku som si prečítal(a)</button><span class="muted" id="readInfo"></span></div>`;
  },

  works() {
    return `<p class="muted">Kľúčové diela — autor, dielo, rok, žáner/poznámka. Klikni na hlavičku stĺpca pre zoradenie.</p>
    <div class="tbl-wrap"><table class="tbl" id="worksTbl"><thead><tr><th data-c="0">Autor</th><th data-c="1">Dielo</th><th data-c="2">Rok</th><th data-c="3">Žáner / poznámka</th></tr></thead>
    <tbody>${L.works.map(w => `<tr><td class="k">${esc(w[0])}</td><td><i>${esc(w[1])}</i></td><td>${esc(w[2])}</td><td>${w[3] || ''}</td></tr>`).join('')}</tbody></table></div>`;
  },

  timeline() {
    return `<div class="tl">${L.timeline.map(t => `<div class="tl-item"><span class="tl-y">${esc(t[0])}</span>${t[1]}</div>`).join('')}</div>`;
  },

  vocab() {
    const known = new Set(Store.get(LID).known || []);
    let html = `<div class="vocab-tools"><input type="search" id="vSearch" placeholder="Hľadať slovo (sk / en)…">
      <select id="vFilter"><option value="all">Všetky</option><option value="unk">Neviem</option><option value="kn">Viem ✓</option></select>
      <button class="btn small" id="vHide">Skryť preklad</button></div>
      <p class="muted" style="font-size:.85rem">Klikni na ☆ pri slove, ktoré už ovládaš. 🔊 = výslovnosť (neurónový hlas).</p>`;
    let grid = '';
    L.vocab.forEach(v => {
      if (isHeader(v)) { grid += `</div><h3 class="prose" style="margin:1rem 0 .4rem;font-family:var(--serif);color:var(--red)">${esc(v[0].slice(1))}</h3><div class="vocab-grid">`; return; }
      const k = known.has(v[0]);
      grid += `<div class="vw${k ? ' known' : ''}" data-w="${esc(v[0])}">${spk(v[0])}<div><div class="w">${esc(v[0])}</div><div class="t">${esc(v[1])}</div>${v[2] ? `<div class="x">${esc(v[2])}</div>` : ''}</div><button class="kn" title="Viem">${k ? '★' : '☆'}</button></div>`;
    });
    return html + `<div id="vgrid"><div class="vocab-grid">${grid}</div></div>`;
  },

  flash() {
    return `<div class="fc-stage">
      <div class="btn-row"><select id="fcMode"><option value="sk">SK → EN</option><option value="en">EN → SK</option></select>
        <select id="fcSet"><option value="unk">Len neznáme</option><option value="all">Všetky</option></select>
        <button class="btn small" id="fcShuffle">🔀 Zamiešať</button></div>
      <div class="fc" id="fc"><div class="fc-inner"><div class="fc-face fc-front"><div class="fc-word" id="fcW"></div><div class="fc-hint">klikni = otoč · medzerník</div></div>
      <div class="fc-face fc-back"><div class="fc-tr" id="fcT"></div><div class="fc-ex" id="fcX"></div></div></div></div>
      <div class="fc-count" id="fcC"></div>
      <div class="btn-row"><button class="btn" id="fcPrev">←</button><button class="btn" id="fcSay">🔊</button>
        <button class="btn red" id="fcNo">✗ Ešte neviem</button><button class="btn primary" id="fcYes">✓ Viem</button><button class="btn" id="fcNext">→</button></div>
    </div>`;
  },

  phrases() {
    return `<div class="phrase-list">${L.phrases.map(p => isHeader(p) ? `<h3 style="font-family:var(--serif);color:var(--red);margin-top:.6rem">${esc(p[0].slice(1))}</h3>` : `<div class="phrase">${spk(p[0])}<span class="sk">${esc(p[0])}</span><span class="en">${esc(p[1] || '')}</span></div>`).join('')}</div>`;
  },

  dialogues() {
    return L.dialogues.map((d, di) => {
      const voices = {}; let n = 0;
      d.lines.forEach(l => { if (!(l[0] in voices)) voices[l[0]] = (d.people && d.people[l[0]]) || (n++ % 2 === 0 ? 'f' : 'm'); });
      return `<div class="dlg" data-d="${di}"><div class="dlg-head"><h3>${esc(d.title)}</h3>
        <button class="btn small primary" data-play="${di}">▶ Prehrať celý</button><button class="btn small" data-stop>■</button>
        <button class="btn small" data-tr>EN</button></div>
        ${d.lines.map((l, li) => `<div class="dlg-line ${voices[l[0]] === 'm' ? 'b' : ''}" data-v="${voices[l[0]]}" data-t="${esc(l[1])}"><span class="who">${esc(l[0])}</span><div class="txt">${esc(l[1])}${l[2] ? `<div class="tr">${esc(l[2])}</div>` : ''}</div>${spk(l[1], voices[l[0]])}</div>`).join('')}
        ${d.task ? `<div style="padding:.6rem .9rem" class="muted"><b>Úloha:</b> ${d.task}</div>` : ''}</div>`;
    }).join('');
  },

  listening() {
    return L.listening.map((x, i) => `<div class="wtask"><h3 style="font-family:var(--serif)">${esc(x.title)}</h3>
      <p class="muted" style="font-size:.88rem">Najprv počúvaj bez textu, potom odpovedz. Text si odkry až na konci.</p>
      <div class="listen-box">${spk(x.text, x.voice || 'f')}<span>normálne tempo</span>${spk(x.text, x.voice || 'f', true)}<span>pomaly</span>
      <button class="btn small" data-script="${i}">📄 Ukázať text</button></div>
      <div class="reading script-hidden" id="script${i}">${x.text.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="quizbox" data-src="listening" data-i="${i}">${quizHTML(x.q, 'ls' + i)}</div></div>`).join('');
  },

  reading() {
    return L.reading.map((x, i) => `<div class="wtask"><h3 style="font-family:var(--serif)">${esc(x.title)}</h3>
      <div class="reading">${x.text}</div>
      <div class="quizbox">${quizHTML(x.q, 'rd' + i)}</div></div>`).join('');
  },

  speaking() {
    return `<p class="muted">Otázky v štýle ústnej skúšky. Pokús sa odpovedať nahlas aspoň 1–2 minúty (môžeš sa nahrať 🎙️), až potom si otvor vzorovú odpoveď.</p>` +
      L.speaking.map((s, i) => `<details class="rv"><summary>${esc(s[0])}</summary><div class="rv-body">
        <div class="rec" data-rec="${i}"><button class="btn small red" data-recbtn>🎙️ Nahrať odpoveď</button><span class="dot"></span><span class="rtime muted"></span></div>
        <details class="rv" style="margin-top:.6rem"><summary>💡 Vzorová odpoveď</summary><div class="rv-body"><div class="model">${s[1]}</div>${spk(stripTags(s[1]))} <span class="muted" style="font-size:.85rem">vypočuť</span></div></details>
      </div></details>`).join('');
  },

  roleplay() {
    return L.roleplay.map(r => `<div class="wtask"><h3 style="font-family:var(--serif)">${esc(r.title)}</h3>
      <p><b style="color:var(--red)">Rola A:</b> ${r.a}</p><p><b style="color:var(--blue)">Rola B:</b> ${r.b}</p>
      ${r.tips ? `<details class="rv"><summary>Užitočné výrazy</summary><div class="rv-body">${r.tips}</div></details>` : ''}</div>`).join('');
  },

  writing() {
    const saved = Store.get(LID).writing || {};
    return L.writing.map((w, i) => `<div class="wtask"><b>Úloha ${i + 1}:</b> ${w.task}
      <div class="muted" style="font-size:.85rem">Rozsah: ${w.min}–${w.max} slov${w.time ? ' · odporúčaný čas: ' + w.time : ''}</div>
      ${w.tips ? `<div class="box tip" style="font-size:.9rem">${w.tips}</div>` : ''}
      <textarea data-w="${i}" data-min="${w.min}" data-max="${w.max}" placeholder="Píš sem… (text sa ukladá automaticky)">${esc(saved[i] || '')}</textarea>
      <div class="btn-row"><span class="wcount" id="wc${i}"></span><button class="btn small" data-timer="${i}">⏱️ Stopky</button><span class="muted" id="wt${i}"></span></div>
      ${w.model ? `<details class="rv"><summary>💡 Vzorový text</summary><div class="rv-body"><div class="model">${w.model}</div><p class="muted" style="font-size:.82rem">(${wordCount(stripTags(w.model))} slov)</p></div></details>` : ''}
    </div>`).join('');
  },

  errors() {
    return `<p class="muted">Takmer každá veta obsahuje chybu (gramatickú, lexikálnu alebo pravopisnú) – občas je veta aj správna. Napíš správnu podobu vety.</p>` +
      L.errors.map((e, i) => `<div class="fill" data-err="${i}"><div class="s">❌ <i>${esc(e[0])}</i></div>
        <div class="btn-row" style="margin-top:.3rem"><input type="text" style="flex:1;min-width:220px" placeholder="Opravená veta…">
        <button class="btn small primary" data-chk>Skontrolovať</button><button class="btn small" data-show>Riešenie</button></div><div class="fb"></div></div>`).join('');
  },

  translate() {
    return `<p class="muted">Prelož do slovenčiny, potom porovnaj so vzorom a ohodnoť sa sám.</p>` +
      L.translate.map((t, i) => `<div class="fill"><div class="s">🇬🇧 ${esc(t[0])}</div>
        <div class="btn-row" style="margin-top:.3rem"><input type="text" style="flex:1;min-width:220px" placeholder="Po slovensky…"><button class="btn small" data-tshow="${i}">Vzor</button></div>
        <div class="fb hidden" id="tr${i}">🇸🇰 <b>${esc(t[1])}</b> ${spk(t[1])}</div></div>`).join('');
  },

  fill() {
    return `<p class="muted">Doplň správny tvar. Enter = skontrolovať. Viac správnych odpovedí je oddelených „/“ v riešení.</p>` +
      L.fill.map((f, i) => {
        const [a, b] = f[0].split('___');
        return `<div class="fill" data-fill="${i}"><div class="s">${esc(a)}<input type="text" autocomplete="off" spellcheck="false">${esc(b ?? '')}</div>
        ${f[2] ? `<div class="h">💡 ${esc(f[2])}</div>` : ''}<div class="btn-row"><button class="btn small primary" data-chk>OK</button><button class="btn small" data-show>Riešenie</button></div><div class="fb"></div></div>`;
      }).join('') + `<div class="btn-row" style="margin-top:.8rem"><button class="btn" id="fillAll">Skontrolovať všetko</button><span class="score" id="fillScore"></span></div>`;
  },

  games() {
    const vc = (L.vocab || []).filter(v => !isHeader(v)).length;
    const btns = [];
    if (vc >= 6) btns.push(['mem', '🧠 Pexeso'], ['match', '🔗 Spoj dvojice'], ['scr', '🔤 Presmyčky'], ['speed', '⚡ Bleskový kvíz']);
    if ((L.works || []).length >= 4) btns.push(['who', '✒️ Kto napísal?']);
    if ((L.timeline || []).length >= 4) btns.push(['order', '🕰️ Zoraď chronologicky']);
    return `<div class="btn-row">${btns.map(b => `<button class="btn" data-game="${b[0]}">${b[1]}</button>`).join('')}</div><div id="gameArea" style="margin-top:1rem"><p class="muted">Vyber si hru. Hry používajú slovnú zásobu a diela z tejto lekcie. Viac hier nájdeš v <a href="games.html">🎮 Herni</a>.</p></div>`;
  },

  quiz() {
    return `<div class="quizbox" data-src="quiz">${quizHTML(L.quiz, 'qz')}</div>
      <div class="btn-row" style="margin-top:1rem"><span class="score" id="quizScore"></span><button class="btn" id="quizReset">↻ Znova (zamiešať)</button></div>`;
  },

  summary() {
    return `<div class="prose"><ul>${L.summary.map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div class="btn-row" style="margin-top:1rem"><button class="btn gold" id="doneBtn">🏁 Lekciu mám preštudovanú</button><a class="btn" href="exam.html">🎓 Skúšobný test</a></div>`;
  }
};

/* ---------- MCQ builder (used by quiz, reading, listening) ---------- */
function quizHTML(items, pfx) {
  return items.map((q, i) => `<div class="q" data-a="${q[2]}" data-id="${pfx}-${i}"><div class="qt"><span class="qn">${i + 1}.</span>${q[0]}</div>
    <div class="opts">${q[1].map((o, oi) => `<button class="opt" data-o="${oi}"><span class="l">${'ABCDEF'[oi]}</span><span>${o}</span></button>`).join('')}</div>
    <div class="expl">${q[3] || ''}</div></div>`).join('');
}
document.addEventListener('click', e => {
  const o = e.target.closest('.opt'); if (!o || o.disabled) return;
  const q = o.closest('.q'); const a = +q.dataset.a; const pickd = +o.dataset.o;
  $$('.opt', q).forEach((b, i) => { b.disabled = true; if (i === a) b.classList.add('right'); });
  if (pickd !== a) o.classList.add('wrong'); else Store.addXP(1);
  q.classList.add('done'); q.dataset.ok = pickd === a ? '1' : '0';
  const box = q.closest('.quizbox');
  if (box && box.dataset.src === 'quiz') quizScore();
});
function quizScore() {
  const qsAll = $$('#s-quiz .q'), done = qsAll.filter(q => q.classList.contains('done')), ok = done.filter(q => q.dataset.ok === '1').length;
  $('#quizScore').innerHTML = `Skóre: ${ok} / ${qsAll.length}` + (done.length === qsAll.length ? ` — ${grade(ok / qsAll.length)}` : '');
  if (done.length === qsAll.length) { Store.patch(LID, o => { o.quizBest = Math.max(o.quizBest || 0, ok); }); updateProgress(); }
}
function grade(r) { return r >= .9 ? '🏆 výborne (A)' : r >= .8 ? '👏 veľmi dobre (B)' : r >= .7 ? '👍 dobre (C)' : r >= .6 ? '🙂 uspokojivo (D)' : r >= .5 ? '😐 dostatočne (E)' : '📚 zopakuj si prednášku (FX)'; }

/* =========================================================
   After-render wiring
   ========================================================= */
const After = {
  lecture(s) {
    const st = Store.get(LID);
    if (st.read) $('#readInfo', s).textContent = '✓ označené';
    $('#readBtn', s).onclick = () => { Store.patch(LID, o => o.read = true); $('#readInfo', s).textContent = '✓ označené'; updateProgress(); toast('Výborne! Prednáška označená.'); };
  },
  works(s) {
    $$('th', s).forEach(th => th.onclick = () => {
      const c = +th.dataset.c, tb = $('tbody', s), rows = [...tb.rows];
      const dir = th.dataset.d = th.dataset.d === '1' ? '-1' : '1';
      rows.sort((a, b) => a.cells[c].textContent.localeCompare(b.cells[c].textContent, 'sk', { numeric: true }) * dir).forEach(r => tb.appendChild(r));
    });
  },
  vocab(s) {
    const apply = () => {
      const q = fold($('#vSearch').value), f = $('#vFilter').value;
      $$('.vw', s).forEach(el => {
        const t = fold(el.textContent), k = el.classList.contains('known');
        el.style.display = (!q || t.includes(q)) && (f === 'all' || (f === 'kn') === k) ? '' : 'none';
      });
    };
    $('#vSearch').oninput = apply; $('#vFilter').onchange = apply;
    $('#vHide').onclick = e => { const h = e.target.dataset.h = e.target.dataset.h ? '' : '1'; $$('.vw .t, .vw .x', s).forEach(x => x.style.visibility = h ? 'hidden' : ''); e.target.textContent = h ? 'Ukázať preklad' : 'Skryť preklad'; };
    s.addEventListener('click', e => {
      const b = e.target.closest('.kn'); if (!b) return;
      const w = b.closest('.vw'); const word = w.dataset.w; w.classList.toggle('known');
      b.textContent = w.classList.contains('known') ? '★' : '☆';
      Store.patch(LID, o => { const k = new Set(o.known || []); w.classList.contains('known') ? k.add(word) : k.delete(word); o.known = [...k]; });
      updateProgress();
    });
  },
  flash(s) {
    const all = L.vocab.filter(v => !isHeader(v));
    let deck = [], i = 0;
    const build = () => {
      const known = new Set(Store.get(LID).known || []);
      deck = $('#fcSet').value === 'unk' ? all.filter(v => !known.has(v[0])) : [...all];
      if (!deck.length) deck = [...all];
      i = 0; show();
    };
    const show = () => {
      const v = deck[i], en = $('#fcMode').value === 'en';
      $('#fc').classList.remove('flip');
      $('#fcW').textContent = en ? v[1] : v[0];
      $('#fcT').textContent = en ? v[0] : v[1];
      $('#fcX').textContent = v[2] || '';
      $('#fcC').textContent = `${i + 1} / ${deck.length}`;
    };
    const mark = yes => {
      const w = deck[i][0];
      Store.patch(LID, o => { const k = new Set(o.known || []); yes ? k.add(w) : k.delete(w); o.known = [...k]; });
      const el = $$('#s-vocab .vw').find(x => x.dataset.w === w); if (el) { el.classList.toggle('known', yes); $('.kn', el).textContent = yes ? '★' : '☆'; }
      if (!yes) deck.push(deck[i]);
      i = (i + 1) % deck.length; show(); updateProgress();
    };
    $('#fc').onclick = () => $('#fc').classList.toggle('flip');
    $('#fcNext').onclick = () => { i = (i + 1) % deck.length; show(); };
    $('#fcPrev').onclick = () => { i = (i - 1 + deck.length) % deck.length; show(); };
    $('#fcYes').onclick = () => mark(true); $('#fcNo').onclick = () => mark(false);
    $('#fcSay').onclick = () => Speech.play(deck[i][0]);
    $('#fcShuffle').onclick = () => { deck = shuffle(deck); i = 0; show(); };
    $('#fcMode').onchange = show; $('#fcSet').onchange = build;
    document.addEventListener('keydown', e => {
      if (e.target.matches('input,textarea,select')) return;
      const r = $('#fc').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) return;
      if (e.code === 'Space') { e.preventDefault(); $('#fc').classList.toggle('flip'); }
      if (e.code === 'ArrowRight') $('#fcNext').click(); if (e.code === 'ArrowLeft') $('#fcPrev').click();
    });
    build();
  },
  dialogues(s) {
    s.addEventListener('click', e => {
      const p = e.target.closest('[data-play]');
      if (p) { const d = p.closest('.dlg'); Speech.sequence($$('.dlg-line', d).map(el => ({ text: el.dataset.t, voice: el.dataset.v, el }))); }
      if (e.target.closest('[data-stop]')) Speech.stop();
      const t = e.target.closest('[data-tr]'); if (t) t.closest('.dlg').classList.toggle('show-tr');
    });
  },
  listening(s) { s.addEventListener('click', e => { const b = e.target.closest('[data-script]'); if (b) $('#script' + b.dataset.script).classList.toggle('script-hidden'); }); },
  speaking(s) { s.addEventListener('click', e => { const b = e.target.closest('[data-recbtn]'); if (b) Recorder.toggle(b.closest('.rec')); }); },
  writing(s) {
    const upd = ta => {
      const n = wordCount(ta.value), min = +ta.dataset.min, max = +ta.dataset.max, el = $('#wc' + ta.dataset.w);
      el.textContent = `${n} slov`; el.className = 'wcount ' + (n < min ? 'low' : n > max ? 'high' : 'good');
    };
    $$('textarea', s).forEach(ta => { upd(ta); ta.oninput = () => { upd(ta); Store.patch(LID, o => { o.writing = o.writing || {}; o.writing[ta.dataset.w] = ta.value; }); }; });
    s.addEventListener('click', e => {
      const b = e.target.closest('[data-timer]'); if (!b) return;
      const i = b.dataset.timer, out = $('#wt' + i);
      if (b._t) { clearInterval(b._t); b._t = null; b.textContent = '⏱️ Stopky'; return; }
      const t0 = Date.now(); b.textContent = '⏸ Stop';
      b._t = setInterval(() => { const sec = Math.floor((Date.now() - t0) / 1000); out.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }, 500);
    });
  },
  errors(s) {
    s.addEventListener('click', e => {
      const box = e.target.closest('[data-err]'); if (!box) return;
      const it = L.errors[+box.dataset.err], inp = $('input', box), fb = $('.fb', box);
      if (e.target.closest('[data-chk]')) {
        const ok = normAns(inp.value) === normAns(it[1]);
        inp.classList.toggle('right', ok); inp.classList.toggle('wrong', !ok);
        fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = ok ? '✓ Správne! ' + esc(it[2] || '') : '✗ Ešte nie. Skús znova alebo si pozri riešenie.';
        if (ok && !box.dataset.ok) { box.dataset.ok = 1; exOk(); }
      }
      if (e.target.closest('[data-show]')) { fb.className = 'fb ok'; fb.innerHTML = `✓ <b>${esc(it[1])}</b><br><span class="muted">${esc(it[2] || '')}</span>`; }
    });
    s.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) $('[data-chk]', e.target.closest('.fill')).click(); });
  },
  translate(s) { s.addEventListener('click', e => { const b = e.target.closest('[data-tshow]'); if (b) $('#tr' + b.dataset.tshow).classList.toggle('hidden'); }); },
  fill(s) {
    const check = (box, silent) => {
      const it = L.fill[+box.dataset.fill], inp = $('input', box), fb = $('.fb', box);
      const answers = it[1].split('|').map(normAns);
      const ok = answers.includes(normAns(inp.value));
      if (!inp.value.trim() && silent) return false;
      inp.classList.toggle('right', ok); inp.classList.toggle('wrong', !ok);
      fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? '✓ Správne' + (it[3] ? ' — ' + it[3] : '') : '✗ Nesprávne';
      if (ok && !box.dataset.ok) { box.dataset.ok = 1; exOk(); }
      return ok;
    };
    s.addEventListener('click', e => {
      const box = e.target.closest('[data-fill]');
      if (box && e.target.closest('[data-chk]')) check(box);
      if (box && e.target.closest('[data-show]')) { const it = L.fill[+box.dataset.fill]; const fb = $('.fb', box); fb.className = 'fb ok'; fb.innerHTML = 'Riešenie: <b>' + esc(it[1].split('|').join(' / ')) + '</b>' + (it[3] ? ' — ' + esc(it[3]) : ''); }
      if (e.target.id === 'fillAll') { const boxes = $$('[data-fill]', s); const n = boxes.filter(b => check(b, false)).length; $('#fillScore').textContent = `${n} / ${boxes.length}`; }
    });
    s.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(e.target.closest('[data-fill]')); });
  },
  games(s) { s.addEventListener('click', e => { const b = e.target.closest('[data-game]'); if (b) Games[b.dataset.game]($('#gameArea')); }); },
  quiz(s) {
    const st = Store.get(LID); if (st.quizBest) $('#quizScore').textContent = `Najlepší výsledok: ${st.quizBest} / ${L.quiz.length}`;
    $('#quizReset').onclick = () => { $('.quizbox', s).innerHTML = quizHTML(shuffle(L.quiz), 'qz'); $('#quizScore').textContent = ''; };
  },
  summary(s) {
    $('#doneBtn').onclick = () => { Store.patch(LID, o => { o.done = true; o.read = true; }); updateProgress(); toast('🏁 Lekcia označená ako preštudovaná!'); };
  }
};
function exOk() { Store.patch(LID, o => { o.exOk = (o.exOk || 0) + 1; }); Store.addXP(1); updateProgress(); }

/* ---------- voice recorder for speaking practice ---------- */
const Recorder = {
  active: null,
  async toggle(box) {
    const btn = $('[data-recbtn]', box);
    if (this.active && this.active.box === box) { this.active.mr.stop(); return; }
    if (this.active) this.active.mr.stop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream), chunks = [], t0 = Date.now();
      mr.ondataavailable = e => chunks.push(e.data);
      const iv = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('.rtime', box).textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
      mr.onstop = () => {
        clearInterval(iv); stream.getTracks().forEach(t => t.stop()); box.classList.remove('on'); btn.textContent = '🎙️ Nahrať znova';
        $$('audio', box).forEach(a => a.remove());
        const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(new Blob(chunks)); box.appendChild(a);
        this.active = null;
      };
      mr.start(); box.classList.add('on'); btn.textContent = '■ Zastaviť'; this.active = { mr, box };
    } catch (e) { toast('Mikrofón nie je dostupný (povoľ prístup v prehliadači).'); }
  }
};

/* =========================================================
   Mini-games inside a lesson
   ========================================================= */
const vocabPairs = () => L.vocab.filter(v => !isHeader(v)).filter(v => v[0].length < 34 && v[1].length < 40);
const Games = {
  mem(area) {
    const pairs = pick(vocabPairs(), 6);
    const cards = shuffle(pairs.flatMap((p, i) => [{ t: p[0], k: i }, { t: p[1], k: i }]));
    let open = [], got = 0, moves = 0;
    area.innerHTML = `<p class="muted">Nájdi dvojice slovo ↔ preklad. Ťahy: <b id="mm">0</b></p><div class="game-grid">${cards.map((c, i) => `<div class="mem" data-i="${i}">${esc(c.t)}</div>`).join('')}</div>`;
    area.onclick = e => {
      const el = e.target.closest('.mem'); if (!el || el.classList.contains('open') || el.classList.contains('got') || open.length === 2) return;
      el.classList.add('open'); open.push(el);
      if (open.length === 2) {
        moves++; $('#mm').textContent = moves;
        const [a, b] = open.map(x => cards[+x.dataset.i]);
        if (a.k === b.k) { open.forEach(x => { x.classList.add('got'); }); open = []; got++; Store.addXP(1); if (a.t) Speech.play(pairs[a.k][0]); if (got === 6) setTimeout(() => toast(`🎉 Hotovo za ${moves} ťahov!`), 300); }
        else setTimeout(() => { open.forEach(x => { x.classList.remove('open'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 400); }); open = []; }, 900);
      }
    };
  },
  match(area, pairs) {
    pairs = pairs || pick(vocabPairs(), 7).map(v => [v[0], v[1]]);
    const left = shuffle(pairs.map((p, i) => ({ t: p[0], i }))), right = shuffle(pairs.map((p, i) => ({ t: p[1], i })));
    let sel = null, got = 0;
    area.innerHTML = `<p class="muted">Klikni na výraz vľavo a jeho pár vpravo.</p><div class="match-cols"><div class="col">${left.map(x => `<button class="mt" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="col">${right.map(x => `<button class="mt" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div><p id="mres" class="score"></p>`;
    area.onclick = e => {
      const b = e.target.closest('.mt'); if (!b || b.classList.contains('got')) return;
      if (!sel || sel.dataset.s === b.dataset.s) { $$('.mt.sel', area).forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.i === b.dataset.i) { sel.classList.remove('sel'); sel.classList.add('got'); b.classList.add('got'); got++; Store.addXP(1); if (got === pairs.length) $('#mres').textContent = '🎉 Všetky dvojice nájdené!'; }
      else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); sel.classList.remove('sel'); }
      sel = null;
    };
  },
  scr(area) {
    const words = shuffle(vocabPairs().filter(v => /^[\p{L}]{4,14}$/u.test(v[0])));
    if (!words.length) { area.innerHTML = '<p class="muted">Nie je dosť vhodných slov.</p>'; return; }
    let i = 0, score = 0;
    const next = () => {
      const w = words[i % words.length][0]; let s = shuffle([...w]).join(''); if (s === w) s = [...w].reverse().join('');
      area.innerHTML = `<p class="muted">Poskladaj slovo. Nápoveda: <b>${esc(words[i % words.length][1])}</b> · skóre ${score}</p><div class="scr-word">${esc(s.toUpperCase())}</div>
        <div class="btn-row" style="justify-content:center;margin-top:.7rem"><input type="text" id="scrIn" autocomplete="off" placeholder="slovo…"><button class="btn primary" id="scrOk">OK</button><button class="btn" id="scrSkip">Ďalej</button></div><p class="center" id="scrFb"></p>`;
      $('#scrIn').focus();
      const ok = () => { if (fold($('#scrIn').value.trim()) === fold(w)) { score++; Store.addXP(1); $('#scrFb').innerHTML = `<span class="tag-ok">✓ ${esc(w)}</span>`; Speech.play(w); i++; setTimeout(next, 900); } else $('#scrFb').innerHTML = '<span class="tag-bad">✗ Skús ešte</span>'; };
      $('#scrOk').onclick = ok; $('#scrIn').onkeydown = e => { if (e.key === 'Enter') ok(); };
      $('#scrSkip').onclick = () => { $('#scrFb').textContent = w; i++; setTimeout(next, 900); };
    };
    next();
  },
  speed(area) {
    const pool = vocabPairs(); let score = 0, left = 60, cur;
    area.innerHTML = `<div class="btn-row" style="justify-content:space-between"><span class="timer" id="spT">60</span><span class="score">Skóre: <b id="spS">0</b></span></div><div class="bar"><div id="spB" style="width:100%"></div></div><div id="spQ"></div>`;
    const q = () => {
      cur = rnd(pool); const opts = shuffle([cur[1], ...pick(pool.filter(p => p !== cur).map(p => p[1]), 3)]);
      $('#spQ').innerHTML = `<div class="big-q">${esc(cur[0])}</div><div class="opts">${opts.map(o => `<button class="opt" data-t="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    };
    $('#spQ').onclick = e => { const b = e.target.closest('.opt'); if (!b || left <= 0) return; if (b.dataset.t === cur[1]) { score++; Store.addXP(1); $('#spS').textContent = score; q(); } else { b.classList.add('wrong'); left = Math.max(0, left - 3); } };
    const iv = setInterval(() => { left--; $('#spT').textContent = left; $('#spB').style.width = (left / 60 * 100) + '%'; if (left <= 0) { clearInterval(iv); $('#spQ').innerHTML = `<div class="big-q">⏰ Koniec! Skóre: ${score}</div>`; const g = Store.gpatch(o => { o.speedBest = Math.max(o.speedBest || 0, score); }); } }, 1000);
    q();
  },
  who(area) {
    const works = L.works; let n = 0, ok = 0;
    const q = () => {
      const w = rnd(works); const authors = [...new Set(works.map(x => x[0]))];
      const opts = shuffle([w[0], ...pick(authors.filter(a => a !== w[0]), 3)]);
      area.innerHTML = `<p class="muted">Otázka ${n + 1} · správne ${ok}</p><div class="big-q">Kto napísal <i>${esc(w[1])}</i>?</div><div class="opts">${opts.map(o => `<button class="opt" data-t="${esc(o)}">${esc(o)}</button>`).join('')}</div><p id="whoFb"></p>`;
      area.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled) return; $$('.opt', area).forEach(x => { x.disabled = true; if (x.dataset.t === w[0]) x.classList.add('right'); }); if (b.dataset.t === w[0]) { ok++; Store.addXP(1); } else b.classList.add('wrong'); n++; $('#whoFb').innerHTML = `<span class="muted">${esc(w[1])} (${esc(w[2])}) – ${stripTags(w[3] || '')}</span> <button class="btn small primary" id="whoN">Ďalej →</button>`; $('#whoN').onclick = q; };
    };
    q();
  },
  order(area) {
    const items = pick(L.timeline.filter(t => /\d{3,4}/.test(t[0])), 5);
    const yr = t => parseInt(String(t[0]).match(/\d{3,4}/)[0], 10);
    const sorted = [...items].sort((a, b) => yr(a) - yr(b));
    let cur = shuffle(items);
    const draw = () => {
      area.innerHTML = `<p class="muted">Zoraď udalosti od najstaršej po najnovšiu (šípky ↑↓).</p>${cur.map((t, i) => `<div class="phrase"><span>${i + 1}.</span><span style="flex:1">${stripTags(t[1])}</span><button class="btn small" data-up="${i}">↑</button><button class="btn small" data-dn="${i}">↓</button></div>`).join('')}<div class="btn-row" style="margin-top:.6rem"><button class="btn primary" id="ordOk">Skontrolovať</button><button class="btn" id="ordNew">Nové kolo</button></div><div id="ordFb"></div>`;
    };
    draw();
    area.onclick = e => {
      const u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]');
      if (u && +u.dataset.up > 0) { const i = +u.dataset.up; [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]]; draw(); }
      if (d && +d.dataset.dn < cur.length - 1) { const i = +d.dataset.dn; [cur[i + 1], cur[i]] = [cur[i], cur[i + 1]]; draw(); }
      if (e.target.id === 'ordOk') { const ok = cur.every((t, i) => t === sorted[i]); if (ok) Store.addXP(3); $('#ordFb').innerHTML = (ok ? '<p class="tag-ok">✓ Perfektne!</p>' : '<p class="tag-bad">✗ Nie celkom. Správne poradie:</p>') + sorted.map(t => `<div><span class="tl-y">${esc(t[0])}</span>${stripTags(t[1])}</div>`).join(''); }
      if (e.target.id === 'ordNew') Games.order(area);
    };
  }
};
