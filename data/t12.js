COURSE.add({
  id: 't12',
  thesis: 'Veda a vedecké poznávanie sveta – význam vedy, postavenie vedy a vedca v spoločnosti, dôvera vo vedu, racionalita vs. iracionalita v súčasnej spoločnosti. Vzdelanie a veda – ako technológie zmenili školstvo, umelá inteligencia a vzdelávanie. Moderné technológie v našom živote – pozitíva a negatíva, moderné technológie a zrýchľovanie nášho života.',
  intro: `<p>Téma nadväzuje na médiá (t04) a životný štýl (t01). Okrem argumentov sa oplatí poznať <b>slovenských vedcov a vynálezcov</b> (Štefánik, Murgaš, Jedlík, Petzval, Kempelen, Banič…) a vedieť vysvetliť, <b>ako funguje vedecká metóda</b> – to je najlepšia odpoveď na otázku, prečo vede dôverovať.</p>`,
  goals: ['vysvetliť význam vedy a princípy vedeckej metódy', 'opísať postavenie vedy a vedcov na Slovensku', 'analyzovať príčiny nedôvery vo vedu a šírenia iracionality', 'zhodnotiť vplyv technológií a AI na vzdelávanie', 'diskutovať o pozitívach a negatívach technológií a o zrýchľovaní života'],
  lecture: [
    { h: 'Veda a vedecké poznávanie sveta', html: `
      <p><b>Veda</b> je systematické poznávanie sveta na základe overiteľných faktov, pozorovania, experimentu a logického uvažovania. Delí sa na <b>prírodné</b> (fyzika, chémia, biológia), <b>formálne</b> (matematika, logika), <b>technické</b>, <b>spoločenské</b> (sociológia, ekonómia, politológia) a <b>humanitné</b> vedy (filozofia, história, lingvistika, literárna veda). Rozlišujeme <b>základný výskum</b> (poznanie pre poznanie) a <b>aplikovaný výskum</b> (riešenie praktických problémov).</p>
      <h4>Vedecká metóda</h4><p>pozorovanie → otázka → <b>hypotéza</b> → experiment / zber dát → analýza → záver → <b>publikácia a recenzné konanie</b> (peer review) → <b>replikácia</b> ďalšími vedcami. Kľúčová je <b>falzifikovateľnosť</b> (Karl Popper): vedecké tvrdenie musí byť možné vyvrátiť. Veda nepodáva „absolútne pravdy“, ale najlepšie dostupné vysvetlenie, ktoré sa môže zmeniť s novými dôkazmi – a to je jej sila, nie slabosť.</p>
      <h4>Význam vedy</h4><ul><li>zdravie (vakcíny, antibiotiká – penicilín 1928, transplantácie, predĺženie veku dožitia)</li><li>technológie a hospodársky rast (elektrina, internet, polovodiče)</li><li>riešenie globálnych problémov (klíma, potraviny, energia, pandémie – vakcíny proti COVID-19 vyvinuté za necelý rok)</li><li>poznanie a kultúra – odpovede na otázky o vesmíre, človeku, minulosti</li></ul>
      <p><b>Etika vedy:</b> genetické inžinierstvo (CRISPR), klonovanie, jadrové zbrane (Hirošima), pokusy na zvieratách, umelá inteligencia, ochrana osobných údajov. Veda potrebuje <b>etické hranice</b> a spoločenskú kontrolu.</p>` },
    { h: 'Postavenie vedy a vedca v spoločnosti; slovenská veda', html: `
      <p><b>Slovenská veda</b> je dlhodobo <b>podfinancovaná</b>: výdavky na výskum a vývoj sa pohybujú okolo 1 % HDP, kým priemer EÚ je vyše 2 % (Švédsko, Rakúsko ~3 %). Dôsledky: <b>odliv mozgov</b> (brain drain), nízke platy mladých vedcov, byrokracia, zastarané prístroje. Inštitúcie: <b>Slovenská akadémia vied</b> (SAV, 1942/1953), univerzity, Agentúra na podporu výskumu a vývoja (APVV), grantová agentúra VEGA, program Horizont Európa (EÚ). Úspechy: napr. SAV a univerzity v materiálovom výskume, astronómii, biomedicíne; slovenské satelity <b>skCUBE (2017)</b> a <b>GRBAlpha (2021)</b>; prvý slovenský astronaut <b>Ivan Bella</b> (1999, Mir).</p>
      <table class="tbl"><tr><th>Osobnosť</th><th>Prínos</th></tr>
      <tr><td class="k">Wolfgang Kempelen (1734 – 1804)</td><td>bratislavský rodák – <b>hovoriaci stroj</b>, „šachový automat“ (Turek)</td></tr>
      <tr><td class="k">Maximilián Hell (1720 – 1792)</td><td>astronóm zo Štiavnických Baní, vypočítal vzdialenosť Zeme od Slnka z prechodu Venuše (1769)</td></tr>
      <tr><td class="k">Ányos Jedlík (1800 – 1895)</td><td>rodák zo Zemného – dynamo (princíp samobudenia), sódovka</td></tr>
      <tr><td class="k">Jozef Maximilián Petzval (1807 – 1891)</td><td>zo Spišskej Belej – zakladateľ modernej fotografickej optiky (Petzvalov objektív)</td></tr>
      <tr><td class="k">Jozef Murgaš (1864 – 1929)</td><td>kňaz a vynálezca – <b>bezdrôtová telegrafia</b> (patenty v USA, 1904)</td></tr>
      <tr><td class="k">Aurel Stodola (1859 – 1942)</td><td>z Liptovského Mikuláša – parné a plynové turbíny, prof. na ETH Zürich</td></tr>
      <tr><td class="k">Milan Rastislav Štefánik (1880 – 1919)</td><td>astronóm (observatórium na Mont Blancu, výskum Slnka), generál, politik – spoluzakladateľ ČSR</td></tr>
      <tr><td class="k">Štefan Banič (1870 – 1941)</td><td>z Neštichu (Smolenice) – <b>padák</b> (patent v USA, 1914)</td></tr>
      <tr><td class="k">Ján Bahýľ (1856 – 1916)</td><td>vrtuľník (patent 1895), lanovka, motorové vozidlo</td></tr></table>
      <p><b>Obraz vedca v spoločnosti:</b> prieskumy ukazujú, že ľudia si vedcov vážia, ale nevedia, čo robia. Stereotyp „čudáka v laboratóriu“ nahrádza snaha o <b>popularizáciu vedy</b> (Noc výskumníkov, Festival vedy Atómy a Bity, podcasty, YouTube). Počas pandémie sa niektorí vedci stali verejne známymi – a zároveň terčom útokov a vyhrážok.</p>` },
    { h: 'Dôvera vo vedu; racionalita vs. iracionalita', html: `
      <p>Slovensko patrí v EÚ ku krajinám s <b>nižšou dôverou vo vedu</b> a vysokou mierou viery v konšpirácie, ezoteriku a alternatívnu medicínu (prieskumy GLOBSEC, Eurobarometer). Pandémia COVID-19 ukázala, aké to má dôsledky – nízka zaočkovanosť a vysoká úmrtnosť v porovnaní so západnou Európou.</p>
      <h4>Prečo ľudia nedôverujú vede</h4><ul><li>veda je zložitá a nejednoznačná – mení odporúčania podľa nových dôkazov, čo laik vníma ako „nevedia, čo chcú“</li><li>prepojenie vedy s mocou a peniazmi (farmaceutické firmy) vyvoláva podozrenie</li><li>nízka vedecká gramotnosť – škola učí fakty, nie metódu</li><li>emócie a skúsenosť („mne to pomohlo“) silnejšie ako štatistika</li><li>sociálne siete a algoritmy, ktoré uprednostňujú senzácie</li><li>politizácia vedy (klíma, vakcíny)</li></ul>
      <p><b>Iracionalita</b> v súčasnosti: astrológia, ezoterika, homeopatia, „zázračné“ liečby, popieranie klimatickej zmeny, ploskozemci, odmietanie očkovania, pseudoveda (tvrdenia vydávajúce sa za vedecké bez overiteľných dôkazov). Paradox: žijeme v najtechnologickejšej dobe dejín, a predsa sa obraciame k mágii. Sociológovia (Max Weber – „odčarovanie sveta“) hovoria, že racionalita neuspokojuje všetky ľudské potreby – <b>potrebu zmyslu, istoty a príbehu</b>.</p>
      <div class="box tip"><b>Ako rozlíšiť vedu od pseudovedy:</b> Je tvrdenie publikované v recenzovanom časopise? Dá sa overiť a zopakovať? Hovorí odborník vo svojom odbore? Uvádzajú sa aj limity a neistoty? Predáva sa pritom nejaký produkt?</div>` },
    { h: 'Vzdelanie a veda: technológie a AI v škole', html: `
      <p><b>Ako technológie zmenili školstvo:</b> interaktívne tabule, e-learning, online kurzy (MOOC – Coursera, edX), digitálne učebnice, aplikácie na učenie jazykov, elektronická žiacka knižka (EduPage), vzdelávacie videá, simulácie, <b>dištančné vzdelávanie</b> počas pandémie (2020 – 2021) – ukázalo možnosti, ale aj <b>digitálnu priepasť</b> (deti bez počítača a internetu, najmä z marginalizovaných komunít) a straty vo vzdelávaní.</p>
      <p><b>Umelá inteligencia vo vzdelávaní:</b></p>
      <table class="tbl"><tr><th>Príležitosti</th><th>Riziká</th></tr>
      <tr><td>personalizované učenie a spätná väzba (AI tútor), pomoc pri vysvetľovaní, preklady, prístupnosť pre žiakov so špecifickými potrebami, úspora času učiteľov (príprava materiálov, hodnotenie), nástroj na rozvoj kritického myslenia (overovanie odpovedí AI)</td><td>podvádzanie a plagiátorstvo (eseje napísané AI), oslabenie vlastného myslenia a písania, nepresnosti („halucinácie“), závislosť od technológií, ochrana údajov, nerovný prístup, zjednodušené hodnotenie</td></tr></table>
      <p>Školy reagujú rôzne: zákazom, alebo <b>integráciou</b> – menia zadania (ústne obhajoby, písanie v triede, hodnotenie procesu, nie len výsledku) a učia <b>AI gramotnosť</b>. Mení sa aj úloha učiteľa: z „zdroja informácií“ na <b>sprievodcu a mentora</b>, ktorý učí informácie triediť, hodnotiť a používať.</p>` },
    { h: 'Moderné technológie v našom živote a zrýchľovanie', html: `
      <table class="tbl"><tr><th>Pozitíva</th><th>Negatíva</th></tr>
      <tr><td>prístup k informáciám a vzdelaniu, komunikácia na diaľku, medicína (diagnostika, telemedicína), úspora času (online bankovníctvo, e-government), práca z domu, inteligentné domácnosti, pomoc ľuďom so zdravotným postihnutím, zábava, tvorivosť</td><td>závislosť (smartfón, hry), sedavý spôsob života, narušený spánok, informačný pretlak, rozptýlenie pozornosti, kyberšikana, strata súkromia (zber dát, sledovanie), kybernetické útoky, podvody, deepfakes, nahradenie pracovných miest automatizáciou, digitálna priepasť, elektroodpad, energetická náročnosť dátových centier</td></tr></table>
      <p><b>Zrýchľovanie života:</b> nemecký sociológ <b>Hartmut Rosa</b> opisuje modernú spoločnosť ako spoločnosť <b>sociálneho zrýchľovania</b>: zrýchľuje sa technológia (doprava, komunikácia), spoločenské zmeny (práca, vzťahy, módne trendy) aj tempo života (stále viac činností za kratší čas). Paradox: technológie nám šetria čas, no my ho máme pocitovo menej. Dôsledky: stres, vyhorenie, pocit „nestíhania“, FOMO, povrchnosť, strata <b>rezonancie</b> (hlbokého vzťahu so svetom).</p>
      <p><b>Protipohyby:</b> <i>slow movement</i> (slow food, slow travel), <b>digitálny detox</b>, minimalizmus, vedomé používanie technológií (vypnuté notifikácie, offline zóny), právo „byť odpojený“ (right to disconnect) po pracovnej dobe, „hlúpe“ telefóny (dumbphones) u mladých.</p>
      <div class="box cmp">Porovnaj: Ukrajina je digitálnym lídrom v e-governmente (aplikácia <i>Dija</i> – doklady, služby, dokonca hlásenie pohybu nepriateľa); technológie (drony, Starlink) ako kľúčový faktor vo vojne.</div>` }
  ],
  vocab: [
    ['#Veda'], ['vedecký výskum', 'scientific research'], ['základný / aplikovaný výskum', 'basic / applied research'], ['vedec / výskumník', 'scientist / researcher'], ['vedecká metóda', 'scientific method'], ['hypotéza', 'hypothesis'], ['experiment / pokus', 'experiment'], ['overiteľný', 'verifiable'], ['vyvrátiť', 'to refute, disprove'], ['dôkaz', 'evidence, proof'], ['recenzné konanie', 'peer review'], ['vedecký časopis', 'scientific journal'], ['objav / objaviť', 'discovery / to discover'], ['vynález / vynálezca', 'invention / inventor'], ['patent', 'patent'], ['grant', 'grant'], ['financovanie vedy', 'science funding'], ['odliv mozgov', 'brain drain'], ['popularizácia vedy', 'popularisation of science'], ['akademická obec', 'academic community'],
    ['#Racionalita a iracionalita'], ['racionalita', 'rationality'], ['iracionalita', 'irrationality'], ['pseudoveda', 'pseudoscience'], ['ezoterika', 'esotericism'], ['povera', 'superstition'], ['alternatívna medicína', 'alternative medicine'], ['skepticizmus', 'scepticism'], ['dôvera vo vedu', 'trust in science'], ['vedecká gramotnosť', 'scientific literacy'], ['zaočkovanosť', 'vaccination rate'], ['popierač / popierať', 'denier / to deny'],
    ['#Technológie a vzdelávanie'], ['dištančné vzdelávanie', 'distance learning'], ['e-learning', 'e-learning'], ['digitálna priepasť', 'digital divide'], ['umelá inteligencia', 'artificial intelligence'], ['strojové učenie', 'machine learning'], ['jazykový model', 'language model'], ['plagiátorstvo', 'plagiarism'], ['halucinácia (AI)', 'AI hallucination'], ['personalizované učenie', 'personalised learning'], ['digitálne zručnosti', 'digital skills'],
    ['#Technológie a život'], ['smartfón', 'smartphone'], ['aplikácia', 'app'], ['notifikácia', 'notification'], ['závislosť od technológií', 'technology addiction'], ['súkromie', 'privacy'], ['osobné údaje', 'personal data'], ['kybernetický útok', 'cyberattack'], ['kyberšikana', 'cyberbullying'], ['automatizácia', 'automation'], ['zrýchľovanie', 'acceleration'], ['nestíhať', 'not to keep up, be short of time'], ['digitálny detox', 'digital detox'], ['byť stále online', 'to be always online'], ['elektroodpad', 'e-waste']
  ],
  phrases: [
    ['Výskumy ukazujú, že…', 'Research shows that…'], ['Vedecký konsenzus je jednoznačný.', 'The scientific consensus is clear.'], ['Korelácia neznamená príčinnú súvislosť.', 'Correlation does not imply causation.'], ['Z vedeckého hľadiska…', 'From a scientific point of view…'], ['Neexistuje na to dôkaz.', 'There is no evidence for that.'], ['Technológie sú dobrý sluha, ale zlý pán.', 'Technology is a good servant but a bad master.'], ['Čas sú peniaze.', 'Time is money.'], ['Žijeme v dobe, keď…', 'We live in an age when…'], ['Nevidieť si ani na špičku nosa (od práce).', 'Not to see beyond one’s nose (be swamped).'], ['Ponáhľaj sa pomaly.', 'Make haste slowly.'], ['Kto chce psa biť, palicu si nájde.', 'Give a dog a bad name… (anyone can find a pretext).'], ['Učenie je mučenie.', '(saying) Learning is torture.'], ['Opakovanie je matkou múdrosti.', 'Repetition is the mother of learning.']
  ],
  dialogues: [
    { title: 'Dialóg 1: Študenti a ChatGPT', people: { Ema: 'f', Filip: 'm' }, lines: [
      ['Filip', 'Seminárku som mal hotovú za hodinu. Zadal som tému umelej inteligencii a ona mi to napísala.', 'I had my seminar paper done in an hour. I gave the topic to the AI and it wrote it for me.'],
      ['Ema', 'A overil si si aspoň zdroje? Mne minule vymyslela knihu, ktorá neexistuje – aj s autorom a rokom vydania.', 'And did you at least check the sources? Last time it made up a book for me that doesn’t exist – with an author and year of publication.'],
      ['Filip', 'Hm, to nie. A myslíš, že to profesor zistí?', 'Hmm, no. And do you think the professor will find out?'],
      ['Ema', 'Na obhajobe sa ťa spýta, prečo si to tvrdil. A ty nebudeš vedieť odpovedať. Navyše – načo študuješ, keď myslieť nechávaš stroju?', 'At the defence he’ll ask you why you claimed it. And you won’t be able to answer. Besides – why are you studying if you leave thinking to a machine?'],
      ['Filip', 'Dobre, uznávam. Ale ako pomocník je to super – vysvetlí mi, čo nechápem, a opraví gramatiku.', 'OK, I admit it. But as an assistant it’s great – it explains what I don’t understand and corrects grammar.'],
      ['Ema', 'S tým súhlasím. Ako tútor áno, ako náhrada vlastnej hlavy nie.', 'I agree with that. As a tutor yes, as a replacement for your own brain no.']
    ] },
    { title: 'Dialóg 2: Mama verí bylinkám', people: { Mama: 'f', Syn: 'm' }, lines: [
      ['Mama', 'Na internete píšu, že tento čaj lieči aj vysoký tlak. Prestanem brať tie tabletky, sú len chémia.', 'They write on the internet that this tea cures high blood pressure too. I’ll stop taking those pills, they’re just chemicals.'],
      ['Syn', 'Mami, prosím ťa, nerob to. Kto to píše? Lekár, alebo predajca toho čaju?', 'Mum, please don’t. Who writes that? A doctor or the seller of that tea?'],
      ['Mama', 'Je tam veľa ľudí, ktorým to pomohlo.', 'There are lots of people it helped.'],
      ['Syn', 'Lenže to sú len príbehy, nie dôkaz. Lieky prešli klinickými skúškami na tisícoch ľudí. A aj čaj je „chémia“ – všetko je chémia.', 'But those are just stories, not evidence. The medicines went through clinical trials on thousands of people. And tea is “chemicals” too – everything is chemistry.'],
      ['Mama', 'No dobre, ale môžem piť aj ten čaj?', 'All right, but can I drink the tea as well?'],
      ['Syn', 'Pokojne – ako doplnok, nie namiesto liekov. A spýtaj sa na to lekárky.', 'Sure – as a supplement, not instead of the medication. And ask the doctor about it.']
    ] }
  ],
  listening: [
    { title: 'Portrét: Jozef Murgaš – kňaz, ktorý vysielal bez drôtov', voice: 'm', text: 'Jozef Murgaš sa narodil v roku 1864 v Tajove pri Banskej Bystrici. Pôvodne chcel byť maliarom, no stal sa katolíckym kňazom. V roku 1896 odišiel k slovenským vysťahovalcom do Spojených štátov, do mesta Wilkes-Barre v Pensylvánii.\nPopri duchovnej službe sa venoval pokusom s elektrinou a v roku 1904 získal americké patenty na zariadenie na bezdrôtovú telegrafiu, takzvaný tónový systém. V roku 1905 uskutočnil úspešný prenos správy na vzdialenosť asi tridsať kilometrov. Murgaš sa angažoval aj v národnom živote – podporoval vznik Česko-Slovenska a podpísal Pittsburskú dohodu v roku 1918. Zomrel v roku 1929 v Spojených štátoch.',
      q: [
        ['Kde sa Murgaš narodil?', ['v Banskej Štiavnici', 'v Tajove', 'v Martine', 'v Bratislave'], 1],
        ['Čím chcel byť pôvodne?', ['lekárom', 'maliarom', 'inžinierom', 'učiteľom'], 1],
        ['V ktorom roku získal patenty?', ['1896', '1904', '1918', '1929'], 1],
        ['Na akú vzdialenosť preniesol správu v roku 1905?', ['3 km', 'asi 30 km', '300 km', 'cez oceán'], 1],
        ['Ktorý dokument podpísal?', ['Martinskú deklaráciu', 'Pittsburskú dohodu', 'Memorandum', 'Clevelandskú dohodu'], 1]
      ] }
  ],
  reading: [
    { title: 'Text: Prečo nám nikdy nestačí čas', text: `<p>Pračka, umývačka riadu, auto, internetové bankovníctvo, nákupy jedným klikom. Každá z týchto vymožeností nám mala ušetriť čas. Teoreticky by sme ho dnes mali mať viac ako ktorákoľvek generácia pred nami. Prečo sa teda väčšina z nás cíti neustále v časovej tiesni?</p>
      <p>Nemecký sociológ Hartmut Rosa vysvetľuje tento paradox jednoducho: <b>technológie zrýchľujú jednotlivé činnosti, ale počet činností rastie ešte rýchlejšie</b>. Kým list sa kedysi písal hodinu a odoslali sme ho raz za týždeň, e-mail napíšeme za tri minúty – ale denne ich pošleme tridsať. Ušetrený čas sa nemení na voľno, ale na ďalšie úlohy.</p>
      <p>Rosa tvrdí, že problémom nie je rýchlosť samotná, ale strata <b>rezonancie</b> – schopnosti nadviazať so svetom hlboký vzťah, pri ktorom nás niečo „osloví“ a my na to odpovieme. Rezonanciu zažívame pri rozhovore s blízkym, pri hudbe či v prírode. Tú však nemožno urýchliť ani naplánovať. Riešením preto nie je ešte efektívnejší diár, ale vedomé vytváranie priestorov, kde nič „nestíhame“.</p>`,
      q: [
        ['Aký paradox text opisuje?', ['technológie sú drahé', 'máme vymoženosti šetriace čas, no cítime jeho nedostatok', 'ľudia nepoužívajú technológie', 'čas plynie pomalšie'], 1],
        ['Ako Rosa paradox vysvetľuje?', ['ľudia sú leniví', 'počet činností rastie rýchlejšie, ako sa zrýchľujú', 'technológie nefungujú', 'pracujeme menej'], 1],
        ['Na čo slúži príklad listu a e-mailu?', ['ilustruje rast počtu činností', 'kritizuje poštu', 'chváli e-mail', 'opisuje históriu'], 0],
        ['Čo je rezonancia podľa Rosu?', ['rýchlosť internetu', 'hlboký vzťah so svetom, keď nás niečo osloví', 'hluk', 'efektivita'], 1],
        ['Aké riešenie text navrhuje?', ['efektívnejší diár', 'vytvárať priestory, kde nič nestíhame', 'viac technológií', 'pracovať v noci'], 1]
      ] }
  ],
  speaking: [
    ['Prečo je veda dôležitá a prečo by sme jej mali dôverovať?', 'Veda je podľa mňa najspoľahlivejší spôsob, ako poznávať svet, pretože stojí na <b>overiteľných dôkazoch</b>, nie na autorite či viere. Vďaka nej máme vakcíny, antibiotiká, elektrinu aj internet. Dôverovať jej môžeme nie preto, že vedci sú neomylní, ale preto, že veda má <b>samoopravný mechanizmus</b>: hypotézy sa testujú, výsledky recenzujú a opakujú, a ak sa ukáže chyba, veda svoj názor zmení. To, čo niektorí ľudia vnímajú ako slabosť – „vedci menia odporúčania“ –, je v skutočnosti jej najväčšia sila.'],
    ['Aké je postavenie vedy a vedcov na Slovensku?', 'Slovenská veda je <b>podfinancovaná</b> – do výskumu ide okolo 1 % HDP, menej ako je priemer EÚ. Mladí vedci majú nízke platy a neisté zmluvy, preto mnohí odchádzajú do zahraničia. Aj spoločenská prestíž vedy je zmiešaná: ľudia si vedcov vážia, ale veľká časť populácie zároveň verí konšpiráciám. Pritom má Slovensko bohatú vedeckú tradíciu – od Kempelena cez Murgaša, Stodolu a Štefánika až po súčasné úspechy, napríklad satelity skCUBE a GRBAlpha.'],
    ['Prečo sa v modernej spoločnosti šíri iracionalita?', 'Je to paradox – žijeme v ére technológií, a predsa mnohí veria astrológii, zázračným liekom či konšpiráciám. Príčin vidím viac: veda je <b>zložitá</b> a neponúka jednoduché odpovede, ľudia nedôverujú inštitúciám, sociálne siete šíria senzácie a škola učí skôr fakty než <b>vedecké myslenie</b>. Okrem toho racionalita nenapĺňa všetky ľudské potreby – potrebu zmyslu, istoty a príbehu. Riešením je kvalitnejšie vzdelávanie a lepšia komunikácia vedy s verejnosťou.'],
    ['Ako zmenili technológie a umelá inteligencia vzdelávanie?', 'Technológie sprístupnili vzdelanie takmer každému – online kurzy, digitálne knižnice, aplikácie. Pandémia ukázala, že škola môže fungovať aj dištančne, no zároveň odhalila <b>digitálnu priepasť</b>. <b>Umelá inteligencia</b> prináša personalizované učenie a pomoc s vysvetľovaním, ale aj riziko podvádzania a oslabenia vlastného myslenia. Myslím si, že AI by sa nemala zakazovať, ale školy by mali učiť, ako ju používať kriticky, a meniť spôsob hodnotenia – viac ústnych prejavov, projektov a hodnotenia procesu.'],
    ['Zrýchľujú technológie náš život? Ako sa tomu brániť?', 'Áno. Technológie síce zrýchľujú jednotlivé činnosti, ale robíme ich čoraz viac, a tak máme <b>pocit, že nestíhame</b> – sociológ Hartmut Rosa hovorí o sociálnom zrýchľovaní. Sme neustále dostupní, zahltení notifikáciami a informáciami, čo vedie k stresu a vyhoreniu. Osobne sa bránim tak, že mám <b>vypnuté notifikácie</b>, večer odkladám telefón a cez víkend chodím do prírody. Myslím si, že technológie sú dobrý sluha, ale zlý pán.']
  ],
  roleplay: [
    { title: 'Debata v zborovni: zakázať mobily v škole?', a: 'Ste riaditeľ(ka): zákaz zlepší pozornosť a vzťahy medzi žiakmi.', b: 'Ste učiteľ(ka) informatiky: mobil je nástroj, treba učiť zodpovedné používanie.' },
    { title: 'Rozhovor s babkou o internetovom bankovníctve', a: 'Vysvetlite starej mame výhody a bezpečnostné pravidlá internetového bankovníctva.', b: 'Ste stará mama: bojíte sa podvodníkov, nedôverujete technike.' }
  ],
  writing: [
    { task: 'Esej: <i>Umelá inteligencia v škole – pomocník, alebo hrozba pre vzdelávanie?</i>', min: 230, max: 260, time: '35 min',
      model: `Keď sa pred niekoľkými rokmi objavili prvé verejne dostupné jazykové modely, mnohí učitelia zbledli. Zrazu mohol ktorýkoľvek žiak za pár sekúnd získať hotovú slohovú prácu. Je teda umelá inteligencia koncom vzdelávania, ako ho poznáme, alebo jeho novou šancou?

Obavy nie sú neopodstatnené. Ak žiak prenechá písanie stroju, neučí sa formulovať myšlienky, argumentovať ani hľadať zdroje. Jazykové modely navyše často uvádzajú nepresné či úplne vymyslené informácie. Bez schopnosti overovať ich hrozí, že sa naučíme dôverovať niečomu, čomu nerozumieme.

Na druhej strane, umelá inteligencia môže byť výborným tútorom. Žiakovi, ktorý nerozumie matematike, vysvetlí postup trpezlivo aj desiatykrát, študentovi jazyka opraví chyby a ponúkne cvičenia na mieru. Učiteľom môže ušetriť čas pri príprave materiálov, ktorý potom venujú žiakom.

Zákaz podľa mňa nie je riešením – rovnako ako nebol riešením zákaz kalkulačiek. Školy by mali zmeniť spôsob hodnotenia: viac písať v triede, obhajovať práce ústne a hodnotiť aj proces, nielen výsledok. Predovšetkým by mali učiť AI gramotnosť – ako sa správne pýtať, ako overovať odpovede a kde sú hranice technológie.

Umelá inteligencia teda nie je ani spasiteľom, ani hrobárom vzdelávania. Je to mocný nástroj, ktorý zosilní to, čo už máme: zvedavého žiaka urobí ešte zvedavejším, lenivého ešte lenivejším. O výsledku rozhodne to, ako ho budeme učiť používať.` },
    { task: 'Administratívny text: <b>e-mail vyučujúcemu</b> – ospravedlnenie z neúčasti a žiadosť o náhradný termín testu.', min: 40, max: 70, time: '10 min',
      model: `Vážený pán docent,

ospravedlňujem sa za neúčasť na zápočtovom teste 12. novembra. Pre náhle ochorenie som bola práceneschopná, potvrdenie od lekára prikladám. Chcela by som Vás poprosiť o možnosť napísať test v náhradnom termíne, ktorý Vám bude vyhovovať.

Ďakujem za pochopenie.

S úctou
Mariia Shevchenko` }
  ],
  errors: [
    ['Vedci zistili, že táto metóda je efektívnejšia ako tá predošlá.', 'Vedci zistili, že táto metóda je účinnejšia ako predchádzajúca.', 'efektívny = hospodárny (pomer výsledku a nákladov), účinný = má účinok; „predošlý“ je knižné – lepšie „predchádzajúci“.'],
    ['Technológie nám ušetrujú veľa času.', 'Technológie nám šetria veľa času.', 'Nedokonavé sloveso: šetriť (ušetriť – dokonavé).'],
    ['Výskum potvrdil, že mobily negatívne ovplyvňujú spánok.', 'Výskum potvrdil, že mobily negatívne ovplyvňujú spánok.', 'Veta je správna.'],
    ['Študenti by nemali zneužívať umelú inteligenciu na písanie esejí.', 'Študenti by nemali zneužívať umelú inteligenciu na písanie esejí.', 'Veta je správna.'],
    ['Slovensko investuje do vedy menej, ako je priemer EÚ.', 'Slovensko investuje do vedy menej, ako je priemer EÚ.', 'Veta je správna: pred „ako“, ktoré uvádza vetu s prísudkom (je), sa čiarka píše.'],
    ['Ľudia veria na horoskopy viac ako vedcom.', 'Ľudia veria horoskopom viac ako vedcom.', 'veriť komu/čomu (D): veriť horoskopom; „veriť na“ (strašidlá) = veriť v existenciu.'],
    ['Murgaš vynašiel bezdrôtový telegraf v roku 1904 v Amerike.', 'Murgaš získal v roku 1904 v Amerike patent na zariadenie na bezdrôtovú telegrafiu.', 'Vecná presnosť: patent, nie „vynájdenie“ telegrafie (Marconi, Tesla a i. pracovali súbežne).'],
    ['Na dištančnom vzdelávaní sa ukázalo, že veľa detí nemá počítač.', 'Pri dištančnom vzdelávaní sa ukázalo, že veľa detí nemá počítač.', 'Predložka: pri (v priebehu, v súvislosti s).']
  ],
  translate: [
    ['Correlation does not imply causation.', 'Korelácia neznamená príčinnú súvislosť.'],
    ['Slovakia spends about one per cent of GDP on research.', 'Slovensko vynakladá na výskum asi jedno percento HDP.'],
    ['Many young scientists leave abroad.', 'Mnoho mladých vedcov odchádza do zahraničia.'],
    ['Technology is a good servant but a bad master.', 'Technológie sú dobrý sluha, ale zlý pán.'],
    ['AI sometimes makes up sources.', 'Umelá inteligencia si niekedy vymýšľa zdroje.'],
    ['I always feel I don’t have enough time.', 'Stále mám pocit, že nestíham.'],
    ['There is no evidence for that.', 'Neexistuje na to dôkaz.']
  ],
  fill: [
    ['Ľudia veria ___ (horoskopy).', 'horoskopom', 'veriť čomu'],
    ['Murgaš získal patenty v roku ___.', '1904', ''],
    ['Banič si patentoval ___.', 'padák', ''],
    ['Kempelen zostrojil ___ stroj.', 'hovoriaci', ''],
    ['Prvým slovenským astronautom bol Ivan ___.', 'Bella', ''],
    ['Opakovanie je matkou ___.', 'múdrosti', 'príslovie'],
    ['Technológie sú dobrý sluha, ale zlý ___.', 'pán', ''],
    ['Vedecké tvrdenie musí byť ___ (možné vyvrátiť) – Popper.', 'falzifikovateľné', ''],
    ['Výdavky na vedu na Slovensku sú okolo ___ % HDP.', '1|jedného|jedno', ''],
    ['Štefánik mal observatórium aj na ___ Blancu.', 'Mont', '']
  ],
  quiz: [
    ['Falzifikovateľnosť ako kritérium vedeckosti zaviedol:', ['Karl Popper', 'Max Weber', 'Isaac Newton', 'Hartmut Rosa'], 0],
    ['Recenzné konanie (peer review) znamená:', ['posúdenie práce inými odborníkmi pred publikovaním', 'kritiku v médiách', 'hodnotenie študentov', 'patentové konanie'], 0],
    ['Jozef Murgaš sa venoval:', ['padáku', 'bezdrôtovej telegrafii', 'turbínam', 'fotografii'], 1],
    ['Aurel Stodola je známy výskumom:', ['parných a plynových turbín', 'jaskýň', 'jazyka', 'vakcín'], 0],
    ['Petzval sa zaslúžil o:', ['fotografickú optiku', 'dynamo', 'vrtuľník', 'padák'], 0],
    ['„Sociálne zrýchľovanie“ je koncept sociológa:', ['Hartmuta Rosu', 'Karla Marxa', 'Émila Durkheima', 'Zygmunta Baumana'], 0],
    ['Digitálna priepasť je:', ['nerovný prístup k technológiám', 'chyba v programe', 'kybernetický útok', 'nový telefón'], 0],
    ['Pseudoveda:', ['je overená vedeckými metódami', 'vydáva sa za vedu bez overiteľných dôkazov', 'je základný výskum', 'je filozofia'], 1],
    ['Správne: „veriť ___“', ['na horoskopy', 'horoskopom', 'v horoskopoch', 'o horoskopoch'], 1],
    ['Prvý slovenský satelit:', ['GRBAlpha', 'skCUBE', 'Sputnik', 'Magion'], 1, 'skCUBE bol vypustený v roku 2017.']
  ],
  summary: ['Veda: prírodné, formálne, technické, spoločenské, humanitné; základný vs. aplikovaný výskum; metóda – hypotéza, experiment, peer review, replikácia; falzifikovateľnosť (Popper).', 'SK veda: ~1 % HDP (EÚ > 2 %), brain drain; SAV, APVV, VEGA; Kempelen, Hell, Jedlík, Petzval, Murgaš, Stodola, Štefánik, Banič, Bahýľ; Bella, skCUBE.', 'Nedôvera: zložitosť, menlivé odporúčania, peniaze, nízka gramotnosť, siete, politizácia; iracionalita – ezoterika, pseudoveda; Weber – odčarovanie sveta.', 'Školstvo: e-learning, dištančné vzdelávanie, digitálna priepasť; AI – tútor vs. podvádzanie, halucinácie; nové hodnotenie, AI gramotnosť.', 'Technológie: pozitíva/negatíva; zrýchľovanie (Rosa) – strata rezonancie; slow movement, digitálny detox, right to disconnect.', 'Pasce: veriť komu (nie „na“), šetriť (nie ušetrovať), účinný vs. efektívny.']
});
