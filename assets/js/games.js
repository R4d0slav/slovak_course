/* Herňa — cross-lesson games. Pools are built from every data/<id>.js file. */
$('#tb').outerHTML = topbar('🎮 Herňa', '<a class="tb-btn" href="exam.html">🎓 Test</a>');

const isHead = e => typeof e[0] === 'string' && e[0].startsWith('#');
const yearOf = s => { const m = String(s).match(/\d{3,4}/); return m ? +m[0] : null; };
const trackOf = id => (CATALOG.find(c => c.id === id) || {}).track;
const titleOf = id => (CATALOG.find(c => c.id === id) || {}).title || id;
const emojiOf = id => (CATALOG.find(c => c.id === id) || {}).emoji || '';

/* ---------- pools ---------- */
const P = {};
function buildPools() {
  const L = COURSE.lessons, src = $('#src').value;
  const ids = CATALOG.map(c => c.id).filter(id => L[id]);
  const inSrc = id => src === 'all' || trackOf(id) === src;
  const fromAll = (key, filt = () => true) => ids.filter(filt).flatMap(id => (L[id][key] || []).filter(e => !isHead(e)).map(e => ({ e, id })));
  P.vocab = fromAll('vocab', inSrc).filter(x => x.e[0].length < 34 && x.e[1] && x.e[1].length < 44).map(x => [x.e[0], x.e[1], x.id]);
  P.words = P.vocab.filter(v => /^[\p{L}]{5,12}$/u.test(v[0]));
  P.idioms = (L.g09 ? L.g09.vocab : []).filter(v => !isHead(v));
  P.proverbs = (L.g09 ? L.g09.phrases || [] : []).filter(v => !isHead(v) && v[0].split(' ').length >= 4);
  P.fill = fromAll('fill', id => trackOf(id) === 'grammar').filter(x => x.e[0].split('___').length === 2);
  P.errors = fromAll('errors');
  P.quizLit = fromAll('quiz', id => trackOf(id) === 'lit');
  P.quizAll = fromAll('quiz');
  const seen = new Map();
  ids.filter(id => trackOf(id) === 'lit').forEach(id => (L[id].works || []).forEach(w => {
    const k = w[0] + '|' + w[1];
    if (!seen.has(k)) seen.set(k, { w, ids: new Set([id]) }); else seen.get(k).ids.add(id);
  }));
  P.works = [...seen.values()];
  P.timeline = ids.flatMap(id => (L[id].timeline || []).filter(t => /\d{3,4}/.test(t[0])).map(t => ({ t, id })));
  $('#poolInfo').textContent = `${P.vocab.length} slov · ${P.works.length} diel · ${P.fill.length + P.errors.length} gramatických úloh · ${P.quizAll.length} kvízových otázok`;
}

