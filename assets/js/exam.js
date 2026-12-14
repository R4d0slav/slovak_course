/* Skúšobná štátnica — mock exam assembled at random from all lessons. */
$('#tb').outerHTML = topbar('🎓 Skúšobná štátnica', '<a class="tb-btn" href="games.html">🎮 Hry</a>');

const isHd = e => typeof e[0] === 'string' && e[0].startsWith('#');
const trk = id => (CATALOG.find(c => c.id === id) || {}).track;
const ttl = id => (CATALOG.find(c => c.id === id) || {}).title || id;
const emo = id => (CATALOG.find(c => c.id === id) || {}).emoji || '';
const gradeOf = r => r >= .9 ? 'A' : r >= .8 ? 'B' : r >= .7 ? 'C' : r >= .6 ? 'D' : r >= .5 ? 'E' : 'FX';
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const PARTS = {
  listen: { ico: '🎧', name: 'Počúvanie s porozumením', min: 35, desc: '3 nahrávky, každú si môžeš pustiť najviac 2-krát. Text sa zobrazí až po odovzdaní.' },
  grammar: { ico: '🧩', name: 'Gramatika', min: 45, desc: '15 testových otázok, 15 doplňovacích úloh a 10 viet na posúdenie správnosti.' },
  read: { ico: '📖', name: 'Čítanie s porozumením', min: 40, desc: '2 texty s otázkami s výberom odpovede.' },
  write: { ico: '✍️', name: 'Písomná komunikácia', min: 80, desc: 'Esej 230 – 260 slov (1 z 3 tém) + 2 administratívne texty po 40 – 70 slov. Bez slovníka.' },
  oral: { ico: '🗣️', name: 'Ústna časť', min: 30, desc: 'Losovanie konverzačnej témy a literárnej otázky, príprava, odpoveď, nahrávanie a vzorové odpovede.' }
};

let L, state = null, timerIv = null;
const pool = (key, f = () => true) => Object.values(L).filter(o => f(o.id)).flatMap(o => (o[key] || []).filter(e => !isHd(e)).map(e => ({ e, id: o.id })));

/* ---------- home ---------- */
function home() {
  clearInterval(timerIv); Speech.stop();
  const hist = (Store.global().exams || []).slice(-8).reverse();
  $('#main').innerHTML = `
    <div class="box key"><b>Ako to funguje</b>Vyber si celú písomnú časť (všetky štyri súčasti za sebou, ~3 h 20 min) alebo jednotlivú súčasť. Odpovede sa vyhodnotia až po odovzdaní alebo po uplynutí času. Písanie a ústnu časť hodnotíš sám podľa kritérií a vzorových odpovedí. Hodnotenie: A ≥ 90 % · B ≥ 80 % · C ≥ 70 % · D ≥ 60 % · E ≥ 50 % · FX &lt; 50 %.</div>
    <div class="tools-grid" style="margin-bottom:1.5rem">
      <a class="tool" data-run="full"><div class="ti">📝</div><b>Celá písomná časť</b><span>Počúvanie → gramatika → čítanie → písanie, s časomierou.</span></a>
      ${Object.entries(PARTS).map(([k, p]) => `<a class="tool" data-run="${k}"><div class="ti">${p.ico}</div><b>${p.name}</b><span>${p.min} min · ${p.desc}</span></a>`).join('')}
    </div>
    ${hist.length ? `<div class="section-label">História pokusov</div><div class="tbl-wrap"><table class="tbl"><tr><th>Dátum</th><th>Súčasť</th><th>Body</th><th>%</th><th>Známka</th></tr>
      ${hist.map(h => `<tr><td>${esc(h.date)}</td><td>${esc(h.part)}</td><td>${h.ok} / ${h.n}</td><td>${Math.round(h.ok / h.n * 100)} %</td><td><b>${gradeOf(h.ok / h.n)}</b></td></tr>`).join('')}</table></div>` : ''}`;
  $$('[data-run]').forEach(a => a.onclick = () => start(a.dataset.run));
  wrapTables($('#main'));
}

