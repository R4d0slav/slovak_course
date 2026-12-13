COURSE.add({
  id: 't02',
  thesis: 'Cestovanie a jeho prínos pre jednotlivca (spoznávanie iných kultúr, vnímanie sveta, chápanie súvislostí), (ne)výhody cestovania individuálne a v skupine, backpacking vs. flashpacking, cestovanie ako trend. Cestovný ruch a jeho prínos pre krajinu, masový turizmus vs. udržateľný turizmus, zodpovedné správanie turistov, regulácia turistiky, turizmus po pandémii. Digitálni nomádi – výhody a nevýhody, ako sa dá spojiť práca a cestovanie.',
  intro: `<p>Téma má dve roviny: <b>osobnú</b> (čo mi cestovanie dáva, ako cestujem) a <b>spoločenskú</b> (cestovný ruch ako ekonomické odvetvie a jeho vplyv na miesta a ľudí). Na C1 treba vedieť hovoriť o <b>overturizme, udržateľnosti a regulácii</b> a porovnať Slovensko so svojou krajinou.</p>`,
  goals: ['vysvetliť prínos cestovania pre jednotlivca', 'porovnať individuálne a skupinové cestovanie, backpacking a flashpacking', 'analyzovať pozitíva a negatíva cestovného ruchu pre krajinu', 'argumentovať o masovom a udržateľnom turizme a jeho regulácii', 'zhodnotiť životný štýl digitálnych nomádov'],
  lecture: [
    { h: 'Prínos cestovania pre jednotlivca', html: `
      <ul><li><b>Spoznávanie iných kultúr</b> – zvyky, jedlo, jazyk, hodnoty; cestovanie búra stereotypy a predsudky.</li>
      <li><b>Vnímanie sveta a chápanie súvislostí</b> – vidíme na vlastné oči rozdiely v bohatstve, histórii, klíme; lepšie chápeme migráciu, globalizáciu, dejiny.</li>
      <li><b>Osobnostný rast</b> – samostatnosť, flexibilita, riešenie problémov, prekonávanie strachu, jazykové zručnosti.</li>
      <li><b>Oddych a regenerácia</b> – zmena prostredia, vzdialenie od každodenných povinností.</li>
      <li><b>Vzťahy</b> – spoločné zážitky upevňujú vzťahy, nové známosti.</li></ul>
      <p>Svätý Augustín vraj povedal: <i>„Svet je kniha a tí, ktorí necestujú, čítajú len jednu stranu.“</i> Na druhej strane sa dá namietnuť, že cestovanie nie je jediná cesta k otvorenosti – rovnako formujú knihy, filmy či stretnutia s cudzincami doma.</p>` },
    { h: 'Ako cestujeme: individuálne vs. v skupine; backpacking vs. flashpacking', html: `
      <table class="tbl"><tr><th></th><th>Výhody</th><th>Nevýhody</th></tr>
      <tr><td class="k">Individuálne</td><td>sloboda, vlastné tempo, spontánnosť, intenzívnejší kontakt s miestnymi, nižšie náklady</td><td>všetko si organizuješ sám, väčšie riziko, osamelosť, jazyková bariéra</td></tr>
      <tr><td class="k">V skupine / s cestovnou kanceláriou</td><td>bezpečnosť, pohodlie, sprievodca, nič neorganizuješ, spoločnosť</td><td>pevný program, kompromisy, „turistická bublina“, vyššia cena</td></tr></table>
      <p><b>Backpacking</b> – lacné cestovanie s batohom: hostely, autostop, pouličné jedlo, dlhšie cesty, dôraz na zážitok a autentickosť. <b>Flashpacking</b> („flash“ = luxus, efekt) – kombinuje slobodu backpackera s väčším komfortom a technológiou: notebook, dron, butikové hotely, súkromné izby, sociálne siete; typický pre mladých profesionálov s vyšším príjmom.</p>
      <p><b>Cestovanie ako trend:</b> nízkonákladové letecké spoločnosti (Ryanair, Wizz Air), platformy Airbnb a Booking, „bucket list“, cestovanie pre fotky na Instagram, víkendové „city breaky“, „workation“ (práca + dovolenka), „slow travel“ (pomalé cestovanie vlakom, dlhší pobyt na jednom mieste), dobrovoľnícky turizmus.</p>` },
    { h: 'Cestovný ruch a jeho prínos pre krajinu', html: `
      <p><b>Cestovný ruch</b> (turizmus) je ekonomické odvetvie zahŕňajúce dopravu, ubytovanie, stravovanie, sprievodcovské a kultúrne služby. Druhy: <i>domáci a zahraničný (výjazdový, príjazdový)</i>, poznávací, rekreačný, kúpeľný, horský, agroturistika, kongresový, náboženský (púte), gastroturistika, „temný turizmus“ (Černobyľ, Osvienčim).</p>
      <h4>Prínosy</h4><ul><li>pracovné miesta, príjmy, devízy, dane; rozvoj regiónov (aj odľahlých)</li><li>investície do infraštruktúry (cesty, letiská) a obnovy pamiatok</li><li>propagácia krajiny, medzikultúrny kontakt</li></ul>
      <h4>Negatíva</h4><ul><li>sezónnosť, nízke mzdy, závislosť ekonomiky od turizmu (ukázala to pandémia)</li><li>zdražovanie bývania (krátkodobé prenájmy vytláčajú miestnych), gentrifikácia</li><li>preplnenosť, hluk, odpad, ničenie prírody, uhlíková stopa letov</li><li>komercializácia a „disneyfikácia“ kultúry</li></ul>
      <div class="box key"><b>Slovensko:</b> ťažiskom sú Vysoké Tatry, Bratislava, kúpele (Piešťany, Trenčianske Teplice, Bardejovské kúpele), termálne kúpaliská, hrady (Spišský, Bojnice, Oravský), jaskyne, lyžiarske strediská (Jasná), cykloturistika. Problémy: slabá infraštruktúra, kvalita služieb, sezónnosť; Tatry čelia preťaženiu v lete a cez víkendy.</div>` },
    { h: 'Masový vs. udržateľný turizmus; regulácia; turizmus po pandémii', html: `
      <p><b>Masový turizmus</b> = veľké množstvo ľudí v rovnakom čase na rovnakých miestach (all-inclusive, výletné lode). Extrémom je <b>overturizmus</b> – kapacita miesta je prekročená a trpí kvalita života obyvateľov (Benátky, Barcelona, Dubrovník, Hallstatt).</p>
      <p><b>Udržateľný turizmus</b> rešpektuje prírodu, kultúru a miestne komunity: cestovanie mimo sezóny, vlak namiesto lietadla, miestne služby a produkty, menšie ubytovanie, dlhší pobyt.</p>
      <h4>Zodpovedné správanie turistov</h4><ul><li>rešpektovať zvyky, obliekanie, posvätné miesta; naučiť sa pár slov</li><li>neodhadzovať odpad, nevychádzať z chodníkov (TANAP), nekŕmiť zvieratá</li><li>podporovať miestnych, neobchodovať so suvenírmi z chránených druhov</li><li>nerobiť hluk, správať sa slušne (aj po alkohole)</li></ul>
      <h4>Regulácia</h4><p>Vstupné do mesta (Benátky – denný poplatok), limity návštevníkov a rezervácie (Machu Picchu), zákaz veľkých výletných lodí, obmedzenie krátkodobých prenájmov (Barcelona, Amsterdam), turistická daň, kvóty na národné parky. Argument proti: cestovanie sa stáva privilégiom bohatých.</p>
      <h4>Turizmus po pandémii COVID-19</h4><p>Pandémia v rokoch 2020 – 2021 takmer zastavila medzinárodný cestovný ruch. Po nej nastal „revenge travel“ – prudký návrat cestovania, preferencia domácej dovolenky a prírody, flexibilné rezervácie, digitalizácia (bezkontaktné platby, online check-in), rast práce na diaľku a „workations“.</p>` },
    { h: 'Digitálni nomádi', html: `
      <p><b>Digitálny nomád</b> pracuje na diaľku cez internet (programátor, grafik, prekladateľ, marketér, copywriter) a pritom mení miesto pobytu. Populárne destinácie: Lisabon, Madeira, Bali, Chiang Mai, Tbilisi, Mexiko. Viaceré krajiny ponúkajú <b>víza pre digitálnych nomádov</b> (Portugalsko, Chorvátsko, Estónsko).</p>
      <table class="tbl"><tr><th>Výhody</th><th>Nevýhody</th></tr>
      <tr><td>sloboda a flexibilita, poznávanie sveta, nižšie životné náklady v niektorých krajinách, motivácia, inšpirácia</td><td>samota, chýbajúca stabilita a komunita, nejasné dane, zdravotné a sociálne poistenie, víza, nespoľahlivý internet, časové pásma, ťažké oddeliť prácu od voľna</td></tr></table>
      <p>Pre miestnych obyvateľov môžu nomádi znamenať aj <b>zdražovanie nájmov</b>. Ako spojiť prácu a cestovanie: coworkingové priestory, coliving, pevný denný režim, cestovné poistenie, dlhšie pobyty (aspoň mesiac) namiesto neustáleho presúvania.</p>
      <div class="box cmp">Porovnaj: Ako sa cestuje v tvojej krajine dnes? (Napr. na Ukrajine je od roku 2022 letecká doprava zastavená, cestuje sa vlakom a autobusmi cez susedné krajiny – aj cez Slovensko.)</div>` }
  ],
  vocab: [
    ['#Cestovanie'], ['cestovať na vlastnú päsť', 'to travel independently'], ['cestovná kancelária', 'travel agency'], ['zájazd', 'package tour, organised trip'], ['all-inclusive', 'all-inclusive'], ['ubytovanie', 'accommodation'], ['hostel / ubytovňa', 'hostel'], ['batoh', 'backpack'], ['cestovať stopom', 'to hitchhike'], ['nízkonákladová letecká spoločnosť', 'low-cost airline'], ['letenka', 'plane ticket'], ['cestovný pas', 'passport'], ['vízum', 'visa'], ['cestovné poistenie', 'travel insurance'], ['prestup', 'transfer, change (of trains)'], ['meškanie', 'delay'], ['jazyková bariéra', 'language barrier'], ['kultúrny šok', 'culture shock'], ['pamätihodnosť', 'sight, landmark'], ['sprievodca', 'guide'], ['zážitok', 'experience'], ['rozšíriť si obzory', 'to broaden one’s horizons'], ['vystúpiť z komfortnej zóny', 'to step out of one’s comfort zone'],
    ['#Cestovný ruch'], ['cestovný ruch', 'tourism (industry)'], ['domáci cestovný ruch', 'domestic tourism'], ['príjazdový / výjazdový', 'inbound / outbound'], ['kúpeľníctvo', 'spa industry'], ['agroturistika', 'agritourism'], ['sezónnosť', 'seasonality'], ['hlavná / mimo sezóny', 'high season / off-season'], ['návštevnosť', 'number of visitors'], ['prenocovanie', 'overnight stay'], ['tržby', 'revenues'], ['infraštruktúra', 'infrastructure'], ['krátkodobý prenájom', 'short-term rental'], ['gentrifikácia', 'gentrification'], ['turistická daň', 'tourist tax'],
    ['#Masový vs. udržateľný'], ['masový turizmus', 'mass tourism'], ['overturizmus / nadmerný turizmus', 'overtourism'], ['udržateľný', 'sustainable'], ['uhlíková stopa', 'carbon footprint'], ['preplnený', 'overcrowded'], ['výletná loď', 'cruise ship'], ['regulovať', 'to regulate'], ['obmedziť počet návštevníkov', 'to limit the number of visitors'], ['vstupné', 'entrance fee'], ['miestni obyvatelia', 'locals'], ['zodpovedný', 'responsible'], ['chránená krajinná oblasť', 'protected landscape area'], ['národný park', 'national park'], ['značený chodník', 'marked trail'],
    ['#Digitálni nomádi'], ['digitálny nomád', 'digital nomad'], ['práca na diaľku', 'remote work'], ['coworking', 'coworking space'], ['časové pásmo', 'time zone'], ['pripojenie na internet', 'internet connection'], ['nezávislosť', 'independence'], ['samota', 'loneliness'], ['daňová povinnosť', 'tax liability'], ['živnostník', 'self-employed person (sole trader)'], ['dovolenka spojená s prácou', 'workation']
  ],
  phrases: [
    ['Cestovanie ma naučilo…', 'Travelling has taught me…'], ['Najviac ma oslovilo…', 'What appealed to me most was…'], ['Mal(a) som možnosť spoznať…', 'I had the opportunity to get to know…'], ['Z vlastnej skúsenosti viem, že…', 'I know from my own experience that…'], ['Turizmus je dvojsečná zbraň.', 'Tourism is a double-edged sword.'], ['Mesto sa doslova topí v turistoch.', 'The city is literally drowning in tourists.'], ['Kto cestuje, ten sa vzdeláva.', 'Travel broadens the mind.'], ['ísť na výlet / na dovolenku', 'to go on a trip / on holiday'], ['zbaliť si kufre', 'to pack one’s bags'], ['cestovať naľahko', 'to travel light'], ['zablúdiť', 'to get lost'], ['vypadnúť z mesta', 'to get out of town (coll.)'], ['zaplatiť zlatým klincom', 'to pay through the nose'], ['To bola jazda!', 'That was quite a ride!'], ['Všade dobre, doma najlepšie.', 'East or west, home is best.']
  ],
  dialogues: [
    { title: 'Dialóg 1: Kam v lete? Backpacking či pohodlie?', people: { Tomáš: 'm', Simona: 'f' }, lines: [
      ['Tomáš', 'Tak čo, už máš plány na leto? Ja rozmýšľam o Balkáne – s batohom, autobusmi a hostelmi.', 'So, do you have plans for summer yet? I’m thinking of the Balkans – with a backpack, buses and hostels.'],
      ['Simona', 'Znie to dobrodružne, ale ja už potrebujem trochu komfortu. Hostel s desiatimi posteľami v izbe nie je nič pre mňa.', 'Sounds adventurous, but I need a bit of comfort now. A hostel with ten beds in a room isn’t for me.'],
      ['Tomáš', 'Tak to si skôr flashpackerka – batoh áno, ale súkromná izba a dobrá wifi.', 'Then you’re more of a flashpacker – backpack yes, but a private room and good wifi.'],
      ['Simona', 'Presne! A chcem cestovať mimo hlavnej sezóny. V auguste je Dubrovník tak preplnený, že sa nedá ani pohnúť.', 'Exactly! And I want to travel off-season. In August Dubrovnik is so crowded you can’t even move.'],
      ['Tomáš', 'Máš pravdu, čítal som, že tam obmedzili počet výletných lodí.', 'You’re right, I read they limited the number of cruise ships there.'],
      ['Simona', 'A čo keby sme išli vlakom? Je to pomalšie, ale ekologickejšie a vidíš krajinu.', 'And what if we went by train? It’s slower but greener and you see the countryside.'],
      ['Tomáš', 'Dobrý nápad. Cesta je predsa tiež cieľ. Pozriem spoje a dám ti vedieť.', 'Good idea. The journey is the destination too. I’ll check connections and let you know.']
    ] },
    { title: 'Dialóg 2: Rozhovor s digitálnou nomádkou (rozhlas)', people: { Moderátor: 'm', Katarína: 'f' }, lines: [
      ['Moderátor', 'Katarína, už tri roky pracujete z rôznych kútov sveta. Ako to vlastne funguje?', 'Katarína, you’ve been working from different corners of the world for three years. How does it actually work?'],
      ['Katarína', 'Som grafička na voľnej nohe, takže potrebujem len notebook a stabilné pripojenie. Zvyčajne zostanem na jednom mieste aspoň mesiac.', 'I’m a freelance graphic designer, so I only need a laptop and a stable connection. I usually stay in one place at least a month.'],
      ['Moderátor', 'Mnohí si to predstavujú ako večnú dovolenku pri mori.', 'Many imagine it as an eternal holiday by the sea.'],
      ['Katarína', 'To je mýtus. Pracujem rovnako ako v kancelárii, často aj v noci kvôli časovému posunu s klientmi v Európe.', 'That’s a myth. I work just like in an office, often at night due to the time difference with clients in Europe.'],
      ['Moderátor', 'Čo je na tom najťažšie?', 'What’s the hardest part?'],
      ['Katarína', 'Samota a byrokracia. Dane, poistenie, víza – musíte si všetko strážiť sama. A niekedy mi chýba rodina.', 'Loneliness and bureaucracy. Taxes, insurance, visas – you have to keep track of everything yourself. And sometimes I miss my family.'],
      ['Moderátor', 'Odporučili by ste to iným?', 'Would you recommend it to others?'],
      ['Katarína', 'Áno, ale len tým, ktorí sú disciplinovaní a nebojia sa neistoty.', 'Yes, but only to those who are disciplined and not afraid of uncertainty.']
    ] }
  ],
  listening: [
    { title: 'Správa: Tatry pod náporom turistov', voice: 'f', text: 'Vysoké Tatry zaznamenali počas letnej sezóny rekordnú návštevnosť. Na najobľúbenejších trasách, napríklad k Popradskému plesu či na Skalnaté pleso, sa cez víkendy tvorili zápchy. Správa Tatranského národného parku upozorňuje, že turisti často schádzajú zo značených chodníkov, zanechávajú odpadky a plašia zver.\nOdborníci navrhujú zaviesť rezervačný systém na najvyťaženejšie trasy, aký funguje napríklad v niektorých amerických národných parkoch. Hotelieri sa však obávajú, že by to odradilo návštevníkov. Kompromisom by mohlo byť lepšie rozloženie turistov počas roka a podpora menej známych regiónov, ako sú Malá Fatra, Poloniny či Slovenský raj.',
      q: [
        ['Čo sa stalo v Tatrách počas leta?', ['pokles návštevnosti', 'rekordná návštevnosť', 'zatvorenie chodníkov', 'požiar'], 1],
        ['Aké problémy uvádza správa parku?', ['drahé ubytovanie', 'schádzanie z chodníkov, odpadky, plašenie zveri', 'nedostatok parkovania', 'zlé počasie'], 1],
        ['Čo navrhujú odborníci?', ['zákaz vstupu', 'rezervačný systém', 'vyššie ceny', 'novú lanovku'], 1],
        ['Čoho sa obávajú hotelieri?', ['že rezervácie odradia návštevníkov', 'zlého počasia', 'konkurencie', 'štrajku'], 0],
        ['Ktorý región NIE JE spomenutý ako alternatíva?', ['Malá Fatra', 'Poloniny', 'Slovenský raj', 'Nízke Tatry'], 3]
      ] }
  ],
  reading: [
    { title: 'Text: Mesto, ktoré si chce vziať späť svoje ulice', text: `<p>Ešte pred desiatimi rokmi bola starostka chorvátskeho Dubrovníka hrdá na každý nový rekord návštevnosti. Dnes hovorí o „bremene úspechu“. V lete do historického centra, ktoré má len niekoľko tisíc obyvateľov, denne prúdia desaťtisíce ľudí. Miestni sa sťahujú preč, pretože byty sa výhodnejšie prenajímajú turistom a v centre ubúda obchodov s potravinami, zato pribúdajú stánky so suvenírmi.</p>
      <p>Mesto preto zaviedlo obmedzenia: na kotviskách môžu naraz stáť najviac dve výletné lode, zakázalo nové reštaurácie s terasami v centre a sprísnilo pravidlá krátkodobých prenájmov. Kritici namietajú, že reštrikcie poškodzujú živnostníkov, ktorí z turizmu žijú. Zástancovia regulácie oponujú, že ak mesto stratí obyvateľov, stane sa z neho kulisa bez duše – a o takú turisti napokon tiež nebudú stáť.</p>
      <p>Príbeh Dubrovníka ukazuje, že otázka nestojí „turizmus áno, či nie“, ale <b>aký turizmus a koľko</b>. Udržateľný cestovný ruch nemusí znamenať menej príjmov – skôr menej návštevníkov, ktorí však zostanú dlhšie a minú viac v miestnych podnikoch.</p>`,
      q: [
        ['Čo myslí starostka „bremenom úspechu“?', ['finančné problémy mesta', 'negatívne dôsledky príliš veľkého počtu turistov', 'zlú propagáciu', 'nedostatok hotelov'], 1],
        ['Prečo sa miestni sťahujú z centra?', ['je tam hluk z výroby', 'byty sa radšej prenajímajú turistom', 'zdražela doprava', 'chýbajú školy'], 1],
        ['Ktoré opatrenie mesto NEZAVIEDLO?', ['limit výletných lodí', 'zákaz nových terás v centre', 'vstupné do mesta', 'prísnejšie krátkodobé prenájmy'], 2],
        ['Aký argument majú zástancovia regulácie?', ['mesto bez obyvateľov stratí dušu a príťažlivosť', 'turisti sú hluční', 'živnostníci platia málo daní', 'lode znečisťujú vzduch'], 0],
        ['Aký je záver textu?', ['zakázať turizmus', 'rozhoduje druh a rozsah turizmu', 'turizmus je vždy prínosom', 'treba stavať viac hotelov'], 1]
      ] }
  ],
  speaking: [
    ['Čo vám osobne dáva cestovanie?', 'Cestovanie ma predovšetkým <b>učí pokore a otvorenosti</b>. Keď som bola prvýkrát sama v cudzej krajine, musela som riešiť problémy po svojom – zablúdila som, ušiel mi vlak, nerozumela som jazyku. Odvtedy som oveľa samostatnejšia. Cestovanie mi tiež <b>rozšírilo obzory</b>: keď vidím, ako žijú ľudia inde, lepšie chápem súvislosti – prečo ľudia migrujú, aký vplyv má história na súčasnosť. A, samozrejme, je to oddych a zdroj nezabudnuteľných zážitkov.'],
    ['Cestujete radšej sami, alebo so skupinou? Prečo?', 'Radšej cestujem <b>individuálne alebo s jedným-dvoma priateľmi</b>. Mám rada slobodu: môžem zostať dlhšie tam, kde sa mi páči, a ľahšie sa dostanem do kontaktu s miestnymi. Uznávam však, že skupinový zájazd má svoje výhody – bezpečnosť, sprievodcu a pohodlie. Pre starších ľudí alebo do krajín s veľkou jazykovou bariérou je to rozumná voľba.'],
    ['Je cestovný ruch pre krajinu skôr prínosom, alebo hrozbou?', 'Cestovný ruch je <b>dvojsečná zbraň</b>. Prináša pracovné miesta, príjmy a investície, pomáha regiónom a obnove pamiatok. Ak však nie je regulovaný, vedie k <b>overturizmu</b>: preplneným uliciam, zdražovaniu bývania, odpadu a ničeniu prírody, ako to vidíme v Benátkach či Barcelone. Kľúčom je <b>udržateľnosť</b> – rozložiť návštevníkov v čase a priestore a podporovať miestne služby. Na Slovensku vidím skôr opačný problém: mnohé regióny majú obrovský potenciál, ale chýba im infraštruktúra a propagácia.'],
    ['Mali by mestá ako Benátky vyberať vstupné?', 'Som skôr <b>za</b>, pretože mesto nemôže existovať len ako kulisa pre turistov. Poplatok môže odradiť jednodňových návštevníkov, ktorí míňajú málo, a vybrané peniaze sa dajú použiť na údržbu. Pripúšťam však, že takéto opatrenie robí z cestovania <b>privilégium bohatých</b>, preto by som ho kombinovala s rezervačným systémom a zľavami mimo sezóny.'],
    ['Chceli by ste žiť ako digitálny nomád?', 'Na niekoľko mesiacov áno, natrvalo asi nie. Láka ma sloboda a poznávanie sveta, no viem, že by mi chýbala <b>stabilita, rodina a komunita</b>. Navyše treba riešiť dane, poistenie a víza. Myslím si, že kompromisom je „workation“ – na pár týždňov spojiť prácu s pobytom v inej krajine.']
  ],
  roleplay: [
    { title: 'Sťažnosť v cestovnej kancelárii', a: 'Vrátili ste sa zo zájazdu. Hotel nebol pri mori (ako sľubovali), izba bola špinavá a chýbala klimatizácia. Žiadate kompenzáciu.', b: 'Ste pracovník(čka) CK. Zisťujte detaily, ospravedlňte sa, ponúknite riešenie (zľavu, poukaz), vysvetlite postup reklamácie.', tips: 'Chcel(a) by som sa sťažovať na… · Podľa zmluvy malo… · Očakávam primeranú náhradu. · Mrzí nás to. · Môžeme vám ponúknuť…' },
    { title: 'Debata na mestskom zastupiteľstve', a: 'Ste obyvateľ(ka) historického centra. Žiadate obmedziť Airbnb a počet turistických skupín.', b: 'Ste majiteľ(ka) penziónu a reštaurácie. Obávate sa straty príjmov a navrhujete iné riešenia.' }
  ],
  writing: [
    { task: 'Esej: <i>Masový turizmus – motor ekonomiky, alebo hrozba pre miesta, ktoré navštevujeme?</i>', min: 230, max: 260, time: '35 min',
      model: `Lacné letenky a ubytovanie cez aplikácie urobili z cestovania bežnú súčasť života. Kým pre našich starých rodičov bola dovolenka pri mori snom, dnes letíme na predĺžený víkend do Ríma za cenu večere. Masový turizmus však má aj svoju odvrátenú tvár.

Nemožno poprieť, že cestovný ruch je pre mnohé krajiny kľúčovým zdrojom príjmov. Vytvára pracovné miesta v hotelierstve, gastronómii či doprave, prináša investície a pomáha obnovovať pamiatky. Bez turistov by mnohé chorvátske či grécke ostrovy jednoducho vyľudneli.

Na druhej strane, ak počet návštevníkov prekročí kapacitu miesta, začína sa hovoriť o overturizme. V Benátkach či Barcelone sa obyvatelia sťahujú z centra, pretože nájmy vyhnali do výšky krátkodobé prenájmy, a ulice sa menia na zábavný park. Trpí aj príroda – stačí vidieť zápchy na tatranských chodníkoch v auguste.

Zástancovia voľného trhu tvrdia, že akákoľvek regulácia obmedzuje slobodu cestovať. Podľa mňa je však rozumná regulácia v záujme všetkých: vstupné, rezervačné systémy či limity výletných lodí chránia miesta, za ktorými sa vôbec oplatí cestovať.

Masový turizmus teda nie je ani jednoznačne dobrý, ani zlý. Rozhodujúce je, či ho dokážeme riadiť. A každý z nás môže začať od seba: cestovať mimo sezóny, dlhšie a s rešpektom k miestnym.` },
    { task: 'Administratívny text: <b>Reklamácia</b> zájazdu adresovaná cestovnej kancelárii (hotel nezodpovedal katalógu).', min: 40, max: 70, time: '10 min',
      model: `Vážení,

reklamujem zájazd do Chorvátska (zmluva č. 2025/118) v termíne 2. – 9. 8. 2025. Hotel sa nachádzal 3 km od mora, hoci katalóg uvádzal „priamo na pláži“, a v izbe nefungovala klimatizácia. Fotodokumentáciu prikladám. Žiadam primeranú zľavu z ceny zájazdu.

S pozdravom
Marek Hudák` }
  ],
  errors: [
    ['Minulé leto sme boli na dovolenke v Chorvátsku a v Taliansko.', 'Minulé leto sme boli na dovolenke v Chorvátsku a v Taliansku.', 'v + lokál: v Taliansku.'],
    ['Cestovanie mi rozšírilo obzor o svete.', 'Cestovanie mi rozšírilo obzory.', 'Ustálené spojenie: rozšíriť si obzory.'],
    ['Turisti by sa mali chovať zodpovedne.', 'Turisti by sa mali správať zodpovedne.', '„chovať sa“ je bohemizmus → „správať sa“; chovať = chovať zvieratá.'],
    ['Ubytovali sme sa v malom penzióne blízko pri mori.', 'Ubytovali sme sa v malom penzióne blízko mora.', 'blízko + genitív (blízko mora) alebo „pri mori“, nie oboje.'],
    ['Letenky som kúpil cez internet za výhodnú cenu.', 'Letenky som kúpil na internete za výhodnú cenu.', 'Prirodzenejšia väzba: kúpiť na internete (cez internet je hovorové).'],
    ['Tento hrad navštívi ročne cez sto tisíc turistov.', 'Tento hrad navštívi ročne vyše stotisíc turistov.', 'Číslovka „stotisíc“ sa píše spolu; „cez“ v zmysle „viac ako“ je hovorové → vyše, viac ako.']
  ],
  translate: [
    ['I prefer travelling off-season.', 'Radšej cestujem mimo sezóny.'],
    ['The city is overcrowded with tourists in summer.', 'V lete je mesto preplnené turistami.'],
    ['Tourism creates jobs but also raises rents.', 'Cestovný ruch vytvára pracovné miesta, ale aj zvyšuje nájomné.'],
    ['Digital nomads work remotely and travel at the same time.', 'Digitálni nomádi pracujú na diaľku a zároveň cestujú.'],
    ['We should respect local customs.', 'Mali by sme rešpektovať miestne zvyky.'],
    ['Venice has introduced an entrance fee for day visitors.', 'Benátky zaviedli vstupné pre jednodňových návštevníkov.'],
    ['Travelling taught me to be independent.', 'Cestovanie ma naučilo byť samostatný (samostatná).']
  ],
  fill: [
    ['Cez víkend sme boli ___ Vysokých Tatrách.', 'vo', 'vokalizácia: v → vo pred „v/f“'],
    ['Do Benátok prichádza denne niekoľko desiatok tisíc ___ (turista).', 'turistov', 'G pl'],
    ['Keby sme cestovali ___ (vlak), ušetrili by sme emisie.', 'vlakom', 'inštrumentál dopravného prostriedku'],
    ['Najradšej cestujem ___ vlastnú päsť.', 'na', 'frazéma'],
    ['Hotel sa nachádzal ďaleko ___ mora.', 'od', 'ďaleko od + G'],
    ['Mesto obmedzilo počet ___ (výletná loď).', 'výletných lodí', 'G pl adjektíva + podst. mena'],
    ['Turistom odporúčame neschádzať zo ___ (značený chodník).', 'značeného chodníka|značených chodníkov', 'zo + genitív'],
    ['Digitálni nomádi pracujú v rôznych ___ (časové pásmo).', 'časových pásmach', 'L pl'],
    ['Po pandémii ľudia ___ (cestovať) viac než predtým.', 'cestujú|cestovali', 'prítomný alebo minulý čas'],
    ['Všade dobre, ___ najlepšie.', 'doma', 'príslovie']
  ],
  quiz: [
    ['Flashpacking je:', ['cestovanie bez batožiny', 'cestovanie s batohom, ale s komfortom a technológiami', 'luxusná plavba', 'zájazd s CK'], 1],
    ['Overturizmus znamená:', ['málo turistov', 'nadmerný turizmus prekračujúci kapacitu miesta', 'turizmus v zahraničí', 'cestovanie lietadlom'], 1],
    ['„Uhlíková stopa“ súvisí s:', ['odpadom', 'emisiami CO₂', 'cenami', 'stopami v snehu'], 1],
    ['Ktoré slovo je bohemizmus?', ['správať sa', 'chovať sa (o ľuďoch)', 'cestovať', 'ubytovať'], 1],
    ['„Revenge travel“ označuje:', ['pomstu cestovnej kancelárii', 'prudký návrat cestovania po pandémii', 'cestovanie za prácou', 'dobrovoľníctvo'], 1],
    ['Slovenské kúpeľné mesto je:', ['Piešťany', 'Zakopane', 'Bled', 'Eger'], 0],
    ['Správne: „Boli sme ___ Vysokých Tatrách“', ['v', 'vo', 'na', 'do'], 1],
    ['Výhodou skupinového zájazdu je:', ['spontánnosť', 'bezpečnosť a pohodlie', 'nízka cena vždy', 'kontakt s miestnymi'], 1],
    ['„Všade dobre, doma najlepšie“ je:', ['pranostika', 'príslovie', 'prirovnanie', 'citoslovce'], 1],
    ['Čo NIE JE nevýhodou života digitálneho nomáda?', ['samota', 'byrokracia s daňami', 'flexibilita', 'nestabilné pripojenie'], 2]
  ],
  summary: ['Prínos cestovania: kultúry, obzory, súvislosti, samostatnosť, jazyk.', 'Individuálne (sloboda) vs. skupinové (bezpečnosť); backpacking (lacno, autenticky) vs. flashpacking (komfort + technológie).', 'Cestovný ruch: pracovné miesta a príjmy vs. sezónnosť, overturizmus, gentrifikácia, uhlíková stopa.', 'Regulácia: vstupné, limity, rezervácie, obmedzenie krátkodobých prenájmov; po pandémii revenge travel a workations.', 'Digitálni nomádi: sloboda vs. samota, dane, víza; coworking, dlhšie pobyty.', 'Pasce: správať sa (nie chovať sa), vo Vysokých Tatrách, blízko mora / pri mori.']
});
