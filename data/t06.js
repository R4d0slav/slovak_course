COURSE.add({
  id: 't06',
  thesis: 'Ekológia v praxi – čo môže jednotlivec prispieť k ochrane životného prostredia (zodpovedná spotreba, recyklácia, zmena stravovania). Klimatická zmena – príčiny, budúcnosť planéty a možné riešenia (udržateľný rozvoj, obnoviteľné zdroje, ochrana biodiverzity), zarábanie na ekologickom životnom štýle (greenwashing). Ekológia a vzdelávanie, ekologický aktivizmus.',
  intro: `<p>Pri téme ekológie skúšajúci oceňujú <b>presnú terminológiu</b> (emisie, skleníkové plyny, uhlíková neutralita, obehová ekonomika) a schopnosť hovoriť o <b>konkrétnych slovenských súvislostiach</b> – suchu, kalamitách v lesoch, medveďoch, znečistení ovzdušia či zálohovaní obalov (od roku 2022).</p>`,
  goals: ['vysvetliť príčiny a dôsledky klimatickej zmeny', 'pomenovať hlavné globálne ekologické problémy', 'rozlíšiť udržateľnosť a greenwashing', 'opísať opatrenia jednotlivca, štátu a medzinárodného spoločenstva', 'zhodnotiť formy environmentálneho aktivizmu'],
  lecture: [
    { h: 'Globálne ekologické problémy', html: `
      <table class="tbl"><tr><th>Problém</th><th>Príčiny</th><th>Dôsledky</th></tr>
      <tr><td class="k">Klimatická zmena</td><td>skleníkové plyny (CO₂, metán, oxid dusný) zo spaľovania fosílnych palív (uhlie, ropa, plyn), doprava, priemysel, intenzívny chov dobytka, odlesňovanie</td><td>globálne otepľovanie, extrémne počasie (suchá, povodne, vlny horúčav), topenie ľadovcov, stúpanie hladiny morí, klimatická migrácia</td></tr>
      <tr><td class="k">Znečistenie ovzdušia</td><td>doprava, priemysel, vykurovanie tuhým palivom (smog)</td><td>respiračné choroby, predčasné úmrtia, kyslé dažde</td></tr>
      <tr><td class="k">Znečistenie vody a pôdy</td><td>chemikálie, pesticídy, hnojivá, odpadové vody, plasty, mikroplasty</td><td>otrava ekosystémov, kontaminácia potravín, „mŕtve zóny“ v moriach</td></tr>
      <tr><td class="k">Úbytok biodiverzity</td><td>ničenie biotopov, monokultúry, pytliactvo, invázne druhy, klimatická zmena</td><td>vymieranie druhov (opeľovače – včely), narušenie potravinových reťazcov</td></tr>
      <tr><td class="k">Odlesňovanie</td><td>ťažba dreva, rozširovanie poľnohospodárstva (sója, palmový olej, pastviny), požiare</td><td>úbytok kyslíka a pohlcovania CO₂, erózia, strata domova pre zvieratá a domorodé národy</td></tr>
      <tr><td class="k">Nedostatok vody</td><td>sucho, nadmerné čerpanie, plytvanie, znečistenie</td><td>neúroda, hlad, konflikty o vodu, migrácia</td></tr></table>
      <p>Ďalšie: <b>odpad</b> (skládky, plastový ostrov v Tichom oceáne), <b>svetelný a hlukový smog</b>, ozónová diera (úspešný príbeh – Montrealský protokol 1987 zakázal freóny).</p>
      <div class="box key"><b>Slovensko:</b> sucho a pokles podzemných vôd (Žitný ostrov), kalamity v lesoch (podkôrnik, víchrice – Tatry 2004), spor o ťažbu dreva v národných parkoch, smog z kotlov v obciach, nelegálne skládky, problém s medveďmi (konflikty ľudí a zveri), znečistenie po priemysle (Chemko Strážske – PCB). Pozitíva: zálohovanie PET fliaš a plechoviek od 1. 1. 2022, veľká zásoba pitnej vody, chránené územia (9 národných parkov).</div>` },
    { h: 'Udržateľnosť, zodpovedná spotreba a greenwashing', html: `
      <p><b>Trvalo udržateľný rozvoj</b> (definícia Brundtlandovej správy, 1987) = rozvoj, ktorý uspokojuje potreby súčasnej generácie bez toho, aby ohrozil schopnosť budúcich generácií uspokojovať svoje potreby. Tri piliere: ekologický, ekonomický, sociálny. OSN prijala v roku 2015 <b>17 cieľov udržateľného rozvoja</b> (Agenda 2030).</p>
      <p><b>Zodpovedná spotreba:</b> pravidlo <b>5R</b> – <i>refuse</i> (odmietni zbytočné), <i>reduce</i> (obmedz), <i>reuse</i> (použi znova), <i>recycle</i> (recykluj), <i>rot</i> (kompostuj). Zero waste, kapsulový šatník, second hand, oprava namiesto vyhadzovania, lokálne a sezónne potraviny, menej mäsa, menej letov. <b>Obehová (cirkulárna) ekonomika</b> namiesto lineárnej („vyrob – použi – vyhoď“). Problém: <b>rýchla móda (fast fashion)</b> a plánované zastarávanie výrobkov.</p>
      <p><b>Greenwashing</b> („zelené vymývanie“) = klamlivé marketingové tvrdenia, ktoré vytvárajú dojem, že firma alebo výrobok je ekologickejší, než v skutočnosti je. Príklady: vágne pojmy („eko“, „prírodný“, „zelený“) bez dôkazov, zelené obaly a obrázky listov, zvýraznenie jednej drobnosti (papierové slamky) pri zamlčaní hlavného dopadu, „uhlíková neutralita“ dosiahnutá len kúpou pochybných kompenzácií (offsetov), vymyslené certifikáty. EÚ greenwashing reguluje – smernica zakazuje všeobecné environmentálne tvrdenia bez dôkazu.</p>
      <div class="box tip"><b>Ako rozpoznať greenwashing:</b> hľadaj konkrétne údaje a overené certifikáty (EÚ Ecolabel, FSC, Fairtrade, BIO), pýtaj sa, čo firma robí s hlavným zdrojom emisií, nedaj sa oklamať farbou obalu.</div>` },
    { h: 'Ochrana životného prostredia: jednotlivec – štát – svet', html: `
      <h4>Jednotlivec</h4><p>triedenie odpadu, menej plastov, šetrenie energiou a vodou, verejná doprava, bicykel, vlak namiesto lietadla, menej mäsa, zodpovedné nakupovanie, dobrovoľníctvo, voľba politikov, tlak na firmy. Diskusia: <i>má jednotlivec vôbec vplyv?</i> – kritici upozorňujú, že pojem „uhlíková stopa“ spopularizovala ropná spoločnosť BP, aby presunula zodpovednosť na spotrebiteľov.</p>
      <h4>Štát</h4><p>legislatíva (emisné limity, zákon o odpadoch), podpora obnoviteľných zdrojov (slnko, vietor, voda, biomasa, geotermálna energia), zatepľovanie, dotácie na tepelné čerpadlá a elektromobily, ekologické dane, chránené územia, environmentálna výchova, Slovenská inšpekcia životného prostredia. Na Slovensku tvorí veľkú časť výroby elektriny <b>jadrová energia</b> (Mochovce, Jaslovské Bohunice) – nízkouhlíková, ale s problémom jadrového odpadu.</p>
      <h4>Medzinárodné spoločenstvo</h4><ul><li><b>Konferencia OSN v Riu de Janeiro (1992)</b> – Rámcový dohovor OSN o zmene klímy</li><li><b>Kjótsky protokol (1997)</b> – prvé záväzné znižovanie emisií pre vyspelé krajiny</li><li><b>Parížska dohoda (2015)</b> – udržať otepľovanie výrazne pod 2 °C, ideálne 1,5 °C oproti predindustriálnemu obdobiu</li><li>každoročné klimatické konferencie <b>COP</b></li><li><b>Európska zelená dohoda (Green Deal, 2019)</b> – klimatická neutralita EÚ do roku 2050, zníženie emisií o 55 % do 2030 (balík „Fit for 55“), obchodovanie s emisnými povolenkami</li></ul>` },
    { h: 'Zmena stravovania a ekológia a vzdelávanie', html: `
      <p><b>Strava a klíma:</b> potravinový systém tvorí približne štvrtinu až tretinu svetových emisií. Najväčšiu stopu má hovädzie mäso a mliečne výrobky (metán, pôda, voda). Možnosti: <i>flexitariánstvo</i> (menej mäsa), vegetariánstvo, veganstvo, lokálne a sezónne potraviny, menej plytvania (v EÚ sa vyhodí asi 130 kg jedla na osobu ročne), komunitné záhrady, bedničky od farmárov. Kritika: rastlinná strava nemusí byť dostupná pre všetkých; dovážané avokádo či sója majú tiež stopu.</p>
      <p><b>Environmentálna výchova:</b> na Slovensku je <i>prierezovou témou</i> – nie samostatným predmetom, ale súčasťou biológie, geografie, chémie. Formy: projektové vyučovanie, školské záhrady, Zelená škola (medzinárodný program Eco-Schools), lesná pedagogika, exkurzie, dobrovoľnícke dni. Dôležitá je aj <b>klimatická gramotnosť</b> – chápať vedecké poznatky (správy IPCC), rozpoznať dezinformácie o klíme a nepodľahnúť klimatickej úzkosti (eko-anxiete), ale premeniť ju na konanie.</p>` },
    { h: 'Environmentálny aktivizmus', html: `
      <p><b>Formy:</b> petície a pripomienkovanie zákonov, demonštrácie (Fridays for Future – školský štrajk za klímu Grety Thunbergovej od 2018), občianska neposlušnosť (blokády ciest, „prilepovanie“ sa k cestám – Last Generation, Extinction Rebellion), súdne spory (klimatické žaloby – napr. švajčiarske seniorky vyhrali v roku 2024 na Európskom súde pre ľudské práva), bojkot firiem, priama ochrana (ľudia v lesoch proti ťažbe), dobrovoľnícke brigády, kampane na sociálnych sieťach, vzdelávanie.</p>
      <p><b>Na Slovensku:</b> Vlk (ochrana lesov, divočiny), Greenpeace Slovensko, Priatelia Zeme, Klimatická koalícia, Bratislavské regionálne ochranárske združenie (BROZ), iniciatíva <i>My sme les</i> (2018), protest proti ťažbe zlata v Kremnici či uránu pri Košiciach (Jahodná).</p>
      <p><b>Účinnosť a hranice:</b> aktivizmus nastoľuje tému (agenda-setting), mobilizuje mladých, vytvára tlak na politikov – mnohé zákony vznikli vďaka nemu. Radikálne akcie (polievanie obrazov v galériách, blokovanie sanitky na diaľnici) však môžu vyvolať odpor verejnosti a poškodiť vec. Hranica: nenásilie, bezpečnosť ľudí, rešpekt k zákonu – alebo vedomé porušenie zákona a prijatie trestu (občianska neposlušnosť v tradícii Thoreaua, Gándhího, M. L. Kinga).</p>
      <div class="box cmp">Porovnaj: ekologické dôsledky vojny na Ukrajine – zničenie Kachovskej priehrady (2023), mínové polia, znečistená pôda; Černobyľ (1986) ako historická ekologická katastrofa, ktorá zasiahla aj Slovensko.</div>` }
  ],
  vocab: [
    ['#Klíma a znečistenie'], ['klimatická zmena', 'climate change'], ['globálne otepľovanie', 'global warming'], ['skleníkový efekt', 'greenhouse effect'], ['skleníkové plyny', 'greenhouse gases'], ['emisie', 'emissions'], ['fosílne palivá', 'fossil fuels'], ['uhlíková neutralita', 'carbon neutrality'], ['extrémne počasie', 'extreme weather'], ['sucho', 'drought'], ['povodeň', 'flood'], ['vlna horúčav', 'heatwave'], ['topenie ľadovcov', 'melting of glaciers'], ['hladina mora', 'sea level'], ['smog', 'smog'], ['kyslé dažde', 'acid rain'], ['mikroplasty', 'microplastics'], ['skládka', 'landfill'], ['odpad / odpadky', 'waste / rubbish'], ['ropná škvrna', 'oil spill'], ['pesticídy', 'pesticides'],
    ['#Príroda'], ['biodiverzita', 'biodiversity'], ['ekosystém', 'ecosystem'], ['vymieranie druhov', 'species extinction'], ['ohrozený druh', 'endangered species'], ['invázny druh', 'invasive species'], ['biotop', 'habitat'], ['odlesňovanie', 'deforestation'], ['výrub', 'felling'], ['kalamita', 'calamity (forest damage)'], ['podkôrnik', 'bark beetle'], ['opeľovače', 'pollinators'], ['chránené územie', 'protected area'], ['prales', 'primeval forest'],
    ['#Udržateľnosť'], ['trvalo udržateľný rozvoj', 'sustainable development'], ['obnoviteľné zdroje energie', 'renewable energy sources'], ['solárna / veterná elektráreň', 'solar / wind power plant'], ['jadrová elektráreň', 'nuclear power plant'], ['tepelné čerpadlo', 'heat pump'], ['zatepľovanie', 'insulation of buildings'], ['triedenie odpadu', 'waste sorting'], ['recyklácia', 'recycling'], ['zálohovanie', 'deposit return scheme'], ['obehová ekonomika', 'circular economy'], ['plánované zastarávanie', 'planned obsolescence'], ['rýchla móda', 'fast fashion'], ['zodpovedná spotreba', 'responsible consumption'], ['ekologická stopa', 'ecological footprint'], ['kompenzácia emisií', 'carbon offset'], ['greenwashing / zelené vymývanie', 'greenwashing'], ['klamlivý', 'misleading, deceptive'],
    ['#Aktivizmus a politika'], ['aktivista / aktivistka', 'activist'], ['občianska neposlušnosť', 'civil disobedience'], ['petícia', 'petition'], ['ochranár', 'conservationist'], ['ekologická daň', 'eco-tax'], ['emisné povolenky', 'emission allowances'], ['Parížska dohoda', 'Paris Agreement'], ['Zelená dohoda pre Európu', 'European Green Deal']
  ],
  phrases: [
    ['Je päť minút po dvanástej.', 'It’s already too late (five past twelve).'], ['Po nás potopa.', 'After us, the deluge.'], ['Nevidieť pre stromy les.', 'Not to see the wood for the trees.'], ['Kvapka v mori.', 'A drop in the ocean.'], ['ísť príkladom', 'to lead by example'], ['niesť zodpovednosť za…', 'to bear responsibility for…'], ['mať dosah na…', 'to have an impact on…'], ['Planétu sme si nezdedili po predkoch, požičali sme si ju od detí.', 'We did not inherit the Earth from our ancestors; we borrow it from our children.'], ['Neexistuje planéta B.', 'There is no Planet B.'], ['Ak nezačneme konať hneď, …', 'If we don’t start acting now, …'], ['Treba hľadať rovnováhu medzi ekonomikou a ekológiou.', 'A balance between economy and ecology must be sought.']
  ],
  dialogues: [
    { title: 'Dialóg 1: V obchode – je to naozaj ekologické?', people: { Ivana: 'f', Robert: 'm' }, lines: [
      ['Ivana', 'Pozri, tento šampón je „100 % prírodný“ a má na obale lístky. Zoberiem ho.', 'Look, this shampoo is “100% natural” and has leaves on the packaging. I’ll take it.'],
      ['Robert', 'Počkaj, prečítaj si zloženie. Je tam silikón aj parabény. A fľaša je z nerecyklovateľného plastu.', 'Wait, read the ingredients. There’s silicone and parabens. And the bottle is made of non-recyclable plastic.'],
      ['Ivana', 'Ale veď je tam napísané „eko“!', 'But it says “eco” on it!'],
      ['Robert', 'To je typický greenwashing. Slovo „eko“ nič neznamená, ak nemá overený certifikát. Hľadaj napríklad značku Ecolabel.', 'That’s typical greenwashing. The word “eco” means nothing unless it has a verified certificate. Look for the Ecolabel sign, for example.'],
      ['Ivana', 'Tak čo mám kúpiť? Tuhý šampón bez obalu je dvakrát drahší.', 'So what should I buy? The solid shampoo without packaging is twice as expensive.'],
      ['Robert', 'Ale vydrží trikrát dlhšie. Ekologické neznamená vždy drahšie – niekedy len kúpiš menej.', 'But it lasts three times longer. Green doesn’t always mean more expensive – sometimes you just buy less.']
    ] },
    { title: 'Dialóg 2: Debata o klimatických aktivistoch', people: { Juraj: 'm', Tereza: 'f' }, lines: [
      ['Juraj', 'Videla si tých aktivistov, čo sa ráno prilepili na cestu? Ľudia meškali do práce, sanitka nemohla prejsť. To je predsa za hranou.', 'Did you see those activists who glued themselves to the road this morning? People were late for work, an ambulance couldn’t get through. That’s over the line.'],
      ['Tereza', 'Súhlasím, že ohroziť niekoho zdravie sa nesmie. Ale chápem ich frustráciu. Roky chodili na pokojné demonštrácie a politici nič nerobili.', 'I agree that endangering someone’s health is unacceptable. But I understand their frustration. For years they went to peaceful demonstrations and politicians did nothing.'],
      ['Juraj', 'Lenže takto si proti sebe poštvú ľudí, ktorí by ich inak podporili.', 'But this way they turn people against them who would otherwise support them.'],
      ['Tereza', 'Možno. Na druhej strane, o klíme sa dnes hovorí všade – aj vďaka nim. Občianska neposlušnosť bola vždy nepohodlná, aj hnutie za práva černochov v USA.', 'Maybe. On the other hand, everyone talks about the climate today – partly thanks to them. Civil disobedience has always been inconvenient, even the civil rights movement in the USA.'],
      ['Juraj', 'Dobre, ale ja by som radšej videl, keby tú energiu dali do súdnych žalôb alebo do politiky.', 'OK, but I’d rather see them put that energy into lawsuits or into politics.']
    ] }
  ],
  listening: [
    { title: 'Reportáž: Sucho na Žitnom ostrove', voice: 'm', text: 'Žitný ostrov, najväčší riečny ostrov v Európe, ukrýva obrovskú zásobu podzemnej pitnej vody. V posledných rokoch však hladina podzemnej vody na niektorých miestach klesla až o meter. Poľnohospodári hlásia nižšiu úrodu kukurice a obilia a čoraz viac sa spoliehajú na zavlažovanie.\nHydrológovia vysvetľujú, že príčinou nie je len menej zrážok. Krajina dnes vodu nezadržiava – mokrade boli vysušené, potoky narovnané a polia sú obrovské bez remízok a stromoradí. Riešením je podľa nich obnova mokradí, budovanie malých vodných nádrží a výsadba stromov medzi poliami. Bez toho vraj hrozí, že sa juh Slovenska začne meniť na polopúšť.',
      q: [
        ['O koľko klesla hladina podzemnej vody na niektorých miestach?', ['o 10 cm', 'o meter', 'o 5 metrov', 'neklesla'], 1],
        ['Čo hlásia poľnohospodári?', ['vyššiu úrodu', 'nižšiu úrodu kukurice a obilia', 'záplavy', 'nové plodiny'], 1],
        ['Prečo krajina nezadržiava vodu?', ['vysušené mokrade, narovnané potoky, veľké polia', 'veľa lesov', 'nízke teploty', 'nové cesty'], 0],
        ['Ktoré riešenie NEZAZNELO?', ['obnova mokradí', 'malé nádrže', 'stromy medzi poliami', 'veľká priehrada na Dunaji'], 3],
        ['Čo hrozí podľa hydrológov?', ['povodne', 'premena juhu na polopúšť', 'zemetrasenie', 'nič'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Papierová slamka a ropná plošina', text: `<p>Keď istá nadnárodná sieť rýchleho občerstvenia nahradila plastové slamky papierovými, vyhlásila to za „historický krok pre planétu“. O pár mesiacov neskôr sa ukázalo, že nové slamky nie je možné recyklovať a firma ich spaľuje spolu s ostatným odpadom. Zároveň ostali bez povšimnutia emisie spojené s chovom dobytka, ktorý tvorí jadro jej podnikania.</p>
      <p>Tento príbeh dobre ilustruje <b>greenwashing</b>. Jeho princípom nie je vždy priama lož, ale <b>odvádzanie pozornosti</b>: firma zdôrazní viditeľnú, symbolickú zmenu a mlčí o tom, čo je skutočne podstatné. Podobne ropné spoločnosti propagujú svoje investície do solárnych panelov, ktoré však tvoria zlomok ich rozpočtu.</p>
      <p>Znamená to, že každé zelené gesto je pokrytecké? Nie. Malé zmeny môžu byť začiatkom veľkých a spotrebiteľský tlak firmy naozaj mení. Problém nastáva, keď gesto <b>nahrádza</b> skutočnú zmenu namiesto toho, aby ju sprevádzalo. Preto by sme sa pri každom „ekologickom“ výrobku mali pýtať: Čo táto firma robí so svojou najväčšou stopou?</p>`,
      q: [
        ['Prečo bola výmena slamiek problematická?', ['papierové slamky boli drahé', 'nedali sa recyklovať a hlavný dopad firmy ostal nedotknutý', 'zákazníci ich nechceli', 'boli z plastu'], 1],
        ['Čo je podľa textu princípom greenwashingu?', ['priama lož', 'odvádzanie pozornosti od podstatného', 'drahé reklamy', 'vládne nariadenia'], 1],
        ['Prečo autor spomína ropné spoločnosti?', ['chváli ich', 'ako ďalší príklad investícií, ktoré tvoria len zlomok aktivít', 'ako dôkaz, že solárna energia nefunguje', 'kvôli cenám benzínu'], 1],
        ['Aký postoj má autor k malým zeleným gestám?', ['sú vždy pokrytecké', 'sú v poriadku, ak nenahrádzajú skutočnú zmenu', 'sú zbytočné', 'sú najdôležitejšie'], 1],
        ['Akú otázku by si mal klásť spotrebiteľ?', ['Koľko to stojí?', 'Čo firma robí so svojou najväčšou stopou?', 'Je obal zelený?', 'Kde sa to vyrába?'], 1]
      ] }
  ],
  speaking: [
    ['Ktorý ekologický problém považujete za najvážnejší?', 'Za najvážnejší považujem <b>klimatickú zmenu</b>, pretože prehlbuje takmer všetky ostatné problémy – sucho, úbytok biodiverzity, nedostatok vody aj migráciu. Na Slovensku ju vidíme už dnes: horúce letá, sucho na juhu, prívalové povodne, kalamity v smrekových lesoch. Jej hlavnou príčinou sú emisie zo spaľovania fosílnych palív. Riešenie je zložité, pretože vyžaduje zmenu energetiky, dopravy aj poľnohospodárstva – a medzinárodnú spoluprácu.'],
    ['Čo je greenwashing? Uveďte príklad.', 'Greenwashing je <b>klamlivý marketing</b>, ktorý vyvoláva dojem, že výrobok či firma je ekologickejšia, než v skutočnosti je. Napríklad výrobca vody v plastových fľašiach dá na etiketu zelené lístky a nápis „prírodná“, alebo letecká spoločnosť tvrdí, že let je „uhlíkovo neutrálny“, pretože zaplatila za výsadbu stromov, ktorých efekt je otázny. Rozpoznať ho pomáhajú overené certifikáty a konkrétne údaje namiesto vágnych slov.'],
    ['Má jednotlivec vôbec vplyv na stav planéty?', 'Myslím si, že <b>áno, ale obmedzený</b>. Väčšinu emisií produkuje priemysel, energetika a doprava, preto sú kľúčové rozhodnutia štátov a firiem. Jednotlivec však nie je bezmocný: ovplyvňuje trh tým, čo kupuje, volí politikov, môže sa angažovať a ísť príkladom. A keď zmení správanie veľa ľudí – napríklad pri triedení odpadu alebo jedení menej mäsa – efekt je merateľný. Nebezpečné je len to, keď sa zodpovednosť presúva výlučne na spotrebiteľa.'],
    ['Akú úlohu zohráva medzinárodná spolupráca?', 'Kľúčovú, lebo ovzdušie nepozná hranice. Najdôležitejšou dohodou je <b>Parížska dohoda z roku 2015</b>, podľa ktorej sa má otepľovanie udržať pod 2 °C, ideálne pod 1,5 °C. Európska únia sa v rámci <b>Zelenej dohody</b> zaviazala dosiahnuť klimatickú neutralitu do roku 2050. Problémom je, že dohody často nie sú vymáhateľné a veľkí znečisťovatelia ich neplnia. Úspešným príkladom je však Montrealský protokol, ktorý zastavil rozširovanie ozónovej diery.'],
    ['Kde sú hranice environmentálneho aktivizmu?', 'Aktivizmus je podľa mňa legitímny a potrebný – bez neho by sa o klíme takmer nehovorilo. Hranicou je však <b>nenásilie a bezpečnosť ľudí</b>. Blokovať sanitku alebo ničiť umelecké diela považujem za kontraproduktívne, pretože to odradí verejnosť. Účinnejšie sú podľa mňa súdne žaloby, petície, dobre pripravené kampane a práca s komunitami.']
  ],
  roleplay: [
    { title: 'Obecné zastupiteľstvo: veterná elektráreň pri obci', a: 'Ste starosta(ka). Investor ponúka peniaze do rozpočtu obce za vybudovanie veterných turbín.', b: 'Ste obyvateľ(ka), obávate sa hluku, zmeny krajiny a vplyvu na vtáky.' },
    { title: 'Rozhovor so spolubývajúcim o ekologickej domácnosti', a: 'Chcete zaviesť triedenie, kompostovanie a nakupovať menej balených potravín.', b: 'Považujete to za zbytočné a časovo náročné. Postupne sa nechajte presvedčiť (alebo nie).' }
  ],
  writing: [
    { task: 'Esej: <i>Klimatická kríza – kto nesie najväčšiu zodpovednosť: jednotlivci, firmy, alebo štáty?</i>', min: 230, max: 260, time: '35 min',
      model: `Leto čo leto lámeme teplotné rekordy, polia na juhu Slovenska praskajú od sucha a obce pri potokoch rátajú škody po prívalových dažďoch. O tom, že klíma sa mení, dnes pochybuje už málokto. Ostáva však otázka, kto má niesť zodpovednosť za riešenie.

Často počúvame, že zmena sa začína od nás samých. Triedime odpad, nosíme plátenné tašky a máme výčitky za každý let. Je to dôležité, pretože jednotlivci tvoria trh aj voličov. Napriek tomu by bolo naivné tvrdiť, že problém vyrieši nákupná taška.

Podstatnú časť emisií totiž produkuje energetika, priemysel, doprava a poľnohospodárstvo. Firmy majú obrovský vplyv – rozhodujú o technológiách, materiáloch aj o tom, ako dlho vydrží výrobok. Mnohé však namiesto skutočnej zmeny investujú do greenwashingu.

Najväčšiu zodpovednosť preto podľa mňa nesú štáty. Len ony môžu nastaviť pravidlá, ktoré platia pre všetkých: emisné limity, ekologické dane, podporu obnoviteľných zdrojov či verejnej dopravy. Bez medzinárodných dohôd, ako je Parížska dohoda, by úsilie jednej krajiny nemalo veľký zmysel.

Odpoveď teda nie je jednoduchá. Zodpovednosť je spoločná, ale nie rovnaká. Jednotlivci by mali ísť príkladom a vyvíjať tlak, firmy by mali prestať predstierať a štáty by mali konečne konať. Ako hovorí jedno heslo: neexistuje planéta B.` },
    { task: 'Administratívny text: <b>e-mail na obecný úrad</b> – upozornenie na nelegálnu skládku odpadu pri lese.', min: 40, max: 70, time: '10 min',
      model: `Vážený pán starosta,

upozorňujem Vás na nelegálnu skládku odpadu pri lesnej ceste za futbalovým ihriskom. Nachádzajú sa tam pneumatiky, stavebný odpad a vrecia s plastmi. Fotografie a presnú polohu prikladám. Prosím o jej odstránenie a o zváženie inštalácie fotopasce.

Ďakujem a zostávam s pozdravom
Ivan Kollár` }
  ],
  errors: [
    ['Vďaka suchu bola tento rok slabá úroda.', 'V dôsledku sucha bola tento rok slabá úroda.', '„vďaka“ sa používa len pri pozitívnej príčine; pri negatívnej: pre, v dôsledku, kvôli (hovor.).'],
    ['Musíme triediť odpad a šetriť s vodou.', 'Musíme triediť odpad a šetriť vodou.', 'šetriť čím (I) – šetriť vodou, energiou.'],
    ['Firmy by mali niesť zodpovednosť za ich emisie.', 'Firmy by mali niesť zodpovednosť za svoje emisie.', 'svoj – vlastník je podmet.'],
    ['Odlesňovanie spôsobuje eróziu pôdy a úbytok druhov.', 'Odlesňovanie spôsobuje eróziu pôdy a úbytok druhov.', 'Veta je správna.'],
    ['Viac ako polovica obyvateľov triedia odpad.', 'Viac ako polovica obyvateľov triedi odpad.', 'Zhoda: podmet „polovica“ je v jednotnom čísle.'],
    ['Aktivisti protestovali proti výstavby diaľnice.', 'Aktivisti protestovali proti výstavbe diaľnice.', 'proti + datív: proti výstavbe.'],
    ['Na Slovensku máme deväť národných parkov, ktoré chránia prírodu.', 'Na Slovensku máme deväť národných parkov, ktoré chránia prírodu.', 'Veta je správna.'],
    ['Musíme sa zamyslieť nad tým, akú planétu zanecháme naším deťom.', 'Musíme sa zamyslieť nad tým, akú planétu zanecháme svojim deťom.', 'D pl: našim/svojim (krátke i!) – „naším“ je I sg. Navyše vhodné „svojim“.']
  ],
  translate: [
    ['There is no Planet B.', 'Neexistuje planéta B.'],
    ['We must reduce greenhouse gas emissions.', 'Musíme znížiť emisie skleníkových plynov.'],
    ['The company was accused of greenwashing.', 'Firmu obvinili z greenwashingu (zo zeleného vymývania).'],
    ['Renewable energy sources include sun, wind and water.', 'K obnoviteľným zdrojom energie patrí slnko, vietor a voda.'],
    ['The south of Slovakia suffers from drought.', 'Juh Slovenska trpí suchom.'],
    ['Save water and energy.', 'Šetrite vodou a energiou.'],
    ['It is a drop in the ocean.', 'Je to len kvapka v mori.']
  ],
  fill: [
    ['Musíme šetriť ___ (energia).', 'energiou', 'šetriť čím'],
    ['Krajina trpí ___ (sucho).', 'suchom', 'trpieť čím'],
    ['Protestovali proti ___ (ťažba) dreva.', 'ťažbe', 'proti + D'],
    ['Parížska dohoda bola prijatá v roku ___.', '2015', ''],
    ['EÚ chce dosiahnuť klimatickú neutralitu do roku ___.', '2050', ''],
    ['Zálohovanie PET fliaš funguje na Slovensku od roku ___.', '2022', ''],
    ['Slovensko má ___ národných parkov.', 'deväť|9', ''],
    ['Neexistuje planéta ___.', 'B', ''],
    ['Je päť minút po ___.', 'dvanástej', 'frazéma'],
    ['Odpad treba ___ (triediť) a recyklovať.', 'triediť', '']
  ],
  quiz: [
    ['Hlavným skleníkovým plynom zo spaľovania fosílnych palív je:', ['kyslík', 'oxid uhličitý', 'dusík', 'hélium'], 1],
    ['Parížska dohoda (2015) chce udržať otepľovanie pod:', ['0,5 °C', '1 °C', '2 °C (ideálne 1,5 °C)', '5 °C'], 2],
    ['Greenwashing je:', ['umývanie zeleniny', 'klamlivá ekologická reklama', 'recyklácia', 'ekologická daň'], 1],
    ['Obehová ekonomika znamená:', ['vyrob – použi – vyhoď', 'znovu využívanie a recyklácia materiálov', 'obchodovanie s emisiami', 'rast HDP'], 1],
    ['Montrealský protokol (1987) sa týkal:', ['ozónovej vrstvy (freóny)', 'odlesňovania', 'jadrovej energie', 'plastov'], 0],
    ['Brundtlandovej správa (1987) definovala:', ['trvalo udržateľný rozvoj', 'skleníkový efekt', 'Green Deal', 'biodiverzitu'], 0],
    ['Správne: „šetriť ___“', ['vodu', 'vodou', 'vode', 's vodou'], 1],
    ['Ktorá slovenská jadrová elektráreň existuje?', ['Temelín', 'Mochovce', 'Paks', 'Dukovany'], 1, 'Temelín a Dukovany sú v Česku, Paks v Maďarsku.'],
    ['Fridays for Future založila:', ['Greta Thunbergová', 'Angela Merkelová', 'Jane Goodallová', 'Zuzana Čaputová'], 0],
    ['„Kvapka v mori“ znamená:', ['veľký úspech', 'zanedbateľný príspevok', 'povodeň', 'začiatok'], 1]
  ],
  summary: ['Problémy: klimatická zmena (CO₂, metán), znečistenie ovzdušia/vody/pôdy, biodiverzita, odlesňovanie, nedostatok vody, odpad.', 'SK: sucho (Žitný ostrov), kalamity v lesoch, smog, skládky; zálohovanie od 2022; 9 NP; jadrová energia.', 'Udržateľnosť (Brundtland 1987, Agenda 2030 – 17 cieľov), 5R, obehová ekonomika, fast fashion.', 'Greenwashing: vágne tvrdenia, odvádzanie pozornosti, pochybné offsety; certifikáty.', 'Medzinárodne: Rio 1992, Kjóto 1997, Paríž 2015, COP, Green Deal 2019 (neutralita 2050, –55 % do 2030).', 'Aktivizmus: formy, účinnosť, hranice (nenásilie). Pasce: šetriť čím, proti výstavbe, našim deťom.']
});
