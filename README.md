# Sola Andata – una vita tra le capitali

Gioco di simulazione e cultura in italiano. Si parte da Roma con un lavoro scelto dalla roulette, si guadagna e si spende in modo verosimile, si imparano lingue e competenze, si cambia lavoro e ci si trasferisce tra le capitali d'Europa. Completando 5 nazioni al 100% si sblocca un altro continente a scelta (poi uno ogni 5 nazioni in più).

## Come giocare in locale

- **Versione unica:** apri `dist/Sola-Andata.html` con doppio clic. Funziona senza server e senza installazioni.
- **Versione per sviluppare:** apri `index.html` (stessi contenuti, file separati).
- La partita si salva da sola nel browser. Dal Diario puoi esportarla in un file `.json` e reimportarla su un altro computer.
- Funziona offline. Con la connessione attiva arrivano da Wikipedia le foto dei luoghi e il testo introduttivo (dalla voce in italiano; per pochi luoghi senza voce italiana, la foto della voce in inglese o tedesco).
- Le foto arrivano solo se il file è aperto in un browser vero e proprio (Chrome, Edge, Firefox, Safari). Le anteprime, come quella dell'app di Claude, bloccano i siti esterni: lì si gioca lo stesso, ma senza foto.

## App per Android

La cartella `docs/` è la stessa pagina pronta per essere installata sul telefono (manifest, icone, colori della barra) e GitHub Pages la pubblica così com'è. Sul telefono:

1. apri l'indirizzo del gioco con Chrome;
2. menu ⋮ → **Aggiungi a schermata Home** → **Installa**;
3. da quel momento Sola Andata ha la sua icona, si apre a schermo intero e salva la partita sul telefono.

Serve la rete: non c'è una modalità senza connessione. Ogni volta che apri l'app arriva l'ultima versione pubblicata. Nell'app il tasto Indietro di Android chiude la finestra aperta, poi riporta alla scheda Città; da lì il primo Indietro avvisa e il secondo esce (`js/ui/app.js`).

Per portare sul telefono una partita iniziata sul computer: Diario → **Esporta il salvataggio** sul computer, poi sul telefono Diario (o schermata iniziale) → **Carica un salvataggio** e scegli il file.

L'icona si disegna in `strumenti/icona/icona.html` (tabellone con le tessere S A e la freccia di sola andata); le PNG in `app/icone/` si rigenerano con uno screenshot a 1024 px ridotto alle varie misure.

## Meccaniche principali

