COURSE.add({
  id: 't10',
  thesis: 'Kultúra v mojom živote aj v živote spoločnosti – obľúbené druhy, autori/-rky, diela, prečo je rozvíjanie kultúry dôležité. Súčasné umenie – tradičné vs. moderné hodnoty, hranica medzi umením a komerciou, globalizácia v kultúre a umení, umenie a nové technológie, občianska angažovanosť umelca.',
  intro: `<p>Pri tejto téme má skúšajúci rád <b>konkrétne mená a diela</b> – priprav si 2 – 3 svoje obľúbené (film, kniha, hudba, výstava) a vedz o nich povedať niečo hlbšie ako „páčilo sa mi to“. Druhá časť je <b>argumentačná</b>: čo je umenie, kde končí umenie a začína komercia, smie umelec robiť politiku?</p>`,
  goals: ['hovoriť o svojom vzťahu ku kultúre s konkrétnymi príkladmi', 'poznať základné slovenské kultúrne inštitúcie, podujatia a osobnosti', 'vysvetliť, prečo je kultúra pre spoločnosť dôležitá', 'diskutovať o tradičnom a súčasnom umení, umení a komercii, globalizácii', 'zhodnotiť vplyv technológií (AI) na umenie a rolu angažovaného umelca'],
  lecture: [
    { h: 'Kultúra: pojmy a druhy', html: `
      <p><b>Kultúra</b> v širšom zmysle = všetko, čo človek vytvoril (materiálna a duchovná kultúra, hodnoty, zvyky, jazyk). V užšom zmysle = umenie a kultúrny život. Rozlišujeme <b>vysokú (elitnú) kultúru</b> (opera, vážna hudba, výtvarné umenie, literatúra), <b>populárnu (masovú) kultúru</b> (pop, blockbustery, seriály, streamovanie), <b>ľudovú kultúru</b> (folklór, remeslá) a <b>subkultúry / alternatívnu kultúru</b> (punk, hip-hop, street art).</p>
      <p><b>Druhy umenia:</b> literatúra, hudba, výtvarné umenie (maliarstvo, sochárstvo, grafika, fotografia), architektúra a dizajn, divadlo (činohra, opera, balet, bábkové), film (tzv. 7. umenie), tanec, nové médiá (video art, digitálne umenie, performancia, inštalácia).</p>
      <h4>Slovenská kultúrna scéna – čo vedieť</h4>
      <table class="tbl"><tr><th>Oblasť</th><th>Inštitúcie, podujatia, osobnosti</th></tr>
      <tr><td class="k">divadlo</td><td>Slovenské národné divadlo (1920; nová budova 2007), Štúdio L+S, Divadlo Astorka Korzo ’90, Radošinské naivné divadlo (Stanislav Štepka), Slovenské komorné divadlo v Martine, festival Divadelná Nitra</td></tr>
      <tr><td class="k">hudba</td><td>Slovenská filharmónia (1949), opera Eugena Suchoňa <i>Krútňava</i> (1949); pop/rock: Marika Gombitová, Elán, Richard Müller, Jana Kirschner, Para, Katarína Knechtová; festival <b>Pohoda</b> (Trenčín, od 1997), Bratislavské jazzové dni, Bratislavské hudobné slávnosti</td></tr>
      <tr><td class="k">výtvarné umenie</td><td>Slovenská národná galéria (1948), Ľudovít Fulla, Martin Benka, Mikuláš Galanda (zakladatelia slovenskej moderny), Koloman Sokol, Albín Brunovský (grafika), Július Koller (konceptualizmus, „UFO“), Stano Filko, Roman Ondák (slovenský pavilón na Bienále v Benátkach 2009); <b>Bienále ilustrácií Bratislava</b> (BIB, od 1967); Mesiac fotografie</td></tr>
      <tr><td class="k">film</td><td><i>Obchod na korze</i> (Ján Kadár a Elmar Klos, 1965) – <b>Oscar</b> za najlepší cudzojazyčný film (1966); Juraj Jakubisko (<i>Vtáčkovia, siroty a blázni</i>, <i>Perinbaba</i>), Štefan Uher (<i>Slnko v sieti</i>, 1962), Dušan Hanák (<i>Obrazy starého sveta</i>), Martin Šulík (<i>Záhrada</i>), Ivan Ostrochovský (<i>Služobníci</i>, 2020); festivaly Art Film Fest, Febiofest</td></tr>
      <tr><td class="k">súčasná literatúra</td><td>Pavel Vilikovský, Peter Pišťanek (<i>Rivers of Babylon</i>), Balla, Jana Beňová (<i>Café Hyena</i> – Cena EÚ za literatúru), Monika Kompaníková (<i>Piata loď</i>), Ivana Dobrakovová, Svetlana Žuchová, Pavol Rankov (<i>Stalo sa prvého septembra (alebo inokedy)</i>); cena Anasoft litera</td></tr></table>` },
    { h: 'Prečo je rozvíjanie kultúry dôležité', html: `
      <ul><li><b>identita a pamäť</b> – kultúra uchováva jazyk, dejiny, hodnoty; pre malé národy (ako Slováci v 19. storočí) bola kultúra náhradou chýbajúceho štátu</li>
      <li><b>vzdelávanie a kritické myslenie</b> – umenie učí vnímať zložitosť, empatiu, vidieť svet očami iných</li>
      <li><b>psychické zdravie a kvalita života</b> – estetický zážitok, katarzia, oddych, zmysel</li>
      <li><b>sociálna súdržnosť</b> – spoločné zážitky, komunity, dialóg medzi skupinami</li>
      <li><b>ekonomický prínos</b> – kreatívny priemysel, turizmus, pracovné miesta; každé euro investované do kultúry sa podľa štúdií viacnásobne vracia</li>
      <li><b>kritická funkcia</b> – umenie nastavuje zrkadlo spoločnosti a moci</li></ul>
      <p><b>Financovanie:</b> štát (ministerstvo kultúry), Fond na podporu umenia (FPU, od 2015), Audiovizuálny fond, samosprávy, sponzori, crowdfunding, vstupné. Debata: má štát financovať aj umenie, ktoré je provokatívne alebo nepopulárne? Kto rozhoduje o kvalite – politici, alebo odborníci?</p>` },
    { h: 'Súčasné umenie: tradícia vs. modernosť, umenie vs. komercia', html: `
      <p><b>Tradičné hodnoty v umení:</b> remeselná zručnosť, krása, harmónia, zrozumiteľnosť, náboženské a národné motívy. <b>Moderné a súčasné umenie</b> (od avantgardy 20. storočia) kladie dôraz na <b>myšlienku (koncept)</b>, experiment, provokáciu, otázky identity, tela, politiky, ekológie; často je interaktívne a pracuje s novými médiami. Klasickým zlomom je <i>Fontána</i> Marcela Duchampa (1917) – pisoár vystavený ako umelecké dielo: umením je to, čo umelec za umenie vyhlási a inštitúcia prijme?</p>
      <p>Bežné výhrady verejnosti: „to by nakreslilo aj dieťa“, „nerozumiem tomu“, „je to drahé“. Odpoveď: súčasné umenie často <b>nechce byť pekné, ale pýtať sa</b>; pomáha kontext, kurátorský text, galerijná pedagogika.</p>
      <h4>Hranica medzi umením a komerciou</h4><p>Umenie sa vždy predávalo (mecenáši, cirkev, šľachta). Dnes je otázka ostrejšia: trh s umením (aukcie Christie’s, Sotheby’s – rekordné ceny), Andy Warhol a pop-art (Campbellove polievky – umenie ako tovar a tovar ako umenie), Banksy (kritika kapitalizmu, ktorá sa predáva za milióny – jeho obraz sa v roku 2018 po vydražení sám skartoval), reklama, influenceri, „instagramovateľné“ výstavy, umelá produkcia hitov podľa algoritmu (streamovacie služby). Kritérium: <b>slúži dielo predovšetkým zisku, alebo výpovedi?</b> Hranica je plynulá – aj komerčné dielo môže mať umeleckú hodnotu (napr. kvalitné seriály) a aj „čisté umenie“ potrebuje peniaze.</p>` },
    { h: 'Globalizácia v kultúre; umenie a nové technológie', html: `
      <p><b>Globalizácia</b> – pozitíva: prístup k dielam z celého sveta (streamovanie, preklady), medzikultúrny dialóg, medzinárodné festivaly, koprodukcie. Negatíva: <b>homogenizácia (amerikanizácia)</b> kultúry, dominancia angličtiny a Hollywoodu, oslabovanie lokálnych kultúr a malých jazykov, „McDonaldizácia“. Protipohyb: <b>glokalizácia</b>, záujem o lokálne, folklór v moderných úpravách (napr. Kandráčovci, Hrdza, Ľudová hudba Ďatelinka, či folklór v elektronickej hudbe), úspech neanglických seriálov a filmov (kórejská vlna – <i>Parazit</i>, <i>Squid Game</i>). Politika kvót pre európske diela na streamovacích platformách (EÚ).</p>
      <p><b>Nové technológie:</b> digitálne umenie, VR/AR výstavy, imerzívne projekcie (Van Gogh Experience), NFT, 3D tlač, digitalizácia zbierok (Web umenia SNG – voľne dostupné diela online), streamovanie divadla a koncertov (pandémia). <b>Umelá inteligencia</b> generuje obrázky, hudbu, texty a hlasy. Otázky: Je dielo vytvorené AI umením? Kto je autor? (Autorský zákon chráni len dielo <i>človeka</i>.) Sú dátové modely trénované na dielach umelcov bez ich súhlasu krádežou? Nahradí AI ilustrátorov, prekladateľov, dabérov? Na druhej strane AI môže byť <b>nástrojom</b> ako kedysi fotoaparát – a fotografia tiež napokon maliarstvo nezničila.</p>` },
    { h: 'Občianska angažovanosť umelca', html: `
      <p>Má umelec mlčať o politike, alebo je jeho povinnosťou ozvať sa? Historické príklady: <b>Pavol Országh Hviezdoslav</b> (<i>Krvavé sonety</i>, 1914 – protest proti vojne), slovenskí spisovatelia v roku 1968 a disent počas normalizácie (zakázaní autori: Dominik Tatarka, Ladislav Mňačko emigroval), <b>november 1989</b> – herci a umelci vyhlásili štrajk, divadlá sa zmenili na diskusné fóra, verejnosť proti násiliu (VPN) mala korene aj v kultúrnej obci (Milan Kňažko, Ľubo Roman); Václav Havel ako dramatik-prezident; protesty po vražde J. Kuciaka (2018). V zahraničí: Ai Weiwei, Pussy Riot, Banksy, ukrajinskí umelci počas vojny.</p>
      <p>Na Slovensku od roku 2023 – 2024 prebiehajú protesty kultúrnej obce (<b>iniciatíva Otvorená kultúra!</b>) proti krokom ministerstva kultúry, napr. odvolaniu riaditeľov SND a SNG, ktoré kritici vnímali ako politizáciu kultúry; ministerstvo ich odôvodňovalo potrebou zmien a podporou „slovenskej, národnej kultúry“. Na skúške sa oplatí situáciu <b>opísať vecne a uviesť obe stanoviská</b>.</p>
      <p><b>Argumenty za angažovanosť:</b> umelec má verejný hlas a zodpovednosť; umenie bolo vždy politické; mlčanie je tiež postoj. <b>Proti:</b> umelec nie je odborník na politiku; riziko propagandy; umenie má byť nadčasové a nemá sa podriaďovať aktuálnej agende; publikum má právo na „čisté“ umenie.</p>
      <div class="box cmp">Porovnaj: úloha kultúry počas vojny na Ukrajine – „kultúrny front“, odmietanie ruskej kultúry, záchrana pamiatok, umelci v armáde; analógia so slovenským 19. storočím (kultúra ako nositeľ národnej existencie).</div>` }
  ],
  vocab: [
    ['#Kultúra a umenie'], ['vysoká / populárna kultúra', 'high / popular culture'], ['ľudová kultúra / folklór', 'folk culture / folklore'], ['subkultúra', 'subculture'], ['umelecké dielo', 'work of art'], ['výtvarné umenie', 'fine arts'], ['maliarstvo / sochárstvo', 'painting / sculpture'], ['grafika', 'printmaking, graphic art'], ['inštalácia', 'installation'], ['performancia', 'performance art'], ['výstava / vernisáž', 'exhibition / opening'], ['galéria / kurátor', 'gallery / curator'], ['činohra', 'drama (theatre)'], ['inscenácia / premiéra', 'production / premiere'], ['réžia / režisér', 'direction / director'], ['herecký výkon', 'acting performance'], ['scenár', 'screenplay'], ['dabing / titulky', 'dubbing / subtitles'], ['koncert / skladba', 'concert / composition'], ['skladateľ / interpret', 'composer / performer'], ['bestseller', 'bestseller'], ['literárna cena', 'literary prize'], ['recenzia / kritik', 'review / critic'], ['publikum / divák', 'audience / viewer'],
    ['#Súčasné umenie'], ['avantgarda', 'avant-garde'], ['konceptuálne umenie', 'conceptual art'], ['abstraktný', 'abstract'], ['provokatívny', 'provocative'], ['tabu', 'taboo'], ['estetický zážitok', 'aesthetic experience'], ['katarzia', 'catharsis'], ['vkus', 'taste'], ['gýč', 'kitsch'], ['trh s umením', 'art market'], ['aukcia / vydražiť', 'auction / to auction off'], ['mecenáš / sponzor', 'patron / sponsor'], ['grant / dotácia', 'grant / subsidy'], ['komercia / komerčný', 'commerce / commercial'], ['masová produkcia', 'mass production'],
    ['#Globalizácia a technológie'], ['globalizácia', 'globalisation'], ['homogenizácia', 'homogenisation'], ['amerikanizácia', 'Americanisation'], ['glokalizácia', 'glocalisation'], ['streamovacia služba', 'streaming service'], ['digitalizácia', 'digitisation'], ['autorské právo', 'copyright'], ['autorstvo', 'authorship'], ['umelá inteligencia', 'artificial intelligence'], ['virtuálna realita', 'virtual reality'], ['imerzívny', 'immersive'],
    ['#Angažovanosť'], ['angažovaný umelec', 'engaged artist'], ['kultúrna obec', 'cultural community'], ['disent / disident', 'dissent / dissident'], ['cenzúra / autocenzúra', 'censorship / self-censorship'], ['zakázaný autor', 'banned author'], ['sloboda prejavu', 'freedom of expression'], ['politizácia', 'politicisation'], ['výzva / petícia', 'appeal / petition'], ['štrajk', 'strike']
  ],
  phrases: [
    ['Najviac ma oslovuje…', 'What appeals to me most is…'], ['Dielo vo mne zanechalo silný dojem.', 'The work left a strong impression on me.'], ['Autor nastoľuje otázku…', 'The author raises the question…'], ['Film pôsobí autenticky.', 'The film feels authentic.'], ['Je to skôr gýč než umenie.', 'It’s more kitsch than art.'], ['O vkuse sa nediskutuje.', 'There’s no accounting for taste.'], ['Umenie nastavuje spoločnosti zrkadlo.', 'Art holds up a mirror to society.'], ['Kultúra nie je luxus, ale potreba.', 'Culture is not a luxury but a necessity.'], ['Hranica je veľmi tenká.', 'The line is very thin.'], ['mať umelecké črevo', 'to have an artistic streak'], ['zbierať vavríny', 'to reap laurels'], ['byť v kurze', 'to be in vogue'], ['Chlieb a hry.', 'Bread and circuses.']
  ],
  dialogues: [
    { title: 'Dialóg 1: Po návšteve galérie súčasného umenia', people: { Matúš: 'm', Lenka: 'f' }, lines: [
      ['Matúš', 'Tak toto ma teda nepresvedčilo. Kôpka piesku na zemi a hodiny, ktoré idú dozadu. To je umenie?', 'Well, that didn’t convince me. A pile of sand on the floor and a clock going backwards. Is that art?'],
      ['Lenka', 'Prečítal si si text pri inštalácii? Je to o tom, ako sa nám v krajine stráca voda – piesok je vyschnuté koryto rieky.', 'Did you read the text next to the installation? It’s about how water is disappearing from our landscape – the sand is a dried-up riverbed.'],
      ['Matúš', 'Lenže ak to bez textu nepochopím, nie je to skôr ilustrácia novinového článku?', 'But if I can’t understand it without the text, isn’t it more like an illustration of a newspaper article?'],
      ['Lenka', 'Aj obrazy v kostoloch boli pre ľudí zrozumiteľné len vďaka tomu, že poznali biblické príbehy. Kontext je súčasťou umenia odjakživa.', 'Even paintings in churches were only understandable because people knew the Bible stories. Context has always been part of art.'],
      ['Matúš', 'Dobre, to je argument. Ale aj tak mám radšej Fullu a Benku – farby, ľudia, krajina.', 'OK, that’s an argument. But I still prefer Fulla and Benka – colours, people, landscape.'],
      ['Lenka', 'A vieš, že aj Fullu v tridsiatych rokoch kritizovali, že maľuje „neslovensky“ a príliš moderne? Dnešná avantgarda je zajtrajšia klasika.', 'And do you know that in the thirties Fulla was also criticised for painting “un-Slovak” and too modern? Today’s avant-garde is tomorrow’s classic.']
    ] },
    { title: 'Dialóg 2: Môže AI tvoriť umenie?', people: { Ilustrátorka: 'f', Programátor: 'm' }, lines: [
      ['Programátor', 'Pozri, tento obrázok vygeneroval model za desať sekúnd. Vyzerá ako olejomaľba z devätnásteho storočia.', 'Look, a model generated this picture in ten seconds. It looks like a nineteenth-century oil painting.'],
      ['Ilustrátorka', 'Vyzerá. Ale vieš, na čom sa ten model učil? Na tisíckach diel živých umelcov, ktorým nikto nezaplatil ani sa ich nespýtal.', 'It does. But do you know what that model learned from? From thousands of works by living artists who nobody paid or asked.'],
      ['Programátor', 'Ale aj ty si sa učila z diel iných. Každý umelec stojí na pleciach predchodcov.', 'But you learned from others’ works too. Every artist stands on the shoulders of predecessors.'],
      ['Ilustrátorka', 'Rozdiel je v tom, že ja do obrázka dávam vlastnú skúsenosť, zámer. Stroj nemá čo povedať – len skladá štatisticky pravdepodobné pixely.', 'The difference is that I put my own experience and intent into a picture. The machine has nothing to say – it just assembles statistically likely pixels.'],
      ['Programátor', 'Možno je to len nový nástroj, ako kedysi fotoaparát. Tiež hovorili, že zabije maliarstvo.', 'Maybe it’s just a new tool, like the camera once was. They also said it would kill painting.'],
      ['Ilustrátorka', 'Ako nástroj áno. Ale potom chcem jasné pravidlá: označovanie a férové odmeňovanie autorov.', 'As a tool, yes. But then I want clear rules: labelling and fair remuneration for authors.']
    ] }
  ],
  listening: [
    { title: 'Reportáž: Festival Pohoda', voice: 'm', text: 'Festival Pohoda sa koná od roku 1997 na letisku v Trenčíne a patrí k najväčším a najoceňovanejším hudobným festivalom v strednej Európe. Získal viacero ocenení ako najlepší stredne veľký európsky festival. Jeho zakladateľ Michal Kaščák od začiatku zdôrazňuje, že Pohoda nie je len o hudbe.\nOkrem koncertov na desiatkach pódií tu nájdete divadlo, literatúru, film, diskusie o politike a ľudských právach, aktivity mimovládnych organizácií aj priestor pre deti. Festival sa zaviazal k ekologickým opatreniam, napríklad k vratným pohárom. Kritici niekedy namietajú, že je príliš „politický“. Organizátori odpovedajú, že kultúra a občianska spoločnosť patria k sebe.',
      q: [
        ['Kde sa koná Pohoda?', ['v Bratislave', 'na letisku v Trenčíne', 'v Žiline', 'v Piešťanoch'], 1],
        ['Od ktorého roku?', ['1989', '1997', '2005', '2010'], 1],
        ['Čo okrem hudby festival ponúka?', ['iba šport', 'divadlo, literatúru, film, diskusie', 'nákupy', 'nič'], 1],
        ['Aké ekologické opatrenie sa spomína?', ['zákaz áut', 'vratné poháre', 'solárne pódiá', 'vegánske jedlo'], 1],
        ['Čo namietajú kritici?', ['vysoké ceny', 'že je príliš politický', 'zlú hudbu', 'malý počet návštevníkov'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Banán za stotisíc', text: `<p>V roku 2019 prilepil taliansky umelec Maurizio Cattelan na stenu galérie na veľtrhu v Miami obyčajný banán sivou páskou. Dielo nazval <i>Komik</i> (<i>Comedian</i>) a predal ho za 120 000 dolárov. Nedlho nato prišiel iný umelec, banán odlepil a zjedol ho. Galéria pokojne nalepila nový – kupec si totiž nekúpil ovocie, ale <b>certifikát</b> a návod, ako dielo vystavovať.</p>
      <p>Pre mnohých bol prípad dôkazom, že súčasné umenie je jeden veľký podvod, v ktorom bohatí hrajú hru, ktorej nikto iný nerozumie. Iní v ňom videli presne to, čo Cattelan chcel ukázať: že hodnotu umenia neurčuje materiál ani zručnosť, ale <b>kontext, meno a trh</b>. Banán na stene bol vlastne ironickým komentárom k tomu, ako funguje umelecký trh – a trh ho, paradoxne, s nadšením kúpil.</p>
      <p>Otázka „je to umenie?“ teda možno nie je tou najzaujímavejšou. Dôležitejšie je pýtať sa: <b>Čo nám dielo hovorí o nás a o svete, v ktorom žijeme?</b> Ak nás banán prinútil diskutovať o hodnote, peniazoch a absurdite trhu, svoju úlohu splnil.</p>`,
      q: [
        ['Čo si kupec diela v skutočnosti kúpil?', ['banán', 'certifikát a návod na vystavenie', 'pásku', 'fotografiu'], 1],
        ['Ako reagovala galéria, keď niekto banán zjedol?', ['zavolala políciu', 'nalepila nový', 'zatvorila výstavu', 'vrátila peniaze'], 1],
        ['Podľa niektorých kritikov dokazuje prípad, že:', ['súčasné umenie je podvod', 'banány sú drahé', 'Cattelan je maliar', 'galérie sú zbytočné'], 0],
        ['Čo podľa druhého výkladu určuje hodnotu umenia?', ['materiál', 'zručnosť', 'kontext, meno a trh', 'veľkosť'], 2],
        ['Akú otázku považuje autor za dôležitejšiu?', ['Je to umenie?', 'Koľko to stojí?', 'Čo nám dielo hovorí o nás a svete?', 'Kto to kúpil?'], 2]
      ] }
  ],
  speaking: [
    ['Akú úlohu zohráva kultúra vo vašom živote? Predstavte svoje obľúbené dielo.', 'Kultúra je pre mňa predovšetkým <b>spôsob, ako pochopiť iných ľudí a seba</b>. Najviac čítam a chodím do kina. Mojím obľúbeným slovenským filmom je <i>Obchod na korze</i> Jána Kadára a Elmara Klosa z roku 1965, ktorý ako prvý československý film získal Oscara. Rozpráva o obyčajnom tesárovi Tónovi Brtkovi, ktorý sa počas vojny stane „arizátorom“ obchodu starej židovskej vdovy. Film ma zasiahol tým, ako ukazuje, že zlo nepáchajú len monštrá, ale aj obyčajní, slabí ľudia, ktorí mlčia. Je to dielo, ktoré je stále aktuálne.'],
    ['Prečo by mal štát podporovať kultúru?', 'Kultúra nie je luxus, ale <b>verejné dobro</b> – podobne ako vzdelanie. Uchováva jazyk a identitu, čo je pre malý národ, ako je slovenský, mimoriadne dôležité. Rozvíja empatiu a kritické myslenie a prináša aj ekonomický úžitok – turizmus, kreatívny priemysel. Bez verejnej podpory by prežilo len komerčne úspešné umenie, a mnohé hodnotné diela by nevznikli. Dôležité však je, aby o grantoch rozhodovali <b>nezávislí odborníci</b>, nie politici – preto vznikol Fond na podporu umenia.'],
    ['Kde je hranica medzi umením a komerciou?', 'Hranica je podľa mňa <b>plynulá</b>. Umenie sa vždy predávalo – aj Michelangelo pracoval na objednávku. Za komerčné považujem to, čo vzniká predovšetkým pre zisk podľa overeného receptu – napríklad hity skladané podľa algoritmu streamovacích služieb. Umenie má skôr <b>výpoveď a originalitu</b>. Lenže aj komerčný seriál môže byť umelecky hodnotný a provokatívny umelec ako Banksy je zároveň obchodnou značkou. Rozhodujúce je, či dielo niečo nové hovorí o svete.'],
    ['Môže umelá inteligencia tvoriť umenie?', 'AI dokáže vytvoriť obraz či skladbu, ktoré <b>vyzerajú</b> ako umenie, ale nemá zámer, skúsenosť ani to, čo by chcela povedať. Preto ju vnímam skôr ako <b>nástroj</b> – podobne ako kedysi fotoaparát. Problémom sú autorské práva: modely sa učia na dielach umelcov bez ich súhlasu a môžu im brať prácu, napríklad ilustrátorom či dabérom. Podporujem preto označovanie obsahu vytvoreného AI a férové pravidlá pre autorov.'],
    ['Má sa umelec angažovať v politike?', 'Myslím si, že <b>má právo</b>, a niekedy aj morálnu povinnosť. V slovenských dejinách to vidíme opakovane: Hviezdoslav protestoval proti vojne <i>Krvavými sonetmi</i>, v novembri 1989 vyhlásili herci štrajk a divadlá sa stali centrom revolúcie. Umelec má verejný hlas a dôveru ľudí. Na druhej strane by umenie nemalo skĺznuť do propagandy – sila umenia je v otázkach, nie v heslách. A rovnako treba rešpektovať umelcov, ktorí sa rozhodnú do politiky nevstupovať.']
  ],
  roleplay: [
    { title: 'Debata v mestskom zastupiteľstve: nová socha na námestí', a: 'Ste za kontroverznú abstraktnú sochu mladej umelkyne – oživí mesto, je to súčasné umenie.', b: 'Ste za tradičnú bronzovú sochu miestneho rodáka – ľudia ju pochopia, je to úcta k histórii.' },
    { title: 'Pozvánka kamaráta do divadla', a: 'Presvedčte kamaráta(ku), aby išiel/išla s vami na inscenáciu v SND.', b: 'Nechodíte do divadla, je to „nuda a drahé“. Postupne sa dajte (ne)presvedčiť.' }
  ],
  writing: [
    { task: 'Recenzia: <i>Napíšte recenziu filmu, knihy, výstavy alebo koncertu, ktorý ste nedávno videli.</i>', min: 230, max: 260, time: '35 min',
      model: `Obchod na korze – film, ktorý nestarne

Hoci od premiéry filmu Jána Kadára a Elmara Klosa uplynulo vyše šesťdesiat rokov, Obchod na korze pôsobí dnes rovnako naliehavo ako v čase, keď ako prvý československý film získal Oscara.

Príbeh sa odohráva v malom slovenskom mestečku počas vojnového Slovenského štátu. Tesár Tóno Brtko, obyčajný a trochu bojazlivý človek, dostane od švagra, miestneho fašistu, „darček“: stáva sa arizátorom galantérie starej židovskej vdovy Rozálie Lautmannovej. Nedoslýchavá pani Lautmannová nechápe, čo sa deje, a Tóno nemá odvahu jej to vysvetliť. Medzi nimi vznikne zvláštne, takmer rodinné puto – až do dňa deportácií.

Najsilnejšou stránkou filmu sú herecké výkony. Jozef Króner ako Tóno dokáže v jedinom pohľade spojiť dobráka, zbabelca aj tragickú postavu, a poľská herečka Ida Kamińska vytvorila postavu dojímavú bez akejkoľvek sentimentality. Kadár a Klos rozprávajú príbeh striedmo, s humorom, ktorý postupne mrzne na perách.

Film nie je len historickým obrazom holokaustu na Slovensku. Je to štúdia toho, ako zlo umožňuje mlčanie obyčajných ľudí – a v tom spočíva jeho nadčasovosť. Niektorým divákom sa môže zdať pomalý, no práve pokojné tempo umocňuje záverečný úder.

Obchod na korze odporúčam každému, kto chce pochopiť slovenské dejiny, ale aj sám seba. Je to dielo, po ktorom človek dlho mlčí.` },
    { task: 'Administratívny text: <b>e-mail do divadla</b> – žiadosť o skupinovú zľavu pre študentov.', min: 40, max: 70, time: '10 min',
      model: `Vážená pani Horváthová,

ako koordinátorka študentského spolku by som chcela rezervovať 20 vstupeniek na predstavenie Krútňava 14. marca 2026. Chcem sa opýtať, či poskytujete skupinovú zľavu pre študentov a do kedy je potrebné vstupenky uhradiť.

Vopred ďakujem za odpoveď.

S pozdravom
Olena Kravčenko` }
  ],
  errors: [
    ['Ten film ma veľmi zaujal, pretože hlavná postava bola zahraná výborne.', 'Ten film ma veľmi zaujal, pretože herec stvárnil hlavnú postavu výborne.', 'Kalk „zahraná postava“ – lepšie činný rod: stvárniť / hrať postavu.'],
    ['Výstava sa koná v Slovenskej národnej galérii od marca do mája.', 'Výstava sa koná v Slovenskej národnej galérii od marca do mája.', 'Veta je správna.'],
    ['Na koncerte bolo viac ako tisíc divákov, čo ma prekvapilo.', 'Na koncerte bolo viac ako tisíc poslucháčov, čo ma prekvapilo.', 'Na koncerte sú poslucháči, v divadle a kine diváci (štylistická presnosť).'],
    ['Kniha sa mi páčila, avšak záver bol trochu sklamaním.', 'Kniha sa mi páčila, záver ma však trochu sklamal.', '„avšak“ na začiatku vety je knižné až archaické; prirodzenejšie „však“ za prvým vetným členom.'],
    ['Podľa mňa je to skôr gýč, ako umenie.', 'Podľa mňa je to skôr gýč ako umenie.', 'Pred „ako“ pri porovnaní sa čiarka nepíše (nejde o vetu).'],
    ['Režisér nakrútil film podľa skutočnej udalosti.', 'Režisér nakrútil film podľa skutočnej udalosti.', 'Veta je správna (nakrútiť film – spisovne; „natočiť“ sa tiež používa).'],
    ['Umelci by sa mali vyjadrovať k politickým otázkam a nemlčať.', 'Umelci by sa mali vyjadrovať k politickým otázkam, nie mlčať.', 'Štylistické vylepšenie – „a nemlčať“ je redundantné; lepšie kontrast „nie mlčať“.'],
    ['Najviac sa mi páčil obraz od Fullu.', 'Najviac sa mi páčil Fullov obraz.', 'Privlastnenie autorstva: Fullov obraz / obraz Ľudovíta Fullu (nie „obraz od“).']
  ],
  translate: [
    ['The film left a strong impression on me.', 'Film vo mne zanechal silný dojem.'],
    ['Culture is not a luxury but a necessity.', 'Kultúra nie je luxus, ale potreba.'],
    ['Who is the author of an image generated by AI?', 'Kto je autorom obrázka vygenerovaného umelou inteligenciou?'],
    ['The exhibition opening is on Friday.', 'Vernisáž výstavy je v piatok.'],
    ['Art holds up a mirror to society.', 'Umenie nastavuje spoločnosti zrkadlo.'],
    ['There’s no accounting for taste.', 'O vkuse sa nediskutuje.'],
    ['The painting was sold at auction for a million.', 'Obraz vydražili za milión.']
  ],
  fill: [
    ['Film Obchod na korze získal Oscara v roku ___.', '1966', ''],
    ['Slovenské národné divadlo vzniklo v roku ___.', '1920', ''],
    ['O ___ sa nediskutuje.', 'vkuse', 'príslovie'],
    ['Festival Pohoda sa koná v ___.', 'Trenčíne', ''],
    ['Na koncerte boli stovky ___ (poslucháč).', 'poslucháčov', ''],
    ['Opera Krútňava je dielom Eugena ___.', 'Suchoňa', ''],
    ['Hviezdoslavove ___ sonety sú protestom proti vojne.', 'Krvavé', ''],
    ['Najviac sa mi páčil ___ (Fulla – privlastňovacie) obraz.', 'Fullov', ''],
    ['Kritik ocenil herecký ___ hlavnej predstaviteľky.', 'výkon', ''],
    ['Umenie nastavuje spoločnosti ___.', 'zrkadlo', '']
  ],
  quiz: [
    ['Prvým slovenským/čs. filmom s Oscarom bol:', ['Slnko v sieti', 'Obchod na korze', 'Perinbaba', 'Záhrada'], 1],
    ['Autorom diela Fontána (pisoár vystavený ako umenie, 1917) je:', ['Marcel Duchamp', 'Andy Warhol', 'Pablo Picasso', 'Salvador Dalí'], 0, 'Ide o tzv. ready-made – hotový predmet vyhlásený za umelecké dielo.'],
    ['Gýč je:', ['vkusné umenie', 'nevkusná, lacná napodobenina umenia', 'druh sochy', 'abstraktná maľba'], 1],
    ['Fond na podporu umenia vznikol v roku:', ['1993', '2004', '2015', '2020'], 2],
    ['BIB je:', ['Bienále ilustrácií Bratislava', 'Bratislavský inštitút bábkarstva', 'knižnica', 'filmový festival'], 0],
    ['Glokalizácia znamená:', ['úplné prevzatie globálnej kultúry', 'prispôsobenie globálneho lokálnemu', 'zákaz zahraničnej kultúry', 'globálne otepľovanie'], 1],
    ['Kto je autorom opery Krútňava?', ['Ján Cikker', 'Eugen Suchoň', 'Alexander Moyzes', 'Mikuláš Schneider-Trnavský'], 1],
    ['Ktorý maliar patrí k zakladateľom slovenskej modernej maľby?', ['Ľudovít Fulla', 'Andy Warhol', 'Gustav Klimt', 'Alfons Mucha'], 0],
    ['„Chlieb a hry“ vyjadruje:', ['podporu kultúry', 'manipuláciu más zábavou a jedlom', 'divadelný žáner', 'reklamu'], 1],
    ['Správne: „Je to skôr gýč ___ umenie.“', [', ako', 'ako', ', než', 'nežli'], 1]
  ],
  summary: ['Kultúra: vysoká, populárna, ľudová, subkultúry; druhy umenia.', 'SK scéna: SND (1920), SF (1949), SNG (1948), Krútňava (1949), Obchod na korze (Oscar 1966), Fulla, Benka, Galanda, Koller, Pohoda, BIB, Anasoft litera.', 'Prečo kultúra: identita, vzdelanie, empatia, súdržnosť, ekonomika, kritika moci; FPU (2015).', 'Súčasné umenie: koncept, Duchamp; umenie vs. komercia (Warhol, Banksy, Cattelan).', 'Globalizácia: homogenizácia vs. glokalizácia; technológie, AI – autorstvo, autorské práva.', 'Angažovanosť: Hviezdoslav, 1989, Havel, Otvorená kultúra!; argumenty za a proti.']
});
