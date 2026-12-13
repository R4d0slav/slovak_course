COURSE.add({
  id: 'g07',
  thesis: 'Nesklonné slovné druhy – spojky, častice, predložky, citoslovcia (druhy).',
  intro: `<p>Neohybné slovné druhy sa nemenia, no o to viac záleží na ich <b>správnom výbere a väzbe</b>. Predložky určujú pád podstatného mena (<i>na stole × na stôl</i>), spojky stavbu súvetia a interpunkciu, častice postoj hovoriaceho. Pre cudzincov sú najzradnejšie <b>väzby predložiek</b>, <b>vokalizácia</b> (<i>so mnou, vo vode, ku koncu</i>) a rozdiel <b>s × z</b>.</p>`,
  goals: ['rozdeliť slovné druhy na plnovýznamové a neplnovýznamové, ohybné a neohybné', 'poznať druhy predložiek a ich pádové väzby', 'uplatniť vokalizáciu predložiek a rozlíšiť s/so × z/zo', 'rozlíšiť priraďovacie a podraďovacie spojky', 'pomenovať druhy častíc a citosloviec'],
  lecture: [
    { h: 'Predložky: druhy a väzby', html: `
      <p><b>Predložky</b> sú neplnovýznamové slová, ktoré spolu s pádom podstatného mena vyjadrujú vzťahy (miesto, čas, príčinu, spôsob). <b>Vlastné</b> predložky sú len predložkami (<i>na, v, do, s</i>), <b>nevlastné</b> vznikli z iných slovných druhov (<i>blízko, vedľa, okolo, počas, vďaka, kvôli, pomocou, namiesto</i>). <b>Jednoduché</b> × <b>zložené</b> (<i>spod, spoza, ponad, popod</i>) × <b>viacslovné</b> (<i>na základe, v súvislosti s, vzhľadom na, pokiaľ ide o, z hľadiska, v porovnaní s</i>).</p>
      <table class="tbl"><tr><th>Pád</th><th>Predložky</th><th>Príklady</th></tr>
      <tr><td class="k">G</td><td>bez, do, od, z (zo), u, okolo, podľa, vedľa, blízko, okrem, počas, namiesto, uprostred, pomocou, vyše, spod, spoza, zo strany</td><td>do školy, od rána, z Kyjeva, u lekára, počas leta, podľa zákona</td></tr>
      <tr><td class="k">D</td><td>k (ku), proti, oproti, vďaka, kvôli, napriek, voči, naproti</td><td>k mame, proti vetru, vďaka tebe, napriek dažďu, voči susedom</td></tr>
      <tr><td class="k">A</td><td>cez, pre, na, o, po, za, medzi, nad, pod, pred, v (vo), mimo</td><td>cez most, pre teba, na stôl (kam?), o hodinu, po chlieb, za týždeň</td></tr>
      <tr><td class="k">L</td><td>na, o, po, pri, v (vo)</td><td>na stole (kde?), o knihe, po obede, pri okne, v meste</td></tr>
      <tr><td class="k">I</td><td>s (so), za, nad, pod, pred, medzi</td><td>s priateľom, za domom, nad mestom, pred školou, medzi nami</td></tr></table>
      <div class="box key"><b>Kam? (A) × Kde? (L / I):</b> <i>Polož to <b>na stôl</b>. – Leží to <b>na stole</b>. · Vošiel <b>pod most</b>. – Stojí <b>pod mostom</b>. · Ide <b>za dom</b>. – Je <b>za domom</b>. · Zavesil obraz <b>nad posteľ</b>. – Visí <b>nad posteľou</b>.</i></div>
      <ul><li><b>vďaka</b> len pri <b>pozitívnej</b> príčine (<i>vďaka pomoci</i>); pri negatívnej <b>pre, v dôsledku, kvôli</b> (<i>pre chorobu, v dôsledku sucha</i>).</li>
      <li><b>kvôli</b> + D: <i>kvôli tebe, kvôli peniazom</i> (nie *kvôli teba).</li>
      <li><b>na × v</b> pri zemepisných názvoch: <i>na Slovensku, na Morave, na Kryme, na Ukrajine / v Ukrajine</i> (tradične „na“, dnes sa akceptuje aj „v“), <i>v Česku, v Poľsku, v Maďarsku</i>; ostrovy a pohoria: <i>na Sicílii, v Tatrách</i>.</li>
      <li><b>nespisovné</b>: <i>ohľadne/ohľadom</i> → <b>vzhľadom na, pokiaľ ide o, v súvislosti s</b>; <i>behom</i> → <b>počas</b>; <i>dľa</i> → <b>podľa</b>; <i>následkom</i> → <b>v dôsledku</b>.</li></ul>` },
    { h: 'Vokalizácia predložiek; s × z', html: `
      <p><b>Vokalizácia</b> = pridanie samohlásky (-o, -u) k predložke, ktorá sa končí na spoluhlásku, aby sa uľahčila výslovnosť:</p>
      <table class="tbl"><tr><th>Predložka</th><th>Kedy sa vokalizuje</th><th>Príklady</th></tr>
      <tr><td class="k">v → vo</td><td>pred slovami na <b>v, f</b>; pred <i>mne</i>; niekt. skupiny</td><td>vo vode, vo Francúzsku, vo štvrtok, vo mne, vo sne, vo dne</td></tr>
      <tr><td class="k">s → so</td><td>pred <b>s, z, š, ž</b>; pred <i>mnou</i>; niekt. skupiny</td><td>so sestrou, so ženou, so zlatom, so mnou, so psom, so všetkými</td></tr>
      <tr><td class="k">z → zo</td><td>pred <b>s, z, š, ž</b>; pred <i>mňa</i>; niekt. skupiny</td><td>zo školy, zo stola, zo Žiliny, zo mňa, zo sna, zo psa</td></tr>
      <tr><td class="k">k → ku</td><td>pred <b>k, g</b>; pred <i>mne</i></td><td>ku koncu, ku gazdovi, ku mne</td></tr>
      <tr><td class="k">od, pred, nad, pod, bez, cez → odo, predo, nado, podo, bezo, cezo</td><td>len pred zámenami <i>mňa / mnou</i></td><td>odo mňa, predo mnou, nado mnou, podo mnou, bezo mňa, cezo mňa</td></tr></table>
      <div class="box warn"><b>s/so × z/zo</b> – dve rôzne predložky!<br>• <b>s, so + I</b> = spoločne s, prostriedok: <i>s mamou, s priateľmi, so sestrou, s cukrom</i><br>• <b>z, zo + G</b> = odkiaľ, z čoho, príčina: <i>z Kyjeva, zo školy, z dreva, zo strachu</i><br>Chyba typu *<i>z mamou</i>, *<i>s Bratislavy</i> je v teste veľmi častá (v ukrajinčine aj češtine je pre oba významy jedna predložka <i>з / s</i>).</div>` },
    { h: 'Spojky: priraďovacie a podraďovacie', html: `
      <p><b>Spojky</b> spájajú vetné členy alebo vety. Delia sa na <b>priraďovacie</b> (spájajú rovnocenné členy a vety) a <b>podraďovacie</b> (pripájajú vedľajšiu vetu k hlavnej).</p>
      <table class="tbl"><tr><th>Priraďovacie – vzťah</th><th>Spojky</th><th>Čiarka?</th></tr>
      <tr><td class="k">zlučovací</td><td>a, i, aj, ani, ako aj, tiež</td><td>nie (okrem opakovaných: <i>aj… , aj…</i>)</td></tr>
      <tr><td class="k">stupňovací</td><td>ba, ba aj, ba i, dokonca, nielen – ale aj</td><td>áno (<i>nielen…, ale aj</i>)</td></tr>
      <tr><td class="k">odporovací</td><td>ale, no, však, lenže, a predsa, avšak, kdežto, zato</td><td>áno</td></tr>
      <tr><td class="k">vylučovací</td><td>alebo, či, buď – alebo</td><td>nie (okrem opakovaných: <i>buď…, alebo…</i>)</td></tr>
      <tr><td class="k">vysvetľovací / dôvodový</td><td>veď, však, totiž, a to, čiže</td><td>áno</td></tr>
      <tr><td class="k">dôsledkový</td><td>preto, a preto, teda, a tak, tak</td><td>áno</td></tr></table>
      <p><b>Podraďovacie spojky:</b> <i>že, aby, keď, ak, keby, kým, až, hoci, pretože, lebo, keďže, ako, akoby, než, ani čo, čo, sťa</i>. Vedľajšiu vetu <b>vždy oddeľujeme čiarkou</b> (z oboch strán, ak je vložená): <i>Viem, že prídeš. Kniha, ktorú čítam, je dobrá.</i></p>
      <p><b>Spojovacie výrazy</b> vo vedľajších vetách sú aj vzťažné zámená a príslovky (<i>ktorý, čo, kde, kedy, ako, prečo</i>) – nie sú spojkami, ale fungujú podobne.</p>
      <div class="box tip">Pozor na <b>nadužívanie „ktorý“</b> a <b>„že“</b> v eseji – striedaj: <i>čo, kde, keď</i>; skracuj vety príčastiami alebo podstatnými menami (<i>Po príchode domov…</i> namiesto <i>Keď som prišiel domov…</i>).</div>` },
    { h: 'Častice', html: `
      <p><b>Častice</b> vyjadrujú <b>postoj hovoriaceho</b> k výpovedi, zdôrazňujú, uvádzajú vety alebo slúžia ako odpoveď. Stoja zväčša na začiatku vety alebo pred zdôrazneným slovom.</p>
      <table class="tbl"><tr><th>Druh (podľa funkcie)</th><th>Príklady</th></tr>
      <tr><td class="k">uvádzacie (uvádzajú vety: želanie, rozkaz, otázku)</td><td>nech, kiež, bodaj, či, nuž, no, ale, aj</td></tr>
      <tr><td class="k">hodnotiace / modálne (istota, pochybnosť, sprostredkovanosť)</td><td>vraj, azda, asi, snáď, hádam, iste, určite, naozaj, ozaj, akiste, zrejme, pravdepodobne</td></tr>
      <tr><td class="k">zdôrazňovacie / vymedzovacie</td><td>len, iba, až, aj, i, ani, ešte, už, práve, hlavne, najmä, priam, veru, predsa, však</td></tr>
      <tr><td class="k">odpoveďové</td><td>áno, nie, hej, ba, ba áno, pravdaže, samozrejme, iste</td></tr>
      <tr><td class="k">citové (expresívne)</td><td>aký, aká (<i>Aký je to krásny deň!</i>), ale, no to, nuž</td></tr></table>
      <ul><li><b>-že, -si</b> sú pripojené častice: <i>Poďže! Akože? Ktosi, čosi.</i> – píšeme <b>spolu</b>.</li>
      <li><b>vraj</b> vyjadruje, že informácia je sprostredkovaná: <i>Vraj bude pršať.</i></li>
      <li>Častice <b>nie sú vetnými členmi</b>; ak stoja na začiatku vety, <b>neoddeľujú sa čiarkou</b> (<i>Asi príde.</i>), čiarkou sa oddeľujú len, ak majú povahu vsuvky alebo citoslovca (<i>Nuž, čo sa dá robiť.</i>).</li></ul>` },
    { h: 'Citoslovcia', html: `
      <p><b>Citoslovcia (interjekcie)</b> vyjadrujú city, vôľu alebo napodobňujú zvuky. Stoja mimo stavby vety a <b>oddeľujú sa čiarkou</b> alebo výkričníkom.</p>
      <table class="tbl"><tr><th>Druh</th><th>Príklady</th></tr>
      <tr><td class="k">citové (expresívne)</td><td>ach, och, joj, jaj, fuj, au, beda, hurá, ojoj, ha, juj</td></tr>
      <tr><td class="k">vôľové (apelové, rozkazovacie)</td><td>hej, haló, pst, ššš, hijó (na koňa), ksc (na mačku), na (daj), nate, marš, hop</td></tr>
      <tr><td class="k">zvukomalebné (onomatopoje)</td><td>bum, buch, cink, tresk, prásk, mňau, hav, kikirikí, kvák, tik-tak, žblnk</td></tr></table>
      <p>Citoslovcia môžu prechádzať do iných slovných druhov – zo zvukomalebných vznikajú slovesá (<i>mňaukať, buchnúť, cinkať</i>). Opakované citoslovcia píšeme so spojovníkom (<i>tik-tak, cink-cink</i>) alebo s čiarkou (<i>ha, ha, ha</i>).</p>
      <div class="box key"><b>Prehľad slovných druhov v slovenčine (10):</b> ohybné – podstatné mená, prídavné mená, zámená, číslovky, slovesá; neohybné – príslovky, predložky, spojky, častice, citoslovcia. Plnovýznamové: podst. mená, príd. mená, zámená, číslovky, slovesá, príslovky; neplnovýznamové: predložky, spojky, častice; citoslovcia stoja osobitne.</div>` }
  ],
  vocab: [
    ['#Terminológia'], ['predložka (prepozícia)', 'preposition'], ['vlastná / nevlastná predložka', 'primary / secondary preposition'], ['väzba', 'government, collocation'], ['vokalizácia', 'vocalisation (adding a vowel)'], ['spojka (konjunkcia)', 'conjunction'], ['priraďovacia spojka', 'coordinating conjunction'], ['podraďovacia spojka', 'subordinating conjunction'], ['častica (partikula)', 'particle'], ['citoslovce (interjekcia)', 'interjection'], ['zvukomalebné slovo', 'onomatopoeia'], ['neohybný / ohybný slovný druh', 'indeclinable / declinable part of speech'], ['plnovýznamový / neplnovýznamový', 'lexical / functional (word)'], ['slovný druh', 'part of speech'],
    ['#Viacslovné predložky'], ['vzhľadom na', 'with regard to'], ['pokiaľ ide o', 'as regards'], ['v súvislosti s', 'in connection with'], ['na základe', 'on the basis of'], ['v dôsledku', 'as a result of'], ['z hľadiska', 'from the point of view of'], ['v porovnaní s', 'compared with'], ['napriek tomu', 'despite that'], ['v rámci', 'within, as part of']
  ],
  errors: [
    ['Išiel som do kina z mamou.', 'Išiel som do kina s mamou.', 's + I (spoločne s) × z + G (odkiaľ).'],
    ['Vrátil sa s Bratislavy.', 'Vrátil sa z Bratislavy.', 'Odkiaľ? → z + G.'],
    ['Pôjdeš s mnou?', 'Pôjdeš so mnou?', 'Vokalizácia pred mnou: so mnou.'],
    ['V Francúzsku je drahšie bývanie.', 'Vo Francúzsku je drahšie bývanie.', 'v → vo pred f.'],
    ['Vďaka chorobe som nemohol prísť.', 'Pre chorobu som nemohol prísť.', 'vďaka len pri pozitívnej príčine.'],
    ['Ohľadne skúšky vám pošlem e-mail.', 'Pokiaľ ide o skúšku, pošlem vám e-mail.', 'ohľadne je nespisovné.'],
    ['Behom leta sme boli na Slovensku.', 'Počas leta sme boli na Slovensku.', 'behom je bohemizmus.'],
    ['Polož knihu na stole.', 'Polož knihu na stôl.', 'Smer (kam?) → A.'],
    ['Prišiel som kvôli teba.', 'Prišiel som kvôli tebe.', 'kvôli + D.'],
    ['Chcel som prísť, ale nemal som čas.', 'Chcel som prísť, ale nemal som čas.', 'Veta je správna (čiarka pred ale).'],
    ['Nielen študenti ale aj učitelia protestovali.', 'Nielen študenti, ale aj učitelia protestovali.', 'Pred „ale aj“ v dvojčlennej spojke je čiarka.'],
    ['Vraj, zajtra bude pršať.', 'Vraj zajtra bude pršať.', 'Častica sa čiarkou neoddeľuje.']
  ],
  fill: [
    ['Prišiel ___ (s/so) sestrou.', 'so', ''],
    ['Vrátila sa ___ (z/zo) školy.', 'zo', ''],
    ['Kúpil to ___ (k/ku) koncu mesiaca.', 'ku', ''],
    ['Bol som ___ (v/vo) Viedni.', 'vo', ''],
    ['Káva ___ (s/z) mliekom.', 's', 'spoločne s'],
    ['Šperk ___ (s/z) zlata.', 'zo', 'z čoho? pred z → zo'],
    ['Daj knihu ___ poličku. (kam?)', 'na', ''],
    ['___ (vďaka/pre) tvojej pomoci som to zvládol.', 'Vďaka', ''],
    ['Proti ___ (vietor) sa ide ťažko.', 'vetru', 'proti + D'],
    ['Nemal čas, ___ (odporovacia) prišiel.', 'ale|no|predsa', ''],
    ['Neviem, ___ (podraďovacia) prídem.', 'či|kedy|ako|že', ''],
    ['___ (častica – sprostredkovanosť) bude zajtra pršať.', 'Vraj', ''],
    ['Na základe ___ (zákon) …', 'zákona', ''],
    ['Napriek ___ (dážď) sme išli von.', 'dažďu', ''],
    ['Stál ___ (pred/predo) mnou.', 'predo', '']
  ],
  quiz: [
    ['S ktorým pádom sa viaže predložka „kvôli“?', ['G', 'D', 'A', 'I'], 1],
    ['S ktorým pádom sa viaže „počas“?', ['G', 'D', 'L', 'I'], 0],
    ['„Pri“ sa viaže s:', ['A', 'L', 'I', 'G'], 1],
    ['Správne:', ['z kamarátom', 's kamarátom', 'zo kamarátom', 'so kamarátom'], 1],
    ['Správne:', ['s Prahy', 'z Prahy', 'so Prahy', 'zo Prahy'], 1],
    ['Odporovacia spojka:', ['a', 'alebo', 'ale', 'preto'], 2],
    ['Dôsledková spojka:', ['preto', 'pretože', 'hoci', 'ale'], 0],
    ['Podraďovacia spojka:', ['ale', 'hoci', 'alebo', 'veď'], 1],
    ['„Vraj“ je:', ['spojka', 'častica', 'citoslovce', 'príslovka'], 1],
    ['„Mňau“ je citoslovce:', ['citové', 'vôľové', 'zvukomalebné', 'odpoveďové'], 2],
    ['Koľko slovných druhov má slovenčina?', ['8', '9', '10', '12'], 2],
    ['Nespisovné:', ['vzhľadom na', 'ohľadne', 'pokiaľ ide o', 'v súvislosti s'], 1],
    ['„Pst!“ je citoslovce:', ['citové', 'vôľové', 'zvukomalebné', 'nie je citoslovce'], 1]
  ],
  speaking: [
    ['Charakterizujte neohybné slovné druhy.', 'Neohybné slovné druhy sa neskloňujú ani nečasujú. <b>Predložky</b> sú neplnovýznamové a vyjadrujú vzťahy; spájajú sa s určitým pádom (počas + G, k + D, cez + A, pri + L, s + I), niektoré s viacerými (na stôl – na stole). Delíme ich na vlastné a nevlastné, jednoduché, zložené a viacslovné; pred niektorými hláskami sa vokalizujú (so mnou, vo vode). <b>Spojky</b> spájajú vetné členy a vety – priraďovacie (zlučovacie, stupňovacie, odporovacie, vylučovacie, vysvetľovacie, dôsledkové) a podraďovacie (že, aby, keď, ak, hoci, pretože). <b>Častice</b> vyjadrujú postoj hovoriaceho (vraj, azda, len, áno). <b>Citoslovcia</b> vyjadrujú city (ach, fuj), vôľu (hej, pst) alebo napodobňujú zvuky (bum, mňau). Patria sem aj <b>príslovky</b>, ktoré sú však plnovýznamové.']
  ],
  summary: ['Predložky: G (do, od, z, bez, počas, podľa), D (k, proti, vďaka, kvôli, napriek), A (cez, pre, na/v – kam), L (na, o, po, pri, v – kde), I (s, za, nad, pod, pred, medzi).', 'Vokalizácia: vo vode, so sestrou, zo školy, ku koncu, so mnou, predo mnou.', 's + I (s mamou) × z + G (z Bratislavy).', 'Spojky: priraďovacie (6 vzťahov; čiarka pred ale, no, však, preto…) × podraďovacie (že, aby, keď… – vždy čiarka).', 'Častice: uvádzacie, hodnotiace (vraj, azda), zdôrazňovacie (len, až), odpoveďové (áno); bez čiarky.', 'Citoslovcia: citové, vôľové, zvukomalebné; oddeľujú sa čiarkou. Nespisovné: ohľadne, behom, dľa.']
});
