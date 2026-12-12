/* Gli altri continenti, sbloccabili nel gioco avanzato.
   Set iniziale di capitali: la struttura permette di aggiungerne altre con G.addCountry. */

/* ───────────────────────── ASIA ───────────────────────── */
G.addCountry({
  id: 'JP', nome: 'Giappone', cap: 'Tokyo', capW: 'Tokyo', cont: 'AS', lat: 35.6762, lon: 139.6503,
  lingue: ['ja'], ingl: 1, valuta: 'Yen', ue: false,
  visto: { c: 400, min: 1800, n: 'visto di lavoro' },
  sal: 2060, affitto: 960, vita: 555,
  luoghi: [
    { n: 'Tempio Sensō-ji', w: 'Sensō-ji', c: 5,
      d: 'Il tempio buddista più antico di Tokyo, ad Asakusa, fondato secondo la tradizione nel 628; si entra dalla porta Kaminarimon con la grande lanterna rossa.',
      f: 'All’ingresso si pescano gli omikuji, foglietti con la propria fortuna: se è cattiva, si lega al tempio.' },
    { n: 'Incrocio di Shibuya', w: 'Shibuya', c: 5,
      d: 'L’incrocio pedonale più famoso del mondo: a ogni verde lo attraversano migliaia di persone in tutte le direzioni.',
      f: 'Accanto c’è la statua di Hachikō, il cane che aspettò il padrone alla stazione per quasi dieci anni.' },
    { n: 'Santuario Meiji', w: 'Santuario Meiji', c: 3,
      d: 'Santuario shintoista dedicato all’imperatore Meiji, immerso in una foresta di circa 100.000 alberi donati da tutto il Giappone.',
      f: 'Il grande torii all’ingresso è fatto di cipresso di oltre 1.500 anni.' },
    { n: 'Tokyo Skytree', w: 'Tokyo Skytree', c: 22,
      d: 'Torre di trasmissione alta 634 metri, la più alta del mondo, con due osservatori panoramici.',
      f: 'L’altezza 6-3-4 si legge «mu-sa-shi», l’antico nome della regione di Tokyo.' },
    { n: 'Monte Fuji', w: 'Monte Fuji', c: 45, o: 1,
      d: 'Il vulcano sacro alto 3.776 metri, visibile da Tokyo nelle giornate limpide; patrimonio UNESCO come luogo culturale.',
      f: 'La stagione ufficiale di scalata dura solo da luglio a inizio settembre.' }
  ],
  ricette: [
    { n: 'Onigiri', d: 'Triangoli di riso con un ripieno al centro, il pranzo al sacco giapponese.',
      i: ['Riso giapponese', 'Alga nori', 'Sale', 'Umeboshi (prugna salata)', 'Salmone grigliato'],
      t: ['Riso basmati', 'Mozzarella', 'Pomodoro'],
      p: ['Cuoci il riso giapponese e lascialo intiepidire',
        'Bagna le mani in acqua salata',
        'Forma un triangolo di riso con al centro umeboshi o salmone',
        'Avvolgilo con una striscia di alga nori'] },
    { n: 'Zuppa di miso', d: 'Il brodo che accompagna quasi ogni pasto giapponese.',
      i: ['Dashi (brodo di alghe e bonito)', 'Miso', 'Tofu', 'Alga wakame', 'Cipollotto'],
      t: ['Panna', 'Pomodoro', 'Parmigiano'],
      p: ['Prepara il dashi con alga kombu e fiocchi di bonito',
        'Aggiungi tofu a cubetti e wakame',
        'Spegni il fuoco e sciogli il miso nel brodo, senza farlo bollire',
        'Servi con cipollotto tritato'] }
  ],
  musica: { n: 'Koto', s: 'Cetra a 13 corde',
    d: 'Lunga cetra con ponticelli mobili, arrivata dalla Cina più di mille anni fa; usa scale pentatoniche come la hirajōshi.',
    sc: [0, 2, 3, 7, 8], tb: 'triangle' },
  festa: { m: 4, n: 'Hanami', d: 'La contemplazione dei ciliegi in fiore: picnic sotto gli alberi del parco Ueno e lungo i canali.' }
});

G.addCountry({
  id: 'KR', nome: 'Corea del Sud', cap: 'Seul', capW: 'Seul', cont: 'AS', lat: 37.5665, lon: 126.9780,
  lingue: ['ko'], ingl: 1, valuta: 'Won sudcoreano', ue: false,
  visto: { c: 400, min: 1800, n: 'visto di lavoro' },
  sal: 2430, affitto: 715, vita: 700,
  luoghi: [
    { n: 'Palazzo Gyeongbokgung', w: 'Gyeongbokgung', c: 3,
      d: 'Il più grande dei cinque palazzi reali della dinastia Joseon, costruito nel 1395 e ricostruito più volte.',
      f: 'Chi indossa l’hanbok, l’abito tradizionale, entra gratis.' },
    { n: 'Bukchon Hanok', w: 'Bukchon', c: 3,
      d: 'Quartiere di case tradizionali hanok con tetti di tegole, tra i palazzi Gyeongbokgung e Changdeokgung.',
      f: 'È abitato: per rispetto dei residenti ci sono orari di visita e zone di silenzio.' },
    { n: 'N Seoul Tower', w: 'Seoul Tower', c: 20,
      d: 'Torre panoramica sul monte Namsan, al centro esatto della città.',
      f: 'Sulle sue ringhiere le coppie appendono migliaia di «lucchetti dell’amore».' },
    { n: 'Changdeokgung', w: 'Changdeokgung', c: 5,
      d: 'Palazzo reale patrimonio UNESCO, famoso per il Giardino Segreto (Huwon) dove i re si ritiravano a meditare.',
      f: 'Fu la residenza preferita da molti sovrani Joseon.' },
    { n: 'Zona demilitarizzata', w: 'Zona demilitarizzata coreana', c: 60, o: 1,
      d: 'La fascia larga circa 4 km che separa le due Coree dal 1953: si visitano osservatori e tunnel scavati dal Nord.',
      f: 'Nella DMZ, quasi intatta da settant’anni, vivono specie rare come la gru della Manciuria.' }
  ],
  ricette: [
    { n: 'Bibimbap', d: 'Riso «mescolato» con verdure, carne, uovo e salsa piccante.',
      i: ['Riso', 'Spinaci', 'Carote', 'Germogli di soia', 'Manzo', 'Uovo', 'Gochujang', 'Olio di sesamo'],
      t: ['Formaggio', 'Pomodoro', 'Panna'],
      p: ['Salta separatamente le verdure con olio di sesamo',
        'Cuoci il manzo marinato',
        'Disponi tutto a raggiera sul riso caldo, con un uovo al centro',
        'Aggiungi il gochujang e mescola energicamente'] },
    { n: 'Kimchi', d: 'Cavolo fermentato e piccante: la sua preparazione collettiva, il kimjang, è patrimonio UNESCO.',
      i: ['Cavolo cinese', 'Sale grosso', 'Peperoncino coreano (gochugaru)', 'Aglio', 'Zenzero', 'Salsa di pesce', 'Cipollotto', 'Ravanello daikon'],
      t: ['Aceto balsamico', 'Burro', 'Zucchero a velo'],
      p: ['Sala il cavolo e lascialo riposare alcune ore',
        'Prepara una pasta con gochugaru, aglio, zenzero e salsa di pesce',
        'Spalma la pasta tra le foglie insieme a daikon e cipollotto',
        'Lascia fermentare in barattolo'] }
  ],
  musica: { n: 'Pansori', s: 'Voce e tamburo buk',
    d: 'Un cantante racconta una storia epica accompagnato solo da un tamburo, anche per ore; patrimonio UNESCO.',
    sc: [0, 2, 5, 7, 9], tb: 'triangle' },
  festa: { m: 9, n: 'Chuseok', d: 'La festa del raccolto d’autunno: si torna in famiglia e si preparano i songpyeon, dolcetti di riso a mezzaluna.' }
});

