COURSE.add({
  id: 'g10',
  thesis: 'Zásady ortografie a interpunkcie.',
  intro: `<p>Pravopis je v písomnej časti skúšky „neviditeľný“ hodnotiteľ – každá chyba v <b>i/y</b>, <b>dĺžke</b>, <b>veľkom písmene</b> alebo <b>čiarke</b> znižuje dojem z textu. Slovenský pravopis stojí na štyroch princípoch a jeho normu kodifikujú <b>Pravidlá slovenského pravopisu</b> (JÚĽŠ SAV, 4. vyd. 2013). Lekcia prechádza celý systém: princípy, i/y a vybrané slová, ä, ô, dvojhlásky, rytmické krátenie, veľké písmená, písanie spolu a osobitne, s/z a interpunkciu.</p>`,
  goals: ['vymenovať princípy slovenského pravopisu s príkladmi', 'bezpečne písať i/y po mäkkých, tvrdých a obojakých spoluhláskach (vybrané slová)', 'uplatniť pravidlo o rytmickom krátení a poznať jeho výnimky', 'správne písať veľké písmená a slová spolu/osobitne', 'správne používať čiarku, úvodzovky, pomlčku a spojovník'],
  lecture: [
    { h: 'Princípy slovenského pravopisu', html: `
      <table class="tbl"><tr><th>Princíp</th><th>Podstata</th><th>Príklady</th></tr>
      <tr><td class="k">fonetický (výslovnostný)</td><td>píšeme tak, ako vyslovujeme</td><td>mama, voda, sestra, kniha</td></tr>
      <tr><td class="k">morfologický (etymologický)</td><td>zachovávame podobu morfémy, hoci sa výslovnosť mení (spodobovanie)</td><td>dub [dup], vták [fták], knižka [kňiška], sladký [slatkí]</td></tr>
      <tr><td class="k">gramatický</td><td>písanie závisí od gramatického tvaru</td><td>chlapi × duby (N pl), pekní chlapci × pekné domy, ženy robili</td></tr>
      <tr><td class="k">historický (tradičný)</td><td>zachovávame pôvodné rozlíšenie, ktoré sa vo výslovnosti stratilo</td><td>i/y po obojakých spoluhláskach (byť × biť), ä (mäso)</td></tr></table>
      <p>K tomu pristupuje <b>rytmický zákon</b> (pravidlo o rytmickom krátení), ktorý je osobitosťou spisovnej slovenčiny.</p>
      <div class="box cmp"><b>Abeceda</b> má 46 písmen vrátane <b>ä, ô, ĺ, ŕ, ľ, dz, dž, ch</b>. Písmená <i>i</i> a <i>y</i> sa vyslovujú rovnako [i]; rozdiel sa prejaví len v mäkčení d, t, n, l: <i>ti</i> [ťi] × <i>ty</i> [ti]. Pomôcka pre Ukrajinca: tam, kde ukrajinčina má po spoluhláske <i>и</i> zo starého <i>ы</i>, slovenčina má často <i>y</i>: <i>бути – byť, мило – mydlo, риба – ryba, син – syn, сир – syr, ви – vy, ми – my</i> (ukrajinské <i>і</i> naopak zväčša zodpovedá slovenskému <i>i</i>).</div>` },
    { h: 'i/y po tvrdých, mäkkých a obojakých spoluhláskach', html: `
      <table class="tbl"><tr><th>Spoluhlásky</th><th>Píšeme</th><th>Príklady</th><th>Pozor</th></tr>
      <tr><td class="k">tvrdé: d, t, n, l, g, h, ch, k</td><td><b>y, ý</b></td><td>dym, ty, nylon, lyže, hýbať, chyba, kyslík, tvrdý</td><td>v cudzích slovách <b>ki, gi, hi, chi</b>: <i>kino, gitara, história, chémia</i></td></tr>
      <tr><td class="k">mäkké: ď, ť, ň, ľ, c, dz, č, dž, š, ž, j</td><td><b>i, í</b></td><td>čistý, žiť, šiť, cibuľa, číslo</td><td>v cudzích slovách <b>cy</b>: <i>cyklus, cyklista, cylinder, Cyprus, cynik</i></td></tr>
      <tr><td class="k">obojaké: b, m, p, r, s, v, z, (f)</td><td><b>i aj y</b></td><td>biť × byť, mi × my, vila × vy</td><td>y/ý len vo <b>vybraných slovách</b>, príbuzných slovách a gramatických tvaroch</td></tr></table>
      <p>Po <b>d, t, n, l</b> vyjadruje písmeno <b>i/í, e, ie</b> zároveň mäkkú výslovnosť: <i>deti, ticho, nič, list</i> [ďeťi, ťicho, ňič, ľist]. V <b>cudzích slovách</b> sa tieto skupiny vyslovujú tvrdo: <i>diéta, titul, nikotín, limit, demokracia, telefón</i>.</p>
      <h4>i/y v koncovkách (gramatický princíp)</h4><ul>
      <li><b>N pl mužských životných</b>: -i, -ia, -ovia → <i>chlapi, robotníci, páni, susedia, hrdinovia</i>; <b>neživotných</b> -y, -e → <i>duby, stromy, stroje</i>. Zvieratá v pl ako neživotné: <i>psy, vlky, voly</i>.</li>
      <li><b>Prídavné mená</b>: pekný × cudzí; N pl m. živ. <b>-í</b> (<i>pekní, mladí, dobrí chlapci</i>) × <b>-é</b> (<i>pekné domy, ženy</i>).</li>
      <li><b>l-ové príčastie v pl</b> má vždy <b>-li</b>: <i>chlapci robili, ženy písali, stromy rástli</i>.</li>
      <li><b>I pl</b> <i>-mi</i>: <i>s chlapmi, so ženami, s nimi, tými, mojimi</i>.</li></ul>` },
    { h: 'Vybrané slová', html: `
      <p>Po obojakých spoluhláskach píšeme <b>y/ý</b> vo <b>vybraných slovách</b> a v slovách s nimi <b>príbuzných</b> (<i>byt → bytový, obyvateľstvo</i>); inak <b>i/í</b>.</p>
      <table class="tbl"><tr><th>po</th><th>vybrané slová</th></tr>
      <tr><td class="k">b</td><td>by, aby, keby, byť (existovať), bytosť, bydlisko, bývať, byt, nábytok, dobytok, obyvateľ, bystrý, bylina, býk, Bytča, kobyla, úbytok, prebytok</td></tr>
      <tr><td class="k">m</td><td>my, mykať, mýliť sa, hmyz, myš, hlemýžď, mydlo, myť (umývať), mýto, mýtnik, myslieť, myseľ, mys, priemysel, Myjava, smykať sa</td></tr>
      <tr><td class="k">p</td><td>pýcha, pýtať (sa), pykať, pysk, kopyto, slepýš, pyl, pýr, prepych, pytliak</td></tr>
      <tr><td class="k">r</td><td>ryba, rybník, ryť, rýpať, rýľ, rýchly, rýchlik, rytier, ryža, hrýzť, kryť, skryť, strýko, bryndza, koryto, korytnačka, rys, Rysy, rýdzi, ryčať, ryšavý, rým</td></tr>
      <tr><td class="k">s</td><td>syn, sýty, sýtiť, syr, sypať, sychravý, syčať, sykať, syseľ, sýkorka</td></tr>
      <tr><td class="k">v</td><td>vy, vykať, vysoký, výskať, vyť, výr, vydra, vyžla, výsosť, zvyk, zvyknúť; <b>predpona vy-/vý-</b> (vybehnúť, výlet, výsledok, vyhovieť)</td></tr>
      <tr><td class="k">z</td><td>jazyk, nazývať (sa), ozývať sa, prizývať, vyzývať, vzývať</td></tr></table>
      <div class="box warn"><b>Dvojice, ktoré treba rozlišovať:</b><br>
      <b>byť</b> (existovať) × <b>biť</b> (udierať) · <b>bystrý</b> × <b>bistro</b> · <b>my</b> (zámeno) × <b>mi</b> (= mne) · <b>mýliť sa</b> × <b>milý</b> · <b>myseľ</b> × <b>misa</b> · <b>pyl</b> × <b>pil</b> (od piť) · <b>rys</b> (zviera) × <b>ris</b> (papiera) · <b>syr</b> × <b>sirota</b> · <b>výr</b> (sova) × <b>vír</b> (vody) · <b>vysoký</b> × <b>visieť</b> · <b>nazývať</b> × <b>zívať</b> (od únavy) · <b>bylina</b> × <b>bilancia</b> · <b>býk</b> × <b>bicykel</b></div>
      <p>Slovo <b>viac</b> nemá predponu vy- – píše sa s <i>i</i>. Aj <b>visieť, víno, vietor, vidieť, víťaz</b> píšeme s i.</p>` },
    { h: 'ä, ô, dvojhlásky; rytmické krátenie', html: `
      <ul><li><b>ä</b> sa píše len po <b>perných spoluhláskach b, m, p, v</b>: <i>mäso, päť, väčší, mäkký, pamäť, žriebä, holúbä, deväť</i>; po iných spoluhláskach <i>a</i>: <i>dievča, mláďa, kura</i>. Vo výslovnosti sa ä dnes bežne vyslovuje ako [e].</li>
      <li><b>ô</b> je dvojhláska [uo] – len v domácich slovách, často striedaním s o: <i>stôl – stola, kôň – koňa, môj – moja, vôňa, dôvod, pôjdem, dôležitý</i>.</li>
      <li>Dvojhlásky <b>ia, ie, iu, ô</b> sa počítajú ako <b>dlhé</b> slabiky: <i>žiak, biely, cudziu, kôň</i>.</li></ul>
      <h4>Pravidlo o rytmickom krátení</h4>
      <p>V spisovnej slovenčine nemôžu v jednom slove nasledovať <b>dve dlhé slabiky za sebou</b> – druhá sa skracuje: <i>krásny</i> (nie *krásný), <i>múdry, biely</i>; <i>píšu</i> (× <i>nesú</i>); <i>lúkam</i> (× <i>ženám</i>); <i>miestam</i> (× <i>mestám</i>); <i>čítam</i> (× <i>volám</i>).</p>
      <div class="box key"><b>Hlavné výnimky:</b><br>
      1. 3. os. pl slovies typu robiť: <i>chvália, súdia, kúpia, vrátia</i><br>
      2. privlastňovacie prídavné mená typu páví: <i>páví, vtáčí</i><br>
      3. G pl podstatných mien ženského rodu na -í: <i>piesní, básní</i><br>
      Ďalšie, menej časté výnimky uvádzajú Pravidlá slovenského pravopisu; pri neistote over tvar v Krátkom slovníku slovenského jazyka (slovnik.juls.savba.sk).</div>` },
    { h: 'Veľké písmená', html: `
      <table class="tbl"><tr><th>Pravidlo</th><th>Príklady</th></tr>
      <tr><td class="k">začiatok vety, priama reč</td><td>Povedal: „Prídem zajtra.“</td></tr>
      <tr><td class="k">mená osôb, zvierat, prezývky</td><td>Ľudovít Štúr, Karol Kuzmány, pes Dunčo, Jánošík</td></tr>
      <tr><td class="k">zemepisné názvy – jednoslovné aj viacslovné, všetky slová okrem všeobecných podstatných mien a predložiek</td><td>Slovensko, Vysoké Tatry, Malé Karpaty, Dunaj, Banská Bystrica, Nové Mesto nad Váhom, Spišská Nová Ves</td></tr>
      <tr><td class="k">ulice, námestia – prvé slovo veľké</td><td>Štúrova ulica, Hlavná ulica, Námestie slobody, Hviezdoslavovo námestie</td></tr>
      <tr><td class="k">štáty a inštitúcie – prvé slovo (a vlastné mená)</td><td>Slovenská republika, Národná rada Slovenskej republiky, Univerzita Komenského v Bratislave, Ministerstvo zahraničných vecí a európskych záležitostí SR, Matica slovenská</td></tr>
      <tr><td class="k">názvy diel, novín – prvé slovo</td><td>Hájnikova žena, Krvavé sonety, Živý bič, Slovenské pohľady, Sme</td></tr>
      <tr><td class="k">sviatky, historické udalosti</td><td>Vianoce, Veľká noc, Nový rok (sviatok) × nový rok (obdobie), Slovenské národné povstanie, Nežná revolúcia, Deň ústavy</td></tr>
      <tr><td class="k">obyvateľské mená × prídavné mená</td><td>Slovák, Ukrajinec, Bratislavčan × slovenský, ukrajinský, bratislavský; po slovensky</td></tr>
      <tr><td class="k">privlastňovacie prídavné mená × vzťahové</td><td>Štúrov, Hviezdoslavova (ulica) × štúrovský, hviezdoslavovský</td></tr>
      <tr><td class="k">zdvorilostné zámená v listoch</td><td>Ďakujem Vám za Váš list. (v osobnom a úradnom liste)</td></tr></table>
      <p><b>Malým</b> píšeme: dni, mesiace (<i>pondelok, máj</i>), názvy národov ako prídavné mená, tituly (<i>pán profesor, prof. Novák</i>), historické obdobia (<i>stredovek, renesancia, romantizmus</i>), náboženstvá a smery (<i>katolík, štúrovci</i>).</p>` },
    { h: 'Písanie spolu a osobitne; s/z; spojovník a pomlčka', html: `
      <table class="tbl"><tr><th>Spolu</th><th>Osobitne</th></tr>
      <tr><td>zápor so slovesami: <i>nemám, neviem, nebol</i></td><td><b>nie je, nie sú</b>; zápor pri prídavných menách a príslovkách v protiklade: <i>nie dobrý, ale výborný</i></td></tr>
      <tr><td>spojky <i>aby, keby, akoby, pretože, keďže, nakoľko</i></td><td><i>by som, by sme, by ste</i></td></tr>
      <tr><td>zložené príslovky: <i>naozaj, nakoniec, zrazu, potom, dohromady, navzájom, napríklad, naspamäť, zvonku, dovidenia (pozdrav)</i></td><td>predložkové spojenia: <i>po slovensky, na rozdiel od, z času na čas, bez toho, na zdravie</i></td></tr>
      <tr><td>násobné číslovky: <i>dvakrát, stokrát, mnohokrát</i></td><td><i>prvý raz, posledný raz</i></td></tr>
      <tr><td>zložené základné číslovky: <i>dvadsaťpäť</i></td><td>zložené radové: <i>dvadsiaty piaty</i></td></tr>
      <tr><td><i>takisto (= tiež), takzvaný, sčasti, vôbec, nanajvýš, popri</i></td><td><i>tak isto (= rovnako isto), z časti (z určitej časti)</i></td></tr></table>
      <p><b>Predpony s-/z-</b> sa píšu podľa výslovnosti: <b>s-</b> pred bezznelými spoluhláskami (<i>skontrolovať, spojiť, schovať, stratiť, sčítať</i>), <b>z-</b> pred znelými spoluhláskami a samohláskami (<i>zbaviť, zjednotiť, zmeniť, zobrať, zísť</i>). Predložka <b>s</b> + I (<i>s mamou</i>) × <b>z</b> + G (<i>z mesta</i>).</p>
      <p><b>Spojovník (-)</b> – bez medzier: <i>slovensko-ukrajinský slovník, Rakúsko-Uhorsko, e-mail, 20-ročný, 5-krát</i>; delenie slov na konci riadka.<br>
      <b>Pomlčka (–)</b> – s medzerami vo vete: <i>Prišiel – ako vždy – neskoro.</i>; medzi číslami a jednoslovnými názvami vo význame „až, do“ bez medzier: <i>1918–1938, Bratislava–Viedeň</i>; ak je niektorý člen viacslovný, s medzerami: <i>1. 9. – 30. 6.</i></p>
      <p><b>Medzery</b>: <i>21 %</i>, <i>15 °C</i>, <i>5 km</i>, <i>10 €</i>, <i>§ 5</i>; ale <i>21-percentný</i>, <i>20 %-ný</i> je nesprávne. Dátum: <i>13. 12. 2026</i>. Skratky: <i>napr., atď., tzv., t. j., resp., s. r. o.</i> – pred <i>atď.</i> a <i>a pod.</i> čiarku nepíšeme.</p>` },
    { h: 'Interpunkcia: čiarka', html: `
      <table class="tbl"><tr><th>Čiarku píšeme</th><th>Príklad</th></tr>
      <tr><td class="k">medzi vedľajšou a hlavnou vetou (vždy)</td><td>Viem, že prídeš. Kniha, ktorú čítam, je dobrá.</td></tr>
      <tr><td class="k">medzi hlavnými vetami bez spojky alebo so spojkami ale, no, však, lenže, preto, veď, totiž, a preto, a tak, a predsa</td><td>Pršalo, ostali sme doma. Chcel prísť, ale ochorel. Pršalo, a preto sme ostali doma.</td></tr>
      <tr><td class="k">medzi viacnásobnými vetnými členmi bez spojky</td><td>Kúpil chlieb, maslo a mlieko.</td></tr>
      <tr><td class="k">pred opakovanou alebo dvojčlennou spojkou</td><td>aj …, aj …; ani …, ani …; buď …, alebo …; nielen …, ale aj …; jednak …, jednak …</td></tr>
      <tr><td class="k">pri oslovení, citosloviciach a vsuvkách</td><td>Peter, poď sem. Ach, to je krásne! Bol to, myslím, dobrý nápad.</td></tr>
      <tr><td class="k">pri voľnom prívlastku a prístavku</td><td>Ľudovít Štúr, kodifikátor spisovnej slovenčiny, sa narodil v Uhrovci. Študenti, unavení po skúške, odišli domov.</td></tr>
      <tr><td class="k">pri pripájacom a vysvetľovacom člene (a to, najmä, hlavne, napríklad, čiže, teda)</td><td>Píše o všetkom, najmä o politike. Prišli viacerí, napríklad Peter.</td></tr>
      <tr><td class="k">pri porovnaní viet so spojkou ako, než</td><td>Je to ťažšie, ako som si myslel.</td></tr></table>
      <table class="tbl"><tr><th>Čiarku nepíšeme</th><th>Príklad</th></tr>
      <tr><td class="k">pred zlučovacími a vylučovacími spojkami a, i, aj, ani, alebo, či (medzi členmi aj vetami)</td><td>Svieti slnko a vtáci spievajú. Zavolaj alebo napíš.</td></tr>
      <tr><td class="k">pri porovnaní vetných členov (ako, než)</td><td>Je vyšší ako ja. Radšej čaj než kávu.</td></tr>
      <tr><td class="k">pri „ako“ vo význame „v úlohe“</td><td>Pracuje ako učiteľ.</td></tr>
      <tr><td class="k">pred atď., a pod.; za časticami na začiatku vety</td><td>jablká, hrušky atď. · Asi príde.</td></tr>
      <tr><td class="k">medzi miestom a dátumom v liste</td><td>Bratislava 13. decembra 2026 / V Bratislave 13. 12. 2026</td></tr></table>
      <div class="box warn">Pri „<b>a</b>“ za ukončenou vloženou vedľajšou vetou čiarka <b>je</b>: <i>Povedal, že príde, a odišiel.</i> Pri spojení „<b>a keď, a ak, a ktorý</b>“ (vedľajšia veta sa začína za „a“): <i>Prišiel neskoro a keď ho videla, rozplakala sa.</i> – čiarka pred „a“ nie je, za vedľajšou vetou áno.</div>` },
    { h: 'Úvodzovky, priama reč, ostatné znamienka', html: `
      <ul><li><b>Úvodzovky</b> v slovenčine: <b>„dole a hore“</b> („…“); vnútorné ‚…‘ alebo »…«. Nie "…" (anglické).</li>
      <li><b>Priama reč</b>:<br><i>Povedal: „Prídem zajtra.“</i> (uvádzacia veta pred – dvojbodka, veľké písmeno)<br><i>„Prídem zajtra,“ povedal.</i> (uvádzacia veta za – čiarka vnútri úvodzoviek, uvádzacia veta malým)<br><i>„Prídeš?“ spýtal sa.</i> · <i>„Prídem,“ povedal, „ale neskôr.“</i></li>
      <li><b>Názvy diel</b> sa v texte nemusia dávať do úvodzoviek, ale odporúča sa to alebo kurzíva: <i>Hviezdoslavova „Hájnikova žena“</i>.</li>
      <li><b>Dvojbodka</b> pred vymenovaním, vysvetlením a priamou rečou; <b>bodkočiarka</b> medzi voľnejšie spojenými vetami; <b>tri bodky</b> pri nedokončenej výpovedi (bez medzery za slovom: <i>Keby som vedel…</i>).</li>
      <li>V liste: za oslovením čiarka alebo výkričník: <i>Vážená pani profesorka,</i> a text pokračuje na novom riadku (po čiarke malým písmenom).</li></ul>
      <div class="box tip"><b>Najčastejšie bohemizmy a nespisovné tvary v písomnej práci:</b> je treba → treba · naviac → navyše · zrovna → práve · taktiež → tiež · doposiaľ → doteraz · ohľadne → pokiaľ ide o · behom → počas · kľudný → pokojný · chovať sa → správať sa · obdŕžať → dostať · poriadať → usporiadať · prevádzať → vykonávať · dôjsť k záveru → dospieť k záveru · nakoľko (= pretože) → keďže · pokiaľ (= ak) → ak</div>` }
  ],
  vocab: [
    ['#Terminológia'], ['pravopis (ortografia)', 'spelling, orthography'], ['interpunkcia', 'punctuation'], ['interpunkčné znamienko', 'punctuation mark'], ['čiarka', 'comma'], ['bodka', 'full stop'], ['bodkočiarka', 'semicolon'], ['dvojbodka', 'colon'], ['otáznik', 'question mark'], ['výkričník', 'exclamation mark'], ['úvodzovky', 'quotation marks'], ['zátvorka', 'bracket'], ['pomlčka', 'dash'], ['spojovník', 'hyphen'], ['lomka', 'slash'], ['tri bodky', 'ellipsis'], ['dĺžeň', 'acute accent (length mark)'], ['mäkčeň', 'caron (háček)'], ['vokáň', 'circumflex (on ô)'], ['dve bodky (prehláska)', 'diaeresis (on ä)'], ['vybrané slová', 'listed words (with y after ambiguous consonants)'], ['obojaká spoluhláska', 'ambiguous consonant (b, m, p, r, s, v, z)'], ['rytmické krátenie', 'rhythmic shortening'], ['dvojhláska', 'diphthong'], ['spodobovanie', 'assimilation of voicing'], ['priama reč', 'direct speech'], ['uvádzacia veta', 'reporting clause'], ['bohemizmus', 'Czech loan (non-standard)'],
    ['#Vybrané slová (výber)'], ['bystrý', 'quick-witted'], ['bylina', 'herb'], ['obyvateľ', 'inhabitant'], ['nábytok', 'furniture'], ['dobytok', 'cattle'], ['mýliť sa', 'to be mistaken'], ['hmyz', 'insect(s)'], ['hlemýžď', 'snail'], ['mýto', 'toll'], ['priemysel', 'industry'], ['pýcha', 'pride'], ['pykať', 'to atone'], ['kopyto', 'hoof'], ['slepýš', 'slow-worm'], ['pytliak', 'poacher'], ['rytier', 'knight'], ['koryto', 'trough'], ['rýdzi', 'pure, genuine'], ['strýko', 'uncle'], ['sýty', 'full (after eating)'], ['sychravý', 'damp and chilly'], ['syseľ', 'ground squirrel'], ['sýkorka', 'tit (bird)'], ['výr', 'eagle owl'], ['vydra', 'otter'], ['vyžla', 'pointer (dog)'], ['výsosť', 'sovereign territory, highness'], ['nazývať', 'to call, name'], ['vzývať', 'to invoke']
  ],
  errors: [
    ['Obyvatelia mesta bývajú v nových bitoch.', 'Obyvatelia mesta bývajú v nových bytoch.', 'byt – vybrané slovo.'],
    ['Chlapci sa hraly na dvore.', 'Chlapci sa hrali na dvore.', 'l-ové príčastie v pl vždy -li.'],
    ['Pekný chlapci prišli.', 'Pekní chlapci prišli.', 'N pl m. živ. prídavného mena -í.'],
    ['Na stene visel obraz a vysel aj kalendár.', 'Na stene visel obraz a visel aj kalendár.', 'visieť sa píše s i.'],
    ['To je krásný deň.', 'To je krásny deň.', 'Rytmické krátenie.'],
    ['Oni chvalia svojho učiteľa.', 'Oni chvália svojho učiteľa.', 'Výnimka z rytmického krátenia: 3. os. pl -ia.'],
    ['Narodil sa v Banskej bystrici.', 'Narodil sa v Banskej Bystrici.', 'Viacslovný názov mesta – všetky slová veľké.'],
    ['Býva na Štúrovej Ulici.', 'Býva na Štúrovej ulici.', 'Všeobecné podstatné meno v názve ulice malým.'],
    ['Hovorí plynule Po Slovensky.', 'Hovorí plynule po slovensky.', 'Prísl. „po slovensky“ malým a osobitne.'],
    ['To nieje pravda.', 'To nie je pravda.', '„nie je“ osobitne.'],
    ['Viem že prídeš.', 'Viem, že prídeš.', 'Vedľajšia veta – čiarka.'],
    ['Je vyšší, ako ja.', 'Je vyšší ako ja.', 'Porovnanie vetných členov – bez čiarky.'],
    ['„Prídem zajtra“, povedal.', '„Prídem zajtra,“ povedal.', 'Čiarka vnútri úvodzoviek.'],
    ['Inflácia je 3%.', 'Inflácia je 3 %.', 'Medzera pred %.'],
    ['Naviac je treba zdôrazniť, že…', 'Navyše treba zdôrazniť, že…', 'Dva bohemizmy.'],
    ['Kúpil jablká, hrušky, slivky, atď.', 'Kúpil jablká, hrušky, slivky atď.', 'Pred atď. bez čiarky.'],
    ['Musíme to zkontrolovať.', 'Musíme to skontrolovať.', 'Pred bezznelou spoluhláskou predpona s-.'],
    ['Učím sa po slovensky už dva roky.', 'Učím sa po slovensky už dva roky.', 'Veta je správna.']
  ],
  fill: [
    ['Nemám b___t v Bratislave. (i/y)', 'y', 'byt – vybrané slovo'],
    ['Na stene v___sí obraz. (i/y)', 'i', 'visieť'],
    ['Deti sa hral___ v parku. (i/y)', 'i', '-li v minulom čase'],
    ['Dobr___ študenti prišli. (í/é)', 'í', 'N pl m. živ.'],
    ['Pozor, aby si sa nem___lil! (i/y)', 'ý', 'mýliť sa'],
    ['M___ sme Slováci. (i/y)', 'y', 'zámeno my'],
    ['Dal m___ darček. (i/y)', 'i', 'mi = mne'],
    ['V lese žije r___s. (i/y)', 'y', 'rys – zviera'],
    ['Kúpil som ___ papiera. (rys/ris)', 'ris', 'ris – 500 hárkov'],
    ['Na Slovensku je veľa s___rov. (i/y)', 'y', 'syr'],
    ['Strom v___soký desať metrov. (i/y)', 'y', 'vysoký'],
    ['Ja___yk sa učím každý deň. (z/s)', 'z', 'jazyk'],
    ['Malé dieťa sa rado k___pe. (ú/u)', 'ú', 'kúpe sa'],
    ['To je krásn___ kniha. (a/á)', 'a', 'rytmické krátenie'],
    ['Oni chvál___ syna. (ia/ie)', 'ia', 'výnimka – 3. os. pl'],
    ['To ___ pravda. (nieje / nie je)', 'nie je', ''],
    ['Učiteľka povedala, že ___ (s/z)kontroluje testy.', 's', 'skontroluje'],
    ['Býva vo ___ (V/v)ysokých Tatrách.', 'V', ''],
    ['Narodil sa v ___ (Máji/máji).', 'máji', ''],
    ['„Pomôžem ti___“ povedala. (dopíš znamienko)', ',', '']
  ],
  quiz: [
    ['Ktorý princíp sa uplatňuje v slove „dub“ [dup]?', ['fonetický', 'morfologický', 'gramatický', 'historický'], 1],
    ['Gramatický princíp ilustruje:', ['chlapi × duby', 'mama', 'byť × biť', 'mäso'], 0],
    ['Obojaké spoluhlásky sú:', ['b, m, p, r, s, v, z', 'd, t, n, l', 'c, č, ž, š', 'k, g, h, ch'], 0],
    ['Ktoré slovo NIE JE vybrané slovo?', ['bylina', 'mýto', 'milý', 'sýkorka'], 2],
    ['Správne:', ['výr na strome', 'vír na strome', 'vyr na strome', 'vir na strome'], 0],
    ['ä sa píše len po:', ['b, m, p, v', 'k, g, h', 'd, t, n, l', 'každej spoluhláske'], 0],
    ['Výnimka z rytmického krátenia:', ['krásny', 'chvália', 'múdry', 'píšu'], 1],
    ['Správne:', ['Vysoké tatry', 'vysoké Tatry', 'Vysoké Tatry', 'vysoké tatry'], 2],
    ['Správne:', ['Štúrovská ulica', 'Štúrova ulica', 'štúrova ulica', 'Štúrova Ulica'], 1],
    ['Správne napísané:', ['nieje', 'nie je', 'nie-je', 'nije'], 1],
    ['Kde je čiarka zbytočná?', ['Viem, že prídeš.', 'Je vyšší, ako ja.', 'Peter, poď.', 'Chcel, ale nemohol.'], 1],
    ['Slovenské úvodzovky:', ['"…"', '„…“', '«…»', '“…”'], 1],
    ['Správny zápis:', ['21%', '21 %', '21-%', '21 percent%'], 1],
    ['Správne:', ['zkontrolovať', 'skontrolovať', 'kontrolovať sa', 'z kontrolovať'], 1],
    ['Bohemizmus:', ['navyše', 'naviac', 'práve', 'tiež'], 1],
    ['„„Prídem“, povedal.“ – chyba je v:', ['úvodzovkách', 'umiestnení čiarky', 'veľkom písmene', 'nie je chyba'], 1]
  ],
  speaking: [
    ['Vysvetlite princípy slovenského pravopisu.', 'Slovenský pravopis sa riadi štyrmi princípmi. <b>Fonetický</b> – píšeme tak, ako vyslovujeme (mama, voda). <b>Morfologický</b> – zachovávame podobu morfémy, hoci výslovnosť sa mení spodobovaním (dub [dup], knižka [kňiška]). <b>Gramatický</b> – písanie závisí od tvaru (chlapi × duby, pekní chlapci × pekné domy, ženy robili). <b>Historický</b> – zachovávame rozlíšenie, ktoré vo výslovnosti zaniklo, najmä i/y po obojakých spoluhláskach vo vybraných slovách (byť × biť) a ä. Osobitosťou je <b>rytmický zákon</b> – dve dlhé slabiky nesmú nasledovať za sebou (krásny), s výnimkami ako chvália, páví, piesní. Normu kodifikujú Pravidlá slovenského pravopisu (2013).'],
    ['Kedy píšeme čiarku a kedy nie?', 'Čiarku píšeme vždy medzi hlavnou a <b>vedľajšou vetou</b>, medzi hlavnými vetami bez spojky alebo so spojkami s iným ako zlučovacím či vylučovacím vzťahom (ale, no, však, preto, veď), medzi <b>viacnásobnými členmi</b> bez spojky, pred druhou časťou dvojčlenných spojok (nielen – ale aj, buď – alebo), pri <b>oslovení</b>, citosloviciach, vsuvkách, prístavku a voľnom prívlastku. Nepíšeme ju pred zlučovacími a vylučovacími spojkami a, i, aj, ani, alebo, pri porovnaní vetných členov (vyšší ako ja), pred atď. Výnimkou je „a“ za ukončenou vloženou vedľajšou vetou a spojenia a preto, a to, a predsa.']
  ],
  summary: ['Princípy: fonetický, morfologický, gramatický, historický + rytmický zákon.', 'i/y: po tvrdých y (okrem ki, gi, hi, chi v cudzích slovách), po mäkkých i (okrem cy-), po obojakých podľa vybraných slov; -li v min. čase vždy i.', 'ä len po b, m, p, v; ô len v domácich slovách; rytmické krátenie – výnimky chvália, páví, piesní.', 'Veľké písmená: viacslovné zemepisné názvy všetky slová (Vysoké Tatry), inštitúcie a diela prvé slovo, Štúrov × štúrovský, Vianoce, Vy v liste.', 'Spolu/osobitne: nemám × nie je; dvakrát; po slovensky; s- pred bezznelými (skontrolovať).', 'Čiarka: vedľajšia veta, ale/no/preto, oslovenie, vsuvka, prístavok; nie pred a, alebo, atď., pri porovnaní členov. Úvodzovky „…“, čiarka vnútri.']
});
