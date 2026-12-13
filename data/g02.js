COURSE.add({
  id: 'g02',
  thesis: 'Zámená (druhy zámen, deklinačné kategórie).',
  intro: `<p>Zámená zastupujú podstatné alebo prídavné mená a ukazujú na osoby, veci a vlastnosti. Pre cudzincov sú náročné <b>krátke a dlhé tvary</b> (mne/mi, jeho/ho/neho), zvratné <b>svoj</b> a <b>sa/si</b>, a pravopis <b>mojím × mojim</b>. Toto sú typické „chytáky“ gramatického testu.</p>`,
  goals: ['vymenovať a rozlíšiť druhy zámen', 'skloňovať osobné zámená vrátane krátkych a dlhých tvarov', 'správne používať zvratné zámená seba/sa/si a svoj', 'rozlíšiť pravopis mojím/mojim, naším/našim, ním/nim', 'skloňovať ten, všetok, kto, čo, ktorý'],
  lecture: [
    { h: 'Druhy zámen', html: `
      <table class="tbl"><tr><th>Druh</th><th>Zámená</th><th>Príklad</th></tr>
      <tr><td class="k">osobné</td><td>ja, ty, on, ona, ono, my, vy, oni, ony; <b>zvratné</b> seba (sa, si)</td><td><i>On sa mi páči.</i></td></tr>
      <tr><td class="k">privlastňovacie</td><td>môj, tvoj, jeho, jej, náš, váš, ich; <b>zvratné</b> svoj</td><td><i>Zober si svoj kufor.</i></td></tr>
      <tr><td class="k">ukazovacie</td><td>ten, tá, to; tento, tamten, onen, taký, toľký, tenže; (príslovkové: tu, tam, vtedy, tak)</td><td><i>Taký dom by som chcel.</i></td></tr>
      <tr><td class="k">opytovacie</td><td>kto, čo, aký, ktorý, čí, koľký</td><td><i>Čí je to kabát?</i></td></tr>
      <tr><td class="k">vzťažné</td><td>ktorý, aký, čí, kto, čo, koľký (uvádzajú vedľajšie vety)</td><td><i>Muž, ktorého som stretol…</i></td></tr>
      <tr><td class="k">neurčité</td><td>niekto, niečo, nejaký, niektorý, ktosi, čosi, hocikto, ktokoľvek, dakto, voľakto, všeličo</td><td><i>Hocikto ti to povie.</i></td></tr>
      <tr><td class="k">záporné</td><td>nikto, nič, nijaký / žiadny, ničí</td><td><i>Nikto nič nevidel.</i> (dvojitý zápor!)</td></tr>
      <tr><td class="k">vymedzovacie</td><td>sám, každý, všetok, iný, istý, samý, ten istý</td><td><i>Všetci prišli.</i></td></tr></table>
      <p>Podľa toho, čo zastupujú: <b>substantívne</b> (ja, ty, kto, čo, niekto, nikto) a <b>adjektívne</b> (môj, ten, aký, ktorý, každý) zámená.</p>
      <div class="box key"><b>Dvojitý zápor</b> je v slovenčine povinný: <i>Nikto <u>ne</u>prišiel. Nič <u>ne</u>viem. Nikdy som tam <u>ne</u>bol.</i> (na rozdiel od angličtiny).</div>` },
    { h: 'Osobné zámená: dlhé a krátke tvary', html: `
      <table class="tbl"><tr><th>pád</th><th>ja</th><th>ty</th><th>on / ono</th><th>ona</th><th>seba</th></tr>
      <tr><td class="k">N</td><td>ja</td><td>ty</td><td>on / ono</td><td>ona</td><td>—</td></tr>
      <tr><td class="k">G</td><td><b>mňa</b>, ma</td><td><b>teba</b>, ťa</td><td><b>jeho</b>, ho, neho (preňho)</td><td><b>jej</b>, nej</td><td>seba</td></tr>
      <tr><td class="k">D</td><td><b>mne</b>, mi</td><td><b>tebe</b>, ti</td><td><b>jemu</b>, mu, nemu</td><td><b>jej</b>, nej</td><td>sebe, <b>si</b></td></tr>
      <tr><td class="k">A</td><td><b>mňa</b>, ma</td><td><b>teba</b>, ťa</td><td><b>jeho</b>, ho, neho, (naň, oň); ono: <b>ho</b>, (naň)</td><td><b>ju</b>, ňu</td><td>seba, <b>sa</b></td></tr>
      <tr><td class="k">L</td><td>(o) mne</td><td>tebe</td><td>ňom</td><td>nej</td><td>sebe</td></tr>
      <tr><td class="k">I</td><td>mnou</td><td>tebou</td><td><b>ním</b></td><td>ňou</td><td>sebou</td></tr></table>
      <table class="tbl"><tr><th>pád</th><th>my</th><th>vy</th><th>oni / ony</th></tr>
      <tr><td class="k">N</td><td>my</td><td>vy</td><td>oni (m. živ.) / ony</td></tr>
      <tr><td class="k">G</td><td>nás</td><td>vás</td><td>ich, nich</td></tr>
      <tr><td class="k">D</td><td>nám</td><td>vám</td><td>im, <b>nim</b></td></tr>
      <tr><td class="k">A</td><td>nás</td><td>vás</td><td>ich, nich (m. živ.); ich, ne (ostatné)</td></tr>
      <tr><td class="k">L</td><td>nás</td><td>vás</td><td>nich</td></tr>
      <tr><td class="k">I</td><td>nami</td><td>vami</td><td>nimi</td></tr></table>
      <h4>Kedy dlhý a kedy krátky tvar?</h4><ul><li><b>Dlhý tvar</b> (mňa, mne, teba, tebe, jeho, jemu): pri <b>dôraze</b> a <b>kontraste</b>, na <b>začiatku vety</b>, samostatne v odpovedi: <i>Mne sa to nepáči (ale jemu áno). – Komu? – Jemu.</i></li>
      <li><b>Krátky tvar</b> (ma, mi, ťa, ti, ho, mu): bez dôrazu, nikdy na začiatku vety – stojí ako <b>príklonka</b> na druhom mieste: <i>Páči sa mi to. Videl som ho.</i></li>
      <li><b>Po predložke</b> sa pri 3. osobe používajú tvary s <b>n-</b>: <i>k nemu, od neho, s ním, o nej, pre nich, medzi nimi</i>; pri 1. a 2. osobe dlhé tvary: <i>pre mňa, ku mne, o tebe</i>. Knižné stiahnuté tvary: <i>preňho, naň, oň, zaň, doň</i> (<i>Myslím naň.</i>).</li></ul>` },
    { h: 'Zvratné zámená: seba, sa, si, svoj', html: `
      <p><b>Seba / sebe / sebou</b> sa vzťahuje na <b>podmet vety</b> vo všetkých osobách: <i>Hovorím o sebe. Máš to so sebou? Pozrel sa na seba do zrkadla.</i> (nie: *Pozrel sa na neho, ak ide o tú istú osobu).</p>
      <p><b>Sa</b> (A) a <b>si</b> (D) sú krátke tvary; zároveň tvoria <b>zvratné slovesá</b>: <i>smiať sa, báť sa, páčiť sa; všimnúť si, sadnúť si, uvedomiť si</i>. Rozdiel: <i>Umyl sa.</i> (seba celého) × <i>Umyl si ruky.</i> (sebe ruky).</p>
      <p><b>Svoj</b> – privlastňovacie zvratné zámeno sa používa, keď <b>vlastník je totožný s podmetom</b> vety:</p>
      <ul><li><i>Peter zavolal <b>svojej</b> mame.</i> (Petrovej mame) × <i>Peter zavolal <b>jeho</b> mame.</i> (mame niekoho iného!)</li>
      <li><i>Mám rád <b>svoju</b> prácu.</i> (častejšie a vhodnejšie ako <i>moju</i>) – v 1. a 2. osobe je <i>môj/tvoj</i> možné, ale <i>svoj</i> je typickejšie.</li>
      <li>V 3. osobe je rozlíšenie <b>povinné</b>: <i>Jana a Eva prišli so svojimi deťmi.</i> (s vlastnými) × <i>s ich deťmi</i> (s deťmi iných ľudí).</li></ul>
      <div class="box cmp">Ukrajinčina (свій), poľština (swój) a čeština (svůj) majú rovnaké pravidlo – angličtina ho nemá (<i>his</i> je dvojznačné).</div>` },
    { h: 'Skloňovanie a pravopis: mojím × mojim, ten, všetok, kto, čo, ktorý', html: `
      <table class="tbl"><tr><th>pád</th><th>môj (m./s.)</th><th>moja</th><th>pl (m. živ. / ostatné)</th></tr>
      <tr><td class="k">N</td><td>môj / moje</td><td>moja</td><td>moji / moje</td></tr>
      <tr><td class="k">G</td><td>môjho</td><td>mojej</td><td>mojich</td></tr>
      <tr><td class="k">D</td><td>môjmu</td><td>mojej</td><td><b>mojim</b></td></tr>
      <tr><td class="k">A</td><td>môjho (živ.) / môj / moje</td><td>moju</td><td>mojich / moje</td></tr>
      <tr><td class="k">L</td><td>mojom</td><td>mojej</td><td>mojich</td></tr>
      <tr><td class="k">I</td><td><b>mojím</b></td><td>mojou</td><td>mojimi</td></tr></table>
      <div class="box warn"><b>Pravidlo dĺžky:</b> <b>I sg</b> (s kým? s čím?) má <b>dlhé í</b> – <i>s mojím, tvojím, svojím, naším, vaším bratom; s ním; s tým</i>. <b>D pl</b> (komu? čomu?) má <b>krátke i</b> – <i>k mojim, tvojim, svojim, našim, vašim rodičom; k nim</i>.<br>Výnimka: zámeno <b>ten</b> má dlhé <b>tým</b> v oboch pádoch: <i>s tým človekom</i> (I sg) aj <i>tým ľuďom</i> (D pl).<br>Pomôcka: <i>„S mojím (í) dlhým priateľstvom k mojim (i) krátkym známym.“</i></div>
      <table class="tbl"><tr><th>pád</th><th>ten / to</th><th>tá</th><th>pl: tí (m. živ.) / tie</th><th>všetok</th></tr>
      <tr><td class="k">N</td><td>ten / to</td><td>tá</td><td>tí / tie</td><td>všetok, všetka, všetko; pl všetci / všetky</td></tr>
      <tr><td class="k">G</td><td>toho</td><td>tej</td><td>tých</td><td>všetkého, všetkej; všetkých</td></tr>
      <tr><td class="k">D</td><td>tomu</td><td>tej</td><td>tým</td><td>všetkému; všetkým</td></tr>
      <tr><td class="k">A</td><td>toho / ten / to</td><td>tú</td><td>tých / tie</td><td>všetkého / všetok; všetkých / všetky</td></tr>
      <tr><td class="k">L</td><td>tom</td><td>tej</td><td>tých</td><td>všetkom; všetkých</td></tr>
      <tr><td class="k">I</td><td>tým</td><td>tou</td><td>tými</td><td>všetkým; všetkými</td></tr></table>
      <p><b>kto</b>: koho, komu, koho, o kom, s kým · <b>čo</b>: čoho, čomu, čo, o čom, s čím · <b>ktorý</b> sa skloňuje ako prídavné meno pekný: <i>ktorého, ktorému, o ktorom, s ktorým; ktorí (m. živ.) / ktoré</i>.</p>
      <div class="box key"><b>Vzťažné „ktorý“:</b> rod a číslo preberá od podstatného mena, na ktoré odkazuje; <b>pád</b> sa riadi funkciou vo vedľajšej vete: <i>To je <b>žena</b>, <b>ktorú</b> (A, ž. r.) som videl. Hovoril som so <b>študentmi</b>, <b>ktorí</b> (N pl m. živ.) prišli z Kyjeva. Mesto, <b>v ktorom</b> (L) bývam…</i></div>
      <h4>Ďalšie problémy</h4><ul><li><b>Vykanie</b> v listoch: veľké písmeno <i>Vy, Vás, Vám, Váš, Vaša</i> (zdvorilosť voči adresátovi).</li><li><b>nijaký / žiadny</b> – obe sú dnes spisovné.</li><li>„jenž, jehož“ – bohemizmy, v slovenčine neexistujú → <i>ktorý</i>.</li><li>nadužívanie <b>ten</b> ako člena („ten Peter“) je hovorové.</li><li><b>čí</b>: <i>čí, čia, čie; čieho, čiemu</i> – <i>Čie sú tie kľúče?</i></li></ul>` }
  ],
  vocab: [
    ['#Terminológia'], ['zámeno (pronomen)', 'pronoun'], ['osobné zámeno', 'personal pronoun'], ['privlastňovacie zámeno', 'possessive pronoun'], ['ukazovacie zámeno', 'demonstrative pronoun'], ['opytovacie zámeno', 'interrogative pronoun'], ['vzťažné zámeno', 'relative pronoun'], ['neurčité zámeno', 'indefinite pronoun'], ['záporné zámeno', 'negative pronoun'], ['vymedzovacie zámeno', 'determiner, delimiting pronoun'], ['zvratné zámeno', 'reflexive pronoun'], ['dlhý / krátky tvar', 'long (stressed) / short (clitic) form'], ['príklonka (enklitika)', 'clitic'], ['dôraz', 'emphasis, stress'], ['dvojitý zápor', 'double negation'], ['substantívne / adjektívne zámeno', 'pronominal noun / pronominal adjective'], ['vykanie / tykanie', 'formal / informal address']
  ],
  errors: [
    ['Stretol som sa s mojim kamarátom.', 'Stretol som sa so svojím kamarátom.', 'I sg → dlhé í (mojím/svojím); navyše vlastník = podmet → svoj.'],
    ['Napíšem mojim rodičom list.', 'Napíšem svojim rodičom list.', 'D pl → krátke i; vhodnejšie svoj.'],
    ['Peter išiel s jeho sestrou do kina.', 'Peter išiel so svojou sestrou do kina.', 'Ak je to Petrova sestra, musí byť „svojou“.'],
    ['Mi sa to veľmi páči.', 'Mne sa to veľmi páči. / Veľmi sa mi to páči.', 'Krátky tvar nemôže stáť na začiatku vety.'],
    ['Nikto mi nič nepovedal.', 'Nikto mi nič nepovedal.', 'Veta je správna – dvojitý zápor.'],
    ['Žena, ktorá som videl, bola učiteľka.', 'Žena, ktorú som videl, bola učiteľka.', 'Vo vedľajšej vete je zámeno predmetom → A: ktorú.'],
    ['Študenti, ktoré prišli z Kyjeva, hovoria dobre po slovensky.', 'Študenti, ktorí prišli z Kyjeva, hovoria dobre po slovensky.', 'Mužské životné v pl → ktorí.'],
    ['Pôjdem k nemu a dám mu to.', 'Pôjdem k nemu a dám mu to.', 'Veta je správna (po predložke n-tvar, bez dôrazu krátky).'],
    ['Všetky študenti prišli načas.', 'Všetci študenti prišli načas.', 'všetci – m. živ. pl; všetky – ostatné rody.'],
    ['Ďakujem vám za Váš list. (v liste)', 'Ďakujem Vám za Váš list.', 'V liste sa vykanie píše veľkým písmenom dôsledne.'],
    ['Rozprávali sme sa s tými ľuďmi, tým som to aj vysvetlil.', 'Rozprávali sme sa s tými ľuďmi, tým som to aj vysvetlil.', 'Veta je správna – „tým“ (D pl) je dlhé.'],
    ['Čo sa týka mňa, súhlasím.', 'Čo sa týka mňa, súhlasím. / Pokiaľ ide o mňa, súhlasím.', 'Veta je správna (týka sa koho – G).']
  ],
  fill: [
    ['Hovoril som s ___ (môj) bratom.', 'mojím|svojím', 'I sg → dlhé í'],
    ['Pošli to ___ (náš) susedom.', 'našim', 'D pl → krátke i'],
    ['Išiel som tam s ___ (on).', 'ním', 'I sg'],
    ['Dal som to ___ (oni) včera.', 'im', ''],
    ['Pôjdem k ___ (oni) zajtra.', 'nim', 'po predložke n-tvar, D pl krátke i'],
    ['___ (ja) sa to nepáči, ale jemu áno.', 'Mne', 'dôraz → dlhý tvar'],
    ['Zavolaj ___ (svoj) mame.', 'svojej', ''],
    ['To je dom, v ___ (ktorý) som sa narodil.', 'ktorom', 'L'],
    ['___ (všetok) ľudia sú si rovní.', 'Všetci', ''],
    ['S ___ (kto) si tam bol?', 'kým', ''],
    ['O ___ (čo) hovoríte?', 'čom', ''],
    ['___ (čí) je to auto?', 'Čie', 'stredný rod'],
    ['Poznám ___ (ona) už dlho.', 'ju', 'A – krátky tvar'],
    ['Nikto ___ (prísť – zápor, min. čas).', 'neprišiel', 'dvojitý zápor'],
    ['Myslím na ___ (ty) každý deň.', 'teba', 'po predložke dlhý tvar']
  ],
  quiz: [
    ['Správny tvar: „Stretol som sa s ___ učiteľom.“', ['mojim', 'mojím', 'môjim', 'mojom'], 1],
    ['Správny tvar: „Ďakujem ___ rodičom.“', ['svojím', 'svojim', 'svojich', 'svojom'], 1],
    ['Zámeno „ktosi“ je:', ['opytovacie', 'neurčité', 'záporné', 'vzťažné'], 1],
    ['Zámeno „každý“ je:', ['ukazovacie', 'vymedzovacie', 'neurčité', 'privlastňovacie'], 1],
    ['Ktorá veta je správna?', ['Ho som videl.', 'Videl som ho.', 'Som ho videl.', 'Videl ho som.'], 1, 'Príklonky stoja na 2. mieste v poradí: pomocné sloveso (som) – zámeno (ho).'],
    ['„Jana prišla so ___ priateľom.“ (Janin priateľ)', ['jej', 'svojím', 'jejím', 'jeho'], 1],
    ['I sg zámena „ten“:', ['tým', 'tím', 'tom', 'tou'], 0],
    ['D pl zámena „ten“:', ['tim', 'tým', 'tých', 'tými'], 1],
    ['„Nikto nič ___.“', ['vedel', 'nevedel', 'nevedeli', 'nevie nič'], 1],
    ['N pl m. živ. zámena „môj“:', ['moje', 'moji', 'mojí', 'mojich'], 1],
    ['Ktoré slovo je bohemizmus?', ['ktorý', 'jenž', 'žiadny', 'nijaký'], 1],
    ['Kde sa píše veľké písmeno?', ['Vy v liste adresovanom jednej osobe', 'vy v románe', 'my v článku', 'nikde'], 0]
  ],
  speaking: [
    ['Vymenujte druhy zámen a uveďte príklady.', 'Zámená delíme na <b>osobné</b> (ja, ty, on…, zvratné seba), <b>privlastňovacie</b> (môj, tvoj, jeho, jej, náš, váš, ich, zvratné svoj), <b>ukazovacie</b> (ten, tento, taký, toľký), <b>opytovacie</b> (kto, čo, aký, ktorý, čí), <b>vzťažné</b> (ktorý, aký, čí – uvádzajú vedľajšie vety), <b>neurčité</b> (niekto, niečo, nejaký, hocikto, ktosi), <b>záporné</b> (nikto, nič, nijaký) a <b>vymedzovacie</b> (sám, každý, všetok, iný). Podľa funkcie rozlišujeme substantívne a adjektívne zámená. Majú gramatické kategórie rodu, čísla a pádu; osobné zámená aj osobu.'],
    ['Vysvetlite rozdiel medzi dlhými a krátkymi tvarmi osobných zámen a použitie zámena „svoj“.', 'Dlhé tvary (mne, jemu, teba) používame pri <b>dôraze</b>, na <b>začiatku vety</b> a po predložkách; krátke tvary (mi, mu, ťa) sú <b>príklonky</b> – stoja bez dôrazu na druhom mieste vo vete a nemôžu ju začínať. Po predložke má 3. osoba tvar s n- (k nemu, s ním). Zámeno <b>svoj</b> vyjadruje, že vlastníkom je <b>podmet</b> vety: „Peter zavolal svojej mame“ – teda vlastnej. „Jeho mame“ by znamenalo mame inej osoby.']
  ],
  summary: ['8 druhov: osobné, privlastňovacie, ukazovacie, opytovacie, vzťažné, neurčité, záporné, vymedzovacie.', 'Dlhé tvary (mne, jemu) – dôraz, začiatok vety, po predložke; krátke (mi, mu) – príklonky na 2. mieste.', 'Po predložke 3. osoba n-: k nemu, s ním, o nej, pre nich.', 'svoj/seba – vlastník = podmet (povinné v 3. os.).', 'I sg dlhé í (mojím, naším, ním), D pl krátke i (mojim, našim, nim); ten: tým v oboch.', 'Dvojitý zápor; ktorý – rod/číslo podľa podst. mena, pád podľa funkcie; Vy/Vám v listoch.']
});