G.addCountry({
  id: 'CN', nome: 'Cina', cap: 'Pechino', capW: 'Pechino', cont: 'AS', lat: 39.9042, lon: 116.4074,
  lingue: ['zh'], ingl: 0, valuta: 'Renminbi (yuan)', ue: false,
  visto: { c: 500, min: 1500, n: 'visto di lavoro' },
  sal: 1465, affitto: 790, vita: 390,
  luoghi: [
    { n: 'Città Proibita', w: 'Città Proibita', c: 8,
      d: 'Il palazzo imperiale delle dinastie Ming e Qing dal 1420 al 1912, con circa 980 edifici.',
      f: 'Le statue degli animali sui tetti indicano il rango dell’edificio: più sono, più è importante.' },
    { n: 'Tempio del Cielo', w: 'Tempio del Cielo', c: 5,
      d: 'Qui gli imperatori pregavano per un buon raccolto; la Sala della Preghiera è costruita in legno senza chiodi.',
      f: 'Nel parco gli anziani si ritrovano ogni mattina per tai chi, canto e giochi di carte.' },
    { n: 'Palazzo d’Estate', w: 'Palazzo d\'Estate (Pechino)', c: 8,
      d: 'Giardino imperiale sul lago Kunming, con il Lungo Corridoio dipinto con migliaia di scene.',
      f: 'Il celebre battello di marmo non galleggia: è una struttura in pietra sul lago.' },
    { n: 'Grande Muraglia a Mutianyu', w: 'Grande muraglia cinese', c: 30, o: 1,
      d: 'Il tratto di Mutianyu, restaurato e circondato da boschi, è uno dei più suggestivi vicino a Pechino.',
      f: 'Non è vero che la Muraglia si veda a occhio nudo dallo spazio: è troppo stretta.' }
  ],
  ricette: [
    { n: 'Jiaozi', d: 'I ravioli del Capodanno cinese: si dice che la loro forma ricordi gli antichi lingotti d’argento.',
      i: ['Farina', 'Carne di maiale macinata', 'Cavolo cinese', 'Zenzero', 'Cipollotto', 'Salsa di soia', 'Olio di sesamo'],
      t: ['Parmigiano', 'Ricotta', 'Basilico'],
      p: ['Impasta farina e acqua e lascia riposare',
        'Mescola carne, cavolo tritato, zenzero, cipollotto, soia e olio di sesamo',
        'Stendi dischi sottili, farciscili e chiudili a mezzaluna con le pieghe',
        'Lessali o cuocili al vapore'] },
    { n: 'Zhajiangmian', d: 'Tagliatelle con salsa di soia fermentata e maiale, un classico di Pechino.',
      i: ['Tagliatelle di grano', 'Maiale macinato', 'Pasta di soia fermentata', 'Cetriolo', 'Cipollotto', 'Zenzero'],
      t: ['Pomodoro', 'Parmigiano', 'Basilico'],
      p: ['Rosola il maiale con zenzero e cipollotto',
        'Aggiungi la pasta di soia fermentata e cuoci lentamente',
        'Lessa le tagliatelle',
        'Servi con la salsa e cetriolo a julienne'] }
  ],
  musica: { n: 'Opera di Pechino', s: 'Violino jinghu e percussioni',
    d: 'Teatro musicale nato alla fine del Settecento che unisce canto, recitazione, acrobazie e trucco dipinto; patrimonio UNESCO dal 2010.',
    sc: [0, 2, 4, 7, 9], tb: 'square' },
  festa: { m: 2, n: 'Capodanno cinese', d: 'La Festa di Primavera: ravioli, buste rosse con denaro, danze del drago e fuochi d’artificio.' }
});

G.addCountry({
  id: 'IN', nome: 'India', cap: 'Nuova Delhi', capW: 'Nuova Delhi', cont: 'AS', lat: 28.6139, lon: 77.2090,
  lingue: ['en', 'hi'], tandem: 'hi', ingl: 2, valuta: 'Rupia indiana', ue: false,
  visto: { c: 300, min: 1000, n: 'visto di lavoro' },
  sal: 795, affitto: 215, vita: 235,
  luoghi: [
    { n: 'Qutb Minar', w: 'Qutb Minar', c: 5,
      d: 'Minareto in arenaria rossa alto 73 metri, iniziato nel 1199: il più alto minareto in mattoni del mondo.',
      f: 'Nel complesso c’è una colonna di ferro di circa 1.600 anni che non arrugginisce.' },
    { n: 'Tomba di Humayun', w: 'Tomba di Humayun', c: 5,
      d: 'Mausoleo moghul del 1570, il primo grande giardino-tomba dell’India e modello del Taj Mahal; patrimonio UNESCO.',
      f: 'Fu fatta costruire dalla vedova dell’imperatore, Bega Begum.' },
    { n: 'Forte Rosso', w: 'Forte rosso', c: 5,
      d: 'La residenza degli imperatori moghul dal 1648, in arenaria rossa.',
      f: 'Ogni 15 agosto, festa dell’indipendenza, il primo ministro parla alla nazione dalle sue mura.' },
    { n: 'Taj Mahal', w: 'Taj Mahal', c: 30, o: 1,
      d: 'Il mausoleo di marmo bianco di Agra, fatto costruire dall’imperatore Shah Jahan per la moglie Mumtaz Mahal.',
      f: 'Il marmo cambia colore durante il giorno: rosato all’alba, bianco a mezzogiorno, dorato al tramonto.' }
  ],
  ricette: [
    { n: 'Butter chicken', d: 'Pollo in salsa di pomodoro, burro e panna, nato a Delhi negli anni Cinquanta.',
      i: ['Pollo', 'Yogurt', 'Garam masala', 'Pomodori', 'Burro', 'Panna', 'Zenzero', 'Aglio'],
      t: ['Mozzarella', 'Origano', 'Vino bianco'],
      p: ['Marina il pollo nello yogurt con le spezie',
        'Cuocilo in forno o nel tandoor',
        'Prepara la salsa con pomodori, burro, zenzero e aglio e aggiungi la panna',
        'Unisci il pollo e servi con naan o riso basmati'] },
    { n: 'Dal tadka', d: 'Lenticchie gialle insaporite all’ultimo con un soffritto bollente di spezie.',
      i: ['Lenticchie gialle', 'Curcuma', 'Cumino', 'Aglio', 'Peperoncino', 'Ghee', 'Cipolla', 'Coriandolo'],
      t: ['Parmigiano', 'Panna', 'Pancetta'],
      p: ['Lessa le lenticchie con curcuma e sale',
        'Scalda il ghee e friggi cumino, aglio e peperoncino (tadka)',
        'Versa il soffritto bollente sulle lenticchie',
        'Completa con coriandolo fresco'] }
  ],
  musica: { n: 'Musica classica hindustani', s: 'Sitar e tabla',
    d: 'Si basa sui raga, strutture melodiche legate a momenti del giorno e a stati d’animo; Ravi Shankar la fece conoscere in tutto il mondo.',
    sc: [0, 1, 4, 5, 7, 8, 11], tb: 'sawtooth' },
  festa: { m: 10, n: 'Diwali', d: 'La festa delle luci: lampade a olio, disegni colorati (rangoli) e dolci per la vittoria della luce sulle tenebre.' }
});

G.addCountry({
  id: 'TH', nome: 'Thailandia', cap: 'Bangkok', capW: 'Bangkok', cont: 'AS', lat: 13.7563, lon: 100.5018,
  lingue: ['th'], ingl: 1, valuta: 'Baht', ue: false,
  visto: { c: 350, min: 1000, n: 'visto di lavoro' },
  sal: 600, affitto: 530, vita: 425,
  luoghi: [
    { n: 'Grand Palace e Buddha di Smeraldo', w: 'Grande palazzo reale', c: 15,
      d: 'Residenza dei re del Siam dal 1782, con il tempio Wat Phra Kaew che custodisce il venerato Buddha di Smeraldo.',
      f: 'Il re in persona cambia l’abito della statua a ogni stagione.' },
    { n: 'Wat Arun', w: 'Wat Arun', c: 3,
      d: 'Il «Tempio dell’Alba» sul fiume Chao Phraya, rivestito di frammenti di porcellana cinese colorata.',
      f: 'È stampato sulla moneta da 10 baht.' },
    { n: 'Wat Pho', w: 'Wat Pho', c: 8,
      d: 'Ospita il Buddha sdraiato lungo 46 metri ed è considerato la culla del massaggio thailandese.',
      f: 'Le piante dei piedi della statua sono intarsiate di madreperla.' },
    { n: 'Ayutthaya', w: 'Ayutthaya', c: 15, o: 1,
      d: 'L’antica capitale del Siam, distrutta nel 1767: oggi è un parco archeologico patrimonio UNESCO.',
      f: 'Famosissima la testa di Buddha avvolta dalle radici di un albero di fico.' }
  ],
  ricette: [
    { n: 'Pad thai', d: 'Spaghetti di riso saltati al tamarindo, diventati piatto nazionale negli anni Trenta.',
      i: ['Spaghetti di riso', 'Gamberi', 'Tofu', 'Uova', 'Germogli di soia', 'Arachidi', 'Pasta di tamarindo', 'Salsa di pesce'],
      t: ['Panna', 'Parmigiano', 'Ketchup'],
      p: ['Ammolla gli spaghetti di riso',
        'Salta nel wok gamberi e tofu, poi strapazza le uova',
        'Aggiungi spaghetti, tamarindo, salsa di pesce e zucchero di palma',
        'Completa con germogli di soia, arachidi tritate e lime'] },
    { n: 'Tom yum kung', d: 'Zuppa piccante e acidula di gamberi; patrimonio UNESCO dal 2024.',
      i: ['Gamberi', 'Citronella', 'Galanga', 'Foglie di lime kaffir', 'Peperoncino', 'Salsa di pesce', 'Lime', 'Funghi'],
      t: ['Panna', 'Parmigiano', 'Basilico genovese'],
      p: ['Porta a bollore il brodo con citronella, galanga e foglie di lime',
        'Aggiungi funghi e peperoncino',
        'Unisci i gamberi e cuoci pochi minuti',
        'Spegni e condisci con salsa di pesce e succo di lime'] }
  ],
  musica: { n: 'Piphat', s: 'Ranat ek (xilofono) e gong',
    d: 'Ensemble di percussioni e fiati con xilofoni e gong circolari, che accompagna cerimonie, teatro e danze.',
    sc: [0, 2, 4, 7, 9], tb: 'triangle' },
  festa: { m: 4, n: 'Songkran', d: 'Il capodanno thailandese diventa una gigantesca battaglia d’acqua per le strade; patrimonio UNESCO dal 2023.' }
});

