/* Luoghi famosi fuori dalla capitale: si raggiungono con un viaggio nel paese,
   che costa in base alla distanza (e, oltre i 250 km, un weekend intero).
   Campi come i luoghi della capitale, più citta e coordinate (lat, lon). */

G.aggiungiViaggi('IT', [
  { n: 'Piazza San Marco', w: 'Piazza San Marco', citta: 'Venezia', lat: 45.434, lon: 12.338, c: 10,
    d: 'La piazza più famosa di Venezia, con la basilica d’oro bizantina, il campanile e il Palazzo Ducale affacciato sul bacino.',
    f: 'È l’unico spazio di Venezia che si chiama «piazza»: tutti gli altri sono «campi» e «campielli».' },
  { n: 'Galleria degli Uffizi', w: 'Galleria degli Uffizi', citta: 'Firenze', lat: 43.768, lon: 11.256, c: 25,
    d: 'Uno dei musei più importanti del mondo: la Primavera e la Nascita di Venere di Botticelli, Leonardo, Michelangelo, Raffaello e Caravaggio.',
    f: 'L’edificio fu progettato da Giorgio Vasari per gli uffici dell’amministrazione dei Medici: da qui il nome.' },
  { n: 'Scavi di Pompei', w: 'Scavi archeologici di Pompei', citta: 'Pompei', lat: 40.751, lon: 14.489, c: 22,
    d: 'La città romana sepolta dall’eruzione del Vesuvio nel 79 d.C.: strade, case affrescate, terme e il foro, fermi da quasi duemila anni.',
    f: 'Le figure umane che si vedono sono calchi in gesso: dal 1863 si riempiono i vuoti lasciati dai corpi nella cenere.' }
]);
G.aggiungiViaggi('FR', [
  { n: 'Mont-Saint-Michel', w: 'Mont-Saint-Michel', citta: 'Normandia', lat: 48.636, lon: -1.511, c: 13,
    d: 'Un’abbazia medievale arroccata su un isolotto di granito nella baia tra Normandia e Bretagna, raggiungibile a piedi o in navetta.',
    f: 'Nella baia le maree sono tra le più forti d’Europa: il mare può salire di oltre 14 metri.' },
  { n: 'Castello di Chambord', w: 'Castello di Chambord', citta: 'Valle della Loira', lat: 47.616, lon: 1.517, c: 16,
    d: 'Il più grande castello della Valle della Loira, voluto da Francesco I, con centinaia di stanze e una celebre scala a doppia elica.',
    f: 'Il disegno della scala, dove chi sale e chi scende non si incontra mai, è attribuito a Leonardo da Vinci.' },
  { n: 'Promenade des Anglais', w: 'Promenade des Anglais', citta: 'Nizza', lat: 43.695, lon: 7.265, c: 0,
    d: 'Il lungomare di sette chilometri sulla Baia degli Angeli, simbolo della Costa Azzurra.',
    f: 'Prende il nome dagli inglesi che nell’Ottocento svernavano a Nizza e finanziarono la prima passeggiata.' }
]);
G.aggiungiViaggi('ES', [
  { n: 'Sagrada Família', w: 'Sagrada Família', citta: 'Barcellona', lat: 41.404, lon: 2.174, c: 26,
    d: 'La basilica di Antoni Gaudí a Barcellona, in costruzione dal 1882: facciate scolpite come foreste di pietra e vetrate di luce colorata.',
    f: 'Gaudí ci lavorò per oltre quarant’anni ed è sepolto nella cripta.' },
  { n: 'Alhambra', w: 'Alhambra', citta: 'Granada', lat: 37.176, lon: -3.588, c: 19,
    d: 'La cittadella palazzo dei sultani nasridi a Granada: cortili con fontane, stucchi finissimi e i giardini del Generalife.',
    f: 'Il nome viene dall’arabo e significa «la rossa», per il colore delle sue mura.' },
  { n: 'Plaza de España di Siviglia', w: 'Plaza de España (Siviglia)', citta: 'Siviglia', lat: 37.377, lon: -5.987, c: 0,
    d: 'Il grande emiciclo costruito per l’Esposizione iberoamericana del 1929, con un canale e panchine di ceramica dedicate alle province spagnole.',
    f: 'Le panchine in azulejos raccontano con mappe e scene la storia di ciascuna provincia.' }
]);
G.aggiungiViaggi('PT', [
  { n: 'Ponte Dom Luís I', w: 'Ponte Dom Luís I', citta: 'Porto', lat: 41.140, lon: -8.611, c: 0,
    d: 'Il ponte in ferro a due piani sul Douro che unisce Porto alle cantine del vino di Vila Nova de Gaia.',
    f: 'Fu progettato da Théophile Seyrig, ex socio di Gustave Eiffel, e inaugurato nel 1886.' },
  { n: 'Università di Coimbra', w: 'Università di Coimbra', citta: 'Coimbra', lat: 40.207, lon: -8.426, c: 14,
    d: 'Una delle università più antiche d’Europa, fondata nel 1290, con la sontuosa Biblioteca Joanina barocca.',
    f: 'Nella Biblioteca Joanina vive una colonia di pipistrelli che di notte mangia gli insetti che rovinerebbero i libri.' },
  { n: 'Tempio romano di Évora', w: 'Tempio romano di Évora', citta: 'Évora', lat: 38.573, lon: -7.907, c: 0,
    d: 'Le colonne corinzie di un tempio romano del I secolo nel centro di Évora, città patrimonio UNESCO nell’Alentejo.',
    f: 'Per secoli fu chiamato «tempio di Diana», ma con ogni probabilità era dedicato al culto dell’imperatore.' }
]);
G.aggiungiViaggi('GB', [
  { n: 'Castello di Edimburgo', w: 'Castello di Edimburgo', citta: 'Edimburgo', lat: 55.949, lon: -3.200, c: 22,
    d: 'La fortezza su una rupe vulcanica che domina Edimburgo, con i gioielli della corona scozzese e la Pietra del Destino.',
    f: 'Ogni giorno tranne la domenica, all’una in punto, spara il cannone dell’una, il «One o’Clock Gun».' },
  { n: 'Università di Oxford', w: 'Università di Oxford', citta: 'Oxford', lat: 51.754, lon: -1.254, c: 10,
    d: 'La più antica università del mondo anglofono: college con chiostri, biblioteche e prati curati.',
    f: 'Dalla Biblioteca Bodleiana non si portano via libri: nel 1645 il prestito fu negato perfino al re Carlo I.' },
  { n: 'Terme romane di Bath', w: 'Terme romane di Bath', citta: 'Bath', lat: 51.381, lon: -2.360, c: 30,
    d: 'Le terme costruite dai Romani intorno a una sorgente calda, nel cuore di una città elegante in pietra color miele.',
    f: 'L’acqua sgorga a circa 46 gradi da una sorgente naturale che non si è mai fermata.' }
]);
G.aggiungiViaggi('IE', [
  { n: 'Scogliere di Moher', w: 'Scogliere di Moher', citta: 'Contea di Clare', lat: 52.972, lon: -9.426, c: 12,
    d: 'Pareti di roccia alte fino a 214 metri sull’Atlantico, sulla costa occidentale dell’Irlanda.',
    f: 'Nelle giornate limpide si vedono le isole Aran e le montagne del Connemara.' },
  { n: 'Galway', w: 'Galway', citta: 'Galway', lat: 53.271, lon: -9.057, c: 0,
    d: 'Città universitaria della costa ovest, con pub di musica tradizionale e le strade colorate del Latin Quarter.',
    f: 'Qui è nato l’anello di Claddagh, con due mani che reggono un cuore incoronato.' },
  { n: 'Ring of Kerry', w: 'Ring of Kerry', citta: 'Contea di Kerry', lat: 51.95, lon: -9.80, c: 0,
    d: 'Un anello panoramico di 179 km nella penisola di Iveragh, tra laghi, montagne e villaggi di pescatori.',
    f: 'Le corriere turistiche lo percorrono tutte in senso antiorario, per non incrociarsi sulle strade strette.' }
]);
G.aggiungiViaggi('DE', [
  { n: 'Castello di Neuschwanstein', w: 'Castello di Neuschwanstein', citta: 'Baviera', lat: 47.558, lon: 10.750, c: 21,
    d: 'Il castello da fiaba voluto da Ludovico II di Baviera ai piedi delle Alpi, con sale ispirate alle opere di Wagner.',
    f: 'Ludovico II ci abitò solo pochi mesi: morì nel 1886, prima che fosse finito.' },
  { n: 'Duomo di Colonia', w: 'Duomo di Colonia', citta: 'Colonia', lat: 50.941, lon: 6.958, c: 0,
    d: 'Una delle più grandi cattedrali gotiche del mondo, con le guglie alte 157 metri accanto alla stazione.',
    f: 'I lavori durarono più di seicento anni: cominciati nel 1248, finirono nel 1880.' },
  { n: 'Marienplatz', w: 'Marienplatz', citta: 'Monaco di Baviera', lat: 48.137, lon: 11.575, c: 0,
    d: 'Il cuore di Monaco, con il municipio neogotico e il carillon che ogni giorno mette in scena le sue figure danzanti.',
    f: 'Il Glockenspiel del municipio ha 43 campane e 32 figure a grandezza naturale.' }
]);
G.aggiungiViaggi('AT', [
  { n: 'Casa natale di Mozart', w: 'Casa natale di Mozart', citta: 'Salisburgo', lat: 47.800, lon: 13.043, c: 15,
    d: 'La casa gialla della Getreidegasse dove nel 1756 nacque Wolfgang Amadeus Mozart, oggi museo con i suoi strumenti.',
    f: 'La famiglia Mozart abitò al terzo piano per 26 anni.' },
  { n: 'Hallstatt', w: 'Hallstatt', citta: 'Salzkammergut', lat: 47.562, lon: 13.649, c: 0,
    d: 'Un villaggio di case colorate tra un lago e le montagne, con una miniera di sale sfruttata da migliaia di anni.',
    f: 'Dà il nome a un’intera epoca della preistoria europea: la cultura di Hallstatt.' }
]);
G.aggiungiViaggi('CH', [
  { n: 'Cervino', w: 'Cervino', citta: 'Zermatt', lat: 45.976, lon: 7.658, c: 0,
    d: 'La piramide di roccia alta 4.478 metri al confine con l’Italia, da ammirare da Zermatt, villaggio senza auto.',
    f: 'Per decenni la sua sagoma è comparsa sulle confezioni del cioccolato Toblerone.' },
  { n: 'Kapellbrücke', w: 'Kapellbrücke', citta: 'Lucerna', lat: 47.052, lon: 8.308, c: 0,
    d: 'Il ponte coperto in legno sul fiume Reuss, decorato con dipinti del Seicento, simbolo di Lucerna.',
    f: 'È considerato il più antico ponte coperto in legno d’Europa; dopo l’incendio del 1993 fu in gran parte ricostruito.' },
  { n: 'Jet d’eau', w: 'Jet d\'eau', citta: 'Ginevra', lat: 46.207, lon: 6.155, c: 0,
    d: 'La fontana sul lago Lemano che lancia l’acqua a 140 metri d’altezza, simbolo di Ginevra.',
    f: 'Nacque nel 1886 come semplice valvola di sfogo di un impianto idraulico.' }
]);
G.aggiungiViaggi('NL', [
  { n: 'Mulini di Kinderdijk', w: 'Kinderdijk', citta: 'Olanda Meridionale', lat: 51.884, lon: 4.639, c: 18,
    d: 'Diciannove mulini a vento del Settecento lungo i canali, costruiti per tenere asciutta una terra sotto il livello del mare.',
    f: 'Il nome significa «diga dei bambini», da una leggenda su una culla salvata dall’alluvione del 1421.' },
  { n: 'Keukenhof', w: 'Keukenhof', citta: 'Lisse', lat: 52.270, lon: 4.546, c: 20,
    d: 'Il parco dove in primavera fioriscono milioni di tulipani, giacinti e narcisi.',
    f: 'Apre solo per circa otto settimane all’anno, tra marzo e maggio.' },
  { n: 'Mauritshuis', w: 'Mauritshuis', citta: 'L’Aia', lat: 52.080, lon: 4.314, c: 20,
    d: 'Il museo dell’Aia con i capolavori del Secolo d’oro olandese, tra cui la Ragazza con l’orecchino di perla di Vermeer.',
    f: 'All’Aia ha sede il governo dei Paesi Bassi, ma la capitale è Amsterdam.' }
]);
G.aggiungiViaggi('BE', [
  { n: 'Cattedrale di San Bavone', w: 'Cattedrale di San Bavone (Gand)', citta: 'Gand', lat: 51.053, lon: 3.727, c: 16,
    d: 'Nella cattedrale di Gand si ammira il Polittico dell’Agnello mistico dei fratelli van Eyck, terminato nel 1432.',
    f: 'È una delle opere più rubate della storia: un pannello sparito nel 1934 non è mai stato ritrovato.' },
  { n: 'Cattedrale di Anversa', w: 'Cattedrale di Nostra Signora (Anversa)', citta: 'Anversa', lat: 51.220, lon: 4.402, c: 12,
    d: 'La cattedrale gotica più alta del Belgio, con quattro grandi tele di Rubens.',
    f: 'Anversa è la capitale mondiale del commercio dei diamanti grezzi.' }
]);
G.aggiungiViaggi('LU', [
  { n: 'Abbazia di Echternach', w: 'Abbazia di Echternach', citta: 'Echternach', lat: 49.812, lon: 6.421, c: 0,
    d: 'L’abbazia benedettina fondata da san Villibrordo nel 698, nella cittadina più antica del Lussemburgo.',
    f: 'Ogni martedì di Pentecoste vi si svolge una processione danzante, patrimonio immateriale dell’UNESCO.' },
  { n: 'Schengen', w: 'Schengen', citta: 'Mosella', lat: 49.471, lon: 6.362, c: 0,
    d: 'Il villaggio di vigneti sulla Mosella dove nel 1985 fu firmato l’accordo per abolire i controlli alle frontiere interne.',
    f: 'Qui si toccano i confini di Lussemburgo, Germania e Francia.' }
]);
G.aggiungiViaggi('DK', [
  { n: 'Legoland Billund', w: 'Legoland Billund', citta: 'Billund', lat: 55.735, lon: 9.127, c: 60,
    d: 'Il primo parco Legoland, aperto nel 1968 accanto alla fabbrica dove nascono i mattoncini.',
    f: '«Lego» viene dal danese «leg godt», che significa «gioca bene».' },
  { n: 'Skagen', w: 'Skagen', citta: 'Jutland settentrionale', lat: 57.720, lon: 10.580, c: 0,
    d: 'La punta più a nord della Danimarca, dove si incontrano due mari, amata dai pittori dell’Ottocento per la sua luce.',
    f: 'Sulla spiaggia di Grenen si può stare con un piede nello Skagerrak e l’altro nel Kattegat.' },
  { n: 'Den Gamle By', w: 'Den Gamle By', citta: 'Aarhus', lat: 56.159, lon: 10.192, c: 25,
    d: 'Il museo all’aperto di Aarhus: case danesi di epoche diverse ricostruite come in una piccola città.',
    f: 'Aperto nel 1914, fu il primo museo all’aperto al mondo dedicato alla vita di città.' }
]);
G.aggiungiViaggi('SE', [
  { n: 'Icehotel', w: 'Icehotel', citta: 'Jukkasjärvi', lat: 67.851, lon: 20.594, c: 30,
    d: 'L’albergo di ghiaccio della Lapponia svedese, scolpito ogni inverno con il ghiaccio del fiume Torne.',
    f: 'Nelle notti limpide d’inverno da qui si vede spesso l’aurora boreale.' },
  { n: 'Visby', w: 'Visby', citta: 'Gotland', lat: 57.639, lon: 18.296, c: 0,
    d: 'La città anseatica dell’isola di Gotland, chiusa da oltre tre chilometri di mura medievali con decine di torri.',
    f: 'È una delle città medievali murate meglio conservate del Nord Europa, patrimonio UNESCO.' }
]);
G.aggiungiViaggi('NO', [
  { n: 'Geirangerfjord', w: 'Geirangerfjord', citta: 'Møre og Romsdal', lat: 62.101, lon: 7.094, c: 0,
    d: 'Un fiordo stretto tra pareti alte centinaia di metri e cascate come le Sette Sorelle, patrimonio UNESCO.',
    f: 'D’estate grandi navi da crociera risalgono il fiordo per circa quindici chilometri tra le montagne.' },
  { n: 'Bryggen', w: 'Bryggen', citta: 'Bergen', lat: 60.397, lon: 5.324, c: 0,
    d: 'Le case di legno colorate del porto anseatico di Bergen, dove i mercanti tedeschi commerciavano il merluzzo essiccato.',
    f: 'Bergen è una delle città più piovose d’Europa: piove in media per più di 200 giorni all’anno.' },
  { n: 'Tromsø', w: 'Tromsø', citta: 'Tromsø', lat: 69.649, lon: 18.955, c: 0,
    d: 'La città oltre il circolo polare artico dove d’inverno si inseguono le aurore boreali e d’estate il sole non tramonta.',
    f: 'Da fine novembre a metà gennaio il sole non sorge mai: è la notte polare.' }
]);
G.aggiungiViaggi('FI', [
  { n: 'Villaggio di Babbo Natale', w: 'en:Santa Claus Village', citta: 'Rovaniemi', lat: 66.544, lon: 25.847, c: 0,
    d: 'Il villaggio di Babbo Natale a Rovaniemi, sul circolo polare artico, con l’ufficio postale che risponde alle letterine.',
    f: 'Una linea bianca segna il circolo polare artico: si può saltare da una parte all’altra.' },
  { n: 'Castello di Turku', w: 'Castello di Turku', citta: 'Turku', lat: 60.436, lon: 22.229, c: 15,
    d: 'Il castello medievale alla foce del fiume Aura, a Turku, l’antica capitale della Finlandia.',
    f: 'Turku fu la capitale fino al 1812, quando lo zar la spostò a Helsinki.' },
  { n: 'Olavinlinna', w: 'Olavinlinna', citta: 'Savonlinna', lat: 61.864, lon: 28.900, c: 12,
    d: 'Il castello del Quattrocento su un isolotto tra due laghi, sede ogni estate di un festival d’opera.',
    f: 'La Finlandia ha quasi 190.000 laghi.' }
]);
G.aggiungiViaggi('IS', [
  { n: 'Jökulsárlón', w: 'Jökulsárlón', citta: 'Islanda meridionale', lat: 64.048, lon: -16.179, c: 0,
    d: 'La laguna glaciale dove si staccano iceberg dal Vatnajökull, che poi si arenano sulla «spiaggia dei diamanti».',
    f: 'Qui sono state girate scene di due film di James Bond.' },
  { n: 'Skógafoss', w: 'Skógafoss', citta: 'Islanda meridionale', lat: 63.532, lon: -19.511, c: 0,
    d: 'Una cascata larga 25 metri che precipita da 60 metri; nelle giornate di sole disegna un doppio arcobaleno.',
    f: 'Secondo la leggenda il colono vichingo Þrasi nascose un forziere d’oro dietro la cascata.' }
]);
G.aggiungiViaggi('EE', [
  { n: 'Tartu', w: 'Tartu', citta: 'Tartu', lat: 58.378, lon: 26.729, c: 0,
    d: 'La città universitaria dell’Estonia, con l’ateneo fondato nel 1632 e la statua degli studenti che si baciano.',
    f: 'Nel 2024 è stata Capitale europea della cultura.' },
  { n: 'Castello di Kuressaare', w: 'en:Kuressaare Castle', citta: 'Saaremaa', lat: 58.247, lon: 22.479, c: 10,
    d: 'L’unico castello medievale in pietra dei paesi baltici arrivato intatto fino a oggi, sull’isola di Saaremaa.',
    f: 'Sull’isola c’è il cratere di Kaali, scavato da un meteorite caduto alcune migliaia di anni fa.' }
]);
G.aggiungiViaggi('LV', [
  { n: 'Palazzo di Rundāle', w: 'Palazzo di Rundāle', citta: 'Rundāle', lat: 56.414, lon: 24.025, c: 16,
    d: 'La «Versailles lettone»: un palazzo barocco progettato da Bartolomeo Rastrelli, l’architetto del Palazzo d’Inverno.',
    f: 'Rastrelli, figlio di uno scultore fiorentino, lavorò soprattutto per gli zar a San Pietroburgo.' },
  { n: 'Castello di Turaida', w: 'Castello di Turaida', citta: 'Sigulda', lat: 57.183, lon: 24.850, c: 10,
    d: 'Un castello di mattoni rossi nella valle del Gauja, la «Svizzera della Lettonia», tra boschi e grotte di arenaria.',
    f: 'La leggenda della «Rosa di Turaida» racconta di una ragazza che preferì la morte al disonore.' }
]);
G.aggiungiViaggi('LT', [
  { n: 'Collina delle croci', w: 'Collina delle Croci', citta: 'Šiauliai', lat: 56.015, lon: 23.416, c: 0,
    d: 'Una collina coperta da oltre centomila croci lasciate dai pellegrini, vicino a Šiauliai.',
    f: 'In epoca sovietica fu spianata più volte, ma ogni volta le croci ricomparivano.' },
  { n: 'Istmo di Curlandia', w: 'Istmo di Curlandia', citta: 'Nida', lat: 55.300, lon: 21.000, c: 0,
    d: 'Una lingua di sabbia lunga 98 km tra la laguna e il Baltico, con dune alte decine di metri e boschi di pini.',
    f: 'È divisa tra Lituania e Russia ed è patrimonio UNESCO.' }
]);
G.aggiungiViaggi('PL', [
  { n: 'Piazza del Mercato di Cracovia', w: 'Rynek Główny', citta: 'Cracovia', lat: 50.062, lon: 19.937, c: 0,
    d: 'La grande piazza medievale di Cracovia, con il Mercato dei tessuti e la basilica di Santa Maria.',
    f: 'Ogni ora dalla torre di Santa Maria un trombettiere suona l’hejnał, che si interrompe a metà.' },
  { n: 'Miniera di sale di Wieliczka', w: 'Miniera di sale di Wieliczka', citta: 'Wieliczka', lat: 49.983, lon: 20.054, c: 30,
    d: 'Una miniera di sale scavata per sette secoli, con gallerie, laghi sotterranei e cappelle scolpite nel sale.',
    f: 'La cappella di Santa Kinga è lunga 54 metri ed è tutta di sale, lampadari compresi.' },
  { n: 'Danzica', w: 'Danzica', citta: 'Danzica', lat: 54.352, lon: 18.646, c: 0,
    d: 'Città portuale sul Baltico con le case colorate dei mercanti, dove nel 1980 nacque il sindacato Solidarność.',
    f: 'Il 1º settembre 1939 la Seconda guerra mondiale cominciò qui, a Westerplatte.' }
]);
G.aggiungiViaggi('CZ', [
  { n: 'Český Krumlov', w: 'Český Krumlov', citta: 'Boemia meridionale', lat: 48.813, lon: 14.318, c: 0,
    d: 'Una cittadina medievale in un’ansa della Moldava, dominata da un castello con un teatro barocco ancora funzionante.',
    f: 'Il teatro del castello conserva le macchine sceniche originali del Settecento.' },
  { n: 'Karlovy Vary', w: 'Karlovy Vary', citta: 'Karlovy Vary', lat: 50.231, lon: 12.872, c: 0,
    d: 'La città termale più famosa della Boemia, con colonnati e sorgenti calde da bere con le apposite tazzine.',
    f: 'Ogni estate ospita uno dei festival del cinema più antichi del mondo.' }
]);
G.aggiungiViaggi('SK', [
  { n: 'Alti Tatra', w: 'Alti Tatra', citta: 'Štrbské pleso', lat: 49.119, lon: 20.063, c: 0,
    d: 'Le montagne più alte dei Carpazi, con laghi glaciali come lo Štrbské pleso e vette oltre i 2.600 metri.',
    f: 'La cima più alta, il Gerlachovský štít, supera i 2.650 metri.' },
  { n: 'Castello di Spiš', w: 'Castello di Spiš', citta: 'Spiš', lat: 49.000, lon: 20.768, c: 10,
    d: 'Le rovine di uno dei castelli più grandi dell’Europa centrale, su una collina di travertino.',
    f: 'Le sue mura racchiudono più di quattro ettari.' }
]);
G.aggiungiViaggi('HU', [
  { n: 'Lago Balaton', w: 'Balaton', citta: 'Tihany', lat: 46.914, lon: 17.889, c: 0,
    d: 'Il più grande lago dell’Europa centrale, il «mare ungherese», con spiagge, vigneti e la penisola di Tihany.',
    f: 'È lungo 77 km ma profondo in media poco più di tre metri: d’estate l’acqua si scalda in fretta.' },
  { n: 'Eger', w: 'Eger', citta: 'Eger', lat: 47.902, lon: 20.377, c: 0,
    d: 'Città barocca con il castello famoso per l’assedio turco del 1552 e il vino rosso «Sangue di toro».',
    f: 'Si racconta che i difensori bevessero vino rosso e che i turchi lo credessero sangue di toro.' }
]);
G.aggiungiViaggi('SI', [
  { n: 'Grotte di Postumia', w: 'Grotte di Postumia', citta: 'Postumia', lat: 45.783, lon: 14.204, c: 35,
    d: 'Ventiquattro chilometri di gallerie scavate dall’acqua nel Carso, visitabili in parte con un trenino.',
    f: 'Ci vive il proteo, un anfibio cieco che in Slovenia chiamano «pesce umano».' },
  { n: 'Pirano', w: 'Pirano', citta: 'Pirano', lat: 45.528, lon: 13.568, c: 0,
    d: 'Una cittadina veneziana sul mare, con piazza Tartini e un campanile modellato su quello di San Marco.',
    f: 'Qui nacque il violinista Giuseppe Tartini, a cui è dedicata la piazza.' }
]);
G.aggiungiViaggi('HR', [
  { n: 'Mura di Dubrovnik', w: 'Mura di Ragusa', citta: 'Dubrovnik', lat: 42.641, lon: 18.108, c: 35,
    d: 'Quasi due chilometri di mura medievali intorno alla città vecchia di Dubrovnik, l’antica Repubblica di Ragusa.',
    f: 'La Repubblica di Ragusa abolì il commercio degli schiavi già nel 1416.' },
  { n: 'Palazzo di Diocleziano', w: 'Palazzo di Diocleziano', citta: 'Spalato', lat: 43.508, lon: 16.440, c: 0,
    d: 'Il palazzo che l’imperatore Diocleziano si fece costruire per la vecchiaia: oggi migliaia di persone vivono dentro le sue mura.',
    f: 'Il peristilio, la piazza colonnata del palazzo, è ancora il cuore della vita di Spalato.' }
]);
G.aggiungiViaggi('GR', [
  { n: 'Oia', w: 'Oia (Grecia)', citta: 'Santorini', lat: 36.461, lon: 25.376, c: 0,
    d: 'Case bianche e cupole blu sull’orlo della caldera di un vulcano, famose per i tramonti.',
    f: 'La caldera nacque da una delle più grandi eruzioni della storia, circa 3.600 anni fa.' },
  { n: 'Meteore', w: 'Meteora (Grecia)', citta: 'Tessaglia', lat: 39.714, lon: 21.631, c: 5,
    d: 'Monasteri ortodossi costruiti in cima a pinnacoli di roccia in Tessaglia.',
    f: 'Fino agli anni Venti del Novecento in alcuni monasteri si saliva solo con reti tirate da argani.' },
  { n: 'Delfi', w: 'Delfi', citta: 'Focide', lat: 38.482, lon: 22.501, c: 12,
    d: 'Il santuario di Apollo sulle pendici del Parnaso, dove la Pizia pronunciava gli oracoli.',
    f: 'Per i Greci era l’«ombelico del mondo», segnato da una pietra chiamata omphalos.' }
]);
G.aggiungiViaggi('MT', [
  { n: 'Comino e la Laguna Blu', w: 'Comino (isola)', citta: 'Comino', lat: 36.011, lon: 14.335, c: 20,
    d: 'Un isolotto quasi disabitato tra Malta e Gozo, con la Laguna Blu dall’acqua turchese.',
    f: 'Sull’isola vivono stabilmente solo poche persone.' },
  { n: 'Marsaxlokk', w: 'Marsaxlokk', citta: 'Marsaxlokk', lat: 35.842, lon: 14.543, c: 0,
    d: 'Il villaggio di pescatori con le barche colorate, i luzzu, e il mercato del pesce della domenica.',
    f: 'Sulla prua dei luzzu è dipinto l’occhio di Osiride, che secondo la tradizione protegge i pescatori.' }
]);
G.aggiungiViaggi('CY', [
  { n: 'Mosaici di Pafo', w: 'en:Nea Paphos (ancient city)', citta: 'Pafo', lat: 34.757, lon: 32.406, c: 5,
    d: 'Ville romane con alcuni dei mosaici più belli del Mediterraneo, nella Pafo antica.',
    f: 'Secondo il mito Afrodite nacque dalla spuma del mare poco lontano, a Petra tou Romiou.' },
  { n: 'Monastero di Kykkos', w: 'Monastero di Kykkos', citta: 'Monti Troodos', lat: 34.983, lon: 32.741, c: 5,
    d: 'Il monastero più ricco di Cipro, tra i boschi dei monti Troodos, custode di un’icona attribuita a san Luca.',
    f: 'Il primo presidente di Cipro, l’arcivescovo Makarios III, vi entrò da ragazzo come novizio.' }
]);
G.aggiungiViaggi('RO', [
  { n: 'Castello di Bran', w: 'Castello di Bran', citta: 'Transilvania', lat: 45.515, lon: 25.367, c: 15,
    d: 'Il castello sui Carpazi legato alla leggenda di Dracula, al valico tra Transilvania e Valacchia.',
    f: 'Bram Stoker non visitò mai la Romania: il legame con il castello è nato soprattutto con il turismo.' },
  { n: 'Sibiu', w: 'Sibiu', citta: 'Sibiu', lat: 45.797, lon: 24.152, c: 0,
    d: 'Una città sassone della Transilvania, con piazze colorate e tetti dagli abbaini a forma di occhi.',
    f: 'Gli abbaini «a occhio», che sembrano guardare i passanti, servivano ad arieggiare i sottotetti.' },
  { n: 'Delta del Danubio', w: 'Delta del Danubio', citta: 'Tulcea', lat: 45.180, lon: 28.800, c: 0,
    d: 'Una delle zone umide più grandi d’Europa: canali, canneti e oltre 300 specie di uccelli.',
    f: 'Il delta avanza ogni anno verso il Mar Nero con i sedimenti portati dal fiume.' }
]);
G.aggiungiViaggi('BG', [
  { n: 'Plovdiv', w: 'Plovdiv', citta: 'Plovdiv', lat: 42.144, lon: 24.749, c: 0,
    d: 'Una delle città più antiche d’Europa ancora abitate, con un teatro romano e case colorate dell’Ottocento.',
    f: 'Nel 2019 è stata Capitale europea della cultura insieme a Matera.' },
  { n: 'Fortezza di Tsarevets', w: 'en:Tsarevets (fortress)', citta: 'Veliko Tărnovo', lat: 43.083, lon: 25.652, c: 6,
    d: 'La fortezza degli zar bulgari medievali su una collina avvolta da un’ansa del fiume Jantra.',
    f: 'Nelle sere d’estate le mura si accendono con uno spettacolo di luci e suoni.' }
]);
G.aggiungiViaggi('RS', [
  { n: 'Monastero di Studenica', w: 'Monastero di Studenica', citta: 'Kraljevo', lat: 43.486, lon: 20.532, c: 0,
    d: 'Il monastero fondato nel XII secolo da Stefano Nemanja, con chiese di marmo bianco e affreschi bizantini.',
    f: 'È patrimonio UNESCO dal 1986.' },
  { n: 'Đavolja Varoš', w: 'Đavolja Varoš', citta: 'Kuršumlija', lat: 42.995, lon: 21.408, c: 5,
    d: 'Oltre duecento pinnacoli di terra con un «cappello» di pietra, scolpiti dall’erosione.',
    f: 'Il nome significa «Città del diavolo».' }
]);
G.aggiungiViaggi('BA', [
  { n: 'Cascate di Kravica', w: 'en:Kravica (waterfall)', citta: 'Ljubuški', lat: 43.156, lon: 17.608, c: 10,
    d: 'Una cascata a ventaglio di circa 25 metri sul fiume Trebižat, con un laghetto dove ci si tuffa d’estate.',
    f: 'Si trova a circa 40 km da Mostar, verso il confine con la Croazia.' },
  { n: 'Jajce', w: 'Jajce', citta: 'Jajce', lat: 44.341, lon: 17.270, c: 0,
    d: 'Una cittadina fortificata dove il fiume Pliva si getta nel Vrbas con una cascata in pieno centro.',
    f: 'Qui nel 1943 fu proclamata la nascita della Jugoslavia federale.' }
]);
G.aggiungiViaggi('ME', [
  { n: 'Città vecchia di Budva', w: 'Budua', citta: 'Budva', lat: 42.279, lon: 18.837, c: 0,
    d: 'Una città vecchia veneziana chiusa da mura sul mare, con spiagge lungo tutta la riviera.',
    f: 'Poco lontano c’è Sveti Stefan, un isolotto-villaggio trasformato in resort di lusso.' },
  { n: 'Parco nazionale del Durmitor', w: 'Parco nazionale del Durmitor', citta: 'Žabljak', lat: 43.150, lon: 19.080, c: 3,
    d: 'Montagne calcaree, diciotto laghi glaciali e il canyon del Tara, il più profondo d’Europa.',
    f: 'Il canyon del Tara arriva a circa 1.300 metri di profondità.' }
]);
G.aggiungiViaggi('AL', [
  { n: 'Butrinto', w: 'Butrinto', citta: 'Saranda', lat: 39.746, lon: 20.020, c: 10,
    d: 'Una città antica tra lagune e boschi, con un teatro greco, terme romane e mura veneziane.',
    f: 'Virgilio, nell’Eneide, ne attribuisce la fondazione a esuli troiani.' },
  { n: 'Argirocastro', w: 'Argirocastro', citta: 'Argirocastro', lat: 40.075, lon: 20.139, c: 0,
    d: 'La «città di pietra», con case ottomane dai tetti di lastre grigie sotto un grande castello.',
    f: 'Qui nacque lo scrittore Ismail Kadare.' }
]);
G.aggiungiViaggi('MK', [
  { n: 'Ocrida', w: 'Ocrida', citta: 'Ocrida', lat: 41.117, lon: 20.802, c: 0,
    d: 'Città sull’omonimo lago, con la chiesa di San Giovanni a Kaneo a picco sull’acqua.',
    f: 'Il lago di Ocrida è uno dei più antichi d’Europa: esiste da oltre un milione di anni.' },
  { n: 'Bitola', w: 'Bitola', citta: 'Bitola', lat: 41.031, lon: 21.335, c: 0,
    d: 'La «città dei consoli», con la via pedonale Širok Sokak e le rovine dell’antica Heraclea Lyncestis.',
    f: 'Mustafa Kemal Atatürk studiò qui all’accademia militare.' }
]);
G.aggiungiViaggi('MD', [
  { n: 'Fortezza di Soroca', w: 'en:Soroca Fortress', citta: 'Soroca', lat: 48.159, lon: 28.300, c: 3,
    d: 'Una fortezza circolare sul fiume Nistro, voluta da Stefano il Grande e rifatta in pietra da suo figlio.',
    f: 'Soroca è chiamata la «capitale dei rom» della Moldavia.' }
]);
G.aggiungiViaggi('JP', [
  { n: 'Fushimi Inari-taisha', w: 'Fushimi Inari-taisha', citta: 'Kyoto', lat: 34.967, lon: 135.773, c: 0,
    d: 'Il santuario shintoista di Kyoto, con migliaia di torii arancioni che formano gallerie sul monte Inari.',
    f: 'Ogni torii è stato donato da una persona o da un’azienda, il cui nome è inciso sul retro.' },
  { n: 'Tōdai-ji', w: 'Tōdai-ji', citta: 'Nara', lat: 34.689, lon: 135.840, c: 6,
    d: 'Il tempio di Nara con un Buddha di bronzo alto 15 metri, dentro uno degli edifici di legno più grandi del mondo.',
    f: 'Nel parco intorno vivono oltre mille cervi, che fanno l’inchino per avere i biscotti.' },
  { n: 'Santuario di Itsukushima', w: 'Santuario di Itsukushima', citta: 'Miyajima', lat: 34.296, lon: 132.320, c: 3,
    d: 'Il santuario di Miyajima con il grande torii rosso che, con l’alta marea, sembra galleggiare sul mare.',
    f: 'Per secoli sull’isola non si poteva né nascere né morire, per mantenerla pura.' }
]);
G.aggiungiViaggi('KR', [
  { n: 'Gyeongju', w: 'Gyeongju', citta: 'Gyeongju', lat: 35.856, lon: 129.224, c: 0,
    d: 'L’antica capitale del regno di Silla, un «museo senza pareti» con tombe a tumulo, templi e osservatori.',
    f: 'Fu capitale per quasi mille anni, dal 57 a.C. al 935.' },
  { n: 'Busan', w: 'Busan', citta: 'Busan', lat: 35.180, lon: 129.075, c: 0,
    d: 'La seconda città della Corea: spiagge, il grande mercato del pesce Jagalchi e il villaggio colorato di Gamcheon.',
    f: 'Il suo porto è tra i più trafficati del mondo per i container.' },
  { n: 'Isola di Jeju', w: 'Isola di Jeju', citta: 'Jeju', lat: 33.400, lon: 126.550, c: 0,
    d: 'Un’isola vulcanica con il monte Hallasan, gallerie di lava e le haenyeo, le pescatrici in apnea.',
    f: 'Le haenyeo si immergono senza bombole; la loro cultura è patrimonio immateriale dell’UNESCO.' }
]);
G.aggiungiViaggi('CN', [
  { n: 'Esercito di terracotta', w: 'Esercito di terracotta', citta: 'Xi’an', lat: 34.385, lon: 109.273, c: 15,
    d: 'Migliaia di guerrieri di terracotta a grandezza naturale, sepolti con il primo imperatore Qin Shi Huang.',
    f: 'Furono scoperti per caso nel 1974 da contadini che scavavano un pozzo.' },
  { n: 'Il Bund di Shanghai', w: 'en:The Bund', citta: 'Shanghai', lat: 31.240, lon: 121.490, c: 0,
    d: 'Il lungofiume di Shanghai, con i palazzi coloniali da una parte e i grattacieli di Pudong dall’altra.',
    f: 'La Shanghai Tower, alta 632 metri, è il grattacielo più alto della Cina.' },
  { n: 'Fiume Li', w: 'Lijiang (fiume)', citta: 'Guilin', lat: 25.000, lon: 110.400, c: 30,
    d: 'Colline carsiche a pan di zucchero lungo il fiume Li, tra Guilin e Yangshuo, da percorrere in barca.',
    f: 'Questo paesaggio è disegnato sulla banconota cinese da 20 yuan.' }
]);
G.aggiungiViaggi('IN', [
  { n: 'Hawa Mahal', w: 'Hawa Mahal', citta: 'Jaipur', lat: 26.924, lon: 75.827, c: 2,
    d: 'Il «palazzo dei venti» di Jaipur, una facciata rosa con centinaia di finestrelle da cui le donne di corte guardavano la strada.',
    f: 'Jaipur è la «città rosa»: fu dipinta così nel 1876 per la visita del principe di Galles.' },
  { n: 'Ghat di Varanasi', w: 'Varanasi', citta: 'Varanasi', lat: 25.317, lon: 83.010, c: 0,
    d: 'La città sacra sul Gange, con le scalinate dei ghat dove all’alba ci si bagna e la sera si celebra l’aarti.',
    f: 'È una delle città abitate senza interruzioni più antiche del mondo.' },
  { n: 'Tempio d’oro', w: 'Tempio d\'Oro', citta: 'Amritsar', lat: 31.620, lon: 74.876, c: 0,
    d: 'Il luogo più sacro dei sikh, rivestito d’oro al centro di una vasca d’acqua, ad Amritsar.',
    f: 'La sua cucina comunitaria serve gratis pasti a decine di migliaia di persone ogni giorno.' }
]);
G.aggiungiViaggi('TH', [
  { n: 'Wat Phra That Doi Suthep', w: 'en:Wat Phra That Doi Suthep', citta: 'Chiang Mai', lat: 18.805, lon: 98.922, c: 1,
    d: 'Il tempio sulla montagna che domina Chiang Mai, con uno stupa dorato e una scalinata di oltre trecento gradini.',
    f: 'Secondo la leggenda il luogo fu scelto da un elefante bianco che salì fin quassù.' },
  { n: 'Isole Phi Phi', w: 'Isole Phi Phi', citta: 'Krabi', lat: 7.740, lon: 98.770, c: 10,
    d: 'Isole di roccia calcarea con acque turchesi nel mare delle Andamane, tra Phuket e Krabi.',
    f: 'Maya Bay divenne famosa con il film The Beach del 2000.' }
]);
G.aggiungiViaggi('MA', [
  { n: 'Piazza Jemaa el-Fna', w: 'Jamaa el Fna', citta: 'Marrakech', lat: 31.626, lon: -7.989, c: 0,
    d: 'La piazza di Marrakech che al tramonto si riempie di bancarelle di cibo, musicisti, cantastorie e incantatori di serpenti.',
    f: 'Nel 2001 l’UNESCO la proclamò capolavoro del patrimonio orale dell’umanità.' },
  { n: 'Chefchaouen', w: 'Chefchaouen', citta: 'Chefchaouen', lat: 35.171, lon: -5.270, c: 0,
    d: 'La «perla blu» del Rif, con vicoli e case dipinti in tutte le sfumature dell’azzurro.',
    f: 'Fu fondata nel 1471 come piccola fortezza.' },
  { n: 'Dune dell’Erg Chebbi', w: 'Erg Chebbi', citta: 'Merzouga', lat: 31.150, lon: -3.970, c: 0,
    d: 'Le dune dorate dell’Erg Chebbi, alle porte del Sahara, da raggiungere a dorso di dromedario.',
    f: 'Alcune dune superano i 150 metri di altezza.' }
]);
G.aggiungiViaggi('EG', [
  { n: 'Tempio di Karnak', w: 'Tempio di Karnak', citta: 'Luxor', lat: 25.718, lon: 32.657, c: 12,
    d: 'Il più grande complesso di templi dell’antico Egitto, con la sala ipostila di 134 colonne colossali.',
    f: 'Fu ampliato per circa duemila anni da oltre trenta faraoni.' },
  { n: 'Abu Simbel', w: 'Abu Simbel', citta: 'Assuan', lat: 22.337, lon: 31.626, c: 20,
    d: 'I templi di Ramses II scolpiti nella roccia, con quattro statue sedute alte circa 20 metri.',
    f: 'Negli anni Sessanta furono tagliati a blocchi e rimontati più in alto, per salvarli dalle acque del lago Nasser.' },
  { n: 'Bibliotheca Alexandrina', w: 'Bibliotheca Alexandrina', citta: 'Alessandria', lat: 31.209, lon: 29.909, c: 5,
    d: 'La moderna biblioteca di Alessandria, un grande disco inclinato verso il mare che ricorda l’antica biblioteca.',
    f: 'Il muro esterno è inciso con lettere di oltre cento alfabeti del mondo.' }
]);
G.aggiungiViaggi('SN', [
  { n: 'Saint-Louis', w: 'Saint-Louis (Senegal)', citta: 'Saint-Louis', lat: 16.025, lon: -16.505, c: 0,
    d: 'L’antica capitale coloniale su un’isola alla foce del fiume Senegal, con case dai balconi in ferro battuto.',
    f: 'Il ponte Faidherbe, in ferro, la collega alla terraferma dal 1897.' },
  { n: 'Delta del Saloum', w: 'Delta del Saloum', citta: 'Sine-Saloum', lat: 13.850, lon: -16.600, c: 0,
    d: 'Un labirinto di mangrovie, isole e canali nel delta del Saloum, da girare in piroga.',
    f: 'Alcune isole sono fatte di conchiglie accumulate dagli abitanti nel corso dei secoli.' }
]);
G.aggiungiViaggi('KE', [
  { n: 'Fort Jesus', w: 'en:Fort Jesus', citta: 'Mombasa', lat: -4.063, lon: 39.680, c: 15,
    d: 'La fortezza costruita dai portoghesi nel 1593 a Mombasa, affacciata sull’oceano Indiano.',
    f: 'Il progetto è dell’architetto italiano Giovanni Battista Cairati.' },
  { n: 'Parco nazionale di Amboseli', w: 'Parco nazionale di Amboseli', citta: 'Amboseli', lat: -2.650, lon: 37.260, c: 60,
    d: 'Elefanti e savana con il Kilimangiaro innevato sullo sfondo, appena oltre il confine con la Tanzania.',
    f: 'Il Kilimangiaro, alto 5.895 metri, è la montagna più alta dell’Africa.' }
]);
G.aggiungiViaggi('ZA', [
  { n: 'Table Mountain', w: 'Table Mountain', citta: 'Città del Capo', lat: -33.957, lon: 18.403, c: 25,
    d: 'La montagna dalla cima piatta che domina Città del Capo, raggiungibile con una funivia dalla cabina girevole.',
    f: 'Quando le nuvole la coprono, a Città del Capo dicono che è stata stesa la «tovaglia».' },
  { n: 'Parco nazionale Kruger', w: 'Parco nazionale Kruger', citta: 'Mpumalanga', lat: -24.000, lon: 31.500, c: 30,
    d: 'Uno dei più grandi parchi d’Africa, per safari tra leoni, leopardi, elefanti, bufali e rinoceronti.',
    f: 'Si estende per quasi 20.000 km², più del Lazio.' },
  { n: 'Capo di Buona Speranza', w: 'Capo di Buona Speranza', citta: 'Penisola del Capo', lat: -34.357, lon: 18.474, c: 20,
    d: 'Il promontorio roccioso a sud di Città del Capo, con fari, babbuini e i pinguini delle spiagge vicine.',
    f: 'Non è il punto più a sud dell’Africa: lo è Capo Agulhas, circa 150 km più a est.' }
]);
G.aggiungiViaggi('US', [
  { n: 'Statua della Libertà', w: 'Statua della Libertà', citta: 'New York', lat: 40.689, lon: -74.045, c: 25,
    d: 'Il dono della Francia agli Stati Uniti, inaugurato nel 1886 all’ingresso del porto di New York.',
    f: 'La struttura interna in ferro fu progettata da Gustave Eiffel.' },
  { n: 'Grand Canyon', w: 'Grand Canyon', citta: 'Arizona', lat: 36.107, lon: -112.113, c: 35,
    d: 'Il canyon scavato dal fiume Colorado in Arizona: lungo 446 km e profondo fino a 1.800 metri.',
    f: 'Le rocce più antiche sul fondo hanno quasi due miliardi di anni.' },
  { n: 'Golden Gate Bridge', w: 'Golden Gate Bridge', citta: 'San Francisco', lat: 37.820, lon: -122.478, c: 0,
    d: 'Il ponte sospeso color arancione che dal 1937 attraversa lo stretto del Golden Gate.',
    f: 'Il colore, l’«arancione internazionale», fu scelto anche perché si vede bene nella nebbia.' }
]);
G.aggiungiViaggi('CA', [
  { n: 'Cascate del Niagara', w: 'Cascate del Niagara', citta: 'Ontario', lat: 43.079, lon: -79.078, c: 0,
    d: 'Le tre cascate al confine tra Canada e Stati Uniti; la più grande, a ferro di cavallo, è sul lato canadese.',
    f: 'D’inverno il ghiaccio forma sculture spettacolari, ma l’acqua non si ferma mai del tutto.' },
  { n: 'Lake Louise', w: 'Lake Louise', citta: 'Banff', lat: 51.417, lon: -116.217, c: 0,
    d: 'Un lago color smeraldo tra le Montagne Rocciose, nel parco nazionale di Banff.',
    f: 'Il colore viene dalla «farina di roccia», una polvere finissima portata dai ghiacciai.' },
  { n: 'Città di Québec', w: 'Québec (città)', citta: 'Québec', lat: 46.814, lon: -71.208, c: 0,
    d: 'L’unica città con le mura del Nord America a nord del Messico, con lo Château Frontenac e il quartiere storico francese.',
    f: 'Fu fondata nel 1608 da Samuel de Champlain.' }
]);
G.aggiungiViaggi('MX', [
  { n: 'Chichén Itzá', w: 'Chichén Itzá', citta: 'Yucatán', lat: 20.684, lon: -88.568, c: 35,
    d: 'La città maya dello Yucatán con la piramide di Kukulkán, una delle sette nuove meraviglie del mondo.',
    f: 'Agli equinozi le ombre disegnano sui gradini un serpente che scende dalla piramide.' },
  { n: 'Monte Albán', w: 'Monte Albán', citta: 'Oaxaca', lat: 17.044, lon: -96.768, c: 5,
    d: 'La capitale zapoteca costruita spianando la cima di una montagna sopra la valle di Oaxaca.',
    f: 'Fu abitata per oltre mille anni, a partire dal 500 a.C. circa.' }
]);
G.aggiungiViaggi('CR', [
  { n: 'Vulcano Arenal', w: 'Vulcano Arenal', citta: 'La Fortuna', lat: 10.463, lon: -84.703, c: 15,
    d: 'Un vulcano a cono perfetto nella foresta, con sorgenti termali, ponti sospesi e un lago ai suoi piedi.',
    f: 'Fu molto attivo dal 1968 al 2010; oggi è in una fase di riposo.' },
  { n: 'Foresta nebulosa di Monteverde', w: 'en:Monteverde Cloud Forest Reserve', citta: 'Monteverde', lat: 10.300, lon: -84.800, c: 25,
    d: 'Una foresta nebulosa piena di orchidee, colibrì e quetzal, da esplorare su passerelle sospese.',
    f: 'La comunità di Monteverde fu fondata da quaccheri statunitensi arrivati negli anni Cinquanta.' }
]);
G.aggiungiViaggi('AR', [
  { n: 'Cascate dell’Iguazú', w: 'Cascate dell\'Iguazú', citta: 'Misiones', lat: -25.695, lon: -54.436, c: 40,
    d: 'Circa 275 salti d’acqua al confine con il Brasile; il più spettacolare è la Garganta del Diablo.',
    f: 'Si racconta che Eleanor Roosevelt, vedendole, abbia esclamato: «Povero Niagara!».' },
  { n: 'Ghiacciaio Perito Moreno', w: 'Ghiacciaio Perito Moreno', citta: 'Patagonia', lat: -50.496, lon: -73.137, c: 40,
    d: 'Un fronte di ghiaccio alto circa 60 metri in Patagonia, che si spezza con boati nel lago Argentino.',
    f: 'È uno dei pochi ghiacciai al mondo che negli ultimi decenni non si è ritirato.' }
]);
G.aggiungiViaggi('BR', [
  { n: 'Cristo Redentore', w: 'Cristo Redentore', citta: 'Rio de Janeiro', lat: -22.952, lon: -43.211, c: 20,
    d: 'La statua di Cristo a braccia aperte sul Corcovado, alta 30 metri, che domina Rio de Janeiro.',
    f: 'Il volto fu scolpito dal romeno Gheorghe Leonida e la statua è rivestita di tessere di pietra ollare.' },
  { n: 'Pan di Zucchero', w: 'Pan di Zucchero (Brasile)', citta: 'Rio de Janeiro', lat: -22.949, lon: -43.157, c: 35,
    d: 'Il picco di granito all’ingresso della baia di Guanabara, raggiunto da una funivia storica.',
    f: 'La funivia, aperta nel 1912, fu una delle prime al mondo.' },
  { n: 'Pelourinho', w: 'Pelourinho', citta: 'Salvador de Bahia', lat: -12.972, lon: -38.510, c: 0,
    d: 'Il centro storico coloniale di Salvador de Bahia, con case color pastello, chiese barocche e tamburi afro-brasiliani.',
    f: 'Salvador fu la prima capitale del Brasile, dal 1549 al 1763.' }
]);
G.aggiungiViaggi('PE', [
  { n: 'Cusco', w: 'Cusco', citta: 'Cusco', lat: -13.532, lon: -71.968, c: 0,
    d: 'L’antica capitale degli Inca, con chiese coloniali costruite su muri incaici di pietre perfettamente incastrate.',
    f: 'In via Hatun Rumiyoc c’è la famosa «pietra dei dodici angoli».' },
  { n: 'Lago Titicaca', w: 'Lago Titicaca', citta: 'Puno', lat: -15.840, lon: -70.020, c: 10,
    d: 'Il grande lago andino a 3.800 metri, con le isole galleggianti di giunchi degli Uros.',
    f: 'È spesso definito il lago navigabile più alto del mondo.' }
]);
G.aggiungiViaggi('CO', [
  { n: 'Cartagena de Indias', w: 'Cartagena de Indias', citta: 'Cartagena', lat: 10.391, lon: -75.479, c: 0,
    d: 'Una città coloniale sul mar dei Caraibi, chiusa da mura, con balconi fioriti e piazze colorate.',
    f: 'Le sue mura e fortezze resistettero al grande assedio inglese del 1741.' },
  { n: 'Valle del Cocora', w: 'en:Cocora Valley', citta: 'Salento (Quindío)', lat: 4.638, lon: -75.487, c: 5,
    d: 'Una valle verde nella regione del caffè, punteggiata da palme da cera alte fino a 60 metri.',
    f: 'La palma da cera del Quindío è l’albero nazionale della Colombia.' }
]);
G.aggiungiViaggi('AU', [
  { n: 'Uluru', w: 'Uluru', citta: 'Territorio del Nord', lat: -25.344, lon: 131.036, c: 30,
    d: 'Il grande monolito di arenaria nel cuore dell’Australia, sacro agli Anangu, che al tramonto diventa rosso fuoco.',
    f: 'Dal 2019 non si può più scalarlo, per rispetto della cultura aborigena.' },
  { n: 'Grande barriera corallina', w: 'Grande barriera corallina', citta: 'Queensland', lat: -16.920, lon: 145.770, c: 120,
    d: 'Il più grande sistema di barriere coralline del mondo, lungo oltre 2.300 km davanti al Queensland.',
    f: 'È la più grande struttura costruita da esseri viventi sulla Terra.' },
  { n: 'Dodici Apostoli', w: 'en:The Twelve Apostles (Victoria)', citta: 'Great Ocean Road', lat: -38.665, lon: 143.104, c: 0,
    d: 'Faraglioni di calcare che si alzano dall’oceano lungo la Great Ocean Road, nel Victoria.',
    f: 'La strada che li raggiunge fu costruita dai reduci della Prima guerra mondiale ed è dedicata ai caduti.' }
]);
G.aggiungiViaggi('NZ', [
  { n: 'Milford Sound', w: 'Milford Sound', citta: 'Fiordland', lat: -44.641, lon: 167.897, c: 60,
    d: 'Un fiordo tra pareti a picco e cascate nel Fiordland, da percorrere in battello.',
    f: 'È uno dei luoghi più piovosi della Terra: cadono quasi sette metri di pioggia all’anno.' },
  { n: 'Hobbiton', w: 'en:Hobbiton Movie Set', citta: 'Matamata', lat: -37.872, lon: 175.683, c: 60,
    d: 'Il set del villaggio degli hobbit tra le colline di Matamata, con decine di case scavate nel prato.',
    f: 'Dopo Il Signore degli Anelli fu ricostruito in modo permanente per i film de Lo Hobbit.' },
  { n: 'Rotorua', w: 'Rotorua', citta: 'Rotorua', lat: -38.138, lon: 176.251, c: 0,
    d: 'Geyser, fanghi bollenti e villaggi māori in una zona geotermica che sa di zolfo.',
    f: 'Il geyser Pōhutu può eruttare fino a venti volte al giorno.' }
]);
G.aggiungiViaggi('FJ', [
  { n: 'Isole Yasawa', w: 'Isole Yasawa', citta: 'Yasawa', lat: -17.000, lon: 177.300, c: 0,
    d: 'Una catena di isole vulcaniche con spiagge bianche e barriera corallina, a nord-ovest di Viti Levu.',
    f: 'Per molti anni ai turisti non fu permesso soggiornarvi: le isole si aprirono al turismo solo alla fine degli anni Ottanta.' },
  { n: 'Tempio di Sri Siva Subramaniya', w: 'en:Sri Siva Subramaniya temple', citta: 'Nadi', lat: -17.810, lon: 177.420, c: 3,
    d: 'Il più grande tempio indù dell’emisfero australe, a Nadi, colorato e decorato da artigiani venuti dall’India.',
    f: 'Più di un terzo degli abitanti delle Figi ha origini indiane.' }
]);