function start(which) {
  state = { queue: which === 'full' ? ['listen', 'grammar', 'read', 'write'] : [which], results: [] };
  nextPart();
}
function nextPart() {
  const k = state.queue.shift();
  if (!k) return summary();
  state.part = k; state.left = PARTS[k].min * 60;
  BUILD[k]();
  window.scrollTo({ top: 0 });
}
function frame(k, body, submitLabel = 'Odovzdať') {
  const p = PARTS[k];
  $('#main').innerHTML = `<div class="section"><div class="section-head"><span class="ico">${p.ico}</span><h2>${p.name}</h2><span class="timer" id="exT">${fmt(state.left)}</span></div>
    <div class="section-body"><p class="muted">${p.desc}</p>${body}
    <div class="btn-row" style="margin-top:1.2rem"><button class="btn primary" id="exSubmit">${submitLabel}</button><button class="btn" id="exQuit">✕ Ukončiť</button><span class="score" id="exScore"></span></div></div></div>`;
  wrapTables($('#main'));
  $('#exQuit').onclick = () => { if (confirm('Ukončiť skúšku bez vyhodnotenia?')) home(); };
  clearInterval(timerIv);
  timerIv = setInterval(() => {
    state.left--; const t = $('#exT'); if (!t) return clearInterval(timerIv);
    t.textContent = fmt(Math.max(0, state.left));
    if (state.left === 300) toast('⏰ Zostáva 5 minút!', 3500);
    if (state.left <= 0) { clearInterval(timerIv); toast('⏰ Čas vypršal – odpovede sa odovzdávajú.', 3500); $('#exSubmit').click(); }
  }, 1000);
}