/* ───────────────────────── AFRICA ───────────────────────── */
G.addCountry({
  id: 'MA', nome: 'Marocco', cap: 'Rabat', capW: 'Rabat', cont: 'AF', lat: 34.0209, lon: -6.8416,
  lingue: ['ar', 'fr'], ingl: 0, valuta: 'Dirham marocchino', ue: false,
  visto: { c: 200, min: 500, n: 'permesso di lavoro' },
  sal: 530, affitto: 340, vita: 355,
  luoghi: [
    { n: 'Torre Hassan', w: 'Torre di Hassan', c: 3,
      d: 'Minareto incompiuto del XII secolo: doveva essere il più alto del mondo islamico. Di fronte c’è il Mausoleo di Mohammed V.',
      f: 'Attorno restano in piedi circa duecento colonne della moschea mai terminata.' },
    { n: 'Kasbah degli Oudaya', w: 'en:Kasbah of the Udayas', c: 3,
      d: 'Cittadella fortificata alla foce del Bou Regreg, con vicoli bianchi e blu e un giardino andaluso.',
      f: 'Dal suo belvedere si vedono i surfisti cavalcare le onde dell’Atlantico.' },
    { n: 'Chellah', w: 'en:Chellah', c: 6,
      d: 'Necropoli medievale costruita sulle rovine della città romana di Sala Colonia, oggi abitata da colonie di cicogne.',
      f: 'Secondo una credenza popolare le anguille della sua vasca esaudiscono i desideri.' },
    { n: 'Fès', w: 'Fès', c: 30, o: 1,
      d: 'La sua medina, Fès el-Bali, è la più grande area urbana pedonale del mondo; ospita l’università di al-Qarawiyyin, fondata nell’859.',
      f: 'Nelle concerie di Chouara le pelli si tingono ancora in vasche di pietra come nel Medioevo.' }
  ],
  ricette: [
    { n: 'Tajine di pollo ai limoni confit', d: 'Cotta lentamente nel tegame dal coperchio a cono.',
      i: ['Pollo', 'Limoni confit', 'Olive verdi', 'Cipolla', 'Aglio', 'Zenzero', 'Zafferano', 'Coriandolo'],
      t: ['Panna', 'Parmigiano', 'Vino rosso'],
      p: ['Marina il pollo con spezie, aglio e cipolla',
        'Rosolalo nella tajine',
        'Aggiungi poca acqua e cuoci piano con il coperchio a cono',
        'A fine cottura unisci limoni confit, olive e coriandolo'] },
    { n: 'Couscous del venerdì', d: 'La semola cotta al vapore sopra il brodo di carne e verdure; patrimonio UNESCO dal 2020.',
      i: ['Semola di couscous', 'Agnello', 'Carote', 'Zucchine', 'Rape', 'Ceci', 'Ras el hanout', 'Burro'],
      t: ['Mozzarella', 'Panna', 'Pasta'],
      p: ['Cuoci carne, ceci e verdure in un brodo speziato',
        'Cuoci la semola al vapore nel couscoussier, sopra il brodo',
        'Sgrana la semola con le mani e il burro',
        'Servi la semola a cupola con carne e verdure'] }
  ],
  musica: { n: 'Gnawa', s: 'Guembri e qraqeb',
    d: 'Musica rituale con il liuto basso guembri e le nacchere di metallo qraqeb; patrimonio UNESCO dal 2019.',
    sc: [0, 3, 5, 7, 10], tb: 'sawtooth' },
  festa: { m: 6, n: 'Festival Mawazine', d: 'A giugno Rabat ospita «Ritmi del mondo», uno dei più grandi festival musicali dell’Africa.' }
});

G.addCountry({
  id: 'EG', nome: 'Egitto', cap: 'Il Cairo', capW: 'Il Cairo', cont: 'AF', lat: 30.0444, lon: 31.2357,
  lingue: ['ar'], ingl: 1, valuta: 'Sterlina egiziana', ue: false,
  visto: { c: 200, min: 400, n: 'permesso di lavoro' },
  sal: 150, affitto: 175, vita: 240,
  luoghi: [
    { n: 'Piramidi di Giza', w: 'Necropoli di Giza', c: 25,
      d: 'La Grande Piramide di Cheope, costruita intorno al 2560 a.C., è l’unica delle sette meraviglie del mondo antico ancora in piedi.',
      f: 'Per quasi 4.000 anni è stata la costruzione più alta del mondo.' },
    { n: 'Grand Egyptian Museum', w: 'Grand Egyptian Museum', c: 30,
      d: 'Il museo archeologico più grande del mondo dedicato a una sola civiltà, aperto completamente nel 2025 vicino alle piramidi.',
      f: 'Espone per la prima volta tutto insieme il tesoro di Tutankhamon.' },
    { n: 'Khan el-Khalili', w: 'Khan el-Khalili', c: 10,
      d: 'Il grande bazar del XIV secolo nel cuore del Cairo islamico, la «città dei mille minareti».',
      f: 'Il Caffè El Fishawy, nel bazar, è aperto dal Settecento.' },
    { n: 'Saqqara', w: 'Saqqara', c: 15, o: 1,
      d: 'La necropoli con la piramide a gradoni di Djoser, la più antica costruzione monumentale in pietra (XXVII secolo a.C.).',
      f: 'Il suo architetto, Imhotep, fu in seguito venerato come un dio della medicina.' }
  ],
  ricette: [
    { n: 'Koshari', d: 'Riso, lenticchie, pasta e ceci con salsa piccante: il cibo di strada nazionale.',
      i: ['Riso', 'Lenticchie', 'Pasta corta', 'Ceci', 'Salsa di pomodoro', 'Cipolle fritte', 'Aceto all’aglio', 'Cumino'],
      t: ['Formaggio', 'Panna', 'Carne macinata'],
      p: ['Cuoci separatamente riso, lenticchie e pasta',
        'Prepara una salsa di pomodoro speziata al cumino',
        'Friggi le cipolle a fettine finché sono croccanti',
        'Componi a strati e condisci con salsa, aceto all’aglio, ceci e cipolle'] },
    { n: 'Ful medames', d: 'Fave stufate per ore: la colazione degli egiziani da millenni.',
      i: ['Fave secche', 'Olio d’oliva', 'Cumino', 'Aglio', 'Limone', 'Prezzemolo', 'Pane pita'],
      t: ['Panna', 'Burro', 'Parmigiano'],
      p: ['Cuoci lentamente le fave per molte ore',
        'Schiacciale grossolanamente',
        'Condisci con olio, cumino, aglio e limone',
        'Servi con prezzemolo e pane'] }
  ],
  musica: { n: 'Tarab e oud', s: 'Oud (liuto arabo)',
    d: 'Il tarab è l’estasi musicale della musica araba classica; Umm Kulthum, «la stella d’Oriente», teneva concerti di ore.',
    sc: [0, 1, 4, 5, 7, 8, 10], tb: 'triangle' },
  festa: { m: 4, n: 'Sham el-Nessim', d: 'Festa di primavera di origine faraonica: picnic con pesce salato (fesikh) e uova colorate.' }
});

G.addCountry({
  id: 'SN', nome: 'Senegal', cap: 'Dakar', capW: 'Dakar', cont: 'AF', lat: 14.7167, lon: -17.4677,
  lingue: ['fr'], tandem: 'wo', ingl: 0, valuta: 'Franco CFA', ue: false,
  visto: { c: 150, min: 400, n: 'permesso di lavoro' },
  sal: 250, affitto: 600, vita: 460,
  luoghi: [
    { n: 'Isola di Gorée', w: 'Gorée', c: 10,
      d: 'Piccola isola davanti a Dakar con la Maison des Esclaves, memoriale della tratta atlantica; patrimonio UNESCO.',
      f: 'Sull’isola non circolano automobili.' },
    { n: 'Monumento al Rinascimento africano', w: 'Monumento al Rinascimento africano', c: 8,
      d: 'Statua in bronzo alta 49 metri inaugurata nel 2010 su una collina sopra l’oceano.',
      f: 'È più alta della Statua della Libertà, statua esclusa.' },
    { n: 'Faro delle Mamelles', w: 'en:Les Mamelles Lighthouse', c: 5,
      d: 'Faro del 1864 su una delle due colline «Mamelles», il punto più alto di Dakar.',
      f: 'Dakar si trova sulla penisola di Capo Verde, la punta più occidentale dell’Africa continentale.' },
    { n: 'Lago Rosa', w: 'Lago Retba', c: 20, o: 1,
      d: 'Lago dalle acque rosa per merito di un’alga che produce pigmenti; i raccoglitori estraggono il sale a mano.',
      f: 'Per proteggere la pelle dal sale, i raccoglitori si spalmano burro di karité.' }
  ],
  ricette: [
    { n: 'Thiéboudienne', d: 'Riso al pomodoro con pesce e verdure: il piatto nazionale, patrimonio UNESCO dal 2021.',
      i: ['Riso spezzato', 'Pesce (cernia)', 'Concentrato di pomodoro', 'Manioca', 'Carote', 'Cavolo', 'Prezzemolo', 'Aglio'],
      t: ['Parmigiano', 'Panna', 'Pasta'],
      p: ['Farcisci il pesce con il «rof», trito di prezzemolo, aglio e peperoncino',
        'Cuoci pesce e verdure in un sugo di pomodoro',
        'Togli pesce e verdure e cuoci il riso nel sugo',
        'Servi tutto su un grande piatto da condividere'] },
    { n: 'Yassa di pollo', d: 'Pollo marinato al limone con tantissime cipolle.',
      i: ['Pollo', 'Cipolle', 'Limone', 'Senape', 'Aglio', 'Peperoncino', 'Olio', 'Riso'],
      t: ['Panna', 'Parmigiano', 'Vino rosso'],
      p: ['Marina il pollo con limone, senape, aglio e cipolle',
        'Griglia il pollo',
        'Stufa a lungo le cipolle della marinata',
        'Unisci pollo e cipolle e servi con riso bianco'] }
  ],
  musica: { n: 'Kora e mbalax', s: 'Kora a 21 corde e tamburi sabar',
    d: 'La kora, arpa-liuto dei griot che tramandano la storia in musica, e il mbalax reso celebre da Youssou N’Dour.',
    sc: [0, 2, 4, 7, 9], tb: 'triangle' },
  festa: { m: 5, n: 'Festival jazz di Saint-Louis', d: 'Dal 1993 l’antica capitale coloniale ospita uno dei più importanti festival jazz dell’Africa.' }
});

