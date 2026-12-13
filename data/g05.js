COURSE.add({
  id: 'g05',
  thesis: 'Slovesá (konjugačné kategórie).',
  intro: `<p>Sloveso je „srdcom“ vety. Na skúške treba vedieť vymenovať a vysvetliť <b>slovesné (konjugačné) kategórie</b>: <b>osobu, číslo, čas, spôsob, slovesný rod a vid</b>, ako aj tvary <b>neurčitku, príčastí a prechodníka</b>. Táto lekcia obsahuje aj rozšírený výklad z pôvodného kurzu: <b>vid</b>, <b>podmieňovací spôsob</b> a <b>trpný rod</b>.</p>`,
  goals: ['vymenovať a vysvetliť slovesné kategórie', 'časovať pravidelné a nepravidelné slovesá v prítomnom, minulom a budúcom čase', 'tvoriť rozkazovací a podmieňovací spôsob (prítomný aj minulý)', 'používať správny vid a tvoriť budúci čas', 'tvoriť opisné a zvratné pasívum a príčastia'],
  lecture: [
    { h: 'Slovesné kategórie – prehľad', html: `
      <table class="tbl"><tr><th>Kategória</th><th>Hodnoty</th><th>Príklad</th></tr>
      <tr><td class="k">osoba</td><td>1., 2., 3.</td><td>píšem, píšeš, píše</td></tr>
      <tr><td class="k">číslo</td><td>jednotné, množné</td><td>píše × píšu</td></tr>
      <tr><td class="k">čas</td><td>prítomný, minulý, budúci (+ predminulý – knižný)</td><td>píšem, písal som, budem písať / napíšem; bol som písal</td></tr>
      <tr><td class="k">spôsob</td><td>oznamovací, rozkazovací, podmieňovací (prítomný a minulý)</td><td>píšem; píš!; písal by som; bol by som písal</td></tr>
      <tr><td class="k">rod</td><td>činný (aktívum), trpný (pasívum)</td><td>Autor napísal knihu. × Kniha bola napísaná. / Kniha sa píše.</td></tr>
      <tr><td class="k">vid</td><td>dokonavý, nedokonavý</td><td>napísať × písať</td></tr></table>
      <p><b>Určité (finitné) tvary</b> vyjadrujú osobu a číslo (<i>píšem, písal by som</i>). <b>Neurčité tvary</b>: <b>neurčitok</b> (infinitív: <i>písať</i>), <b>príčastia</b> (<i>píšuci, písaný, písal</i>), <b>prechodník</b> (<i>píšuc</i>), slovesné podstatné meno (<i>písanie</i>).</p>
      <p><b>Druhy slovies:</b> plnovýznamové × neplnovýznamové (pomocné <i>byť</i>; modálne <i>musieť, môcť, chcieť, smieť, mať</i>; fázové <i>začať, prestať</i>); zvratné (<i>smiať sa, všimnúť si</i>) × nezvratné; prechodné (majú predmet v A: <i>čítať knihu</i>) × neprechodné (<i>spať, ísť</i>); osobné × neosobné (<i>prší, svitá, treba</i>).</p>` },
    { h: 'Časovanie: prítomný čas a slovesné typy', html: `
      <p>Podľa tematickej prípony v prítomnom čase delíme slovesá do skupín (každá má svoje vzory):</p>
      <table class="tbl"><tr><th>typ</th><th>ja</th><th>ty</th><th>on</th><th>my</th><th>vy</th><th>oni</th></tr>
      <tr><td class="k">-á- (chytať)</td><td>chytám</td><td>chytáš</td><td>chytá</td><td>chytáme</td><td>chytáte</td><td>chytajú</td></tr>
      <tr><td class="k">-ie- (rozumieť)</td><td>rozumiem</td><td>rozumieš</td><td>rozumie</td><td>rozumieme</td><td>rozumiete</td><td>rozumejú</td></tr>
      <tr><td class="k">-í- (robiť)</td><td>robím</td><td>robíš</td><td>robí</td><td>robíme</td><td>robíte</td><td>robia</td></tr>
      <tr><td class="k">-í- (vidieť)</td><td>vidím</td><td>vidíš</td><td>vidí</td><td>vidíme</td><td>vidíte</td><td>vidia</td></tr>
      <tr><td class="k">-í- (kričať)</td><td>kričím</td><td>kričíš</td><td>kričí</td><td>kričíme</td><td>kričíte</td><td>kričia</td></tr>
      <tr><td class="k">-e- (niesť)</td><td>nesiem</td><td>nesieš</td><td>nesie</td><td>nesieme</td><td>nesiete</td><td>nesú</td></tr>
      <tr><td class="k">-e- (brať)</td><td>beriem</td><td>berieš</td><td>berie</td><td>berieme</td><td>beriete</td><td>berú</td></tr>
      <tr><td class="k">-e- (česať: češem; písať)</td><td>píšem</td><td>píšeš</td><td>píše</td><td>píšeme</td><td>píšete</td><td>píšu</td></tr>
      <tr><td class="k">-uje- (pracovať)</td><td>pracujem</td><td>pracuješ</td><td>pracuje</td><td>pracujeme</td><td>pracujete</td><td>pracujú</td></tr>
      <tr><td class="k">-ne- (hynúť, chudnúť)</td><td>chudnem</td><td>chudneš</td><td>chudne</td><td>chudneme</td><td>chudnete</td><td>chudnú</td></tr></table>
      <p>Rytmické krátenie: <i>robia</i>, ale <i>chvália</i> (výnimka – v 3. os. pl sa -ia nekráti), <i>píšu</i> (nie *píšú), <i>čítajú</i>.</p>
      <h4>Nepravidelné slovesá</h4>
      <table class="tbl"><tr><th></th><th>ja</th><th>ty</th><th>on</th><th>my</th><th>vy</th><th>oni</th><th>min. čas</th></tr>
      <tr><td class="k">byť</td><td>som</td><td>si</td><td>je</td><td>sme</td><td>ste</td><td>sú</td><td>bol</td></tr>
      <tr><td class="k">ísť</td><td>idem</td><td>ideš</td><td>ide</td><td>ideme</td><td>idete</td><td>idú</td><td>išiel / šiel, išla</td></tr>
      <tr><td class="k">chcieť</td><td>chcem</td><td>chceš</td><td>chce</td><td>chceme</td><td>chcete</td><td>chcú</td><td>chcel</td></tr>
      <tr><td class="k">jesť</td><td>jem</td><td>ješ</td><td>je</td><td>jeme</td><td>jete</td><td>jedia</td><td>jedol</td></tr>
      <tr><td class="k">vedieť</td><td>viem</td><td>vieš</td><td>vie</td><td>vieme</td><td>viete</td><td>vedia</td><td>vedel</td></tr>
      <tr><td class="k">mať</td><td>mám</td><td>máš</td><td>má</td><td>máme</td><td>máte</td><td>majú</td><td>mal</td></tr>
      <tr><td class="k">spať</td><td>spím</td><td>spíš</td><td>spí</td><td>spíme</td><td>spíte</td><td>spia</td><td>spal</td></tr>
      <tr><td class="k">stáť</td><td>stojím</td><td>stojíš</td><td>stojí</td><td>stojíme</td><td>stojíte</td><td>stoja</td><td>stál</td></tr>
      <tr><td class="k">vziať</td><td>vezmem</td><td>vezmeš</td><td>vezme</td><td>vezmeme</td><td>vezmete</td><td>vezmú</td><td>vzal</td></tr></table>` },
    { h: 'Minulý a budúci čas; vid', html: `
      <p><b>Minulý čas</b> = l-ové príčastie + tvary <i>byť</i> v 1. a 2. osobe: <i>písal som, písala si, písal, písali sme, písali ste, písali</i>. V 3. osobe pomocné sloveso chýba. Príčastie sa zhoduje s podmetom v rode a čísle: <i>písal / písala / písalo / písali</i>. Pozor na kmene: <i>niesť → niesol, môcť → mohol, piecť → piekol, jesť → jedol, ísť → išiel</i>.</p>
      <p><b>Predminulý čas</b> (<i>bol som písal</i>) je dnes knižný – vyjadruje dej, ktorý sa stal pred iným minulým dejom.</p>
      <h4>Slovesný vid</h4>
      <table class="tbl"><tr><th>Nedokonavý (imperfektívny)</th><th>Dokonavý (perfektívny)</th></tr>
      <tr><td>dej v <b>priebehu</b>, opakovaný, zvyk; má prítomný čas</td><td>dej <b>ukončený</b>, s výsledkom, jednorazový; <b>nemá prítomný čas</b> – jeho prítomný tvar vyjadruje <b>budúcnosť</b></td></tr>
      <tr><td>písať, čítať, robiť, kupovať, dávať, brať, hovoriť, prichádzať, vstávať</td><td>napísať, prečítať, urobiť, kúpiť, dať, vziať, povedať, prísť, vstať</td></tr>
      <tr><td><i>Každý deň čítam noviny.</i> (zvyk)</td><td><i>Zajtra prečítam ten článok.</i> (budúci výsledok)</td></tr>
      <tr><td><i>Keď som prišiel, písala list.</i> (priebeh)</td><td><i>Napísala list a odišla.</i> (výsledok)</td></tr></table>
      <p><b>Tvorenie vidových dvojíc:</b> predponou (<i>písať → napísať, robiť → urobiť, čítať → prečítať</i>), príponou (<i>kúpiť → kupovať, dať → dávať, vstať → vstávať</i>), supletívne (<i>brať → vziať, hovoriť → povedať, klásť → položiť</i>). <b>Obojvidové</b>: <i>informovať, organizovať, venovať</i> (vid určí kontext).</p>
      <h4>Budúci čas</h4><ul><li><b>nedokonavé</b>: <i>budem + neurčitok</i> – <i>budem písať, budeš čítať</i> (nie *budem napísať!)</li><li><b>dokonavé</b>: prítomný tvar – <i>napíšem, prečítam</i></li><li><b>slovesá pohybu</b> predponou <b>po-</b>: <i>pôjdem, ponesiem, poveziem, poletím, pobežím</i>; <i>byť → budem</i></li></ul>
      <div class="box key"><b>Opakovacie slovesá</b> (-va-, -ie-): <i>chodievať, robievať, bývať</i> – vyjadrujú občasné opakovanie: <i>V lete sme chodievali k babke.</i> V zápore pri rozkaze sa používa zvyčajne <b>nedokonavý</b> vid: <i>Nerob to! Nezabúdaj!</i>; dokonavý pri varovaní: <i>Nespadni! Nezabudni!</i></div>` },
    { h: 'Rozkazovací a podmieňovací spôsob', html: `
      <p><b>Rozkazovací spôsob</b> sa tvorí z kmeňa 3. os. pl prítomného času: <i>robia → rob!, robme!, robte!</i>; <i>čítajú → čítaj!, čítajme!, čítajte!</i>; <i>píšu → píš!, píšme!, píšte!</i>; <i>pracujú → pracuj!</i>; <i>spia → spi!, spime!</i>. Nepravidelné: <b>byť → buď, buďme, buďte; ísť → choď, poďme (!), choďte; jesť → jedz, jedzte; vedieť → vedz; vidieť → viď; stáť → stoj</b>. Pre 3. osobu: <i><b>nech</b> príde, nech sa páči</i>.</p>
      <p><b>Podmieňovací spôsob (kondicionál)</b> = l-ové príčastie + <b>by</b> + tvary <i>byť</i>:</p>
      <table class="tbl"><tr><th></th><th>prítomný (reálna / nereálna podmienka v prítomnosti a budúcnosti)</th><th>minulý (nesplnená podmienka v minulosti)</th></tr>
      <tr><td class="k">ja</td><td>robil(a) by som</td><td>bol(a) by som robil(a)</td></tr>
      <tr><td class="k">ty</td><td>robil(a) by si</td><td>bol(a) by si robil(a)</td></tr>
      <tr><td class="k">on/ona</td><td>robil(a) by</td><td>bol(a) by robil(a)</td></tr>
      <tr><td class="k">my</td><td>robili by sme</td><td>boli by sme robili</td></tr>
      <tr><td class="k">vy</td><td>robili by ste</td><td>boli by ste robili</td></tr>
      <tr><td class="k">oni</td><td>robili by</td><td>boli by robili</td></tr></table>
      <ul><li><i>Keby som mal čas, išiel by som s vami.</i> (teraz nemám – nereálne v prítomnosti)</li><li><i>Keby som bol vedel, bol by som prišiel.</i> (vtedy som nevedel – nesplnené v minulosti; hovorovo aj <i>Keby som vedel, prišiel by som.</i>)</li><li><b>Zdvorilosť</b>: <i>Mohli by ste mi pomôcť? Chcel(a) by som… Bol by som rád, keby…</i></li><li><b>aby</b> + l-ové príčastie (žiadosť, účel): <i>Chcem, aby si prišiel.</i> (nie *aby si prídeš) <i>Učím sa, aby som zložil skúšku.</i></li></ul>
      <div class="box warn">Spisovne: <b>by sme</b> (nie *bysme), <b>keby som</b> (spojka „keby“ píšeme spolu, „by som“ osobitne), <b>aby ste</b>. Spojenie <b>keby</b> + <b>by</b> nie je pleonazmus: <i>Keby som vedel, povedal by som ti.</i></div>` },
    { h: 'Slovesný rod (pasívum), príčastia a prechodník', html: `
      <p><b>Činný rod</b> – podmet je pôvodca deja: <i>Hviezdoslav napísal Hájnikovu ženu.</i> <b>Trpný rod</b> – podmet je zasiahnutý dejom:</p>
      <ul><li><b>opisné pasívum</b>: <i>byť + trpné príčastie</i> (-ný, -ený, -tý): <i>Hájnikova žena bola napísaná v roku 1884.</i> Príčastie sa zhoduje s podmetom: <i>dom bol postavený, budova bola postavená, mosty boli postavené</i>. Pôvodcu možno vyjadriť inštrumentálom (<i>napísaná Hviezdoslavom</i>), ale znie to ťažkopádne.</li>
      <li><b>zvratné pasívum</b> (bežnejšie): <i>sloveso + sa</i>: <i>Most sa stavia. Lístky sa predávajú pri vchode. Tu sa nefajčí.</i></li></ul>
      <p>V slovenčine je pasívum <b>menej časté</b> ako v angličtine; prirodzenejší býva činný rod s nevyjadreným podmetom: <i>Most postavili v roku 2005.</i> (namiesto <i>Most bol postavený…</i>). Opisné pasívum patrí do <b>odborného a administratívneho štýlu</b>.</p>
      <table class="tbl"><tr><th>Tvar</th><th>Tvorenie</th><th>Príklad</th></tr>
      <tr><td class="k">činné príčastie prítomné</td><td>3. os. pl + -ci</td><td>píšu → <b>píšuci</b>, robia → <b>robiaci</b>, pracujúci, cestujúci</td></tr>
      <tr><td class="k">činné príčastie minulé</td><td>-vší (knižné)</td><td>zvíťaziť → zvíťazivší, prísť → prišedší (zastarané)</td></tr>
      <tr><td class="k">trpné príčastie</td><td>-ný, -ený, -tý</td><td>napísaný, urobený, zabitý, umytý, prijatý</td></tr>
      <tr><td class="k">l-ové príčastie</td><td>-l</td><td>písal, niesol, mohol</td></tr>
      <tr><td class="k">prechodník (knižný)</td><td>3. os. pl + -c / -uc / -iac</td><td>píšuc, idúc, robiac, urobiac – <i>Idúc domov, stretol som ho.</i></td></tr></table>
      <div class="box tip">Prechodník a činné minulé príčastie patria do <b>knižného štýlu</b> – vo vlastnej eseji ich používaj striedmo; v literárnych textoch (Hviezdoslav, Kukučín) ich však nájdeš často.</div>` },
    { h: 'Typické chyby a bohemizmy', html: `
      <ul><li><i>je treba</i> → <b>treba</b> (<i>Treba to urobiť.</i>)</li><li><i>prevádzať opravy</i> → <b>vykonávať</b> opravy</li><li><i>obdŕžať</i> → <b>dostať</b>; <i>poriadať</i> → <b>usporiadať, organizovať</b></li><li><i>chovať sa</i> → <b>správať sa</b></li><li><i>dať si záležať</i> – spisovné; <i>dbať o</i> → <b>dbať na</b></li><li><i>zúčastniť sa</i> + <b>na</b> čom alebo G (<i>zúčastniť sa na konferencii / konferencie</i>)</li><li><i>vyhovieť</i> komu × <i>vyhovovať</i> čomu; <i>vyplývať z</i>; <i>zabudnúť na</i></li><li><i>bysme, by sme sa bol</i> – nespisovné; správne: <i>by sme, boli by sme sa</i></li><li>pomocné sloveso <i>som</i> v 1. osobe minulého času <b>nemožno vynechať</b>: <i>Včera <b>som</b> bol doma.</i> (nie *Včera bol doma, ak ide o mňa)</li></ul>` }
  ],
  vocab: [
    ['#Terminológia'], ['sloveso (verbum)', 'verb'], ['časovanie (konjugácia)', 'conjugation'], ['osoba', 'person'], ['číslo', 'number'], ['čas', 'tense'], ['prítomný / minulý / budúci čas', 'present / past / future tense'], ['predminulý čas', 'pluperfect'], ['spôsob', 'mood'], ['oznamovací / rozkazovací / podmieňovací spôsob', 'indicative / imperative / conditional'], ['slovesný rod', 'voice'], ['činný / trpný rod', 'active / passive voice'], ['vid', 'aspect'], ['dokonavý / nedokonavý vid', 'perfective / imperfective aspect'], ['vidová dvojica', 'aspectual pair'], ['neurčitok (infinitív)', 'infinitive'], ['príčastie', 'participle'], ['prechodník', 'transgressive (adverbial participle)'], ['zvratné sloveso', 'reflexive verb'], ['prechodné / neprechodné sloveso', 'transitive / intransitive verb'], ['modálne sloveso', 'modal verb'], ['pomocné sloveso', 'auxiliary verb'], ['neosobné sloveso', 'impersonal verb'], ['opakovacie sloveso', 'iterative verb'], ['l-ové príčastie', 'l-participle']
  ],
  errors: [
    ['Je treba sa na to pripraviť.', 'Treba sa na to pripraviť.', '„je treba“ je bohemizmus.'],
    ['Zajtra budem napísať esej.', 'Zajtra napíšem esej. / Zajtra budem písať esej.', 'Budúci čas dokonavých slovies sa netvorí s „budem“.'],
    ['Keby som mal čas, išiel bysme s vami.', 'Keby sme mali čas, išli by sme s vami.', 'Spisovne „by sme“; zhoda osôb.'],
    ['Chcem, aby si prídeš včas.', 'Chcem, aby si prišiel včas.', 'aby + l-ové príčastie.'],
    ['Iď domov!', 'Choď domov!', 'Rozkazovací spôsob od ísť: choď.'],
    ['Jedzi pomalšie!', 'Jedz pomalšie!', 'jesť → jedz.'],
    ['Firma prevádza opravy počítačov.', 'Firma vykonáva opravy počítačov.', 'prevádzať v tomto význame je bohemizmus.'],
    ['Most bol postavený v roku 2005 firmou Doprastav.', 'Most postavila v roku 2005 firma Doprastav.', 'Opisné pasívum s pôvodcom znie ťažkopádne; prirodzenejší je činný rod.'],
    ['Každý deň si prečítam noviny.', 'Každý deň si čítam noviny.', 'Zvyk / opakovanie → nedokonavý vid.'],
    ['Keď som prišiel, napísala list.', 'Keď som prišiel, písala list.', 'Dej v priebehu (v čase iného deja) → nedokonavý vid.'],
    ['Dostal som list a obdržal som aj balík.', 'Dostal som list aj balík.', '„obdŕžať“ je bohemizmus.'],
    ['Keby som to bol vedel, bol by som ti zavolal.', 'Keby som to bol vedel, bol by som ti zavolal.', 'Veta je správna – minulý kondicionál.']
  ],
  fill: [
    ['Každý deň ___ (čítať) noviny.', 'čítam', 'zvyk → nedokonavý'],
    ['Zajtra ti ten článok ___ (prečítať – budúci).', 'prečítam', 'dokonavý → prítomný tvar = budúcnosť'],
    ['Budúci rok ___ (ísť – ja) študovať do Prahy.', 'pôjdem', 'sloveso pohybu: po-'],
    ['Keby som ___ (mať) viac času, cestoval by som.', 'mal|mala', 'kondicionál'],
    ['___ (byť – rozkaz, ty) trpezlivý!', 'Buď', ''],
    ['___ (ísť – rozkaz, my) domov!', 'Poďme', 'ísť → poďme'],
    ['Chcem, aby ste ___ (prísť) zajtra.', 'prišli', ''],
    ['Tá kniha ___ (byť) napísaná v roku 1884.', 'bola', 'opisné pasívum'],
    ['Lístky ___ (predávať – zvratné pasívum) pri vchode.', 'sa predávajú', ''],
    ['Oni ___ (vedieť) po slovensky.', 'vedia', ''],
    ['Deti ___ (jesť) obed.', 'jedia', ''],
    ['___ (Mohli) by ste mi pomôcť?', 'Mohli', 'zdvorilosť'],
    ['Keď som prišiel, ___ (ona – písať/napísať) list.', 'písala', 'priebeh'],
    ['Včera ___ (ja – niesť) ťažkú tašku.', 'som niesol|som niesla', 'min. čas'],
    ['Treba to ___ (urobiť) hneď.', 'urobiť', 'treba + infinitív']
  ],
  quiz: [
    ['Ktorá kategória NIE JE slovesná?', ['vid', 'spôsob', 'pád', 'rod'], 2],
    ['Dokonavé sloveso v prítomnom tvare vyjadruje:', ['prítomnosť', 'minulosť', 'budúcnosť', 'zvyk'], 2],
    ['Vidová dvojica k „brať“:', ['nabrať', 'vziať', 'zobrať si', 'brávať'], 1],
    ['Budúci čas od „písať“:', ['napíšem', 'budem písať', 'budem napísať', 'pôjdem písať'], 1],
    ['Rozkazovací spôsob od „jesť“ (ty):', ['jedi', 'jedz', 'jež', 'jes'], 1],
    ['Minulý kondicionál:', ['robil by som', 'bol by som robil', 'budem robiť', 'robím'], 1],
    ['Zvratné pasívum:', ['Dom bol postavený.', 'Dom sa stavia.', 'Postavili dom.', 'Stavia dom.'], 1],
    ['Prechodník:', ['píšuci', 'písaný', 'píšuc', 'písal'], 2],
    ['3. os. pl od „vedieť“:', ['vedú', 'vedia', 'vieja', 'vedejú'], 1],
    ['Bohemizmus:', ['treba', 'je treba', 'potrebné', 'nutné'], 1],
    ['„Chcem, aby si ___.“', ['prídeš', 'prišiel', 'prísť', 'príde'], 1],
    ['Obojvidové sloveso:', ['organizovať', 'písať', 'kúpiť', 'prísť'], 0],
    ['Opakovacie sloveso:', ['chodiť', 'chodievať', 'prísť', 'odísť'], 1],
    ['Spisovný tvar:', ['bysme', 'by sme', 'bysme sa', 'by smy'], 1]
  ],
  speaking: [
    ['Vymenujte a vysvetlite slovesné kategórie.', 'Sloveso má kategóriu <b>osoby</b> (1., 2., 3.) a <b>čísla</b> (jednotné, množné), <b>času</b> (prítomný, minulý, budúci, knižne predminulý), <b>spôsobu</b> (oznamovací – konštatuje dej, rozkazovací – výzva, podmieňovací – dej podmienený alebo želaný, v prítomnom i minulom tvare), <b>slovesného rodu</b> (činný – podmet je pôvodca deja, trpný – podmet je zasiahnutý; opisné pasívum s príčastím a zvratné so „sa“) a <b>vidu</b> (dokonavý – ukončený dej s výsledkom, nemá prítomný čas; nedokonavý – priebeh, opakovanie). Neurčité tvary sú neurčitok, príčastia a prechodník.'],
    ['Vysvetlite rozdiel medzi dokonavým a nedokonavým videm a uveďte, ako sa tvorí budúci čas.', '<b>Nedokonavý vid</b> vyjadruje dej v priebehu, opakovaný alebo zvyk (<i>čítam noviny každý deň</i>), <b>dokonavý</b> dej ukončený, s výsledkom (<i>prečítal som článok</i>). Dokonavé slovesá nemajú prítomný čas – ich prítomný tvar vyjadruje budúcnosť (<i>zajtra prečítam</i>). Budúci čas nedokonavých slovies tvoríme pomocou <i>budem</i> + neurčitok (<i>budem čítať</i>), slovesá pohybu predponou po- (<i>pôjdem, ponesiem</i>). Vidové dvojice vznikajú predponou (písať – napísať), príponou (kúpiť – kupovať) alebo supletívne (brať – vziať).']
  ],
  summary: ['Kategórie: osoba, číslo, čas, spôsob, rod, vid; neurčité tvary: neurčitok, príčastia, prechodník.', 'Typy časovania: -á- (chytám), -ie- (rozumiem), -í- (robím), -e- (nesiem, beriem, píšem), -uje- (pracujem), -ne- (chudnem); nepravidelné byť, ísť, jesť, vedieť, chcieť, vziať.', 'Vid: nedokonavý (priebeh, zvyk) × dokonavý (výsledok; prítomný tvar = budúcnosť); budem + nedok.; pôjdem, ponesiem.', 'Rozkaz: rob, čítaj, píš; buď, choď/poďme, jedz, vedz; nech + 3. os.', 'Kondicionál: robil by som / bol by som robil; keby, aby + l-ové príčastie; by sme.', 'Pasívum: bol postavený / stavia sa – v slovenčine skôr činný rod; bohemizmy: je treba, prevádzať, obdŕžať, chovať sa.']
});
