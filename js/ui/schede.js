/* Contenuto delle sei schede principali */
(function () {
  var U = G.UI, E = G.E, esc = U.esc;
  var S = U.SCHEDE = {};
  function meta(parti) {
    return '<span class="meta">' + parti.filter(Boolean).map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</span>';
  }
  U.meta = meta;
  function barra(v, tot, cls) {
    var p = tot ? Math.round(100 * v / tot) : 0;
    return '<span class="barretta ' + (cls || '') + '"><i style="width:' + G.clamp(p, 0, 100) + '%"></i></span>';
  }

  /* ───────────── MAPPA ───────────── */
  S.mappa = function () {
    var s = G.S, qui = E.paese();
    var chips = s.continenti.map(function (k) {
      return '<button class="chip" data-act="vista" data-cont="' + k + '">' + G.CONTINENTS[k].ico + ' ' + esc(G.CONTINENTS[k].n) + '</button>';
    }).join('') + '<button class="chip" data-act="vista" data-cont="MONDO">🌍 Mondo</button>';
    var sblocchi = E.sblocchiDisponibili();
    var html = '<div class="mappa-chips">' + chips + '</div>';
    if (sblocchi > 0) html += '<div class="avviso festa">✈️ Puoi sbloccare un nuovo continente! <button class="btn piccolo" data-act="sblocca">Scegli</button></div>';
    else {
      var n = E.nazioniComplete().length, prossimo = G.CFG.sbloccoOgni * s.continenti.length;
      html += '<p class="tenue">Nazioni completate al 100%: <b>' + n + '</b>. Al traguardo di ' + prossimo + ' potrai sbloccare un nuovo continente.</p>';
    }
    var dest = G.ORDER.filter(function (id) { return s.continenti.indexOf(G.COUNTRIES[id].cont) >= 0; })
      .map(function (id) { return { id: id, km: id === s.paese ? 0 : G.distKm(qui, G.COUNTRIES[id]), comp: E.completamento(id) }; })
      .sort(function (a, b) { return a.km - b.km; });
    html += '<h3 class="sez">Destinazioni ' + esc(G.diCitta(qui.id).replace(/^di /, 'da ').replace(/^del /, 'dal ').replace(/^della /, 'dalla ')) + '</h3><ul class="destinazioni">' + dest.map(function (d) {
      var c = G.COUNTRIES[d.id];
      var stip = s.lavoro && !G.JOB[s.lavoro.id].solo ? E.stipendio(s.lavoro.id, d.id) : null;
      return '<li><button class="riga-dest' + (d.id === s.paese ? ' qui' : '') + '" data-act="paese" data-id="' + d.id + '">' + U.bandiera(d.id) +
        '<span class="rd-nome"><b>' + esc(c.cap) + '</b><small>' + esc(c.nome) + (d.id === s.paese ? ', vivi qui' : ', ' + G.fmt(d.km) + ' km') + '</small></span>' +
        '<span class="rd-dati">' + (stip ? '<small>' + G.eur(stip) + '</small>' : '') + '<span class="rd-pct' + (d.comp.completo ? ' completa' : '') + '">' + d.comp.pct + '%</span></span></button></li>';
    }).join('') + '</ul>';
    return html;
  };

  /* ───────────── CITTÀ ───────────── */
  S.citta = function () {
    var s = G.S, c = E.paese(), comp = E.completamento(c.id);
    var saldo = E.saldoMensile(c.id, s.casa, E.stipendioAttuale());
    var citta = c.luoghi.filter(function (p) { return !p.v; }), giro = c.luoghi.filter(function (p) { return p.v; });
    function contaVisti(l) { return l.filter(function (p) { return s.visti[p.id]; }).length; }
    var html = '<div class="citta-testa">' + U.fotoWiki(c.capW, 'foto-citta', '🏙️') +
      '<div class="ct-testo"><h1>' + esc(c.cap) + '</h1><p>' + U.bandiera(c.id) + ' ' + esc(c.nome) + '</p></div></div>' +
      '<p class="ct-azioni"><button class="btn piccolo" data-act="schedaPaese" data-id="' + c.id + '">📋 Scheda del paese</button>' +
      (U.linguaPaese(c.id) ? '<button class="btn piccolo" data-act="frasario" data-l="' + U.linguaPaese(c.id) + '">🗣️ Frasario di ' + esc(G.LANGS[U.linguaPaese(c.id)].n.toLowerCase()) + '</button>' : '') + '</p>';
    html += G.Guida.card();

    // completamento
    var lv = comp.lingua;
    html += '<section class="blocco completamento"><div class="comp-testa"><h2>Completamento della nazione</h2><div class="anello" style="--p:' + comp.pct + '"><b>' + comp.pct + '%</b></div></div>' +
      '<ul class="lista-comp">' +
      voce(comp.luoghi[0] === comp.luoghi[1], '🏛️ Luoghi visitati', comp.luoghi[0] + ' su ' + comp.luoghi[1] + ' (' + contaVisti(citta) + ' su ' + citta.length + ' in città e dintorni, ' + contaVisti(giro) + ' su ' + giro.length + ' in giro per il paese)') +
      voce(comp.ricette[0] === comp.ricette[1], '🍳 Ricette imparate', comp.ricette[0] + ' su ' + comp.ricette[1] + (s.hobby.cucina.kit ? '' : ', serve l’hobby Cucina')) +
      voce(lv >= 3, '🗣️ Lingua locale a livello B1', 'ora ' + G.LANG_LV[Math.max(0, Math.min(6, E.livLocale(c.id)))] + ' (' + esc(E.nomeLingueLocali(c.id)) + ')') +
      voce(comp.musica, '🎵 Tradizione musicale', esc(c.musica.n)) +
      voce(comp.quiz, '🧠 Quiz sul paese', comp.quiz ? 'superato' : 'da superare nella serata quiz') +
      '</ul></section>';

    // festa del mese
    var fd = E.festaDisponibile();
    if (fd) {
      html += '<section class="blocco festa-blocco"><h2>🎉 ' + esc(fd.festa.n) + '</h2><p>' + esc(fd.festa.d) + '</p>' +
        (fd.fatta ? '<p class="ok">Ci sei già stato/a quest’anno.</p>' :
          '<button class="btn primario" data-act="festa"' + (s.ap < 1 ? ' disabled' : '') + '>Partecipa' + U.prezzo(1, fd.costo, null, fd.fel) + '</button>') + '</section>';
    }

    // luoghi
    html += '<section class="blocco" id="ancora-luoghi"><h2>Luoghi da scoprire ' + esc(G.aCitta(c.id)) + '</h2><p class="tenue">La prima visita a un luogo regala molta felicità, le gite fuori porta un po’ di più. Più visite nello stesso mese rendono un po’ meno.</p><ul class="luoghi">' +
      citta.map(rigaLuogo).join('') + '</ul></section>';
    if (giro.length) html += '<section class="blocco"><h2>In giro per il paese</h2><p class="tenue">Le mete famose fuori dalla capitale. Per ognuna organizzi una gita o un weekend: scegli il mezzo, dove dormire e cosa vedere tra il luogo famoso, due tappe nei dintorni e la specialità del posto. Il luogo famoso conta per il completamento della nazione.</p><ul class="luoghi">' +
      giro.map(rigaLuogo).join('') + '</ul></section>';

    // conti del mese
    html += '<section class="blocco"><h2>I conti del mese ' + esc(G.aCitta(c.id)) + '</h2><ul class="voci">' +
      '<li><span>Stipendio' + (s.lavoro ? ' (' + esc(E.nomeLavoro(s.lavoro.id, c.id)) + (s.lavoro.remoto ? ', da remoto' : '') + ')' : '') + '</span><b class="pos">' + (s.lavoro ? '+' + G.eur(s.lavoro.stip) : '0 €') + '</b></li>' +
      '<li><span>Affitto: ' + esc(G.HOUSING[s.casa].n.toLowerCase()) + '</span><b class="neg">−' + G.eur(E.affitto(c.id, s.casa)) + '</b></li>' +
      '<li><span>Spesa, bollette e trasporti</span><b class="neg">−' + G.eur(E.vita()) + '</b></li>' +
      '<li class="totale"><span>Ti restano ogni mese</span><b class="' + (saldo >= 0 ? 'pos' : 'neg') + '">' + U.segno(saldo) + ' €</b></li></ul>' +
      '<p class="tenue">Valori verosimili per la capitale, stimati dai dati Numbeo 2026 sul costo della vita e sugli stipendi netti.</p></section>';
    return html;
  };
  function rigaLuogo(p) {
    var s = G.S, v = s.visti[p.id], ap = E.apLuogo(p);
    var dove = p.v ? '🚆 ' + esc(p.citta) + ', ' + G.fmt(E.kmViaggio(p)) + ' km' : p.o ? '🧭 gita fuori porta' : '📍 in città';
    return '<li class="luogo' + (v ? ' visitato' : '') + '">' +
      '<button class="luogo-foto" data-act="luogo" data-id="' + p.id + '" aria-label="Scheda di ' + esc(p.n) + '">' + U.fotoWiki(p.w, 'foto-luogo', p.v ? '🧳' : p.o ? '🧭' : '🏛️') + (v ? '<span class="timbro-mini">Visto</span>' : '') + '</button>' +
      '<div class="luogo-testo"><h3><button class="link" data-act="luogo" data-id="' + p.id + '">' + esc(p.n) + '</button></h3>' +
      '<p>' + esc(p.d) + '</p>' +
      meta([dove, p.v ? (E.durateWeekend(p).length > 1 ? 'gita o weekend' : 'weekend') : null, s.foto[p.id] ? '📷 foto sviluppata' : null]) +
      (p.v ? (function () {
        var st = G.Weekend.stima(p), aperto = s.weekend && s.weekend.id === p.id;
        return '<button class="btn piccolo' + (v ? '' : ' primario') + '" data-act="weekend" data-id="' + p.id + '"' + (s.ap < st.ap && !aperto ? ' disabled' : '') + '>' +
          (aperto ? 'Riprendi il viaggio' : 'Organizza il viaggio') + U.prezzo(st.ap, null, 'da ' + G.eur(st.costo), st.fel, true) + '</button>';
      })() :
      '<button class="btn piccolo' + (v ? '' : ' primario') + '" data-act="visita" data-id="' + p.id + '"' + (s.ap < ap ? ' disabled' : '') + '>' +
      (v ? 'Torna a visitarlo' : 'Visita') + U.prezzo(ap, E.costoViaggio(p), null, E.stimaVisita(p)) + '</button>') +
      '</div></li>';
  }
  function voce(ok, titolo, dettaglio) {
    return '<li class="' + (ok ? 'ok' : '') + '"><span class="spunta">' + (ok ? '✔' : '') + '</span><span><b>' + titolo + '</b><small>' + dettaglio + '</small></span></li>';
  }

  /* ───────────── TEMPO LIBERO ───────────── */
  S.tempo = function () {
    var s = G.S, c = E.paese();
    var viaggi = c.luoghi.filter(function (p) { return p.v && p.tappe; });
    var stime = viaggi.map(function (p) { return G.Weekend.stima(p); });
    var daCosto = stime.length ? Math.min.apply(null, stime.map(function (x) { return x.costo; })) : 0;
    var maxFel = stime.length ? Math.max.apply(null, stime.map(function (x) { return x.fel; })) : 0;
    var minAp = stime.length ? Math.min.apply(null, stime.map(function (x) { return x.ap; })) : 2;
    var visteMete = viaggi.filter(function (p) { return s.visti[p.id]; }).length;
    var html = '<p class="legenda tenue">Sui pulsanti trovi quanto costa ogni attività (⚡ tempo libero, euro) e quanta felicità ti darebbe adesso (😊). La stessa attività ripetuta nello stesso mese rende sempre meno, e quando sei già molto felice ogni svago conta un po’ meno.</p>' +
      '<section class="blocco respira"><h2>Prenditi un minuto per te stesso/a/*</h2>' +
      '<p class="tenue">Un esercizio guidato: inspira ed espira seguendo il ritmo del gioco per sessanta secondi. Intanto il gioco si ferma. Non usa tempo libero e si può fare una volta al mese.</p>' +
      (E.puoRespirare() ? '<button class="btn primario" data-act="respiro">🌬️ Comincia' + U.prezzo(0, 0, '1 minuto', E.stimaRespiro()) + '</button>' :
        '<p class="ok">✔ Fatto questo mese: potrai rifarlo il prossimo.</p>') + '</section>' +
      (viaggi.length ? '<section class="blocco" id="ancora-weekend"><h2>Weekend fuori porta</h2>' +
        '<p class="tenue">Scegli una delle ' + viaggi.length + ' mete ' + esc(G.art(c.id, 2)) + ' (' + visteMete + ' già visitate): organizzi il viaggio e poi, momento per momento, decidi cosa vedere e cosa assaggiare. Le mete vicine si fanno anche in giornata.</p>' +
        '<button class="btn primario" data-act="weekend"' + (s.ap < minAp && !s.weekend ? ' disabled' : '') + '>' + (s.weekend ? 'Riprendi il viaggio' : '🧳 Scegli la meta') + (s.weekend ? '' : U.prezzo(minAp, null, 'da ' + G.eur(daCosto), maxFel, true)) + '</button></section>' : '') +
      '<section class="blocco"><h2>Hobby</h2><p class="tenue">Ogni hobby ha un minigioco: se va male, la felicità è meno della metà. Alterna gli hobby per farli rendere di più.</p><div class="hobby-griglia">';
    Object.keys(G.HOBBIES).forEach(function (h) {
      var H = G.HOBBIES[h], st = s.hobby[h], lv = E.hobbyLv(h), pr = E.hobbyProssimo(h);
      var stato = '';
      if (h === 'cucina') { var tot = c.ricette.length, n = c.ricette.filter(function (r) { return s.ricette[r.id]; }).length; stato = 'Ricette del paese imparate: ' + n + ' su ' + tot; }
      if (h === 'musica') stato = s.musica[c.id] ? 'Hai imparato: ' + esc(c.musica.n) : 'Da imparare: ' + esc(c.musica.n);
      if (h === 'foto') { var vis = c.luoghi.filter(function (p) { return s.visti[p.id]; }); stato = 'Foto da sviluppare qui: ' + vis.filter(function (p) { return !s.foto[p.id]; }).length; }
      if (h === 'quiz') stato = s.quiz[c.id] ? 'Quiz del paese superato' : 'Quiz del paese da superare';
      if (h === 'tandem') {
        var pronti = Object.keys(s.lingue).filter(function (l) { return E.esamePronto(l); });
        stato = 'Scegli tu la lingua: quella del paese o qualunque altra' + (pronti.length ? '. Esame da fare: ' + pronti.map(function (l) { return esc(G.LANGS[l].n.toLowerCase()) + ' ' + G.LANG_LV[E.esamePronto(l)]; }).join(', ') : '');
      }
      var usato = E.uso('hobby:' + h);
      html += '<article class="hobby">' +
        '<div class="hobby-testa"><span class="hobby-ico">' + H.ico + '</span><div><h3>' + esc(H.n) + '</h3><small>' + G.HOBBY_LV[lv] + (pr ? ' ' + barra(pr.xp, pr.tot) : ', livello massimo') + '</small></div></div>' +
        '<p>' + esc(H.d) + '</p><p class="hobby-stato">' + stato + '</p>' +
        (st.kit ?
          '<button class="btn primario" data-act="hobby" data-h="' + h + '"' + (s.ap < 1 ? ' disabled' : '') + '>Gioca' + U.prezzo(1, E.costoSessione(h), null, E.stimaHobby(h), true) + '</button>' + (usato ? '<small class="tenue"> già fatto ' + usato + (usato === 1 ? ' volta' : ' volte') + ' questo mese</small>' : '') :
          '<button class="btn" data-act="kit" data-h="' + h + '">Compra ' + esc(H.kitN) + U.prezzo(0, H.kit) + '</button>') +
        '</article>';
    });
    html += '</div></section>';
    html += '<section class="blocco"><h2>Svaghi</h2><ul class="svaghi">' + G.SVAGHI.map(function (sv) {
      var costo = E.costoSvago(sv), ap = sv.ap || 1, usato = E.uso('svago:' + sv.id);
      return '<li><span class="sv-ico">' + sv.ico + '</span><span class="sv-testo"><b>' + esc(sv.n) + '</b><small>' + esc(sv.d) + (usato ? ' Già fatto questo mese: ora rende meno.' : '') + '</small></span>' +
        '<button class="btn piccolo" data-act="svago" data-id="' + sv.id + '"' + (s.ap < ap ? ' disabled' : '') + '>' + sv.v + U.prezzo(ap, costo, null, E.stimaSvago(sv)) + '</button></li>';
    }).join('') + '</ul></section>';
    return html;
  };

  /* ───────────── STUDIO ───────────── */
  S.studio = function () {
    var s = G.S, c = E.paese();
    var html = '';
    if (s.corso) {
      html += '<section class="blocco corso-attivo"><h2>📚 ' + esc(s.corso.nome) + '</h2>' +
        '<p>' + barra(s.corso.fatti, s.corso.mesi, 'larga') + ' ' + Math.min(s.corso.mesi, Math.floor(s.corso.fatti)) + ' di ' + s.corso.mesi + ' mesi. Occupa ' + s.corso.ap + ' ⚡ al mese.</p>' +
        '<button class="btn piccolo" data-act="abbandona">Abbandona il corso</button></section>';
      if (s.corso.tipo === 'lingua') html = html.replace('<button class="btn piccolo" data-act="abbandona">', '<p class="tenue">Alla fine del corso ti aspetta l’esame: intanto studia il frasario.</p><button class="btn piccolo" data-act="frasario" data-l="' + s.corso.id + '">Frasario</button> <button class="btn piccolo" data-act="abbandona">');
    } else html += '<section class="blocco"><p>Non stai seguendo nessun corso. Con un corso sali di livello in una competenza, o arrivi all’esame di una lingua: servono per lavori migliori e per traslocare.</p></section>';

    // lingue
    var utili = c.lingue.filter(function (l) { return l !== 'it'; });
    if (utili.indexOf('en') < 0) utili.push('en');
    var lavoro = {};
    G.ORDER.forEach(function (id) { if (s.continenti.indexOf(G.COUNTRIES[id].cont) >= 0) G.COUNTRIES[id].lingue.forEach(function (l) { lavoro[l] = true; }); });
    var altre = Object.keys(lavoro).filter(function (l) { return l !== 'it' && utili.indexOf(l) < 0; })
      .sort(function (a, b) { return (E.liv(b) - E.liv(a)) || G.LANGS[a].n.localeCompare(G.LANGS[b].n); });
    html += '<section class="blocco"><h2>Lingue</h2>' +
      '<p class="tenue">Ogni livello si conquista con un esame sulle frasi del frasario: dieci domande, una prova al mese. Per arrivarci servono 100 punti esperienza, che arrivano dal tandem linguistico, dalla vita nel paese o da un corso. Per trasferirti in un paese ti serve almeno l’A1 della sua lingua.</p>' +
      '<ul class="studi">' + utili.map(rigaLingua).join('') + '</ul>' +
      '<details class="dettagli"' + (altre.some(function (l) { return E.esamePronto(l); }) ? ' open' : '') + '><summary>Altre lingue (' + altre.length + ')</summary><ul class="studi">' + altre.map(rigaLingua).join('') + '</ul></details>' +
      '<p class="tenue">Le lingue vicine (per esempio ceco e slovacco, croato e serbo, danese e svedese) si aiutano a vicenda.</p></section>';

    // competenze
    html += '<section class="blocco"><h2>Competenze professionali</h2><ul class="studi">' + Object.keys(G.SKILLS).map(function (k) {
      var Sk = G.SKILLS[k], lv = s.skill[k] || 0, info = E.infoCorso('skill', k, false);
      return '<li><span class="st-ico">' + Sk.ico + '</span><span class="st-nome"><b>' + esc(Sk.n) + '</b><small>' + (lv ? G.SKILL_LV[lv] : 'nessuna base') + ' ' + pallini(lv, 5) + '</small></span>' +
        (info ? '<button class="btn piccolo" data-act="corso" data-tipo="skill" data-id="' + k + '">Corso ' + esc(G.SKILL_LV[info.target].toLowerCase()) + U.prezzo(0, info.costo) + '</button>' : '<span class="ok">Massimo</span>') + '</li>';
    }).join('') + '</ul></section>';
    return html;
  };
  function pallini(n, tot) { var o = '<span class="pallini">'; for (var i = 1; i <= tot; i++) o += '<i class="' + (i <= n ? 'on' : '') + '"></i>'; return o + '</span>'; }
  function rigaLingua(l) {
    var s = G.S, L = s.lingue[l] || { l: 0, xp: 0 }, info = E.infoCorso('lingua', l, false);
    var eff = E.livEff(l), pronto = E.esamePronto(l), corsoQui = s.corso && s.corso.tipo === 'lingua' && s.corso.id === l;
    var stato = (L.l ? G.LANG_LV[L.l] : 'non la parli') + (eff > L.l ? ' (capisci come un ' + G.LANG_LV[eff] + ' grazie a una lingua simile)' : '');
    if (pronto) stato += E.puoEsame(l).ok ? ', esame ' + G.LANG_LV[pronto] + ' da fare' : ', esame ' + G.LANG_LV[pronto] + ' da ritentare il mese prossimo';
    else if (L.l < 5) stato += ' ' + barra(L.xp || 0, 100) + ' <span class="xp">' + Math.min(99, Math.round(L.xp || 0)) + '/100 verso l’esame ' + G.LANG_LV[L.l + 1] + '</span>';
    var bottoni = G.FRASARI[l] ? '<button class="btn piccolo" data-act="frasario" data-l="' + l + '">Frasario</button>' : '';
    if (pronto) bottoni += '<button class="btn piccolo primario" data-act="esame" data-l="' + l + '"' + (E.puoEsame(l).ok ? '' : ' disabled') + '>Esame ' + G.LANG_LV[pronto] + '</button>';
    else if (info && !corsoQui) bottoni += '<button class="btn piccolo" data-act="corso" data-tipo="lingua" data-id="' + l + '">Corso ' + G.LANG_LV[info.target] + U.prezzo(0, info.costo) + '</button>';
    else if (!info) bottoni += '<span class="ok">' + (L.l >= 6 ? 'Madrelingua' : 'C1 raggiunto') + '</span>';
    return '<li><span class="st-ico lingua-cod">' + l.toUpperCase().slice(0, 2) + '</span><span class="st-nome"><b>' + esc(G.LANGS[l].n) + '</b><small>' + stato + '</small></span>' +
      '<span class="st-bottoni">' + bottoni + '</span></li>';
  }

  /* ───────────── LAVORO ───────────── */
  S.lavoro = function () {
    var s = G.S, c = E.paese();
    var html = '';
    if (s.lavoro) {
      var j = G.JOB[s.lavoro.id];
      html += '<section class="blocco lavoro-attuale"><div class="la-testa"><span class="la-ico">' + j.ico + '</span><div><h2>' + esc(E.nomeLavoro(j.id, s.lavoro.paese)) + '</h2>' +
        '<p>' + meta([G.eur(s.lavoro.stip) + ' netti al mese', s.lavoro.remoto ? 'da remoto per un’azienda ' + esc(G.art(s.lavoro.paese, 1)) : esc(G.aCitta(c.id)), 'stress ' + j.stress + ' al mese', s.lavoro.mesi + (s.lavoro.mesi === 1 ? ' mese' : ' mesi') + ' di anzianità']) + '</p></div></div>' +
        '<p class="tenue">Ogni anno nello stesso lavoro lo stipendio sale del 3%.</p>' +
        '<div class="azioni-riga"><button class="btn" data-act="straordinari"' + (s.ap < 1 ? ' disabled' : '') + '>Fai straordinari' + U.prezzo(1, 0, '+' + G.eur(G.round10(s.lavoro.stip * 0.11)), -Math.min(s.fel, 4 * E.diff().stress)) + '</button>' +
        '<button class="btn piccolo" data-act="licenziati">Licenziati</button></div></section>';
    } else html += '<section class="blocco"><h2>Sei senza lavoro</h2><p>Ogni mese senza stipendio pesa sul conto e sull’umore. Fai un colloquio qui sotto.</p></section>';

    // casa
    html += '<section class="blocco"><h2>Casa</h2><ul class="case">' + G.HOUSING.map(function (h, i) {
      var att = i === s.casa;
      return '<li class="' + (att ? 'attuale' : '') + '"><span class="casa-ico">' + h.ico + '</span><span class="casa-testo"><b>' + esc(h.n) + '</b><small>' + esc(h.d) + '</small><small>' + G.eur(E.affitto(c.id, i)) + ' al mese' + (h.fel ? ', felicità ' + U.segno(h.fel) + ' al mese' : '') + '</small></span>' +
        (att ? '<span class="ok">Ci vivi</span>' : '<button class="btn piccolo" data-act="casa" data-casa="' + i + '"' + (s.ap < 1 ? ' disabled' : '') + '>Trasloca' + U.prezzo(1) + '</button>') + '</li>';
    }).join('') + '</ul><p class="tenue">Cambiando casa ti viene restituita la cauzione e ne versi una nuova (due mesi d’affitto).</p></section>';

    // offerte, con il filtro per competenza
    var off = E.offerte().filter(function (o) { return passaFiltro(o.job); });
    var idonee = off.filter(function (o) { return o.ok && !o.attuale; });
    var altre = off.filter(function (o) { return !o.ok && !o.attuale; });
    var usate = Object.keys(G.SKILLS).filter(function (k) { return G.JOBS.some(function (j) { return j.req[k]; }); });
    if (filtroSkill !== 'tutte' && filtroSkill !== 'nessuna' && usate.indexOf(filtroSkill) < 0) filtroSkill = 'tutte';
    var nomeFiltro = filtroSkill === 'tutte' ? '' : filtroSkill === 'nessuna' ? 'senza competenze richieste' : 'con ' + G.SKILLS[filtroSkill].n.toLowerCase();
    html += '<section class="blocco"><h2>Offerte di lavoro ' + esc(G.aCitta(c.id)) + '</h2>' +
      (s.bonusColloquio ? '<p class="ok">🔔 Un recruiter ti ha segnalato: il prossimo colloquio ha il 20% di probabilità in più.</p>' : '') +
      '<div class="filtro"><label for="filtro-skill">Mostra i lavori</label><select id="filtro-skill">' +
      '<option value="tutte"' + (filtroSkill === 'tutte' ? ' selected' : '') + '>di tutte le competenze</option>' +
      usate.map(function (k) {
        var lv = s.skill[k] || 0;
        return '<option value="' + k + '"' + (filtroSkill === k ? ' selected' : '') + '>' + G.SKILLS[k].ico + ' ' + esc(G.SKILLS[k].n) + ' (tuo livello: ' + (lv ? G.SKILL_LV[lv].toLowerCase() : 'nessuno') + ')</option>';
      }).join('') +
      '<option value="nessuna"' + (filtroSkill === 'nessuna' ? ' selected' : '') + '>senza competenze richieste</option></select></div>' +
      '<p class="tenue">Non tutte le posizioni sono aperte ogni mese. Il colloquio costa un’azione libera.</p>' +
      (idonee.length ? '<ul class="offerte">' + idonee.map(rigaOfferta).join('') + '</ul>' :
        '<p>' + (nomeFiltro ? 'Nessun lavoro ' + esc(nomeFiltro) + ' per cui hai già i requisiti' : 'Per ora nessun lavoro per cui hai i requisiti') + (altre.length ? ': guarda qui sotto cosa ti manca.' : '.') + '</p>') +
      (altre.length ? '<details class="dettagli"' + (filtroSkill !== 'tutte' ? ' open' : '') + '><summary>Lavori per cui ti manca qualcosa (' + altre.length + ')</summary><ul class="offerte">' + altre.map(rigaOfferta).join('') + '</ul></details>' : '') +
      '</section>';
    return html;
  };
  /* Filtro delle offerte: resta valido finché non lo cambi (anche dopo un trasloco) */
  var filtroSkill = 'tutte';
  function passaFiltro(j) {
    if (filtroSkill === 'tutte') return true;
    if (filtroSkill === 'nessuna') return !Object.keys(j.req).length;
    return !!j.req[filtroSkill];
  }
  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'filtro-skill') return;
    filtroSkill = e.target.value;
    U.aggiornaLeggero();
    var sel = U.$('#filtro-skill'); if (sel) try { sel.focus({ preventScroll: true }); } catch (er) { }
  });
  function rigaOfferta(o) {
    var s = G.S;
    var meglio = s.lavoro ? o.stip - s.lavoro.stip : o.stip;
    return '<li class="offerta' + (o.ok ? ' idonea' : '') + '"><div class="of-testa"><span class="of-ico">' + o.job.ico + '</span><b>' + esc(o.nome) + '</b><span class="of-stip">' + G.eur(o.stip) + '<small class="' + (meglio >= 0 ? 'pos' : 'neg') + '">' + U.segno(meglio) + '</small></span></div>' +
      '<ul class="requisiti">' + o.req.map(function (r) { return '<li class="' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '✔' : '✘') + ' ' + esc(r.t) + '</li>'; }).join('') + '</ul>' +
      (o.ok ? (o.aperto ? '<button class="btn piccolo primario" data-act="colloquio" data-id="' + o.id + '"' + (s.ap < 1 ? ' disabled' : '') + '>Fai il colloquio' + U.prezzo(1, 0, Math.round(o.prob * 100) + '% di successo') + '</button>' : '<span class="tenue">Nessuna posizione aperta questo mese</span>') : '') +
      '</li>';
  }

  /* ───────────── DIARIO ───────────── */
  S.diario = function () {
    var s = G.S;
    var vissuti = Object.keys(s.vissuti);
    var html = '<section class="blocco passaporto"><h2>Passaporto di ' + esc(s.nome) + '</h2><div class="timbri">' +
      G.ORDER.filter(function (id) { return vissuti.indexOf(id) >= 0 || s.complete[id]; }).map(function (id) {
        var comp = E.completamento(id), c = G.COUNTRIES[id];
        var rot = (E.hash(id) * 24 - 12).toFixed(1);
        return '<button class="timbro' + (comp.completo ? ' completo' : '') + '" style="--r:' + rot + 'deg" data-act="paese" data-id="' + id + '">' +
          '<span class="tm-citta">' + esc(c.cap) + '</span><span class="tm-pct">' + comp.pct + '%</span><span class="tm-data">' + (comp.completo ? 'Completata' : (s.vissuti[id] || 0) + (s.vissuti[id] === 1 ? ' mese' : ' mesi')) + '</span></button>';
      }).join('') + '</div></section>';

    var traguardi = G.ACHIEVEMENTS;
    html += '<section class="blocco"><h2>Il tuo viaggio</h2><ul class="voci">' +
      '<li><span>Punteggio</span><b>' + G.fmt(E.punteggio()) + '</b></li>' +
      '<li><span>Mesi trascorsi</span><b>' + s.mese + '</b></li>' +
      '<li><span>Nazioni complete</span><b>' + E.nazioniComplete().length + '</b></li>' +
      '<li><span>Traslochi</span><b>' + s.stats.traslochi + '</b></li>' +
      '<li><span>Luoghi visitati</span><b>' + Object.keys(s.visti).length + '</b></li>' +
      '<li><span>Ricette imparate</span><b>' + Object.keys(s.ricette).length + '</b></li>' +
      '<li><span>Tradizioni musicali</span><b>' + Object.keys(s.musica).length + '</b></li>' +
      '<li><span>Guadagnato in tutto</span><b>' + G.eur(s.stats.entrate) + '</b></li>' +
      '<li><span>Speso in tutto</span><b>' + G.eur(s.stats.uscite) + '</b></li>' +
      '</ul></section>';

    html += '<section class="blocco"><h2>Traguardi</h2><ul class="traguardi">' + traguardi.map(function (a) {
      var ok = s.traguardi[a.id];
      return '<li class="' + (ok ? 'ok' : '') + '"><span class="tg-ico">' + (ok ? a.ico : '🔒') + '</span><span><b>' + esc(a.n) + '</b><small>' + esc(a.d) + '</small></span></li>';
    }).join('') + '</ul></section>';

    var foto = Object.keys(s.foto);
    html += '<section class="blocco"><h2>Album di foto</h2>' + (foto.length ? '<div class="album">' + foto.map(function (id) {
      var p = G.PLACES[id];
      return '<button class="polaroid" data-act="luogo" data-id="' + id + '">' + U.fotoWiki(p.w, 'foto-album', '📷') + '<span>' + esc(p.n) + '</span></button>';
    }).join('') + '</div>' : '<p class="tenue">Visita un luogo e sviluppane la foto con l’hobby Fotografia.</p>') + '</section>';

    var ric = Object.keys(s.ricette);
    html += '<section class="blocco"><h2>Ricettario</h2>' + (ric.length ? '<ul class="ricettario">' + ric.map(function (id) {
      var r = G.RECIPES[id];
      return '<li><details><summary>' + U.bandiera(r.paese) + ' <b>' + esc(r.n) + '</b></summary><p>' + esc(r.d) + '</p><p><b>Ingredienti:</b> ' + r.i.map(esc).join(', ') + '</p><ol>' + r.p.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></details></li>';
    }).join('') + '</ul>' : '<p class="tenue">Le ricette che impari con l’hobby Cucina finiscono qui.</p>') + '</section>';

    html += '<section class="blocco"><h2>Diario di bordo</h2><ul class="diario">' + s.diario.slice(0, 25).map(function (d) {
      return '<li class="d-' + d.k + '"><time>' + esc(E.dataTesto(d.m)) + '</time><span>' + esc(d.t) + '</span></li>';
    }).join('') + '</ul>' + (s.diario.length > 25 ? '<button class="btn piccolo" data-act="diarioTutto">Mostra tutto il diario</button>' : '') + '</section>';

    html += '<section class="blocco"><h2>Partita</h2><p class="tenue">La partita si salva da sola in questo browser. Per spostarla su un altro computer esportala e importala.</p>' +
      '<div class="azioni-riga"><button class="btn" data-act="guida">❔ Guida al gioco</button>' +
      '<button class="btn" data-act="genere">Forma dei testi: ' + esc((G.GENERI.filter(function (g) { return g.id === s.genere; })[0] || { n: 'da scegliere' }).n.toLowerCase()) + '</button></div>' +
      '<div class="azioni-riga"><button class="btn" data-act="esporta">Esporta il salvataggio</button><button class="btn" data-act="importa">Importa un salvataggio</button>' +
      '<button class="btn" data-act="audio">' + (s.audio === false ? 'Attiva i suoni' : 'Disattiva i suoni') + '</button>' + (s.audio === false ? '' : '<button class="btn" data-act="provaSuono">Prova il suono</button>') + '<button class="btn pericolo" data-act="nuova">Nuova partita</button></div></section>';
    return html;
  };
  U.diarioCompleto = function () {
    U.modale('<h2 class="titolo-modale">Diario di bordo</h2><ul class="diario">' + G.S.diario.map(function (d) {
      return '<li class="d-' + d.k + '"><time>' + esc(E.dataTesto(d.m)) + '</time><span>' + esc(d.t) + '</span></li>';
    }).join('') + '</ul>');
  };
})();