G.addCountry({
  id: 'KE', nome: 'Kenya', cap: 'Nairobi', capW: 'Nairobi', cont: 'AF', lat: -1.2921, lon: 36.8219,
  lingue: ['en', 'sw'], tandem: 'sw', ingl: 2, valuta: 'Scellino keniota', ue: false,
  visto: { c: 300, min: 700, n: 'permesso di lavoro' },
  sal: 340, affitto: 390, vita: 330,
  luoghi: [
    { n: 'Nairobi National Park', w: 'Parco nazionale di Nairobi', c: 45,
      d: 'L’unico parco nazionale al mondo ai margini di una capitale: leoni, giraffe e rinoceronti con i grattacieli sullo sfondo.',
      f: 'Nel 1989 vi furono bruciate 12 tonnellate di avorio sequestrato, contro il bracconaggio.' },
    { n: 'Orfanotrofio degli elefanti', w: 'de:David Sheldrick Wildlife Trust', c: 15,
      d: 'Il centro di Sheldrick salva e alleva elefantini orfani per reintrodurli nella natura.',
      f: 'I cuccioli bevono latte speciale da enormi biberon durante la visita mattutina.' },
    { n: 'Giraffe Centre', w: 'en:Giraffe Centre', c: 15,
      d: 'Centro di conservazione della giraffa di Rothschild, che si può nutrire da una piattaforma rialzata.',
      f: 'Una giraffa può avere una lingua lunga quasi mezzo metro.' },
    { n: 'Masai Mara', w: 'Masai Mara', c: 150, o: 1,
      d: 'La savana della Grande Migrazione: tra luglio e ottobre oltre un milione di gnu attraversa il fiume Mara.',
      f: 'Nella riserva vivono anche le comunità masai, pastori seminomadi.' }
  ],
  ricette: [
    { n: 'Ugali e sukuma wiki', d: 'Polenta bianca soda e cavolo nero stufato: si mangia con le mani.',
      i: ['Farina di mais bianco', 'Acqua', 'Cavolo nero (sukuma)', 'Cipolla', 'Pomodoro', 'Olio', 'Sale'],
      t: ['Parmigiano', 'Panna', 'Burro di arachidi'],
      p: ['Porta a bollore l’acqua e aggiungi poco a poco la farina di mais',
        'Mescola forte fino a ottenere un panetto sodo',
        'Soffriggi cipolla e pomodoro e aggiungi il sukuma tritato',
        'Stacca un pezzo di ugali con le mani e usalo come cucchiaio'] },
    { n: 'Nyama choma', d: 'Carne di capra alla brace con l’insalata kachumbari: la grigliata del weekend.',
      i: ['Carne di capra', 'Sale', 'Pomodoro', 'Cipolla rossa', 'Coriandolo', 'Peperoncino', 'Lime'],
      t: ['Panna', 'Pasta', 'Burro'],
      p: ['Sala la carne e lasciala riposare',
        'Cuocila lentamente sulla brace',
        'Prepara il kachumbari con pomodoro, cipolla, coriandolo, peperoncino e lime',
        'Taglia la carne a pezzi su un tagliere e servi con il kachumbari'] }
  ],
  musica: { n: 'Benga', s: 'Chitarre elettriche e basso',
    d: 'Genere nato negli anni Sessanta tra i luo: le chitarre veloci imitano il suono della lira tradizionale nyatiti.',
    sc: [0, 2, 4, 7, 9], tb: 'triangle' },
  festa: { m: 12, n: 'Jamhuri Day', d: 'Il 12 dicembre si celebra l’indipendenza dal Regno Unito (1963) con parate e grigliate di nyama choma.' }
});

G.addCountry({
  id: 'ZA', nome: 'Sudafrica', cap: 'Pretoria', capW: 'Pretoria', cont: 'AF', lat: -25.7479, lon: 28.2293,
  lingue: ['en'], tandem: 'zu', ingl: 2, valuta: 'Rand', ue: false,
  visto: { c: 400, min: 1200, n: 'visto di lavoro' },
  sal: 1440, affitto: 335, vita: 425,
  luoghi: [
    { n: 'Union Buildings', w: 'Palazzo dell\'Unione', c: 3,
      d: 'Sede del governo progettata da Herbert Baker (1913), con la statua di Nelson Mandela alta 9 metri.',
      f: 'Qui Mandela giurò come primo presidente eletto democraticamente, il 10 maggio 1994.' },
    { n: 'Voortrekker Monument', w: 'en:Voortrekker Monument', c: 10,
      d: 'Monumento del 1949 ai pionieri boeri del «Grande Trek» dell’Ottocento.',
      f: 'Ogni 16 dicembre, a mezzogiorno, un raggio di sole colpisce il cenotafio al centro.' },
    { n: 'Apartheid Museum', w: 'en:Apartheid Museum', c: 15, o: 1,
      d: 'A Johannesburg, racconta la segregazione razziale (1948-1994) e la lotta per la democrazia.',
      f: 'All’ingresso il biglietto assegna a caso una «razza», per far vivere la divisione ai visitatori.' },
    { n: 'Culla dell’Umanità', w: 'Culla dell\'umanità', c: 20, o: 1,
      d: 'Area di grotte fossilifere dove sono stati trovati alcuni dei più antichi ominidi, come «Mrs. Ples»; patrimonio UNESCO.',
      f: 'Nella grotta di Sterkfontein è stato trovato anche lo scheletro quasi completo «Little Foot».' }
  ],
  ricette: [
    { n: 'Bobotie', d: 'Sformato di carne speziata al curry con crosta d’uovo, di origine malese del Capo.',
      i: ['Carne macinata', 'Cipolla', 'Curry', 'Pane ammollato nel latte', 'Uova', 'Uvetta', 'Chutney di albicocche', 'Foglie di alloro'],
      t: ['Mozzarella', 'Parmigiano', 'Basilico'],
      p: ['Rosola cipolla e carne con il curry',
        'Aggiungi pane ammollato, uvetta e chutney',
        'Trasferisci in una teglia e copri con uova sbattute nel latte e foglie di alloro',
        'Cuoci in forno e servi con riso giallo'] },
    { n: 'Malva pudding', d: 'Dolce soffice all’albicocca imbevuto di salsa calda al burro.',
      i: ['Farina', 'Zucchero', 'Uova', 'Burro', 'Marmellata di albicocche', 'Latte', 'Aceto', 'Bicarbonato'],
      t: ['Cacao', 'Mascarpone', 'Cocco'],
      p: ['Sbatti uova e zucchero, poi aggiungi marmellata e burro fuso',
        'Unisci farina, bicarbonato, latte e un cucchiaio d’aceto',
        'Cuoci in forno finché è dorato',
        'Versa sopra la salsa calda di burro e panna e lascia assorbire'] }
  ],
  musica: { n: 'Isicathamiya', s: 'Coro a cappella',
    d: 'Canto corale zulu a cappella reso celebre dai Ladysmith Black Mambazo, con passi di danza in punta di piedi.',
    sc: [0, 2, 4, 5, 7, 9, 11], tb: 'sine' },
  festa: { m: 9, n: 'Heritage Day', d: 'Il 24 settembre si celebra il patrimonio culturale del Paese: tutti accendono il barbecue, tanto che è detto «Braai Day».' }
});

