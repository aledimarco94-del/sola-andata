/* Minigiochi degli hobby: cucina, tandem linguistico, musica, fotografia e quiz.
   Tempo e costo si pagano all'inizio (E.iniziaHobby); il risultato va a E.fineHobby. */
(function () {
  var M = G.Giochi = {};
  var U = G.UI, E = G.E, esc = U.esc;
  var finestra = null, chiuso = false, inCorso = null, sessione = 0;
  /* Ogni finestra ha un numero di sessione: i timer di un minigioco chiuso non toccano quello nuovo */
  function vivo(sid) { return sid === sessione && !chiuso; }

  function apriFinestra(h, html) {
    U.chiudiTutto();
    chiuso = false; sessione++;
    finestra = U.modale('<div class="gioco gioco-' + h + '">' + html + '</div>', { pieno: true, classe: 'modale-gioco' });
    U.declina(finestra.querySelector('.gioco'));
    finestra._onClose = function () {
      if (!chiuso && inCorso) { var x = inCorso; inCorso = null; E.fineHobby(x, { successo: false, punteggio: 0 }); U.toast('Hai lasciato a metà: un po’ di svago comunque.'); }
      chiuso = true; U.aggiornaLeggero();
    };
    return finestra;
  }
  function corpo() { return finestra.querySelector('.gioco'); }
  function testa(h, sotto) {
    var H = G.HOBBIES[h];
    return '<header class="g-testa"><span class="g-ico">' + H.ico + '</span><div><h2>' + esc(H.n) + '</h2><p>' + sotto + '</p></div></header>';
  }
  function inizia(h) {
    var r = E.iniziaHobby(h);
    if (!r.ok) { U.esito(r); return false; }
    inCorso = h;
    U.tabellone();
    return true;
  }
  function concludi(h, esito, dettaglio) {
    inCorso = null;
    var r = E.fineHobby(h, esito);
    G.Audio.sfx(esito.successo ? 'ok' : 'ko');
    corpo().innerHTML = testa(h, esito.successo ? 'Ottimo lavoro!' : 'Andrà meglio la prossima volta') +
      '<div class="g-esito ' + (esito.successo ? 'ok' : 'no') + '"><div class="esito-grande">' + (esito.successo ? (esito.stelle ? '⭐'.repeat(esito.stelle) : '🎉') : '🙃') + '</div>' +
      (dettaglio || '') +
      '<ul class="novita">' + (r.fel ? '<li>Felicità ' + (r.fel > 0 ? '+' : '') + Math.round(r.fel) + '</li>' : '') + r.msgs.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="azioni"><button class="btn primario" data-act="chiudiModale">Torna al gioco</button></div></div>';
    chiuso = true;
  }

  M.apri = function (h) {
    var chk = E.puoHobby(h);
    if (!chk.ok) { U.esito(chk); return; }
    ({ cucina: cucinaScelta, tandem: tandemScelta, musica: musicaScelta, foto: fotoScelta, quiz: quizInizio })[h]();
  };

  /* ═══════════════ CUCINA ═══════════════ */
  function cucinaScelta() {
    var s = G.S, c = E.paese();
    var html = testa('cucina', 'Scegli cosa cucinare stasera') + '<div class="g-scelte">' +
      c.ricette.map(function (r) {
        return '<button class="opzione" data-r="' + r.id + '"><b>' + U.bandiera(c.id) + ' ' + esc(r.n) + (s.ricette[r.id] ? ' <span class="ok">✔ già imparata</span>' : '') + '</b><span>' + esc(r.d) + '</span></button>';
      }).join('') + '</div><p class="tenue">Prima leggi la ricetta, poi scegli dalla dispensa solo gli ingredienti giusti (occhio alle trappole!) e metti in ordine i passaggi.</p>';
    apriFinestra('cucina', html);
    corpo().querySelectorAll('[data-r]').forEach(function (b) {
      b.addEventListener('click', function () { if (inizia('cucina')) cucinaLeggi(b.getAttribute('data-r')); });
    });
  }
  function cucinaLeggi(rid) {
    var r = G.RECIPES[rid], lv = E.hobbyLv('cucina');
    var sec = Math.max(10, 24 - 3 * lv) + r.i.length, sid = sessione;
    corpo().innerHTML = testa('cucina', 'Leggi bene la ricetta: tra poco sparisce') +
      '<article class="ricetta-carta"><h3>' + esc(r.n) + '</h3><p class="tenue">' + esc(r.d) + '</p>' +
      '<h4>Ingredienti</h4><ul class="ingr">' + r.i.map(function (x) { return '<li><span>' + G.emojiFor(x) + '</span>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<h4>Procedimento</h4><ol>' + r.p.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></article>' +
      '<div class="timer"><i style="--dur:' + sec + 's"></i></div>' +
      '<div class="azioni"><button class="btn primario" data-go>Ho memorizzato</button></div>';
    var t = setTimeout(go, sec * 1000);
    corpo().querySelector('[data-go]').addEventListener('click', go);
    function go() { clearTimeout(t); if (vivo(sid)) cucinaDispensa(rid); }
  }
  function cucinaDispensa(rid) {
    var r = G.RECIPES[rid], lv = E.hobbyLv('cucina');
    var items = E.dispensa(rid, 2 + lv);
    var scelti = {};
    corpo().innerHTML = testa('cucina', 'Metti in pentola gli ingredienti di ' + esc(r.n)) +
      '<div class="pentola"><span class="pentola-ico">🍲</span><span class="pentola-n">0 ingredienti</span></div>' +
      '<div class="dispensa">' + items.map(function (x, i) {
        return '<button class="ingrediente" data-i="' + i + '" aria-pressed="false"><span>' + G.emojiFor(x.n) + '</span>' + esc(x.n) + '</button>';
      }).join('') + '</div>' +
      '<div class="azioni"><button class="btn primario" data-go disabled>Avanti: i passaggi</button></div>';
    var go = corpo().querySelector('[data-go]');
    corpo().querySelectorAll('.ingrediente').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = b.getAttribute('data-i');
        scelti[i] = !scelti[i];
        b.classList.toggle('scelto', !!scelti[i]);
        b.setAttribute('aria-pressed', !!scelti[i]);
        var n = Object.keys(scelti).filter(function (k) { return scelti[k]; }).length;
        corpo().querySelector('.pentola-n').textContent = n + (n === 1 ? ' ingrediente' : ' ingredienti');
        go.disabled = n === 0;
        G.Audio.nota(300 + n * 40, 0.08, 'sine', 0.08);
      });
    });
    go.addEventListener('click', function () {
      var giusti = 0, sbagliati = [], mancati = [];
      items.forEach(function (x, i) {
        if (scelti[i] && x.ok) giusti++;
        if (scelti[i] && !x.ok) sbagliati.push(x);
        if (!scelti[i] && x.ok) mancati.push(x.n);
      });
      var punti = Math.max(0, (giusti - sbagliati.length) / r.i.length);
      cucinaPassaggi(rid, { punti: punti, sbagliati: sbagliati, mancati: mancati });
    });
  }
  function cucinaPassaggi(rid, ing) {
    var r = G.RECIPES[rid];
    var ordine = G.shuffle(r.p.map(function (x, i) { return i; }));
    while (r.p.length > 1 && ordine.every(function (x, i) { return x === i; })) ordine = G.shuffle(ordine);
    var seq = [];
    function disegna() {
      corpo().innerHTML = testa('cucina', 'Tocca i passaggi nell’ordine giusto') +
        '<ol class="passaggi-scelti">' + seq.map(function (i) { return '<li>' + esc(r.p[i]) + '</li>'; }).join('') + '</ol>' +
        '<div class="passaggi">' + ordine.filter(function (i) { return seq.indexOf(i) < 0; }).map(function (i) {
          return '<button class="passaggio" data-p="' + i + '">' + esc(r.p[i]) + '</button>';
        }).join('') + '</div>' +
        '<div class="azioni"><button class="btn" data-reset' + (seq.length ? '' : ' disabled') + '>Ricomincia</button>' +
        '<button class="btn primario" data-go' + (seq.length === r.p.length ? '' : ' disabled') + '>Cucina!</button></div>';
      corpo().querySelectorAll('[data-p]').forEach(function (b) {
        b.addEventListener('click', function () { seq.push(+b.getAttribute('data-p')); G.Audio.sfx('click'); disegna(); });
      });
      corpo().querySelector('[data-reset]').addEventListener('click', function () { seq = []; disegna(); });
      corpo().querySelector('[data-go]').addEventListener('click', function () {
        var giusti = seq.filter(function (x, i) { return x === i; }).length;
        var pp = giusti / r.p.length;
        var tot = 0.6 * ing.punti + 0.4 * pp;
        var succ = tot >= 0.7;
        var stelle = tot >= 0.97 ? 3 : tot >= 0.85 ? 2 : succ ? 1 : 0;
        var det = '<h3>' + esc(r.n) + ': ' + Math.round(tot * 100) + '%</h3>';
        if (ing.sbagliati.length) det += '<p>Non ci andavano: ' + ing.sbagliati.map(function (x) { return '<b>' + esc(x.n) + '</b>' + (x.trappola ? ' (classico errore!)' : ''); }).join(', ') + '.</p>';
        if (ing.mancati.length) det += '<p>Hai dimenticato: ' + ing.mancati.map(esc).join(', ') + '.</p>';
        if (pp < 1) det += '<p>Passaggi nel posto giusto: ' + giusti + ' su ' + r.p.length + '.</p>';
        if (!ing.sbagliati.length && !ing.mancati.length && pp === 1) det += '<p>Perfetto: ingredienti e procedimento impeccabili.</p>';
        concludi('cucina', { successo: succ, punteggio: tot, ricetta: rid, stelle: stelle }, det);
      });
    }
    disegna();
  }

  /* ═══════════════ TANDEM LINGUISTICO ═══════════════
     Si sceglie la lingua (anche diversa da quella del paese), si studiano le frasi
     della lezione e poi si gioca a memory abbinandole al loro significato. */
  function tandemScelta() {
    var s = G.S, c = E.paese();
    var locali = c.lingue.concat(c.tandem ? [c.tandem] : []).filter(function (l) { return l !== 'it'; });
    var studio = s.corso && s.corso.tipo === 'lingua' ? [s.corso.id] : [];
    var tutte = Object.keys(G.FRASARI).sort(function (a, b) { return G.LANGS[a].n.localeCompare(G.LANGS[b].n); });
    var note = tutte.filter(function (l) { return E.liv(l) > 0 || E.esamePronto(l); });
    var consigliate = [];
    locali.concat(studio, note, ['en']).forEach(function (l) { if (G.FRASARI[l] && consigliate.indexOf(l) < 0) consigliate.push(l); });
    var altre = tutte.filter(function (l) { return consigliate.indexOf(l) < 0; });
    function chi(l) {
      if (c.lingue.indexOf(l) >= 0) return 'Un madrelingua ' + esc(G.diCitta(c.id));
      if (studio.indexOf(l) >= 0) return 'Un compagno del corso che stai seguendo';
      if (l === c.tandem) return 'Un madrelingua ' + esc(G.LANGS[l].n.toLowerCase()) + ' che vive ' + esc(G.aCitta(c.id)) + ' e vuole fare pratica';
      return 'Un madrelingua ' + esc(G.LANGS[l].n.toLowerCase()) + ' che vive in città e vuole imparare l’italiano';
    }
    function livello(l) { var lv = E.liv(l), es = E.esamePronto(l); return es ? 'esame ' + G.LANG_LV[es] + ' da fare' : lv ? G.LANG_LV[lv] : 'da zero'; }
    var html = testa('tandem', 'In che lingua fai conversazione stasera?') + '<div class="g-scelte">' + consigliate.map(function (l) {
      return '<button class="opzione" data-l="' + l + '"><b>' + esc(G.LANGS[l].n) + ' <span class="liv">' + livello(l) + '</span></b><span>' + chi(l) + '</span></button>';
    }).join('') + '</div>' +
      (altre.length ? '<div class="altra-lingua"><label for="tandem-altra">Oppure un’altra lingua</label><select id="tandem-altra">' + altre.map(function (l) {
        return '<option value="' + l + '">' + esc(G.LANGS[l].n) + ' (' + livello(l) + ')</option>';
      }).join('') + '</select><button class="btn" data-altra>Scegli</button></div>' : '') +
      '<p class="tenue">Prima studi le frasi con la pronuncia e l’audio, poi le abbini al loro significato. Pochi errori = più punti esperienza, che ti avvicinano all’esame di livello.</p>';
    apriFinestra('tandem', html);
    function via(l) { if (inizia('tandem')) tandemLezione(l); }
    corpo().querySelectorAll('[data-l]').forEach(function (b) { b.addEventListener('click', function () { via(b.getAttribute('data-l')); }); });
    var ba = corpo().querySelector('[data-altra]');
    if (ba) ba.addEventListener('click', function () { via(corpo().querySelector('#tandem-altra').value); });
  }
  function tandemLezione(lang) {
    var lv = E.hobbyLv('tandem'), n = lv >= 2 ? 8 : 6, sid = sessione;
    var frasi = G.Lingue.frasiDaStudiare(lang, n);
    corpo().innerHTML = testa('tandem', esc(G.LANGS[lang].n) + ': prima la lezione') +
      '<p>Il tuo compagno di tandem ti insegna queste frasi. Leggile ad alta voce' + (G.Lingue.voce(lang) ? ' e ascoltale con 🔊' : '') + ': tra poco dovrai riconoscerle.</p>' +
      '<p class="nota-lingua">' + esc(G.FRASARI[lang].nota) + '</p>' + G.Lingue.notaVoce(lang) + G.Lingue.carte(frasi, lang) +
      '<div class="azioni"><button class="btn primario" data-go>Ho studiato: giochiamo</button></div>';
    G.Lingue.collegaAudio(corpo(), frasi, lang);
    corpo().querySelector('[data-go]').addEventListener('click', function () { if (vivo(sid)) tandemGioca(lang, frasi); });
  }
  function tandemGioca(lang, frasi) {
    var lv = E.hobbyLv('tandem'), L = G.LANGS[lang], n = frasi.length;
    var carte = [];
    frasi.forEach(function (f, i) {
      carte.push({ k: i, t: f.it, it: true });
      carte.push({ k: i, t: f.testo, tr: f.tr });
    });
    carte = G.shuffle(carte);
    var maxErr = n + 2 - Math.min(lv, 2), err = 0, trovate = 0, aperte = [], blocco = false, sid = sessione;
    function riepilogo() {
      return '<ul class="parole">' + frasi.map(function (f) { return '<li><b lang="' + lang + '">' + esc(f.testo) + '</b> ' + esc(f.it) + ' <small>(si legge ' + esc(f.pron) + ')</small></li>'; }).join('') + '</ul>';
    }
    corpo().innerHTML = testa('tandem', esc(L.n) + ': abbina ogni frase al suo significato') +
      '<div class="g-stato"><span>Coppie <b data-c>0</b> su ' + n + '</span><span>Errori <b data-e>0</b> su ' + maxErr + '</span></div>' +
      '<div class="memoria frasi-mem m' + n + '">' + carte.map(function (c, i) {
        return '<button class="carta" data-i="' + i + '" aria-label="Carta coperta"><span class="retro">' + (c.it ? '🇮🇹' : '🗣️') + '</span><span class="fronte' + (c.it ? ' it' : '') + '"' + (c.it ? '' : ' lang="' + lang + '"') + '>' + esc(c.t) + (c.tr ? '<small>' + esc(c.tr) + '</small>' : '') + '</span></button>';
      }).join('') + '</div>';
    corpo().querySelectorAll('.carta').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i'), c = carte[i];
        if (blocco || b.classList.contains('girata')) return;
        b.classList.add('girata'); b.setAttribute('aria-label', c.t);
        if (!c.it) G.Lingue.parla(c.t, lang);
        aperte.push(i);
        if (aperte.length < 2) return;
        var a = carte[aperte[0]], z = carte[aperte[1]];
        var ba = corpo().querySelector('[data-i="' + aperte[0] + '"]'), bz = b;
        if (a.k === z.k && a.it !== z.it) {
          ba.classList.add('trovata'); bz.classList.add('trovata');
          trovate++; aperte = []; G.Audio.nota(660, 0.12, 'triangle');
          corpo().querySelector('[data-c]').textContent = trovate;
          if (trovate === n) setTimeout(function () {
            if (!vivo(sid)) return;
            concludi('tandem', { successo: true, punteggio: 1 - err / (maxErr + 1), lingua: lang }, '<h3>Conversazione riuscita!</h3>' + riepilogo());
          }, 500);
        } else {
          err++; blocco = true;
          corpo().querySelector('[data-e]').textContent = err;
          G.Audio.nota(200, 0.12, 'sine');
          setTimeout(function () {
            if (!vivo(sid)) return;
            ba.classList.remove('girata'); bz.classList.remove('girata'); aperte = []; blocco = false;
            if (err > maxErr) concludi('tandem', { successo: false, punteggio: 0.2, lingua: lang }, '<h3>Troppi errori</h3><p>Hai comunque imparato qualcosa: ripassa queste frasi.</p>' + riepilogo());
          }, 850);
        }
      });
    });
  }

  /* ═══════════════ MUSICA ═══════════════ */
  var NOTE = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  function musicaScelta() {
    var s = G.S, c = E.paese();
    var altri = Object.keys(s.musica).filter(function (id) { return id !== c.id; });
    var html = testa('musica', 'Quale tradizione vuoi suonare?') + '<div class="g-scelte">' +
      '<button class="opzione" data-c="' + c.id + '"><b>' + U.bandiera(c.id) + ' ' + esc(c.musica.n) + (s.musica[c.id] ? ' <span class="ok">✔ già imparata</span>' : '') + '</b><span>' + esc(c.musica.s) + ': ' + esc(c.musica.d) + '</span></button>' +
      altri.map(function (id) { var x = G.COUNTRIES[id]; return '<button class="opzione" data-c="' + id + '"><b>' + U.bandiera(id) + ' ' + esc(x.musica.n) + ' <span class="ok">ripasso</span></b><span>' + esc(x.musica.s) + '</span></button>'; }).join('') +
      '</div><p class="tenue">Ascolta la melodia e ripetila toccando i tasti. A ogni giro si aggiunge una nota.</p>';
    apriFinestra('musica', html);
    corpo().querySelectorAll('[data-c]').forEach(function (b) {
      b.addEventListener('click', function () { if (inizia('musica')) musicaGioca(b.getAttribute('data-c')); });
    });
  }
  function musicaGioca(cid) {
    var c = G.COUNTRIES[cid], mu = c.musica, lv = E.hobbyLv('musica');
    var sc = mu.sc, len = sc.length;
    var semi = [sc[0], sc[Math.floor(len * 0.34)], sc[Math.floor(len * 0.67)], sc[len - 1]];
    for (var i = 1; i < 4; i++) if (semi[i] <= semi[i - 1]) semi[i] = semi[i - 1] + 2;
    var radice = -5 + Math.floor(E.hash(cid) * 8); // tonalità diversa per ogni paese
    var target = 5 + lv, vite = 2, seq = [], pos = 0, ascolto = false, sid = sessione;
    var colori = ['p0', 'p1', 'p2', 'p3'];
    corpo().innerHTML = testa('musica', esc(mu.n) + ': ' + esc(mu.s)) +
      '<div class="g-stato"><span>Note <b data-n>0</b> su ' + target + '</span><span>Tentativi <b data-v>' + vite + '</b></span></div>' +
      '<p class="g-msg" data-msg>Ascolta…</p>' +
      '<p class="g-audio">' + (G.Audio.attivo() ? '🔊 Non senti le note? <button class="link" data-prova>Prova il suono</button> e alza il volume' + (G.Audio.ios ? '; su iPhone e iPad togli anche il silenzioso' : '') + '.' :
        '🔇 I suoni sono spenti: <button class="link" data-suoni>riaccendili</button> per sentire la melodia.') + '</p>' +
      '<div class="tasti">' + semi.map(function (x, i) {
        return '<button class="tasto ' + colori[i] + '" data-k="' + i + '" disabled><span>' + NOTE[((x + radice) % 12 + 12) % 12] + '</span></button>';
      }).join('') + '</div>';
    var tasti = corpo().querySelectorAll('.tasto');
    var bp = corpo().querySelector('[data-prova]'); if (bp) bp.addEventListener('click', function () { G.Audio.prova(); });
    var bs = corpo().querySelector('[data-suoni]'); if (bs) bs.addEventListener('click', function () { G.S.audio = true; E.salva(); G.Audio.prova(); bs.parentNode.textContent = '🔊 Suoni riaccesi.'; });
    function suona(k, dur) {
      G.Audio.nota(G.Audio.freq(semi[k] + radice), dur || 0.42, mu.tb, 0.22);
      var t = tasti[k]; t.classList.add('acceso'); setTimeout(function () { t.classList.remove('acceso'); }, (dur || 0.42) * 800);
    }
    function abilita(on) { tasti.forEach(function (t) { t.disabled = !on; }); }
    function riproduci() {
      ascolto = true; abilita(false);
      corpo().querySelector('[data-msg]').textContent = 'Ascolta…';
      var passo = Math.max(330, 620 - seq.length * 25);
      seq.forEach(function (k, i) { setTimeout(function () { if (vivo(sid)) suona(k); }, 500 + i * passo); });
      setTimeout(function () {
        if (!vivo(sid)) return;
        ascolto = false; pos = 0; abilita(true);
        corpo().querySelector('[data-msg]').textContent = 'Tocca a te!';
      }, 500 + seq.length * passo);
    }
    function nuovoGiro() {
      if (!vivo(sid)) return;
      if (seq.length === 0) { for (var j = 0; j < 3; j++) seq.push(Math.floor(Math.random() * 4)); }
      else seq.push(Math.floor(Math.random() * 4));
      corpo().querySelector('[data-n]').textContent = seq.length - 1;
      riproduci();
    }
    tasti.forEach(function (t) {
      t.addEventListener('click', function () {
        if (ascolto) return;
        var k = +t.getAttribute('data-k');
        suona(k, 0.3);
        if (k === seq[pos]) {
          pos++;
          if (pos === seq.length) {
            corpo().querySelector('[data-n]').textContent = seq.length;
            abilita(false);
            if (seq.length >= target) {
              setTimeout(function () {
                if (!vivo(sid)) return;
                concludi('musica', { successo: true, punteggio: vite / 2, paese: cid }, '<h3>' + esc(mu.n) + '</h3><p>' + esc(mu.d) + '</p>');
              }, 600);
            } else {
              corpo().querySelector('[data-msg]').textContent = G.gx('Bravo/a! Si aggiunge una nota…');
              setTimeout(nuovoGiro, 900);
            }
          }
        } else {
          vite--;
          corpo().querySelector('[data-v]').textContent = vite;
          abilita(false);
          if (vite <= 0) {
            setTimeout(function () { if (!vivo(sid)) return; concludi('musica', { successo: false, punteggio: seq.length / target, paese: cid }, '<h3>La melodia ti è sfuggita</h3><p>Sei arrivato/a a ' + (seq.length - 1) + ' note su ' + target + '. Riprova: l’orecchio si allena.</p>'); }, 500);
          } else {
            corpo().querySelector('[data-msg]').textContent = 'Nota sbagliata! Riascolta la melodia.';
            setTimeout(function () { if (vivo(sid)) riproduci(); }, 900);
          }
        }
      });
    });
    setTimeout(nuovoGiro, 400);
  }

  /* ═══════════════ FOTOGRAFIA ═══════════════ */
  function fotoScelta() {
    var s = G.S, c = E.paese();
    var visti = Object.keys(s.visti).map(function (id) { return G.PLACES[id]; });
    visti.sort(function (a, b) { return (s.foto[a.id] ? 1 : 0) - (s.foto[b.id] ? 1 : 0) || (a.paese === c.id ? -1 : 1); });
    if (!visti.length) { U.toast('Prima visita almeno un luogo: poi potrai svilupparne la foto.', 'errore'); return; }
    var html = testa('foto', 'Quale scatto vuoi sviluppare?') + '<div class="g-scelte foto-scelte">' + visti.slice(0, 12).map(function (p) {
      return '<button class="opzione" data-p="' + p.id + '">' + U.fotoWiki(p.w, 'foto-mini', '📷') + '<b>' + esc(p.n) + (s.foto[p.id] ? ' <span class="ok">✔ nell’album</span>' : '') + '</b><span>' + esc(p.citta || G.COUNTRIES[p.paese].cap) + '</span></button>';
    }).join('') + '</div><p class="tenue">Ricomponi l’immagine scambiando i pezzi: tocca un pezzo, poi quello con cui scambiarlo.</p>';
    apriFinestra('foto', html);
    corpo().querySelectorAll('[data-p]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pid = b.getAttribute('data-p'), sid = sessione;
        if (!inizia('foto')) return;
        corpo().innerHTML = testa('foto', 'Sviluppo in corso…') + '<p class="g-msg">Preparo lo scatto…</p>';
        G.Wiki.get(G.PLACES[pid].w).then(function (w) {
          if (!vivo(sid)) return;
          var src = w && w.img;
          if (!src) { fotoGioca(pid, immagineFinta(G.PLACES[pid]), true); return; }
          var img = new Image();
          img.onload = function () { if (vivo(sid)) fotoGioca(pid, src, false); };
          img.onerror = function () { if (vivo(sid)) fotoGioca(pid, immagineFinta(G.PLACES[pid]), true); };
          img.src = src;
        });
      });
    });
  }
  function immagineFinta(p) {
    var cv = document.createElement('canvas'); cv.width = 600; cv.height = 450;
    var x = cv.getContext('2d');
    var h = Math.floor(E.hash(p.id) * 360);
    var gr = x.createLinearGradient(0, 0, 600, 450);
    gr.addColorStop(0, 'hsl(' + h + ',55%,72%)'); gr.addColorStop(1, 'hsl(' + ((h + 80) % 360) + ',50%,38%)');
    x.fillStyle = gr; x.fillRect(0, 0, 600, 450);
    for (var i = 0; i < 9; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.06 + i * 0.01) + ')'; x.beginPath(); x.arc(80 + i * 60, 120 + (i % 3) * 90, 40 + i * 6, 0, 6.3); x.fill(); }
    x.font = '120px serif'; x.textAlign = 'center'; x.fillText(p.v ? '🧳' : p.o ? '🧭' : '🏛️', 300, 250);
    x.fillStyle = '#fff'; x.font = 'bold 34px sans-serif'; x.fillText(p.n.slice(0, 28), 300, 370);
    return cv.toDataURL('image/jpeg', 0.85);
  }
  function fotoGioca(pid, src, finta) {
    var lv = E.hobbyLv('foto'), n = lv >= 2 ? 4 : 3, N = n * n;
    var limite = N + 6 - Math.min(lv, 3);
    var pos = G.shuffle(Array.from({ length: N }, function (_, i) { return i; }));
    while (pos.filter(function (v, i) { return v === i; }).length > Math.floor(N / 4)) pos = G.shuffle(pos);
    var sel = null, mosse = 0, sid = sessione;
    corpo().innerHTML = testa('foto', esc(G.PLACES[pid].n)) +
      '<div class="g-stato"><span>Mosse <b data-m>0</b> su ' + limite + '</span><span class="anteprima" style="background-image:url(\'' + src + '\')" title="Originale"></span></div>' +
      (finta ? '<p class="tenue">' + (G.Wiki.stato === 'errore' ? esc(G.Wiki.motivo(true)) + '. Intanto sviluppi' : 'Su Wikipedia non c’è una foto di questo luogo: sviluppi') +
        ' una cartolina illustrata. Metti i pezzi in ordine, da 1 a ' + N + '.</p>' : '') +
      '<div class="puzzle n' + n + '">' + pos.map(function (v, i) { return '<button class="pezzo" data-i="' + i + '" aria-label="Pezzo ' + (i + 1) + '"></button>'; }).join('') + '</div>';
    var pezzi = corpo().querySelectorAll('.pezzo');
    function disegna() {
      pezzi.forEach(function (b, i) {
        var v = pos[i];
        b.style.backgroundImage = 'url(\'' + src + '\')';
        b.style.backgroundSize = (n * 100) + '% ' + (n * 100) + '%';
        b.style.backgroundPosition = (v % n) * (100 / (n - 1)) + '% ' + Math.floor(v / n) * (100 / (n - 1)) + '%';
        b.classList.toggle('giusto', v === i);
        if (finta) b.setAttribute('data-n', v + 1);
        b.classList.toggle('sel', sel === i);
      });
    }
    disegna();
    pezzi.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i');
        if (sel === null) { sel = i; disegna(); return; }
        if (sel === i) { sel = null; disegna(); return; }
        var t = pos[sel]; pos[sel] = pos[i]; pos[i] = t; sel = null; mosse++;
        G.Audio.nota(420 + Math.random() * 200, 0.06, 'sine', 0.1);
        corpo().querySelector('[data-m]').textContent = mosse;
        disegna();
        if (pos.every(function (v, k) { return v === k; })) {
          corpo().querySelector('.puzzle').classList.add('finito');
          setTimeout(function () {
            if (!vivo(sid)) return;
            concludi('foto', { successo: true, punteggio: 1 - mosse / (limite + 1), foto: pid }, '<div class="polaroid grande"><img alt="" src="' + src + '"><span>' + esc(G.PLACES[pid].n) + '</span></div>');
          }, 700);
        } else if (mosse >= limite) {
          setTimeout(function () { if (!vivo(sid)) return; concludi('foto', { successo: false, punteggio: 0.3, foto: pid }, '<h3>Pellicola finita</h3><p>Lo scatto è venuto mosso. Riprova un’altra volta.</p>'); }, 400);
        }
      });
    });
  }

  /* ═══════════════ QUIZ ═══════════════ */
  function quizInizio() {
    var c = E.paese();
    if (!inizia('quiz')) return;
    var lv = E.hobbyLv('quiz');
    var domande = E.generaQuiz(c.id, 5);
    var tempo = Math.max(12, 20 - 2 * lv);
    var giuste = 0, idx = 0, timer = null;
    apriFinestra('quiz', '');
    var sid = sessione;
    function mostra() {
      var d = domande[idx];
      corpo().innerHTML = testa('quiz', 'Serata quiz: ' + esc(c.nome)) +
        '<div class="g-stato"><span>Domanda ' + (idx + 1) + ' di ' + domande.length + '</span><span>Corrette <b>' + giuste + '</b></span></div>' +
        '<div class="timer"><i style="--dur:' + tempo + 's"></i></div>' +
        '<h3 class="domanda">' + esc(d.q) + '</h3><div class="risposte">' + d.opts.map(function (o, i) {
          return '<button class="risposta" data-o="' + i + '">' + esc(o) + '</button>';
        }).join('') + '</div><div data-spiega></div>';
      timer = setTimeout(function () { rispondi(-1); }, tempo * 1000);
      corpo().querySelectorAll('[data-o]').forEach(function (b) { b.addEventListener('click', function () { rispondi(+b.getAttribute('data-o')); }); });
    }
    function rispondi(i) {
      clearTimeout(timer);
      if (!vivo(sid)) return;
      var d = domande[idx];
      var bs = corpo().querySelectorAll('[data-o]');
      bs.forEach(function (b, k) { b.disabled = true; if (k === d.ok) b.classList.add('giusta'); else if (k === i) b.classList.add('sbagliata'); });
      corpo().querySelector('.timer').classList.add('fermo');
      var ok = i === d.ok;
      if (ok) giuste++;
      G.Audio.nota(ok ? 784 : 196, 0.18, ok ? 'triangle' : 'sawtooth', 0.15);
      corpo().querySelector('[data-spiega]').innerHTML = '<p class="spiega"><b>' + (ok ? 'Esatto!' : i < 0 ? 'Tempo scaduto.' : 'No.') + '</b> ' + esc(d.spiega) + '</p>' +
        '<div class="azioni"><button class="btn primario" data-next>' + (idx < domande.length - 1 ? 'Prossima domanda' : 'Vedi il risultato') + '</button></div>';
      corpo().querySelector('[data-next]').addEventListener('click', function () {
        idx++;
        if (idx < domande.length) mostra();
        else concludi('quiz', { successo: giuste >= 4, punteggio: giuste / domande.length, paese: c.id, stelle: giuste === 5 ? 3 : giuste === 4 ? 2 : 0 },
          '<h3>' + giuste + (giuste === 1 ? ' risposta giusta' : ' risposte giuste') + ' su ' + domande.length + '</h3>' + (giuste >= 4 ? '<p>La tua squadra vince la serata!</p>' : '<p>Per superare il quiz servono almeno 4 risposte giuste.</p>'));
      });
    }
    mostra();
  }
})();
