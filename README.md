# 🇸🇰 Slovenčina C1 & slovenská literatúra — príprava na štátnu skúšku

Interaktívny kurz na štátnu skúšku zo slovenčiny ako jazyka A (stredoeurópske štúdiá, tézy 2025/2026).
Statická stránka bez servera: stačí GitHub Pages. Funguje offline a dá sa nainštalovať ako aplikácia (PWA).

## Obsah

| Časť | Lekcie | Čo obsahuje |
|---|---|---|
| 🎓 O skúške | `x00` | štruktúra písomnej a ústnej časti, časový plán, stratégie |
| 💬 Konverzačné témy | `t01`–`t12` | prednáška, slovná zásoba, frázy, dialógy s audiom, počúvanie, čítanie, ústne otázky so vzormi, esej + administratívny text, preklad, kvíz |
| 🧩 Gramatika | `g01`–`g10` | podstatné mená, zámená, príslovky, prídavné mená, slovesá, číslovky, neohybné slovné druhy, syntax, frazeológia, pravopis a interpunkcia |
| ✍️ Písanie a hovorenie | `s01`–`s02` | esej, žiadosť, reklamácia, motivačný list, publicistika; ústna časť, opis grafu |
| 📚 Literatúra | `l01`–`l12` | stredovek → dráma 1948–1989: diela, časové osi, interpretácie, porovnanie so strednou Európou a Ukrajinou |

**Interaktivita:** kartičky, pexeso, spájanie dvojíc, presmyčky, bleskový kvíz, doplňovačky, oprava chýb, nahrávanie vlastnej odpovede, počítadlo slov so stopkami.

- `games.html` — **Herňa**: 17 hier naprieč celým kurzom (i/y, čiarky, frazémy, príslovia, nájdi chybu, kto napísal, kedy vyšlo, obdobie, časová os, denná výzva…).
- `exam.html` — **Skúšobná štátnica**: počúvanie (35 min), gramatika (45 min), čítanie (40 min), písanie (80 min) a ústna časť (30 min) s náhodne vybranými úlohami, hodnotením A–FX a históriou pokusov.

Pokrok sa ukladá v prehliadači (`localStorage`); na hlavnej stránke ho možno exportovať a importovať.

## Spustenie lokálne

```bash
python3 -m http.server 8000
# otvor http://localhost:8000
```
(Priame otvorenie `index.html` zo súboru funguje tiež, ale bez offline režimu.)

## Zverejnenie na GitHub Pages

1. Vytvor repozitár a nahraj obsah tohto priečinka (`git init && git add . && git commit -m "Slovenčina C1" && git push`).
2. *Settings → Pages → Deploy from a branch → main / root*.
3. Po zmene súborov zvýš `CACHE` v `sw.js` (`skc1-v1` → `skc1-v2`), aby sa nová verzia dostala aj do offline cache.

## Zvuk (neurónové hlasy)

```bash
node tools/extract_texts.mjs      # zozbiera všetky texty → audio/manifest.json
pip install edge-tts              # (voliteľne aj gTTS ako záloha)
python3 tools/build_audio.py      # vygeneruje audio/<hash>.mp3 a audio/available.js
```
Hlasy `sk-SK-ViktoriaNeural` (ž) a `sk-SK-LukasNeural` (m); pomalá verzia počúvania má tempo −25 %.
Skript preskakuje existujúce súbory, takže ho možno kedykoľvek prerušiť a znova spustiť. `--prune` zmaže nepoužívané nahrávky.
Texty, ktoré ešte nemajú mp3, prečíta hlas prehliadača.

## Štruktúra

```
index.html  lesson.html  games.html  exam.html
assets/css/style.css
assets/js/core.js     – spoločné funkcie, ukladanie, audio, téma
assets/js/lesson.js   – vykreslenie lekcie (lesson.html?id=t01)
assets/js/games.js    – herňa
assets/js/exam.js     – skúšobný test
data/catalog.js       – zoznam a poradie lekcií
data/<id>.js          – obsah lekcie (schéma v CONTRIBUTING.md)
audio/                – mp3 + available.js + manifest.json
tools/                – generovanie audia
sw.js, manifest.webmanifest, icon*.png, icon.svg – PWA
```

## Poznámka k obsahu

Literárne lekcie vychádzajú z téz a skrípt (P1–P3). Údaje, ktoré sa nedali spoľahlivo overiť, sú v textoch označené „over v skriptách“ — pred skúškou ich porovnaj so skriptami. Štatistiky v grafoch a nahrávkach sú ilustračné.
