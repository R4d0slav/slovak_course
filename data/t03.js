COURSE.add({
  id: 't03',
  thesis: 'Práca a zamestnanosť – význam práce v živote človeka (rôzne aspekty práce), vplyv nezamestnanosti na človeka. Pracovné vzťahy, práva a povinnosti zamestnávateľa a zamestnanca, ideálny zamestnanec a zamestnávateľ, kritériá pri výbere zamestnanca. Pracovný pohovor – ako sa naň pripraviť, čo (ne)robiť, špecifiká online pohovoru.',
  intro: `<p>Téma kombinuje <b>sociologickú</b> rovinu (význam práce, nezamestnanosť), <b>právnu</b> (Zákonník práce, práva a povinnosti) a <b>praktickú</b> (pracovný pohovor, životopis, motivačný list). Na skúške často padá aj rolová hra – pohovor.</p>`,
  goals: ['opísať ekonomický, sociálny, psychologický a identifikačný aspekt práce', 'analyzovať dôsledky nezamestnanosti pre jednotlivca, rodinu a štát', 'pomenovať práva a povinnosti zamestnanca a zamestnávateľa', 'charakterizovať ideálneho zamestnanca a zamestnávateľa', 'pripraviť sa na klasický aj online pohovor a viesť ho'],
  lecture: [
    { h: 'Význam práce v živote človeka', html: `
      <ul><li><b>Ekonomický aspekt</b> – zdroj príjmu na bývanie, stravu, zdravie, vzdelanie; finančná nezávislosť.</li>
      <li><b>Sociálny aspekt</b> – kontakty, kolegialita, priateľstvá, spolupatričnosť; práca štruktúruje deň.</li>
      <li><b>Psychologický aspekt</b> – pocit užitočnosti, sebarealizácia, sebavedomie, dosahovanie cieľov.</li>
      <li><b>Identifikačný aspekt</b> – práca často definuje, „kto som“ („Čo robíš?“ je jedna z prvých otázok pri zoznámení), spoločenské postavenie a prestíž.</li>
      <li><b>Spoločenský aspekt</b> – prispievame k fungovaniu spoločnosti, platíme dane a odvody.</li></ul>
      <p>Mení sa aj chápanie práce: od „práce na celý život“ k <b>flexibilným kariérnym dráham</b>, celoživotnému vzdelávaniu, práci na diaľku, živnosti, platformovej práci (kuriéri, Bolt, Wolt) a automatizácii.</p>` },
    { h: 'Nezamestnanosť a jej dôsledky', html: `
      <p><b>Druhy:</b> frikčná (pri zmene práce), štrukturálna (nesúlad kvalifikácie a ponuky – napr. zánik priemyslu), cyklická (hospodárska kríza), sezónna, dlhodobá (viac ako 12 mesiacov). Na Slovensku pretrvávajú <b>regionálne rozdiely</b> – vyššia nezamestnanosť na juhu stredného a na východe Slovenska, nižšia na západe a v Bratislave.</p>
      <table class="tbl"><tr><th>Úroveň</th><th>Dôsledky</th></tr>
      <tr><td class="k">Jednotlivec</td><td>strata príjmu, stres, strata sebavedomia a rytmu dňa, izolácia, zhoršené zdravie; čím dlhšie je človek bez práce, tým ťažšie si ju nájde (strata pracovných návykov)</td></tr>
      <tr><td class="k">Rodina</td><td>hmotná núdza, konflikty, napätie, ohrozený vývoj detí, v krajnom prípade alkoholizmus, gamblerstvo, domáce násilie, rozpad rodiny</td></tr>
      <tr><td class="k">Ekonomika a štát</td><td>nevyužitý potenciál pracovnej sily, nižšie HDP a daňové príjmy, vyššie výdavky na dávky, nižšia spotreba</td></tr>
      <tr><td class="k">Spoločnosť</td><td>sociálne napätie, marginalizácia, vyššia kriminalita, odliv mladých (migrácia za prácou), dôvera v extrémistov</td></tr></table>
      <p><b>Riešenia:</b> aktívna politika trhu práce (rekvalifikácie, príspevky na zamestnanie absolventov a dlhodobo nezamestnaných), investície do regiónov, duálne vzdelávanie, podpora podnikania. Úrad práce, sociálnych vecí a rodiny vypláca <b>dávku v nezamestnanosti</b> zo Sociálnej poisťovne (ak človek platil poistenie).</p>` },
    { h: 'Pracovnoprávne vzťahy: práva a povinnosti', html: `
      <p>Pracovné vzťahy na Slovensku upravuje <b>Zákonník práce</b> (zákon č. 311/2001 Z. z.). Pracovný pomer vzniká <b>pracovnou zmluvou</b> (na dobu určitú / neurčitú; skúšobná doba najviac 3 mesiace, u vedúcich 6), popri nej existujú <b>dohody o prácach vykonávaných mimo pracovného pomeru</b> (dohoda o vykonaní práce, o pracovnej činnosti, o brigádnickej práci študentov). Pracovný čas je najviac <b>40 hodín týždenne</b>; základná výmera dovolenky <b>4 týždne</b> (5 týždňov po dovŕšení 33 rokov alebo pri starostlivosti o dieťa). Existuje <b>minimálna mzda</b>, ktorá sa upravuje každý rok.</p>
      <table class="tbl"><tr><th>Zamestnávateľ</th><th>Zamestnanec</th></tr>
      <tr><td>prideľovať prácu podľa zmluvy a platiť mzdu načas</td><td>vykonávať prácu osobne podľa pokynov a zmluvy</td></tr>
      <tr><td>zabezpečiť bezpečnosť a ochranu zdravia pri práci (BOZP)</td><td>dodržiavať pracovný čas, disciplínu, predpisy BOZP</td></tr>
      <tr><td>platiť odvody (zdravotné, sociálne poistenie)</td><td>chrániť majetok zamestnávateľa, zachovávať mlčanlivosť</td></tr>
      <tr><td>umožniť dovolenku, odpočinok, prestávky</td><td>informovať o prekážkach v práci (choroba – PN)</td></tr>
      <tr><td>dodržiavať rovnaké zaobchádzanie, zákaz diskriminácie</td><td>pracovať hospodárne, kvalitne</td></tr>
      <tr><td>rešpektovať právo na odbory a kolektívne vyjednávanie</td><td>nevykonávať konkurenčnú činnosť bez súhlasu</td></tr></table>
      <p>Pracovný pomer sa končí <b>dohodou, výpoveďou</b> (výpovedná lehota spravidla 1 – 3 mesiace), <b>okamžitým skončením</b> alebo uplynutím doby. Pri výpovedi z organizačných dôvodov patrí zamestnancovi <b>odstupné</b>. Spory rieši inšpektorát práce, odbory, súd.</p>` },
    { h: 'Ideálny zamestnanec a zamestnávateľ; kritériá výberu', html: `
      <p><b>Ideálny zamestnanec:</b> spoľahlivý, zodpovedný, samostatný, flexibilný, ochotný učiť sa, tímový hráč, komunikatívny, odolný voči stresu, lojálny, s dobrou časovou organizáciou. Rozlišujeme <b>tvrdé zručnosti</b> (hard skills – odborné vedomosti, jazyky, IT) a <b>mäkké zručnosti</b> (soft skills – komunikácia, empatia, riešenie problémov, kritické myslenie).</p>
      <p><b>Ideálny zamestnávateľ:</b> férová a včas vyplácaná mzda, istota, dobrá atmosféra a firemná kultúra, možnosti rastu a vzdelávania, ocenenie, rovnováha práce a súkromia (pružný čas, home office), benefity (stravné, multisport karta, 13. a 14. plat, firemná škôlka), transparentná komunikácia, spoločenská zodpovednosť.</p>
      <p><b>Kritériá výberu zamestnanca:</b> vzdelanie a kvalifikácia, prax, jazykové a digitálne zručnosti, osobnostné predpoklady, motivácia, referencie, „fit“ s tímom a hodnotami firmy. Nezákonné je rozhodovať podľa pohlavia, veku, národnosti, náboženstva, zdravotného postihnutia či tehotenstva – otázky na tieto oblasti na pohovore nie sú prípustné.</p>` },
    { h: 'Pracovný pohovor – príprava, čo (ne)robiť, online pohovor', html: `
      <h4>Príprava</h4><ul><li>zistiť si informácie o firme (história, produkty, hodnoty, novinky)</li><li>analyzovať inzerát a pripraviť si príklady, ako spĺňam požiadavky (metóda STAR: situácia – úloha – akcia – výsledok)</li><li>pripraviť si odpovede na typické otázky: <i>Povedzte nám niečo o sebe. Prečo chcete pracovať u nás? Aké sú vaše silné a slabé stránky? Kde sa vidíte o päť rokov? Aké máte platové predstavy?</i></li><li>pripraviť si vlastné otázky (tím, zaškolenie, ďalší postup)</li><li>vhodné oblečenie, dokumenty (životopis, certifikáty)</li></ul>
      <h4>Čo robiť / čo nerobiť</h4>
      <table class="tbl"><tr><th>✓ Robiť</th><th>✗ Nerobiť</th></tr>
      <tr><td>prísť načas (5 – 10 min skôr), pozdraviť, podať ruku, udržiavať očný kontakt</td><td>meškať, žuvať žuvačku, mať zapnutý mobil</td></tr>
      <tr><td>odpovedať stručne, konkrétne, pravdivo; uviesť príklady</td><td>klamať o schopnostiach, preháňať</td></tr>
      <tr><td>prejaviť záujem, klásť otázky</td><td>ohovárať bývalého zamestnávateľa</td></tr>
      <tr><td>slabú stránku prezentovať s tým, ako na nej pracujem</td><td>hovoriť len o plate a benefitoch, skákať do reči</td></tr>
      <tr><td>poďakovať, po pohovore poslať ďakovný e-mail</td><td>byť príliš familiárny alebo naopak arogantný</td></tr></table>
      <h4>Špecifiká online pohovoru</h4><ul><li>vopred otestovať techniku: internet, kameru, mikrofón, aplikáciu (Teams, Zoom, Google Meet)</li><li>tiché, dobre osvetlené miesto, neutrálne pozadie, vypnuté notifikácie</li><li>pozerať do kamery (nie na seba), mať po ruke vodu a poznámky – ale nečítať z nich</li><li>obliecť sa rovnako ako na osobný pohovor (aj „dole“!)</li><li>mať záložný plán (telefón) pre prípad výpadku</li><li>pri <b>nahrávanom</b> videopohovore odpovedať v časovom limite, bez možnosti doplňujúcej otázky</li></ul>` }
  ],
  vocab: [
    ['#Práca a kariéra'], ['zamestnanie', 'employment, job'], ['povolanie', 'profession, occupation'], ['živobytie', 'livelihood'], ['kariérny rast', 'career growth'], ['sebarealizácia', 'self-fulfilment'], ['prestíž', 'prestige'], ['živnosť', 'trade licence, self-employment'], ['podnikateľ', 'entrepreneur'], ['brigáda', 'temporary/student job'], ['práca na čiastočný úväzok', 'part-time job'], ['plný úväzok', 'full-time'], ['nadčas', 'overtime'], ['zmennosť / pracovať na zmeny', 'shift work'], ['povýšiť', 'to promote'], ['kvalifikácia', 'qualification'], ['rekvalifikácia', 'retraining'], ['celoživotné vzdelávanie', 'lifelong learning'],
    ['#Nezamestnanosť'], ['nezamestnanosť', 'unemployment'], ['nezamestnaný / uchádzač o zamestnanie', 'unemployed / jobseeker'], ['dlhodobo nezamestnaný', 'long-term unemployed'], ['miera nezamestnanosti', 'unemployment rate'], ['úrad práce', 'labour office'], ['dávka v nezamestnanosti', 'unemployment benefit'], ['hmotná núdza', 'material need, poverty'], ['prepustiť', 'to lay off, dismiss'], ['hromadné prepúšťanie', 'mass layoffs'], ['trh práce', 'labour market'], ['pracovná sila', 'workforce'], ['odliv mozgov', 'brain drain'], ['marginalizovaný', 'marginalised'],
    ['#Pracovné právo'], ['Zákonník práce', 'Labour Code'], ['pracovná zmluva', 'employment contract'], ['na dobu určitú / neurčitú', 'fixed-term / permanent'], ['skúšobná doba', 'probation period'], ['pracovný pomer', 'employment relationship'], ['mzda / plat', 'wage / salary'], ['hrubá / čistá mzda', 'gross / net wage'], ['minimálna mzda', 'minimum wage'], ['odvody', 'social contributions'], ['dovolenka', 'paid leave, holiday'], ['práceneschopnosť (PN)', 'sick leave'], ['výpoveď', 'notice, dismissal'], ['výpovedná lehota', 'notice period'], ['odstupné', 'severance pay'], ['odbory', 'trade unions'], ['kolektívna zmluva', 'collective agreement'], ['BOZP', 'health and safety at work'], ['diskriminácia', 'discrimination'], ['mobbing / bossing', 'workplace bullying (by colleagues / by boss)'],
    ['#Pohovor'], ['pracovný pohovor', 'job interview'], ['uchádzač', 'applicant, candidate'], ['životopis', 'CV'], ['motivačný list', 'cover letter'], ['inzerát', 'job advert'], ['požiadavky', 'requirements'], ['prax', 'work experience'], ['silné a slabé stránky', 'strengths and weaknesses'], ['platové predstavy', 'salary expectations'], ['referencie', 'references'], ['tímový hráč', 'team player'], ['mäkké zručnosti', 'soft skills'], ['nástup', 'starting date'], ['zaškolenie', 'induction training'], ['benefity', 'benefits, perks']
  ],
  phrases: [
    ['#Pohovor – odpovede'], ['Som absolvent(ka) odboru…', 'I am a graduate of…'], ['Mám skúsenosti s…', 'I have experience with…'], ['Moje silné stránky sú…', 'My strengths are…'], ['Na svojej slabej stránke pracujem tak, že…', 'I work on my weakness by…'], ['Vašu spoločnosť som si vybral(a), pretože…', 'I chose your company because…'], ['O päť rokov sa vidím…', 'In five years I see myself…'], ['Moje platové predstavy sú v rozmedzí…', 'My salary expectations are in the range of…'], ['Mohli by ste mi priblížiť…?', 'Could you tell me more about…?'], ['Kedy môžem očakávať vaše rozhodnutie?', 'When can I expect your decision?'],
    ['#Frazeológia o práci'], ['Bez práce nie sú koláče.', 'No pain, no gain.'], ['Kto rano vstáva, tomu Pán Boh pomáha.', 'The early bird catches the worm.'], ['mať zlaté ruky', 'to be very skilful (with one’s hands)'], ['robiť niečo ľavou zadnou', 'to do something effortlessly'], ['pracovať ako včielka', 'to work like a bee (busy)'], ['dostať padáka', 'to get fired (coll.)'], ['ísť do toho po hlave', 'to throw oneself into something'], ['ťahať za kratší koniec', 'to get the short end of the stick'], ['byť na voľnej nohe', 'to be freelance']
  ],
  dialogues: [
    { title: 'Dialóg 1: Pracovný pohovor (marketingová špecialistka)', people: { 'Personalistka': 'f', 'Andrej': 'm' }, lines: [
      ['Personalistka', 'Dobrý deň, pán Horák, vitajte. Posaďte sa. Mohli by ste nám na začiatok povedať niečo o sebe?', 'Good morning, Mr Horák, welcome. Please sit down. Could you start by telling us something about yourself?'],
      ['Andrej', 'Dobrý deň, ďakujem za pozvanie. Vyštudoval som stredoeurópske štúdiá a posledné dva roky pracujem v marketingovej agentúre, kde mám na starosti sociálne siete klientov z Poľska a Maďarska.', 'Good morning, thank you for the invitation. I studied Central European studies and for the last two years I’ve worked in a marketing agency, where I’m responsible for the social media of clients from Poland and Hungary.'],
      ['Personalistka', 'Prečo chcete odísť zo súčasnej práce?', 'Why do you want to leave your current job?'],
      ['Andrej', 'Veľa som sa tam naučil, ale chcel by som pracovať priamo pre značku, ktorej produkty poznám a verím im. Vaša firma navyše expanduje do regiónu, ktorý dobre poznám aj jazykovo.', 'I’ve learned a lot there, but I’d like to work directly for a brand whose products I know and believe in. Moreover, your company is expanding into a region I know well, linguistically too.'],
      ['Personalistka', 'Aká je vaša slabá stránka?', 'What is your weakness?'],
      ['Andrej', 'Niekedy mám problém delegovať – chcem mať všetko pod kontrolou. Preto som začal používať nástroje na plánovanie v tíme a učím sa viac dôverovať kolegom.', 'Sometimes I find it hard to delegate – I want to have everything under control. So I started using team-planning tools and I’m learning to trust colleagues more.'],
      ['Personalistka', 'Aké sú vaše platové predstavy?', 'What are your salary expectations?'],
      ['Andrej', 'Vzhľadom na moje skúsenosti a jazykové znalosti si predstavujem hrubú mzdu okolo 1 800 eur, ale som otvorený diskusii, závisí to aj od benefitov.', 'Given my experience and language skills, I envisage a gross salary of around 1,800 euros, but I’m open to discussion; it also depends on benefits.'],
      ['Personalistka', 'Ďakujem. Máte na nás nejaké otázky?', 'Thank you. Do you have any questions for us?'],
      ['Andrej', 'Áno – ako by vyzeralo zaškolenie a aký je ďalší postup výberového konania?', 'Yes – what would the induction look like and what are the next steps of the selection process?']
    ] },
    { title: 'Dialóg 2: Kamaráti o nezamestnanosti v regióne', people: { 'Jozef': 'm', 'Mária': 'f' }, lines: [
      ['Mária', 'Počul si, že fabrika v našom meste prepúšťa tristo ľudí?', 'Did you hear that the factory in our town is laying off three hundred people?'],
      ['Jozef', 'Áno, aj môj otec dostal výpoveď. Po dvadsiatich rokoch. Je z toho úplne na dne.', 'Yes, my father got his notice too. After twenty years. He’s completely devastated.'],
      ['Mária', 'To ma mrzí. Patrí mu aspoň odstupné?', 'I’m sorry. Is he at least entitled to severance pay?'],
      ['Jozef', 'Áno, ale problém je, že v okrese takmer niet práce. Mladí odchádzajú do Bratislavy alebo do zahraničia.', 'Yes, but the problem is there’s almost no work in the district. Young people leave for Bratislava or abroad.'],
      ['Mária', 'Úrad práce ponúka rekvalifikačné kurzy. Nechcel by to skúsiť? Napríklad IT alebo zváranie – zvárači sú stále žiadaní.', 'The labour office offers retraining courses. Wouldn’t he want to try? For example IT or welding – welders are still in demand.'],
      ['Jozef', 'Navrhnem mu to. Najhoršie je, že stratil nielen príjem, ale aj pocit, že je užitočný.', 'I’ll suggest it to him. The worst thing is he lost not only his income but also the feeling that he is useful.']
    ] }
  ],
  listening: [
    { title: 'Rady kariérnej poradkyne k online pohovoru', voice: 'f', text: 'Online pohovor nie je o nič menej formálny než osobné stretnutie. Najčastejšou chybou uchádzačov je, že podcenia techniku. Desať minút pred pohovorom si overte pripojenie, kameru aj mikrofón a zatvorte všetky nepotrebné okná. Sadnite si k oknu tak, aby svetlo padalo na vašu tvár, nie za chrbát.\nDruhou chybou je očný kontakt. Väčšina ľudí sa pozerá na obrazovku, prípadne na seba. Personalista však vidí, že sa mu nepozeráte do očí. Skúste sa pri odpovediach dívať priamo do kamery. A nakoniec: aj keď vás vidia iba od pása hore, oblečte sa celý. Nikdy neviete, kedy budete musieť vstať.',
      q: [
        ['Akú chybu robia uchádzači najčastejšie?', ['meškajú', 'podceňujú techniku', 'sú príliš formálni', 'hovoria príliš dlho'], 1],
        ['Kedy si treba overiť pripojenie?', ['deň vopred', 'desať minút pred pohovorom', 'počas pohovoru', 'hodinu pred'], 1],
        ['Ako má padať svetlo?', ['za chrbát', 'na tvár', 'zhora', 'je to jedno'], 1],
        ['Kam sa treba pozerať pri odpovediach?', ['na seba', 'na personalistu na obrazovke', 'do kamery', 'do poznámok'], 2],
        ['Prečo sa treba obliecť celý?', ['z úcty', 'pretože možno budete musieť vstať', 'kvôli pravidlám firmy', 'je zima'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Štvordňový týždeň – utópia, alebo budúcnosť?', text: `<p>Keď Henry Ford v roku 1926 zaviedol vo svojich továrňach päťdňový pracovný týždeň, mnohí podnikatelia ho považovali za blázna. O sto rokov neskôr čelíme podobnej otázke: je čas na štyri dni práce a tri dni voľna?</p>
      <p>Pilotné projekty vo Veľkej Británii, na Islande či v Španielsku priniesli prekvapivo pozitívne výsledky. Firmy, ktoré skrátili pracovný čas pri zachovaní mzdy, zaznamenali menej absencií, nižšiu fluktuáciu a v mnohých prípadoch rovnakú alebo vyššiu produktivitu. Zamestnanci uvádzali menej stresu, lepší spánok a viac času na rodinu.</p>
      <p>Skeptici však upozorňujú, že model nefunguje všade. V nemocnici, v škole či v obchode sa práca nedá jednoducho „zhustiť“ – chýbajúce hodiny by bolo treba nahradiť ďalšími ľuďmi, ktorých je už teraz nedostatok. Okrem toho kratší týždeň môže viesť k vyššej intenzite práce a paradoxne k väčšiemu tlaku.</p>
      <p>Pravdepodobne sa teda nedočkáme jednotného pravidla pre všetkých. Budúcnosť skôr patrí <b>flexibilite</b> – možnosti dohodnúť si s zamestnávateľom taký režim, ktorý vyhovuje obom stranám.</p>`,
      q: [
        ['Prečo autor spomína Henryho Forda?', ['ako príklad neúspechu', 'ako historickú paralelu k súčasnej debate', 'ako kritika štvordňového týždňa', 'ako vynálezcu auta'], 1],
        ['Aké výsledky priniesli pilotné projekty?', ['vyššie náklady', 'menej absencií a porovnateľnú produktivitu', 'pokles produktivity', 'odchod zamestnancov'], 1],
        ['Prečo model nefunguje všade?', ['zamestnanci nechcú', 'v niektorých odvetviach sa práca nedá zhustiť', 'je drahý pre štát', 'zakazuje to zákon'], 1],
        ['Aké riziko spomínajú skeptici?', ['vyššia intenzita práce a tlak', 'nižšie mzdy', 'viac dovoleniek', 'nuda'], 0],
        ['Aký záver robí autor?', ['štvordňový týždeň pre všetkých', 'budúcnosť patrí flexibilite', 'treba sa vrátiť k šesťdňovému týždňu', 'nedá sa nič zmeniť'], 1]
      ] }
  ],
  speaking: [
    ['Aký význam má práca v živote človeka?', 'Práca má podľa mňa <b>viacero rozmerov</b>. Ekonomicky nám zabezpečuje živobytie a nezávislosť. Sociálne nám dáva kontakty a štruktúru dňa – vidno to na ľuďoch, ktorí prídu o prácu alebo idú do dôchodku a zrazu nevedia, čo s časom. Psychologicky prináša pocit užitočnosti a sebarealizácie. A napokon práca často tvorí našu <b>identitu</b> – keď sa s niekým zoznámime, jedna z prvých otázok je „Čo robíš?“. Osobne si myslím, že ideálne je, keď práca nie je len zdrojom peňazí, ale aj zmyslu.'],
    ['Aké dôsledky má dlhodobá nezamestnanosť?', 'Dlhodobá nezamestnanosť zasahuje <b>jednotlivca, rodinu aj spoločnosť</b>. Človek stráca nielen príjem, ale aj sebavedomie, pracovné návyky a sociálne kontakty; často sa objavujú depresie či závislosti. V rodine vzniká hmotná núdza a napätie, ktoré môže viesť až k rozpadu rodiny, a trpia najmä deti. Pre štát to znamená vyššie výdavky na dávky, nižšie dane a sociálne napätie. Na Slovensku je problémom regionálna nerovnosť – na východe a juhu je práce menej, preto mladí odchádzajú. Pomôcť môžu rekvalifikácie, investície do regiónov a duálne vzdelávanie.'],
    ['Aký by mal byť ideálny zamestnávateľ?', 'Ideálny zamestnávateľ podľa mňa <b>férovo a včas platí</b>, ale to nestačí. Dôležitá je dobrá atmosféra, rešpekt, jasná komunikácia a <b>možnosť rastu</b> – vzdelávanie, nové projekty. V dnešnej dobe veľmi oceňujem aj <b>flexibilitu</b>: pružný pracovný čas a home office. A čoraz dôležitejšia je aj hodnotová stránka – či firma koná spoločensky zodpovedne.'],
    ['Ako sa pripraviť na pracovný pohovor? Čo by ste nikdy nerobili?', 'Najprv si zistím čo najviac o firme a podrobne si prečítam inzerát, aby som vedel(a) ukázať, ako spĺňam požiadavky – ideálne na <b>konkrétnych príkladoch</b>. Pripravím si odpovede na typické otázky a aj vlastné otázky. Na pohovor prídem o pár minút skôr, vhodne oblečený(á). Nikdy by som <b>neklamal(a)</b> o svojich schopnostiach ani <b>neohováral(a)</b> bývalého zamestnávateľa. Pri online pohovore si vopred otestujem techniku a budem sa pozerať do kamery.'],
    ['Aké sú hlavné práva a povinnosti zamestnanca?', 'Zamestnanec má právo na <b>mzdu, dovolenku, odpočinok, bezpečné pracovné podmienky</b> a rovnaké zaobchádzanie bez diskriminácie; môže sa združovať v odboroch. Na druhej strane má povinnosť vykonávať prácu podľa zmluvy a pokynov, dodržiavať pracovný čas, disciplínu a predpisy BOZP, chrániť majetok zamestnávateľa a zachovávať mlčanlivosť. Všetko upravuje Zákonník práce.']
  ],
  roleplay: [
    { title: 'Pracovný pohovor', a: 'Uchádzate sa o miesto prekladateľa/prekladateľky v medzinárodnej firme. Predstavte sa, odpovedajte na otázky, položte 2 vlastné otázky.', b: 'Ste personalista(ka). Položte aspoň 5 otázok (motivácia, silné/slabé stránky, situácia s konfliktom, plat, nástup) a ukončite pohovor.', tips: 'Pri otázke na slabú stránku vždy dodaj, ako na nej pracuješ. Pri platovej otázke uveď rozpätie.' },
    { title: 'Žiadosť o home office u nadriadeného', a: 'Chcete pracovať 2 dni v týždni z domu (dlhé dochádzanie, malé dieťa). Argumentujte produktivitou.', b: 'Ste nadriadený(á). Máte obavy z komunikácie v tíme a kontroly výsledkov. Dohodnite skúšobné obdobie.' }
  ],
  writing: [
    { task: 'Esej: <i>Je práca pre človeka len prostriedkom obživy, alebo aj zdrojom zmyslu života?</i>', min: 230, max: 260, time: '35 min',
      model: `„Vyber si prácu, ktorú miluješ, a nebudeš musieť pracovať ani jeden deň,“ hovorí známy citát. Znie lákavo, no pre mnohých ľudí je skôr ilúziou. Je teda práca predovšetkým zdrojom peňazí, alebo môže dávať životu zmysel?

Nemožno poprieť, že základnou funkciou práce je zabezpečiť živobytie. Kto má hypotéku, deti a starých rodičov, ktorým pomáha, ťažko si môže dovoliť vyberať si zamestnanie len podľa záľub. Pre mnohých je práca jednoducho povinnosťou a zmysel hľadajú v rodine či koníčkoch.

Na druhej strane práca zaberá tretinu nášho dňa a významne formuje našu identitu. Ľudia, ktorí prídu o zamestnanie, často nestrácajú len príjem, ale aj pocit užitočnosti, kontakty a rytmus dňa. To dokazuje, že práca napĺňa aj potreby, ktoré s peniazmi nesúvisia: potrebu uznania, spolupatričnosti a sebarealizácie.

Niekto by mohol namietnuť, že hľadať v práci zmysel je luxus vzdelaných a dobre platených. Myslím si však, že zmysel nespočíva len v type práce, ale aj v prístupe k nej a v podmienkach, ktoré vytvára zamestnávateľ. Aj predavačka či vodič autobusu môžu cítiť, že ich práca pomáha druhým, ak sa k nim druhí správajú s úctou.

Práca preto podľa mňa nie je iba prostriedkom obživy. Ideálne je, keď nám umožňuje žiť dôstojne a zároveň v nás vyvoláva pocit, že robíme niečo, na čom záleží.` },
    { task: 'Administratívny text: krátky <b>motivačný e-mail</b> s prihláškou na pozíciu koordinátora kultúrnych projektov.', min: 40, max: 70, time: '10 min',
      model: `Vážená pani Kováčová,

reagujem na Váš inzerát na pozíciu koordinátora kultúrnych projektov. Som absolventka stredoeurópskych štúdií, hovorím slovensky, poľsky a anglicky a dva roky som organizovala festival ukrajinského filmu. Rada by som svoje skúsenosti využila vo Vašom tíme. V prílohe posielam životopis.

S pozdravom
Iryna Melnyk` }
  ],
  errors: [
    ['Hľadám si prácu ako tlmočníčka už pol roku.', 'Prácu tlmočníčky si hľadám už pol roka.', '„pol roka“ (genitív) a prirodzenejší slovosled; „pol roku“ je bohemizmus.'],
    ['Firma prepustila sto zamestnanci.', 'Firma prepustila sto zamestnancov.', 'sto + genitív plurálu: sto zamestnancov.'],
    ['Zamestnávateľ musí zaplatiť mzdu včas a v plnej výške.', 'Zamestnávateľ musí vyplatiť mzdu včas a v plnej výške.', 'Mzdu zamestnávateľ „vypláca / vyplatí“.'],
    ['Na pohovore sa ma pýtali, aké sú moje slabé stránky a ako na nich pracujem.', 'Na pohovore sa ma pýtali, aké sú moje slabé stránky a ako na nich pracujem.', 'Veta je správna – nie každá veta v praxi obsahuje chybu.'],
    ['Podal som si žiadosť na úrad práce.', 'Podal som žiadosť na úrad práce.', 'Pri slovese „podať žiadosť“ sa zvratné „si“ nepoužíva.'],
    ['Odbory vyjednávajú so zamestnávateľom ohľadom miezd.', 'Odbory vyjednávajú so zamestnávateľom o mzdách.', '„ohľadom“ je nespisovné → o mzdách / vo veci miezd / pokiaľ ide o mzdy.'],
    ['Mám dvojročnú praxu v marketingu.', 'Mám dvojročnú prax v marketingu.', 'prax (ž. r., vzor kosť): A sg = prax.'],
    ['Musím sa zúčastniť na pohovor.', 'Musím sa zúčastniť na pohovore.', 'zúčastniť sa na + lokál (na čom).']
  ],
  translate: [
    ['I have been working here for three years.', 'Pracujem tu už tri roky.'],
    ['He was laid off because of the crisis.', 'Prepustili ho pre krízu (v dôsledku krízy).'],
    ['What are your salary expectations?', 'Aké sú vaše platové predstavy?'],
    ['The employer must ensure safety at work.', 'Zamestnávateľ musí zabezpečiť bezpečnosť pri práci.'],
    ['Long-term unemployment affects the whole family.', 'Dlhodobá nezamestnanosť postihuje celú rodinu.'],
    ['I am a freelance translator.', 'Som prekladateľ(ka) na voľnej nohe.'],
    ['Could you tell me more about the induction?', 'Mohli by ste mi bližšie opísať zaškolenie?']
  ],
  fill: [
    ['Uchádzam sa ___ miesto asistentky.', 'o', 'uchádzať sa o niečo'],
    ['Pracovný čas je najviac 40 hodín ___ týždeň.', 'za', ''],
    ['Zamestnanec má nárok ___ dovolenku.', 'na', 'nárok na niečo'],
    ['Po troch mesiacoch mu skončila ___ (skúšobný) doba.', 'skúšobná', ''],
    ['Na pohovore sa ma pýtali na ___ (môj) skúsenosti.', 'moje', 'A pl ž. r.'],
    ['Bez práce nie sú ___.', 'koláče', 'príslovie'],
    ['Jej brat je už rok ___ (nezamestnaný).', 'nezamestnaný', ''],
    ['Rekvalifikačné kurzy organizuje úrad ___ (práca).', 'práce', 'G sg'],
    ['Zamestnávateľ ho prepustil ___ porušenie disciplíny.', 'pre|za', 'pre + A (príčina), za porušenie (trest)'],
    ['Mohli by ste mi ___ (priblížiť) náplň práce?', 'priblížiť', 'infinitív']
  ],
  quiz: [
    ['Ktorý zákon upravuje pracovné vzťahy na Slovensku?', ['Občiansky zákonník', 'Zákonník práce', 'Ústava', 'Obchodný zákonník'], 1],
    ['Maximálny týždenný pracovný čas je:', ['35 h', '38 h', '40 h', '48 h'], 2],
    ['Základná výmera dovolenky je:', ['2 týždne', '3 týždne', '4 týždne', '6 týždňov'], 2],
    ['„Odstupné“ je:', ['zrážka zo mzdy', 'peňažná náhrada pri skončení pracovného pomeru', 'príplatok za nadčas', 'dovolenka'], 1],
    ['Štrukturálna nezamestnanosť vzniká:', ['pri zmene zamestnania', 'z nesúladu kvalifikácie a ponuky práce', 'sezónne', 'počas krízy'], 1],
    ['„Byť na voľnej nohe“ znamená:', ['byť nezamestnaný', 'pracovať samostatne, nie v pracovnom pomere', 'mať dovolenku', 'byť zranený'], 1],
    ['Ktorá otázka je na pohovore NEPRÍPUSTNÁ?', ['Prečo chcete pracovať u nás?', 'Plánujete otehotnieť?', 'Aké máte skúsenosti?', 'Kedy môžete nastúpiť?'], 1],
    ['Metóda STAR znamená:', ['situácia – úloha – akcia – výsledok', 'štart – tím – analýza – riešenie', 'silné stránky – talent – ambície – rast', 'nič'], 0],
    ['Správna väzba:', ['zúčastniť sa na pohovor', 'zúčastniť sa pohovoru', 'zúčastniť sa pri pohovore', 'zúčastniť sa o pohovor'], 1, 'Spisovné je „zúčastniť sa na pohovore“ aj „zúčastniť sa pohovoru“ (G).'],
    ['Skúšobná doba trvá (bežne) najviac:', ['1 mesiac', '3 mesiace', '6 mesiacov', '1 rok'], 1]
  ],
  summary: ['Aspekty práce: ekonomický, sociálny, psychologický, identifikačný, spoločenský.', 'Nezamestnanosť: frikčná, štrukturálna, cyklická, sezónna, dlhodobá; dôsledky pre jednotlivca, rodinu, štát a spoločnosť.', 'Zákonník práce: zmluva, skúšobná doba (3 mes.), 40 h týždenne, dovolenka 4 (5) týždne, výpoveď, odstupné, BOZP, odbory.', 'Ideálny zamestnanec: hard + soft skills; ideálny zamestnávateľ: férová mzda, rast, atmosféra, flexibilita.', 'Pohovor: príprava (firma, STAR), správanie, online špecifiká (technika, kamera, svetlo, záloha).', 'Pasce: pol roka (nie roku), o mzdách (nie ohľadom), zúčastniť sa na čom / čoho, prax (nie praxu).']
});
