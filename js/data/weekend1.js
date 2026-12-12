/* Weekend e gite fuori porta (1): Europa occidentale.
   Per ogni viaggio: due tappe nella stessa zona, una specialità e, se serve, i mezzi possibili. */
G.aggiungiWeekend('IT', {
  'Piazza San Marco': [
    ['Ponte di Rialto', 'Ponte di Rialto', 0, 'Il ponte di pietra sul Canal Grande, con le botteghe sotto le arcate.', 'Fu finito nel 1591 e per quasi tre secoli restò l’unico modo di attraversare a piedi il Canal Grande.'],
    ['Burano', 'Burano', 15, 'L’isola delle case colorate e del merletto, a quaranta minuti di vaporetto.', 'Si racconta che i pescatori dipingessero le case di colori vivaci per riconoscerle dal mare nella nebbia.'],
    ['Sarde in saor', 'Sarde in saor', 'Sarde fritte marinate con cipolla, aceto, uvetta e pinoli: il piatto dei marinai veneziani.'], 'tav'],
  'Galleria degli Uffizi': [
    ['Cupola del Brunelleschi', 'Cattedrale di Santa Maria del Fiore', 30, 'Si salgono 463 gradini tra le due calotte della cupola del Duomo, fino alla lanterna.', 'Costruita tra il 1420 e il 1436 senza impalcature a terra, è ancora la cupola in muratura più grande del mondo.'],
    ['Ponte Vecchio', 'Ponte Vecchio', 0, 'Il ponte medievale sull’Arno, con le botteghe degli orafi affacciate sul fiume.', 'Fu l’unico ponte di Firenze a non essere fatto saltare dai tedeschi in ritirata nel 1944.'],
    ['Bistecca alla fiorentina', 'Bistecca alla fiorentina', 'Una lombata di manzo alta tre dita, cotta sulla brace e servita al sangue.'], 'tav'],
  'Scavi di Pompei': [
    ['Vesuvio', 'Vesuvio', 12, 'Il vulcano che seppellì Pompei: un sentiero sale fino al bordo del cratere.', 'L’ultima eruzione è del 1944; quella del 79 d.C. fu raccontata da Plinio il Giovane in due lettere a Tacito.'],
    ['Ercolano', 'Scavi archeologici di Ercolano', 22, 'L’altra città sepolta dal Vesuvio, più piccola ma conservata meglio, con case a due piani.', 'Il fango vulcanico qui ha conservato anche il legno: travi, porte e perfino mobili.'],
    ['Pizza napoletana', 'Pizza napoletana', 'Bordo alto e morbido, pomodoro, mozzarella e basilico: l’arte del pizzaiuolo napoletano è patrimonio UNESCO.'], 'tav']
});
G.aggiungiWeekend('FR', {
  'Mont-Saint-Michel': [
    ['Saint-Malo', 'Saint-Malo', 0, 'La città dei corsari, chiusa nelle sue mura di granito sul mare di Bretagna.', 'Qui le maree sono tra le più forti d’Europa: tra alta e bassa marea l’acqua può cambiare di oltre 13 metri.'],
    ['Spiagge del D-Day', 'Sbarco in Normandia', 0, 'Omaha Beach, i cimiteri e i musei dello sbarco alleato del 1944.', 'Lo sbarco del 6 giugno 1944 fu la più grande operazione anfibia della storia.'],
    ['Camembert e sidro', 'Camembert (formaggio)', 'Il formaggio a crosta fiorita nato in un villaggio normanno, con un bicchiere di sidro di mele.']],
  'Castello di Chambord': [
    ['Castello di Chenonceau', 'Castello di Chenonceau', 17, 'Il castello costruito come un ponte sul fiume Cher, detto il castello delle dame.', 'Durante la Prima guerra mondiale la sua lunga galleria fu trasformata in un ospedale militare.'],
    ['Amboise', 'Amboise', 15, 'La cittadina sulla Loira con il castello reale e il Clos Lucé, l’ultima casa di Leonardo da Vinci.', 'Leonardo morì al Clos Lucé nel 1519 ed è sepolto nella cappella di Saint-Hubert, nel castello.'],
    ['Tarte Tatin', 'Tarte Tatin', 'La torta di mele caramellate cotta al rovescio, nata in un albergo della regione.']],
  'Promenade des Anglais': [
    ['Monte Carlo', 'Casinò di Monte Carlo', 0, 'Mezz’ora di treno lungo la costa ed eccoti nel Principato di Monaco, tra yacht e il celebre casinò.', 'Monaco è il secondo Stato più piccolo del mondo, dopo la Città del Vaticano.'],
    ['Èze', 'Èze', 7, 'Un borgo medievale arroccato a 400 metri sul mare, con un giardino di piante grasse in cima.', 'Il filosofo Nietzsche vi pensò una parte di Così parlò Zarathustra: un sentiero porta il suo nome.'],
    ['Socca', 'Farinata', 'La focaccia sottile di farina di ceci cotta nel forno a legna, cugina della farinata ligure.'], 'tav']
});
G.aggiungiWeekend('ES', {
  'Sagrada Família': [
    ['Park Güell', 'Parco Güell', 18, 'Il parco di Gaudí sulla collina, con la salamandra di mosaico e la grande panchina ondulata.', 'Doveva diventare un quartiere residenziale di lusso, ma delle sessanta case previste ne furono costruite solo due.'],
    ['Casa Batlló', 'Casa Batlló', 35, 'La casa di Gaudí sul Passeig de Gràcia, con la facciata a scaglie che ricorda un drago.', 'Il tetto ondulato rappresenterebbe il dorso del drago ucciso da san Giorgio, patrono della Catalogna.'],
    ['Crema catalana', 'Crema catalana', 'Crema alla vaniglia e cannella con lo zucchero bruciato in superficie, da rompere col cucchiaino.'], 'tav'],
  'Alhambra': [
    ['Albaicín', 'Albaicín', 0, 'L’antico quartiere moresco di case bianche, da cui si guarda l’Alhambra al tramonto.', 'Dal belvedere di San Nicolás si vede l’Alhambra con la Sierra Nevada innevata alle spalle.'],
    ['Cappella Reale', 'Cattedrale di Granada', 7, 'La cattedrale rinascimentale e, accanto, la Cappella Reale con le tombe dei re.', 'Nella Cappella Reale riposano Isabella e Ferdinando, i re Cattolici che conquistarono Granada nel 1492.'],
    ['Tapas di Granada', 'Tapas', 'A Granada, in molti bar, ogni bicchiere ordinato arriva con una tapa offerta dalla casa.'], 'tav'],
  'Plaza de España di Siviglia': [
    ['Real Alcázar', 'Alcázar di Siviglia', 15, 'Il palazzo reale in stile mudéjar, con giardini, fontane e sale coperte di stucchi.', 'È il palazzo reale ancora in uso più antico d’Europa: i reali spagnoli vi soggiornano quando sono a Siviglia.'],
    ['Giralda', 'Giralda', 13, 'Il campanile della cattedrale, nato come minareto: si sale con rampe al posto dei gradini.', 'Le 35 rampe furono pensate perché il muezzin potesse salire fino in cima a cavallo.'],
    ['Gazpacho', 'Gazpacho', 'La zuppa fredda di pomodoro, peperone, cetriolo e pane, il rinfresco dell’estate andalusa.'], 'tav']
});
G.aggiungiWeekend('PT', {
  'Ponte Dom Luís I': [
    ['Livraria Lello', 'en:Livraria Lello', 10, 'Una delle librerie più belle del mondo, con la scala rossa a doppia rampa e le vetrate.', 'Il biglietto d’ingresso viene scalato dal prezzo se compri un libro.'],
    ['Cantine del Porto', 'Vila Nova de Gaia', 18, 'Sull’altra sponda del Douro, le cantine dove invecchia il vino Porto: visita e degustazione.', 'Il vino scendeva dalla valle del Douro sui rabelos, le barche a vela tradizionali ancora ormeggiate sul fiume.'],
    ['Francesinha', 'Francesinha', 'Il toast di Porto farcito di carni, coperto di formaggio fuso e di una salsa piccante alla birra.']],
  'Università di Coimbra': [
    ['Biblioteca Joanina', 'Biblioteca Joanina', 0, 'La biblioteca barocca dell’università, con scaffali dorati e decine di migliaia di libri antichi.', 'Una colonia di pipistrelli vive tra gli scaffali e di notte mangia gli insetti che rovinerebbero i libri.'],
    ['Conimbriga', 'Conimbriga', 5, 'Le rovine di una città romana a mezz’ora da Coimbra, con i mosaici ancora sul posto.', 'È uno dei siti romani meglio conservati della penisola iberica.'],
    ['Leitão alla Bairrada', '', 'Il maialino da latte arrosto con la pelle croccante, specialità della zona tra Coimbra e Aveiro.']],
  'Tempio romano di Évora': [
    ['Cappella delle ossa', 'Capela dos Ossos', 6, 'Una cappella della chiesa di San Francesco con le pareti coperte di ossa e teschi.', 'Sull’ingresso c’è scritto: «Noi ossa che qui siamo, le vostre aspettiamo».'],
    ['Cromlech degli Almendres', 'en:Almendres Cromlech', 0, 'Un cerchio di quasi cento pietre erette nella campagna, a 15 km dalla città.', 'È più antico di Stonehenge: le prime pietre furono alzate circa settemila anni fa.'],
    ['Açorda alentejana', 'Açorda', 'Zuppa di pane, aglio, coriandolo e olio con un uovo in camicia: la cucina povera dell’Alentejo.']]
});
G.aggiungiWeekend('GB', {
  'Castello di Edimburgo': [
    ['Royal Mile', 'Royal Mile', 0, 'La strada che scende dal castello al palazzo di Holyrood, tra pub, chiese e vicoli medievali.', 'È lunga circa un miglio scozzese, un’unità di misura un po’ più lunga del miglio inglese.'],
    ["Arthur's Seat", "Arthur's Seat", 0, 'Un vulcano spento in mezzo alla città: in un’ora si sale in cima e si vede tutta Edimburgo.', 'È uno dei luoghi che si contendono la leggenda di Camelot, la corte di re Artù.'],
    ['Haggis', 'Haggis', 'Interiora di pecora con avena, cipolla e spezie, servite con purè di rape e di patate.']],
  'Università di Oxford': [
    ['Biblioteca Bodleiana', 'Biblioteca Bodleiana', 10, 'Una delle biblioteche più antiche d’Europa, con la sala di lettura medievale del duca Humfrey.', 'Chi diventa lettore giura ancora di non portare dentro né accendere fuoco o fiamme.'],
    ['Radcliffe Camera', 'en:Radcliffe Camera', 0, 'La rotonda di pietra color miele al centro di Oxford, oggi sala di lettura dell’università.', 'Aperta nel 1749, fu la prima biblioteca a pianta circolare d’Inghilterra.'],
    ['Tè del pomeriggio', 'Ora del tè', 'Tè con scones, panna rappresa e marmellata, più piccoli tramezzini: il rito inglese del pomeriggio.']],
  'Terme romane di Bath': [
    ['Royal Crescent', 'Royal Crescent', 0, 'Una mezzaluna di trenta case georgiane affacciata su un grande prato.', 'Al numero 1 c’è un museo arredato come una casa elegante della fine del Settecento.'],
    ['Stonehenge', 'Stonehenge', 28, 'Il cerchio di pietre preistorico più famoso del mondo, a un’ora di strada da Bath.', 'Nel solstizio d’estate il sole sorge allineato con la Heel Stone, la pietra del tallone.'],
    ['Sally Lunn bun', 'en:Sally Lunn bun', 'Un grande panino dolce e soffice servito caldo, in una delle case più antiche di Bath.']]
});
G.aggiungiWeekend('IE', {
  'Scogliere di Moher': [
    ['Burren', 'en:The Burren', 0, 'Un altopiano di calcare grigio pieno di fiori rari, con dolmen e grotte.', 'Qui crescono insieme piante artiche, alpine e mediterranee, un caso raro in Europa.'],
    ['Doolin', 'en:Doolin', 0, 'Il villaggio della musica irlandese: nei pub si suona dal vivo quasi ogni sera.', 'Da qui partono i traghetti per le isole Aran e le gite in barca sotto le scogliere.'],
    ['Irish stew', 'Irish stew', 'Lo stufato di agnello, patate, cipolle e carote, cotto lentamente.'], 'strada'],
  'Galway': [
    ['Isole Aran', 'Isole Aran', 30, 'Tre isole di muretti a secco e scogliere, raggiungibili in traghetto.', 'Qui si parla ancora l’irlandese e sono nati i famosi maglioni di lana a trecce.'],
    ['Connemara', 'Connemara', 0, 'Montagne, laghi e torbiere a ovest di Galway, con l’abbazia di Kylemore sul lago.', 'Il pony del Connemara è l’unica razza di cavalli originaria dell’Irlanda.'],
    ['Ostriche di Galway', '', 'Ostriche della baia con una pinta di stout: a settembre c’è il festival a loro dedicato.']],
  'Ring of Kerry': [
    ['Parco nazionale di Killarney', 'Parco nazionale di Killarney', 0, 'Laghi, boschi di querce e la cascata di Torc: il primo parco nazionale d’Irlanda.', 'Ci vive l’unico branco di cervi rossi autoctoni rimasto in Irlanda.'],
    ['Skellig Michael', 'Skellig Michael', 100, 'Un’isola rocciosa nell’oceano con le celle di pietra di antichi monaci, in barca d’estate.', 'Qui sono state girate alcune scene degli ultimi film di Guerre stellari.'],
    ['Irish coffee', 'Irish coffee', 'Caffè caldo, whiskey irlandese e zucchero di canna, coperti da uno strato di panna.']]
});
G.aggiungiWeekend('DE', {
  'Castello di Neuschwanstein': [
    ['Castello di Hohenschwangau', 'Castello di Hohenschwangau', 21, 'Il castello giallo dove Ludovico II passò l’infanzia, proprio di fronte a Neuschwanstein.', 'Si racconta che da qui il re seguisse col cannocchiale i lavori del suo castello da fiaba.'],
    ['Füssen', 'Füssen', 0, 'La cittadina medievale ai piedi delle Alpi, punto di partenza per i castelli.', 'Qui finisce la Strada romantica, l’itinerario che attraversa la Baviera da Würzburg.'],
    ['Weißwurst', 'Weißwurst', 'Salsiccia bianca di vitello con senape dolce e brezel: in Baviera si mangia prima di mezzogiorno.'], 'tav'],
  'Duomo di Colonia': [
    ['Museo Ludwig', 'Museo Ludwig', 13, 'Il museo d’arte moderna accanto al Duomo, con una grande raccolta di Picasso.', 'La sua collezione di pop art americana è tra le più ricche fuori dagli Stati Uniti.'],
    ['Ponte Hohenzollern', 'Ponte Hohenzollern', 0, 'Il ponte ferroviario sul Reno coperto da migliaia di lucchetti degli innamorati.', 'Ci passano più di mille treni al giorno: è tra i ponti ferroviari più trafficati della Germania.'],
    ['Kölsch', 'en:Kölsch (beer)', 'La birra chiara di Colonia, servita in bicchieri stretti da 0,2 litri che il cameriere riempie di continuo.'], 'tav'],
  'Marienplatz': [
    ['Englischer Garten', 'Englischer Garten', 0, 'Uno dei parchi cittadini più grandi del mondo, con la birreria all’aperto sotto la Torre cinese.', 'Nel torrente Eisbach, all’ingresso del parco, si fa surf tutto l’anno su un’onda di fiume.'],
    ['Residenza di Monaco', 'Residenza di Monaco', 10, 'Il palazzo dei Wittelsbach, signori della Baviera, con oltre cento sale e il tesoro.', 'L’Antiquarium è il più grande salone rinascimentale a nord delle Alpi.'],
    ['Brezel', 'Brezel', 'Il pane a forma di nodo con il sale grosso, da accompagnare a una birra in un Biergarten.'], 'tav']
});
G.aggiungiWeekend('AT', {
  'Casa natale di Mozart': [
    ['Fortezza di Hohensalzburg', 'Fortezza di Salisburgo', 18, 'La grande fortezza bianca sulla collina, raggiungibile in funicolare.', 'È una delle più grandi fortezze medievali d’Europa rimaste intatte.'],
    ['Giardini di Mirabell', 'Castello di Mirabell', 0, 'Giardini barocchi con fontane e statue, ai piedi della città vecchia.', 'Nel film Tutti insieme appassionatamente i bambini cantano «Do-Re-Mi» saltando sui suoi gradini.'],
    ['Salzburger Nockerl', 'en:Salzburger Nockerl', 'Un soufflé dolce a tre punte, come le colline che circondano Salisburgo.']],
  'Hallstatt': [
    ['Miniera di sale', 'Hallstatt', 40, 'La miniera di sale più antica del mondo, in cui si scende sugli scivoli di legno dei minatori.', 'Qui si estrae il sale da circa settemila anni.'],
    ['Sankt Wolfgang', 'Sankt Wolfgang im Salzkammergut', 0, 'Il paese sul lago Wolfgangsee, con l’albergo del Cavallino Bianco e il trenino per lo Schafberg.', 'La chiesa custodisce un altare gotico di Michael Pacher, terminato nel 1481.'],
    ['Kaiserschmarrn', 'Kaiserschmarrn', 'Frittata dolce a pezzi con uvetta e zucchero a velo, servita con composta di prugne.']]
});
G.aggiungiWeekend('CH', {
  'Cervino': [
    ['Gornergrat', 'Gornergrat', 80, 'Un trenino a cremagliera sale a 3.089 metri, davanti al Cervino e a decine di vette di 4.000 metri.', 'La ferrovia del Gornergrat, aperta nel 1898, fu la prima cremagliera elettrica della Svizzera.'],
    ['Piccolo Cervino', 'Piccolo Cervino', 90, 'La funivia più alta d’Europa sale a 3.883 metri, con una grotta scavata nel ghiacciaio.', 'Dalla terrazza, nelle giornate limpide, si vedono il Monte Bianco e le Alpi italiane.'],
    ['Raclette', 'Raclette (gastronomia)', 'Formaggio fuso raschiato dalla forma direttamente nel piatto, con patate lesse e cetriolini.']],
  'Kapellbrücke': [
    ['Monte Pilatus', 'en:Pilatus (mountain)', 70, 'La montagna di Lucerna, da salire con la ferrovia a cremagliera più ripida del mondo.', 'In alcuni tratti la pendenza della ferrovia arriva al 48 per cento.'],
    ['Leone di Lucerna', 'Leone di Lucerna', 0, 'Un leone morente scolpito nella roccia, in memoria delle guardie svizzere uccise a Parigi nel 1792.', 'Mark Twain lo definì il pezzo di pietra più triste e commovente del mondo.'],
    ['Chügelipastete', '', 'Un grande vol-au-vent ripieno di vitello e funghi in salsa cremosa, il piatto tipico di Lucerna.']],
  'Jet d’eau': [
    ['Palazzo delle Nazioni', 'Palais des Nations', 15, 'La sede europea delle Nazioni Unite, con la sala delle assemblee e il parco con i pavoni.', 'Davanti all’ingresso c’è Broken Chair, una sedia gigante con una gamba spezzata, contro le mine antiuomo.'],
    ['CERN', 'CERN', 0, 'Il laboratorio europeo di fisica delle particelle, con un museo gratuito sulla ricerca.', 'Qui nel 1989 Tim Berners-Lee inventò il World Wide Web.'],
    ['Fondue', 'en:Fondue', 'Formaggi fusi con vino bianco nel caquelon, in cui intingere il pane con le forchette lunghe.']]
});
G.aggiungiWeekend('NL', {
  'Mulini di Kinderdijk': [
    ['Case cubiche', 'en:Cube houses', 3, 'Le case gialle a forma di cubo inclinato di Rotterdam: una si visita come museo.', 'L’architetto Piet Blom le immaginò come alberi che insieme formano un bosco.'],
    ['Gouda', 'Gouda (Paesi Bassi)', 0, 'La cittadina del formaggio, con il municipio gotico e il mercato del giovedì d’estate.', 'Il mercato del formaggio si tiene sulla piazza del municipio fin dal Medioevo.'],
    ['Stroopwafel', 'Stroopwafel', 'Due cialde sottili con uno sciroppo di caramello in mezzo, nate proprio a Gouda.']],
  'Keukenhof': [
    ['Haarlem', 'Haarlem', 0, 'La città vicina ai campi di tulipani, con la grande piazza del mercato e il museo Frans Hals.', 'Da Haarlem prende il nome il quartiere di Harlem a New York, fondata dagli olandesi.'],
    ['Campi di fiori in bicicletta', 'en:Duin- en Bollenstreek', 0, 'In bicicletta tra i campi di tulipani, giacinti e narcisi in fiore, da fine marzo a maggio.', 'Nel Seicento in Olanda un solo bulbo di tulipano raro poteva costare quanto una casa.'],
    ['Aringa cruda', 'en:Soused herring', 'L’aringa appena salata, da mangiare tenendola per la coda, con cipolla tritata.']],
  'Mauritshuis': [
    ['Binnenhof', 'Binnenhof', 0, 'Il complesso medievale sede del parlamento olandese, con la Sala dei Cavalieri.', 'La Ridderzaal, la Sala dei Cavalieri, risale al Duecento.'],
    ['Scheveningen', 'Scheveningen', 0, 'La spiaggia dell’Aia, con il molo, le dune e i locali sul mare.', 'Si racconta che durante la guerra il suo nome servisse a smascherare le spie tedesche, che non sapevano pronunciarlo.'],
    ['Bitterballen', 'Bitterballen', 'Polpettine fritte di ragù di manzo, da intingere nella senape con una birra.']]
});
G.aggiungiWeekend('BE', {
  'Cattedrale di San Bavone': [
    ['Gravensteen', 'Castello dei conti di Fiandra', 13, 'Un castello medievale con fossato in pieno centro, con una piccola mostra di strumenti di tortura.', 'Nel 1949 gli studenti lo occuparono per protesta contro l’aumento del prezzo della birra.'],
    ['Bruges', 'Bruges', 0, 'A mezz’ora di treno, la città dei canali e delle case a gradoni, quasi intatta dal Medioevo.', 'Nel Medioevo era uno dei porti più ricchi d’Europa, finché il canale verso il mare si insabbiò.'],
    ['Waterzooi', 'Waterzooi', 'Lo stufato cremoso di pollo o di pesce con verdure, piatto tradizionale di Gand.']],
  'Cattedrale di Anversa': [
    ['Casa di Rubens', 'en:Rubenshuis', 16, 'La casa e lo studio dove visse Pieter Paul Rubens, con giardino e dipinti del maestro.', 'Rubens la progettò in parte lui stesso, con un portico ispirato ai palazzi italiani.'],
    ['Stazione di Anversa Centrale', 'Stazione di Anversa Centrale', 0, 'La stazione con la grande cupola e i marmi, chiamata la cattedrale ferroviaria.', 'È spesso citata tra le stazioni più belle del mondo.'],
    ['Patatine fritte belghe', 'Patate fritte', 'Fritte due volte e servite nel cono di carta con la maionese: i belgi le considerano un’invenzione loro.']]
});
G.aggiungiWeekend('LU', {
  'Abbazia di Echternach': [
    ['Mullerthal', 'en:Mullerthal', 0, 'La Piccola Svizzera lussemburghese: sentieri tra gole di arenaria, muschi e cascatelle.', 'Il Mullerthal Trail è lungo 112 chilometri ed è considerato uno dei migliori sentieri d’Europa.'],
    ['Castello di Vianden', 'Castello di Vianden', 12, 'Un grande castello restaurato su uno sperone sopra il fiume Our.', 'Victor Hugo visse in esilio a Vianden nel 1871: la sua casa è oggi un museo.'],
    ['Judd mat Gaardebounen', 'en:Judd mat Gaardebounen', 'Collo di maiale affumicato con fave e patate: il piatto nazionale del Lussemburgo.'], 'strada'],
  'Schengen': [
    ['Remich', 'Remich', 0, 'La perla della Mosella: lungofiume, gite in battello e cantine di spumante.', 'Sulla Mosella si produce il Crémant de Luxembourg, lo spumante del paese.'],
    ['Mondorf-les-Bains', 'Mondorf-les-Bains', 25, 'L’unica stazione termale del Lussemburgo, con piscine di acqua termale e un grande parco.', 'L’acqua sgorga da una sorgente trovata nell’Ottocento scavando a più di 700 metri di profondità.'],
    ['Crémant de Luxembourg', 'en:Luxembourgish wine', 'Lo spumante della Mosella lussemburghese, fatto con il metodo classico.'], 'strada']
});