/* ───────────────────────── NORD E CENTRO AMERICA ───────────────────────── */
G.addCountry({
  id: 'US', nome: 'Stati Uniti', cap: 'Washington', capW: 'Washington', cont: 'NA', lat: 38.9072, lon: -77.0369,
  lingue: ['en'], ingl: 2, valuta: 'Dollaro statunitense', ue: false,
  visto: { c: 3000, min: 4000, n: 'visto H-1B' },
  sal: 5020, affitto: 2190, vita: 895,
  luoghi: [
    { n: 'Lincoln Memorial', w: 'Lincoln Memorial', c: 5,
      d: 'Tempio dorico dedicato ad Abraham Lincoln (1922): dai suoi gradini Martin Luther King pronunciò «I Have a Dream» nel 1963.',
      f: 'Le 36 colonne rappresentano gli Stati dell’Unione alla morte di Lincoln.' },
    { n: 'Musei Smithsonian', w: 'Smithsonian Institution', c: 10,
      d: 'Il più grande complesso museale e di ricerca del mondo: decine di musei sul National Mall, quasi tutti gratuiti.',
      f: 'Nel museo dell’aria e dello spazio c’è il Flyer dei fratelli Wright, il primo aereo a motore.' },
    { n: 'Campidoglio di Washington', w: 'Campidoglio (Washington)', c: 5,
      d: 'Sede del Congresso sulla Capitol Hill, con la cupola in ghisa completata nel 1866.',
      f: 'In cima alla cupola svetta la statua in bronzo «Freedom», alta quasi 6 metri.' },
    { n: 'Mount Vernon', w: 'en:Mount Vernon', c: 30, o: 1,
      d: 'La tenuta di George Washington sul fiume Potomac, dove il primo presidente visse ed è sepolto.',
      f: 'Washington qui fece costruire una distilleria di whisky, tra le più grandi del suo tempo.' }
  ],
  ricette: [
    { n: 'Apple pie', d: 'La torta di mele: «American as apple pie» si dice di ciò che è tipicamente americano.',
      i: ['Farina', 'Burro', 'Mele', 'Zucchero', 'Cannella', 'Noce moscata', 'Limone', 'Uovo'],
      t: ['Mascarpone', 'Cacao', 'Pinoli'],
      p: ['Prepara la pasta con farina, burro freddo e acqua',
        'Taglia le mele e condiscile con zucchero, cannella, noce moscata e limone',
        'Fodera la teglia, riempi e copri con un secondo disco di pasta',
        'Spennella con l’uovo e cuoci in forno'] },
    { n: 'Hamburger', d: 'Il panino con la polpetta di manzo, simbolo del fast food americano.',
      i: ['Manzo macinato', 'Panino al sesamo', 'Cheddar', 'Lattuga', 'Pomodoro', 'Cipolla', 'Cetriolini', 'Ketchup'],
      t: ['Mozzarella di bufala', 'Pesto', 'Rucola'],
      p: ['Forma polpette di manzo appena più larghe del panino',
        'Cuocile sulla piastra rovente e adagia il cheddar a fine cottura',
        'Tosta il panino',
        'Componi con lattuga, pomodoro, cipolla, cetriolini e ketchup'] }
  ],
  musica: { n: 'Jazz', s: 'Pianoforte, tromba e contrabbasso',
    d: 'Nato a New Orleans all’inizio del Novecento; Duke Ellington, nato proprio a Washington nel 1899, ne fu uno dei massimi compositori.',
    sc: [0, 3, 5, 6, 7, 10], tb: 'triangle' },
  festa: { m: 7, n: 'Independence Day', d: 'Il 4 luglio parate e fuochi d’artificio sul National Mall per la Dichiarazione d’indipendenza del 1776.' }
});

G.addCountry({
  id: 'CA', nome: 'Canada', cap: 'Ottawa', capW: 'Ottawa', cont: 'NA', lat: 45.4215, lon: -75.6972,
  lingue: ['en', 'fr'], ingl: 2, valuta: 'Dollaro canadese', ue: false,
  visto: { c: 800, min: 1800, n: 'permesso di lavoro' },
  sal: 2700, affitto: 1220, vita: 630,
  luoghi: [
    { n: 'Collina del Parlamento', w: 'Collina del Parlamento', c: 3,
      d: 'Gli edifici neogotici del Parlamento affacciati sul fiume Ottawa; d’estate c’è il cambio della guardia.',
      f: 'Sulla collina arde dal 1967 la Fiamma del Centenario, alimentata a gas sopra una fontana.' },
    { n: 'Canale Rideau', w: 'Canale Rideau', c: 10,
      d: 'Canale ottocentesco patrimonio UNESCO: d’inverno diventa una pista di pattinaggio naturale lunga 7,8 km.',
      f: 'Molti abitanti lo percorrono sui pattini per andare al lavoro.' },
    { n: 'Galleria nazionale del Canada', w: 'Galleria nazionale del Canada', c: 15,
      d: 'Museo di vetro e granito con una ricca collezione di arte canadese e indigena.',
      f: 'All’ingresso c’è «Maman», il ragno gigante di Louise Bourgeois.' },
    { n: 'Parco della Gatineau', w: 'en:Gatineau Park', c: 10, o: 1,
      d: 'Foreste e laghi a pochi minuti dal Parlamento, spettacolari con i colori dell’autunno.',
      f: 'Il parco si trova nella provincia del Québec, dove si parla francese.' }
  ],
  ricette: [
    { n: 'Poutine', d: 'Patatine fritte con formaggio in grani e salsa gravy, nata in Québec negli anni Cinquanta.',
      i: ['Patate', 'Olio per friggere', 'Cagliata di formaggio', 'Brodo di manzo', 'Burro', 'Farina', 'Pepe'],
      t: ['Mozzarella', 'Cheddar grattugiato', 'Ketchup'],
      p: ['Friggi le patate due volte finché sono croccanti',
        'Prepara la salsa gravy con burro, farina e brodo',
        'Disponi la cagliata di formaggio sulle patatine calde',
        'Versa sopra la salsa bollente che la fa ammorbidire'] },
    { n: 'Pancake allo sciroppo d’acero', d: 'Il Canada produce circa tre quarti dello sciroppo d’acero del mondo.',
      i: ['Farina', 'Latte', 'Uova', 'Burro', 'Lievito in polvere', 'Zucchero', 'Sciroppo d’acero'],
      t: ['Lievito di birra', 'Parmigiano', 'Panna acida'],
      p: ['Mescola farina, lievito e zucchero',
        'Aggiungi latte, uova e burro fuso',
        'Cuoci piccoli dischi in padella finché compaiono le bolle, poi girali',
        'Impila e versa abbondante sciroppo d’acero'] }
  ],
  musica: { n: 'Fiddle della valle dell’Ottawa', s: 'Violino',
    d: 'Violino tradizionale dai ritmi danzanti, nato dall’incontro di tradizioni scozzesi, irlandesi e franco-canadesi.',
    sc: [0, 2, 4, 5, 7, 9, 10], tb: 'sawtooth' },
  festa: { m: 5, n: 'Festival dei tulipani', d: 'A maggio Ottawa fiorisce di tulipani, ricordo del dono olandese per l’ospitalità data alla famiglia reale durante la guerra.' }
});

G.addCountry({
  id: 'MX', nome: 'Messico', cap: 'Città del Messico', capW: 'Città del Messico', cont: 'NA', lat: 19.4326, lon: -99.1332,
  lingue: ['es'], ingl: 1, valuta: 'Peso messicano', ue: false,
  visto: { c: 300, min: 900, n: 'visto di lavoro' },
  sal: 700, affitto: 790, vita: 470,
  luoghi: [
    { n: 'Zócalo e Templo Mayor', w: 'Templo Mayor', c: 5,
      d: 'Sulla piazza più grande della città sorgeva Tenochtitlán: il Templo Mayor azteco fu riscoperto nel 1978 da operai che scavavano per i cavi elettrici.',
      f: 'La città fu costruita su un lago prosciugato e in alcuni punti sprofonda di vari centimetri all’anno.' },
    { n: 'Museo di Antropologia', w: 'Museo nazionale di antropologia', c: 5,
      d: 'Custodisce la Pietra del Sole azteca e la più grande collezione di arte precolombiana al mondo.',
      f: 'Il cortile è coperto da un enorme «ombrello» sorretto da una sola colonna.' },
    { n: 'Casa Azul di Frida Kahlo', w: 'Museo Frida Kahlo', c: 15,
      d: 'La casa blu di Coyoacán dove Frida Kahlo nacque, visse con Diego Rivera e morì.',
      f: 'Nella casa sono esposti i suoi abiti tehuana e i busti ortopedici dipinti a mano.' },
    { n: 'Teotihuacan', w: 'Teotihuacan', c: 15, o: 1,
      d: 'La «città degli dèi», con la Piramide del Sole alta circa 65 metri, tra le più grandi del mondo antico.',
      f: 'Gli Aztechi la trovarono già abbandonata da secoli e le diedero il nome che usiamo oggi.' }
  ],
  ricette: [
    { n: 'Tacos al pastor', d: 'Maiale marinato cotto allo spiedo verticale, eredità degli immigrati libanesi.',
      i: ['Maiale', 'Peperoncino guajillo', 'Achiote', 'Ananas', 'Tortillas di mais', 'Cipolla', 'Coriandolo', 'Lime'],
      t: ['Mozzarella', 'Cheddar', 'Panna acida'],
      p: ['Marina il maiale con peperoncini, achiote e spezie',
        'Cuocilo allo spiedo verticale con l’ananas in cima',
        'Taglia sottili fette di carne e scalda le tortillas',
        'Servi con ananas, cipolla, coriandolo e lime'] },
    { n: 'Guacamole', d: 'Salsa di avocado pestata nel molcajete, il mortaio di pietra vulcanica.',
      i: ['Avocado', 'Lime', 'Cipolla bianca', 'Coriandolo', 'Peperoncino serrano', 'Pomodoro', 'Sale'],
      t: ['Maionese', 'Yogurt', 'Parmigiano'],
      p: ['Pesta nel mortaio cipolla, peperoncino e coriandolo con il sale',
        'Aggiungi l’avocado e schiaccialo grossolanamente',
        'Unisci il pomodoro a cubetti',
        'Completa con succo di lime'] }
  ],
  musica: { n: 'Mariachi', s: 'Violini, trombe e chitarre',
    d: 'Ensemble in abito da charro con violini, trombe, chitarra e vihuela; patrimonio UNESCO dal 2011. In città li si ascolta in Plaza Garibaldi.',
    sc: [0, 2, 4, 5, 7, 9, 11], tb: 'sawtooth' },
  festa: { m: 11, n: 'Día de Muertos', d: 'Altari con fiori di calendula, teschi di zucchero e pan de muerto per accogliere le anime dei defunti; patrimonio UNESCO.' }
});