/* ---------- built-in data: i/y and commas ---------- */
const IY = [
  ['b_strý', 'y', 'vybrané slovo po b'], ['ob_čaj', 'y', 'vybrané slovo po b'], ['b_dlisko', 'y', 'vybrané slovo po b (bývať)'], ['b_k', 'ý', 'vybrané slovo po b'],
  ['kob_la', 'y', 'vybrané slovo po b'], ['b_linka', 'y', 'vybrané slovo po b'], ['b_cykel', 'i', 'bicykel – nie je vybrané slovo'],
  ['m_dlo', 'y', 'vybrané slovo po m'], ['m_š', 'y', 'vybrané slovo po m'], ['hm_z', 'y', 'vybrané slovo po m'], ['m_to', 'ý', 'vybrané slovo po m (poplatok)'],
  ['m_liť sa', 'ý', 'vybrané slovo po m'], ['m_nca', 'i', 'minca – nie je vybrané slovo'], ['m_lý', 'i', 'milý – nie je vybrané slovo'],
  ['p_tať sa', 'ý', 'vybrané slovo po p'], ['p_cha', 'ý', 'vybrané slovo po p'], ['p_sk', 'y', 'vybrané slovo po p'], ['kop_to', 'y', 'vybrané slovo po p'],
  ['p_sať', 'í', 'písať – nie je vybrané slovo'], ['p_vo', 'i', 'pivo – nie je vybrané slovo'],
  ['r_ba', 'y', 'vybrané slovo po r'], ['r_chlo', 'ý', 'vybrané slovo po r'], ['r_tier', 'y', 'vybrané slovo po r'], ['r_ža', 'y', 'vybrané slovo po r'],
  ['r_movať', 'ý', 'vybrané slovo po r'], ['r_dzi', 'ý', 'vybrané slovo po r'], ['r_ziko', 'i', 'riziko – nie je vybrané slovo'],
  ['s_n', 'y', 'vybrané slovo po s'], ['s_r', 'y', 'vybrané slovo po s'], ['s_tý', 'ý', 'vybrané slovo po s'], ['s_pať', 'y', 'vybrané slovo po s'],
  ['s_la', 'i', 'sila – nie je vybrané slovo'], ['s_rota', 'i', 'sirota – nie je vybrané slovo'],
  ['v_soký', 'y', 'vybrané slovo po v'], ['v_dra', 'y', 'vybrané slovo po v'], ['v_skať', 'ý', 'vybrané slovo po v'], ['v_dieť', 'i', 'vidieť – nie je vybrané slovo'], ['v_no', 'í', 'víno – nie je vybrané slovo'],
  ['jaz_k', 'y', 'vybrané slovo po z'], ['naz_vať', 'ý', 'vybrané slovo po z'], ['z_ma', 'i', 'zima – nie je vybrané slovo'],
  ['l_žica', 'y', 'vybrané slovo po l'], ['l_tko', 'ý', 'vybrané slovo po l'], ['pl_n', 'y', 'vybrané slovo po l'], ['ml_n', 'y', 'vybrané slovo po l'],
  ['sl_šať', 'y', 'vybrané slovo po l'], ['bl_skať sa', 'y', 'vybrané slovo po l'], ['sl_mák', 'i', 'slimák – nie je vybrané slovo'], ['l_pa', 'i', 'lipa – nie je vybrané slovo'],
  ['č_tať', 'í', 'po mäkkej spoluhláske č píšeme i/í'], ['ž_vot', 'i', 'po mäkkej spoluhláske ž píšeme i'], ['š_roký', 'i', 'po mäkkej spoluhláske š píšeme i'], ['c_trón', 'i', 'po mäkkej spoluhláske c píšeme i'],
  ['ch_ba', 'y', 'po tvrdej spoluhláske ch píšeme y'], ['ch_tiť', 'y', 'po tvrdej spoluhláske ch píšeme y'], ['k_tica', 'y', 'po tvrdej spoluhláske k píšeme y'], ['h_bať', 'ý', 'po tvrdej spoluhláske h píšeme y/ý'],
  ['g_mnázium', 'y', 'po tvrdej g píšeme y'], ['t_č', 'y', 'tvrdé t → y'], ['d_ňa', 'y', 'tvrdé d → y'], ['n_č', 'i', 'mäkké n → i'], ['d_vadlo', 'i', 'mäkké d → i'],
  ['chlapc_ prišli', 'i', 'N pl. vzor chlap: -i'], ['pekn_ ľudia', 'í', 'N pl. mužských osôb (vzor pekný): -í'], ['pekn_ dom', 'ý', 'vzor pekný: N sg. -ý'],
  ['Hrad_ sú staré.', 'y', 'N pl. vzor dub: -y'], ['Ženy čakal_.', 'i', 'minulý čas má v pl. vždy -li (nie ako v češtine -ly)'], ['Stromy rástl_.', 'i', 'minulý čas má v pl. vždy -li'],
  ['Chlapci boli unaven_.', 'í', 'zhoda s mužskými osobami: -í']
];
const COMMAS = [
  'Viem, že prídeš neskoro.', 'Keď skončíme, pôjdeme na kávu.', 'Kniha, ktorú si mi požičal, je výborná.', 'Prišiel domov a hneď si ľahol.',
  'Bol unavený, ale prácu dokončil.', 'Nielen študuje, ale aj pracuje.', 'Pavol, poď sem!', 'Bratislava, hlavné mesto Slovenska, leží na Dunaji.',
  'Rád by som vedel, prečo mlčíš.', 'Kúpili sme chlieb, maslo, syr a mlieko.', 'Buď pôjdeš so mnou, alebo zostaneš doma.', 'Ako som už povedal, stretnutie sa ruší.',
  'Napriek tomu, že pršalo, išli sme von.', 'Myslím si, že máš pravdu.', 'Čím viac sa učíš, tým viac vieš.', 'Chcel som prísť, no nestihol som to.',
  'Áno, súhlasím s vami.', 'Študenti, ktorí prídu neskoro, nebudú môcť písať test.', 'Mám rád jablká aj hrušky.', 'Ak budeš mať čas, zavolaj mi.',
  'Sedel pri okne a čítal knihu, ktorú dostal na Vianoce.', 'Vonku bola zima, preto sme zostali doma.', 'Odišiel bez toho, aby sa rozlúčil.', 'Učiteľ povedal, aby sme boli ticho.',
  'Prídem zajtra alebo v piatok.', 'Ján Kollár, autor Slávy dcery, pôsobil v Pešti.', 'Ďakujem, pani profesorka.', 'Hoci bol chorý, prišiel do práce.'
];

