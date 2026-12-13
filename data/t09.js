COURSE.add({
  id: 't09',
  thesis: 'Slovensko a jeho regióny – význam jednotlivých regiónov a prírodné a kultúrne zaujímavosti v jednotlivých regiónoch. Pamiatky UNESCO na Slovensku.',
  intro: `<p>Na ústnej skúške ťa môžu požiadať, aby si „previedol/previedla“ skúšajúceho Slovenskom alebo vybraným regiónom. Potrebuješ <b>mentálnu mapu</b>: 8 krajov, historické regióny (Orava, Liptov, Spiš…), národné parky a <b>8 lokalít UNESCO</b>. Pri každom regióne si zapamätaj 2 – 3 kľúčové fakty: hospodárstvo, prírodu, pamiatky, osobnosť alebo tradíciu.</p>`,
  goals: ['opísať geografiu Slovenska a jeho administratívne členenie', 'charakterizovať historické regióny a ich význam', 'vymenovať a opísať všetky lokality svetového dedičstva UNESCO', 'pripraviť „sprievodcovský“ výklad o regióne', 'porovnať slovenské regióny s regiónmi svojej krajiny'],
  timeline: [
    ['1993', 'UNESCO: Banská Štiavnica a technické pamiatky okolia'],
    ['1993', 'UNESCO: Spišský hrad a pamiatky okolia (2009 rozšírené o Levoču a dielo Majstra Pavla)'],
    ['1993', 'UNESCO: Vlkolínec'],
    ['1995', 'UNESCO: Jaskyne Slovenského a Aggtelekského krasu (2000 rozšírené o Dobšinskú ľadovú jaskyňu)'],
    ['2000', 'UNESCO: Bardejov – historické jadro a židovské suburbium'],
    ['2007', 'UNESCO: Bukové pralesy Karpát (Poloniny, Vihorlat) – spoločne s ďalšími krajinami'],
    ['2008', 'UNESCO: Drevené kostoly slovenskej časti Karpatského oblúka'],
    ['2021', 'UNESCO: Hranice Rímskej ríše – Dunajský limes (Gerulata, Kelemantia)']
  ],
  lecture: [
    { h: 'Geografia a členenie Slovenska', html: `
      <p>Slovensko (49 035 km², ≈ 5,4 mil. obyvateľov) je vnútrozemský štát v strednej Európe. Hraničí s <b>Českom, Poľskom, Ukrajinou, Maďarskom a Rakúskom</b> (najdlhšia hranica je s Maďarskom, najkratšia s Ukrajinou). Sever a stred tvoria <b>Karpaty</b>, juh <b>nížiny</b> (Podunajská, Východoslovenská, Záhorská). Najvyšší vrch: <b>Gerlachovský štít (2 655 m)</b> vo Vysokých Tatrách; najnižší bod: rieka Bodrog pri Klinoch nad Bodrogom (94 m). Najdlhšia rieka na území SR je <b>Váh</b>, najvýznamnejšia <b>Dunaj</b> (hraničná rieka s Rakúskom a Maďarskom). Hlavné mesto: <b>Bratislava</b> – jediné hlavné mesto susediace s dvoma štátmi (Rakúsko, Maďarsko).</p>
      <p><b>Administratívne členenie:</b> 8 krajov (samosprávne kraje = VÚC) a 79 okresov: Bratislavský, Trnavský, Trenčiansky, Nitriansky, Žilinský, Banskobystrický, Prešovský, Košický.</p>
      <p><b>Historické a kultúrne regióny</b> (vychádzajú z uhorských stolíc/žúp): Záhorie, Podunajsko (Žitný ostrov), Považie, Ponitrie, Kysuce, Orava, Liptov, Turiec, Horehronie, Tekov, Hont, Novohrad, Gemer, Spiš, Šariš, Zemplín, Abov. Ľudia sa s nimi silno identifikujú – líšia sa nárečím, krojmi, jedlom aj povahou („Liptáci“, „Šarišania“…).</p>
      <p><b>9 národných parkov:</b> TANAP (najstarší, 1949), Pieninský, Malá Fatra, Nízke Tatry, Slovenský raj, Muránska planina, Poloniny, Veľká Fatra, Slovenský kras.</p>` },
    { h: 'Západné Slovensko', html: `
      <table class="tbl"><tr><th>Región / mesto</th><th>Význam a zaujímavosti</th></tr>
      <tr><td class="k">Bratislava</td><td>politické, hospodárske a kultúrne centrum; Bratislavský hrad, <b>Dóm sv. Martina</b> (1563 – 1830 korunovačný chrám uhorských kráľov – 11 kráľov a 8 kráľovských manželiek), Michalská brána, Primaciálny palác (Bratislavský mier 1805), Devín (Veľká Morava, štúrovci – výlet 1836), Most SNP s „UFO“; Rusovce – rímsky tábor Gerulata (UNESCO)</td></tr>
      <tr><td class="k">Záhorie</td><td>borovicové lesy, piesky; Skalica (rotunda, trdelník), Holíč (kaštieľ), Šaštín (bazilika Sedembolestnej Panny Márie – národná svätyňa)</td></tr>
      <tr><td class="k">Trnava</td><td>„slovenský Rím“ (veľa kostolov); sídlo univerzity od 1635 (Trnavská univerzita P. Pázmaňa); centrum <b>bernolákovcov</b> (Slovenské učené tovarišstvo 1792); automobilka Stellantis (PSA); Piešťany – kúpele (Kolonádový most, „barlolamač“)</td></tr>
      <tr><td class="k">Podunajsko / Žitný ostrov</td><td>najväčší riečny ostrov Európy, najúrodnejšia pôda, zásobáreň pitnej vody; maďarská menšina (Komárno – pevnosť, Dunajská Streda); vodné dielo Gabčíkovo; Iža – rímsky tábor Kelemantia (UNESCO)</td></tr>
      <tr><td class="k">Nitra / Ponitrie</td><td>„matka slovenských miest“: kniežatá <b>Pribina</b> (prvý kostol na našom území vysvätený okolo 828) a <b>Svätopluk</b>, Nitriansky hrad, Zobor; agrokomplex, poľnohospodárska univerzita; Jaguar Land Rover</td></tr>
      <tr><td class="k">Trenčín / Považie</td><td>Trenčiansky hrad, <b>rímsky nápis z roku 179</b> (Laugaricio – najsevernejšie doložená prítomnosť rímskych légií v strednej Európe), Matúš Čák Trenčiansky; Trenčianske Teplice, Bojnice (romantický zámok, zoo, festival duchov), Čachtický hrad (Alžbeta Báthoryová); Trenčín – Európske hlavné mesto kultúry 2026</td></tr></table>` },
    { h: 'Stredné Slovensko', html: `
      <table class="tbl"><tr><th>Región / mesto</th><th>Význam a zaujímavosti</th></tr>
      <tr><td class="k">Žilina, Kysuce</td><td>dopravný uzol, automobilka Kia, Žilinská univerzita; Budatínsky hrad (drotárske múzeum); Kysuce – Kysucká lesná úvraťová železnica, skanzen Vychylovka</td></tr>
      <tr><td class="k">Terchová, Malá Fatra</td><td>rodisko <b>Juraja Jánošíka</b> (legendárny zbojník, 1688 – 1713), Jánošíkove diery, Terchovská muzika (UNESCO – nehmotné dedičstvo), hrad Strečno</td></tr>
      <tr><td class="k">Orava</td><td><b>Oravský hrad</b> (natáčal sa tu film <i>Nosferatu</i>, 1922), Oravská priehrada, skanzen Zuberec, Hviezdoslav (Dolný Kubín – Hviezdoslavov Kubín)</td></tr>
      <tr><td class="k">Liptov</td><td>Liptovský Mikuláš (Jánošíka tu popravili), Demänovské jaskyne, Jasná (najväčšie lyžiarske stredisko), Liptovská Mara, Tatralandia, <b>Vlkolínec</b> (UNESCO); Ružomberok</td></tr>
      <tr><td class="k">Turiec – Martin</td><td>„centrum slovenskej kultúry“: <b>Memorandové zhromaždenie 1861</b>, <b>Matica slovenská</b> (1863), Martinská deklarácia (30. 10. 1918), Slovenská národná knižnica, Národný cintorín (hroby Hviezdoslava, Kukučína, Vajanského, Škultétyho…), Slovenské národné múzeum – etnografia; skanzen</td></tr>
      <tr><td class="k">Banská Bystrica / Horehronie</td><td>stredoveké banské mesto (meď), centrum <b>Slovenského národného povstania</b> (29. 8. 1944 – Múzeum SNP); Horehronie – horehronský viacspev (UNESCO), Čierny Balog (lesná železnica)</td></tr>
      <tr><td class="k">Banská Štiavnica, Kremnica</td><td>banské mestá: Štiavnica – striebro, prvá banícka akadémia na svete (1762), <b>UNESCO</b>, tajchy; Kremnica – <b>mincovňa od 1328</b> (kremnické dukáty), geografický stred Európy (podľa jedného z výpočtov)</td></tr>
      <tr><td class="k">Detva, Podpoľanie</td><td>folklórny festival, fujara (UNESCO nehmotné dedičstvo); Zvolen (hrad), Sliač</td></tr>
      <tr><td class="k">Gemer, Novohrad</td><td>Muránska planina, Slovenský kras, Dobšinská ľadová jaskyňa, kaštieľ Betliar, hrad Krásna Hôrka; Lučenec, Fiľakovo; maďarská menšina; chudobnejší región s vysokou nezamestnanosťou</td></tr></table>` },
    { h: 'Východné Slovensko', html: `
      <table class="tbl"><tr><th>Región / mesto</th><th>Význam a zaujímavosti</th></tr>
      <tr><td class="k">Tatry a Podtatrie</td><td>Vysoké Tatry – <b>Gerlachovský štít, Lomnický štít</b> (observatórium, lanovka), Štrbské pleso, Popradské pleso (Symbolický cintorín), Kriváň (národný symbol – „Kriváň patriarcha“, na slovenských eurominciach); Poprad, Kežmarok (drevený artikulárny kostol – UNESCO, hrad, lýceum)</td></tr>
      <tr><td class="k">Spiš</td><td><b>Spišský hrad</b> (jeden z najväčších hradných komplexov v strednej Európe – UNESCO), Spišská Kapitula, Žehra; <b>Levoča</b> – oltár Majstra Pavla v Bazilike sv. Jakuba (najvyšší gotický drevený oltár na svete, 18,6 m); Slovenský raj; Pieniny – <b>splav Dunajca</b> na pltiach, Červený Kláštor; Spišská Nová Ves</td></tr>
      <tr><td class="k">Šariš</td><td>Prešov (Rusínske a ukrajinské centrum – divadlo Alexandra Duchnoviča, gréckokatolícka katedrála, solivar), <b>Bardejov</b> (UNESCO – gotické námestie), Bardejovské kúpele, Svidník (Dukla – Karpatsko-duklianska operácia 1944)</td></tr>
      <tr><td class="k">Košice, Abov</td><td>druhé najväčšie mesto; <b>Dóm sv. Alžbety</b> (najvýchodnejšia gotická katedrála v Európe), Európske hlavné mesto kultúry 2013, U. S. Steel, Technická univerzita, UPJŠ; Košice – prvý mestský erb v Európe udelený listinou (1369)</td></tr>
      <tr><td class="k">Zemplín</td><td>Michalovce, Zemplínska šírava, Vinné, slovenský <b>Tokaj</b> (vinohradnícka oblasť – tokajské víno), Východoslovenská nížina</td></tr>
      <tr><td class="k">Poloniny, Horný Zemplín</td><td>najmenej osídlený kút, bukové pralesy (<b>UNESCO</b>), tmavá obloha (Park tmavej oblohy), <b>drevené cerkvi</b> (Ruská Bystrá, Bodružal, Ladomirová – UNESCO); Medzilaborce – Múzeum moderného umenia Andyho Warhola (rodičia z Mikovej); Rusíni</td></tr></table>
      <div class="box key"><b>Regionálne rozdiely:</b> západ (Bratislava, Trnava, Žilina) – priemysel, automobilky, nízka nezamestnanosť; juh stredného a východ – vyššia nezamestnanosť, odliv mladých, ale bohaté prírodné a kultúrne bohatstvo, potenciál pre turizmus.</div>` },
    { h: 'Pamiatky UNESCO na Slovensku (8 lokalít)', html: `
      <table class="tbl"><tr><th>#</th><th>Lokalita</th><th>Rok</th><th>Prečo je výnimočná</th></tr>
      <tr><td>1</td><td class="k">Banská Štiavnica a technické pamiatky okolia</td><td>1993</td><td>stredoveké banské mesto (striebro, zlato), Starý a Nový zámok, Kalvária, sústava <b>tajchov</b> (umelé vodné nádrže na pohon banských strojov), Banská akadémia (1762), prvé použitie strelného prachu v baníctve (1627)</td></tr>
      <tr><td>2</td><td class="k">Levoča, Spišský hrad a pamiatky okolia</td><td>1993 / 2009</td><td>Spišský hrad, Spišská Kapitula, Spišské Podhradie, Žehra (kostol Sv. Ducha s freskami); Levoča s gotickým oltárom Majstra Pavla</td></tr>
      <tr><td>3</td><td class="k">Vlkolínec</td><td>1993</td><td>pamiatková rezervácia ľudovej architektúry – zrubové domy, drevená zvonica (1770); živá obec pri Ružomberku</td></tr>
      <tr><td>4</td><td class="k">Jaskyne Slovenského a Aggtelekského krasu</td><td>1995 / 2000</td><td>spoločne s Maďarskom; Domica, Gombasecká, Ochtinská aragonitová jaskyňa (jedna z mála na svete), Jasovská, <b>Dobšinská ľadová jaskyňa</b> (prvá elektricky osvetlená jaskyňa v Európe, 1887)</td></tr>
      <tr><td>5</td><td class="k">Bardejov – historické jadro a židovské suburbium</td><td>2000</td><td>neporušené gotické a renesančné námestie, Bazilika sv. Egídia, Radnica (jedna z prvých renesančných stavieb na Slovensku), synagóga</td></tr>
      <tr><td>6</td><td class="k">Staré bukové lesy a bukové pralesy Karpát a iných regiónov Európy</td><td>2007</td><td>nadnárodná lokalita (s Ukrajinou a ďalšími krajinami); na Slovensku Poloniny (Stužica, Rožok, Havešová) a Vihorlat (Kyjovský prales) – nedotknuté pralesy</td></tr>
      <tr><td>7</td><td class="k">Drevené kostoly slovenskej časti Karpatského oblúka</td><td>2008</td><td><b>8 kostolov</b>: rímskokatolícke (Hervartov, Tvrdošín), evanjelické artikulárne (Kežmarok, Leštiny, Hronsek), gréckokatolícke (Bodružal, Ladomirová, Ruská Bystrá); postavené bez klincov; <b>artikulárne</b> kostoly vznikli po Šopronskom sneme 1681, ktorý evanjelikom povolil stavať kostoly len z dreva, bez veží, mimo centra a bez kamenných základov</td></tr>
      <tr><td>8</td><td class="k">Hranice Rímskej ríše – Dunajský limes (západný úsek)</td><td>2021</td><td>spolu s Rakúskom a Nemeckom; <b>Gerulata</b> v Bratislave-Rusovciach a <b>Kelemantia</b> v Iži pri Komárne – rímske vojenské tábory na hranici ríše (limes Romanus)</td></tr></table>
      <p>Okrem toho zapísané <b>nehmotné kultúrne dedičstvo</b> UNESCO, napr.: fujara a jej hudba, Terchovská muzika, gajdošská kultúra, bábkarstvo (so Českom), horehronský viacspev, modrotlač, drotárstvo, sokoliarstvo, chov lipicanov (spoločne s ďalšími krajinami).</p>
      <div class="box cmp">Porovnaj: UNESCO pamiatky na Ukrajine (Kyjev – Sofijský chrám a Pečerská lavra, Ľvov – historické centrum, Odesa 2023, bukové pralesy Karpát – spoločná lokalita so Slovenskom, drevené cerkvi Karpatskej oblasti Poľska a Ukrajiny).</div>` }
  ],
  vocab: [
    ['#Geografia'], ['vnútrozemský štát', 'landlocked country'], ['pohorie', 'mountain range'], ['štít / vrchol', 'peak / summit'], ['nížina', 'lowland'], ['kotlina', 'basin, valley'], ['dolina', 'valley'], ['pleso', 'mountain lake, tarn'], ['vodopád', 'waterfall'], ['jaskyňa', 'cave'], ['krasový', 'karst'], ['prameň', 'spring, source'], ['minerálny / termálny prameň', 'mineral / thermal spring'], ['priehrada / vodná nádrž', 'dam / reservoir'], ['povodie', 'river basin'], ['prales', 'primeval forest'], ['národný park', 'national park'], ['chránená krajinná oblasť', 'protected landscape area'], ['kraj / okres', 'region / district'], ['obec / mestečko', 'village, municipality / small town'],
    ['#Pamiatky'], ['kultúrna pamiatka', 'cultural monument'], ['svetové dedičstvo', 'world heritage'], ['pamiatková rezervácia', 'heritage reserve'], ['zrúcanina hradu', 'castle ruin'], ['kaštieľ', 'manor house'], ['zámok', 'chateau'], ['opevnenie / hradby', 'fortifications / town walls'], ['katedrála / dóm', 'cathedral'], ['bazilika', 'basilica'], ['drevený kostol / cerkev', 'wooden church / Eastern-rite church'], ['artikulárny kostol', 'articular church'], ['oltár', 'altar'], ['freska', 'fresco'], ['skanzen / múzeum v prírode', 'open-air museum'], ['zrub', 'log house'], ['zvonica', 'bell tower'], ['banské mesto', 'mining town'], ['mincovňa', 'mint'], ['tajch', 'artificial mining reservoir'], ['rímsky tábor', 'Roman fort'], ['limes', 'Roman frontier'], ['nehmotné kultúrne dedičstvo', 'intangible cultural heritage'],
    ['#Tradície a ľudia'], ['ľudová architektúra', 'vernacular architecture'], ['kroj', 'folk costume'], ['nárečie', 'dialect'], ['folklórny festival', 'folk festival'], ['fujara', 'fujara (shepherd’s overtone flute)'], ['valaška', 'shepherd’s axe'], ['zbojník', 'highwayman, outlaw'], ['drotár', 'tinker (wire craftsman)'], ['pltník / splav', 'raftsman / rafting'], ['národnostná menšina', 'national minority'], ['Rusíni', 'Rusyns']
  ],
  phrases: [
    ['Ak sa ocitnete v…, určite nevynechajte…', 'If you find yourself in…, don’t miss…'], ['Región je známy predovšetkým…', 'The region is known above all for…'], ['Za návštevu stojí aj…', '… is also worth a visit.'], ['Mesto sa pýši…', 'The town boasts…'], ['Dominantou mesta je…', 'The dominant feature of the town is…'], ['Nachádza sa na zozname svetového dedičstva UNESCO.', 'It is on the UNESCO World Heritage list.'], ['Podľa legendy…', 'According to legend…'], ['Kto nebol v Tatrách, nebol na Slovensku.', 'If you haven’t been to the Tatras, you haven’t been to Slovakia.'], ['Kraj pod Tatrami', 'the land beneath the Tatras'], ['Nad Tatrou sa blýska…', 'Lightning over the Tatras… (first line of the national anthem)']
  ],
  dialogues: [
    { title: 'Dialóg 1: Plánujeme výlet po Slovensku', people: { Anna: 'f', Mykola: 'm' }, lines: [
      ['Mykola', 'Anna, na budúci týždeň za mnou prídu rodičia z Ľvova. Máme štyri dni. Kam ich mám zobrať?', 'Anna, my parents are coming from Lviv next week. We have four days. Where should I take them?'],
      ['Anna', 'Keďže idú z východu, začnite na Spiši. Spišský hrad a Levoča sú na zozname UNESCO – oltár Majstra Pavla je úchvatný.', 'Since they’re coming from the east, start in Spiš. Spiš Castle and Levoča are on the UNESCO list – Master Paul’s altar is breathtaking.'],
      ['Mykola', 'A potom Tatry?', 'And then the Tatras?'],
      ['Anna', 'Jasné. Zo Štrbského plesa sa dá ísť peši k Popradskému plesu, to zvládnu aj rodičia. Ak je dobré počasie, vyvezte sa na Lomnický štít.', 'Sure. From Štrbské pleso you can walk to Popradské pleso, even your parents can manage that. If the weather is good, take the cable car up to Lomnický štít.'],
      ['Mykola', 'Otec má rád históriu a mama ľudovú architektúru.', 'Dad likes history and Mum folk architecture.'],
      ['Anna', 'Tak cestou do Bratislavy sa zastavte vo Vlkolínci a v Banskej Štiavnici. A ak budete mať čas, Bojnický zámok je ako z rozprávky.', 'Then on the way to Bratislava stop in Vlkolínec and Banská Štiavnica. And if you have time, Bojnice Castle is like something out of a fairy tale.'],
      ['Mykola', 'To je veľa na štyri dni!', 'That’s a lot for four days!'],
      ['Anna', 'Ver mi, Slovensko je malé, ale každý región je iný svet.', 'Trust me, Slovakia is small, but every region is a different world.']
    ] },
    { title: 'Dialóg 2: Sprievodkyňa v Banskej Štiavnici', people: { Sprievodkyňa: 'f', Turista: 'm' }, lines: [
      ['Sprievodkyňa', 'Vitajte v Banskej Štiavnici, ktorá bola v 18. storočí tretím najväčším mestom Uhorska. Bohatstvo jej priniesla ťažba striebra a zlata.', 'Welcome to Banská Štiavnica, which in the 18th century was the third largest town in the Kingdom of Hungary. Its wealth came from silver and gold mining.'],
      ['Turista', 'A čo sú tie jazierka okolo mesta?', 'And what are those little lakes around the town?'],
      ['Sprievodkyňa', 'To sú tajchy – umelé nádrže, ktoré banícki inžinieri vybudovali, aby voda poháňala stroje na odčerpávanie vody z baní. Dnes sa v nich ľudia kúpu.', 'Those are tajchy – artificial reservoirs built by mining engineers so that water would drive the machines pumping water out of the mines. Today people swim in them.'],
      ['Turista', 'Počul som, že tu bola aj prvá vysoká škola.', 'I heard there was also the first university here.'],
      ['Sprievodkyňa', 'Áno, v roku 1762 tu vznikla Banská akadémia, prvá vysoká škola technického zamerania na svete. Preto je mesto od roku 1993 na zozname UNESCO.', 'Yes, in 1762 the Mining Academy was founded here, the world’s first technical college. That’s why the town has been on the UNESCO list since 1993.']
    ] }
  ],
  listening: [
    { title: 'Rozhlasová pozvánka: Drevené kostoly', voice: 'f', text: 'Drevené kostoly slovenskej časti Karpatského oblúka sú od roku 2008 zapísané na zozname svetového dedičstva UNESCO. Lokalita zahŕňa osem chrámov troch kresťanských vierovyznaní. Rímskokatolícke kostoly v Hervartove a Tvrdošíne patria k najstarším – hervartovský vznikol okolo roku 1500.\nEvanjelické artikulárne kostoly v Kežmarku, Leštinách a Hronseku pripomínajú obdobie, keď mohli evanjelici stavať chrámy len z dreva, bez veže a mimo centra obce. Napokon gréckokatolícke cerkvi v Bodružali, Ladomirovej a Ruskej Bystrej na severovýchode Slovenska ukazujú východnú, byzantskú tradíciu. Ich interiéry zdobia ikonostasy – steny s ikonami, ktoré oddeľujú oltár od lode.',
      q: [
        ['Od kedy sú drevené kostoly na zozname UNESCO?', ['1993', '2000', '2008', '2021'], 2],
        ['Koľko chrámov lokalita zahŕňa?', ['5', '8', '10', '12'], 1],
        ['Ktorý kostol patrí medzi najstaršie?', ['Hronsek', 'Hervartov', 'Ladomirová', 'Kežmarok'], 1],
        ['Aké obmedzenia platili pre artikulárne kostoly?', ['iba z kameňa', 'len z dreva, bez veže, mimo centra', 'len v mestách', 'iba s povolením pápeža'], 1],
        ['Čo je ikonostas?', ['zvonica', 'stena s ikonami oddeľujúca oltár od lode', 'druh strechy', 'kniha modlitieb'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Martin – mesto, ktoré sa stalo symbolom', text: `<p>Turčiansky Svätý Martin, dnes jednoducho Martin, nie je najväčším ani najbohatším mestom Slovenska. Napriek tomu sa v 19. storočí stal neoficiálnym hlavným mestom Slovákov. Prečo práve on?</p>
      <p>V roku <b>1861</b> sa tu zišlo vyše päťtisíc ľudí na zhromaždení, ktoré prijalo <b>Memorandum národa slovenského</b> – žiadosť o uznanie Slovákov ako národa a o vytvorenie autonómneho územia, tzv. Hornouhorského slovenského okolia. O dva roky neskôr tu vznikla <b>Matica slovenská</b>, prvá celonárodná kultúrna ustanovizeň, ktorú však uhorská vláda v roku 1875 zatvorila. Martin sa napriek tomu stal sídlom Slovenskej národnej strany, slovenských novín, spolkov aj tlačiarne.</p>
      <p>Symbolický význam mesta vyvrcholil <b>30. októbra 1918</b>, keď tu Slovenská národná rada prijala <b>Martinskú deklaráciu</b>, ktorou sa Slováci prihlásili k spoločnému štátu s Čechmi. Dnes v Martine sídli Slovenská národná knižnica a Matica slovenská a na <b>Národnom cintoríne</b> odpočívajú mnohé osobnosti slovenskej kultúry – od Hviezdoslava cez Kukučína až po Štefana Moysesa.</p>`,
      q: [
        ['Čo sa stalo v Martine v roku 1861?', ['vznikla Matica slovenská', 'prijalo sa Memorandum národa slovenského', 'Martinská deklarácia', 'založenie univerzity'], 1],
        ['Čo požadovalo Memorandum?', ['nezávislý štát', 'uznanie národa a autonómne územie', 'zrušenie poddanstva', 'spojenie s Poľskom'], 1],
        ['Kedy vznikla Matica slovenská?', ['1861', '1863', '1875', '1918'], 1],
        ['Čo urobila uhorská vláda v roku 1875?', ['podporila Maticu', 'zatvorila Maticu', 'presunula ju do Pešti', 'premenovala ju'], 1],
        ['Čo vyjadrila Martinská deklarácia?', ['vznik SR', 'prihlásenie sa k spoločnému štátu s Čechmi', 'autonómiu v Uhorsku', 'pripojenie k Rakúsku'], 1]
      ] }
  ],
  speaking: [
    ['Predstavte región, ktorý na Slovensku poznáte najlepšie (ako sprievodca).', 'Rád(a) by som vás previedol/previedla <b>Spišom</b>. Je to historický región na východe Slovenska pod Vysokými Tatrami, ktorý v stredoveku zažil rozkvet vďaka nemeckým kolonistom a obchodu. Jeho <b>dominantou je Spišský hrad</b>, jedna z najväčších hradných zrúcanín v strednej Európe, zapísaná spolu s Levočou, Spišskou Kapitulou a Žehrou na zozname UNESCO. V <b>Levoči</b> nesmiete vynechať Baziliku sv. Jakuba s gotickým oltárom Majstra Pavla – je to najvyšší drevený gotický oltár na svete. Milovníci prírody sa môžu vybrať do Slovenského raja s roklinami a rebríkmi alebo na splav Dunajca v Pieninách. A na záver odporúčam ochutnať bryndzové halušky či spišské pirohy.'],
    ['Vymenujte a stručne charakterizujte pamiatky UNESCO na Slovensku.', 'Na Slovensku je <b>8 lokalít</b> svetového dedičstva. <b>Kultúrne</b>: Banská Štiavnica s technickými pamiatkami (striebro, tajchy, Banská akadémia 1762), Levoča, Spišský hrad a okolie, Vlkolínec (ľudová architektúra), Bardejov (gotické námestie a židovské suburbium), drevené kostoly Karpatského oblúka (8 kostolov troch vierovyznaní) a Dunajský limes (Gerulata a Kelemantia). <b>Prírodné</b>: jaskyne Slovenského a Aggtelekského krasu vrátane Dobšinskej ľadovej jaskyne a bukové pralesy Karpát v Poloninách a na Vihorlate. Okrem toho UNESCO zapísalo aj nehmotné dedičstvo, napríklad fujaru alebo Terchovskú muziku.'],
    ['Prečo sa hovorí, že Slovensko je krajina regionálnych rozdielov?', 'Rozdiely sú <b>hospodárske, kultúrne aj jazykové</b>. Západ s Bratislavou a Trnavou je priemyselný, bohatý a dobre dopravne napojený, kým juh stredného Slovenska a východ zápasia s vyššou nezamestnanosťou a odlivom mladých. Kultúrne má každý región svoje nárečie, kroje, kuchyňu a tradície – Šarišan hovorí inak ako Záhorák. Na juhu žije maďarská menšina, na severovýchode Rusíni a Ukrajinci. Táto rôznorodosť je podľa mňa bohatstvom, ale ekonomické rozdiely by štát mal zmenšovať.'],
    ['Ktoré miesto je pre slovenskú národnú identitu symbolické a prečo?', 'Takýchto miest je viac: <b>Devín</b> pripomína Veľkú Moravu aj výlet štúrovcov v roku 1836, <b>Kriváň</b> je symbolom národa (je aj na eurominci), <b>Martin</b> je spojený s Memorandom, Maticou slovenskou a Martinskou deklaráciou a <b>Banská Bystrica</b> so Slovenským národným povstaním. Za najdôležitejšie by som označil(a) Martin, pretože práve tam sa v 19. storočí formoval moderný slovenský národ.']
  ],
  roleplay: [
    { title: 'Turistické informačné centrum', a: 'Ste turista(ka), máte 2 dni a zaujíma vás príroda aj história. Pýtajte sa na trasy, dopravu, ubytovanie, ceny.', b: 'Ste pracovník(čka) infocentra v Poprade. Odporučte program a dopravu (vláčik TEŽ, lanovky).' },
    { title: 'Prezentácia regiónu pre zahraničných študentov', a: 'Predstavte región, z ktorého pochádzate (vo vašej krajine), a porovnajte ho so slovenským regiónom.', b: 'Ste zahraničný študent – pýtajte sa na detaily, jedlo, tradície.' }
  ],
  writing: [
    { task: 'Publicistický text: <i>Článok do študentského časopisu – „Slovensko mimo turistických chodníkov“ (odporučte 3 menej známe miesta)</i>', min: 230, max: 260, time: '35 min',
      model: `Keď sa povie Slovensko, väčšina zahraničných návštevníkov si predstaví Bratislavu a Vysoké Tatry. Kto však chce spoznať skutočnú dušu krajiny, mal by sa vydať aj tam, kam autobusy s turistami nechodia. Tu sú tri tipy.

Prvým sú Poloniny na severovýchode Slovenska. V tomto najmenej osídlenom kúte krajiny sa rozprestierajú bukové pralesy zapísané na zozname UNESCO. Nájdete tu ticho, medvede, vlky a v noci oblohu plnú hviezd – Poloniny sú totiž Parkom tmavej oblohy. Cestou sa oplatí zastaviť pri drevených gréckokatolíckych cerkvách, ktoré pripomínajú rusínsku kultúru regiónu.

Druhým tipom je Gemer. Kedysi bohatý banský a železiarsky kraj dnes pôsobí zabudnuto, no ukrýva skvosty: gotické kostoly so vzácnymi freskami na Gotickej ceste, kaštieľ v Betliari či Ochtinskú aragonitovú jaskyňu, akých je na svete len niekoľko.

Napokon odporúčam Banskú Štiavnicu mimo letnej sezóny. Toto stredoveké banské mesto, v ktorom v roku 1762 vznikla prvá banícka akadémia na svete, má v zime či na jeseň čarovnú atmosféru. Prechádzka okolo tajchov, umelých jazier, ktoré kedysi poháňali banské stroje, je zážitkom v každom ročnom období.

Slovensko je malá krajina, no každý jeho kút je iný. Stačí zísť z hlavnej cesty a objavíte miesta, na ktoré nezabudnete.` },
    { task: 'Administratívny text: <b>objednávka</b> sprievodcu pre skupinu študentov v Levoči.', min: 40, max: 70, time: '10 min',
      model: `Dobrý deň,

dovoľujem si objednať sprievodcu pre skupinu 18 študentov Univerzity Komenského na sobotu 16. mája 2026 od 10.00 h. Máme záujem o prehliadku historického centra Levoče a Baziliky sv. Jakuba (asi 2 hodiny) v slovenskom jazyku. Prosím o potvrdenie a informáciu o cene.

S pozdravom
Mgr. Petra Hudecová` }
  ],
  errors: [
    ['Boli sme na výlete vo Vysokých tatrách.', 'Boli sme na výlete vo Vysokých Tatrách.', 'Zemepisné názvy: všetky slová okrem všeobecných podstatných mien veľkým: Vysoké Tatry, Nízke Tatry.'],
    ['Navštívili sme Spišský Hrad a Oravský Hrad.', 'Navštívili sme Spišský hrad a Oravský hrad.', 'Názvy hradov: „hrad“ je všeobecné pomenovanie → malým.'],
    ['Najvyšší vrch Slovenska je Gerlachovský Štít.', 'Najvyšší vrch Slovenska je Gerlachovský štít.', '„štít“ je všeobecné podstatné meno → malým (Lomnický štít, Kriváň).'],
    ['Bratislava susedí s Rakúskom aj Maďarskom a leží na Dunaji.', 'Bratislava susedí s Rakúskom aj s Maďarskom a leží na Dunaji.', 'Pri opakovanej predložke v spojení „aj“ je vhodné predložku zopakovať (s Rakúskom aj s Maďarskom); veta bola takmer správna.'],
    ['V Košiciach sa nachádza Dóm svätej Alžbety, ktorá je najvýchodnejšou gotickou katedrálou.', 'V Košiciach sa nachádza Dóm svätej Alžbety, ktorý je najvýchodnejšou gotickou katedrálou v Európe.', 'Vzťažné zámeno sa zhoduje s „dóm“ (m. r.) → ktorý.'],
    ['Vlkolínec je zapísaný na zozname UNESCO od roku 1993 a patrí k najkrajším dedinkám Slovenska.', 'Vlkolínec je zapísaný v zozname UNESCO od roku 1993 a patrí k najkrajším dedinkám Slovenska.', 'Ustálene: zapísať do zoznamu, byť zapísaný v zozname (na zozname je hovorovejšie, toleruje sa). Inak je veta správna.'],
    ['Na slovensku je osem pamiatok UNESCO.', 'Na Slovensku je osem lokalít UNESCO.', 'Názov štátu veľkým; presnejšie „lokalít“ (nie všetky sú „pamiatky“ – sú aj prírodné).'],
    ['Najviac sa mi páčilo v Banskej Štiavnice.', 'Najviac sa mi páčilo v Banskej Štiavnici.', 'Lokál: v Štiavnici (vzor ulica).']
  ],
  translate: [
    ['The town is on the UNESCO World Heritage list.', 'Mesto je zapísané na zozname svetového dedičstva UNESCO.'],
    ['The highest peak of Slovakia is Gerlachovský štít.', 'Najvyšším vrchom Slovenska je Gerlachovský štít.'],
    ['Bratislava borders two countries.', 'Bratislava hraničí s dvoma štátmi.'],
    ['We went rafting on the Dunajec.', 'Boli sme na splave Dunajca.'],
    ['Each region has its own dialect and traditions.', 'Každý región má svoje nárečie a tradície.'],
    ['It is worth visiting the wooden churches.', 'Oplatí sa navštíviť drevené kostoly.'],
    ['Kremnica has had a mint since 1328.', 'V Kremnici je mincovňa od roku 1328.']
  ],
  fill: [
    ['Na Slovensku je ___ lokalít UNESCO.', 'osem|8', ''],
    ['Najvyšší vrch: ___ štít (2 655 m).', 'Gerlachovský', ''],
    ['Banská akadémia v Banskej Štiavnici vznikla v roku ___.', '1762', ''],
    ['Oltár Majstra Pavla je v ___.', 'Levoči', 'L'],
    ['Matica slovenská vznikla v ___ v roku 1863.', 'Martine', ''],
    ['Košice boli Európskym hlavným mestom kultúry v roku ___.', '2013', ''],
    ['Rímsky tábor v Rusovciach sa volá ___.', 'Gerulata', ''],
    ['Slovensko má ___ krajov.', 'osem|8', ''],
    ['Najstarší národný park je ___.', 'TANAP|Tatranský národný park', ''],
    ['Rodiskom Jánošíka je ___.', 'Terchová', '']
  ],
  quiz: [
    ['S ktorou krajinou Slovensko NEHRANIČÍ?', ['Ukrajina', 'Rakúsko', 'Slovinsko', 'Poľsko'], 2],
    ['Ktorá lokalita NIE JE na zozname UNESCO?', ['Vlkolínec', 'Bardejov', 'Bojnický zámok', 'Banská Štiavnica'], 2],
    ['Dobšinská ľadová jaskyňa patrí do lokality:', ['Jaskyne Slovenského a Aggtelekského krasu', 'Bukové pralesy', 'Spišský hrad', 'samostatnej'], 0],
    ['Koľko drevených kostolov tvorí lokalitu UNESCO?', ['5', '8', '10', '3'], 1],
    ['Artikulárne kostoly sú:', ['gréckokatolícke', 'evanjelické', 'pravoslávne', 'židovské'], 1],
    ['Dunajský limes je na zozname od:', ['1993', '2007', '2021', '2024'], 2],
    ['Ktoré mesto je spojené so SNP?', ['Martin', 'Banská Bystrica', 'Nitra', 'Trnava'], 1],
    ['Kde sa natáčal film Nosferatu (1922)?', ['Bojnice', 'Oravský hrad', 'Spišský hrad', 'Trenčín'], 1],
    ['„Slovenský Rím“ je:', ['Nitra', 'Trnava', 'Levoča', 'Košice'], 1],
    ['Kde je najvyšší gotický drevený oltár?', ['Bardejov', 'Levoča', 'Košice', 'Kežmarok'], 1],
    ['Kriváň je zobrazený na:', ['vlajke', 'slovenských eurominciach', 'erbe', 'bankovkách'], 1],
    ['Správne: „Boli sme vo Vysokých ___.“', ['tatrách', 'Tatrách', 'Tatrach', 'tatrach'], 1]
  ],
  summary: ['SR: 49 035 km², 5 susedov, Gerlachovský štít 2 655 m, Váh, Dunaj; 8 krajov, 79 okresov; 9 NP (TANAP 1949).', 'Západ: Bratislava (korunovácie), Trnava (malý Rím, bernolákovci), Nitra (Pribina, 828), Trenčín (nápis 179), Žitný ostrov.', 'Stred: Martin (Memorandum 1861, Matica 1863, deklarácia 1918), Banská Bystrica (SNP), Štiavnica, Kremnica (1328), Orava, Liptov, Terchová.', 'Východ: Tatry, Spiš (hrad, Levoča), Bardejov, Košice (Dóm, EHMK 2013), Prešov, Poloniny, Medzilaborce (Warhol).', 'UNESCO (8): B. Štiavnica, Levoča+Spiš, Vlkolínec (1993); jaskyne (1995); Bardejov (2000); bukové pralesy (2007); drevené kostoly (2008); limes (2021).', 'Pravopis: Vysoké Tatry, Spišský hrad, Gerlachovský štít.']
});
