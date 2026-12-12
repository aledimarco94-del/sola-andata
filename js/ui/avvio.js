/* Schermata iniziale, nuova partita con la roulette dei mestieri, scelta della casa */
(function () {
  var A = G.Avvio = {};
  var U = G.UI, E = G.E, esc = U.esc;
  var bozza = {};

  function schermo(html) {
    var s = U.$('#avvio');
    s.innerHTML = G.gx(html);
    document.body.classList.add('in-avvio');
    s.scrollTop = 0;
    return s;
  }

  A.titolo = function () {
    var anima = !U.motoRidotto();
    var html = '<div class="avvio-titolo">' +
      '<div class="tabellone-titolo" aria-label="Sola Andata">' +
      '<div class="tb-flap grande">' + U.flap('SOLA', 0, anima) + '</div>' +
      '<div class="tb-flap grande">' + U.flap('ANDATA', 0, anima) + '</div>' +
      '<div class="tb-binario"><span>Roma Termini</span><span>Binario 1</span><span>Destinazione: l’Europa</span></div>' +
      '</div>' +
      '<p class="sottotitolo">Una vita tra le capitali. La roulette decide il tuo mestiere, tu decidi dove vivere: lingue da imparare, piatti da cucinare, città da scoprire.</p>' +
      '<div class="menu">' +
      (E.esisteSalvataggio() ? '<button class="btn primario grande" data-av="continua">Continua il viaggio</button>' : '') +
      '<button class="btn ' + (E.esisteSalvataggio() ? '' : 'primario ') + 'grande" data-av="nuova">Nuova partita</button>' +
      '<button class="btn" data-av="carica">Carica un salvataggio</button>' +
      '</div>' +
      (G.Wiki.inAnteprima()
        ? '<p class="nota-piede in-anteprima">Stai guardando il gioco in un’anteprima, che blocca i siti esterni: si gioca lo stesso, ma senza le foto e gli approfondimenti da Wikipedia. Per vederli scarica il file e aprilo con il browser.</p>'
        : '<p class="nota-piede">Si gioca anche offline. Con la connessione attiva arrivano da Wikipedia le foto e gli approfondimenti dei luoghi.</p>') +
      '</div>';
    var s = schermo(html);
    if (anima) setTimeout(function () { G.Audio.sfx('flap'); }, 50);
    s.querySelectorAll('[data-av]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-av');
        if (a === 'continua') { try { E.carica(); A.gioca(); } catch (e) { alert('Il salvataggio non è leggibile.'); } }
        if (a === 'nuova') A.preparazione();
        if (a === 'carica') U.importa();
      });
    });
  };

  A.preparazione = function () {
    bozza = { nome: bozza.nome || '', diff: bozza.diff || 'normale', genere: bozza.genere || null, respin: 0 };
    G.genere = bozza.genere;
    var html = '<div class="avvio-pannello"><h1>Prima di partire</h1>' +
      '<label class="campo"><span>Come ti chiami?</span><input id="av-nome" maxlength="24" placeholder="Il tuo nome" value="' + esc(bozza.nome) + '" autocomplete="off"></label>' +
      '<fieldset class="campo genere"><legend>Come vuoi che il gioco si rivolga a te?</legend><div class="scelte scelte-genere">' +
      G.GENERI.map(function (g) {
        var sel = g.id === bozza.genere;
        return '<label class="scelta' + (sel ? ' sel' : '') + '"><input type="radio" name="genere" value="' + g.id + '"' + (sel ? ' checked' : '') + '><span class="sc-nome">' + esc(g.n) + '</span><span class="sc-dati">«' + esc(g.es) + '»</span></label>';
      }).join('') + '</div><p class="av-errore" data-err-genere hidden>Scegli una delle tre forme per continuare.</p></fieldset>' +
      '<fieldset class="campo"><legend>Che viaggio vuoi fare?</legend><div class="scelte">' +
      Object.keys(G.DIFFICOLTA).map(function (k) {
        var d = G.DIFFICOLTA[k];
        return '<label class="scelta' + (k === bozza.diff ? ' sel' : '') + '"><input type="radio" name="diff" value="' + k + '"' + (k === bozza.diff ? ' checked' : '') + '><span class="sc-nome">' + esc(d.n) + '</span><span class="sc-dati">' + esc(d.d) + ' Risparmi iniziali: ' + G.eur(d.soldi) + '.</span></label>';
      }).join('') + '</div></fieldset>' +
      '<p class="tenue">Parti da Roma con un lavoro scelto dalla roulette, i risparmi indicati e l’inglese da scuola (A2).</p>' +
      '<div class="azioni"><button class="btn" data-av="indietro">Indietro</button><button class="btn primario grande" data-av="ruota">Alla roulette</button></div></div>';
    var s = schermo(html);
    s.querySelectorAll('input[name=diff], input[name=genere]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (r.name === 'diff') bozza.diff = r.value;
        else { bozza.genere = G.genere = r.value; s.querySelector('[data-err-genere]').hidden = true; }
        s.querySelectorAll('.scelta').forEach(function (l) { l.classList.toggle('sel', l.querySelector('input').checked); });
      });
    });
    s.querySelector('[data-av=indietro]').addEventListener('click', A.titolo);
    s.querySelector('[data-av=ruota]').addEventListener('click', function () {
      if (!bozza.genere) {
        var err = s.querySelector('[data-err-genere]');
        err.hidden = false;
        s.querySelector('input[name=genere]').focus();
        return;
      }
      bozza.nome = (s.querySelector('#av-nome').value || '').trim() || 'Giramondo';
      A.roulette();
    });
    setTimeout(function () { var i = s.querySelector('#av-nome'); if (i) i.focus(); }, 50);
  };

  /* Ruota della fortuna dei mestieri */
  A.roulette = function () {
    var lavori = G.STARTERS.map(function (id) { return G.JOB[id]; });
    var n = lavori.length, ang = 360 / n, R = 150, cx = 160, cy = 160;
    var colori = ['#2846b8', '#f2b705', '#2f7d5b', '#7a3e9d', '#c83a4b', '#1f8fa3', '#e07a1f', '#4b5d7a', '#9ab33f', '#b04a8a'];
    var spicchi = lavori.map(function (j, i) {
      var a0 = (i * ang - 90) * Math.PI / 180, a1 = ((i + 1) * ang - 90) * Math.PI / 180;
      var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      var mid = i * ang + ang / 2;
      var chiaro = colori[i] === '#f2b705' || colori[i] === '#9ab33f';
      return '<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(2) + ',' + y0.toFixed(2) + ' A' + R + ',' + R + ' 0 0 1 ' + x1.toFixed(2) + ',' + y1.toFixed(2) + ' Z" fill="' + colori[i] + '"/>' +
        '<g transform="rotate(' + mid + ' ' + cx + ' ' + cy + ')"><text x="' + cx + '" y="' + (cy - R + 26) + '" text-anchor="middle" class="rt-ico">' + j.ico + '</text>' +
        '<text x="' + cx + '" y="' + (cy - R + 46) + '" text-anchor="middle" class="rt-nome" fill="' + (chiaro ? '#1d2330' : '#fff') + '">' + esc(G.gx(j.n).split(' ')[0].replace(/\/(a|trice)$/, '')) + '</text></g>';
    }).join('');
    var dif = G.DIFFICOLTA[bozza.diff];
    var html = '<div class="avvio-pannello roulette-pannello"><h1>La roulette dei mestieri</h1>' +
      '<p>Che lavoro farai a Roma? Gira la ruota: decide il tuo primo stipendio.</p>' +
      '<div class="ruota-box"><div class="ruota-freccia" aria-hidden="true"></div>' +
      '<svg class="ruota" viewBox="0 0 320 320" role="img" aria-label="Ruota dei mestieri"><g class="ruota-g">' + spicchi + '</g><circle cx="160" cy="160" r="22" fill="#1d2330"/><circle cx="160" cy="160" r="9" fill="#f2b705"/></svg></div>' +
      '<div class="ruota-esito" aria-live="polite"></div>' +
      '<div class="azioni"><button class="btn primario grande" data-av="gira">Gira la ruota</button></div></div>';
    var s = schermo(html);
    var g = s.querySelector('.ruota-g');
    var rot = 0, giri = 0;
    var bot = s.querySelector('[data-av=gira]');
    bot.addEventListener('click', function gira() {
      bot.disabled = true;
      var idx = Math.floor(Math.random() * n);
      var jitter = (Math.random() - 0.5) * ang * 0.6;
      var finale = 360 * 6 + (360 - (idx * ang + ang / 2)) + jitter;
      rot = rot - (rot % 360) + finale;
      var dur = U.motoRidotto() ? 0.01 : 4.6;
      g.style.transition = 'transform ' + dur + 's cubic-bezier(.12,.6,.08,1)';
      g.style.transform = 'rotate(' + rot + 'deg)';
      var tick = 0, ticker = setInterval(function () { if (tick++ < 26) G.Audio.nota(1200, 0.02, 'square', 0.04); else clearInterval(ticker); }, 120);
      setTimeout(function () {
        clearInterval(ticker);
        giri++;
        var j = lavori[idx];
        bozza.lavoro = j.id;
        var stip = E.stipendio(j.id, 'IT');
        var skills = Object.keys(j.st || {}).map(function (k) { return G.SKILLS[k].n + ' ' + G.SKILL_LV[j.st[k]].toLowerCase(); });
        var esito = s.querySelector('.ruota-esito');
        G.Audio.sfx('ok');
        esito.innerHTML = G.gx('<div class="biglietto-lavoro"><span class="bl-ico">' + j.ico + '</span><div><h2>' + esc(j.n) + '</h2>' +
          '<p><b>' + G.eur(stip) + '</b> netti al mese a Roma</p>' +
          '<p class="tenue">Parti con: ' + esc(skills.join(', ') || 'nessuna competenza specifica') + ', inglese ' + G.LANG_LV[j.stEn || 2] + '. Stress del lavoro: ' + j.stress + ' punti di felicità al mese.</p></div></div>');
        var azioni = s.querySelector('.azioni');
        var restano = dif.respin - (giri - 1);
        azioni.innerHTML = (restano > 0 ? '<button class="btn" data-av="ancora">Ritenta (' + restano + ')</button>' : '') + '<button class="btn primario grande" data-av="ok">Accetto il lavoro</button>';
        if (restano > 0) azioni.querySelector('[data-av=ancora]').addEventListener('click', function () {
          esito.innerHTML = '';
          azioni.innerHTML = '<button class="btn primario grande" data-av="gira">Gira la ruota</button>';
          bot = azioni.querySelector('[data-av=gira]');
          bot.addEventListener('click', gira);
        });
        azioni.querySelector('[data-av=ok]').addEventListener('click', A.sceltaCasa);
      }, dur * 1000 + 100);
    });
  };

  A.sceltaCasa = function () {
    var j = G.JOB[bozza.lavoro];
    var tmp = { diff: bozza.diff }; var prev = G.S; G.S = tmp; // per usare i calcoli dei prezzi
    var stip = E.stipendio(j.id, 'IT');
    var righe = G.HOUSING.map(function (h, i) {
      var aff = E.affitto('IT', i), vita = E.vita('IT');
      var saldo = stip - aff - vita;
      return '<label class="scelta' + (i === 0 ? ' sel' : '') + '"><input type="radio" name="casa" value="' + i + '"' + (i === 0 ? ' checked' : '') + '>' +
        '<span class="sc-nome">' + h.ico + ' ' + esc(h.n) + '</span>' +
        '<span class="sc-dati">' + esc(h.d) + ' Affitto ' + G.eur(aff) + ', spese ' + G.eur(vita) + ': ti restano <b class="' + (saldo >= 0 ? 'pos' : 'neg') + '">' + U.segno(saldo) + ' €</b> al mese.' + (h.fel ? ' Felicità ' + U.segno(h.fel) + ' al mese.' : '') + '</span></label>';
    }).join('');
    G.S = prev;
    var html = '<div class="avvio-pannello"><h1>Dove abiti a Roma?</h1><p>Con ' + G.eur(stip) + ' al mese da ' + esc(j.n.toLowerCase()) + ', scegli la casa di partenza. Potrai cambiarla quando vorrai.</p>' +
      '<div class="scelte">' + righe + '</div>' +
      '<div class="azioni"><button class="btn primario grande" data-av="parti">Inizia a giocare</button></div></div>';
    var s = schermo(html);
    s.querySelectorAll('input[name=casa]').forEach(function (r) {
      r.addEventListener('change', function () { s.querySelectorAll('.scelta').forEach(function (l) { l.classList.toggle('sel', l.querySelector('input').checked); }); });
    });
    s.querySelector('[data-av=parti]').addEventListener('click', function () {
      var casa = +s.querySelector('input[name=casa]:checked').value;
      E.nuovaPartita({ nome: bozza.nome, genere: bozza.genere, diff: bozza.diff, lavoro: bozza.lavoro, casa: casa });
      A.gioca(true);
    });
  };

  A.gioca = function (primaVolta) {
    document.body.classList.remove('in-avvio');
    U.$('#avvio').innerHTML = '';
    U.vai('citta');
    var s = G.S;
    if (!s.genere) {
      // partite iniziate prima della scelta del genere: lo si chiede una volta
      G.Guida.genere(function () { A.gioca(primaVolta); }, true);
      return;
    }
    if (primaVolta) {
      var m = U.modale('<h2 class="titolo-modale">Come si gioca, ' + esc(s.nome) + '</h2>' +
        '<p>Ogni turno è un mese. Lavori in automatico; il tuo <b>tempo libero</b> sono quattro azioni (⚡) da spendere come vuoi:</p>' +
        '<ul class="guida"><li>🏛️ <b>Visita</b> i luoghi veri della città, poi parti per scoprire il resto del paese: la felicità sale.</li>' +
        '<li>🎨 Coltiva gli <b>hobby</b>: ognuno è un minigioco (cucina, tandem, musica, foto, quiz). Sui pulsanti vedi quanta felicità danno.</li>' +
        '<li>🗣️ <b>Impara le lingue</b> con il frasario: ogni livello si conquista con un esame sulle frasi. Per trasferirti in un paese ti serve almeno l’A1 della sua lingua.</li>' +
        '<li>🎓 <b>Studia</b> competenze per lavori migliori.</li>' +
        '<li>🗺️ Dalla <b>mappa</b> scegli la prossima capitale: il trasloco costa in base alla distanza.</li></ul>' +
        '<p>Se lavori e basta la felicità scende: a zero arriva il burnout. Completa le nazioni al 100% (luoghi, ricette, lingua B1, musica e quiz): con 5 nazioni complete sbloccherai un altro continente.</p>' +
        '<p>Quando hai finito il tempo libero, premi <b>Chiudi il mese</b> sul tabellone.</p>' +
        '<p>Se ti perdi, il pulsante <b>?</b> sul tabellone apre la guida e nella scheda Città trovi i primi passi da fare.</p>' +
        '<div class="azioni"><button class="btn primario" data-act="chiudiModale">Avanti</button></div>');
      m._onClose = function () { U.benvenuto(s.paese, { inizio: true }); };
    } else if (!s.benvenuto || !s.benvenuto[s.paese]) {
      // partite iniziate prima della scheda di benvenuto: la si mostra una volta
      U.benvenuto(s.paese, { inizio: s.paese === 'IT' && !s.stats.traslochi, segna: true });
    } else if (s.weekend) {
      // un viaggio lasciato a metà (pagina chiusa): si riprende da dove eri
      G.Weekend.apri();
    }
  };
})();
