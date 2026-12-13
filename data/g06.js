COURSE.add({
  id: 'g06',
  thesis: 'Číslovky (druhy čísloviek, deklinácia).',
  intro: `<p>Číslovky sú náročné najmä preto, že sa <b>skloňujú</b> a menia tvar podľa rodu a <b>životnosti</b> (<i>dvaja chlapi × dve ženy × dva stromy</i>), a preto, že ovplyvňujú <b>tvar podstatného mena a slovesa</b> (<i>päť študentov prišlo</i>). Patrí sem aj praktický pravopis: dátumy, čas, percentá, písanie spolu a osobitne.</p>`,
  goals: ['rozlíšiť druhy čísloviek (základné, radové, násobné, druhové, skupinové; určité a neurčité)', 'skloňovať jeden, dva, tri, štyri, päť a vyššie', 'správne spájať číslovky s podstatnými menami a slovesom', 'písať číslovky slovom aj číslicou (spolu, osobitne, s bodkou)', 'vyjadriť dátum, čas, percentá, letopočty'],
  lecture: [
    { h: 'Druhy čísloviek', html: `
      <table class="tbl"><tr><th>Druh</th><th>Otázka</th><th>Určité</th><th>Neurčité</th></tr>
      <tr><td class="k">základné</td><td>koľko?</td><td>jeden, dva, päť, sto, tisíc</td><td>veľa, mnoho, málo, niekoľko, toľko, koľko, pár (hovor.)</td></tr>
      <tr><td class="k">radové</td><td>koľký? ktorý v poradí?</td><td>prvý, druhý, piaty, stý, tisíci</td><td>niekoľký, toľký, koľký</td></tr>
      <tr><td class="k">násobné</td><td>koľkokrát? koľkonásobný?</td><td>raz, dvakrát, trikrát; dvojnásobný, trojitý, jednoduchý</td><td>mnohokrát, niekoľkokrát, veľakrát, mnohonásobný</td></tr>
      <tr><td class="k">druhové</td><td>koľkoraký?</td><td>dvojaký, trojaký, štvoraký</td><td>niekoľkoraký, rozličný</td></tr>
      <tr><td class="k">skupinové</td><td>koľkoro?</td><td>dvoje, troje, štvoro, patoro</td><td>niekoľkoro</td></tr></table>
      <p><b>Skupinové číslovky</b> sa používajú pri <b>pomnožných</b> podstatných menách: <i>dvoje dvere, troje nožnice, štvoro hodín (hodiniek), patoro Vianoc</i>; aj pri pároch: <i>dvoje topánky</i> (= dva páry).</p>
      <p><b>Násobné</b> číslovky na -krát píšeme <b>spolu</b> (<i>dvakrát, stokrát, mnohokrát</i>); ale <i>prvý raz / prvýkrát</i>, <i>posledný raz</i>.</p>` },
    { h: 'Skloňovanie: jeden, dva, tri, štyri', html: `
      <p><b>Jeden, jedna, jedno</b> sa skloňuje ako zámeno <i>ten</i>: <i>jedného, jednému, jedným; jednej, jednu, jednou</i>.</p>
      <table class="tbl"><tr><th>pád</th><th>m. životné</th><th>m. neživ. / ž. / s.</th><th>tri / štyri (m. živ. → traja, štyria)</th></tr>
      <tr><td class="k">N</td><td><b>dvaja</b> chlapi</td><td><b>dva</b> stromy, <b>dve</b> ženy, <b>dve</b> mestá</td><td><b>traja / štyria</b> chlapi; <b>tri / štyri</b> ženy</td></tr>
      <tr><td class="k">G</td><td>dvoch</td><td>dvoch</td><td>troch, štyroch</td></tr>
      <tr><td class="k">D</td><td>dvom</td><td>dvom</td><td>trom, štyrom</td></tr>
      <tr><td class="k">A</td><td>dvoch</td><td>dva / dve</td><td>troch / tri; štyroch / štyri</td></tr>
      <tr><td class="k">L</td><td>(o) dvoch</td><td>dvoch</td><td>troch, štyroch</td></tr>
      <tr><td class="k">I</td><td>dvoma (dvomi)</td><td>dvoma (dvomi)</td><td>troma (tromi), štyrmi</td></tr></table>
      <div class="box warn"><b>dva × dve × dvaja:</b> <i>dvaja</i> len pre mužské <b>osoby</b> (dvaja študenti, dvaja bratia); <i>dva</i> pre mužské neživotné a zvieratá (dva stromy, dva psy); <i>dve</i> pre ženský a stredný rod (dve ženy, dve deti, dve mestá). Číslovky 2 – 4 sa spájajú s <b>N pl</b> podstatného mena a slovesom v <b>pl</b>: <i>Dvaja študenti prišli. Tri ženy čakajú.</i></div>
      <p><b>Oba/obidva</b> sa skloňujú ako dva: <i>obaja chlapci, obe ženy, obidva domy</i>.</p>` },
    { h: 'Päť a vyššie; spájanie s podstatným menom a slovesom', html: `
      <p>Od <b>päť</b> vyššie sa základné číslovky v N a A spájajú s <b>G pl</b> podstatného mena a sloveso je v <b>strednom rode jednotného čísla</b>: <i>Päť žien prišlo. Desať stromov rástlo.</i></p>
      <p>Pri mužských osobách existujú dve možnosti:</p>
      <table class="tbl"><tr><th>Varianty</th><th>Príklad</th></tr>
      <tr><td class="k">päť + G pl + sloveso v str. rode sg</td><td><i><b>Päť</b> študentov <b>prišlo</b>.</i></td></tr>
      <tr><td class="k">piati + N pl + sloveso v pl</td><td><i><b>Piati</b> študenti <b>prišli</b>.</i> (tvary <i>piati, šiesti, siedmi, ôsmi, deviati, desiati…</i>)</td></tr></table>
      <table class="tbl"><tr><th>pád</th><th>päť (všeobecne)</th><th>piati (m. os.)</th></tr>
      <tr><td class="k">N</td><td>päť</td><td>piati</td></tr><tr><td class="k">G</td><td>piatich</td><td>piatich</td></tr><tr><td class="k">D</td><td>piatim</td><td>piatim</td></tr><tr><td class="k">A</td><td>päť</td><td>piatich</td></tr><tr><td class="k">L</td><td>piatich</td><td>piatich</td></tr><tr><td class="k">I</td><td>piatimi</td><td>piatimi</td></tr></table>
      <p><b>Neurčité číslovky</b> <i>veľa, mnoho, málo, niekoľko, koľko, toľko</i> sa správajú ako <i>päť</i>: <i>Mnoho ľudí <b>prišlo</b>. Niekoľko študentov <b>chýbalo</b>.</i> Ale <i>niekoľkí, mnohí</i> (m. os.) + pl: <i>Mnohí ľudia prišli.</i></p>
      <p><b>sto, tisíc</b> – nesklonné v spojení s počítaným: <i>so sto ľuďmi, pred tisíc rokmi</i>; <b>milión, miliarda</b> sa skloňujú ako podstatné mená: <i>dva milióny eur, päť miliónov obyvateľov</i>.</p>
      <p><b>Zlomky a desatinné čísla:</b> <i>pol (polovica), tretina, štvrtina; jedna celá päť desatín (1,5); dve tretiny voličov</i>. Desatinná <b>čiarka</b>: <i>1,5 %</i>, nie bodka.</p>` },
    { h: 'Písanie čísloviek; dátum, čas, percentá', html: `
      <ul><li><b>Základné</b> zložené číslovky píšeme <b>spolu</b>: <i>dvadsaťpäť, stodvadsaťtri, tritisícpäťsto, dvetisícdvadsaťšesť</i>; <i>milión</i> a <i>miliarda</i> osobitne: <i>dva milióny tristotisíc</i>.</li>
      <li><b>Radové</b> zložené číslovky píšeme <b>osobitne</b>: <i>dvadsiaty piaty, stý dvadsiaty</i>; číslicou s <b>bodkou</b>: <i>25. výročie, 3. ročník, 21. storočie</i>.</li>
      <li><b>Dátum</b>: <i>13. decembra 2026</i>, skrátene <i>13. 12. 2026</i> (s medzerami); radová číslovka + G mesiaca: <i>prvého mája, do 30. júna</i>. Deň v týždni: <i>v pondelok, v stredu</i>.</li>
      <li><b>Letopočty</b>: <i>v roku 1989</i>, <i>v 90. rokoch / v deväťdesiatych rokoch</i> (nie *90-tych), <i>v 19. storočí</i>, <i>1918–1938</i>.</li>
      <li><b>Čas</b>: <i>8.30 h</i> alebo <i>8:30</i>; slovom: <i>o ôsmej (hodine), o pol deviatej (= 8:30!), o štvrť na deväť (= 8:15), o trištvrte na deväť (= 8:45)</i>; oficiálne: <i>o ôsmej tridsať</i>.</li>
      <li><b>Percentá a jednotky</b> s medzerou: <i>21 %, 15 °C, 5 km, 10 €</i>; ale prídavné meno bez medzery: <i>21 % daň → 21-percentná daň (21 %-ná je nesprávne)</i>.</li>
      <li><b>Percento</b> sa skloňuje: <i>jedno percento, dve percentá, päť percent</i>; <i>päť percent voličov hlasovalo</i>.</li>
      <li>Slovom píšeme v umeleckom texte a obvykle čísla do desať a okrúhle čísla: <i>tri knihy, sto ľudí</i>; v odbornom texte číslice.</li></ul>
      <div class="box cmp">Ukrajinské <i>пів на дев’яту</i> = slovenské <i>pol deviatej</i> (8:30) – rovnaký princíp „polovica k nasledujúcej hodine“ ako v nemčine (<i>halb neun</i>), na rozdiel od angličtiny (<i>half past eight</i>).</div>` }
  ],
  vocab: [
    ['#Terminológia'], ['číslovka (numerále)', 'numeral'], ['základná číslovka', 'cardinal number'], ['radová číslovka', 'ordinal number'], ['násobná číslovka', 'multiplicative numeral'], ['druhová číslovka', 'numeral of kind'], ['skupinová číslovka', 'collective numeral'], ['určitá / neurčitá číslovka', 'definite / indefinite numeral'], ['zlomok', 'fraction'], ['desatinná čiarka', 'decimal comma'], ['letopočet', 'year (date)'], ['storočie', 'century'], ['desaťročie', 'decade'], ['tisícročie', 'millennium'], ['percento', 'per cent'], ['polovica / tretina / štvrtina', 'half / third / quarter'], ['dvojnásobok', 'double'], ['pol deviatej', 'half past eight (8:30)'], ['štvrť na deväť', 'quarter past eight (8:15)'], ['trištvrte na deväť', 'quarter to nine (8:45)']
  ],
  errors: [
    ['Na stretnutí boli dva študenti.', 'Na stretnutí boli dvaja študenti.', 'Mužské osoby → dvaja.'],
    ['Päť študentov prišli neskoro.', 'Päť študentov prišlo neskoro.', 'päť + G pl → sloveso v str. rode sg.'],
    ['Piati študenti prišlo neskoro.', 'Piati študenti prišli neskoro.', 'piati + N pl → sloveso v pl.'],
    ['Kúpil som si dve nohavice.', 'Kúpil som si dvoje nohavice.', 'Pomnožné → skupinová číslovka.'],
    ['V 90-tych rokoch bola vysoká nezamestnanosť.', 'V 90. rokoch bola vysoká nezamestnanosť.', 'Radová číslovka číslicou s bodkou.'],
    ['Daň je 23%.', 'Daň je 23 %.', 'Medzi číslom a znakom % je medzera.'],
    ['Stretneme sa o pol ôsmej, teda o ôsmej tridsať.', 'Stretneme sa o pol deviatej, teda o ôsmej tridsať.', '8:30 = pol deviatej.'],
    ['Narodil sa 5. Mája 1998.', 'Narodil sa 5. mája 1998.', 'Názvy mesiacov malým písmenom.'],
    ['Mám dvadsať päť rokov.', 'Mám dvadsaťpäť rokov.', 'Základné zložené číslovky spolu.'],
    ['Oslavujeme dvadsiatypiaty výročie.', 'Oslavujeme dvadsiate piate výročie.', 'Radové zložené osobitne + zhoda (stredný rod).'],
    ['Mnohí ľudia nesúhlasili.', 'Mnohí ľudia nesúhlasili.', 'Veta je správna (mnohí + N pl + pl slovesa).'],
    ['Inflácia dosiahla 3.5 %.', 'Inflácia dosiahla 3,5 %.', 'Desatinná čiarka.']
  ],
  fill: [
    ['V triede sú ___ (2) chlapci.', 'dvaja', 'mužské osoby'],
    ['Na stole ležia ___ (2) jablká.', 'dve', ''],
    ['V záhrade rastú ___ (3) stromy.', 'tri', ''],
    ['Pozval som ___ (3) kamarátov.', 'troch', 'A m. živ.'],
    ['Hovoril som s ___ (2) profesormi.', 'dvoma|dvomi', 'I'],
    ['Päť žien ___ (prísť – min.).', 'prišlo', ''],
    ['Piati muži ___ (prísť – min.).', 'prišli', ''],
    ['Kúpil som ___ (2 – skupinová) nožnice.', 'dvoje', ''],
    ['Zavolal som ti ___ (3-krát).', 'trikrát', ''],
    ['Stretneme sa o ___ deviatej (8:30).', 'pol', ''],
    ['Slovensko má vyše ___ (5) miliónov obyvateľov.', 'päť', ''],
    ['Daň stúpla o dve ___ (percento).', 'percentá', ''],
    ['Bolo to v ___ (20.) storočí.', 'dvadsiatom|20.', ''],
    ['Mám ___ (21) rokov.', 'dvadsaťjeden', ''],
    ['Obaja ___ (brat) prišli.', 'bratia', '']
  ],
  quiz: [
    ['Skupinová číslovka:', ['dvaja', 'dvojaký', 'dvoje', 'dvakrát'], 2],
    ['Druhová číslovka:', ['trojaký', 'tretí', 'traja', 'trikrát'], 0],
    ['„___ psy štekali.“', ['Dvaja', 'Dva', 'Dve', 'Dvoch'], 1, 'Zvieratá → dva.'],
    ['„___ dievčatá spievali.“', ['Dvaja', 'Dva', 'Dve', 'Dvoje'], 2],
    ['Správne:', ['Päť ľudí prišli.', 'Päť ľudí prišlo.', 'Piati ľudia prišlo.', 'Päť ľudia prišli.'], 1],
    ['8:45 slovom:', ['štvrť na deväť', 'pol deviatej', 'trištvrte na deväť', 'trištvrte na osem'], 2],
    ['Správne písanie:', ['dvadsať päť', 'dvadsaťpäť', 'dvadsať-päť', 'dvacaťpäť'], 1],
    ['Správne písanie radovej:', ['dvadsiatypiaty', 'dvadsiaty piaty', 'dvadsiaty-piaty', 'dvadsaťpiaty'], 1],
    ['I od „tri“:', ['tromi / troma', 'trimi', 'troch', 'trom'], 0],
    ['Násobná číslovka:', ['raz', 'prvý', 'jeden', 'jednoaký'], 0],
    ['Správny zápis dátumu:', ['13.12.2026', '13. 12. 2026', '13 12 2026', '13.12. 2026'], 1],
    ['„V ___ rokoch“ (90.)', ['90-tych', '90tych', '90.', 'devädesiatych'], 2]
  ],
  speaking: [
    ['Vymenujte druhy čísloviek a vysvetlite skloňovanie čísloviek dva a päť.', 'Číslovky delíme na <b>základné</b> (jeden, päť), <b>radové</b> (prvý, piaty), <b>násobné</b> (raz, dvakrát, dvojnásobný), <b>druhové</b> (dvojaký) a <b>skupinové</b> (dvoje – pri pomnožných podstatných menách); každý druh môže byť <b>určitý</b> aj <b>neurčitý</b> (veľa, niekoľko, mnohokrát). Číslovka <b>dva</b> má v nominatíve tvar <i>dvaja</i> pre mužské osoby, <i>dva</i> pre mužské neživotné a zvieratá a <i>dve</i> pre ženský a stredný rod; v ostatných pádoch dvoch, dvom, dvoma. Spája sa s N pl a sloveso je v pl. Číslovka <b>päť</b> sa v N a A spája s G pl a sloveso je v strednom rode sg (<i>päť žien prišlo</i>); pri mužských osobách existuje aj tvar <i>piati</i> s N pl a slovesom v pl (<i>piati študenti prišli</i>).']
  ],
  summary: ['Druhy: základné, radové, násobné, druhové, skupinové; určité × neurčité.', 'dvaja (m. os.) / dva (m. neživ., zvieratá) / dve (ž., s.); 2 – 4 + N pl + sloveso pl.', 'päť+: G pl + sloveso str. rod sg (päť žien prišlo); piati + N pl + pl (piati študenti prišli).', 'Skupinové pri pomnožných: dvoje dvere, troje nožnice.', 'Písanie: dvadsaťpäť (spolu), dvadsiaty piaty (osobitne), 25. výročie, 90. roky, 21 %, 3,5.', 'Čas: pol deviatej = 8:30, štvrť na deväť = 8:15, trištvrte na deväť = 8:45.']
});
