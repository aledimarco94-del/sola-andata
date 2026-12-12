/* Weekend e gite fuori porta: si sceglie la meta, la durata, il mezzo e dove dormire,
   poi si vive il viaggio momento per momento (luogo famoso, tappe vicine, specialità,
   passeggiata) fino alla cartolina finale. */
(function () {
  var W = G.Weekend = {};
  var U = G.UI, E = G.E, esc = U.esc;
  var modale = null, box = null, scelte = null;

  function segnaposto(a, classe) {
    if (a.w) return U.fotoWiki(a.w, classe, a.ico);
    return '<div class="foto ' + classe + '"><span class="foto-segnaposto">' + a.ico + '</span></div>';
  }
  function ore(h) {
    var intere = Math.floor(h), mezza = h % 1 >= 0.5;
    if (!intere) return 'mezz’ora';
    return (intere === 1 ? 'un’ora' : intere + ' ore') + (mezza ? ' e mezza' : '');
  }
  function nomeViaggio(giorni, p) { return (giorni === 2 ? 'Weekend a ' : 'Gita a ') + p.citta; }
  function mostra(html, sopra) {
    if (!modale || !modale.isConnected) {
      modale = U.modale('<div class="wk"></div>', { classe: 'modale-weekend', noFocus: true });
      box = modale.querySelector('.wk');
      modale._onClose = chiusura;
    }
    box.innerHTML = G.gx(html);
    U.idratiWiki(box);
    var scatola = modale.querySelector('.modale');
    if (!sopra) scatola.scrollTop = 0;
    var primo = box.querySelector('[data-fuoco]') || box.querySelector('button, input');
    if (primo) try { primo.focus({ preventScroll: true }); } catch (e) { }
  }
  /* Chiudere la finestra durante il viaggio significa tornare a casa prima */
  function chiusura() {
    if (G.S.weekend) {
      var r = E.fineWeekend();
      if (r) U.toast('🧳 Di ritorno da ' + esc(r.citta) + ': ' + (r.fel >= 0.5 ? '+' + Math.round(r.fel) + ' felicità' : 'viaggio breve'), 'bene');
    }
    modale = null; box = null;
    U.aggiornaLeggero();
  }

  W.apri = function (pid) {
    if (G.S.weekend) { programma(); return; }
    var c = E.paese();
    if (pid && G.PLACES[pid] && G.PLACES[pid].paese === c.id) piano(pid);
    else mete();
  };

  /* ───────────── 1. le mete ───────────── */
  function mete() {
    var s = G.S, c = E.paese();
    var viaggi = c.luoghi.filter(function (p) { return p.v && p.tappe; });
    var html = '<h2 class="titolo-modale">Weekend fuori porta</h2>' +
      '<p class="wk-intro">Dove vuoi andare? Ogni meta ' + esc(G.art(c.id, 2)) + ' ha un luogo famoso, due tappe nei dintorni e una specialità da assaggiare. Le mete vicine si possono fare anche in giornata.</p>' +
      '<ul class="wk-mete">' + viaggi.map(function (p) {
        var att = E.attivitaWeekend(p).filter(function (a) { return a.tipo !== 'giro'; });
        var visti = att.filter(function (a) { return !a.nuovo; }).length;
        var durate = E.durateWeekend(p), st = E.stimaWeekend(p, durate[0]);
        return '<li><button class="wk-meta" data-meta="' + p.id + '">' + U.fotoWiki(p.w, 'foto-meta', '🧳') +
          '<span class="wk-meta-testo"><b>' + esc(p.citta) + '</b>' +
          '<span>' + att.map(function (a) { return esc(a.n); }).join(', ') + '</span>' +
          '<small>' + G.fmt(E.kmViaggio(p)) + ' km, ' + (durate.length > 1 ? 'gita o weekend' : 'solo weekend') + ', da ' + G.eur(st.costo) + '</small></span>' +
          '<span class="wk-visti" title="Già visti: ' + visti + ' su ' + att.length + '">' + att.map(function (a) { return '<i class="' + (a.nuovo ? '' : 'on') + '"></i>'; }).join('') + '</span>' +
          '</button></li>';
      }).join('') + '</ul>';
    mostra(html);
    box.querySelectorAll('[data-meta]').forEach(function (b) {
      b.addEventListener('click', function () { scelte = null; piano(b.getAttribute('data-meta')); });
    });
  }

  /* ───────────── 2. il piano del viaggio ───────────── */
  function piano(pid, sopra) {
    var s = G.S, p = G.PLACES[pid], c = E.paese();
    var durate = E.durateWeekend(p);
    if (!scelte || scelte.id !== pid) scelte = { id: pid, giorni: s.ap >= 2 || durate.length === 1 ? (durate.indexOf(2) >= 0 ? 2 : durate[0]) : durate[0], mezzo: null, alloggio: 'bb' };
    if (durate.indexOf(scelte.giorni) < 0) scelte.giorni = durate[0];
    var mezzi = E.mezziWeekend(p, scelte.giorni);
    if (!mezzi.filter(function (m) { return m.id === scelte.mezzo; }).length) {
      scelte.mezzo = mezzi.slice().sort(function (a, b) { return a.persi - b.persi || a.costo - b.costo; })[0].id;
    }
    var mezzo = mezzi.filter(function (m) { return m.id === scelte.mezzo; })[0];
    var alloggi = scelte.giorni === 2 ? E.alloggiWeekend(p) : [];
    var alloggio = alloggi.filter(function (a) { return a.id === scelte.alloggio; })[0] || null;
    var totale = mezzo.costo + (alloggio ? alloggio.costo : 0);
    var att = E.attivitaWeekend(p).filter(function (a) { return a.tipo !== 'giro'; });
    var momenti = (scelte.giorni === 2 ? 4 : 2) - Math.min(mezzo.persi, scelte.giorni === 2 ? 3 : 1);
    var st = E.stimaWeekend(p, scelte.giorni);
    var problema = s.ap < scelte.giorni ? (scelte.giorni === 2 ? 'Per un weekend servono 2 azioni libere: questo mese non ti bastano.' : 'Questo mese non hai più tempo libero.') :
      s.soldi < totale ? 'Non hai abbastanza soldi per partire così: prova un mezzo o un alloggio più economico.' : '';
    function radio(nome, val, sel, testa, dati) {
      return '<label class="scelta' + (sel ? ' sel' : '') + '"><input type="radio" name="' + nome + '" value="' + val + '"' + (sel ? ' checked' : '') + '>' +
        '<span class="sc-nome">' + testa + '</span><span class="sc-dati">' + dati + '</span></label>';
    }
    var html = U.fotoWiki(p.w, 'foto-grande', '🧳') +
      '<h2 class="titolo-modale">' + esc(nomeViaggio(scelte.giorni, p)) + '</h2>' +
      '<p class="sotto">' + U.bandiera(p.paese) + ' ' + G.fmt(E.kmViaggio(p)) + ' km da ' + esc(c.cap) + '</p>' +
      '<h3 class="sez">Cosa ti aspetta</h3><ul class="wk-cosa">' + att.map(function (a) {
        return '<li><span aria-hidden="true">' + a.ico + '</span> ' + esc(a.n) + (a.nuovo ? '' : ' <small>già visto</small>') + '</li>';
      }).join('') + '</ul>';
    if (durate.length > 1) {
      html += '<h3 class="sez">Quanto stai via</h3><div class="scelte">' +
        radio('wk-giorni', 1, scelte.giorni === 1, 'Gita in giornata', '1 ⚡, due momenti: mattina e pomeriggio') +
        radio('wk-giorni', 2, scelte.giorni === 2, 'Weekend', '2 ⚡, quattro momenti e una notte fuori') + '</div>';
    } else {
      html += '<p class="tenue">È troppo lontano per andare e tornare in giornata: serve un weekend (2 ⚡) con una notte fuori.</p>';
    }
    html += '<h3 class="sez">Come ci vai</h3><div class="scelte">' + mezzi.map(function (m) {
      return radio('wk-mezzo', m.id, m.id === scelte.mezzo, m.ico + ' ' + esc(m.n) + ' <span class="sc-prezzo">' + G.eur(m.costo) + '</span> <small class="tenue">andata e ritorno</small>',
        'Circa ' + ore(m.ore) + ' per arrivare' + (m.persi ? ': arrivi tardi e perdi ' + (m.persi === 1 ? 'un momento' : 'due momenti') + ' del viaggio.' : '.'));
    }).join('') + '</div>';
    if (alloggi.length) {
      html += '<h3 class="sez">Dove dormi</h3><div class="scelte">' + alloggi.map(function (a) {
        return radio('wk-alloggio', a.id, a.id === scelte.alloggio, a.ico + ' ' + esc(a.n) + ' <span class="sc-prezzo">' + G.eur(a.costo) + '</span>' + (a.fel ? ' ' + U.chipFel(E.stimaFel(a.fel)) : ''), esc(a.d));
      }).join('') + '</div>';
    }
    html += '<div class="wk-conto"><p>Alla partenza paghi <b>' + G.eur(totale) + '</b> (' + esc(mezzo.n.toLowerCase()) + (alloggio ? ' e ' + esc(alloggio.n.toLowerCase()) : '') + '). Ingressi e cibo si pagano sul posto.</p>' +
      '<p>Avrai <b>' + momenti + (momenti === 1 ? ' momento' : ' momenti') + '</b> per scoprire la zona: scegli tu come usarli.</p></div>' +
      (problema ? '<p class="avviso">' + problema + '</p>' : '') +
      '<div class="azioni"><button class="btn" data-wk="mete">Altre mete</button>' +
      '<button class="btn primario" data-wk="parti"' + (problema ? ' disabled' : '') + '>Parti' + U.prezzo(scelte.giorni, totale, null, st.fel, true) + '</button></div>';
    mostra(html, sopra);
    box.querySelectorAll('input[type=radio]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (r.name === 'wk-giorni') scelte.giorni = +r.value;
        if (r.name === 'wk-mezzo') scelte.mezzo = r.value;
        if (r.name === 'wk-alloggio') scelte.alloggio = r.value;
        piano(pid, true);
        var ancora = box.querySelector('input[name="' + r.name + '"][value="' + r.value + '"]');
        if (ancora) try { ancora.focus({ preventScroll: true }); } catch (e) { }
      });
    });
    box.querySelector('[data-wk=mete]').addEventListener('click', mete);
    box.querySelector('[data-wk=parti]').addEventListener('click', function () {
      var r = E.partiWeekend(pid, scelte.giorni, scelte.mezzo, scelte.giorni === 2 ? scelte.alloggio : null);
      if (!r.ok) { U.esito(r); return; }
      G.Audio.sfx('treno');
      U.tabellone();
      programma();
    });
  }

  /* ───────────── 3. il viaggio, momento per momento ───────────── */
  function linea(w, p) {
    var att = E.attivitaWeekend(p);
    return '<ol class="wk-tempi">' + w.momenti.map(function (m, i) {
      var parti = m.split(' '), giorno = parti.length > 1 ? parti[0] : 'In giornata', quando = parti.length > 1 ? parti.slice(1).join(' ') : m.toLowerCase();
      var fatta = w.fatte[i] && att.filter(function (a) { return a.k === w.fatte[i]; })[0];
      var stato = fatta ? 'fatto' : i === w.fatte.length ? 'ora' : '';
      return '<li class="' + stato + '"' + (stato === 'ora' ? ' aria-current="step"' : '') + '><small>' + esc(giorno) + '</small><b>' + esc(quando) + '</b>' +
        (fatta ? '<span>' + fatta.ico + ' ' + esc(fatta.tipo === 'giro' ? 'passeggiata' : fatta.n) + '</span>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  function programma() {
    var s = G.S, w = s.weekend;
    if (!w) return;
    var p = G.PLACES[w.id];
    if (w.fatte.length >= w.momenti.length) { fine(); return; }
    var momento = w.momenti[w.fatte.length];
    var att = E.attivitaWeekend(p).filter(function (a) { return a.tipo === 'giro' || w.fatte.indexOf(a.k) < 0; });
    var html = '<h2 class="titolo-modale">' + esc(nomeViaggio(w.giorni, p)) + '</h2>' + linea(w, p) +
      '<h3 class="sez wk-domanda">' + esc(momento) + ': cosa fai?</h3>' +
      '<ul class="wk-attivita">' + att.map(function (a) {
        var povero = s.soldi < a.costo;
        return '<li><button class="wk-att" data-k="' + a.k + '"' + (povero ? ' disabled' : '') + '>' + segnaposto(a, 'foto-att') +
          '<span class="wk-att-testo"><b>' + esc(a.n) + (a.nuovo ? ' <em>nuovo</em>' : '') + '</b><small>' + esc(a.d) + '</small>' +
          U.prezzo(0, a.costo, a.costo ? null : 'gratis', E.stimaFel(a.fel * w.mult)) + (povero ? '<small class="neg">Non hai abbastanza soldi.</small>' : '') + '</span></button></li>';
      }).join('') + '</ul>' +
      '<p class="wk-casa"><button class="link" data-wk="casa">Torna a casa adesso</button></p>';
    mostra(html);
    box.querySelectorAll('[data-k]').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = E.attivitaInViaggio(b.getAttribute('data-k'));
        if (!r.ok) { U.esito(r); return; }
        G.Audio.sfx(r.prima ? 'ok' : 'click');
        U.tabellone();
        scena(r, momento);
      });
    });
    box.querySelector('[data-wk=casa]').addEventListener('click', fine);
  }

  /* ───────────── 4. sul posto ───────────── */
  function scena(r, momento) {
    var w = G.S.weekend, a = r.a, p = G.PLACES[w.id];
    var dopo = w.fatte.length < w.momenti.length ? w.momenti[w.fatte.length] : null;
    var html = segnaposto(a, 'foto-grande') +
      '<p class="wk-momento">' + esc(momento) + (a.tipo === 'giro' ? '' : ', ' + esc(p.citta)) + '</p>' +
      '<h2 class="titolo-modale">' + esc(a.n) + '</h2>' +
      (r.prima ? '<p class="wk-prima">Prima volta qui: ' + (a.tipo === 'luogo' ? 'conta per il completamento del paese.' : 'entra nella tua collezione di tappe.') + '</p>' : '') +
      '<p class="testo-luogo">' + esc(a.d) + '</p>' +
      (a.f ? '<p class="curiosita"><span>Lo sapevi?</span> ' + esc(a.f) + '</p>' : '') +
      (a.w && a.tipo !== 'giro' ? U.testoWiki(a.w) : '') +
      '<p class="wk-esito">' + (r.fel >= 0.5 ? '<span class="pos">+' + Math.round(r.fel) + ' felicità</span>' : '<span class="tenue">La felicità è già alle stelle</span>') +
      (r.costo ? ' <span class="neg">−' + G.eur(r.costo) + '</span>' : '') + '</p>' +
      '<div class="azioni"><button class="btn primario" data-wk="avanti" data-fuoco>' + (dopo ? 'Avanti: ' + esc(dopo.toLowerCase()) : 'Fine del viaggio') + '</button></div>';
    mostra(html);
    box.querySelector('[data-wk=avanti]').addEventListener('click', function () { if (dopo) programma(); else fine(); });
  }

  /* ───────────── 5. la cartolina ───────────── */
  function fine() {
    var s = G.S, w = s.weekend;
    if (!w) return;
    var p = G.PLACES[w.id], att = E.attivitaWeekend(p);
    var r = E.fineWeekend();
    var fatte = r.fatte.map(function (k) { return att.filter(function (a) { return a.k === k; })[0]; }).filter(Boolean);
    var foto = fatte.filter(function (a) { return a.w && a.tipo !== 'cibo'; })[0] || { w: p.w, ico: '🧳' };
    var d = E.data();
    var html = '<h2 class="titolo-modale">Di nuovo a casa</h2>' + '<div class="cartolina">' +
      '<div class="cart-fronte">' + U.fotoWiki(foto.w, 'foto-cartolina', '🧳') + '<span class="cart-scritta">' + esc(p.citta) + '</span></div>' +
      '<div class="cart-retro">' +
      '<span class="cart-bollo">' + U.bandiera(p.paese, 'grande') + '</span>' +
      '<span class="cart-annullo" aria-hidden="true">' + esc(p.citta.length > 14 ? p.citta.slice(0, 13) + '…' : p.citta) + '<br>' + esc(G.MESI_BREVI[d.m]) + ' ' + d.anno + '</span>' +
      '<p class="cart-saluti">Saluti da ' + esc(p.citta) + '!</p>' +
      (fatte.length ? '<ul class="cart-lista">' + fatte.map(function (a) { return '<li>' + a.ico + ' ' + esc(a.tipo === 'giro' ? 'una passeggiata senza meta' : a.n) + '</li>'; }).join('') + '</ul>' :
        '<p class="cart-lista">Il viaggio è finito prima di vedere qualcosa: sarà per la prossima volta.</p>') +
      '<p class="cart-firma">' + esc(s.nome) + '</p>' +
      '</div></div>' +
      '<ul class="voci wk-totali"><li><span>Speso in tutto</span><b class="neg">' + G.eur(r.spesa) + '</b></li>' +
      '<li><span>Felicità guadagnata</span><b class="pos">+' + Math.round(r.fel) + '</b></li>' +
      (r.extra >= 0.5 ? '<li><span>Di cui per la notte e il programma completo</span><b class="pos">+' + Math.round(r.extra) + '</b></li>' : '') + '</ul>' +
      '<div class="azioni"><button class="btn primario" data-act="chiudiModale" data-fuoco>Chiudi</button></div>';
    mostra(html);
    G.Audio.sfx('timbro');
    U.tabellone();
  }

  /* Stima mostrata sui pulsanti che aprono il viaggio */
  W.stima = function (p) {
    var durate = E.durateWeekend(p), st = E.stimaWeekend(p, durate[0]);
    var max = E.stimaWeekend(p, 2);
    return { ap: durate[0], costo: st.costo, fel: max.fel };
  };
})();
