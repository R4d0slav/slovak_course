COURSE.add({
  id: 'g01',
  thesis: 'Podstatné mená (deklinačné kategórie, výnimky v deklinácii).',
  intro: `<p>Podstatné mená sú najčastejším slovným druhom a najčastejším zdrojom chýb cudzincov – najmä <b>nominatív plurálu mužských životných</b>, <b>genitív plurálu</b> so vkladnými hláskami a <b>skloňovanie zvierat v pluráli</b>. Na skúške treba vedieť pomenovať <b>gramatické (deklinačné) kategórie</b>, vymenovať <b>vzory</b> a uviesť <b>výnimky</b>.</p>`,
  goals: ['pomenovať gramatické kategórie podstatných mien: rod, životnosť, číslo, pád', 'rozlíšiť druhy podstatných mien', 'skloňovať podľa všetkých vzorov vrátane okrajových (kuli, dedo, gazdiná)', 'správne tvoriť N pl mužských životných (-i, -ia, -ovia) a G pl so vkladnými hláskami', 'poznať výnimky: zvieratá v pluráli, pomnožné a nesklonné podstatné mená, cudzie slová'],
  lecture: [
    { h: 'Druhy a gramatické kategórie podstatných mien', html: `
      <p><b>Podstatné mená (substantíva)</b> pomenúvajú osoby, zvieratá, veci, vlastnosti, deje a vzťahy. Sú to <b>ohybné</b> slová – <b>skloňujú sa</b> (deklinácia).</p>
      <table class="tbl"><tr><th>Delenie</th><th>Druhy a príklady</th></tr>
      <tr><td class="k">podľa významu</td><td><b>konkrétne</b> (stôl, mačka, Peter) – <b>abstraktné</b> (láska, beh, krása, sloboda)</td></tr>
      <tr><td class="k">podľa pomenovania</td><td><b>všeobecné</b> (mesto, rieka) – <b>vlastné</b> (Bratislava, Dunaj, Hviezdoslav)</td></tr>
      <tr><td class="k">podľa počítateľnosti</td><td><b>počítateľné</b> (kniha) – <b>látkové</b> (mlieko, cukor, piesok) – <b>hromadné</b> (lístie, vtáctvo, ľudstvo, mládež)</td></tr>
      <tr><td class="k">podľa čísla</td><td><b>pomnožné</b> – len v pluráli: dvere, nožnice, nohavice, okuliare, ústa, hodiny, Vianoce, Košice, Piešťany</td></tr></table>
      <h4>Gramatické (menné) kategórie</h4>
      <ul><li><b>Rod</b>: mužský (chlap, dub), ženský (žena, kosť), stredný (mesto, dievča). Rod je <b>gramatický</b> – nemusí zodpovedať prirodzenému (to dievča, to dievčatko).</li>
      <li><b>Životnosť</b> – len pri mužskom rode: <b>životné</b> (osoby a zvieratá: chlap, pes) a <b>neživotné</b> (dub, stroj). V singulári majú životné A = G (vidím chlapa, psa), neživotné A = N (vidím dub).</li>
      <li><b>Číslo</b>: jednotné (singulár) a množné (plurál). Zvyšky duálu: oči, uši, ruky (I pl <i>rukami</i>), <i>dvoma</i>.</li>
      <li><b>Pád</b> – 6 pádov: <b>N</b> (kto? čo?), <b>G</b> (koho? čoho?), <b>D</b> (komu? čomu?), <b>A</b> (koho? čo?), <b>L</b> (o kom? o čom?), <b>I</b> (s kým? s čím?). <b>Vokatív</b> (5. pád v češtine) v slovenčine ako samostatný pád zanikol – zvyšky: <i>pane, bože, človeče, chlapče, synku, mamo, Jano</i> (expresívne, hovorové).</li></ul>
      <p>Kategórie sa vyjadrujú <b>pádovými príponami</b> (koncovkami), ktoré sa riadia <b>vzorom</b>. Vzor určuje rod a zakončenie v N sg (tvrdé – mäkké).</p>` },
    { h: 'Mužský rod: chlap, hrdina, dub, stroj (+ kuli, dedo)', html: `
      <table class="tbl"><tr><th>pád</th><th>chlap</th><th>hrdina</th><th>dub</th><th>stroj</th></tr>
      <tr><td class="k">N sg</td><td>chlap</td><td>hrdina</td><td>dub</td><td>stroj</td></tr>
      <tr><td class="k">G sg</td><td>chlap<b>a</b></td><td>hrdin<b>u</b></td><td>dub<b>a</b></td><td>stroj<b>a</b></td></tr>
      <tr><td class="k">D sg</td><td>chlap<b>ovi</b></td><td>hrdin<b>ovi</b></td><td>dub<b>u</b></td><td>stroj<b>u</b></td></tr>
      <tr><td class="k">A sg</td><td>chlap<b>a</b></td><td>hrdin<b>u</b></td><td>dub</td><td>stroj</td></tr>
      <tr><td class="k">L sg</td><td>(o) chlap<b>ovi</b></td><td>hrdin<b>ovi</b></td><td>dub<b>e</b> / park<b>u</b></td><td>stroj<b>i</b></td></tr>
      <tr><td class="k">I sg</td><td>chlap<b>om</b></td><td>hrdin<b>om</b></td><td>dub<b>om</b></td><td>stroj<b>om</b></td></tr>
      <tr><td class="k">N pl</td><td>chlap<b>i</b> (-ia, -ovia)</td><td>hrdin<b>ovia</b></td><td>dub<b>y</b></td><td>stroj<b>e</b></td></tr>
      <tr><td class="k">G pl</td><td>chlap<b>ov</b></td><td>hrdin<b>ov</b></td><td>dub<b>ov</b></td><td>stroj<b>ov</b></td></tr>
      <tr><td class="k">D pl</td><td>chlap<b>om</b></td><td>hrdin<b>om</b></td><td>dub<b>om</b></td><td>stroj<b>om</b></td></tr>
      <tr><td class="k">A pl</td><td>chlap<b>ov</b></td><td>hrdin<b>ov</b></td><td>dub<b>y</b></td><td>stroj<b>e</b></td></tr>
      <tr><td class="k">L pl</td><td>chlap<b>och</b></td><td>hrdin<b>och</b></td><td>dub<b>och</b></td><td>stroj<b>och</b></td></tr>
      <tr><td class="k">I pl</td><td>chlap<b>mi</b></td><td>hrdin<b>ami</b></td><td>dub<b>mi</b></td><td>stroj<b>mi</b></td></tr></table>
      <p><b>chlap</b> – životné na spoluhlásku (učiteľ, študent, pes v sg); <b>hrdina</b> – životné na -a (sudca, kolega, turista, hokejista); <b>dub</b> – neživotné na tvrdú alebo obojakú spoluhlásku (most, hrad, strom, vlak); <b>stroj</b> – neživotné na mäkkú spoluhlásku (-č, -š, -ž, -j, -ľ, -c…: počítač, kľúč, nôž, čaj, kôš).</p>
      <h4>Okrajové vzory</h4><ul><li><b>kuli</b> – životné na -i, -y, -í, -é, -ü: kuli, pony, atašé, kamikadze: G <i>kuliho</i>, D <i>kulimu</i>, A <i>kuliho</i>, L <i>kulim</i>, I <i>kulim</i>; pl <i>kuliovia, kuliov…</i> (skloňujú sa v sg ako prídavné mená).</li>
      <li><b>dedo</b> – životné na -o: dedo, strýko, tato, Kubo, Mišo: G/A <i>deda</i>, D/L <i>dedovi</i>, I <i>dedom</i>; pl <i>dedovia, dedov, dedom, dedov, dedoch, dedami</i>.</li></ul>
      <h4>Kľúčové výnimky v mužskom rode</h4>
      <div class="box warn"><b>N pl mužských životných:</b><br>
      • <b>-i</b>: chlapi, študenti, učitelia (!) → po -k, -ch nastáva alternácia: <i>Slovák → Slováci, žiak → žiaci, Čech → Česi, mních → mnísi</i>; -ec → <i>-ci</i>: <i>Nemec → Nemci, chlapec → chlapci</i><br>
      • <b>-ia</b>: najmä na -an, -tel’: <i>občan → občania, Angličan → Angličania, Rimania, učiteľ → učitelia, priateľ → priatelia; brat → bratia, hosť → hostia, sused → susedia</i>; <b>človek → ľudia</b> (supletívny tvar)<br>
      • <b>-ovia</b>: hrdina, dedo, kuli a mnohé ďalšie: <i>syn → synovia, otec → otcovia, biológ → biológovia, Grék → Gréci aj Grékovia, profesor → profesori (aj profesorovia)</i>, cudzie na -ológ, -óg, -ér: <i>géniovia, inžinieri</i></div>
      <div class="box key"><b>Zvieratá v pluráli</b> sa skloňujú ako <b>neživotné</b> (dub / stroj)! V sg: <i>vidím psa, koňa</i> (A = G), ale v pl: <i>psy, kone, vlky (aj vlci), vtáky, holuby</i>; A pl = N pl: <i>Vidím psy.</i> (nie *psov). G pl je <i>psov, koní</i> (!).</div>
      <ul><li><b>L sg -u</b> namiesto -e po k, g, h, ch: <i>v parku, v potoku, na snehu, v duchu</i>; inak -e: <i>na stole, v hrade, na koncerte</i>.</li>
      <li>Niektoré cudzie slová na -l majú v L sg <b>-i</b>: <i>v hoteli, v tuneli</i>.</li>
      <li><b>Vkladné e</b> a jeho vypadávanie: <i>pes – psa, otec – otca, deň – dňa, sen – sna, lev – leva (nie *lva)</i>.</li></ul>` },
    { h: 'Ženský rod: žena, ulica, dlaň, kosť (+ gazdiná)', html: `
      <table class="tbl"><tr><th>pád</th><th>žena</th><th>ulica</th><th>dlaň</th><th>kosť</th><th>gazdiná</th></tr>
      <tr><td class="k">N sg</td><td>žena</td><td>ulica</td><td>dlaň</td><td>kosť</td><td>gazdiná</td></tr>
      <tr><td class="k">G sg</td><td>žen<b>y</b></td><td>ulic<b>e</b></td><td>dlan<b>e</b></td><td>kost<b>i</b></td><td>gazdin<b>ej</b></td></tr>
      <tr><td class="k">D sg</td><td>žen<b>e</b></td><td>ulic<b>i</b></td><td>dlan<b>i</b></td><td>kost<b>i</b></td><td>gazdin<b>ej</b></td></tr>
      <tr><td class="k">A sg</td><td>žen<b>u</b></td><td>ulic<b>u</b></td><td>dlaň</td><td>kosť</td><td>gazdin<b>ú</b></td></tr>
      <tr><td class="k">L sg</td><td>žen<b>e</b></td><td>ulic<b>i</b></td><td>dlan<b>i</b></td><td>kost<b>i</b></td><td>gazdin<b>ej</b></td></tr>
      <tr><td class="k">I sg</td><td>žen<b>ou</b></td><td>ulic<b>ou</b></td><td>dlaň<b>ou</b></td><td>kosť<b>ou</b></td><td>gazdin<b>ou</b></td></tr>
      <tr><td class="k">N pl</td><td>žen<b>y</b></td><td>ulic<b>e</b></td><td>dlan<b>e</b></td><td>kost<b>i</b></td><td>gazdin<b>é</b></td></tr>
      <tr><td class="k">G pl</td><td><b>žien</b></td><td><b>ulíc</b></td><td>dlan<b>í</b></td><td>kost<b>í</b></td><td>gazd<b>ín</b></td></tr>
      <tr><td class="k">D pl</td><td>žen<b>ám</b></td><td>ulic<b>iam</b></td><td>dlan<b>iam</b></td><td>kost<b>iam</b></td><td>gazdin<b>ám</b></td></tr>
      <tr><td class="k">A pl</td><td>žen<b>y</b></td><td>ulic<b>e</b></td><td>dlan<b>e</b></td><td>kost<b>i</b></td><td>gazdin<b>é</b></td></tr>
      <tr><td class="k">L pl</td><td>žen<b>ách</b></td><td>ulic<b>iach</b></td><td>dlan<b>iach</b></td><td>kost<b>iach</b></td><td>gazdin<b>ách</b></td></tr>
      <tr><td class="k">I pl</td><td>žen<b>ami</b></td><td>ulic<b>ami</b></td><td>dlaň<b>ami</b></td><td>kosť<b>ami</b></td><td>gazdin<b>ami</b></td></tr></table>
      <p><b>žena</b> – na -a po tvrdej/obojakej spoluhláske (kniha, škola, mama); <b>ulica</b> – na -a po mäkkej (stanica, ruža, košeľa, práca); <b>dlaň</b> – na mäkkú spoluhlásku (pieseň, obec, tvár, jedáleň); <b>kosť</b> – najmä na -sť a niektoré ďalšie (radosť, vec, noc, myš, soľ); <b>gazdiná</b> – na -iná/-ná: gazdiná, princezná, švagriná, kňažná.</p>
      <div class="box warn"><b>Genitív plurálu</b> – dĺženie a vkladné hlásky:<br>
      • <b>dĺženie</b> (a → á, i → í, o → ô, e → ie…): <i>ryba → rýb, kniha → kníh, hora → hôr, noha → nôh, ulica → ulíc</i><br>
      • <b>vkladné -ie-, -e-, -o-, -á-</b>: <i>sestra → sestier, karta → kariet, vojna → vojen, kvapka → kvapiek, matka → matiek, ihla → ihiel</i><br>
      • ak predchádza dlhá slabika, dĺženie sa neuskutoční (rytmické krátenie): <i>lúka → lúk, víla → víl, chvíľa → chvíľ, čiara → čiar</i>; ak je predchádzajúca slabika dlhá, vkladá sa krátka hláska: <i>čiarka → čiarok</i><br>
      • pri neistote pomôže <i>Krátky slovník slovenského jazyka</i> (KSSJ), ktorý uvádza G pl pri každom hesle</div>
      <ul><li>Mäkké vzory majú v D, L sg <b>-i</b> (nie -e): <i>v práci, k ulici, v kuchyni</i>; cudzie na -ia: <i>idea → idey (G sg), v idei; teória → teórie, v teórii</i>.</li>
      <li>Ženské priezviská: <i>Nováková → G Novákovej</i> (ako gazdiná / pekná).</li>
      <li><b>pani</b> v spojení s menom/titulom je nesklonné: <i>s pani Novákovou, pani profesorke</i>; samostatne sa skloňuje: <i>tej panej, tú paniu, s paňou</i>.</li></ul>` },
    { h: 'Stredný rod: mesto, srdce, vysvedčenie, dievča', html: `
      <table class="tbl"><tr><th>pád</th><th>mesto</th><th>srdce</th><th>vysvedčenie</th><th>dievča</th></tr>
      <tr><td class="k">N sg</td><td>mesto</td><td>srdce</td><td>vysvedčenie</td><td>dievča</td></tr>
      <tr><td class="k">G sg</td><td>mest<b>a</b></td><td>srdc<b>a</b></td><td>vysvedčeni<b>a</b></td><td>dievča<b>ťa</b></td></tr>
      <tr><td class="k">D sg</td><td>mest<b>u</b></td><td>srdc<b>u</b></td><td>vysvedčeni<b>u</b></td><td>dievča<b>ťu</b></td></tr>
      <tr><td class="k">A sg</td><td>mesto</td><td>srdce</td><td>vysvedčenie</td><td>dievča</td></tr>
      <tr><td class="k">L sg</td><td>mest<b>e</b> / jablk<b>u</b></td><td>srdc<b>i</b></td><td>vysvedčen<b>í</b></td><td>dievča<b>ti</b></td></tr>
      <tr><td class="k">I sg</td><td>mest<b>om</b></td><td>srdc<b>om</b></td><td>vysvedčen<b>ím</b></td><td>dievča<b>ťom</b></td></tr>
      <tr><td class="k">N pl</td><td>mest<b>á</b></td><td>srdc<b>ia</b></td><td>vysvedčeni<b>a</b></td><td>dievča<b>tá</b> / dievč<b>ence</b></td></tr>
      <tr><td class="k">G pl</td><td><b>miest</b></td><td><b>sŕdc</b></td><td>vysvedčen<b>í</b></td><td>dievča<b>t</b> / dievč<b>eniec</b></td></tr>
      <tr><td class="k">D pl</td><td>mest<b>ám</b></td><td>srdc<b>iam</b></td><td>vysvedčeni<b>am</b></td><td>dievča<b>tám</b></td></tr>
      <tr><td class="k">A pl</td><td>mest<b>á</b></td><td>srdc<b>ia</b></td><td>vysvedčeni<b>a</b></td><td>dievča<b>tá</b></td></tr>
      <tr><td class="k">L pl</td><td>mest<b>ách</b></td><td>srdc<b>iach</b></td><td>vysvedčeni<b>ach</b></td><td>dievča<b>tách</b></td></tr>
      <tr><td class="k">I pl</td><td>mest<b>ami</b></td><td>srdc<b>ami</b></td><td>vysvedčeni<b>ami</b></td><td>dievča<b>tami</b></td></tr></table>
      <ul><li><b>mesto</b> – na -o (okno, jablko, slovo, auto); L sg <b>-u</b> po k, g, h, ch: <i>v jablku, v uchu, na triku</i>; N pl po dlhej slabike krátko: <i>miesto → miesta, číslo → čísla</i> (rytmické krátenie).</li>
      <li><b>srdce</b> – na -e, -isko (pole, more, ihrisko → <i>na ihrisku</i>, <i>ihriská</i>!) – ihrisko, parkovisko sa v pl skloňujú ako mesto.</li>
      <li><b>vysvedčenie</b> – na -ie (námestie, nešťastie, zdravie, lístie).</li>
      <li><b>dievča</b> – mláďatá a deti: <i>mača, kura, šteňa, prasa, dieťa (!)</i>; pl -atá / -ence: <i>kurence, šteniatka</i>; <b>dieťa → deti</b> (supletívny pl: <i>detí, deťom, deti, deťoch, deťmi</i>).</li>
      <li>Cudzie na <b>-um, -on</b>: <i>múzeum, centrum, štúdium, gymnázium</i> – koncovka sa odtrháva: <i>v múzeu, v centre, v štúdiu, v gymnáziu; múzeá, centrá</i>.</li>
      <li><b>oko → oči, ucho → uši</b> (pl ženského rodu podľa kosť: <i>očí, očiam, očami</i>).</li></ul>` },
    { h: 'Nesklonné, pomnožné a cudzie podstatné mená; substantivizácia', html: `
      <ul><li><b>Nesklonné</b>: najmä cudzie na samohlásku v strednom rode: <i>menu, tabu, alibi, kanoe, kupé, interview</i>, ako aj iniciálové skratky v písanom texte (<i>v SAV, v EÚ</i>). Rod určujeme podľa zhody: <i>chutné menu, to alibi</i>.</li>
      <li><b>Pomnožné</b> – skloňujú sa v pl podľa vzoru, ktorý zodpovedá N pl: <i>dvere – dverí, dverám, dvere, dverách, dverami</i>; <i>nožnice – nožníc; Vianoce – Vianoc, Vianociam, na Vianoce, cez Vianoce, po Vianociach</i>; <i>Košice – Košíc, Košiciam, v Košiciach</i>; <i>Piešťany – Piešťan, v Piešťanoch</i>. Pri počítaní sa používajú <b>skupinové</b> číslovky: <i>dvoje dvere, troje nožnice</i>.</li>
      <li><b>Substantivizácia</b> – prechod iného slovného druhu medzi podstatné mená: prídavné mená (<i>vrátny, hlavný (čašník), zamestnaný, nastávajúca</i>), príčastia (<i>cestujúci, vedúci, pracujúci</i>) – skloňujú sa ako prídavné mená: <i>od vedúceho, s cestujúcimi</i>.</li>
      <li><b>Mená osôb</b>: <i>Jano → Jana, Janovi</i> (dedo), <i>Juraj → Juraja</i> (chlap); ženské priezviská <i>-ová</i> (gazdiná / pekná); cudzie priezviská: <i>Goethe → Goetheho</i> (kuli), <i>Dumas → Dumasa</i>.</li>
      <li><b>Zemepisné názvy</b>: <i>Bratislava – v Bratislave; Nitra – v Nitre; Prešov – v Prešove; Žilina – v Žiline; Trenčín – v Trenčíne; Banská Bystrica – v Banskej Bystrici; Kežmarok – v Kežmarku; Ukrajina – na Ukrajine / v Ukrajine; Slovensko – na Slovensku</i>.</li></ul>
      <div class="box cmp"><b>Komparatívne:</b> ukrajinčina a poľština zachovali <b>vokatív</b> (Тарасе! Pani Anno!), slovenčina ho stratila. Slovenčina má 6 pádov, ukrajinčina 7. V poľštine a ukrajinčine je N pl mužských osôb tiež špecifický (poľské <i>-i/-owie</i> – <i>panowie</i> ≈ slovenské <i>-ovia</i>).</div>` }
  ],
  vocab: [
    ['#Terminológia'], ['podstatné meno (substantívum)', 'noun'], ['skloňovanie (deklinácia)', 'declension'], ['vzor', 'paradigm, model word'], ['pád', 'case'], ['nominatív', 'nominative'], ['genitív', 'genitive'], ['datív', 'dative'], ['akuzatív', 'accusative'], ['lokál', 'locative'], ['inštrumentál', 'instrumental'], ['vokatív', 'vocative'], ['rod', 'gender'], ['mužský / ženský / stredný rod', 'masculine / feminine / neuter'], ['životnosť', 'animacy'], ['jednotné / množné číslo', 'singular / plural'], ['pádová prípona (koncovka)', 'case ending'], ['koreň / kmeň', 'root / stem'], ['vkladná hláska', 'inserted (epenthetic) vowel'], ['alternácia', 'alternation'], ['pomnožné podstatné meno', 'plurale tantum'], ['hromadné podstatné meno', 'collective noun'], ['látkové podstatné meno', 'mass noun'], ['abstraktné / konkrétne', 'abstract / concrete'], ['vlastné / všeobecné', 'proper / common'], ['nesklonné podstatné meno', 'indeclinable noun'], ['substantivizácia', 'substantivisation']
  ],
  errors: [
    ['Na konferencii boli Slováki, Česi aj Poliaci.', 'Na konferencii boli Slováci, Česi aj Poliaci.', 'N pl: Slovák → Slováci (k → c).'],
    ['Na lúke sa pásli kone a ovce, videl som aj dvoch psov.', 'Na lúke sa pásli kone a ovce, videl som aj dva psy.', 'Zvieratá v pl ako neživotné: A pl = N pl → dva psy.'],
    ['Navštívili sme veľa zaujímavých miest v Tatrách a v Košicoch.', 'Navštívili sme veľa zaujímavých miest v Tatrách a v Košiciach.', 'Košice – pomnožné, L pl: v Košiciach.'],
    ['Učiteli nás pochválili.', 'Učitelia nás pochválili.', 'učiteľ → N pl učitelia (-ia).'],
    ['Na stretnutí bolo dvadsať študentiek a desať študentí.', 'Na stretnutí bolo dvadsať študentiek a desať študentov.', 'G pl mužský rod: študentov.'],
    ['Počas Vianoc sme boli u starej mamy.', 'Počas Vianoc sme boli u starej mamy.', 'Veta je správna – G pomnožného Vianoce = Vianoc.'],
    ['V múzeume sme videli staré mince.', 'V múzeu sme videli staré mince.', 'múzeum – L sg múzeu (-um sa odtrháva).'],
    ['Synovia a dcéri prišli na oslavu.', 'Synovia a dcéry prišli na oslavu.', 'dcéra → dcéry (vzor žena).'],
    ['Kúpila som si dve nožnice.', 'Kúpila som si dvoje nožnice.', 'Pomnožné podstatné mená sa počítajú skupinovými číslovkami.'],
    ['Na stretnutie prišlo veľa ľudí z rôznych krajín.', 'Na stretnutie prišlo veľa ľudí z rôznych krajín.', 'Veta je správna.'],
    ['Hovorili sme o hrdinoch SNP a o ich osudoch.', 'Hovorili sme o hrdinoch SNP a o ich osudoch.', 'Veta je správna (L pl hrdinoch).'],
    ['Pri ceste stálo niekoľko stromoch.', 'Pri ceste stálo niekoľko stromov.', 'niekoľko + G pl: stromov.']
  ],
  fill: [
    ['Na hodine boli traja ___ (Angličan).', 'Angličania', 'N pl -ia'],
    ['Vidím na dvore dva ___ (pes).', 'psy', 'zvieratá v pl ako neživotné'],
    ['Na stole ležalo päť ___ (kniha).', 'kníh', 'G pl s dĺžením'],
    ['V zošite je veľa ___ (čiarka).', 'čiarok', 'G pl'],
    ['Mám tri ___ (sestra) a jedného brata.', 'sestry', 'A pl'],
    ['Do Tatier chodí veľa ___ (turista).', 'turistov', 'G pl – vzor hrdina'],
    ['Hovorili sme s ___ (dedo).', 'dedom', 'I sg – vzor dedo'],
    ['Prečítal som všetky básne od ___ (Goethe).', 'Goetheho', 'vzor kuli'],
    ['V ___ (Piešťany) sú známe kúpele.', 'Piešťanoch', 'L pomnožného'],
    ['Býval som na ___ (námestie).', 'námestí', 'L sg – vysvedčenie'],
    ['Pred ___ (dvere) stál kuriér.', 'dverami', 'I pl'],
    ['Na ___ (ihrisko) sa hrajú deti.', 'ihrisku', 'L sg po k: -u'],
    ['Narodil sa v ___ (Prešov).', 'Prešove', ''],
    ['Pozvali sme všetkých ___ (sused).', 'susedov', 'A pl = G pl (životné)'],
    ['Do lesa sme išli bez ___ (deti).', 'detí', 'G pl']
  ],
  quiz: [
    ['Koľko pádov má slovenčina?', ['5', '6', '7', '8'], 1, 'N, G, D, A, L, I; vokatív zanikol.'],
    ['Podľa ktorého vzoru sa skloňuje slovo „sudca“?', ['chlap', 'hrdina', 'dub', 'stroj'], 1],
    ['N pl od „Čech“:', ['Čechi', 'Česi', 'Čechovia', 'Čechy'], 1, 'ch → s: Česi (Čechy = krajina).'],
    ['Ktorý tvar je správny?', ['Vidím dvoch koňov.', 'Vidím dva kone.', 'Vidím dvoch kone.', 'Vidím dva koňa.'], 1],
    ['Vzor „dlaň“ alebo „kosť“? – slovo „radosť“', ['dlaň', 'kosť'], 1],
    ['Podľa ktorého vzoru sa skloňuje „gymnázium“?', ['mesto', 'srdce', 'vysvedčenie', 'dievča'], 2, 'v gymnáziu, gymnáziá – ako vysvedčenie s odtrhnutím -um.'],
    ['G pl od „sestra“:', ['sestrov', 'sester', 'sestier', 'sestrá'], 2],
    ['Ktoré slovo je pomnožné?', ['hory', 'nohavice', 'kvety', 'stoly'], 1],
    ['Vzor slova „strýko“:', ['chlap', 'hrdina', 'dedo', 'kuli'], 2],
    ['N pl od „brat“:', ['brati', 'bratovia', 'bratia', 'braty'], 2],
    ['L sg od „park“:', ['v parke', 'v parku', 'v parki', 'v parkoch'], 1, 'Po k, g, h, ch je v L sg -u.'],
    ['Ktoré podstatné meno je hromadné?', ['lístie', 'list', 'listy', 'lístok'], 0],
    ['Podľa ktorého vzoru sa skloňuje „princezná“?', ['žena', 'ulica', 'gazdiná', 'kosť'], 2],
    ['Správny G pl od „kvapka“:', ['kvapok', 'kvapiek', 'kvapky', 'kvápok'], 1]
  ],
  speaking: [
    ['Vymenujte gramatické kategórie podstatných mien a vysvetlite ich.', 'Podstatné mená majú <b>rod</b> (mužský, ženský, stredný), pri mužskom rode aj <b>životnosť</b> (životné – osoby a zvieratá; neživotné), <b>číslo</b> (jednotné a množné; niektoré sú pomnožné ako dvere, nožnice) a <b>pád</b> – slovenčina má šesť pádov: nominatív, genitív, datív, akuzatív, lokál a inštrumentál. Vokatív zanikol, ostali len zvyšky typu „pane“, „človeče“. Kategórie vyjadrujeme pádovými príponami podľa vzorov.'],
    ['Vymenujte vzory podstatných mien a uveďte výnimky.', 'Mužský rod: <b>chlap, hrdina</b> (životné), <b>dub, stroj</b> (neživotné) a okrajové <b>kuli, dedo</b>. Ženský rod: <b>žena, ulica, dlaň, kosť</b> a <b>gazdiná</b>. Stredný rod: <b>mesto, srdce, vysvedčenie, dievča</b>. Výnimky: N pl mužských životných má tri prípony – -i (študenti, Slováci), -ia (občania, bratia) a -ovia (synovia); zvieratá sa v pluráli skloňujú ako neživotné (vidím psy); cudzie slová na -um strácajú koncovku (v múzeu); supletívne tvary človek – ľudia, dieťa – deti; G pl so vkladnými hláskami (sestier, kvapiek).']
  ],
  summary: ['Kategórie: rod, životnosť (m. r.), číslo, pád (6 pádov; vokatív len zvyšky).', 'Vzory: m. chlap, hrdina, dub, stroj (+ kuli, dedo); ž. žena, ulica, dlaň, kosť (+ gazdiná); s. mesto, srdce, vysvedčenie, dievča.', 'N pl m. živ.: -i (Slováci, Česi), -ia (občania, bratia, ľudia), -ovia (synovia, hrdinovia).', 'Zvieratá v pl ako neživotné: vidím psy, kone.', 'G pl: dĺženie (rýb, hôr) a vkladné hlásky (sestier, kvapiek, čiarok); rytmické krátenie (lúk).', 'Výnimky: L sg -u po k/g/h/ch (v parku), -um (v múzeu), pomnožné (Vianoc, v Košiciach), nesklonné (menu), dieťa – deti.']
});