G.addCountry({
  id: 'CR', nome: 'Costa Rica', cap: 'San José', capW: 'San José (Costa Rica)', cont: 'NA', lat: 9.9281, lon: -84.0907,
  lingue: ['es'], ingl: 1, valuta: 'Colón costaricano', ue: false,
  visto: { c: 300, min: 900, n: 'visto di lavoro' },
  sal: 775, affitto: 600, vita: 550,
  luoghi: [
    { n: 'Teatro Nazionale di San José', w: 'en:National Theatre of Costa Rica', c: 10,
      d: 'Teatro neoclassico inaugurato nel 1897, finanziato con una tassa sull’esportazione del caffè.',
      f: 'Un suo dipinto con la raccolta di caffè e banane comparve sulla vecchia banconota da 5 colones.' },
    { n: 'Museo dell’Oro precolombiano', w: 'en:Pre-Columbian Gold Museum', c: 12,
      d: 'Oltre 1.600 oggetti d’oro delle culture indigene, custoditi sotto Plaza de la Cultura.',
      f: 'Molti gioielli raffigurano rane, giaguari e uccelli, animali sacri.' },
    { n: 'Vulcano Poás', w: 'Poás', c: 25, o: 1,
      d: 'Vulcano attivo con uno dei crateri più larghi del mondo e un lago acido color turchese.',
      f: 'Le visite sono contingentate e brevi per via dei gas.' },
    { n: 'Parco nazionale Manuel Antonio', w: 'Parco nazionale di Manuel Antonio', c: 40, o: 1,
      d: 'Foresta pluviale e spiagge bianche dove si incontrano bradipi, scimmie cappuccine e iguane.',
      f: 'Il Costa Rica ospita circa il 5% della biodiversità del pianeta.' }
  ],
  ricette: [
    { n: 'Gallo pinto', d: 'Riso e fagioli neri saltati insieme: la colazione nazionale, con uova e platano.',
      i: ['Riso', 'Fagioli neri', 'Cipolla', 'Peperone', 'Coriandolo', 'Salsa Lizano', 'Uova'],
      t: ['Parmigiano', 'Panna', 'Pasta'],
      p: ['Cuoci riso e fagioli il giorno prima',
        'Soffriggi cipolla e peperone',
        'Aggiungi riso, fagioli e salsa Lizano e salta tutto insieme',
        'Completa con coriandolo e servi con uova'] },
    { n: 'Casado', d: 'Il piatto unico del pranzo: riso, fagioli, platano, insalata e carne.',
      i: ['Riso', 'Fagioli neri', 'Platano maturo', 'Cavolo', 'Pomodoro', 'Pollo', 'Lime'],
      t: ['Mozzarella', 'Pesto', 'Panna'],
      p: ['Cuoci il riso bianco e i fagioli neri',
        'Friggi il platano a fette fino a caramellarlo',
        'Prepara un’insalata di cavolo, pomodoro e lime',
        'Griglia il pollo e componi il piatto con tutto insieme'] }
  ],
  musica: { n: 'Marimba e punto guanacasteco', s: 'Marimba',
    d: 'La marimba di legno accompagna il punto guanacasteco, il ballo nazionale nato nella provincia di Guanacaste.',
    sc: [0, 2, 4, 5, 7, 9, 11], tb: 'triangle' },
  festa: { m: 9, n: 'Festa dell’indipendenza', d: 'Il 15 settembre una fiaccola attraversa il Paese e la sera prima i bambini sfilano con lanterne fatte a mano (faroles).' }
});

/* ───────────────────────── SUD AMERICA ───────────────────────── */
G.addCountry({
  id: 'AR', nome: 'Argentina', cap: 'Buenos Aires', capW: 'Buenos Aires', cont: 'SA', lat: -34.6037, lon: -58.3816,
  lingue: ['es'], ingl: 1, valuta: 'Peso argentino', ue: false, italiano: true,
  visto: { c: 200, min: 600, n: 'visto di lavoro' },
  sal: 750, affitto: 510, vita: 500,
  luoghi: [
    { n: 'Caminito', w: 'Caminito (Buenos Aires)', c: 5,
      d: 'Strada-museo del quartiere La Boca, con le case di lamiera colorate costruite dagli immigrati genovesi.',
      f: 'Le case erano dipinte con gli avanzi di vernice delle navi del porto.' },
    { n: 'Cimitero della Recoleta', w: 'Cimitero della Recoleta', c: 15,
      d: 'Una città di mausolei monumentali dove riposano presidenti, scrittori ed Eva Perón.',
      f: 'Molte sculture sono di marmo di Carrara, portato dall’Italia.' },
    { n: 'Teatro Colón', w: 'Teatro Colón', c: 25,
      d: 'Uno dei teatri d’opera più importanti del mondo (1908), famoso per la sua acustica.',
      f: 'Il progetto fu iniziato dall’architetto italiano Francesco Tamburini.' },
    { n: 'Delta del Tigre', w: 'Tigre (Argentina)', c: 15, o: 1,
      d: 'Il delta del Paraná: canali e isole raggiungibili solo in battello, con case su palafitte.',
      f: 'Anche la spesa e la posta arrivano in barca.' }
  ],
  ricette: [
    { n: 'Empanadas', d: 'Fagottini di pasta ripieni di carne: ogni provincia ha la sua versione.',
      i: ['Farina', 'Strutto', 'Manzo', 'Cipolla', 'Uova sode', 'Olive', 'Cumino', 'Paprika'],
      t: ['Pesto', 'Panna', 'Curry'],
      p: ['Impasta farina, strutto, acqua e sale',
        'Cuoci manzo e cipolla con cumino e paprika',
        'Aggiungi uova sode e olive e farcisci dischi di pasta',
        'Chiudi con il tipico «repulgue» e cuoci in forno'] },
    { n: 'Asado con chimichurri', d: 'La grigliata argentina, rito della domenica, con la salsa verde all’aceto.',
      i: ['Costine di manzo', 'Sale grosso', 'Prezzemolo', 'Origano', 'Aglio', 'Aceto', 'Olio', 'Peperoncino'],
      t: ['Ketchup', 'Panna', 'Basilico'],
      p: ['Accendi la brace e aspetta le braci senza fiamma',
        'Sala la carne con sale grosso e cuocila lentamente',
        'Prepara il chimichurri con prezzemolo, origano, aglio, aceto, olio e peperoncino',
        'Servi la carne a fette con il chimichurri'] }
  ],
  musica: { n: 'Tango', s: 'Bandoneón',
    d: 'Nato alla fine dell’Ottocento nei sobborghi di Buenos Aires e Montevideo, tra immigrati europei e africani; patrimonio UNESCO dal 2009.',
    sc: [0, 2, 3, 5, 7, 8, 11], tb: 'sawtooth' },
  festa: { m: 8, n: 'Festival e Mondiale di tango', d: 'Ad agosto Buenos Aires ospita il festival e il campionato mondiale di tango, con milonghe gratuite in tutta la città.' }
});

G.addCountry({
  id: 'BR', nome: 'Brasile', cap: 'Brasília', capW: 'Brasilia', cont: 'SA', lat: -15.7939, lon: -47.8828,
  lingue: ['pt'], ingl: 0, valuta: 'Real brasiliano', ue: false,
  visto: { c: 250, min: 700, n: 'visto di lavoro' },
  sal: 700, affitto: 325, vita: 330,
  luoghi: [
    { n: 'Cattedrale di Brasília', w: 'Cattedrale di Brasilia', c: 3,
      d: 'Opera di Oscar Niemeyer (1970): 16 colonne curve che sembrano mani protese verso il cielo.',
      f: 'Si entra da un passaggio buio sotterraneo per poi sbucare in una navata piena di luce.' },
    { n: 'Congresso Nazionale', w: 'Congresso nazionale del Brasile', c: 3,
      d: 'Le due cupole di Niemeyer, una rivolta verso l’alto e una verso il basso, con le torri gemelle degli uffici.',
      f: 'Brasília fu costruita da zero in circa 41 mesi e inaugurata nel 1960.' },
    { n: 'Ponte JK', w: 'Ponte Juscelino Kubitschek', c: 3,
      d: 'Ponte con tre archi asimmetrici sul lago Paranoá, intitolato al presidente che fondò la città.',
      f: 'Il lago Paranoá è artificiale, creato per rendere più umido il clima secco dell’altopiano.' },
    { n: 'Chapada dos Veadeiros', w: 'Parco nazionale Chapada dos Veadeiros', c: 40, o: 1,
      d: 'Altopiano di cascate e canyon nel cerrado, la savana brasiliana; patrimonio UNESCO.',
      f: 'Le sue rocce di quarzo sono tra le più antiche del Sud America.' }
  ],
  ricette: [
    { n: 'Feijoada', d: 'Stufato di fagioli neri e carni di maiale, servito il sabato con riso, farofa e arancia.',
      i: ['Fagioli neri', 'Carne di maiale salata', 'Salsiccia affumicata', 'Pancetta', 'Alloro', 'Aglio', 'Cipolla', 'Arancia'],
      t: ['Panna', 'Parmigiano', 'Pomodoro'],
      p: ['Dissala le carni lasciandole in acqua per una notte',
        'Cuoci i fagioli neri con l’alloro',
        'Aggiungi le carni e un soffritto di aglio e cipolla e cuoci a lungo',
        'Servi con riso, farofa, cavolo saltato e spicchi d’arancia'] },
    { n: 'Pão de queijo', d: 'Panini al formaggio di fecola di manioca: senza glutine e irresistibili.',
      i: ['Fecola di manioca (polvilho)', 'Latte', 'Olio', 'Uova', 'Formaggio grattugiato', 'Sale'],
      t: ['Farina 00', 'Lievito di birra', 'Zucchero'],
      p: ['Porta a bollore latte, olio e sale',
        'Versali sulla fecola e mescola',
        'Unisci uova e formaggio e impasta',
        'Forma palline e cuoci in forno finché si gonfiano'] }
  ],
  musica: { n: 'Samba', s: 'Surdo, pandeiro e cavaquinho',
    d: 'Il ritmo del Carnevale, di radice afro-brasiliana; il samba de roda di Bahia è patrimonio UNESCO.',
    sc: [0, 2, 4, 5, 7, 9, 11], tb: 'triangle' },
  festa: { m: 2, n: 'Carnevale', d: 'Cinque giorni di sfilate, blocos di strada e samba in tutto il Paese prima della Quaresima.' }
});