/* ---------- item renderers (exam mode: no feedback until submit) ---------- */
let qn = 0;
function mcqHTML(q, pre = '', fixed = false) {
  const o0 = q[1].map((t, k) => ({ t, k })), o = fixed ? o0 : shuffle(o0), id = 'q' + (qn++);
  return `<div class="q exq" data-a="${o.findIndex(x => x.k === q[2])}" id="${id}"><div class="qt">${pre}${q[0]}</div>
    <div class="opts">${o.map((x, i) => `<button class="opt" data-o="${i}"><span class="l">${'ABCDEF'[i]}</span><span>${x.t}</span></button>`).join('')}</div><div class="expl">${q[3] || ''}</div></div>`;
}
function fillHTML(f) {
  const [a, b] = f[0].split('___');
  return `<div class="fill exf" data-ans="${esc(f[1])}"><div class="s">${esc(a)}<input type="text" autocomplete="off" spellcheck="false">${esc(b || '')}</div>${f[2] ? `<div class="h">💡 ${esc(f[2])}</div>` : ''}<div class="fb"></div></div>`;
}
document.addEventListener('click', e => {
  const o = e.target.closest('.exq .opt'); if (!o || o.disabled) return;
  $$('.opt', o.closest('.q')).forEach(b => b.classList.remove('sel')); o.classList.add('sel');
});
function gradeMCQ(root) {
  let ok = 0; const qs = $$('.exq', root);
  qs.forEach(q => {
    const a = +q.dataset.a, sel = $('.opt.sel', q), s = sel ? +sel.dataset.o : -1;
    $$('.opt', q).forEach((b, i) => { b.disabled = true; if (i === a) b.classList.add('right'); });
    if (s === a) ok++; else if (sel) sel.classList.add('wrong');
    q.classList.add('done');
  });
  return [ok, qs.length];
}
function gradeFill(root) {
  let ok = 0; const fs = $$('.exf', root);
  fs.forEach(f => {
    const inp = $('input', f), alts = f.dataset.ans.split('|'), good = alts.some(x => normAns(x) === normAns(inp.value));
    inp.disabled = true; inp.classList.add(good ? 'right' : 'wrong');
    $('.fb', f).className = 'fb ' + (good ? 'ok' : 'bad'); $('.fb', f).textContent = good ? '✓' : '✗ ' + alts.join(' / ');
    if (good) ok++;
  });
  return [ok, fs.length];
}
function record(ok, n) {
  state.results.push({ part: state.part, ok, n });
  Store.gpatch(g => { g.exams = g.exams || []; g.exams.push({ date: new Date().toLocaleDateString('sk-SK'), part: PARTS[state.part].name, ok, n }); g.exams = g.exams.slice(-50); });
  Store.addXP(ok);
}
function afterSubmit(ok, n) {
  clearInterval(timerIv); Speech.stop();
  $('#exScore').innerHTML = `${ok} / ${n} = ${Math.round(ok / n * 100)} % · <b>${gradeOf(ok / n)}</b>`;
  record(ok, n);
  const b = $('#exSubmit'); b.textContent = state.queue.length ? `Ďalej: ${PARTS[state.queue[0]].name} →` : 'Výsledky →';
  b.onclick = nextPart;
  $('#exQuit').textContent = '← Menu';
  $('#exQuit').onclick = home;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- parts ---------- */
const BUILD = {
  listen() {
    const items = pick(pool('listening'), 3);
    frame('listen', items.map((x, i) => `<div class="wtask"><h3 style="font-family:var(--serif)">${i + 1}. ${esc(x.e.title)}</h3>
      <div class="listen-box"><button class="btn primary" data-play="${i}">▶ Prehrať (<span>2</span>×)</button><span class="muted">Počúvaj pozorne – nahrávku si môžeš pustiť najviac dvakrát.</span></div>
      <div class="reading script-hidden" id="scr${i}">${x.e.text.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
      ${x.e.q.map(q => mcqHTML(q)).join('')}</div>`).join(''));
    $$('[data-play]').forEach(b => { b._n = 2; b.onclick = () => { if (b._n <= 0) return; b._n--; $('span', b).textContent = b._n; if (!b._n) b.disabled = true; const x = items[+b.dataset.play].e; Speech.play(x.text, x.voice || 'f'); }; });
    $('#exSubmit').onclick = () => { const [ok, n] = gradeMCQ($('#main')); $$('.script-hidden').forEach(s => s.classList.remove('script-hidden')); afterSubmit(ok, n); };
  },
  grammar() {
    const g = id => trk(id) === 'grammar';
    const mc = pick(pool('quiz', g), 15), fl = pick(pool('fill', g).filter(x => x.e[0].split('___').length === 2), 15);
    const er = pick(pool('errors', g), 10).map(x => { const [w, r, ex] = x.e, same = stripTags(w) === stripTags(r), showR = !same && Math.random() < .4; return [`Posúď vetu: <b>${esc(stripTags(showR ? r : w))}</b>`, ['správne', 'nesprávne'], same || showR ? 0 : 1, `${same || showR ? '' : 'Správne: <b>' + esc(stripTags(r)) + '</b> – '}${esc(stripTags(ex || ''))}`]; });
    frame('grammar', `<h3>A. Test (15)</h3>${mc.map(x => mcqHTML(x.e, `<span class="muted">${emo(x.id)}</span> `)).join('')}
      <h3 style="margin-top:1.5rem">B. Doplňte správny tvar (15)</h3>${fl.map(x => fillHTML(x.e)).join('')}
      <h3 style="margin-top:1.5rem">C. Je veta správna? (10)</h3>${er.map(q => mcqHTML(q, '', true)).join('')}`);
    $('#exSubmit').onclick = () => { const [a, n1] = gradeMCQ($('#main')), [b, n2] = gradeFill($('#main')); afterSubmit(a + b, n1 + n2); };
  },
  read() {
    const items = pick(pool('reading'), 2);
    frame('read', items.map((x, i) => `<div class="wtask"><h3 style="font-family:var(--serif)">${i + 1}. ${esc(x.e.title)}</h3><div class="reading">${x.e.text}</div>${x.e.q.map(q => mcqHTML(q)).join('')}</div>`).join(''));
    $('#exSubmit').onclick = () => { const [ok, n] = gradeMCQ($('#main')); afterSubmit(ok, n); };
  },
  write() {
    const all = pool('writing'), essays = pick(all.filter(x => x.e.min >= 200), 3), admin = pick(all.filter(x => x.e.max <= 80), 2);
    const ta = (w, k) => `<textarea rows="${w.e.min >= 200 ? 16 : 6}" data-k="${k}" data-min="${w.e.min}" data-max="${w.e.max}" placeholder="Píš sem…"></textarea><div class="btn-row"><span class="wcount" id="wc${k}">0 slov</span><span class="muted">cieľ: ${w.e.min} – ${w.e.max} slov</span></div>`;
    frame('write', `<h3>1. Esej – vyber si jednu tému</h3>
      ${essays.map((w, i) => `<label class="phrase" style="cursor:pointer"><input type="radio" name="ess" value="${i}" ${i ? '' : 'checked'}> <span>${w.e.task}</span></label>`).join('')}
      ${ta(essays[0] || { e: { min: 230, max: 260 } }, 'e')}
      ${admin.map((w, i) => `<h3 style="margin-top:1.4rem">${i + 2}. ${w.e.task}</h3>${ta(w, 'a' + i)}`).join('')}`, 'Odovzdať a zobraziť vzory');
    const upd = t => { const n = wordCount(t.value), el = $('#wc' + t.dataset.k); el.textContent = n + ' slov'; el.className = 'wcount ' + (n < +t.dataset.min ? 'low' : n > +t.dataset.max ? 'high' : 'good'); };
    $$('#main textarea').forEach(t => t.oninput = () => upd(t));
    $('#exSubmit').onclick = () => {
      clearInterval(timerIv);
      const ei = +($('input[name=ess]:checked') || { value: 0 }).value, chosen = [essays[ei], ...admin].filter(Boolean);
      const texts = $$('#main textarea').map(t => ({ n: wordCount(t.value), min: +t.dataset.min, max: +t.dataset.max }));
      $$('#main textarea, #main input').forEach(x => x.disabled = true);
      const crit = ['Obsah a splnenie zadania', 'Kompozícia a súdržnosť textu', 'Slovná zásoba a štýl', 'Gramatická a pravopisná správnosť', 'Rozsah a forma (žáner, náležitosti)'];
      $('#main .section-body').insertAdjacentHTML('beforeend', `<div class="box tip" id="selfEval"><b>Sebahodnotenie</b>Porovnaj svoje texty so vzormi nižšie a ohodnoť každé kritérium 0 – 4 body (spolu max. ${crit.length * 4}).
        ${texts.map((t, i) => `<div>Text ${i + 1}: ${t.n} slov ${t.n >= t.min && t.n <= t.max ? '<span class="tag-ok">✓ v rozsahu</span>' : '<span class="tag-bad">✗ mimo rozsahu ' + t.min + ' – ' + t.max + '</span>'}</div>`).join('')}
        ${crit.map((c, i) => `<div class="btn-row" style="margin-top:.4rem"><span style="flex:1">${c}</span>${[0, 1, 2, 3, 4].map(v => `<label><input type="radio" name="c${i}" value="${v}" ${v === 2 ? 'checked' : ''}> ${v}</label>`).join(' ')}</div>`).join('')}
        <div class="btn-row" style="margin-top:.6rem"><button class="btn gold" id="selfOk">Uložiť hodnotenie</button></div></div>
        ${chosen.map(w => w.e.model ? `<details class="wtask"><summary><b>Vzor:</b> ${w.e.task}</summary><div class="model">${w.e.model}</div></details>` : '').join('')}`);
      $('#exSubmit').classList.add('hidden');
      $('#selfOk').onclick = () => { const s = crit.reduce((a, _, i) => a + +$(`input[name=c${i}]:checked`).value, 0); $('#exSubmit').classList.remove('hidden'); $('#selfOk').disabled = true; afterSubmit(s, crit.length * 4); };
    };
  },
  oral() {
    const topics = Object.values(L).filter(o => trk(o.id) === 'topic' && (o.speaking || []).length), lits = Object.values(L).filter(o => trk(o.id) === 'lit');
    const tp = rnd(topics), lt = rnd(lits), tq = pick(tp.speaking, 3);
    const rec = () => `<div class="rec"><button class="btn small" data-rec>🎙️ Nahrávať</button><span class="rtime muted"></span></div>`;
    frame('oral', `<div class="oral-card"><div class="k">Karta 1 · Konverzačná téma</div><div class="qq">${emo(tp.id)} ${esc(ttl(tp.id))}</div></div>
      ${tq.map((q, i) => `<div class="wtask"><b>${i + 1}. ${esc(stripTags(q[0]))}</b>${rec()}<details><summary>💡 Vzorová odpoveď</summary><div class="model">${q[1]}</div></details></div>`).join('')}
      <div class="oral-card" style="margin-top:1.5rem"><div class="k">Karta 2 · Literatúra</div><div class="qq">${emo(lt.id)} ${esc(ttl(lt.id))}</div><p style="color:#e8eefb;margin-top:.5rem">${esc(lt.thesis || '')}</p></div>
      <div class="wtask"><b>Kontrolný zoznam – čo musí odpoveď obsahovať</b>${(lt.goals || []).map((g, i) => `<label class="phrase" style="cursor:pointer"><input type="checkbox" class="chk"> <span>${esc(g)}</span></label>`).join('')}
      ${rec()}${(lt.speaking || []).map(q => `<details><summary>💡 ${esc(stripTags(q[0]))}</summary><div class="model">${q[1]}</div></details>`).join('')}
      <p class="muted"><a href="lesson.html?id=${lt.id}">→ Otvoriť lekciu ${esc(ttl(lt.id))}</a></p></div>
      <div class="btn-row"><button class="btn" id="reDraw">🎲 Losovať znova</button></div>`, 'Vyhodnotiť (kontrolný zoznam)');
    $('#reDraw').onclick = () => { state.left = PARTS.oral.min * 60; BUILD.oral(); };
    $('#exSubmit').onclick = () => { const c = $$('.chk'); afterSubmit(c.filter(x => x.checked).length, c.length || 1); };
  }
};

/* ---------- simple recorder ---------- */
const Rec = {
  cur: null,
  async toggle(btn) {
    if (this.cur) { const c = this.cur; this.cur = null; c.mr.stop(); if (c.btn === btn) return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), mr = new MediaRecorder(stream), chunks = [], box = btn.closest('.rec'), t0 = Date.now();
      mr.ondataavailable = e => chunks.push(e.data);
      const iv = setInterval(() => { $('.rtime', box).textContent = fmt(Math.floor((Date.now() - t0) / 1000)); }, 500);
      mr.onstop = () => { clearInterval(iv); stream.getTracks().forEach(t => t.stop()); btn.textContent = '🎙️ Nahrať znova'; $$('audio', box).forEach(a => a.remove()); const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(new Blob(chunks)); box.appendChild(a); };
      mr.start(); btn.textContent = '■ Zastaviť'; this.cur = { mr, btn };
    } catch (e) { toast('Mikrofón nie je dostupný (povoľ prístup v prehliadači).'); }
  }
};

