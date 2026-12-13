/* Course catalog — order = order on the hub page.
   Every id has a matching data/<id>.js file that calls COURSE.add({...}). */
window.CATALOG = [
  { id: 'x00', track: 'exam', num: '0', emoji: '🎓', title: 'Ako vyzerá štátna skúška', en: 'The state exam explained', desc: 'Písomná a ústna časť, časový rámec, hodnotenie, stratégie a kontrolný zoznam pred skúškou.' },

  { id: 't01', track: 'topic', num: '1', emoji: '🧘', title: 'Životný štýl mladých ľudí', en: 'Lifestyle, physical & mental health', desc: 'Trendy, stravovanie, pohyb, spánok, stres, sociálne siete, influenceri, work-life balance, virtuálna realita.' },
  { id: 't02', track: 'topic', num: '2', emoji: '🎒', title: 'Cestovanie a cestovný ruch', en: 'Travel, tourism, digital nomads', desc: 'Prínos cestovania, backpacking vs. flashpacking, masový a udržateľný turizmus, regulácia, digitálni nomádi.' },
  { id: 't03', track: 'topic', num: '3', emoji: '💼', title: 'Práca a zamestnanosť', en: 'Work & employment', desc: 'Význam práce, nezamestnanosť, pracovné vzťahy, práva a povinnosti, pracovný pohovor aj online.' },
  { id: 't04', track: 'topic', num: '4', emoji: '📰', title: 'Médiá a svet informácií', en: 'Media & information', desc: 'Dejiny médií, alternatívne médiá, dezinformácie, propaganda, konšpirácie, mediálna gramotnosť, AI.' },
  { id: 't05', track: 'topic', num: '5', emoji: '👨‍👩‍👧', title: 'Rodina a spolužitie generácií', en: 'Family, generations, gender', desc: 'Funkcie a formy rodiny, generácie X/Y/Z/Alfa, medzigeneračné vzťahy, rovnosť pohlaví.' },
  { id: 't06', track: 'topic', num: '6', emoji: '🌍', title: 'Ekológia v praxi', en: 'Ecology & climate', desc: 'Zodpovedná spotreba, recyklácia, klimatická zmena, obnoviteľné zdroje, greenwashing, aktivizmus.' },
  { id: 't07', track: 'topic', num: '7', emoji: '💶', title: 'Peniaze a sociálne rozdiely', en: 'Money & social inequality', desc: 'Finančná gramotnosť, stratifikácia pred a po roku 1989, chudoba, solidarita, sociálny štát.' },
  { id: 't08', track: 'topic', num: '8', emoji: '🏛️', title: 'Politický systém Slovenska', en: 'Slovak political system & EU', desc: 'Parlament, vláda, prezident, ústava, EÚ, euro, NATO, Rada Európy, ratifikácia dohovorov.' },
  { id: 't09', track: 'topic', num: '9', emoji: '🏔️', title: 'Slovensko a jeho regióny', en: 'Regions & UNESCO sites', desc: 'Kraje a regióny, prírodné a kultúrne zaujímavosti, pamiatky UNESCO, nehmotné dedičstvo.' },
  { id: 't10', track: 'topic', num: '10', emoji: '🎭', title: 'Kultúra a súčasné umenie', en: 'Culture & contemporary art', desc: 'Kultúra v mojom živote, tradičné vs. moderné hodnoty, umenie a komercia, angažovanosť umelca.' },
  { id: 't11', track: 'topic', num: '11', emoji: '🗣️', title: 'Jazyk, identita a jazyková situácia', en: 'Language, identity, language policy', desc: 'Malé a ohrozené jazyky, nárečia, formovanie spisovnej slovenčiny, kodifikácia, jazyková politika.' },
  { id: 't12', track: 'topic', num: '12', emoji: '🔬', title: 'Veda, vzdelanie a technológie', en: 'Science, education, technology', desc: 'Dôvera vo vedu, racionalita a konšpirácie, AI vo vzdelávaní, technológie a zrýchľovanie života.' },

  { id: 'g01', track: 'grammar', num: 'G1', emoji: '🧱', title: 'Podstatné mená', en: 'Nouns: declension & exceptions', desc: 'Rod, životnosť, 12 vzorov + kuli, dedo, gazdiná; nominatív plurálu, genitív plurálu, výnimky.' },
  { id: 'g02', track: 'grammar', num: 'G2', emoji: '👉', title: 'Zámená', en: 'Pronouns', desc: 'Druhy zámen, dlhé a krátke tvary, mojím/mojim, svoj, skloňovanie ten, všetok, kto, čo.' },
  { id: 'g03', track: 'grammar', num: 'G3', emoji: '⏱️', title: 'Príslovky', en: 'Adverbs & comparison', desc: 'Druhy, tvorenie, stupňovanie pravidelné a nepravidelné, príslovky vs. prídavné mená.' },
  { id: 'g04', track: 'grammar', num: 'G4', emoji: '🎨', title: 'Prídavné mená', en: 'Adjectives', desc: 'Akostné, vzťahové, privlastňovacie; vzory pekný, cudzí, páví, otcov, matkin; stupňovanie.' },
  { id: 'g05', track: 'grammar', num: 'G5', emoji: '⚙️', title: 'Slovesá', en: 'Verbs: conjugation categories', desc: 'Osoba, číslo, čas, spôsob, rod, vid; slovesné triedy, rozkazovací spôsob, príčastia, prechodník.' },
  { id: 'g06', track: 'grammar', num: 'G6', emoji: '🔢', title: 'Číslovky', en: 'Numerals', desc: 'Druhy čísloviek, dvaja/dve, piati/päť, zhoda s prísudkom, písanie čísloviek a dátumov.' },
  { id: 'g07', track: 'grammar', num: 'G7', emoji: '🔗', title: 'Neohybné slovné druhy', en: 'Conjunctions, particles, prepositions, interjections', desc: 'Druhy spojok, väzby predložiek, vokalizácia, častice, citoslovcia, nespisovné väzby.' },
  { id: 'g08', track: 'grammar', num: 'G8', emoji: '🧩', title: 'Syntax', en: 'Sentence members & complex sentences', desc: 'Vetné členy, typy viet, priraďovacie a podraďovacie súvetia, slovosled a príklonky.' },
  { id: 'g09', track: 'grammar', num: 'G9', emoji: '🎯', title: 'Frazeológia', en: 'Idioms & proverbs', desc: 'Frazémy, príslovia, porekadlá, prirovnania, pranostiky; biblické a antické zdroje.' },
  { id: 'g10', track: 'grammar', num: 'G10', emoji: '✒️', title: 'Ortografia a interpunkcia', en: 'Spelling & punctuation', desc: 'i/y a vybrané slová, rytmické krátenie, veľké písmená, s/z, čiarka, bohemizmy.' },

  { id: 's01', track: 'skills', num: 'P', emoji: '✍️', title: 'Písomná komunikácia', en: 'Writing: essay & administrative texts', desc: 'Esej 230–260 slov, administratívne texty 40–70 slov, publicistika: komentár, recenzia, fejtón.' },
  { id: 's02', track: 'skills', num: 'H', emoji: '🎤', title: 'Ústna časť – hovorenie', en: 'Speaking: debate, argument, graphs', desc: 'Začať, viesť a ukončiť rozhovor, argumentácia, súhlas a nesúhlas, opis grafu, frazémy v reči.' },

  { id: 'l01', track: 'lit', num: 'L1', emoji: '📜', title: 'Stredoveká literatúra', en: 'Medieval literature', desc: 'Veľká Morava, Proglas, legendy, latinská fáza, Maurus, kroniky, človek v stredoveku.' },
  { id: 'l02', track: 'lit', num: 'L2', emoji: '🏺', title: 'Renesančná literatúra', en: 'Renaissance & humanism', desc: 'Humanizmus, reformácia, Sambucus, Rakovský, historické piesne, Kyrmezer, kultúrna slovenčina.' },
  { id: 'l03', track: 'lit', num: 'L3', emoji: '🕯️', title: 'Baroková literatúra', en: 'Baroque literature', desc: 'Protireformácia, Tranovský, Benický, Gavlovič, väzenská literatúra, Krman, Bel.' },
  { id: 'l04', track: 'lit', num: 'L4', emoji: '🏛️', title: 'Literatúra klasicizmu', en: 'Enlightenment & classicism', desc: 'Bajza, Bernolák, Fándly, Hollý, Kollár, Šafárik, časomiera vs. sylabizmus.' },
  { id: 'l05', track: 'lit', num: 'L5', emoji: '🌹', title: 'Preromantizmus a romantizmus', en: 'Pre-romanticism & romanticism', desc: 'Kuzmány, štúrovci, Sládkovič, Kráľ, Chalupka, Botto, Kalinčiak, mesianizmus a folklorizmus.' },
  { id: 'l06', track: 'lit', num: 'L6', emoji: '🏡', title: 'Slovenský literárny realizmus', en: 'Slovak literary realism', desc: 'Hviezdoslav, Vajanský, Kukučín, Vansová, Šoltésová, Timrava, Tajovský; ideálny realizmus, harmonizácia.' },
  { id: 'l07', track: 'lit', num: 'L7', emoji: '🌀', title: 'Modernistická próza 1. pol. 20. st.', en: 'Modernist prose (1900–1948)', desc: 'Moderna, Vámoš, Gašpar, Horváth, Urban, Hronský, naturizmus: Švantner, Chrobák, Figuli.' },
  { id: 'l08', track: 'lit', num: 'L8', emoji: '🌙', title: 'Poézia prvej polovice 20. storočia', en: 'Poetry 1900–1948', desc: 'Krasko a moderna, avantgardy, DAV a Novomeský, Smrek, katolícka moderna, nadrealizmus.' },
  { id: 'l09', track: 'lit', num: 'L9', emoji: '✨', title: 'Básnické generácie 1950 – 1990', en: 'Poetry 1950–1990', desc: 'Schematizmus, Rúfus, Válek, konkretisti, osamelí bežci, normalizácia, 80. a 90. roky.' },
  { id: 'l10', track: 'lit', num: 'L10', emoji: '📚', title: 'Prozaické generácie 1950 – 1990', en: 'Prose 1950–1990', desc: 'Budovateľský román, Bednár, Tatarka, Mináč, generácia 60. rokov, Jaroš, Šikula, Vilikovský, postmoderna.' },
  { id: 'l11', track: 'lit', num: 'L11', emoji: '🎭', title: 'Dráma do roku 1948', en: 'Drama until 1948', desc: 'Tajovský, Hollý, Stodola, Barč-Ivan, Zvon; realizmus, expresionizmus, lyrizovaná dráma, dráma ideí.' },
  { id: 'l12', track: 'lit', num: 'L12', emoji: '🎬', title: 'Dráma v rokoch 1948 – 1989', en: 'Drama 1948–1989', desc: 'Schematizmus, Karvaš, Lahola, Bukovčan, absurdná dráma, malé javiská, Horák, postmoderna.' }
];