G.addCountry({
  id: 'PE', nome: 'Perù', cap: 'Lima', capW: 'Lima (Perù)', cont: 'SA', lat: -12.0464, lon: -77.0428,
  lingue: ['es'], ingl: 0, valuta: 'Sol peruviano', ue: false,
  visto: { c: 200, min: 600, n: 'visto di lavoro' },
  sal: 520, affitto: 520, vita: 365,
  luoghi: [
    { n: 'Centro storico di Lima', w: 'Centro storico di Lima', c: 5,
      d: 'La «Città dei Re» fondata da Francisco Pizarro nel 1535, con balconi coloniali in legno; patrimonio UNESCO.',
      f: 'In Plaza de Armas c’è una fontana del 1651, l’elemento più antico della piazza.' },
    { n: 'Convento di San Francesco', w: 'en:Basilica and Convent of San Francisco, Lima', c: 5,
      d: 'Convento barocco le cui catacombe custodiscono i resti di decine di migliaia di persone.',
      f: 'La sua biblioteca conserva volumi antichi, alcuni anteriori alla conquista spagnola dell’America.' },
    { n: 'Huaca Pucllana', w: 'en:Huaca Pucllana', c: 5,
      d: 'Piramide di mattoni crudi costruita tra il 200 e il 700 d.C., circondata dai palazzi del quartiere Miraflores.',
      f: 'I mattoni sono messi in verticale come libri in uno scaffale, per resistere ai terremoti.' },
    { n: 'Machu Picchu', w: 'Machu Picchu', c: 220, o: 1,
      d: 'La cittadella inca del Quattrocento tra le Ande, fatta conoscere al mondo da Hiram Bingham nel 1911.',
      f: 'Gli Inca costruivano muri senza malta, con pietre così precise che non ci passa una lama.' }
  ],
  ricette: [
    { n: 'Ceviche', d: 'Pesce crudo «cotto» nel lime: patrimonio culturale immateriale UNESCO dal 2023.',
      i: ['Pesce bianco', 'Lime', 'Cipolla rossa', 'Ají limo (peperoncino)', 'Coriandolo', 'Sale', 'Patata dolce', 'Mais'],
      t: ['Maionese', 'Parmigiano', 'Panna'],
      p: ['Taglia il pesce freschissimo a cubetti',
        'Condisci con sale e succo di lime spremuto al momento',
        'Aggiungi cipolla rossa a fettine, peperoncino e coriandolo',
        'Servi subito con patata dolce e mais'] },
    { n: 'Lomo saltado', d: 'Manzo saltato con salsa di soia e patatine: incontro tra Perù e Cina (cucina chifa).',
      i: ['Manzo', 'Cipolla rossa', 'Pomodoro', 'Ají amarillo', 'Salsa di soia', 'Aceto', 'Patatine fritte', 'Riso'],
      t: ['Panna', 'Mozzarella', 'Pesto'],
      p: ['Taglia il manzo a striscioline',
        'Saltalo nel wok bollente con cipolla e peperoncino',
        'Aggiungi pomodoro, salsa di soia e un goccio d’aceto',
        'Servi con patatine fritte e riso bianco'] }
  ],
  musica: { n: 'Musica andina', s: 'Zampoña, quena e charango',
    d: 'Melodie pentatoniche suonate con flauti di Pan, flauti di canna e il piccolo charango, eredità delle culture andine.',
    sc: [0, 3, 5, 7, 10], tb: 'sine' },
  festa: { m: 6, n: 'Inti Raymi', d: 'Il 24 giugno a Cusco si rievoca la festa inca del Sole per il solstizio d’inverno australe.' }
});

G.addCountry({
  id: 'CO', nome: 'Colombia', cap: 'Bogotá', capW: 'Bogotà', cont: 'SA', lat: 4.7110, lon: -74.0721,
  lingue: ['es'], ingl: 0, valuta: 'Peso colombiano', ue: false,
  visto: { c: 200, min: 600, n: 'visto di lavoro' },
  sal: 480, affitto: 375, vita: 335,
  luoghi: [
    { n: 'Museo dell’Oro', w: 'Museo dell\'oro del Banco della Repubblica di Colombia', c: 3,
      d: 'Oltre 30.000 oggetti d’oro precolombiani, tra cui la Zattera Muisca legata alla leggenda di El Dorado.',
      f: 'Il rito di El Dorado: un capo coperto di polvere d’oro si immergeva nel lago Guatavita.' },
    { n: 'Monserrate', w: 'Monserrate', c: 10,
      d: 'Montagna a oltre 3.100 metri che domina la città, con un santuario raggiungibile in funivia.',
      f: 'Bogotà stessa si trova a circa 2.640 metri: è una delle capitali più alte del mondo.' },
    { n: 'La Candelaria', w: 'La Candelaria', c: 5,
      d: 'Il centro coloniale della città, pieno di murales e street art, con il Museo Botero gratuito.',
      f: 'Fernando Botero donò la sua collezione, con opere di Picasso, Monet e Dalí, a patto che l’ingresso fosse gratis.' },
    { n: 'Cattedrale di sale di Zipaquirá', w: 'Cattedrale di sale (Zipaquirá)', c: 25, o: 1,
      d: 'Chiesa scavata in una miniera di salgemma a circa 180 metri di profondità.',
      f: 'È stata scelta come una delle «meraviglie» della Colombia.' }
  ],
  ricette: [
    { n: 'Ajiaco santafereño', d: 'Zuppa di pollo e tre tipi di patate, profumata con l’erba guascas.',
      i: ['Pollo', 'Patate', 'Mais', 'Guascas (erba aromatica)', 'Panna', 'Capperi', 'Avocado'],
      t: ['Pomodoro', 'Pasta', 'Parmigiano'],
      p: ['Cuoci il pollo con le patate di tre varietà',
        'Aggiungi le pannocchie di mais e le guascas',
        'Sfilaccia il pollo e rimettilo nella zuppa densa',
        'Servi con panna, capperi e avocado'] },
    { n: 'Arepa', d: 'Disco di mais cotto sulla piastra, farcito o accompagnato in mille modi.',
      i: ['Farina di mais precotta', 'Acqua', 'Sale', 'Burro', 'Formaggio'],
      t: ['Lievito di birra', 'Zucchero', 'Uvetta'],
      p: ['Impasta la farina di mais con acqua tiepida e sale',
        'Forma dei dischi spessi',
        'Cuocili sulla piastra finché fanno la crosticina',
        'Servi con burro e formaggio'] }
  ],
  musica: { n: 'Cumbia', s: 'Tamburi e flauto gaita',
    d: 'Nata sulla costa caraibica dall’incontro di tradizioni africane, indigene e spagnole, con tamburi e flauti gaita.',
    sc: [0, 2, 4, 5, 7, 9, 11], tb: 'triangle' },
  festa: { m: 2, n: 'Carnevale di Barranquilla', d: 'Uno dei carnevali più grandi del mondo, patrimonio UNESCO: quattro giorni di sfilate, cumbia e maschere.' }
});

