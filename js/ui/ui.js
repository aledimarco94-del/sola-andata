/* Interfaccia: tabellone, schede, finestre, notifiche. Le azioni dei pulsanti passano
   tutte da U.act tramite l'attributo data-act. */
(function () {
  var U = G.UI = {};
  var E = G.E;
  var scheda = 'citta';
  var ultimoTabellone = {};

  /* ───────────── utilità ───────────── */
  var esc = U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.motoRidotto = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var segno = U.segno = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + G.fmt(Math.abs(n)); };
  /* Costo di un'azione mostrato dentro i pulsanti: tempo, euro, un'eventuale nota e la
     felicità che darebbe adesso (fel; finoA = dipende da come va il minigioco) */
  U.prezzo = function (ap, eur, extra, fel, finoA) {
    var p = [];
    if (ap) p.push(ap + ' ⚡');
    if (eur) p.push(G.eur(eur));
    if (extra) p.push(extra);
    var out = p.map(function (x) { return '<i>' + x + '</i>'; }).join('');
    if (fel != null) out += U.chipFel(fel, finoA);
    return out ? '<span class="prezzo">' + out + '</span>' : '';
  };
  U.chipFel = function (fel, finoA) {
    var n = Math.round(fel), neg = n < 0;
    var titolo = neg ? 'Felicità che perderesti' : (finoA ? 'Felicità se il minigioco va bene (meno se va male)' : 'Felicità che ti darebbe adesso');
    return '<i class="p-fel' + (neg ? ' neg' : '') + '" title="' + titolo + '"><span class="vh">felicità </span>' + (finoA ? 'fino a ' : '') + (neg ? '−' + (-n) : '+' + n) + ' <span aria-hidden="true">' + (neg ? '😓' : '😊') + '</span></i>';
  };
  U.faccina = function (f) { return f >= 80 ? '😄' : f >= 60 ? '🙂' : f >= 40 ? '😐' : f >= 20 ? '😟' : '😫'; };
  /* bandiere incorporate nel gioco (js/data/bandiere.js): si vedono anche offline */
  U.bandiera = function (cid, extra) {
    var src = G.BANDIERE && G.BANDIERE[cid];
    return '<span class="bandiera ' + (extra || '') + (src ? '' : ' senza') + '" data-cod="' + cid + '">' + (src ? '<img alt="" src="' + src + '">' : '') + '</span>';
  };
  function apIcone() {
    var s = G.S, out = '';
    var riservati = s.corso ? s.corso.ap : 0;
    var totale = G.CFG.apMese;
    var usati = totale - riservati - s.malusAP - s.ap;
    for (var i = 0; i < s.ap; i++) out += '<i class="ap pieno" title="Azione libera"></i>';
    for (i = 0; i < Math.max(0, usati); i++) out += '<i class="ap vuoto" title="Già usata"></i>';
    for (i = 0; i < riservati; i++) out += '<i class="ap studio" title="Riservata al corso"></i>';
    for (i = 0; i < s.malusAP; i++) out += '<i class="ap malus" title="Persa per stanchezza o malattia"></i>';
    return out;
  }

  /* ───────────── tabellone a palette (stile Solari) ───────────── */
  U.flap = function (testo, min, animato) {
    testo = String(testo).toUpperCase();
    while (testo.length < (min || 0)) testo += ' ';
    var out = '';
    for (var i = 0; i < testo.length; i++) {
      var ch = testo[i] === ' ' ? '&nbsp;' : esc(testo[i]);
      out += '<span class="f' + (animato ? ' gira' : '') + '" style="--i:' + i + '">' + ch + '</span>';
    }
    return out;
  };
  U.tabellone = function () {
    var s = G.S, c = E.paese();
    var data = G.MESI_BREVI[E.data().m] + ' ' + E.data().anno;
    var citta = c.cap;
    var anima = !U.motoRidotto();
    var cambiataData = ultimoTabellone.data !== data, cambiataCitta = ultimoTabellone.citta !== citta;
    var saldo = E.saldoMensile(s.paese, s.casa, E.stipendioAttuale());
    var h = U.$('#tabellone');
    h.innerHTML =
      '<div class="tb-riga">' +
      '<div class="tb-flap tb-data" aria-label="' + esc(E.dataTesto()) + '">' + U.flap(data, 8, anima && cambiataData) + '</div>' +
      '<div class="tb-flap tb-citta" aria-label="' + esc(citta) + '">' + U.flap(citta, 6, anima && cambiataCitta) + '</div>' +
      U.bandiera(c.id, 'tb-bandiera') +
      '<button class="tb-aiuto" data-act="guida" aria-label="Guida al gioco" title="Guida al gioco">?</button>' +
      '</div>' +
      '<div class="tb-riga tb-stat">' +
      '<div class="st st-soldi" title="Soldi sul conto"><span class="st-v">' + G.eur(s.soldi) + '</span><span class="st-l ' + (saldo >= 0 ? 'pos' : 'neg') + '">' + segno(saldo) + ' €/mese</span></div>' +
      '<div class="st st-fel" title="Felicità"><span class="st-v">' + U.faccina(s.fel) + ' ' + Math.round(s.fel) + '</span><span class="barra"><i style="width:' + Math.round(s.fel) + '%"></i></span></div>' +
      '<div class="st st-ap" title="Tempo libero del mese"><span class="st-l">Tempo libero</span><span class="ap-riga">' + apIcone() + '</span></div>' +
      '<button class="btn-fine" data-act="fineMese">Chiudi il mese</button>' +
      '</div>';
    if ((cambiataData || cambiataCitta) && ultimoTabellone.data) G.Audio.sfx('flap');
    ultimoTabellone = { data: data, citta: citta };
  };

  /* ───────────── notifiche e finestre ───────────── */
  U.toast = function (testo, tipo) {
    var root = U.$('#toast-root');
    var t = document.createElement('div');
    t.className = 'toast ' + (tipo || '');
    t.innerHTML = G.gx(testo);
    root.appendChild(t);
    setTimeout(function () { t.classList.add('via'); }, 2600);
    setTimeout(function () { t.remove(); }, 3100);
  };
  U.esito = function (r, testoOk) {
    if (!r) return;
    if (!r.ok) { U.toast(esc(r.msg || 'Non è possibile.'), 'errore'); G.Audio.sfx('ko'); return false; }
    var parti = [];
    if (testoOk) parti.push(testoOk);
    if (r.fel) parti.push('<b>' + (r.fel > 0 ? '+' : '') + Math.round(r.fel) + '</b> felicità');
    if (r.costo) parti.push('<b>−' + G.eur(r.costo) + '</b>');
    if (parti.length) U.toast(parti.join('&ensp;'), r.fel > 0 ? 'bene' : '');
    return true;
  };
  U.modale = function (html, opz) {
    opz = opz || {};
    var root = U.$('#modale-root');
    var m = document.createElement('div');
    m.className = 'modale-velo' + (opz.pieno ? ' pieno' : '');
    m.innerHTML = '<div class="modale ' + (opz.classe || '') + '" role="dialog" aria-modal="true">' +
      (opz.chiudi === false ? '' : '<button class="modale-x" data-act="chiudiModale" aria-label="Chiudi">✕</button>') +
      G.gx(html) + '</div>';
    root.appendChild(m);
    if (opz.chiudi !== false) m.addEventListener('click', function (e) { if (e.target === m) U.chiudiModale(m); });
    var primo = m.querySelector('button:not(.modale-x), input, [tabindex]');
    if (primo && !opz.noFocus) setTimeout(function () { try { primo.focus({ preventScroll: true }); } catch (e) { } }, 30);
    U.idratiWiki(m);
    return m;
  };
  /* Tutto l'HTML scritto in seguito dentro questo elemento passa da G.gx, come quello delle finestre */
  var htmlNativo = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  U.declina = function (el) {
    if (!el || el._declina || !htmlNativo) return el;
    el._declina = true;
    Object.defineProperty(el, 'innerHTML', {
      configurable: true,
      get: function () { return htmlNativo.get.call(this); },
      set: function (v) { htmlNativo.set.call(this, G.gx(String(v))); }
    });
    return el;
  };
  U.chiudiModale = function (m) {
    var root = U.$('#modale-root');
    m = m || root.lastElementChild;
    if (m) { if (m._onClose) m._onClose(); m.remove(); }
  };
  U.chiudiTutto = function () { U.$('#modale-root').innerHTML = ''; };

  /* ───────────── immagini e testi da Wikipedia ───────────── */
  U.fotoWiki = function (titolo, classe, emoji) {
    return '<div class="foto ' + (classe || '') + '" data-wiki="' + esc(titolo) + '"><span class="foto-segnaposto">' + (emoji || '🏛️') + '</span></div>';
  };
  U.testoWiki = function (titolo) {
    return '<div class="wiki-testo" data-wikitesto="' + esc(titolo) + '"><p class="tenue">Carico le informazioni da Wikipedia…</p></div>';
  };
  U.idratiWiki = function (root) {
    root = root || document;
    root.querySelectorAll('[data-wiki]').forEach(function (el) {
      if (el._fatto) return; el._fatto = true;
      var t = el.getAttribute('data-wiki');
      var applica = function (w) {
        if (!w || !w.img) {
          el.classList.add('senza-foto');
          if (!w && G.Wiki.stato === 'errore' && /foto-(citta|grande)/.test(el.className) && !el.querySelector('.foto-nota'))
            el.insertAdjacentHTML('beforeend', '<span class="foto-nota">' + esc(G.Wiki.motivo(true)) + '</span>');
          return;
        }
        var img = new Image();
        img.alt = '';
        img.onload = function () { el.classList.add('caricata'); };
        img.onerror = function () { el.classList.add('senza-foto'); img.remove(); };
        img.src = w.img;
        el.appendChild(img);
      };
      var sub = G.Wiki.subito(t);
      if (sub) applica(sub); else G.Wiki.get(t).then(applica);
    });
    root.querySelectorAll('[data-wikitesto]').forEach(function (el) {
      if (el._fatto) return; el._fatto = true;
      G.Wiki.get(el.getAttribute('data-wikitesto')).then(function (w) {
        if (!w) { el.innerHTML = G.Wiki.stato === 'errore' ? '<p class="tenue">' + esc(G.Wiki.motivo()) + '</p>' : ''; return; }
        var link = function (href, testo) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + testo + '</a>'; };
        var voce = link(w.url, 'Wikipedia' + (w.lingua !== 'it' ? ' ' + G.Wiki.nomeLingua(w.lingua) : '') + ', «' + esc(w.titolo) + '»');
        if (!w.testo) {
          el.innerHTML = '<p class="fonte">' + (w.img ? 'Foto e approfondimento' : 'Approfondimento') + ': ' + voce +
            (w.img ? '. Autore e licenza della foto sono indicati nella voce.' : '.') + '</p>';
          return;
        }
        var foto = !w.img ? '' : w.fotoDa
          ? '; la foto viene dalla ' + link(w.fotoUrl || w.url, 'voce ' + G.Wiki.nomeLingua(w.fotoDa)) + ', dove trovi autore e licenza'
          : '; autore e licenza della foto sono indicati nella voce';
        el.innerHTML = '<p>' + esc(w.testo) + '</p><p class="fonte">Da ' + voce + ', testo con licenza CC BY-SA' + foto + '.</p>';
      });
    });
  };

  /* ───────────── navigazione ───────────── */
  var SCHEDE = [
    ['mappa', '🗺️', 'Mappa'], ['citta', '🏙️', 'Città'], ['tempo', '🎨', 'Tempo libero'],
    ['studio', '🎓', 'Studio'], ['lavoro', '💼', 'Lavoro'], ['diario', '📒', 'Diario']
  ];
  U.vai = function (s) {
    scheda = s;
    if (s === 'mappa' && G.Guida) G.Guida.segna('mappa');
    document.body.setAttribute('data-scheda', s);
    U.render();
    var c = U.$('#contenuto'); if (c) c.scrollTop = 0;
    window.scrollTo(0, 0);
  };
  U.scheda = function () { return scheda; };
  function navHtml() {
    return SCHEDE.map(function (t) {
      return '<button data-act="tab" data-tab="' + t[0] + '" class="' + (scheda === t[0] ? 'attiva' : '') + '" aria-current="' + (scheda === t[0] ? 'page' : 'false') + '"><span class="ico">' + t[1] + '</span><span class="lbl">' + t[2] + '</span></button>';
    }).join('');
  }

  U.render = function () {
    if (!G.S) return;
    if (G.S.gameOver) return U.gameOver();
    U.tabellone();
    U.$('#schede').innerHTML = navHtml();
    U.$('#schede-alto').innerHTML = navHtml();
    var c = U.$('#contenuto');
    var R = U.SCHEDE[scheda] || U.SCHEDE.citta;
    c.innerHTML = G.gx(R());
    U.idratiWiki(c);
    if (scheda === 'mappa' || window.innerWidth >= 1000) {
      G.Mappa.monta(U.$('#mappa'));
      G.Mappa.aggiorna();
    }
    U.controllaTraguardi();
  };
  U.aggiornaLeggero = function () { U.tabellone(); var R = U.SCHEDE[scheda]; U.$('#contenuto').innerHTML = G.gx(R()); U.idratiWiki(U.$('#contenuto')); G.Mappa.aggiorna(); U.controllaTraguardi(); };

  U.controllaTraguardi = function () {
    var s = G.S;
    if (!s.nuoviTraguardi || !s.nuoviTraguardi.length) return;
    var lista = s.nuoviTraguardi; s.nuoviTraguardi = [];
    lista.forEach(function (a, i) {
      setTimeout(function () {
        U.toast('<span class="toast-ico">' + a.ico + '</span> <b>Traguardo:</b> ' + esc(a.n), 'traguardo');
        G.Audio.sfx('timbro');
      }, 400 + i * 900);
    });
    E.salva();
  };

  /* ───────────── azioni ───────────── */
  U.act = function (a, d, el) {
    G.Audio.sfx('click');
    var r;
    switch (a) {
      case 'tab': U.vai(d.tab); break;
      case 'chiudiModale': U.chiudiModale(el.closest('.modale-velo')); break;
      case 'fineMese': U.fineMese(); break;
      case 'visita':
        r = E.visita(d.id);
        if (U.esito(r, r && r.prima ? (G.PLACES[d.id].v ? '🧳 ' : '🏛️ ') + esc(G.PLACES[d.id].n) : null)) {
          var daScheda = el.closest('.modale-velo');
          if (daScheda) U.chiudiModale(daScheda);
          if (r.prima) U.mostraLuogo(d.id, true);
        }
        U.aggiornaLeggero(); break;
      case 'luogo': U.mostraLuogo(d.id); break;
      case 'svago': r = E.svago(d.id); U.esito(r); U.aggiornaLeggero(); break;
      case 'festa': r = E.vaiFesta(); U.esito(r, '🎉 ' + esc(E.paese().festa.n)); U.aggiornaLeggero(); break;
      case 'kit': r = E.compraKit(d.h); if (U.esito(r, '🛍️ Comprato')) G.Audio.sfx('monete'); U.aggiornaLeggero(); break;
      case 'hobby': G.Giochi.apri(d.h); break;
      case 'corso': U.confermaCorso(d.tipo, d.id); break;
      case 'iscriviti':
        r = E.iscriviti(d.tipo, d.id, d.int === '1');
        if (U.esito(r, '🎓 Iscrizione fatta')) { U.chiudiTutto(); }
        U.aggiornaLeggero(); break;
      case 'abbandona': if (confirm('Vuoi davvero abbandonare il corso? La quota non ti verrà restituita.')) { E.abbandonaCorso(); U.aggiornaLeggero(); } break;
      case 'colloquio': U.colloquio(d.id); break;
      case 'straordinari': r = E.straordinari(); if (U.esito(r, '⏱️ Straordinari: +' + G.eur(r && r.soldi || 0))) G.Audio.sfx('monete'); U.aggiornaLeggero(); break;
      case 'licenziati': if (confirm('Ti licenzi? Resterai senza stipendio finché non trovi un altro lavoro.')) { E.licenziati(); U.aggiornaLeggero(); } break;
      case 'casa': r = E.cambiaCasa(+d.casa); U.esito(r, '📦 Trasloco in città fatto'); U.aggiornaLeggero(); break;
      case 'paese': U.apriPaese(d.id); break;
      case 'vista': G.Mappa.vai(d.cont, true); break;
      case 'preparaTrasloco': U.chiudiTutto(); U.biglietto(d.id); break;
      case 'sblocca': U.sceltaContinente(); break;
      case 'sbloccaQui': r = E.sbloccaContinente(d.cont); if (r.ok) { U.chiudiTutto(); G.Audio.sfx('treno'); U.toast('✈️ ' + esc(G.CONTINENTS[d.cont].n) + ' è sbloccato!', 'traguardo'); U.vai('mappa'); setTimeout(function () { G.Mappa.vai(d.cont, true); }, 100); } break;
      case 'esporta': U.esporta(); break;
      case 'importa': U.importa(); break;
      case 'nuova': if (confirm('Iniziare una nuova partita? Quella attuale verrà cancellata (esportala prima se vuoi tenerla).')) { E.cancella(); U.chiudiTutto(); G.Avvio.titolo(); } break;
      case 'audio': G.S.audio = !G.S.audio; E.salva(); U.aggiornaLeggero(); break;
      case 'diarioTutto': U.diarioCompleto(); break;
      case 'frasario': G.Lingue.lezione(d.l); break;
      case 'esame': G.Lingue.esame(d.l); break;
      case 'schedaPaese': U.benvenuto(d.id); break;
      case 'provaSuono': G.Audio.prova(); break;
      case 'weekend': G.Weekend.apri(d.id); break;
      case 'respiro': G.Respiro.apri(); break;
      case 'guida': G.Guida.apri(); break;
      case 'guidaVai': G.Guida.vai(d.tab, d.ancora, d.fine === '1'); break;
      case 'primiPassiChiudi': G.Guida.chiudi(); break;
      case 'primiPassiRiapri': G.Guida.riapri(); break;
      case 'genere': G.Guida.genere(); break;
    }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    if (el.tagName === 'A') e.preventDefault();
    U.act(el.getAttribute('data-act'), el.dataset, el);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && U.$('#modale-root').lastElementChild && !U.$('#modale-root').lastElementChild.querySelector('.no-esc')) U.chiudiModale();
  });

  /* ───────────── fine mese ───────────── */
  U.fineMese = function () {
    var s = G.S;
    if (s.ap > 0 && !confirm('Hai ancora ' + s.ap + ' ' + (s.ap === 1 ? 'azione libera' : 'azioni libere') + ' questo mese. Chiudere comunque il mese?')) return;
    var r = E.fineMese();
    U.render();
    U.riepilogo(r);
  };
  function righe(lista, cls) {
    if (!lista.length) return '<li class="tenue">Nessuna voce</li>';
    return lista.map(function (x) {
      return '<li><span>' + esc(x[0]) + '</span><b class="' + (x[1] >= 0 ? 'pos' : 'neg') + '">' + segno(Math.round(x[1] * 10) / 10) + (cls === 'eur' ? ' €' : '') + '</b></li>';
    }).join('');
  }
  U.riepilogo = function (r) {
    var s = G.S;
    var dSoldi = r.soldiDopo - r.soldiPrima, dFel = Math.round(r.felDopo - r.felPrima);
    var html = '<h2 class="titolo-modale">Si chiude ' + esc(r.mese.toLowerCase()) + '</h2>' +
      '<div class="riepilogo-totali"><div><span>Conto</span><b class="' + (dSoldi >= 0 ? 'pos' : 'neg') + '">' + segno(dSoldi) + ' €</b><small>ora ' + G.eur(s.soldi) + '</small></div>' +
      '<div><span>Felicità</span><b class="' + (dFel >= 0 ? 'pos' : 'neg') + '">' + segno(dFel) + '</b><small>ora ' + Math.round(s.fel) + ' ' + U.faccina(s.fel) + '</small></div></div>';
    if (r.burnout) html += '<div class="avviso forte">🔥 <b>Burnout.</b> Hai lavorato troppo senza ricaricarti. Il prossimo mese sarai in malattia: stipendio ridotto e quasi niente tempo libero. Quando starai meglio, dedica più tempo a hobby e uscite.</div>';
    if (r.eventi.length) html += '<div class="evento">🎲 ' + r.eventi.map(esc).join('<br>') + '</div>';
    if (r.novita.length) html += '<ul class="novita">' + r.novita.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
    html += '<details class="dettagli" open><summary>Entrate e uscite</summary><ul class="voci">' + righe(r.reg.entrate.concat(r.reg.uscite), 'eur') + '</ul></details>';
    html += '<details class="dettagli" open><summary>Cosa ha cambiato la tua felicità</summary><ul class="voci">' + righe(r.reg.fel) + '</ul></details>';
    if (r.festa) html += '<div class="avviso festa">🎉 Questo mese ' + esc(G.aCitta(G.S.paese)) + ' c’è <b>' + esc(r.festa.n) + '</b>: la trovi nella scheda Città.</div>';
    var esami = Object.keys(s.lingue).filter(function (l) { return E.esamePronto(l) && E.puoEsame(l).ok; });
    if (r.esame && esami.indexOf(r.esame) > 0) { esami.splice(esami.indexOf(r.esame), 1); esami.unshift(r.esame); }
    if (esami.length) html += '<div class="avviso festa">🎓 ' + (esami.length === 1 ? 'Hai un esame di lingua da fare: ' : 'Hai degli esami di lingua da fare: ') +
      esami.map(function (l) { return esc(G.LANGS[l].n.toLowerCase()) + ' ' + G.LANG_LV[E.esamePronto(l)]; }).join(', ') +
      '. Ripassa il frasario e mettiti alla prova. <button class="btn piccolo" data-act="frasario" data-l="' + esami[0] + '">Frasario di ' + esc(G.LANGS[esami[0]].n.toLowerCase()) + '</button></div>';
    if (E.sblocchiDisponibili() > 0) html += '<div class="avviso festa">✈️ Hai completato abbastanza nazioni per sbloccare un nuovo continente! <button class="btn piccolo" data-act="sblocca">Scegli il continente</button></div>';
    if (s.soldi < 0) html += '<div class="avviso">💸 Sei in rosso: paghi interessi e vivi con l’ansia. Valuta una casa più economica o qualche turno di straordinari.</div>';
    html += '<div class="azioni"><button class="btn primario" data-act="chiudiModale">Inizia ' + esc(E.dataTesto().toLowerCase()) + '</button></div>';
    U.modale(html, { classe: 'riepilogo' });
    G.Audio.sfx('flap');
  };

  /* ───────────── corsi ───────────── */
  U.confermaCorso = function (tipo, id) {
    var a = E.infoCorso(tipo, id, false), b = E.infoCorso(tipo, id, true);
    if (!a) return;
    var s = G.S;
    var note = a.note.length ? '<p class="nota">✨ ' + esc(a.note.join('; ')) + '</p>' : '';
    function opz(x, titolo, desc) {
      var ok = s.soldi >= x.costo && !s.corso;
      return '<button class="opzione" data-act="iscriviti" data-tipo="' + tipo + '" data-id="' + id + '" data-int="' + (x.intensivo ? 1 : 0) + '"' + (ok ? '' : ' disabled') + '>' +
        '<b>' + titolo + '</b><span>' + desc + '</span><span class="opz-dati">' + G.eur(x.costo) + ', ' + x.mesi + (x.mesi === 1 ? ' mese' : ' mesi') + ', ' + x.ap + ' ⚡ al mese</span></button>';
    }
    var html = '<h2 class="titolo-modale">' + esc(a.nome) + '</h2>' + note +
      (s.corso ? '<div class="avviso">Stai già seguendo «' + esc(s.corso.nome) + '»: finiscilo o abbandonalo prima di iscriverti a un altro corso.</div>' : '') +
      '<div class="opzioni">' +
      opz(a, 'Corso serale', 'Una sera a settimana: occupa un’azione libera ogni mese.') +
      opz(b, 'Corso intensivo', 'Metà del tempo, un po’ più caro: occupa due azioni libere al mese.') +
      '</div><p class="tenue">Il corso si paga all’iscrizione. Studiare stanca: finché dura perdi un po’ di felicità ogni mese.</p>';
    U.modale(html);
  };

  /* ───────────── colloqui ───────────── */
  U.colloquio = function (id) {
    var r = E.colloquio(id);
    if (!r.ok) { U.esito(r); return; }
    if (r.assunto) {
      G.Audio.sfx('ok');
      U.modale('<div class="esito-grande">🎉</div><h2 class="titolo-modale">Assunto/a!</h2><p>Da ora lavori come <b>' + esc(E.nomeLavoro(id, G.S.paese)) + '</b> ' + esc(G.aCitta(G.S.paese)) + ', con <b>' + G.eur(G.S.lavoro.stip) + '</b> netti al mese.</p><div class="azioni"><button class="btn primario" data-act="chiudiModale">Perfetto</button></div>');
    } else {
      G.Audio.sfx('ko');
      U.modale('<div class="esito-grande">📄</div><h2 class="titolo-modale">Non è andata</h2><p>Il colloquio non ha convinto. Puoi riprovare il mese prossimo: più competenze e un buon umore aumentano le probabilità.</p><div class="azioni"><button class="btn" data-act="chiudiModale">Ok</button></div>');
    }
    U.aggiornaLeggero();
  };

  /* ───────────── luoghi ───────────── */
  U.mostraLuogo = function (id, appenaVisitato) {
    var p = G.PLACES[id], s = G.S;
    var visitato = !!s.visti[id];
    var qui = p.paese === s.paese;
    var dove = p.v ? esc(p.citta) + ', ' + G.fmt(E.kmViaggio(p)) + ' km da ' + esc(G.COUNTRIES[p.paese].cap) : esc(G.COUNTRIES[p.paese].cap) + (p.o ? ', gita fuori porta' : '');
    var html = U.fotoWiki(p.w, 'foto-grande', p.v ? '🧳' : p.o ? '🧭' : '🏛️') +
      '<h2 class="titolo-modale">' + esc(p.n) + '</h2>' +
      '<p class="sotto">' + U.bandiera(p.paese) + ' ' + dove + '</p>' +
      (appenaVisitato ? '<div class="avviso festa">📍 Visitato! Lo ritrovi nel tuo diario e ora puoi svilupparne la foto.</div>' : '') +
      '<p class="testo-luogo">' + esc(p.d) + '</p>' +
      '<p class="curiosita"><span>Lo sapevi?</span> ' + esc(p.f) + '</p>' +
      U.testoWiki(p.w);
    if (qui && !appenaVisitato && p.v && p.tappe) {
      var st = G.Weekend.stima(p);
      html += '<div class="azioni"><button class="btn primario" data-act="weekend" data-id="' + id + '"' + (s.ap < st.ap && !s.weekend ? ' disabled' : '') + '>Organizza il viaggio' + U.prezzo(st.ap, null, 'da ' + G.eur(st.costo), st.fel, true) + '</button></div>' +
        '<p class="tenue">Nei dintorni: ' + p.tappe.map(function (t) { return esc(t.n); }).join(', ') + '. Da assaggiare: ' + esc(p.cibo.n.charAt(0).toLowerCase() + p.cibo.n.slice(1)) + '.</p>';
    } else if (qui && !appenaVisitato) {
      var ap = E.apLuogo(p);
      html += '<div class="azioni"><button class="btn primario" data-act="visita" data-id="' + id + '"' + (s.ap < ap ? ' disabled' : '') + '>' +
        (visitato ? 'Torna a visitarlo' : 'Visita') + U.prezzo(ap, E.costoViaggio(p), null, E.stimaVisita(p)) + '</button></div>';
    }
    U.modale(html, { classe: 'scheda-luogo' });
  };

  /* ───────────── schede paese e trasloco ───────────── */
  U.apriPaese = function (cid) {
    var s = G.S, c = G.COUNTRIES[cid];
    G.Mappa.seleziona(cid);
    var sbloccato = s.continenti.indexOf(c.cont) >= 0;
    var comp = E.completamento(cid);
    var qui = cid === s.paese;
    var tr = qui ? null : E.costoTrasporto(s.paese, cid);
    var html = '<div class="paese-testa">' + U.bandiera(cid, 'grande') + '<div><h2 class="titolo-modale">' + esc(c.cap) + '</h2><p class="sotto">' + esc(c.nome) + ', ' + esc(G.CONTINENTS[c.cont].n) + '</p></div>' +
      '<div class="anello" style="--p:' + comp.pct + '"><b>' + comp.pct + '%</b></div></div>';
    if (!sbloccato) {
      html += '<div class="avviso">🔒 Questo continente si sblocca completando ' + G.CFG.sbloccoOgni + ' nazioni al 100%. Finora: ' + E.nazioniComplete().length + '.</div>';
    }
    html += '<dl class="fatti">' +
      '<div><dt>Lingua</dt><dd>' + c.lingue.map(function (l) { return esc(G.LANGS[l].n) + ' <span class="liv">' + G.LANG_LV[E.livEff(l)] + '</span>'; }).join(', ') + '</dd></div>' +
      '<div><dt>Moneta</dt><dd>' + esc(c.valuta) + '</dd></div>' +
      '<div><dt>Affitto</dt><dd>' + G.eur(E.affitto(cid, 0)) + ' una stanza, ' + G.eur(E.affitto(cid, 2)) + ' un bilocale in centro</dd></div>' +
      '<div><dt>Spese del mese</dt><dd>' + G.eur(E.vita(cid)) + ' tra spesa, bollette e trasporti</dd></div>' +
      '<div><dt>Stipendio medio</dt><dd>' + G.eur(c.sal) + ' netti</dd></div>' +
      (s.lavoro ? '<div><dt>Il tuo lavoro lì</dt><dd>' + esc(E.nomeLavoro(s.lavoro.id, cid)) + ': ' + G.eur(E.stipendio(s.lavoro.id, cid)) + ' netti</dd></div>' : '') +
      (tr ? '<div><dt>Distanza</dt><dd>' + G.fmt(tr.km) + ' km da ' + esc(E.paese().cap) + ', trasloco ' + G.eur(tr.costo) + '</dd></div>' : '') +
      '<div><dt>Festa</dt><dd>' + esc(c.festa.n) + ' (' + G.MESI[c.festa.m - 1].toLowerCase() + ')</dd></div>' +
      (!c.ue && c.visto ? '<div><dt>Permesso</dt><dd>' + esc(c.visto.n) + ': ' + G.eur(c.visto.c) + (c.visto.min ? ', stipendio minimo ' + G.eur(c.visto.min) : '') + '</dd></div>' : '') +
      U.nozioniHtml(cid, true) +
      '</dl><p><button class="btn piccolo" data-act="schedaPaese" data-id="' + cid + '">Tutte le nozioni sul paese</button></p>';
    function mini(p) { return '<li><button class="link" data-act="luogo" data-id="' + p.id + '">' + (s.visti[p.id] ? '✅ ' : '') + esc(p.n) + '</button>' + (p.v ? ' <small>' + esc(p.citta) + '</small>' : '') + '</li>'; }
    html += '<h3 class="sez">Cosa vedere ' + esc(G.aCitta(cid)) + '</h3><ul class="mini-luoghi">' + c.luoghi.filter(function (p) { return !p.v; }).map(mini).join('') + '</ul>';
    var giro = c.luoghi.filter(function (p) { return p.v; });
    if (giro.length) html += '<h3 class="sez">In giro per il paese</h3><ul class="mini-luoghi">' + giro.map(mini).join('') + '</ul>';
    html += '<p class="tenue">Piatti tipici: ' + c.ricette.map(function (r) { return esc(r.n); }).join(', ') + '. Musica: ' + esc(c.musica.n) + '.</p>';
    if (!qui && sbloccato) html += '<div class="azioni"><button class="btn primario" data-act="preparaTrasloco" data-id="' + cid + '">Prepara il trasloco</button></div>';
    if (qui) html += '<div class="azioni"><button class="btn" data-act="tab" data-tab="citta">Vai alla tua città</button></div>';
    U.chiudiTutto();
    var m = U.modale(html, { classe: 'scheda-paese' });
    m._onClose = function () { G.Mappa.seleziona(null); };
  };

  /* Biglietto di sola andata: scelta di lavoro e casa, requisiti, costi */
  U.biglietto = function (cid, sceltaIniz, casaIniz) {
    var s = G.S, c = G.COUNTRIES[cid], da = E.paese();
    var opzioni = [];
    if (s.lavoro && G.JOB[s.lavoro.id].remoto) opzioni.push({ k: 'remoto', scelta: { tipo: 'remoto' }, nome: 'Porto il mio lavoro da remoto', stip: E.stipendioRemoto(cid) });
    E.offerte(cid).forEach(function (o) {
      if (o.ok) opzioni.push({ k: 'j:' + o.id, scelta: { tipo: 'lavoro', id: o.id }, nome: o.nome, stip: o.stip, aperto: o.aperto, prob: Math.max(0.15, o.prob - 0.05) });
    });
    opzioni.push({ k: 'nessuno', scelta: { tipo: 'nessuno' }, nome: 'Parto senza lavoro e lo cerco sul posto', stip: 0 });
    var primaAperta = opzioni.filter(function (x) { return x.aperto !== false; })[0] || opzioni[0];
    var sel = sceltaIniz || primaAperta.k;
    var casa = casaIniz === undefined ? 0 : casaIniz;
    var o = opzioni.filter(function (x) { return x.k === sel; })[0] || opzioni[0];
    var req = E.requisitiTrasloco(cid, casa, o.scelta);
    var pr = E.preventivo(cid, casa, o.scelta);
    var tuttoOk = req.every(function (r) { return r.ok; });
    var lavoriNonIdonei = E.offerte(cid).filter(function (x) { return !x.ok; }).length;

    var html = '<div class="biglietto">' +
      '<div class="bg-testa"><span>Biglietto di sola andata</span><span>' + esc(E.dataTesto()) + '</span></div>' +
      '<div class="bg-rotta"><div><small>Da</small><b>' + esc(da.cap) + '</b>' + U.bandiera(da.id) + '</div><div class="bg-km">' + G.fmt(pr.km) + ' km</div><div><small>A</small><b>' + esc(c.cap) + '</b>' + U.bandiera(cid) + '</div></div>' +
      '<div class="bg-perforato"></div>' +
      '<h3 class="sez">Con quale lavoro?</h3><div class="scelte">' +
      opzioni.map(function (x) {
        var saldo = x.stip - E.affitto(cid, casa) - E.vita(cid);
        return '<label class="scelta' + (x.k === sel ? ' sel' : '') + '"><input type="radio" name="lav" value="' + esc(x.k) + '"' + (x.k === sel ? ' checked' : '') + '>' +
          '<span class="sc-nome">' + esc(x.nome) + (x.aperto === false ? ' <em>(nessuna posizione aperta questo mese)</em>' : '') + '</span>' +
          '<span class="sc-dati">' + (x.stip ? G.eur(x.stip) + ' netti, saldo <b class="' + (saldo >= 0 ? 'pos' : 'neg') + '">' + segno(saldo) + ' €/mese</b>' : 'Nessuno stipendio finché non trovi lavoro') +
          (x.prob ? ', colloquio a distanza: ' + Math.round(x.prob * 100) + '%' : '') + '</span></label>';
      }).join('') + '</div>' +
      (lavoriNonIdonei ? '<p class="tenue">Altri ' + lavoriNonIdonei + ' lavori richiedono competenze o lingue che ancora non hai: li trovi, con i requisiti, nella scheda Lavoro dopo il trasferimento.</p>' : '') +
      '<h3 class="sez">Dove abiterai?</h3><div class="scelte case">' +
      G.HOUSING.map(function (h, i) {
        return '<label class="scelta' + (i === casa ? ' sel' : '') + '"><input type="radio" name="casa" value="' + i + '"' + (i === casa ? ' checked' : '') + '>' +
          '<span class="sc-nome">' + h.ico + ' ' + esc(h.n) + '</span><span class="sc-dati">' + G.eur(E.affitto(cid, i)) + ' al mese' + (h.fel ? ', felicità ' + segno(h.fel) + ' al mese' : '') + '</span></label>';
      }).join('') + '</div>' +
      '<h3 class="sez">Costi del trasloco</h3><ul class="voci">' +
      '<li><span>Trasporto e furgone (' + G.fmt(pr.km) + ' km)</span><b>' + G.eur(pr.trasporto) + '</b></li>' +
      (pr.visto ? '<li><span>' + esc(c.visto.n) + '</span><b>' + G.eur(pr.visto) + '</b></li>' : '') +
      '<li><span>Cauzione nuova casa (2 mesi)</span><b>' + G.eur(pr.cauzione) + '</b></li>' +
      '<li><span>Cauzione restituita</span><b class="pos">−' + G.eur(pr.rimborso) + '</b></li>' +
      '<li class="totale"><span>Ti servono</span><b>' + G.eur(Math.max(0, pr.totale)) + '</b></li></ul>' +
      '<h3 class="sez">Requisiti</h3><ul class="requisiti">' + req.map(function (r) {
        return '<li class="' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '✔' : '✘') + ' ' + esc(r.t) + '</li>';
      }).join('') + '</ul>' + aiutoLingua(cid, req) +
      '<div class="azioni"><button class="btn primario grande" data-azione="parti"' + (tuttoOk ? '' : ' disabled') + '>' +
      (o.scelta.tipo === 'lavoro' ? 'Fai il colloquio e parti' : 'Compra il biglietto') + '</button></div>' +
      '</div>';
    U.chiudiTutto();
    var m = U.modale(html, { classe: 'modale-biglietto' });
    m.querySelectorAll('input[name=lav]').forEach(function (inp) { inp.addEventListener('change', function () { U.biglietto(cid, inp.value, casa); }); });
    m.querySelectorAll('input[name=casa]').forEach(function (inp) { inp.addEventListener('change', function () { U.biglietto(cid, sel, +inp.value); }); });
    var b = m.querySelector('[data-azione=parti]');
    b.addEventListener('click', function () {
      var r = E.trasloca(cid, casa, o.scelta);
      if (!r.ok) { U.esito(r); return; }
      U.chiudiTutto();
      if (!r.trasferito) {
        G.Audio.sfx('ko');
        U.modale('<div class="esito-grande">📞</div><h2 class="titolo-modale">Colloquio andato male</h2><p>L’azienda ' + esc(G.diCitta(cid)) + ' ha scelto un altro candidato. Hai perso un’azione libera: riprova più avanti o scegli un altro lavoro.</p><div class="azioni"><button class="btn" data-act="chiudiModale">Ok</button></div>');
        U.render(); return;
      }
      G.Audio.sfx('treno');
      G.Mappa.seleziona(null);
      U.vai('citta');
      G.Mappa.vai(c.cont, false);
      U.benvenuto(cid, { arrivo: true });
    });
  };
  /* Se manca la lingua del paese, spiega come arrivare all'A1 */
  function aiutoLingua(cid, req) {
    var r = req.filter(function (x) { return x.lingua; })[0];
    if (!r || r.ok) return '';
    var lang = U.linguaPaese(cid); if (!lang) return '';
    var n = G.LANGS[lang].n.toLowerCase(), pronto = E.esamePronto(lang);
    return '<div class="avviso">🗣️ Per vivere ' + esc(G.art(cid, 2)) + ' ti serve almeno l’A1 di ' + esc(n) + '. ' +
      (pronto ? 'Hai già i punti esperienza: ti manca solo l’esame sulle frasi del frasario.' :
        'Studia le frasi del frasario, fai pratica con il tandem linguistico (puoi sceglierlo in ' + esc(n) + ' anche da qui) oppure segui un corso: poi supera l’esame.') +
      ' <button class="btn piccolo" data-act="' + (pronto ? 'esame' : 'frasario') + '" data-l="' + lang + '">' + (pronto ? 'Fai l’esame' : 'Apri il frasario') + '</button></div>';
  }

  U.sceltaContinente = function () {
    var s = G.S;
    var html = '<h2 class="titolo-modale">Scegli un nuovo continente</h2><p>Hai completato ' + E.nazioniComplete().length + ' nazioni al 100%. Ogni ' + G.CFG.sbloccoOgni + ' nazioni complete puoi aprire un nuovo continente: traslocarci costa di più, servono visti e nuove lingue.</p><div class="opzioni">' +
      G.CONT_ORDER.filter(function (k) { return s.continenti.indexOf(k) < 0; }).map(function (k) {
        var paesi = G.ORDER.filter(function (id) { return G.COUNTRIES[id].cont === k; });
        return '<button class="opzione" data-act="sbloccaQui" data-cont="' + k + '"><b>' + G.CONTINENTS[k].ico + ' ' + esc(G.CONTINENTS[k].n) + '</b><span>' +
          paesi.map(function (id) { return esc(G.COUNTRIES[id].cap); }).join(', ') + '</span></button>';
      }).join('') + '</div>';
    U.chiudiTutto();
    U.modale(html);
  };

  /* ───────────── salvataggi ───────────── */
  U.esporta = function () {
    var blob = new Blob([JSON.stringify(G.S, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sola-andata-' + G.slug(G.S.nome) + '-' + G.MESI_BREVI[E.data().m].toLowerCase() + E.data().anno + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    U.toast('💾 Salvataggio esportato');
  };
  U.importa = function (dopo) {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { E.carica(rd.result); U.chiudiTutto(); G.Avvio.gioca(); U.toast('📂 Partita caricata'); }
        catch (e) { U.toast('Questo file non è un salvataggio di Sola Andata.', 'errore'); }
      };
      rd.readAsText(f);
    };
    inp.click();
  };

  /* ───────────── fine partita ───────────── */
  U.gameOver = function () {
    var s = G.S;
    U.chiudiTutto();
    U.modale('<div class="esito-grande">💸</div><h2 class="titolo-modale">Bancarotta</h2>' +
      '<p>I debiti sono diventati insostenibili e torni a casa dai tuoi a ricominciare. Il viaggio di ' + esc(s.nome) + ' è durato ' + s.mese + ' mesi.</p>' +
      '<ul class="voci"><li><span>Nazioni complete</span><b>' + E.nazioniComplete().length + '</b></li><li><span>Luoghi visitati</span><b>' + Object.keys(s.visti).length + '</b></li><li><span>Ricette imparate</span><b>' + Object.keys(s.ricette).length + '</b></li><li class="totale"><span>Punteggio</span><b>' + G.fmt(E.punteggio()) + '</b></li></ul>' +
      '<div class="azioni"><button class="btn primario" data-act="nuova">Nuova partita</button></div>', { chiudi: false });
  };
})();
