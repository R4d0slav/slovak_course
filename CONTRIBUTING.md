# Ako pridať alebo upraviť lekciu (data schema)

Každá lekcia je jeden súbor `data/<id>.js`, ktorý volá `COURSE.add({...})`.
Metadáta (názov, ikona, popis, poradie) sú v `data/catalog.js`.
Všetky polia sú nepovinné — sekcia sa zobrazí len vtedy, keď má obsah.

```js
COURSE.add({
  id: 't01',
  thesis: 'text zadania z téz',                 // žltý box v úvode
  pages: 'P1, s. 7–20',                          // odkaz na skriptá (literatúra)
  intro: '<p>HTML úvod</p>',
  goals: ['čo sa naučíš', ...],
  lecture: [{ h: 'Nadpis', html: '<p>…</p>' }],  // prednáška; boxy: <div class="box tip|warn|key|ok|cmp">
  works:    [['Autor', 'Dielo', 'rok', 'žáner / poznámka']],   // literatúra → hra „Kto napísal?“
  timeline: [['1843', 'udalosť']],                             // → hra „Zoraď chronologicky“
  vocab:    [['#Nadpis skupiny'], ['slovo', 'translation', 'príkladová veta?']],
  phrases:  [['#Skupina'], ['fráza', 'translation']],
  dialogues: [{ title: '…', people: { Jana: 'f', Marek: 'm' }, lines: [['Jana', 'text', 'translation']], task: '…' }],
  listening: [{ title: '…', voice: 'f'|'m', text: 'odseky oddelené \n', q: [[otázka, [možnosti], indexSprávnej, 'vysvetlenie?']] }],
  reading:   [{ title: '…', text: '<p>HTML</p>', q: [...] }],
  speaking:  [['ústna otázka', 'vzorová odpoveď (HTML)']],
  roleplay:  [{ title, a: 'rola A', b: 'rola B', tips: 'výrazy' }],
  writing:   [{ task: 'HTML', min: 230, max: 260, time: '35 min', tips: '…', model: 'vzorový text' }],
  errors:    [['chybná veta', 'správna veta', 'vysvetlenie']],
  translate: [['English', 'Slovensky']],
  fill:      [['Veta s ___ medzerou.', 'odpoveď|alternatíva', 'nápoveda', 'vysvetlenie?']],
  quiz:      [['otázka', ['A', 'B', 'C', 'D'], 1, 'vysvetlenie']],
  summary:   ['kľúčový bod', ...]
});
```

## Zvuk
`python3 tools/build_audio.py` vygeneruje mp3 (Microsoft Edge neural TTS: sk-SK-ViktoriaNeural / sk-SK-LukasNeural)
pre slovíčka, frázy, dialógy, počúvanie a vzorové preklady. Názov súboru = hash textu (rovnaká funkcia `cyrb53` v JS).
Chýbajúce nahrávky sa prehrajú cez hlas prehliadača (Web Speech API).