/* ───────────────────────── OCEANIA ───────────────────────── */
G.addCountry({
  id: 'AU', nome: 'Australia', cap: 'Canberra', capW: 'Canberra', cont: 'OC', lat: -35.2809, lon: 149.1300,
  lingue: ['en'], ingl: 2, valuta: 'Dollaro australiano', ue: false,
  visto: { c: 2500, min: 2600, n: 'visto per lavoratori qualificati' },
  sal: 3120, affitto: 1340, vita: 730,
  luoghi: [
    { n: 'Parlamento di Canberra', w: 'Palazzo del Parlamento (Canberra)', c: 3,
      d: 'Il Parlamento del 1988 è costruito dentro una collina: sul tetto si cammina sul prato.',
      f: 'Canberra fu scelta come capitale di compromesso tra le rivali Sydney e Melbourne.' },
    { n: 'Australian War Memorial', w: 'Australian War Memorial', c: 3,
      d: 'Memoriale e museo dei caduti australiani; ogni sera la cerimonia del Last Post ricorda un soldato.',
      f: 'I nomi dei caduti sono incisi su pannelli di bronzo in cui si infilano papaveri rossi.' },
    { n: 'Galleria nazionale d’Australia', w: 'National Gallery of Australia', c: 5,
      d: 'Ospita la più grande collezione di arte aborigena e degli isolani dello Stretto di Torres.',
      f: 'Il Memoriale aborigeno è formato da 200 tronchi funerari dipinti.' },
    { n: 'Sydney Opera House', w: 'Sydney Opera House', c: 60, o: 1,
      d: 'L’iconico teatro dalle «vele» di Jørn Utzon (1973), a circa tre ore da Canberra; patrimonio UNESCO.',
      f: 'Utzon lasciò il cantiere nel 1966 e non vide mai l’opera finita.' }
  ],
  ricette: [
    { n: 'Pavlova', d: 'Meringa con panna e frutta, dedicata alla ballerina Anna Pavlova: Australia e Nuova Zelanda se la contendono.',
      i: ['Albumi', 'Zucchero', 'Aceto', 'Amido di mais', 'Panna', 'Kiwi', 'Frutto della passione', 'Fragole'],
      t: ['Cioccolato', 'Farina', 'Lievito in polvere'],
      p: ['Monta gli albumi a neve aggiungendo lo zucchero a poco a poco',
        'Incorpora aceto e amido di mais',
        'Forma un disco e cuoci a bassa temperatura, lasciandolo raffreddare in forno',
        'Copri con panna montata e frutta fresca'] },
    { n: 'Anzac biscuits', d: 'Biscotti senza uova che resistevano ai lunghi viaggi verso i soldati al fronte.',
      i: ['Fiocchi d’avena', 'Farina', 'Cocco essiccato', 'Burro', 'Golden syrup', 'Zucchero', 'Bicarbonato'],
      t: ['Uova', 'Cioccolato', 'Latte'],
      p: ['Mescola avena, farina, cocco e zucchero',
        'Sciogli burro e golden syrup e aggiungi il bicarbonato sciolto in acqua',
        'Unisci tutto e forma delle palline schiacciate',
        'Cuoci in forno finché sono dorati'] }
  ],
  musica: { n: 'Didgeridoo', s: 'Didgeridoo',
    d: 'Strumento a fiato degli aborigeni della Terra di Arnhem, ricavato da tronchi scavati dalle termiti e suonato con la respirazione circolare.',
    sc: [0, 2, 3, 7, 10], tb: 'sawtooth' },
  festa: { m: 9, n: 'Floriade', d: 'Tra settembre e ottobre Canberra ospita il più grande festival dei fiori dell’emisfero australe.' }
});

G.addCountry({
  id: 'NZ', nome: 'Nuova Zelanda', cap: 'Wellington', capW: 'Wellington', cont: 'OC', lat: -41.2865, lon: 174.7762,
  lingue: ['en'], tandem: 'mi', ingl: 2, valuta: 'Dollaro neozelandese', ue: false,
  visto: { c: 1200, min: 2000, n: 'visto di lavoro' },
  sal: 2280, affitto: 1025, vita: 645,
  luoghi: [
    { n: 'Te Papa', w: 'Museo della Nuova Zelanda Te Papa Tongarewa', c: 3,
      d: 'Il museo nazionale, gratuito, con un marae (luogo d’incontro māori) e l’unico calamaro colossale esposto al mondo.',
      f: 'Il nome significa più o meno «contenitore di tesori».' },
    { n: 'Funicolare di Wellington', w: 'Wellington Cable Car', c: 5,
      d: 'La funicolare rossa del 1902 che sale dal centro ai Giardini Botanici, con vista sulla baia.',
      f: 'Wellington è la capitale più a sud del mondo.' },
    { n: 'Weta Workshop', w: 'Weta Workshop', c: 35,
      d: 'Lo studio di effetti speciali e costumi del «Signore degli Anelli», nel quartiere di Miramar.',
      f: 'Molti abitanti chiamano scherzosamente la città «Wellywood».' },
    { n: 'Zealandia', w: 'en:Zealandia (wildlife sanctuary)', c: 20, o: 1,
      d: 'Santuario naturale recintato dove sono stati reintrodotti uccelli rari come il kākā e il takahē.',
      f: 'La recinzione è progettata per tenere fuori tutti i mammiferi predatori portati dall’uomo.' }
  ],
  ricette: [
    { n: 'Hāngī', d: 'Carne e verdure cotte per ore in un forno di terra con pietre roventi, alla maniera māori.',
      i: ['Agnello', 'Pollo', 'Kūmara (patata dolce)', 'Zucca', 'Cavolo', 'Pietre roventi'],
      t: ['Panna', 'Parmigiano', 'Pomodoro'],
      p: ['Scava una buca e scalda le pietre sul fuoco',
        'Disponi le pietre roventi nella buca con foglie umide',
        'Adagia cesti di carne e verdure e copri con teli e terra',
        'Lascia cuocere lentamente per tre o quattro ore'] },
    { n: 'Frittelle di whitebait', d: 'Minuscoli pesciolini in una frittatina sottile, delicatezza della costa ovest.',
      i: ['Whitebait (pesciolini)', 'Uova', 'Farina', 'Sale', 'Burro', 'Limone', 'Pane'],
      t: ['Pomodoro', 'Formaggio', 'Origano'],
      p: ['Sbatti le uova con un po’ di farina e sale',
        'Unisci i pesciolini',
        'Cuoci cucchiaiate d’impasto nel burro',
        'Servi tra due fette di pane imburrato con limone'] }
  ],
  musica: { n: 'Waiata e haka', s: 'Voci e percussioni corporee',
    d: 'Canti māori (waiata) e la haka, danza rituale resa famosa nel mondo dagli All Blacks prima delle partite di rugby.',
    sc: [0, 2, 4, 5, 7], tb: 'sine' },
  festa: { m: 6, n: 'Matariki', d: 'Il capodanno māori, legato alla comparsa delle Pleiadi in inverno; dal 2022 è festa nazionale.' }
});

G.addCountry({
  id: 'FJ', nome: 'Figi', cap: 'Suva', capW: 'Suva', cont: 'OC', lat: -18.1248, lon: 178.4501,
  lingue: ['en'], tandem: 'fj', ingl: 2, valuta: 'Dollaro figiano', ue: false,
  visto: { c: 300, min: 600, n: 'permesso di lavoro' },
  sal: 560, affitto: 520, vita: 510,
  luoghi: [
    { n: 'Museo delle Figi', w: 'en:Fiji Museum', c: 5,
      d: 'Nel parco Thurston racconta oltre 3.500 anni di storia dell’arcipelago, con una grande canoa da guerra drua.',
      f: 'Conserva anche il timone del Bounty, la nave del celebre ammutinamento.' },
    { n: 'Colo-i-Suva', w: 'en:Colo-i-Suva Forest Reserve', c: 5,
      d: 'Foresta pluviale con cascate e piscine naturali a pochi chilometri dal centro di Suva.',
      f: 'Ci vivono pappagalli endemici come il kula, dal piumaggio rosso e verde.' },
    { n: 'Mercato municipale di Suva', w: 'Suva', c: 5,
      d: 'Il grande mercato della città, tra frutta tropicale, pesce e radici di kava.',
      f: 'La kava, bevanda tradizionale, si offre come segno di benvenuto nei villaggi.' },
    { n: 'Isola di Beqa', w: 'Beqa (isola)', c: 60, o: 1,
      d: 'L’isola dei «camminatori sul fuoco», davanti alla costa di Pacific Harbour, celebre anche per le immersioni con gli squali.',
      f: 'Secondo la leggenda il dono di camminare sulle pietre roventi fu concesso da uno spirito a un guerriero.' }
  ],
  ricette: [
    { n: 'Kokoda', d: 'Pesce crudo marinato nel lime e servito nel latte di cocco.',
      i: ['Pesce bianco', 'Lime', 'Latte di cocco', 'Cipolla', 'Pomodoro', 'Peperoncino', 'Cetriolo'],
      t: ['Panna', 'Maionese', 'Parmigiano'],
      p: ['Taglia il pesce a cubetti e marinalo nel succo di lime',
        'Scola il pesce quando diventa opaco',
        'Unisci latte di cocco, cipolla, pomodoro e peperoncino',
        'Servi freddo in un guscio di cocco'] },
    { n: 'Palusami', d: 'Fagottini di foglie di taro con latte di cocco, cotti nel forno di terra lovo.',
      i: ['Foglie di taro', 'Latte di cocco', 'Cipolla', 'Sale', 'Foglie di banano'],
      t: ['Formaggio', 'Panna', 'Prosciutto'],
      p: ['Sovrapponi alcune foglie di taro',
        'Riempi con latte di cocco, cipolla e sale',
        'Chiudi a fagottino avvolgendo con foglie di banano',
        'Cuoci nel forno di terra o in forno finché le foglie sono tenere'] }
  ],
  musica: { n: 'Meke', s: 'Tamburo lali e canne di bambù',
    d: 'Danze e canti narrativi che raccontano leggende e storia, accompagnati dal tamburo di legno lali.',
    sc: [0, 2, 4, 7, 9], tb: 'triangle' },
  festa: { m: 8, n: 'Festival Hibiscus', d: 'Ad agosto Suva festeggia con parate, musica e l’elezione di Miss Hibiscus.' }
});
