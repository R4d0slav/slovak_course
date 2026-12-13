COURSE.add({
  id: 'g08',
  thesis: 'Syntax (vetné členy, druhy súvetí).',
  intro: `<p>Skladba (syntax) skúma, ako sa zo slov tvoria <b>vety a súvetia</b>. Na skúške treba vedieť určiť <b>vetné členy</b>, rozlíšiť <b>typy viet</b> a <b>druhy súvetí</b> – priraďovacie podľa vzťahu a podraďovacie podľa druhu vedľajšej vety – a správne použiť <b>čiarku</b>. Prakticky dôležitý je aj <b>slovosled</b>, najmä poradie <b>príkloniek</b> (<i>by som sa mu</i>).</p>`,
  goals: ['určiť hlavné a vedľajšie vetné členy', 'rozlíšiť vety podľa obsahu a podľa členitosti', 'určiť druh priraďovacieho súvetia', 'určiť druh vedľajšej vety v podraďovacom súvetí', 'dodržať slovosled a poradie príkloniek'],
  lecture: [
    { h: 'Vetné členy', html: `
      <table class="tbl"><tr><th>Vetný člen</th><th>Otázka / funkcia</th><th>Príklad (podčiarknuté)</th></tr>
      <tr><td class="k">podmet (subjekt)</td><td>kto? čo? – o kom/čom je výpoveď</td><td><u>Študentka</u> číta knihu. (vyjadrený) · Čítam. (nevyjadrený – <i>ja</i>)</td></tr>
      <tr><td class="k">prísudok (predikát)</td><td>čo robí? aký je? – vypovedá o podmete</td><td>Študentka <u>číta</u>. (slovesný) · Peter <u>je učiteľom</u>. / Dom <u>je veľký</u>. (slovesno-menný)</td></tr>
      <tr><td class="k">predmet (objekt)</td><td>pádové otázky okrem kto? čo? v N</td><td>Číta <u>knihu</u>. (priamy – A) · Pomáha <u>mame</u>. (nepriamy)</td></tr>
      <tr><td class="k">príslovkové určenie</td><td>kde? kedy? ako? prečo? (miesta, času, spôsobu, príčiny – aj účelu, podmienky, prípustky)</td><td>Číta <u>v knižnici</u> <u>každý deň</u> <u>pozorne</u>, <u>pre skúšku</u>.</td></tr>
      <tr><td class="k">prívlastok (atribút)</td><td>aký? ktorý? čí? – rozvíja podstatné meno</td><td><u>hrubá</u> kniha (zhodný) · kniha <u>o dejinách</u> (nezhodný) · Ľudovít Štúr, <u>kodifikátor slovenčiny</u> (voľný – prístavok)</td></tr>
      <tr><td class="k">doplnok</td><td>vzťahuje sa zároveň na podmet/predmet a prísudok</td><td>Prišiel <u>unavený</u>. · Zvolili ho <u>za predsedu</u>. · Našli ho <u>spať</u>.</td></tr></table>
      <p><b>Hlavné</b> vetné členy: podmet a prísudok. <b>Vedľajšie</b>: predmet, príslovkové určenie, prívlastok, doplnok.</p>
      <p><b>Sklady</b> (vzťahy medzi členmi): <b>prisudzovací</b> (podmet + prísudok), <b>určovací</b> (rozvíjaný + rozvíjací člen: <i>hrubá kniha, číta knihu</i>), <b>priraďovací</b> (viacnásobný člen: <i>Peter a Pavol</i>), <b>doplnkový</b>. <b>Viacnásobný</b> vetný člen = dva a viac rovnocenných členov: <i>Na stole ležali knihy, zošity a perá.</i></p>
      <p><b>Zhoda</b> prísudku s podmetom v osobe, čísle a rode (v minulom čase): <i>Ženy prišli. Deti sa hrali. Študent a študentka odišli.</i> Pri viacnásobnom podmete s mužskou osobou: <i>Mama a otec prišli.</i></p>` },
    { h: 'Typy viet', html: `
      <table class="tbl"><tr><th>Podľa obsahu (modálnosti)</th><th>Príklad</th></tr>
      <tr><td class="k">oznamovacia</td><td>Zajtra prídem.</td></tr>
      <tr><td class="k">opytovacia – zisťovacia (áno/nie) / doplňovacia (opytovacie slovo)</td><td>Prídeš? · Kedy prídeš?</td></tr>
      <tr><td class="k">rozkazovacia</td><td>Príď včas!</td></tr>
      <tr><td class="k">želacia</td><td>Kiež by si prišiel! Nech sa ti darí!</td></tr>
      <tr><td class="k">zvolacia</td><td>Aký krásny deň!</td></tr></table>
      <p><b>Podľa postoja</b>: kladné × záporné (<i>Neprišiel.</i>). <b>Podľa zloženia</b>: jednoduchá veta × súvetie (viac prísudkov).</p>
      <p><b>Podľa členitosti</b>:</p><ul><li><b>dvojčlenná</b> – má podmet a prísudok (aj nevyjadrený podmet): <i>Študenti čítajú. Čítam.</i> Úplná × neúplná (<i>– Kto prišiel? – Peter.</i>)</li>
      <li><b>jednočlenná</b> – nemožno rozlíšiť podmet a prísudok: <b>slovesná</b> (<i>Prší. Svitá. Treba sa učiť. Je mi zima.</i>), <b>menná</b> – substantívna (<i>Ticho! Požiar!</i>), adjektívna (<i>Výborne!</i>), citoslovcová (<i>Fuj!</i>), časticová (<i>Áno.</i>)</li></ul>
      <p><b>Osamostatnený vetný člen</b> (<i>Peter. To bol človek!</i>), <b>vsuvka</b> (<i>Prišiel – ako inak – neskoro.</i>), <b>oslovenie</b> (<i>Peter, poď sem!</i>) stoja mimo stavby vety.</p>` },
    { h: 'Priraďovacie súvetie', html: `
      <p>Spája <b>rovnocenné</b> (hlavné) vety. Podľa významového vzťahu:</p>
      <table class="tbl"><tr><th>Druh</th><th>Spojky</th><th>Príklad</th><th>Čiarka</th></tr>
      <tr><td class="k">zlučovacie</td><td>a, i, aj, ani, ako aj; bez spojky</td><td>Svieti slnko a vtáci spievajú.</td><td>pred a, i, aj, ani – nie</td></tr>
      <tr><td class="k">stupňovacie</td><td>ba, ba aj, dokonca, nielen – ale aj</td><td>Nielenže nevedel, ale ani sa nepýtal.</td><td>áno</td></tr>
      <tr><td class="k">odporovacie</td><td>ale, no, však, lenže, a predsa, kdežto, zato</td><td>Chcel prísť, ale ochorel.</td><td>áno</td></tr>
      <tr><td class="k">vylučovacie</td><td>alebo, či, buď – alebo</td><td>Zavolaj mi alebo mi napíš.</td><td>pred alebo – nie; pred druhým „alebo“ v buď – alebo áno</td></tr>
      <tr><td class="k">príčinné (vysvetľovacie)</td><td>veď, však, totiž, lebo (aj podraď.)</td><td>Nepôjdem von, veď prší.</td><td>áno</td></tr>
      <tr><td class="k">dôsledkové</td><td>preto, a preto, teda, a tak, tak</td><td>Pršalo, preto sme ostali doma.</td><td>áno</td></tr></table>
      <div class="box key">Čiarku <b>píšeme</b> aj pred <i>a</i>, ak spája vety <b>s iným ako zlučovacím vzťahom</b> (<i>a preto, a tak, a predsa, a to, a teda</i>) a keď sa pred <i>a</i> končí vložená vedľajšia veta: <i>Povedal, že príde, a odišiel.</i></div>` },
    { h: 'Podraďovacie súvetie: druhy vedľajších viet', html: `
      <p>Vedľajšia veta (VV) <b>závisí</b> od hlavnej (HV) a nahrádza jej <b>vetný člen</b> – podľa toho ju pomenúvame:</p>
      <table class="tbl"><tr><th>Vedľajšia veta</th><th>Otázka</th><th>Spojovacie výrazy</th><th>Príklad</th></tr>
      <tr><td class="k">podmetová</td><td>kto? čo?</td><td>kto, čo, že, aby</td><td><u>Kto druhému jamu kope</u>, sám do nej padne.</td></tr>
      <tr><td class="k">prísudková</td><td>aký je? čím je?</td><td>aký, ako, čo</td><td>Je taký, <u>aký bol vždy</u>.</td></tr>
      <tr><td class="k">predmetová</td><td>pádové otázky</td><td>že, aby, či, kto, čo, ako</td><td>Viem, <u>že prídeš</u>. Spýtal sa, <u>či prídeš</u>.</td></tr>
      <tr><td class="k">prívlastková</td><td>aký? ktorý?</td><td>ktorý, čo, aký, kde, kedy, že</td><td>Kniha, <u>ktorú som čítal</u>, bola skvelá.</td></tr>
      <tr><td class="k">doplnková</td><td>ako? (doplnok)</td><td>ako, že</td><td>Videl ho, <u>ako uteká</u>.</td></tr>
      <tr><td class="k">príslovková miestna</td><td>kde? kam?</td><td>kde, kam, odkiaľ, kadiaľ</td><td>Pôjdem, <u>kam ma pošlú</u>.</td></tr>
      <tr><td class="k">príslovková časová</td><td>kedy? odkedy? dokedy?</td><td>keď, kým, až, odkedy, len čo, sotva</td><td><u>Keď prišiel</u>, všetci stíchli.</td></tr>
      <tr><td class="k">príslovková spôsobová (aj miery, prirovnávacia, zreteľová)</td><td>ako? do akej miery?</td><td>ako, akoby, než, že</td><td>Bol taký unavený, <u>že zaspal</u>.</td></tr>
      <tr><td class="k">príslovková príčinná</td><td>prečo?</td><td>pretože, lebo, keďže, že</td><td>Nepríde, <u>pretože je chorý</u>.</td></tr>
      <tr><td class="k">príslovková účelová</td><td>načo? za akým účelom?</td><td>aby</td><td>Učí sa, <u>aby zložil skúšku</u>.</td></tr>
      <tr><td class="k">príslovková podmienková</td><td>za akej podmienky?</td><td>ak, keď, keby, pokiaľ</td><td><u>Ak bude pršať</u>, zostaneme doma.</td></tr>
      <tr><td class="k">príslovková prípustková</td><td>napriek čomu?</td><td>hoci, aj keď, i keď, napriek tomu, že</td><td><u>Hoci pršalo</u>, išli sme von.</td></tr></table>
      <p><b>Zložené súvetie</b> má tri a viac viet s kombináciou priraďovania a podraďovania: <i>Keď sme prišli domov, mama varila a otec čítal noviny.</i></p>
      <div class="box warn"><b>Čiarka:</b> vedľajšia veta sa <b>vždy</b> oddeľuje čiarkou; ak je vložená do hlavnej, oddeľuje sa <b>z oboch strán</b>: <i>Človek, ktorý veľa číta, má bohatú slovnú zásobu.</i> Pri spojení „<b>a</b>“ + vedľajšia veta (<i>a keď</i>, <i>a ktorý</i>): <i>Prišiel neskoro<b>,</b> a keď ho videla, rozplakala sa.</i> – čiarka pred <i>a</i> sa píše, len ak predchádza ukončená vedľajšia veta; inak pred <i>a</i> nie.</div>` },
    { h: 'Slovosled a príklonky', html: `
      <p>Slovosled v slovenčine je <b>voľný</b>, ale nie ľubovoľný – riadi sa <b>aktuálnym členením výpovede</b>: na začiatku stojí <b>východisko</b> (známe, téma), na konci <b>jadro</b> (nové, réma): <i>Túto knihu napísal <b>Hviezdoslav</b>.</i> (odpoveď na „Kto?“) × <i>Hviezdoslav napísal <b>Hájnikovu ženu</b>.</i> (odpoveď na „Čo?“).</p>
      <p><b>Príklonky</b> (nepřízvučné slová: <i>som, si, sme, ste; by; sa, si; mi, ti, mu, ma, ťa, ho, ju, nám…</i>) stoja na <b>druhom mieste vo vete</b> (za prvým prízvučným členom) v tomto poradí:</p>
      <div class="box key"><b>by</b> → <b>pomocné sloveso</b> (som, si, sme, ste) → <b>zvratné sa/si</b> → <b>datív</b> (mi, ti, mu) → <b>akuzatív</b> (ma, ťa, ho)<br>
      <i>Rád <b>by som sa vám</b> ospravedlnil. · Kúpil <b>som si ho</b>. · Povedali <b>sme mu to</b>. · Ospravedlnili <b>by ste sa jej</b>?</i></div>
      <ul><li>Príklonka <b>nemôže stáť na začiatku vety</b>: *<i>Som ho videl.</i> → <i>Videl som ho.</i></li><li>Vo vedľajšej vete stojí za spojkou: <i>Myslím, že <b>som ti</b> to povedal. Keby <b>sme sa</b> stretli…</i></li><li>Typická chyba cudzincov: *<i>Ja sa som učil.</i> → <i>Ja som sa učil. / Učil som sa.</i></li><li>Prívlastok zhodný stojí <b>pred</b> podstatným menom (<i>nová kniha</i>), nezhodný <b>za</b> ním (<i>kniha o vojne</i>); v odborných termínoch je zhodný aj za (<i>kyselina sírová, ruža šípová</i>).</li></ul>` }
  ],
  vocab: [
    ['#Terminológia'], ['skladba (syntax)', 'syntax'], ['vetný člen', 'sentence member'], ['podmet', 'subject'], ['prísudok', 'predicate'], ['slovesný / slovesno-menný prísudok', 'verbal / nominal predicate'], ['predmet', 'object'], ['príslovkové určenie', 'adverbial'], ['prívlastok (zhodný / nezhodný)', 'attribute (agreeing / non-agreeing)'], ['prístavok', 'apposition'], ['doplnok', 'complement (predicative)'], ['sklad', 'syntagm, phrase'], ['viacnásobný vetný člen', 'compound sentence member'], ['jednočlenná / dvojčlenná veta', 'one-member / two-member sentence'], ['jednoduchá veta', 'simple sentence'], ['súvetie', 'complex / compound sentence'], ['priraďovacie súvetie', 'compound sentence (coordination)'], ['podraďovacie súvetie', 'complex sentence (subordination)'], ['hlavná / vedľajšia veta', 'main / subordinate clause'], ['vsuvka', 'parenthesis'], ['oslovenie', 'form of address'], ['slovosled', 'word order'], ['aktuálne členenie', 'functional sentence perspective'], ['východisko / jadro', 'theme / rheme'], ['príklonka', 'enclitic']
  ],
  errors: [
    ['Ja sa som učil celú noc.', 'Učil som sa celú noc.', 'Poradie príkloniek: pomocné sloveso → sa.'],
    ['Som ti to už povedal.', 'Už som ti to povedal.', 'Príklonka nemôže stáť na začiatku vety.'],
    ['Kúpil som ho si včera.', 'Včera som si ho kúpil.', 'Poradie: som → si (zvratné) → ho (A).'],
    ['Viem že prídeš.', 'Viem, že prídeš.', 'Vedľajšia veta sa vždy oddeľuje čiarkou.'],
    ['Človek ktorý veľa číta, má bohatú slovnú zásobu.', 'Človek, ktorý veľa číta, má bohatú slovnú zásobu.', 'Vložená vedľajšia veta – čiarka z oboch strán.'],
    ['Pršalo a preto sme ostali doma.', 'Pršalo, a preto sme ostali doma.', 'Pred „a preto“ (dôsledkový vzťah) čiarka.'],
    ['Svieti slnko, a vtáci spievajú.', 'Svieti slnko a vtáci spievajú.', 'Zlučovací vzťah – pred „a“ bez čiarky.'],
    ['Chcel by som sa ho opýtať.', 'Chcel by som sa ho opýtať.', 'Veta je správna (by → som → sa → ho).'],
    ['Hoci pršalo išli sme von.', 'Hoci pršalo, išli sme von.', 'Prípustková vedľajšia veta – čiarka.'],
    ['Mama a otec prišla.', 'Mama a otec prišli.', 'Viacnásobný podmet → prísudok v pl.'],
    ['Povedal, že príde a odišiel.', 'Povedal, že príde, a odišiel.', 'Za ukončenou vedľajšou vetou čiarka aj pred „a“.'],
    ['Peter poď sem!', 'Peter, poď sem!', 'Oslovenie sa oddeľuje čiarkou.']
  ],
  fill: [
    ['„Prší.“ je veta ___ (jednočlenná/dvojčlenná).', 'jednočlenná', ''],
    ['V súvetí „Chcel prísť, ale ochorel.“ je vzťah ___.', 'odporovací', ''],
    ['V súvetí „Pršalo, preto sme ostali doma.“ je vzťah ___.', 'dôsledkový', ''],
    ['„Učí sa, aby zložil skúšku.“ – vedľajšia veta ___.', 'účelová|príslovková účelová', ''],
    ['„Hoci pršalo, išli sme von.“ – vedľajšia veta ___.', 'prípustková|príslovková prípustková', ''],
    ['„Kniha, ktorú čítam, je dobrá.“ – vedľajšia veta ___.', 'prívlastková', ''],
    ['„Viem, že prídeš.“ – vedľajšia veta ___.', 'predmetová', ''],
    ['„Kto klame, ten kradne.“ – vedľajšia veta ___.', 'podmetová', ''],
    ['V spojení „hrubá kniha“ je „hrubá“ ___ prívlastok.', 'zhodný', ''],
    ['„Prišiel unavený.“ – „unavený“ je ___.', 'doplnok', ''],
    ['Kúpil ___ (som/si/ho – správne poradie) včera.', 'som si ho', ''],
    ['Keby ___ (sme/sa) stretli, povedal by som ti to.', 'sme sa', ''],
    ['„Ticho!“ je jednočlenná veta ___ (slovesná/menná).', 'menná', ''],
    ['V jadre výpovede je informácia ___ (známa/nová).', 'nová', '']
  ],
  quiz: [
    ['Hlavné vetné členy sú:', ['podmet a predmet', 'podmet a prísudok', 'prísudok a predmet', 'prívlastok a doplnok'], 1],
    ['„Peter je učiteľom.“ – prísudok je:', ['slovesný', 'slovesno-menný', 'menný', 'neúplný'], 1],
    ['„kniha o dejinách“ – „o dejinách“ je:', ['zhodný prívlastok', 'nezhodný prívlastok', 'predmet', 'PU miesta'], 1],
    ['„Svitá.“ je veta:', ['dvojčlenná', 'jednočlenná slovesná', 'jednočlenná menná', 'neúplná'], 1],
    ['Spojka „veď“ vyjadruje vzťah:', ['zlučovací', 'odporovací', 'príčinný (vysvetľovací)', 'vylučovací'], 2],
    ['„Ak bude pršať, zostaneme doma.“ – VV:', ['časová', 'podmienková', 'príčinná', 'účelová'], 1],
    ['„Nepríde, pretože je chorý.“ – VV:', ['príčinná', 'účelová', 'prípustková', 'spôsobová'], 0],
    ['Správne poradie príkloniek:', ['by som sa mu', 'som by sa mu', 'sa by som mu', 'mu by som sa'], 0],
    ['Kde je čiarka správne?', ['Svieti slnko, a vtáci spievajú.', 'Pršalo a, preto sme ostali.', 'Chcel prísť, ale ochorel.', 'Zavolaj mi, alebo napíš.'], 2],
    ['Vsuvka:', ['je vetný člen', 'stojí mimo stavby vety', 'je vždy na začiatku', 'je vedľajšia veta'], 1],
    ['„Zvolili ho za predsedu.“ – „za predsedu“ je:', ['predmet', 'doplnok', 'PU', 'prívlastok'], 1],
    ['„Viem, kde býva.“ – VV je:', ['miestna', 'predmetová', 'prívlastková', 'podmetová'], 1, 'Odpovedá na otázku „čo viem?“ – teda predmetová, hoci ju uvádza „kde“.']
  ],
  speaking: [
    ['Vymenujte a charakterizujte vetné členy.', '<b>Hlavné</b> vetné členy sú <b>podmet</b> (kto? čo? – nositeľ deja alebo vlastnosti; môže byť vyjadrený alebo nevyjadrený) a <b>prísudok</b> (vypovedá o podmete; slovesný – „číta“, slovesno-menný – „je učiteľom“). <b>Vedľajšie</b> vetné členy: <b>predmet</b> (zasiahnutý dejom, pádové otázky; priamy v akuzatíve), <b>príslovkové určenie</b> (miesta, času, spôsobu, príčiny), <b>prívlastok</b> (rozvíja podstatné meno – zhodný „hrubá kniha“, nezhodný „kniha o dejinách“, voľný – prístavok) a <b>doplnok</b>, ktorý sa vzťahuje súčasne na podmet alebo predmet a na prísudok („Prišiel unavený“).'],
    ['Aké druhy súvetí poznáte?', 'Súvetie má aspoň dva prísudky. <b>Priraďovacie</b> spája rovnocenné vety – podľa vzťahu je zlučovacie (a, i, aj), stupňovacie (ba, nielen – ale aj), odporovacie (ale, no, však), vylučovacie (alebo, buď – alebo), príčinné či vysvetľovacie (veď, totiž) a dôsledkové (preto, teda). <b>Podraďovacie</b> súvetie obsahuje hlavnú a vedľajšiu vetu, ktorá nahrádza vetný člen: podmetová, prísudková, predmetová, prívlastková, doplnková a príslovkové – miestna, časová, spôsobová, príčinná, účelová, podmienková, prípustková. <b>Zložené</b> súvetie kombinuje oba typy. Vedľajšiu vetu vždy oddeľujeme čiarkou.']
  ],
  summary: ['Vetné členy: podmet, prísudok (hlavné); predmet, PU, prívlastok (zhodný/nezhodný/voľný), doplnok.', 'Vety: oznamovacie, opytovacie (zisťovacie/doplňovacie), rozkazovacie, želacie, zvolacie; jednočlenné (Prší. Ticho!) × dvojčlenné.', 'Priraďovacie súvetie: zlučovacie, stupňovacie, odporovacie, vylučovacie, príčinné, dôsledkové.', 'Vedľajšie vety: podmetová, prísudková, predmetová, prívlastková, doplnková, príslovkové (miestna, časová, spôsobová, príčinná, účelová, podmienková, prípustková).', 'Čiarka: vedľajšia veta vždy; pred a – nie (okrem a preto, a to, a predsa… a po vloženej VV).', 'Príklonky na 2. mieste: by → som/si/sme/ste → sa/si → mi/mu → ma/ho.']
});
