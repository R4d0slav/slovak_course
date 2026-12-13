COURSE.add({
  id: 't04',
  thesis: 'Médiá a svet informácií – prehľad histórie jednotlivých médií, ich prednosti a nedostatky. Tradičné médiá a tzv. alternatívne médiá – overovanie informácií, dezinformácie, médiá a propaganda, konšpiračné teórie a ich populárnosť. Sociálne siete a ich vplyv, mladí ľudia a mediálna gramotnosť (kritické myslenie, online diskusie, trolling, hate speech). Budúcnosť médií (umelá inteligencia a generovanie obsahu, virtuálna realita).',
  intro: `<p>Mediálna téma je na Slovensku mimoriadne aktuálna: krajina patrí podľa prieskumov (napr. GLOBSEC Trends) k štátom strednej Európy s <b>najvyššou mierou viery v konšpiračné teórie</b> a s nízkou dôverou v médiá. Na skúške sa oplatí vedieť pomenovať <b>techniky manipulácie</b> a navrhnúť, ako ich rozpoznať.</p>`,
  goals: ['stručne prerozprávať dejiny tlače, rozhlasu, televízie a internetu', 'porovnať tradičné a alternatívne (a seriózne a bulvárne) médiá', 'vysvetliť rozdiel medzi dezinformáciou, misinformáciou a propagandou', 'opísať, prečo ľudia veria konšpiráciám', 'navrhnúť postup overovania informácií a pravidlá online diskusie', 'diskutovať o AI a budúcnosti žurnalistiky'],
  lecture: [
    { h: 'Stručné dejiny médií – prednosti a nedostatky', html: `
      <table class="tbl"><tr><th>Médium</th><th>Dejiny</th><th>Prednosti</th><th>Nedostatky</th></tr>
      <tr><td class="k">Tlač</td><td>kníhtlač Johannesa Gutenberga (okolo 1450); prvé noviny v 17. st.; na Slovensku <i>Prešpurské noviny</i> (1783), Štúrove <i>Slovenskje národňje novini</i> (1845)</td><td>hĺbka, analýza, archivácia, dôveryhodnosť</td><td>pomalosť, náklady, klesajúci náklad</td></tr>
      <tr><td class="k">Rozhlas</td><td>pravidelné vysielanie od 20. rokov 20. st.; na Slovensku od 1926 (Rádiojournal, Bratislava)</td><td>rýchlosť, dostupnosť, sprevádza pri iných činnostiach</td><td>len zvuk, menej hĺbky, ťažké spätne dohľadať</td></tr>
      <tr><td class="k">Televízia</td><td>od 30. rokov, masovo po 2. sv. vojne; Bratislava vysiela od 1956; súkromná TV Markíza od 1996</td><td>obraz + zvuk, emocionálna sila, široký dosah</td><td>pasívne prijímanie, skratkovitosť, drahá výroba</td></tr>
      <tr><td class="k">Internet</td><td>WWW od 1991, sociálne siete od 2000-tych rokov (Facebook 2004, YouTube 2005, TikTok 2016)</td><td>okamžitosť, interaktivita, multimédiá, každý môže publikovať</td><td>informačný pretlak, dezinformácie, bubliny, závislosť</td></tr></table>
      <p><b>Funkcie médií:</b> informačná, vzdelávacia, zábavná, kontrolná („strážny pes demokracie“ – watchdog), integračná, ekonomická (reklama). Médiá bývajú označované ako <b>„siedma veľmoc“</b> alebo „štvrtá moc“ v štáte – popri zákonodarnej, výkonnej a súdnej.</p>` },
    { h: 'Tradičné vs. alternatívne; seriózne vs. bulvárne', html: `
      <p><b>Tradičné (mainstreamové) médiá</b> – etablované noviny, TV, rozhlas a spravodajské portály s redakciou, šéfredaktorom a etickým kódexom (na Slovensku napr. verejnoprávna STVR – predtým RTVS, denníky SME, Denník N, Pravda, Hospodárske noviny, portál Aktuality.sk, TASR). <b>Alternatívne médiá</b> – na Slovensku tento pojem často označuje weby a kanály mimo hlavného prúdu, ktoré tvrdia, že prinášajú „zamlčanú pravdu“; časť z nich šíri dezinformácie a proruskú propagandu. Treba však rozlišovať: alternatívne môžu byť aj legitímne nezávislé, komunitné či investigatívne projekty.</p>
      <table class="tbl"><tr><th>Seriózne médiá</th><th>Bulvárne médiá</th></tr>
      <tr><td>overujú fakty z dvoch nezávislých zdrojov, oddeľujú správu od komentára, opravujú chyby, uvádzajú autora a zdroje</td><td>senzácie, škandály, emócie, súkromie celebrít, „clickbaitové“ titulky, zjednodušovanie, skresľovanie</td></tr></table>
      <p>Práca novinára: hľadanie a overovanie informácií, ochrana zdrojov, nestrannosť, rešpekt k súkromiu a prezumpcii neviny. Investigatívna žurnalistika odhaľuje korupciu – na Slovensku zostáva symbolom vražda novinára <b>Jána Kuciaka a jeho snúbenice Martiny Kušnírovej (február 2018)</b>, ktorá vyvolala najväčšie protesty od roku 1989.</p>` },
    { h: 'Dezinformácie, propaganda, konšpiračné teórie', html: `
      <ul><li><b>Misinformácia</b> – nepravdivá informácia šírená bez úmyslu klamať (omyl).</li>
      <li><b>Dezinformácia</b> – zámerne vytvorená nepravdivá alebo zavádzajúca informácia s cieľom škodiť, manipulovať, zarobiť.</li>
      <li><b>Hoax</b> – poplašná správa, výmysel šírený najmä reťazovo (e-maily, siete).</li>
      <li><b>Propaganda</b> – systematické ovplyvňovanie názorov a postojov v záujme štátu, strany, ideológie; využíva opakovanie, jednoduché heslá, nepriateľa, emócie.</li>
      <li><b>Konšpiračná teória</b> – presvedčenie, že za udalosťami stojí tajné sprisahanie mocných („oni“), ktoré je takmer nevyvrátiteľné, lebo každý protidôkaz sa považuje za súčasť sprisahania.</li></ul>
      <h4>Techniky manipulácie</h4><p>vytrhnutie z kontextu, zavádzajúci titulok, falošný expert, emócie namiesto faktov (strach, hnev), čiastočná pravda, falošná dilema („buď – alebo“), útok na osobu (ad hominem), „whataboutism“, deepfake, bot farmy a trolovia, opakovanie (lož opakovaná stokrát…), rámcovanie (framing), cherry-picking.</p>
      <h4>Prečo ľudia veria konšpiráciám</h4><ul><li>potreba jednoduchého vysvetlenia zložitého sveta a pocitu kontroly</li><li>nedôvera v inštitúcie, politikov, médiá; skúsenosť s klamstvami režimu (pred 1989)</li><li>potvrdzovacie skreslenie (confirmation bias) a informačné bubliny – algoritmy nám ukazujú to, čo chceme vidieť</li><li>pocit výnimočnosti („ja viem viac ako ovce“), spolupatričnosť ku skupine</li><li>kríza a strach (pandémia, vojna)</li></ul>
      <div class="box tip"><b>Ako overovať informácie (SIFT / „Stop – preskúmaj – nájdi – vystopuj“):</b> 1. Zastav sa a nereaguj emotívne. 2. Kto je zdroj? Má redakciu, autora, impresum? 3. Píšu o tom aj iné dôveryhodné médiá? 4. Nájdi pôvodný zdroj, dátum, kontext; obrázok over spätným vyhľadávaním. Pomáhajú fact-checkingové projekty (napr. Demagog.sk, AFP Fakty, Infosecurity.sk, Konspiratori.sk – zoznam problematických webov).</div>` },
    { h: 'Sociálne siete, mladí a mediálna gramotnosť', html: `
      <p>Pre mladých sú hlavným zdrojom správ <b>sociálne siete</b> (TikTok, Instagram, YouTube). Algoritmus vyberá obsah podľa toho, čo nás udrží najdlhšie – často emotívny a polarizujúci. Vznikajú <b>informačné bubliny</b> a <b>ozvenové komory</b> (echo chambers).</p>
      <p><b>Mediálna gramotnosť</b> = schopnosť médiá kriticky vyhľadávať, chápať, hodnotiť a vytvárať. Súčasťou je <b>kritické myslenie</b> – nie „neveriť ničomu“, ale vedieť, <i>komu a prečo</i> dôverovať (ako upozorňuje aj slovenský publicista Ján Markoš: kto neverí nikomu, ľahko uverí demagógovi).</p>
      <ul><li><b>Trolling</b> – zámerné provokovanie v diskusiách s cieľom vyvolať hádku, rozvrat, odviesť pozornosť; „trolí farmy“ sú organizované a platené.</li>
      <li><b>Hate speech (nenávistné prejavy)</b> – prejavy podnecujúce nenávisť voči skupinám (etnickým, náboženským, LGBTI+ …); niektoré formy sú trestnými činmi (podnecovanie k nenávisti, extrémizmus).</li>
      <li><b>Pravidlá online diskusie:</b> argumentovať vecne, uvádzať zdroje, nenapádať osobu, „nekŕmiť trolov“, nahlásiť nenávistný obsah, pamätať, že na druhej strane je človek.</li></ul>` },
    { h: 'Budúcnosť médií: umelá inteligencia a VR', html: `
      <p><b>Generatívna umelá inteligencia</b> (jazykové modely, generátory obrázkov, videa a hlasu) mení tvorbu obsahu: rýchle preklady, prepisy, zhrnutia, personalizované spravodajstvo, automatické správy o počasí či športe. Riziká: <b>deepfakes</b> (falošné videá a nahrávky politikov – pred slovenskými voľbami 2023 sa šírila falošná zvuková nahrávka), záplava lacného obsahu, chyby („halucinácie“), autorské práva, strata pracovných miest, zníženie dôvery („nič nie je skutočné“). Odpoveď: označovanie obsahu vytvoreného AI, overovacie nástroje, regulácia (Akt EÚ o umelej inteligencii), dôraz na <b>dôveryhodnú značku</b> média.</p>
      <p><b>Virtuálna a rozšírená realita</b> umožňuje „imerzívnu žurnalistiku“ – divák sa ocitne priamo na mieste udalosti (utečenecký tábor, vojnová zóna). Otázkou zostáva etika a manipulácia emóciami.</p>
      <div class="box cmp">Porovnaj so svojou krajinou: ako vojna zmenila mediálny priestor na Ukrajine (spoločný telemaratón, Telegram kanály, boj proti ruskej propagande)? Aké médiá sú dôveryhodné u vás?</div>` }
  ],
  vocab: [
    ['#Médiá'], ['masmédiá', 'mass media'], ['tlač', 'the press'], ['periodikum', 'periodical'], ['denník / týždenník', 'daily / weekly'], ['náklad', 'circulation, print run'], ['rozhlas', 'radio broadcasting'], ['vysielanie', 'broadcasting'], ['verejnoprávne médium', 'public-service media'], ['súkromná televízia', 'commercial TV'], ['spravodajstvo', 'news coverage'], ['publicistika', 'current-affairs journalism'], ['redakcia', 'editorial office'], ['šéfredaktor', 'editor-in-chief'], ['spravodajský portál', 'news website'], ['podcast', 'podcast'], ['titulok', 'headline'], ['clickbait / návnadový titulok', 'clickbait'], ['bulvár', 'tabloid press'], ['investigatívna žurnalistika', 'investigative journalism'], ['etický kódex', 'code of ethics'], ['ochrana zdrojov', 'source protection'], ['nestrannosť', 'impartiality'], ['cenzúra', 'censorship'], ['sloboda tlače', 'freedom of the press'],
    ['#Manipulácia'], ['dezinformácia', 'disinformation'], ['misinformácia', 'misinformation'], ['hoax / poplašná správa', 'hoax'], ['propaganda', 'propaganda'], ['konšpiračná teória', 'conspiracy theory'], ['konšpirátor', 'conspiracy theorist'], ['sprisahanie', 'conspiracy, plot'], ['manipulovať', 'to manipulate'], ['vytrhnúť z kontextu', 'to take out of context'], ['zavádzajúci', 'misleading'], ['skresliť', 'to distort'], ['potvrdzovacie skreslenie', 'confirmation bias'], ['informačná bublina', 'filter bubble'], ['doba postpravdy', 'post-truth era'], ['overiť si informáciu', 'to verify information'], ['overovanie faktov', 'fact-checking'], ['dôveryhodný zdroj', 'reliable source'], ['falošné video (deepfake)', 'deepfake'],
    ['#Siete a gramotnosť'], ['mediálna gramotnosť', 'media literacy'], ['kritické myslenie', 'critical thinking'], ['algoritmus', 'algorithm'], ['zdieľať', 'to share'], ['komentár', 'comment'], ['online diskusia', 'online discussion'], ['troll / trolovanie', 'troll / trolling'], ['nenávistné prejavy', 'hate speech'], ['nahlásiť príspevok', 'to report a post'], ['polarizácia', 'polarisation'], ['anonymita', 'anonymity'],
    ['#Budúcnosť'], ['umelá inteligencia', 'artificial intelligence'], ['generovať obsah', 'to generate content'], ['jazykový model', 'language model'], ['označiť obsah', 'to label content'], ['autorské práva', 'copyright'], ['imerzívny', 'immersive']
  ],
  phrases: [
    ['Podľa nepotvrdených informácií…', 'According to unconfirmed reports…'], ['Ako uvádza agentúra TASR…', 'As the TASR agency reports…'], ['Tvrdenie sa nezakladá na pravde.', 'The claim is not true.'], ['Informáciu sa nepodarilo overiť.', 'The information could not be verified.'], ['Treba rozlišovať medzi faktom a názorom.', 'One must distinguish between fact and opinion.'], ['Ide o typický príklad manipulácie.', 'This is a typical example of manipulation.'], ['Nemožno tomu bezvýhradne veriť.', 'It cannot be believed unreservedly.'], ['brať niečo s rezervou', 'to take something with a pinch of salt'], ['vešať niekomu bulíky na nos', 'to pull the wool over someone’s eyes'], ['robiť z komára somára', 'to make a mountain out of a molehill'], ['Papier znesie všetko.', 'Paper will put up with anything (anyone can write anything).'], ['nalievať niekomu do hlavy', 'to drum something into someone'], ['nesadnúť na lep', 'not to fall for it'], ['šíriť sa ako požiar', 'to spread like wildfire']
  ],
  dialogues: [
    { title: 'Dialóg 1: Stará mama a reťazová správa', people: { 'Stará mama': 'f', 'Martin': 'm' }, lines: [
      ['Stará mama', 'Martinko, pozri, čo mi prišlo! Vraj od pondelka budú vypínať elektrinu a máme si nakúpiť sviečky. Mám to poslať ďalej?', 'Martinko, look what I got! Apparently from Monday they’ll cut the electricity and we should buy candles. Should I forward it?'],
      ['Martin', 'Počkaj, babi, ukáž. Kto to napísal? Nie je tu žiadny zdroj, len „preposlať všetkým známym“.', 'Wait, Grandma, show me. Who wrote it? There’s no source, just “forward to everyone you know”.'],
      ['Stará mama', 'Poslala mi to pani Kováčová, tá je predsa rozumná.', 'Mrs Kováčová sent it to me, she’s sensible after all.'],
      ['Martin', 'Ona to tiež len dostala. Pozrime sa, či o tom píše nejaké seriózne médium… Nie. A na Demagog.sk to označili ako hoax.', 'She also just received it. Let’s see if any serious outlet writes about it… No. And Demagog.sk marked it as a hoax.'],
      ['Stará mama', 'Ale prečo by to niekto vymýšľal?', 'But why would anyone make it up?'],
      ['Martin', 'Niekedy chcú vyvolať paniku, inokedy zarobiť na reklame alebo jednoducho zasiať nedôveru. Pravidlo je jednoduché: keď ťa správa vystraší a chce, aby si ju rýchlo poslala ďalej, zbystri pozornosť.', 'Sometimes they want to cause panic, other times to profit from ads or simply sow distrust. The rule is simple: when a message scares you and wants you to forward it quickly, be alert.'],
      ['Stará mama', 'Dobre, tak to radšej vymažem. Ale ty mi nabudúce ukážeš, ako sa to overuje.', 'All right, I’d better delete it. But next time you’ll show me how to check it.']
    ] },
    { title: 'Dialóg 2: Debata v seminári o regulácii sietí', people: { 'Lektorka': 'f', 'Pavol': 'm' }, lines: [
      ['Lektorka', 'Pavol, myslíte si, že štát by mal sociálnym sieťam nariadiť odstraňovať dezinformácie?', 'Pavol, do you think the state should order social networks to remove disinformation?'],
      ['Pavol', 'Som opatrný. Kto rozhodne, čo je dezinformácia? Ak to bude vláda, hrozí, že bude mazať aj kritiku.', 'I’m cautious. Who decides what disinformation is? If it’s the government, there’s a risk it will delete criticism too.'],
      ['Lektorka', 'Lenže platformy dnes nenesú takmer žiadnu zodpovednosť a nenávisť sa šíri bez kontroly.', 'But platforms today bear almost no responsibility and hatred spreads unchecked.'],
      ['Pavol', 'To uznávam. Preto by som skôr zaviedol transparentnosť algoritmov a povinnosť rýchlo riešiť nahlásený nelegálny obsah – nie mazanie názorov.', 'I admit that. That’s why I’d rather introduce algorithm transparency and an obligation to quickly handle reported illegal content – not deleting opinions.'],
      ['Lektorka', 'Zaujímavé – to je v podstate logika európskeho Aktu o digitálnych službách.', 'Interesting – that’s essentially the logic of the EU Digital Services Act.']
    ] }
  ],
  listening: [
    { title: 'Prieskum: Komu veria mladí?', voice: 'm', text: 'Podľa najnovšieho prieskumu získava až šesťdesiat percent Slovákov vo veku od pätnásť do dvadsaťštyri rokov správy predovšetkým zo sociálnych sietí. Televízne spravodajstvo sleduje pravidelne len necelá štvrtina mladých. Zároveň však mladí uvádzajú, že sociálnym sieťam dôverujú menej než verejnoprávnemu rozhlasu.\nAutori prieskumu upozorňujú na paradox: mladí čerpajú informácie zo zdrojov, ktorým sami neveria. Ako riešenie navrhujú, aby seriózne médiá prišli tam, kde sú mladí – na TikTok či Instagram – s krátkym, ale overeným obsahom. Zároveň odporúčajú zaradiť mediálnu výchovu do škôl ako povinný predmet.',
      q: [
        ['Odkiaľ získava správy 60 % mladých?', ['z televízie', 'zo sociálnych sietí', 'z rozhlasu', 'z novín'], 1],
        ['Koľko mladých pravidelne sleduje TV spravodajstvo?', ['polovica', 'necelá štvrtina', 'tretina', 'takmer nikto'], 1],
        ['Aký paradox autori uvádzajú?', ['mladí neveria žiadnym médiám', 'mladí čerpajú zo zdrojov, ktorým neveria', 'mladí nečítajú', 'mladí veria televízii'], 1],
        ['Čo navrhujú seriózne médiá?', ['zrušiť sa', 'prísť na TikTok a Instagram s overeným obsahom', 'zdražieť', 'zakázať siete'], 1],
        ['Čo odporúčajú pre školy?', ['zákaz mobilov', 'povinnú mediálnu výchovu', 'viac informatiky', 'nič'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Anatómia jednej konšpirácie', text: `<p>Konšpiračná teória sa zvyčajne nezačína klamstvom, ale <b>otázkou</b>. „Prečo o tom médiá mlčia?“ „Komu to prospieva?“ Otázka znie nevinne a vzbudzuje dojem, že pýtajúci je kritický mysliteľ. V skutočnosti už v sebe nesie odpoveď: niekto niečo tají.</p>
      <p>Druhým krokom je <b>náhoda povýšená na dôkaz</b>. Dve udalosti, ktoré sa stali v rovnakom čase, sa spoja do príčinného vzťahu. Nasleduje <b>„expert“</b> – často skutočný lekár či vedec, ktorý však hovorí mimo svojej odbornosti alebo bol z nej dávno vylúčený. A napokon <b>imunita voči faktom</b>: každý vyvracajúci dôkaz sa stáva ďalším potvrdením sprisahania. „Fact-checkeri sú platení, preto to popierajú.“</p>
      <p>Psychológovia zdôrazňujú, že posmech nepomáha. Kto veriaceho v konšpirácie zosmiešni, len ho utvrdí v pocite, že patrí k „prenasledovanej menšine, ktorá pozná pravdu“. Účinnejšie je klásť otázky, prejaviť záujem o jeho obavy a učiť ľudí rozpoznávať manipulačné techniky <b>skôr</b>, než sa s nimi stretnú – tzv. <i>prebunking</i>, akési očkovanie proti dezinformáciám.</p>`,
      q: [
        ['Ako sa podľa textu konšpirácia zvyčajne začína?', ['klamstvom', 'otázkou', 'videom', 'vedeckou štúdiou'], 1],
        ['Čo znamená „náhoda povýšená na dôkaz“?', ['dve súčasné udalosti sa vyhlásia za príčinu a následok', 'štatistický dôkaz', 'experiment', 'súdne rozhodnutie'], 0],
        ['Prečo sú konšpirácie „imúnne voči faktom“?', ['fakty neexistujú', 'každý protidôkaz sa vyloží ako súčasť sprisahania', 'nikto ich nečíta', 'sú pravdivé'], 1],
        ['Prečo podľa psychológov nepomáha posmech?', ['je neslušný', 'utvrdzuje človeka v pocite prenasledovanej elity', 'je nezákonný', 'je drahý'], 1],
        ['Čo je prebunking?', ['vyvrátenie po fakte', 'vopred naučiť rozpoznávať manipuláciu', 'zákaz webov', 'cenzúra'], 1]
      ] }
  ],
  speaking: [
    ['Ktoré médium je pre vás najdôležitejšie a prečo?', 'Najviac informácií získavam z <b>internetu</b> – zo spravodajských portálov a podcastov, ktoré počúvam cestou do školy. Oceňujem rýchlosť a možnosť porovnať viac zdrojov. Snažím sa však vyhýbať správam zo sociálnych sietí, kde nevidno, kto ich napísal. Pri dôležitých témach si prečítam dlhší článok alebo analýzu v serióznom denníku. Televíziu takmer nesledujem, rozhlas skôr v aute. Myslím si, že rozhodujúce nie je samotné médium, ale <b>dôveryhodnosť zdroja</b>.'],
    ['Prečo sú konšpiračné teórie na Slovensku také populárne?', 'Dôvodov je viac. Prvým je <b>nízka dôvera</b> v inštitúcie, politikov a médiá – súvisí s korupčnými škandálmi aj so skúsenosťou s propagandou pred rokom 1989. Druhým je <b>stav školstva</b>, ktoré dlho neučilo kritické myslenie a mediálnu gramotnosť. Tretím je silná <b>proruská propaganda</b> a sieť dezinformačných webov. A napokon ľudia v kríze – počas pandémie či vojny – hľadajú jednoduché vysvetlenia a niekoho, kto za to môže. Konšpirácia ponúka pocit, že „viem viac ako ostatní“.'],
    ['Ako rozpoznáte dezinformáciu?', 'Najprv sa <b>zastavím</b> – ak ma správa silno rozruší, je to varovný signál. Potom zisťujem, <b>kto</b> je autor a či má web impresum a redakciu. Pozriem sa, či o tom píšu aj iné dôveryhodné médiá a či je uvedený pôvodný zdroj a dátum. Pri fotkách používam spätné vyhľadávanie obrázkov. Skontrolujem aj fact-checkingové weby, napríklad Demagog.sk. A všímam si jazyk: veľa výkričníkov, „šokujúce“, „toto vám zatajujú“ – to sú typické znaky manipulácie.'],
    ['Mal by štát regulovať sociálne siete?', 'Som za <b>rozumnú reguláciu</b>, nie za cenzúru. Platformy by mali byť zodpovedné za rýchle odstraňovanie <b>nelegálneho</b> obsahu – nenávistných prejavov, podvodov – a mali by zverejňovať, ako fungujú ich algoritmy. Nebezpečné by bolo, keby vláda sama rozhodovala, čo je pravda, pretože by mohla umlčať kritiku. Preto považujem za správnu cestu európsky Akt o digitálnych službách a hlavne <b>vzdelávanie</b>.'],
    ['Ako zmení umelá inteligencia médiá?', 'AI už dnes pomáha s prekladmi, prepismi a jednoduchými správami, čo šetrí čas novinárom na <b>náročnejšiu prácu</b>. Veľkou hrozbou sú však <b>deepfakes</b> – falošné videá a nahrávky, ktoré môžu ovplyvniť voľby, ako sme videli na Slovensku v roku 2023. Myslím si, že rastie význam <b>dôveryhodných značiek</b>: ak bude všetko možné sfalšovať, ľudia budú hľadať médiá, ktorým môžu veriť. Dôležité bude aj označovanie obsahu vytvoreného AI.']
  ],
  roleplay: [
    { title: 'Debata: Verejnoprávne médiá – financovať zo štátneho rozpočtu, alebo z poplatkov?', a: 'Ste za koncesionárske poplatky: nezávislosť od vlády, stabilita.', b: 'Ste za financovanie zo štátneho rozpočtu: spravodlivosť, jednoduchosť; poplatky sú neobľúbené.', tips: 'Z môjho pohľadu… · To je síce pravda, ale… · Kladiem si otázku, či… · Dovoľte mi nesúhlasiť.' },
    { title: 'Rozhovor s kamarátom, ktorý zdieľa konšpirácie', a: 'Kamarát(ka) zdieľa video o tom, že „vakcíny obsahujú čipy“. Skúste s ním hovoriť bez posmechu – otázkami.', b: 'Ste presvedčený(á), že médiá klamú. Bráňte svoje stanovisko, ale postupne zvažujte argumenty.' }
  ],
  writing: [
    { task: 'Esej: <i>Doba postpravdy – je kritické myslenie najdôležitejšou zručnosťou 21. storočia?</i>', min: 230, max: 260, time: '35 min',
      model: `Žijeme v dobe, keď má každý z nás vo vrecku viac informácií, než mala kedysi celá univerzitná knižnica. Paradoxne však nikdy nebolo ťažšie rozlíšiť pravdu od lži. Hovorí sa o dobe postpravdy, v ktorej emócie a presvedčenie vážia viac než fakty. Kritické myslenie sa tak stáva nevyhnutnou výbavou každého občana.

Prvým argumentom je množstvo dezinformácií. Algoritmy sociálnych sietí uprednostňujú emotívny obsah, preto sa poplašné správy šíria rýchlejšie ako ich vyvrátenia. Kto nevie overiť zdroj či rozpoznať manipulatívny titulok, ľahko podľahne panike alebo propagande.

Druhým argumentom je demokracia. Voliči, ktorí sa rozhodujú na základe falošných informácií, môžu nevedomky podporiť politikov, ktorí ich klamú. Napokon, deepfakes a umelá inteligencia budú v budúcnosti ešte viac stierať hranicu medzi skutočnosťou a výmyslom.

Niekto by mohol namietnuť, že kritické myslenie vedie k cynizmu – k presvedčeniu, že nemožno veriť ničomu. Ide však o nepochopenie. Kritické myslenie neznamená nedôverovať všetkým, ale vedieť, komu a prečo dôverovať. Práve totálna nedôvera robí ľudí zraniteľnými voči demagógom.

Som presvedčený, že kritické myslenie je kľúčovou zručnosťou našej doby. Preto by malo byť súčasťou výučby od základnej školy – nie ako samostatná lekcia raz za rok, ale ako princíp, ktorý prestupuje všetky predmety.` },
    { task: 'Publicistický text: krátky <b>komentár</b> (60 – 90 slov) k udalosti: „Štát spúšťa kampaň proti dezinformáciám“.', min: 60, max: 90, time: '15 min',
      model: `Kampaň proti dezinformáciám je dobrá správa – ak nezostane len pri billboardoch. Plagát s heslom „Overuj!“ nikoho nenaučí, ako to urobiť. Oveľa účinnejšie by bolo investovať do učiteľov a do mediálnej výchovy na školách. A ešte niečo: štát bude dôveryhodný v boji proti klamstvám len vtedy, keď ho nebudú šíriť sami politici. Inak ostane kampaň len ďalšou prázdnou reklamou.` }
  ],
  errors: [
    ['Táto správa sa nezakladá na pravdu.', 'Táto správa sa nezakladá na pravde.', 'zakladať sa na + lokál (na čom).'],
    ['Médiá by mali informovať objektívne a nestranne o udalostiach.', 'Médiá by mali o udalostiach informovať objektívne a nestranne.', 'Slovosled: známe (o udalostiach) pred novým; veta bola gramaticky v poriadku, ale štylisticky neobratná.'],
    ['Dezinformácie sa šíria rýchlejšie ako pravdivé správy, pretože pôsobia na emóciach.', 'Dezinformácie sa šíria rýchlejšie ako pravdivé správy, pretože pôsobia na emócie.', 'pôsobiť na + akuzatív.'],
    ['Novinár musí chrániť svoje zdroje a nesmie ich prezradiť.', 'Novinár musí chrániť svoje zdroje a nesmie ich prezradiť.', 'Veta je správna.'],
    ['Na internete je veľa hoaxov, ktoré ľudia zdieľajú bez premyslenia.', 'Na internete je veľa hoaxov, ktoré ľudia zdieľajú bez rozmyslu.', 'Ustálené spojenie: bez rozmyslu / bez premýšľania.'],
    ['Trolovia často útočia na osobu namiesto argumentov.', 'Trolovia často útočia na osobu namiesto toho, aby argumentovali.', '„namiesto“ + genitív: útočia na osobu namiesto na argumenty; prirodzenejšie: namiesto toho, aby…'],
    ['Podľa môjho názoru si myslím, že médiá manipulujú.', 'Podľa môjho názoru médiá manipulujú.', 'Pleonazmus – „podľa môjho názoru“ a „myslím si“ znamenajú to isté.'],
    ['Viacerí politici obvinili novinárov z klamania verejnosti.', 'Viacerí politici obvinili novinárov z klamania verejnosti.', 'Veta je správna.']
  ],
  translate: [
    ['The information could not be verified.', 'Informáciu sa nepodarilo overiť.'],
    ['Algorithms create filter bubbles.', 'Algoritmy vytvárajú informačné bubliny.'],
    ['Disinformation spreads faster than the truth.', 'Dezinformácie sa šíria rýchlejšie ako pravda.'],
    ['Don’t feed the trolls.', 'Nekŕmte trolov.'],
    ['Journalists must protect their sources.', 'Novinári musia chrániť svoje zdroje.'],
    ['Take it with a pinch of salt.', 'Ber to s rezervou.'],
    ['Content generated by AI should be labelled.', 'Obsah vytvorený umelou inteligenciou by mal byť označený.']
  ],
  fill: [
    ['Ľudia veria ___ (konšpirácie) z rôznych dôvodov.', 'konšpiráciám', 'veriť čomu → D'],
    ['Treba rozlišovať ___ faktom a názorom.', 'medzi', ''],
    ['Video bolo vytrhnuté ___ kontextu.', 'z', ''],
    ['Novinár sa nesmie dať ___ (ovplyvniť) politikmi.', 'ovplyvniť', ''],
    ['Kampaň upozorňuje ___ nebezpečenstvo hoaxov.', 'na', 'upozorniť na + A'],
    ['Verejnoprávne médiá by mali byť nezávislé ___ vlády.', 'od', ''],
    ['Kritické myslenie by sa malo učiť už ___ (základná škola).', 'na základnej škole', 'na + L'],
    ['Lož opakovaná ___ sa stáva pravdou.', 'stokrát', 'násobná číslovka'],
    ['Nenávistné komentáre treba ___ (nahlásiť).', 'nahlásiť', ''],
    ['Brať správy z bulváru ___ rezervou.', 's', 'frazéma: brať s rezervou']
  ],
  quiz: [
    ['Dezinformácia je:', ['omyl bez zlého úmyslu', 'zámerne nepravdivá informácia', 'satira', 'komentár'], 1],
    ['Misinformácia je:', ['nepravda šírená bez úmyslu klamať', 'propaganda', 'cenzúra', 'reklama'], 0],
    ['Kto vynašiel kníhtlač s pohyblivými literami (v Európe)?', ['Gutenberg', 'Marconi', 'Edison', 'Štúr'], 0],
    ['Štúrove noviny sa volali:', ['Slovenskje národňje novini', 'Národnie noviny', 'Prešpurské noviny', 'Slovenské pohľady'], 0],
    ['„Siedma veľmoc“ je označenie pre:', ['armádu', 'médiá', 'cirkev', 'súdy'], 1],
    ['Potvrdzovacie skreslenie znamená:', ['hľadáme informácie potvrdzujúce náš názor', 'overujeme fakty', 'veríme vedcom', 'čítame viac zdrojov'], 0],
    ['Čo je prebunking?', ['vyvrátenie hoaxu po jeho rozšírení', 'preventívne učenie rozpoznávať manipuláciu', 'blokovanie webov', 'hackerský útok'], 1],
    ['„Vešať niekomu bulíky na nos“ znamená:', ['zdobiť', 'klamať', 'chváliť', 'žartovať'], 1],
    ['Ktorá väzba je správna?', ['zakladať sa na pravdu', 'zakladať sa na pravde', 'zakladať sa o pravdu', 'zakladať sa pravdou'], 1],
    ['Vražda Jána Kuciaka sa stala v roku:', ['2008', '2015', '2018', '2020'], 2],
    ['Trolling je:', ['zámerné provokovanie v diskusii', 'overovanie faktov', 'druh reklamy', 'moderovanie'], 0]
  ],
  summary: ['Dejiny: Gutenberg (~1450) → noviny 17. st. → rozhlas 20. roky (SK 1926) → TV (BA 1956) → internet a siete.', 'Funkcie médií: informačná, vzdelávacia, zábavná, kontrolná (watchdog), „siedma veľmoc“.', 'Seriózne vs. bulvárne; tradičné vs. „alternatívne“ – rozlišovať legitímne nezávislé a dezinformačné.', 'Misinformácia / dezinformácia / hoax / propaganda / konšpirácia; techniky manipulácie; prečo ľudia veria.', 'Mediálna gramotnosť = kritické myslenie (komu a prečo veriť), overovanie, pravidlá diskusie, trolling, hate speech.', 'AI: pomoc aj deepfakes; regulácia (DSA, AI Act), dôveryhodné značky.']
});