/* ---------- helpers ---------- */
function saveBest(id, score) {
  let rec = false;
  Store.gpatch(g => { g.best = g.best || {}; if (score > (g.best[id] || 0)) { g.best[id] = score; rec = true; } });
  return rec;
}
const best = id => ((Store.global().best || {})[id]) || 0;
function finish(area, id, ok, n) {
  const rec = saveBest(id, ok), r = ok / n;
  area.innerHTML = `<div class="center"><div class="score big">${ok} / ${n}</div>
    <p>${r >= .9 ? '🏆 Výborne!' : r >= .7 ? '👏 Veľmi dobre!' : r >= .5 ? '🙂 Dobre, ide to.' : '📚 Ešte si zopakuj lekcie.'}${rec ? ' <b>Nový rekord!</b>' : ''}</p>
    <div class="btn-row" style="justify-content:center"><button class="btn primary" id="again">↻ Znova</button><button class="btn" id="back">← Menu hier</button></div></div>`;
  $('#again').onclick = () => openGame(id); $('#back').onclick = closeGame;
  $('#gBest').textContent = 'rekord: ' + best(id);
}
function mcq(area, id, makeQ, n = 10) {
  let i = 0, ok = 0, cur;
  const next = () => {
    if (i >= n) return finish(area, id, ok, n);
    cur = makeQ(i);
    if (!cur) return finish(area, id, ok, i || 1);
    area.innerHTML = `<div class="btn-row" style="justify-content:space-between"><span class="muted">Otázka ${i + 1} / ${n}</span><span class="score">✓ ${ok}</span></div>
      <div class="bar"><div style="width:${i / n * 100}%"></div></div>${cur.pre || ''}<div class="big-q">${cur.q}</div>
      <div class="opts" ${cur.row ? 'style="grid-template-columns:repeat(auto-fit,minmax(80px,1fr))"' : ''}>${cur.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${k + 1}</span><span>${o}</span></button>`).join('')}</div><div id="mFb" style="margin-top:.7rem"></div>`;
  };
  const answer = k => {
    const bs = $$('.opt', area); if (!bs.length || bs[0].disabled) return;
    bs.forEach((x, j) => { x.disabled = true; if (j === cur.a) x.classList.add('right'); });
    if (k === cur.a) { ok++; Store.addXP(1); } else bs[k].classList.add('wrong');
    i++;
    $('#mFb').innerHTML = `${cur.expl ? `<div class="box key">${cur.expl}</div>` : ''}<button class="btn primary" id="mNext">${i >= n ? 'Výsledok' : 'Ďalej →'}</button>`;
    $('#mNext').onclick = next;
    if (cur.say) Speech.play(cur.say);
  };
  area.onclick = e => { const b = e.target.closest('.opt'); if (b) answer(+b.dataset.k); };
  area.onkey = e => {
    if (/^[1-6]$/.test(e.key)) { const k = +e.key - 1; if ($$('.opt', area)[k]) answer(k); }
    else if (e.key === 'Enter' && $('#mNext')) $('#mNext').click();
  };
  next();
}
const opts4 = (right, pool) => { const o = shuffle([right, ...pick([...new Set(pool.filter(x => x !== right))], 3)]); return { opts: o.map(esc), a: o.indexOf(right) }; };

/* ---------- games ---------- */
const G = {
  pexeso: { ico: '🧠', t: 'Pexeso', d: 'Nájdi dvojice slovo ↔ preklad.', need: () => P.vocab.length >= 8, run(area) {
    const pairs = pick(P.vocab, 8), cards = shuffle(pairs.flatMap((p, i) => [{ t: p[0], k: i }, { t: p[1], k: i }]));
    let open = [], got = 0, moves = 0;
    area.innerHTML = `<p class="muted">Ťahy: <b id="mm">0</b></p><div class="game-grid">${cards.map((c, i) => `<div class="mem" data-i="${i}">${esc(c.t)}</div>`).join('')}</div>`;
    area.onclick = e => {
      const el = e.target.closest('.mem'); if (!el || el.classList.contains('open') || el.classList.contains('got') || open.length === 2) return;
      el.classList.add('open'); open.push(el);
      if (open.length < 2) return;
      moves++; $('#mm').textContent = moves;
      const [a, b] = open.map(x => cards[+x.dataset.i]);
      if (a.k === b.k) { open.forEach(x => x.classList.add('got')); open = []; got++; Store.addXP(1); Speech.play(pairs[a.k][0]); if (got === 8) setTimeout(() => finish(area, 'pexeso', Math.max(1, 40 - moves), 32), 900); }
      else setTimeout(() => { open.forEach(x => { x.classList.remove('open'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 400); }); open = []; }, 900);
    };
  } },
  match: { ico: '🔗', t: 'Spoj dvojice', d: '8 výrazov a ich prekladov.', need: () => P.vocab.length >= 8, run(area) {
    const pairs = pick(P.vocab, 8), left = shuffle(pairs.map((p, i) => ({ t: p[0], i }))), right = shuffle(pairs.map((p, i) => ({ t: p[1], i })));
    let sel = null, got = 0, miss = 0;
    area.innerHTML = `<p class="muted">Klikni na výraz vľavo a jeho pár vpravo. Chyby: <b id="mx">0</b></p><div class="match-cols"><div class="col">${left.map(x => `<button class="mt" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="col">${right.map(x => `<button class="mt" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`;
    area.onclick = e => {
      const b = e.target.closest('.mt'); if (!b || b.classList.contains('got')) return;
      if (!sel || sel.dataset.s === b.dataset.s) { $$('.mt.sel', area).forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.i === b.dataset.i) { sel.classList.remove('sel'); sel.classList.add('got'); b.classList.add('got'); got++; Store.addXP(1); Speech.play(pairs[+b.dataset.i][0]); if (got === 8) setTimeout(() => finish(area, 'match', Math.max(0, 8 - miss), 8), 700); }
      else { miss++; $('#mx').textContent = miss; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); sel.classList.remove('sel'); }
      sel = null;
    };
  } },
  speed: { ico: '⚡', t: 'Bleskový kvíz', d: '60 sekúnd – čo najviac prekladov. Chyba = −3 s.', need: () => P.vocab.length >= 8, run(area) {
    let score = 0, left = 60, cur;
    area.innerHTML = `<div class="btn-row" style="justify-content:space-between"><span class="timer" id="spT">60</span><span class="score">Skóre: <b id="spS">0</b></span></div><div class="bar"><div id="spB" style="width:100%"></div></div><div id="spQ"></div>`;
    const q = () => { cur = rnd(P.vocab); const o = opts4(cur[1], P.vocab.map(v => v[1])); cur.o = o; $('#spQ').innerHTML = `<div class="big-q">${esc(cur[0])}</div><div class="opts">${o.opts.map((x, k) => `<button class="opt" data-k="${k}"><span class="l">${k + 1}</span><span>${x}</span></button>`).join('')}</div>`; };
    const answer = k => { if (left <= 0) return; if (k === cur.o.a) { score++; Store.addXP(1); $('#spS').textContent = score; q(); } else { const b = $$('#spQ .opt')[k]; if (b) b.classList.add('wrong'); left = Math.max(0, left - 3); } };
    area.onclick = e => { const b = e.target.closest('.opt'); if (b) answer(+b.dataset.k); };
    area.onkey = e => { if (/^[1-4]$/.test(e.key)) answer(+e.key - 1); };
    clearInterval(G._iv);
    G._iv = setInterval(() => { left--; const t = $('#spT'); if (!t) return clearInterval(G._iv); t.textContent = left; $('#spB').style.width = (left / 60 * 100) + '%'; if (left <= 0) { clearInterval(G._iv); finish(area, 'speed', score, Math.max(score, best('speed'), 1)); } }, 1000);
    q();
  } },
  hangman: { ico: '🪢', t: 'Obesenec', d: 'Uhádni slovo po písmenách (pozor na diakritiku!).', need: () => P.words.length >= 5, run(area) {
    const ABC = 'aáäbcčdďeéfghiíjklĺľmnňoóôpqrŕsštťuúvwxyýzž'.split('');
    const w = rnd(P.words), word = w[0].toLowerCase(); let used = new Set(), lives = 7;
    const draw = () => {
      const shown = [...word].map(c => used.has(c) ? c : '_').join(' ');
      const won = [...word].every(c => used.has(c)), lost = lives <= 0;
      area.innerHTML = `<p class="muted">Nápoveda: <b>${esc(w[1])}</b> · ${emojiOf(w[2])} ${esc(titleOf(w[2]))}</p><div class="center" style="font-size:1.4rem">${'❤️'.repeat(Math.max(lives, 0))}${'🖤'.repeat(7 - Math.max(lives, 0))}</div>
        <div class="scr-word">${esc(lost ? word : shown).toUpperCase()}</div>
        ${won || lost ? `<div class="center"><p class="${won ? 'tag-ok' : 'tag-bad'}">${won ? '✓ Uhádnuté!' : '✗ Koniec hry.'}</p><button class="btn primary" id="hgN">Ďalšie slovo</button></div>`
        : `<div class="letters">${ABC.map(c => `<button data-c="${c}" ${used.has(c) ? 'disabled' : ''}>${c}</button>`).join('')}</div>`}`;
      if (won || lost) { if (won) { Store.addXP(2); saveBest('hangman', lives); } Speech.play(w[0]); $('#hgN').onclick = () => G.hangman.run(area); }
    };
    const guess = c => { if (used.has(c) || lives <= 0) return; used.add(c); if (!word.includes(c)) lives--; draw(); };
    area.onclick = e => { const b = e.target.closest('[data-c]'); if (b) guess(b.dataset.c); };
    area.onkey = e => { if (e.key.length === 1 && ABC.includes(e.key.toLowerCase())) guess(e.key.toLowerCase()); };
    used.add(' '); used.add('-'); draw();
  } },
  scramble: { ico: '🔤', t: 'Presmyčky', d: 'Poskladaj zamiešané slovo.', need: () => P.words.length >= 5, run(area) {
    const words = pick(P.words, 10); let i = 0, ok = 0;
    const next = () => {
      if (i >= words.length) return finish(area, 'scramble', ok, words.length);
      const w = words[i][0]; let s = shuffle([...w]).join(''); if (s === w) s = [...w].reverse().join('');
      area.innerHTML = `<p class="muted">${i + 1} / ${words.length} · nápoveda: <b>${esc(words[i][1])}</b> · skóre ${ok}</p><div class="scr-word">${esc(s.toUpperCase())}</div>
        <div class="btn-row" style="justify-content:center;margin-top:.7rem"><input type="text" id="scrIn" autocomplete="off" placeholder="slovo…"><button class="btn primary" id="scrOk">OK</button><button class="btn" id="scrSkip">Vzdať</button></div><p class="center" id="scrFb"></p>`;
      $('#scrIn').focus();
      const check = () => { if (fold($('#scrIn').value.trim()) === fold(w)) { ok++; Store.addXP(1); $('#scrFb').innerHTML = `<span class="tag-ok">✓ ${esc(w)}</span>`; Speech.play(w); i++; setTimeout(next, 900); } else $('#scrFb').innerHTML = '<span class="tag-bad">✗ Skús ešte</span>'; };
      $('#scrOk').onclick = check; $('#scrIn').onkeydown = e => { if (e.key === 'Enter') check(); };
      $('#scrSkip').onclick = () => { $('#scrFb').innerHTML = `<b>${esc(w)}</b>`; i++; setTimeout(next, 1300); };
    };
    next();
  } },
  iy: { ico: '🖋️', t: 'i / í / y / ý', d: 'Vybrané slová, mäkké a tvrdé spoluhlásky, koncovky.', need: () => true, run(area) {
    const items = pick(IY, 15), L4 = ['i', 'í', 'y', 'ý'];
    mcq(area, 'iy', i => { const it = items[i]; return { q: esc(it[0]).replace('_', '<span style="color:var(--red)">_</span>'), opts: L4, a: L4.indexOf(it[1]), row: true, expl: `<b>${esc(it[0].replace('_', it[1]))}</b> – ${esc(it[2])}`, say: it[0].replace('_', it[1]) }; }, items.length);
  } },
  commas: { ico: '✒️', t: 'Čiarky', d: 'Klikni medzi slová, kam patrí čiarka.', need: () => true, run(area) {
    const sents = pick(COMMAS, 8); let i = 0, ok = 0;
    const next = () => {
      if (i >= sents.length) return finish(area, 'commas', ok, sents.length);
      const toks = sents[i].split(' '), need = new Set(toks.map((t, k) => t.endsWith(',') ? k : -1).filter(k => k >= 0));
      area.innerHTML = `<div class="btn-row" style="justify-content:space-between"><span class="muted">Veta ${i + 1} / ${sents.length} · niekedy čiarka netreba vôbec!</span><span class="score">✓ ${ok}</span></div>
        <div class="cm-sent">${toks.map((t, k) => esc(t.replace(/,$/, '')) + (k < toks.length - 1 ? `<button class="cm-gap" data-g="${k}" aria-label="čiarka"></button> ` : '')).join('')}</div>
        <div class="btn-row" style="justify-content:center"><button class="btn primary" id="cmOk">Skontrolovať</button></div><div id="cmFb" class="center"></div>`;
      area.onclick = e => {
        const g = e.target.closest('.cm-gap'); if (g && !g.disabled) g.classList.toggle('on');
        if (e.target.id === 'cmOk') {
          let good = true;
          $$('.cm-gap', area).forEach(b => { const k = +b.dataset.g, on = b.classList.contains('on'); b.disabled = true; if (need.has(k) && on) b.classList.add('ok'); else if (need.has(k)) { b.classList.add('miss'); good = false; } else if (on) { b.classList.add('extra'); good = false; } });
          if (good) { ok++; Store.addXP(1); } i++;
          $('#cmFb').innerHTML = `<p class="${good ? 'tag-ok' : 'tag-bad'}">${good ? '✓ Správne' : '✗ Správne znie:'}</p>${good ? '' : `<p><b>${esc(sents[i - 1])}</b></p>`}<button class="btn primary" id="cmN">${i >= sents.length ? 'Výsledok' : 'Ďalej →'}</button>`;
          $('#cmN').onclick = next;
        }
      };
    };
    next();
  } },
  idioms: { ico: '🎯', t: 'Frazémy', d: 'Čo znamená frazém? (G9)', need: () => P.idioms.length >= 4, run(area) {
    const items = pick(P.idioms, 10);
    mcq(area, 'idioms', i => { const it = items[i], dir = Math.random() < .5; const o = dir ? opts4(it[1], P.idioms.map(x => x[1])) : opts4(it[0], P.idioms.map(x => x[0]));
      return { q: dir ? `<i>${esc(it[0])}</i>` : esc(it[1]), ...o, expl: `<b>${esc(it[0])}</b> = ${esc(it[1])}${it[2] ? ' · ' + esc(it[2]) : ''}`, say: it[0] }; });
  } },
  proverbs: { ico: '📜', t: 'Príslovia', d: 'Dokonči príslovie alebo porekadlo.', need: () => P.proverbs.length >= 4, run(area) {
    const split = s => { const c = s.indexOf(','); if (c > 3 && c < s.length - 4) return [s.slice(0, c + 1), s.slice(c + 1).trim()]; const w = s.split(' '), m = Math.ceil(w.length / 2); return [w.slice(0, m).join(' '), w.slice(m).join(' ')]; };
    const items = pick(P.proverbs, 10), ends = P.proverbs.map(p => split(p[0])[1]);
    mcq(area, 'proverbs', i => { const [a, b] = split(items[i][0]); return { q: esc(a) + ' …', ...opts4(b, ends), expl: `<b>${esc(items[i][0])}</b> – ${esc(items[i][1])}`, say: items[i][0] }; });
  } },
  errors: { ico: '🔍', t: 'Nájdi chybu', d: 'Je veta správna? Chyby z celého kurzu.', need: () => P.errors.length >= 5, run(area) {
    const items = pick(P.errors, 12).map(x => { const [w, r, ex] = x.e, same = stripTags(w) === stripTags(r), showRight = !same && Math.random() < .35; return { s: showRight ? r : w, good: same || showRight, r, ex, id: x.id }; });
    mcq(area, 'errors', i => { const it = items[i]; return { pre: `<p class="muted">${emojiOf(it.id)} ${esc(titleOf(it.id))}</p>`, q: esc(stripTags(it.s)), opts: ['✓ správne', '✗ nesprávne'], a: it.good ? 0 : 1, row: true, expl: `${it.good ? '' : `Správne: <b>${esc(stripTags(it.r))}</b><br>`}${esc(stripTags(it.ex || ''))}` }; }, items.length);
  } },
  fill: { ico: '✏️', t: 'Gramatická doplňovačka', d: 'Napíš správny tvar (G1–G10).', need: () => P.fill.length >= 5, run(area) {
    const items = pick(P.fill, 10); let i = 0, ok = 0;
    const next = () => {
      if (i >= items.length) return finish(area, 'fill', ok, items.length);
      const f = items[i].e, [a, b] = f[0].split('___'), alts = String(f[1]).split('|');
      area.innerHTML = `<div class="btn-row" style="justify-content:space-between"><span class="muted">${i + 1} / ${items.length} · ${emojiOf(items[i].id)} ${esc(titleOf(items[i].id))}</span><span class="score">✓ ${ok}</span></div>
        <div class="fill"><div class="s" style="font-size:1.15rem">${esc(a)}<input type="text" id="fIn" autocomplete="off" spellcheck="false">${esc(b)}</div>${f[2] ? `<div class="h">💡 ${esc(f[2])}</div>` : ''}</div>
        <div class="btn-row" style="margin-top:.6rem"><button class="btn primary" id="fOk">OK</button></div><div id="fFb"></div>`;
      $('#fIn').focus();
      const check = () => {
        if ($('#fOk').disabled) return; $('#fOk').disabled = true;
        const good = alts.some(x => normAns(x) === normAns($('#fIn').value)); if (good) { ok++; Store.addXP(1); } i++;
        $('#fFb').innerHTML = `<p class="${good ? 'tag-ok' : 'tag-bad'}">${good ? '✓ Správne' : '✗ Správne: ' + esc(alts.join(' / '))}</p><button class="btn primary" id="fN">${i >= items.length ? 'Výsledok' : 'Ďalej →'}</button>`;
        $('#fN').onclick = next; $('#fN').focus();
      };
      $('#fOk').onclick = check; $('#fIn').onkeydown = e => { if (e.key === 'Enter') check(); };
    };
    next();
  } },
  who: { ico: '✍️', t: 'Kto napísal?', d: 'Priraď dielo k autorovi (L1–L12).', need: () => P.works.length >= 8, run(area) {
    const items = pick(P.works, 10), authors = P.works.map(x => x.w[0]);
    mcq(area, 'who', i => { const w = items[i].w; return { q: `Kto napísal <i>${esc(w[1])}</i>?`, ...opts4(w[0], authors), expl: `<b>${esc(w[0])}</b> – <i>${esc(w[1])}</i> (${esc(w[2])}) · ${esc(stripTags(w[3] || ''))}` }; });
  } },
  year: { ico: '📅', t: 'Kedy to vyšlo?', d: 'Uhádni rok vydania diela.', need: () => P.works.length >= 8, run(area) {
    const items = pick(P.works.filter(x => yearOf(x.w[2])), 10);
    mcq(area, 'year', i => {
      const w = items[i].w, y = yearOf(w[2]), d = new Set([y]);
      while (d.size < 4) { const c = y + (Math.random() < .5 ? -1 : 1) * (5 + Math.floor(Math.random() * 45)); if (c < 2030) d.add(c); }
      const o = shuffle([...d]);
      return { q: `${esc(w[0])}: <i>${esc(w[1])}</i>`, opts: o.map(String), a: o.indexOf(y), row: true, expl: `${esc(w[2])} · ${esc(stripTags(w[3] || ''))}` };
    }, items.length);
  } },
  period: { ico: '🏛️', t: 'Do ktorého obdobia?', d: 'Priraď dielo k literárnemu obdobiu.', need: () => P.works.length >= 8, run(area) {
    const lits = CATALOG.filter(c => c.track === 'lit' && COURSE.lessons[c.id]).map(c => c.id), items = pick(P.works, 10);
    mcq(area, 'period', i => {
      const it = items[i], right = [...it.ids][0], o = shuffle([right, ...pick(lits.filter(l => !it.ids.has(l)), 3)]);
      return { q: `${esc(it.w[0])}: <i>${esc(it.w[1])}</i> (${esc(it.w[2])})`, opts: o.map(l => `${emojiOf(l)} ${esc(titleOf(l))}`), a: o.indexOf(right), expl: `→ <a href="lesson.html?id=${right}">${esc(titleOf(right))}</a>` };
    });
  } },
  timeline: { ico: '🕰️', t: 'Časová os', d: 'Zoraď 5 udalostí chronologicky.', need: () => P.timeline.length >= 5, run(area) {
    let round = 0, ok = 0;
    const play = () => {
      if (round >= 5) return finish(area, 'timeline', ok, 5);
      const byYear = new Map(); shuffle(P.timeline).forEach(x => { const y = yearOf(x.t[0]); if (!byYear.has(y)) byYear.set(y, x); });
      const items = [...byYear.values()].slice(0, 5), sorted = [...items].sort((a, b) => yearOf(a.t[0]) - yearOf(b.t[0]));
      let cur = shuffle(items);
      const draw = () => { area.innerHTML = `<p class="muted">Kolo ${round + 1} / 5 · od najstaršej po najnovšiu (↑↓)</p>${cur.map((x, i) => `<div class="phrase"><span>${i + 1}.</span><span style="flex:1">${emojiOf(x.id)} ${esc(stripTags(x.t[1]))}</span><button class="btn small" data-up="${i}">↑</button><button class="btn small" data-dn="${i}">↓</button></div>`).join('')}<div class="btn-row" style="margin-top:.6rem"><button class="btn primary" id="tlOk">Skontrolovať</button></div><div id="tlFb"></div>`; };
      draw();
      area.onclick = e => {
        const u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]');
        if (u && +u.dataset.up > 0) { const i = +u.dataset.up; [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]]; draw(); }
        if (d && +d.dataset.dn < cur.length - 1) { const i = +d.dataset.dn; [cur[i + 1], cur[i]] = [cur[i], cur[i + 1]]; draw(); }
        if (e.target.id === 'tlOk') {
          const good = cur.every((x, i) => x === sorted[i]); if (good) { ok++; Store.addXP(3); } round++;
          $$('[data-up],[data-dn],#tlOk', area).forEach(b => b.disabled = true);
          $('#tlFb').innerHTML = `<p class="${good ? 'tag-ok' : 'tag-bad'}">${good ? '✓ Perfektne!' : '✗ Správne poradie:'}</p>${sorted.map(x => `<div><span class="tl-y">${esc(x.t[0])}</span> ${esc(stripTags(x.t[1]))}</div>`).join('')}<button class="btn primary" id="tlN" style="margin-top:.5rem">${round >= 5 ? 'Výsledok' : 'Ďalšie kolo →'}</button>`;
          $('#tlN').onclick = play;
        }
      };
    };
    play();
  } },
  litquiz: { ico: '📚', t: 'Literárny kvíz', d: '10 otázok zo všetkých literárnych období.', need: () => P.quizLit.length >= 10, run(area) {
    const items = pick(P.quizLit, 10);
    mcq(area, 'litquiz', i => { const x = items[i], q = x.e, o = shuffle(q[1].map((t, k) => ({ t, k }))); return { pre: `<p class="muted">${emojiOf(x.id)} ${esc(titleOf(x.id))}</p>`, q: q[0], opts: o.map(y => y.t), a: o.findIndex(y => y.k === q[2]), expl: q[3] || '' }; });
  } },
  daily: { ico: '🔥', t: 'Denná výzva', d: '15 otázok z celého kurzu – každý deň iné.', need: () => P.quizAll.length >= 15, run(area) {
    const day = new Date().toISOString().slice(0, 10); let s = cyrb53(day);
    const rand = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    const pool = [...P.quizAll]; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const items = pool.slice(0, 15);
    mcq(area, 'daily', i => { const x = items[i], q = x.e, o = q[1].map((t, k) => ({ t, k, r: rand() })).sort((m, n) => m.r - n.r); return { pre: `<p class="muted">📆 ${day} · ${emojiOf(x.id)} ${esc(titleOf(x.id))}</p>`, q: q[0], opts: o.map(y => y.t), a: o.findIndex(y => y.k === q[2]), expl: q[3] || '' }; }, 15);
  } }
};

/* ---------- menu / stage ---------- */
function menu() {
  $('#menu').innerHTML = Object.entries(G).map(([id, g]) => `<a class="tool" href="#${id}" data-g="${id}" ${g.need() ? '' : 'style="opacity:.45;pointer-events:none"'}><div class="ti">${g.ico}</div><b>${g.t}</b><span>${g.d}</span>${best(id) ? `<span style="display:block;margin-top:.3rem">🏆 rekord: ${best(id)}</span>` : ''}</a>`).join('');
}
function openGame(id) {
  const g = G[id]; if (!g || !g.need()) return;
  clearInterval(G._iv);
  $('#stage').classList.remove('hidden'); $('#gIco').textContent = g.ico; $('#gTitle').textContent = g.t;
  $('#gBest').textContent = best(id) ? 'rekord: ' + best(id) : '';
  const area = $('#gameArea'); area.onclick = null; area.onkey = null;
  g.run(area);
  $('#stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeGame() { clearInterval(G._iv); Speech.stop(); $('#stage').classList.add('hidden'); history.replaceState(null, '', 'games.html'); menu(); }
$('#gClose').onclick = closeGame;
window.addEventListener('hashchange', () => openGame(location.hash.slice(1)));
document.addEventListener('keydown', e => { const a = $('#gameArea'); if (a && a.onkey && !$('#stage').classList.contains('hidden') && e.target.tagName !== 'INPUT') a.onkey(e); });
$('#src').onchange = () => { buildPools(); menu(); };

loadAllLessons().then(() => { buildPools(); menu(); if (location.hash) openGame(location.hash.slice(1)); });