document.addEventListener('click', e => { const b = e.target.closest('[data-rec]'); if (b) Rec.toggle(b); });

/* ---------- summary ---------- */
function summary() {
  clearInterval(timerIv);
  const r = state.results, ok = r.reduce((a, x) => a + x.ok / x.n, 0) / (r.length || 1);
  $('#main').innerHTML = `<div class="section"><div class="section-head"><span class="ico">🏁</span><h2>Výsledok</h2></div><div class="section-body">
    <div class="center"><div class="score big">${Math.round(ok * 100)} %</div><p>Celková známka: <b>${gradeOf(ok)}</b> (priemer súčastí)</p></div>
    <div class="tbl-wrap"><table class="tbl"><tr><th>Súčasť</th><th>Body</th><th>%</th><th>Známka</th></tr>${r.map(x => `<tr><td>${PARTS[x.part].ico} ${PARTS[x.part].name}</td><td>${x.ok} / ${x.n}</td><td>${Math.round(x.ok / x.n * 100)} %</td><td><b>${gradeOf(x.ok / x.n)}</b></td></tr>`).join('')}</table></div>
    <div class="box tip"><b>Čo ďalej?</b>${r.filter(x => x.ok / x.n < .7).map(x => ({ listen: 'Počúvaj nahrávky v sekcii Počúvanie v témach T1 – T12 (najprv bez textu).', grammar: 'Zopakuj gramatické lekcie G1 – G10 a hraj Gramatickú doplňovačku a Nájdi chybu v Herni.', read: 'Čítaj texty v sekcii Čítanie v témach a všímaj si kľúčové slová v otázkach.', write: 'Píš eseje v lekcii P – Písomná komunikácia; dodržuj štruktúru úvod – jadro – záver a rozsah.', oral: 'Trénuj nahlas s nahrávaním a kontrolným zoznamom literárnych tém.' })[x.part]).map(t => `<div>• ${t}</div>`).join('') || 'Výborne! Udržuj formu Dennou výzvou v Herni.'}</div>
    <div class="btn-row"><button class="btn primary" id="again">↻ Nový pokus</button><button class="btn" id="oral">🗣️ Ústna časť</button><a class="btn" href="index.html">← Prehľad kurzu</a></div></div></div>`;
  $('#again').onclick = home; $('#oral').onclick = () => start('oral');
}

loadAllLessons().then(ls => { L = ls; home(); });