| Sistema | Come funziona |
|---|---|
| Tempo | Ogni turno è un mese. Si lavora in automatico; il tempo libero sono 4 azioni (⚡). |
| Economia | Stipendio netto per professione e paese, affitto in base alla casa scelta, spese mensili della città. Debiti oltre 6 mesi di spese fisse = bancarotta. |
| Felicità | Il lavoro la consuma (stress del mestiere), la casa la sposta, luoghi, viaggi, hobby, svaghi e feste la ricaricano. Ogni pulsante mostra quanta felicità darebbe in quel momento (😊): le attività rendono meno quando si è già molto felici o quando si ripetono nello stesso mese. A zero arriva il burnout. |
| Lingue | Ogni lingua ha un frasario di 21 frasi per turisti (12 per l'A1, 9 per l'A2), con traslitterazione, pronuncia scritta per chi parla italiano e voce del dispositivo. Il livello si ottiene solo superando l'esame sulle frasi (10 domande, 12 dal B1 con l'ascolto; una prova al mese). All'esame si arriva con 100 punti esperienza: tandem, vita nel paese o un corso. |
| Corsi | Lingue (A1–C1) e 11 competenze (5 livelli). Occupano 1 azione al mese (2 se intensivi). Lingue simili e vivere nel paese accorciano i tempi. Il corso di lingua porta all'esame, non direttamente al livello. |
| Lavoro | 30 professioni con requisiti di competenze e lingua; l'inglese basta nei paesi nordici e nei lavori internazionali. Colloquio con probabilità di successo. |
| Traslochi | Serve almeno l'A1 nella lingua del paese. Costo in base ai km dalla città attuale, cauzione restituita e nuova, visti fuori dall'UE. Si parte con un lavoro, con il lavoro da remoto (stipendio adeguato al paese) o senza lavoro (solo UE, con l'A2). All'arrivo si apre la scheda del paese. |
| Weekend fuori porta | 142 mete nel resto dei paesi (per esempio Venezia, Firenze e Pompei in Italia), ognuna con il suo luogo famoso, due tappe reali nei dintorni e una specialità da assaggiare. Si sceglie la durata (gita in giornata da 1 ⚡ per le mete entro 250 km, weekend da 2 ⚡), il mezzo (treno, treno veloce, pullman, auto, aereo, traghetto: prezzo e ore di viaggio reali, e chi arriva tardi perde un momento) e dove dormire (ostello, B&B, hotel). Poi, momento per momento, si decide cosa vedere o assaggiare; alla fine arriva la cartolina. Il luogo famoso conta per il completamento, le tappe finiscono nel quiz. |
| Prenditi un minuto per te stesso/a/* | Respirazione guidata: un minuto a tempo (inspira 4 secondi, espira 6), una volta al mese: il gioco si blocca per tutto il minuto e alla fine dà felicità senza usare tempo libero. Se si interrompe non dà niente e si può rifare. |
| Scheda del paese | Forma di governo, capo dello Stato e del governo, abitanti, lingue, moneta, fuso orario, lato di guida, prefisso, festa nazionale, Unione europea e Schengen, più le prime parole della lingua. Si apre all'inizio (Italia), a ogni trasloco e dalla scheda Città; le stesse nozioni tornano nel quiz. |
| Completamento | Luoghi visitati (in città e in giro per il paese), ricette imparate, lingua locale B1, tradizione musicale, quiz sul paese. |
| Hobby e minigiochi | Cucina (leggi la ricetta, scegli gli ingredienti evitando le trappole, ordina i passaggi), tandem linguistico (si sceglie la lingua, anche diversa da quella del paese; prima una lezione con le frasi e l'audio, poi un memory che abbina le frasi al loro significato), musica (ripeti le melodie nella scala tipica del paese), fotografia (puzzle dell'immagine del luogo), quiz al pub. Salendo di livello i minigiochi diventano più difficili. |
| Lavoro: filtro | Le offerte si possono filtrare per competenza richiesta (o per i lavori senza competenze). |
| Forma dei testi | All'inizio si sceglie Maschio, Femmina o Non binario (forma con l'asterisco: «Sei pront*»). Nel codice i testi sono scritti con le due forme, «pronto/a», «Sviluppatore/trice», «stesso/a/*»: `G.gx` in `base.js` le declina prima che arrivino a finestre, schede, notifiche, minigiochi e schermate iniziali. Le partite salvate prima della scelta la chiedono una volta; si cambia dal Diario. |
| Guida | Il pulsante ? sul tabellone apre la guida: come va un mese e undici argomenti, ognuno con il pulsante per andare alla scheda giusta. Nei primi 12 mesi la scheda Città mostra i «Primi passi», sei voci che si spuntano da sole giocando e con «Mostrami» portano al punto giusto. |

## Struttura

```
index.html            pagina del gioco (carica gli script in ordine)
css/fonts.css         font incorporati (Barlow Semi Condensed, Literata – licenza OFL)
css/style.css         stile
js/core/base.js       namespace G, registro dei contenuti, utilità, grammatica (articoli, preposizioni)
js/core/engine.js     motore: economia, mesi, lavoro, corsi, traslochi, completamento, salvataggi
js/core/wiki.js       testi e immagini da Wikipedia con cache locale
js/core/audio.js      note e suoni con la Web Audio API (si attiva al primo tocco; su iPhone suona anche con il silenzioso)
js/data/gioco.js      regole bilanciabili: lavori, competenze, case, hobby, svaghi, traguardi, difficoltà
js/data/lingue.js     lingue, famiglie e difficoltà per un italiano
js/data/frasari.js    21 frasi per turisti in 42 lingue, con traslitterazione e pronuncia
js/data/viaggi.js     luoghi famosi fuori dalle capitali, con città e coordinate
js/data/weekend*.js   per ogni meta due tappe nei dintorni, una specialità e i mezzi possibili
js/data/nozioni.js    nozioni di base sui paesi (capi di Stato e di governo aggiornati a dicembre 2026)
js/data/europa*.js    37 capitali europee (luoghi, ricette, musica, festa, economia)
js/data/mondo.js      21 capitali degli altri continenti
js/data/mapdata.js    confini da Natural Earth 1:50m (generato)
js/data/bandiere.js   bandiere in SVG (generato)
js/ui/*.js            interfaccia, schede, mappa, minigiochi, frasario ed esami (lingue.js), scheda del paese (benvenuto.js), weekend (weekend.js), respirazione (respiro.js), guida e primi passi (guida.js), app installata (app.js), schermata iniziale
app/                  manifest e icone dell'app per il telefono
build.py              crea dist/Sola-Andata.html (file unico) e docs/ (app per il telefono, pubblicata da GitHub Pages)
strumenti/            verifica dei dati, simulazione di bilanciamento, generatore della mappa
```

## Aggiungere contenuti

Una nazione si aggiunge con `G.addCountry({...})` in un file di `js/data/` (vedi i commenti in `base.js` per i campi). Servono: capitale e coordinate, lingue, valori economici, almeno 4 luoghi (nome, titolo della pagina su it.wikipedia oppure `en:Titolo` se manca in italiano, costo, descrizione, curiosità), almeno 2 ricette (ingredienti, trappole, passaggi), musica (scala in semitoni) e festa (mese). Per la mappa la nazione deve avere un codice presente in `NAME2ISO` dentro `strumenti/genera-mappa.mjs`. Poi:

```
node strumenti/verifica-dati.js     # controlla coerenza dei dati
node strumenti/verifica-wikipedia.js  # controlla le voci di Wikipedia (serve la rete)
python3 build.py                    # rigenera il file unico
```

## Bilanciamento

`node strumenti/simula.js bot` simula 10 anni di gioco con un giocatore automatico per ogni mestiere iniziale e riporta mesi per completare 5 nazioni, felicità media, burnout e risparmi. Con `'{"apUse":2,"abilita":0.6}'` simula un giocatore che usa solo metà del tempo libero; con `idle` uno che lavora e basta. Il giocatore automatico sostiene anche gli esami di lingua (li supera con probabilità pari alla sua abilità) e studia la lingua del paese successivo prima di traslocare. Valori attuali: un giocatore attento sblocca il primo continente in circa 2-4 anni di gioco; chi usa metà del tempo libero impiega 6-10 anni e, con i mestieri più stressanti, va in burnout più volte.

## Fonti dei dati

- Stipendi netti medi e affitti nelle capitali: Numbeo, classifiche per città (valori in dollari convertiti in euro); spese mensili ricavate dall'indice del costo della vita Numbeo 2026. Gli stipendi per professione partono da valori medi italiani 2025-2026 e vengono adattati al livello salariale di ogni paese.
- Mappa: Natural Earth tramite il pacchetto `world-atlas`.
- Testi e immagini dei luoghi a runtime: Wikipedia in italiano (licenza CC BY-SA, con link alla voce).
- Bandiere: pacchetto `country-flag-icons` (licenza MIT), incorporate nel gioco da `strumenti/genera-bandiere.js`.
- Frasari: frasi controllate sui frasari di Wikivoyage (licenza CC BY-SA); la pronuncia scritta per un lettore italiano è un adattamento approssimativo.
- Nozioni sui paesi: Wikipedia, Wikidata e notizie, verificate a dicembre 2026. Capi di Stato e di governo cambiano con le elezioni: per aggiornarli si modifica `js/data/nozioni.js` (il campo `noq` esclude dal quiz le cariche provvisorie).
- Luoghi fuori dalle capitali: titoli e coordinate dalle voci di Wikipedia.
- Tappe, specialità e città dei weekend: 550 titoli di Wikipedia (364 in italiano, 186 in inglese con il prefisso `en:`) controllati online a dicembre 2026: hanno tutti una voce con foto, tranne Oplatky e Formaela (solo testo). Le specialità senza una voce adatta mostrano l'icona. La passeggiata senza meta usa la foto della città della meta (`G.cittaWeekend` in `weekend4.js`).

## Rigenerare la mappa

```
npm install world-atlas topojson-client topojson-simplify d3-geo
node strumenti/genera-mappa.mjs
```
