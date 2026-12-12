/* Aiuto per chi gioca: la guida (pulsante ? sul tabellone), i primi passi nella scheda
   Città e la scelta della forma con cui il gioco si rivolge a te. */
(function () {
  var Gd = G.Guida = {};
  var U = G.UI, E = G.E, esc = U.esc;

  /* ───────────── guida ───────────── */
  var ARGOMENTI = [
    ['😊', 'Felicità', 'tempo',
      '<p>Il lavoro stanca: ogni mese la felicità scende di qualche punto per lo stress, e di più se vivi in una casa scomoda o vai in rosso. Sale con le visite, gli hobby, gli svaghi, i weekend e le feste.</p>' +
      '<p>Sui pulsanti il chip 😊 indica quanta felicità ti darebbe l’attività adesso. La stessa attività ripetuta nello stesso mese rende sempre meno, e quando sei già molto felice ogni svago conta un po’ meno.</p>' +
      '<p>Se la felicità arriva a zero scatta il <b>burnout</b>: il mese dopo sei in malattia, con lo stipendio ridotto e quasi niente tempo libero.</p>'],
    ['💶', 'Soldi e casa', 'lavoro',
      '<p>Lo stipendio arriva da solo, l’affitto e le spese della città partono da sole: nella scheda Città trovi i conti del mese.</p>' +
      '<p>Nella scheda Lavoro puoi fare gli straordinari (più soldi, meno felicità) e cambiare casa: le case più grandi costano di più ma rendono più felici. Se il conto va in rosso paghi gli interessi e vivi con l’ansia.</p>'],
    ['🏛️', 'Luoghi da scoprire', 'citta',
      '<p>Nella scheda Città ci sono i luoghi veri della capitale e dei dintorni, con foto e approfondimenti da Wikipedia. La prima visita regala molta felicità e fa avanzare il completamento della nazione.</p>'],
    ['🧳', 'Weekend fuori porta', 'tempo',
      '<p>Le mete famose del paese si raggiungono con una gita o un weekend. Scegli quanti giorni, il mezzo e dove dormire; poi, momento per momento, decidi cosa vedere tra il luogo famoso, due tappe nei dintorni e la specialità del posto.</p>' +
      '<p>I mezzi lenti costano meno ma si mangiano una parte del tempo. Più viaggi nello stesso mese rendono un po’ meno.</p>'],
    ['🎨', 'Hobby e svaghi', 'tempo',
      '<p>Ogni hobby è un minigioco: <b>Cucina</b> per imparare le ricette del paese, <b>Tandem linguistico</b> per allenare una lingua, <b>Musica</b> per la sua tradizione musicale, <b>Fotografia</b> per sviluppare le foto dei luoghi visti, <b>Quiz</b> per mettere alla prova quello che sai del paese. Alcuni chiedono di comprare l’attrezzatura una volta sola.</p>' +
      '<p>Gli svaghi sono più semplici: un’azione, un po’ di soldi, un po’ di felicità.</p>'],
    ['🌬️', 'Prenditi un minuto per te stesso/a/*', 'tempo',
      '<p>Una volta al mese, dalla scheda Tempo libero, puoi fare un minuto di respirazione guidata. Il gioco si ferma per sessanta secondi e alla fine guadagni felicità senza usare tempo libero.</p>'],
    ['🗣️', 'Lingue', 'studio',
      '<p>Ogni lingua cresce a livelli: A1, A2, B1 e così via. I punti esperienza arrivano vivendo nel paese, dal tandem linguistico e dai corsi della scheda Studio; quando sono abbastanza si apre l’esame del livello successivo, con le frasi del frasario.</p>' +
      '<p>Per trasferirti in un paese ti serve almeno l’A1 della sua lingua. Per completare una nazione ti serve il B1.</p>'],
    ['🎓', 'Studio e lavoro', 'lavoro',
      '<p>Nella scheda Studio ti iscrivi ai corsi per imparare competenze: un corso dura qualche mese e intanto occupa parte del tempo libero di ogni mese. Nella scheda Lavoro trovi le offerte, con i requisiti e la probabilità di passare il colloquio.</p>'],
    ['🗺️', 'Cambiare capitale', 'mappa',
      '<p>Dalla mappa scegli la prossima capitale. Il preventivo mostra quanto costano trasloco (cresce con la distanza) e cauzione, e cosa serve per partire: la lingua del paese almeno A1, un lavoro o il permesso di cercarlo sul posto e, fuori dall’Unione europea, il visto.</p>'],
    ['✅', 'Completare le nazioni', 'citta',
      '<p>Una nazione è completa al 100% quando hai visitato tutti i suoi luoghi, imparato tutte le ricette, raggiunto il B1 nella lingua, imparato la tradizione musicale e superato il quiz. Ogni ' + G.CFG.sbloccoOgni + ' nazioni complete sblocchi un nuovo continente.</p>'],
    ['💾', 'Salvataggi', 'diario',
      '<p>La partita si salva da sola in questo browser. Dal Diario puoi esportarla in un file e importarla su un altro computer.</p>']
  ];
  var NOMI_SCHEDE = { citta: 'Città', tempo: 'Tempo libero', studio: 'Studio', lavoro: 'Lavoro', mappa: 'Mappa', diario: 'Diario' };

  Gd.apri = function (aperto) {
    var html = '<h2 class="titolo-modale">Guida al gioco</h2>' +
      '<p class="sotto">Una vita tra le capitali: lavori, impari lingue e mestieri, scopri le città e decidi dove trasferirti.</p>' +
      '<h3 class="sez">Come va un mese</h3>' +
      '<ol class="guida-mese">' +
      '<li><b>Ogni turno è un mese.</b> Lo stipendio arriva da solo, affitto e spese partono da sole.</li>' +
      '<li><b>Hai ' + G.CFG.apMese + ' azioni di tempo libero</b> (⚡ sul tabellone): spendile in visite, hobby, svaghi, corsi e weekend.</li>' +
      '<li><b>Quando hai finito premi «Chiudi il mese»</b> sul tabellone: il riepilogo ti dice cosa è cambiato.</li>' +
      '</ol>' +
      '<h3 class="sez">Gli argomenti</h3>' +
      '<div class="guida-argomenti">' + ARGOMENTI.map(function (a, i) {
        return '<details' + (aperto === i ? ' open' : '') + '><summary><span class="ga-ico" aria-hidden="true">' + a[0] + '</span>' + esc(a[1]) + '</summary>' +
          '<div class="ga-testo">' + a[3] + '<button class="btn piccolo" data-act="guidaVai" data-tab="' + a[2] + '">Vai a ' + NOMI_SCHEDE[a[2]] + '</button></div></details>';
      }).join('') + '</div>' +
      '<div class="azioni"><button class="btn" data-act="primiPassiRiapri">Mostra i primi passi</button><button class="btn primario" data-act="chiudiModale">Ho capito</button></div>';
    U.modale(html, { classe: 'modale-guida' });
  };

  /* ───────────── primi passi (scheda Città) ───────────── */
  function fatti() { var s = G.S; if (!s.fatti) s.fatti = {}; return s.fatti; }
  Gd.segna = function (chiave) {
    if (!G.S) return;
    var f = fatti();
    if (!f[chiave]) { f[chiave] = 1; E.salva(); }
  };
  Gd.passi = function () {
    var s = G.S, f = fatti();
    var visti = Object.keys(s.visti);
    var hobby = Object.keys(s.hobby).some(function (h) { return s.hobby[h].xp > 0; });
    var viaggio = !!s.weekend || Object.keys(s.tappe || {}).length > 0 || visti.some(function (id) { return G.PLACES[id] && G.PLACES[id].v; });
    return [
      { ok: visti.some(function (id) { return G.PLACES[id] && !G.PLACES[id].v; }), t: 'Visita un luogo della città', d: 'Qui sotto, in «Luoghi da scoprire». La prima visita dà molta felicità.', tab: 'citta', ancora: 'luoghi' },
      { ok: hobby, t: 'Gioca a un hobby', d: 'Nella scheda Tempo libero: ogni hobby è un minigioco.', tab: 'tempo' },
      { ok: !!f.frasario, t: 'Apri un frasario', d: 'Nella scheda Studio: con le frasi di base si passa l’esame A1, che serve per trasferirsi in un altro paese.', tab: 'studio' },
      { ok: viaggio, t: 'Organizza un weekend fuori porta', d: 'Scegli una meta del paese, il mezzo e cosa vedere.', tab: 'tempo', ancora: 'weekend' },
      { ok: !!f.mappa, t: 'Guarda la mappa', d: 'È da lì che, quando vuoi, scegli la prossima capitale.', tab: 'mappa' },
      { ok: s.mese >= 1, t: 'Chiudi il primo mese', d: 'Con il pulsante giallo «Chiudi il mese» sul tabellone.', fine: true }
    ];
  };
  Gd.card = function () {
    var s = G.S, f = fatti();
    if (f.primiPassi === 'chiusi') return '';
    if (s.mese >= 12 && f.primiPassi !== 'aperti') return '';   // nelle partite avviate da tempo solo se richiamati dalla guida
    var passi = Gd.passi(), fatte = passi.filter(function (p) { return p.ok; }).length;
    var tutto = fatte === passi.length;
    return '<section class="blocco primi-passi" aria-labelledby="pp-titolo">' +
      '<div class="pp-testa"><h2 id="pp-titolo">' + (tutto ? 'Primi passi fatti' : 'Primi passi') + '</h2><span class="pp-conta">' + fatte + ' su ' + passi.length + '</span></div>' +
      (tutto ? '<p>Ora sai come funziona: il resto lo scopri viaggiando. Se ti serve, la guida è sempre nel pulsante <b>?</b> sul tabellone.</p>'
        : '<p class="tenue">Nuovo/a da queste parti? Comincia da qui: le voci si spuntano da sole man mano che giochi.</p>' +
        '<ol class="pp-lista">' + passi.map(function (p, i) {
          return '<li class="' + (p.ok ? 'ok' : '') + '"><span class="spunta" aria-hidden="true">' + (p.ok ? '✔' : i + 1) + '</span>' +
            '<span class="pp-testo"><b>' + esc(p.t) + '</b><small>' + esc(p.d) + '</small></span>' +
            (p.ok ? '<span class="vh">fatto</span>' : '<button class="btn piccolo" data-act="guidaVai" data-tab="' + (p.tab || '') + '" data-ancora="' + (p.ancora || '') + '"' + (p.fine ? ' data-fine="1"' : '') + '>Mostrami</button>') + '</li>';
        }).join('') + '</ol>') +
      '<div class="azioni-riga"><button class="btn piccolo" data-act="guida">Apri la guida</button><button class="btn piccolo link-btn" data-act="primiPassiChiudi">' + (tutto ? 'Chiudi' : 'Nascondi') + '</button></div>' +
      '</section>';
  };
  Gd.vai = function (tab, ancora, fine) {
    U.chiudiTutto();
    if (fine) {
      var b = U.$('.btn-fine');
      if (b) { b.classList.remove('evidenzia'); void b.offsetWidth; b.classList.add('evidenzia'); b.focus({ preventScroll: true }); setTimeout(function () { b.classList.remove('evidenzia'); }, 1700); }
      window.scrollTo(0, 0);
      return;
    }
    if (tab && tab !== U.scheda()) U.vai(tab);
    var el = ancora && U.$('#ancora-' + ancora);
    if (el) {
      setTimeout(function () {
        el.scrollIntoView({ behavior: U.motoRidotto() ? 'auto' : 'smooth', block: 'start' });
        el.classList.remove('evidenzia'); void el.offsetWidth; el.classList.add('evidenzia');
        setTimeout(function () { el.classList.remove('evidenzia'); }, 1700);
      }, 60);
    }
  };
  Gd.chiudi = function () { fatti().primiPassi = 'chiusi'; E.salva(); U.aggiornaLeggero(); };
  Gd.riapri = function () { fatti().primiPassi = 'aperti'; E.salva(); U.chiudiTutto(); U.vai('citta'); };

  /* ───────────── forma dei testi ───────────── */
  Gd.genere = function (dopo, obbligatoria) {
    var g = G.S.genere;
    var m = U.modale('<h2 class="titolo-modale">Come vuoi che il gioco si rivolga a te?</h2>' +
      '<p>' + (obbligatoria ? 'I testi del gioco ora si adattano a chi gioca. ' : '') + 'Scegli la forma che preferisci: potrai cambiarla quando vuoi dal Diario.</p>' +
      '<div class="scelte scelte-genere">' + G.GENERI.map(function (x) {
        return '<button class="scelta' + (x.id === g ? ' sel' : '') + '" data-genere="' + x.id + '"' + (x.id === g ? ' aria-pressed="true"' : '') + '><span class="sc-nome">' + esc(x.n) + '</span><span class="sc-dati">«' + esc(x.es) + '»</span></button>';
      }).join('') + '</div>' + (obbligatoria ? '<span class="no-esc" hidden></span>' : ''),
      { chiudi: !obbligatoria, classe: 'modale-genere' });
    m.querySelectorAll('[data-genere]').forEach(function (b) {
      b.addEventListener('click', function () {
        E.impostaGenere(b.getAttribute('data-genere'));
        U.chiudiModale(m);
        U.render();
        if (dopo) dopo();
      });
    });
  };
})();
