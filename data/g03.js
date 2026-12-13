COURSE.add({
  id: 'g03',
  thesis: 'Príslovky (stupňovanie).',
  intro: `<p>Príslovky sú <b>neohybné</b> plnovýznamové slová, ktoré vyjadrujú okolnosti deja (miesto, čas, spôsob, príčinu) alebo mieru vlastnosti. Jedinou ich gramatickou kategóriou je <b>stupňovanie</b> – a práve tam sú nepravidelnosti, ktoré sa na skúške pýtajú. Častým problémom je aj zámena <b>prídavného mena a príslovky</b> a pravopis (<i>po slovensky, naspamäť, dovidenia</i>).</p>`,
  goals: ['rozlíšiť druhy prísloviek podľa významu', 'tvoriť príslovky z prídavných mien (-o, -e, -y)', 'stupňovať príslovky pravidelne aj nepravidelne', 'odlíšiť príslovku od prídavného mena vo vete', 'správne písať príslovky (spolu/osobitne) a vyhnúť sa bohemizmom'],
  lecture: [
    { h: 'Druhy prísloviek', html: `
      <table class="tbl"><tr><th>Druh</th><th>Otázka</th><th>Príklady</th></tr>
      <tr><td class="k">miesta</td><td>kde? kam? odkiaľ? kadiaľ?</td><td>tu, tam, doma, hore, dolu, vonku, všade, nikde, ďaleko, blízko, vpravo, zľava</td></tr>
      <tr><td class="k">času</td><td>kedy? dokedy? odkedy? ako dlho? ako často?</td><td>dnes, včera, zajtra, teraz, vtedy, skoro, neskoro, vždy, nikdy, často, zriedka, ráno, večer, odvtedy, doteraz, zatiaľ</td></tr>
      <tr><td class="k">spôsobu</td><td>ako? akým spôsobom? (aj miera)</td><td>dobre, zle, rýchlo, pomaly, nahlas, pešo, po slovensky, veľmi, trochu, dosť, úplne, celkom, naspamäť</td></tr>
      <tr><td class="k">príčiny (aj účelu)</td><td>prečo? načo?</td><td>preto, naschvál, omylom, náročky, zámerne, nadarmo, zbytočne</td></tr></table>
      <p><b>Zámenné príslovky</b> ukazujú, pýtajú sa, sú neurčité alebo záporné: <i>tu, tam, tak, vtedy, kde, kedy, ako, prečo, niekde, niekedy, nejako, nikde, nikdy, nijako, všade, vždy, hocikde, kdekoľvek</i>. Používajú sa ako spojovacie výrazy vo vedľajších vetách: <i>Neviem, <b>kde</b> býva.</i></p>
      <p><b>Funkcia vo vete:</b> najčastejšie <b>príslovkové určenie</b> (<i>Býva <u>blízko</u>.</i>), ale aj súčasť prísudku (<i>Vonku je <u>teplo</u>.</i>), nezhodný prívlastok (<i>cesta <u>domov</u>, vajce <u>namäkko</u></i>), a vo vetách typu <i>Je mi <u>smutno</u>.</i></p>` },
    { h: 'Tvorenie prísloviek', html: `
      <p>Väčšina prísloviek spôsobu sa tvorí od <b>prídavných mien</b> príponami <b>-o, -e, -y</b>:</p>
      <table class="tbl"><tr><th>Prípona</th><th>Kedy</th><th>Príklady</th></tr>
      <tr><td class="k">-o</td><td>najmä po k, h, ch, g a po mnohých tvrdých spoluhláskach; aj po mäkkých</td><td>vysoký → vysoko, tichý → ticho, drahý → draho, rýchly → rýchlo, veselý → veselo, múdry → múdro, hlúpy → hlúpo, ďaleký → ďaleko, cudzí → cudzo</td></tr>
      <tr><td class="k">-e</td><td>po mnohých tvrdých spoluhláskach (n, r, l, d, t…)</td><td>pekný → pekne, dobrý → dobre, zlý → zle, presný → presne, správny → správne, slušný → slušne, smutný → smutne</td></tr>
      <tr><td class="k">-y</td><td>od prídavných mien na <b>-ský, -cký</b></td><td>slovenský → (po) slovensky, ľudský → ľudsky, praktický → prakticky, logický → logicky, politický → politicky</td></tr></table>
      <p>Pri niektorých prídavných menách existujú <b>dve príslovky s rozdielnym významom</b>: <i>smutno</i> (Je mi smutno. – stav) × <i>smutne</i> (Pozeral smutne. – spôsob); <i>veselo</i> (Bolo veselo.) × <i>vesele</i> (vesele sa usmial). Spravidla tvar na <b>-o</b> vyjadruje stav a tvar na <b>-e</b> spôsob.</p>
      <p>Ďalšie spôsoby tvorenia: <b>zrastaním</b> predložky s iným slovom: <i>naspamäť, nahlas, dohromady, zavčasu, naraz, zadarmo, nanovo, potichu, zľava, sprava</i>; od podstatných mien: <i>ráno, večer, doma, cestou, domov, kúskom</i>; od čísloviek: <i>dvakrát, po prvé, prvýkrát, dvojmo</i>.</p>
      <div class="box warn">Pozor na pravopis zrastených prísloviek: <b>spolu</b> – <i>naspamäť, nahlas, dovidenia (pozdrav), zatiaľ, napríklad, naozaj, dohromady, naraz, nakoniec, odvtedy, potichu, zadarmo, včas, navyše</i>; <b>osobitne</b> – <i>po slovensky, po anglicky, do videnia</i> (ak ide o spojenie s podstatným menom: <i>až do videnia filmu</i>), <i>na Slovensku</i>.</div>` },
    { h: 'Stupňovanie prísloviek', html: `
      <p>Stupňovať sa dajú len príslovky odvodené od <b>akostných</b> prídavných mien a niektoré príslovky miesta a času (<i>ďaleko, blízko, skoro, neskoro, často</i>). Tri stupne: <b>1. pozitív</b> (rýchlo), <b>2. komparatív</b> (rýchlejšie), <b>3. superlatív</b> (najrýchlejšie).</p>
      <h4>Pravidelné stupňovanie</h4><ul><li>prípona <b>-ejšie</b>: rýchlo → rýchl<b>ejšie</b>, presne → presn<b>ejšie</b>, múdro → múdr<b>ejšie</b>, často → čast<b>ejšie</b>, správne → správn<b>ejšie</b></li>
      <li>prípona <b>-šie</b> (často so zmenou kmeňa): draho → dra<b>h</b>šie, ticho → tichšie, mlado → mladšie, sladko → sladšie, krátko → kratšie, úzko → užšie, blízko → bližšie, nízko → nižšie, vysoko → vyššie, hlboko → hlbšie, ľahko → ľahšie, ťažko → ťažšie</li>
      <li>superlatív: <b>naj-</b> + komparatív: najrýchlejšie, najvyššie</li></ul>
      <h4>Nepravidelné (supletívne) stupňovanie</h4>
      <table class="tbl"><tr><th>pozitív</th><th>komparatív</th><th>superlatív</th></tr>
      <tr><td>dobre</td><td><b>lepšie</b></td><td>najlepšie</td></tr>
      <tr><td>zle</td><td><b>horšie</b></td><td>najhoršie</td></tr>
      <tr><td>veľa (mnoho)</td><td><b>viac</b></td><td>najviac</td></tr>
      <tr><td>málo</td><td><b>menej</b></td><td>najmenej</td></tr>
      <tr><td>pekne</td><td><b>krajšie</b></td><td>najkrajšie</td></tr>
      <tr><td>skoro</td><td><b>skôr</b></td><td>najskôr</td></tr>
      <tr><td>ďaleko</td><td><b>ďalej</b></td><td>najďalej</td></tr>
      <tr><td>rád (rada, rado)</td><td><b>radšej</b></td><td>najradšej</td></tr>
      </table>
      <p><b>Porovnanie:</b> komparatív + <b>ako / než</b>: <i>Beží rýchlejšie <b>ako</b> ja.</i> (bez čiarky, nejde o vetu) × <i>Beží rýchlejšie, <b>ako</b> sme čakali.</i> (čiarka – nasleduje veta). Zosilnenie: <i>oveľa lepšie, ešte lepšie, čím ďalej, tým horšie</i>. Elatív (veľmi vysoká miera): <i>čo najrýchlejšie, prerýchlo, veľmi dobre</i>.</p>
      <div class="box key"><b>„Čím – tým“</b>: <i>Čím skôr, tým lepšie.</i> <b>„Stále / čoraz“</b>: <i>Je čoraz teplejšie.</i> (nie *viac a viac teplejšie)</div>` },
    { h: 'Príslovka × prídavné meno; bohemizmy', html: `
      <p>Príslovka sa viaže na <b>sloveso</b> (alebo prídavné meno, inú príslovku), prídavné meno na <b>podstatné meno</b>:</p>
      <table class="tbl"><tr><th>Prídavné meno</th><th>Príslovka</th></tr>
      <tr><td>To je <b>dobrá</b> kniha.</td><td>Kniha je <b>dobre</b> napísaná.</td></tr>
      <tr><td>Máme <b>rýchly</b> vlak.</td><td>Vlak ide <b>rýchlo</b>.</td></tr>
      <tr><td><b>Lepšie</b> auto (komparatív prídavného mena, stredný rod)</td><td>Ide to <b>lepšie</b>. (komparatív príslovky)</td></tr></table>
      <p>Tvar <b>lepšie</b> môže byť prídavné meno (<i>lepšie mesto</i>) aj príslovka (<i>lepšie spí</i>) – rozhoduje, na čo sa viaže.</p>
      <h4>Nespisovné a nevhodné príslovky</h4><ul><li><i>naviac</i> → <b>navyše</b>, <b>okrem toho</b></li><li><i>zrovna</i> → <b>práve</b></li><li><i>taktiež</i> → <b>tiež, takisto</b></li><li><i>ohľadne, ohľadom</i> → <b>vzhľadom na, pokiaľ ide o</b> (predložkové výrazy)</li><li><i>doposiaľ</i> → <b>doteraz, dosiaľ</b></li><li><i>jedine</i> je spisovné (len, iba); <i>obzvlášť</i> – spisovné; <i>ihneď</i> – spisovné</li><li><i>dokonca</i>, <i>vôbec</i>, <i>stále</i> – spisovné</li></ul>` }
  ],
  vocab: [
    ['#Terminológia'], ['príslovka (adverbium)', 'adverb'], ['stupňovanie', 'comparison (of adjectives/adverbs)'], ['pozitív', 'positive degree'], ['komparatív', 'comparative'], ['superlatív', 'superlative'], ['elatív', 'elative (absolute superlative)'], ['supletívny tvar', 'suppletive form'], ['príslovkové určenie', 'adverbial (sentence member)'], ['zámenná príslovka', 'pronominal adverb'], ['neohybný slovný druh', 'indeclinable part of speech'],
    ['#Časté príslovky'], ['naspamäť', 'by heart'], ['nahlas', 'aloud'], ['potichu', 'quietly'], ['zadarmo', 'for free'], ['naschvál', 'on purpose'], ['omylom', 'by mistake'], ['zavčasu', 'early, in good time'], ['dohromady', 'together, in total'], ['navyše', 'moreover, in addition'], ['odvtedy', 'since then'], ['doteraz', 'until now'], ['čoraz', 'increasingly'], ['zriedka', 'rarely'], ['zväčša', 'mostly']
  ],
  errors: [
    ['Hovorí veľmi dobrý po slovensky.', 'Hovorí veľmi dobre po slovensky.', 'Ku slovesu sa viaže príslovka (dobre).'],
    ['Dnes je teplejšie ako včera.', 'Dnes je teplejšie ako včera.', 'Veta je správna (bez čiarky pred ako – nejde o vetu).'],
    ['Naviac musíme zaplatiť aj poplatok.', 'Navyše musíme zaplatiť aj poplatok.', 'naviac je bohemizmus.'],
    ['Zrovna som ti chcel zavolať.', 'Práve som ti chcel zavolať.', 'zrovna je bohemizmus.'],
    ['Čím skorej, tým lepšie.', 'Čím skôr, tým lepšie.', 'Komparatív od skoro je skôr.'],
    ['Mám radšie čaj ako kávu.', 'Mám radšej čaj ako kávu.', 'Komparatív od rád: radšej (nie radšie).'],
    ['Cesta bola čím ďalej viac a viac náročnejšia.', 'Cesta bola čoraz náročnejšia.', 'Pleonazmus; spisovne čoraz / stále + komparatív.'],
    ['Báseň sa naučil na spamäť.', 'Báseň sa naučil naspamäť.', 'Príslovka sa píše spolu.'],
    ['Nakoniec sme prišli zavčasu.', 'Nakoniec sme prišli zavčasu.', 'Veta je správna.'],
    ['Vlak išiel rýchlejšie, než sme čakali.', 'Vlak išiel rýchlejšie, než sme čakali.', 'Veta je správna (čiarka pred „než“ uvádzajúcim vetu).'],
    ['Bývame vysokejšie ako oni.', 'Bývame vyššie ako oni.', 'vysoko → vyššie.'],
    ['Taktiež som súhlasil.', 'Tiež som súhlasil.', 'taktiež je bohemizmus.']
  ],
  fill: [
    ['Dobre – lepšie – ___.', 'najlepšie', ''],
    ['Zle – ___ – najhoršie.', 'horšie', ''],
    ['Málo – ___ – najmenej.', 'menej', ''],
    ['Ďaleko – ___ – najďalej.', 'ďalej', ''],
    ['Vysoko – ___ – najvyššie.', 'vyššie', ''],
    ['Draho – ___ – najdrahšie.', 'drahšie', ''],
    ['Rád – ___ – najradšej.', 'radšej', ''],
    ['Čím ___ (skoro), tým lepšie.', 'skôr', ''],
    ['Hovorí ___ (slovenský) veľmi dobre.', 'po slovensky', ''],
    ['Básničku sa naučila ___ (na pamäť – príslovka).', 'naspamäť', ''],
    ['Ceny sú ___ (čoraz/stále) vyššie.', 'čoraz|stále', ''],
    ['Pracuje ___ (presný) ako hodinky.', 'presne', ''],
    ['___ (navyše), musíme to stihnúť do piatku.', 'Navyše', ''],
    ['Je mi ___ (smutný – stav).', 'smutno', '']
  ],
  quiz: [
    ['Komparatív od „pekne“:', ['peknejšie', 'krajšie', 'peknšie', 'viac pekne'], 1],
    ['Komparatív od „skoro“:', ['skorej', 'skôr', 'skoršie', 'skorejšie'], 1],
    ['Ktorá príslovka je príslovka spôsobu?', ['včera', 'tam', 'nahlas', 'preto'], 2],
    ['„Omylom“ je príslovka:', ['miesta', 'času', 'spôsobu', 'príčiny'], 3],
    ['Ktorá príslovka sa NEDÁ stupňovať?', ['rýchlo', 'často', 'včera', 'ďaleko'], 2],
    ['Bohemizmus je:', ['navyše', 'naviac', 'okrem toho', 'tiež'], 1],
    ['Správne písanie:', ['na spamäť', 'naspamäť', 'na-spamäť', 'naspamet'], 1],
    ['„Lepšie“ v spojení „lepšie mesto“ je:', ['príslovka', 'prídavné meno', 'sloveso', 'častica'], 1],
    ['Kde je čiarka správne?', ['Je vyšší, ako ja.', 'Je vyšší ako ja.', 'Je, vyšší ako ja.', 'Je vyšší ako, ja.'], 1],
    ['Superlatív od „veľa“:', ['najveľa', 'najviac', 'najväčšie', 'najviacej'], 1],
    ['Príslovka od „logický“:', ['logicko', 'logicky', 'logicke', 'logickejšie'], 1],
    ['„Čím ďalej, ___ horšie.“', ['tak', 'tým', 'to', 'čím'], 1]
  ],
  speaking: [
    ['Charakterizujte príslovky a vysvetlite ich stupňovanie.', 'Príslovky sú <b>neohybné plnovýznamové</b> slová, ktoré vyjadrujú okolnosti deja – <b>miesto</b> (tu, doma), <b>čas</b> (dnes, vždy), <b>spôsob</b> (dobre, nahlas) a <b>príčinu</b> (preto, omylom). Vo vete sú najčastejšie príslovkovým určením. Jedinou gramatickou kategóriou je <b>stupňovanie</b> – majú ho príslovky od akostných prídavných mien. Pravidelne sa komparatív tvorí príponou -ejšie alebo -šie (rýchlejšie, drahšie, vyššie) a superlatív predponou naj-. Nepravidelne sa stupňuje dobre – lepšie, zle – horšie, veľa – viac, málo – menej, pekne – krajšie, skoro – skôr, ďaleko – ďalej, rád – radšej.']
  ],
  summary: ['Druhy: miesta, času, spôsobu (aj miery), príčiny; zámenné príslovky (tu, kde, nikdy…).', 'Tvorenie: -o (vysoko, ticho), -e (pekne, dobre), -y (po slovensky, prakticky); zrastanie (naspamäť, nahlas).', 'Stupňovanie: -ejšie / -šie + naj-; vyššie, nižšie, bližšie, užšie, drahšie.', 'Nepravidelné: lepšie, horšie, viac, menej, krajšie, skôr, ďalej, radšej.', 'ako/než: čiarka len pred vetou; čím – tým; čoraz + komparatív.', 'Bohemizmy: naviac → navyše, zrovna → práve, taktiež → tiež, doposiaľ → doteraz.']
});
