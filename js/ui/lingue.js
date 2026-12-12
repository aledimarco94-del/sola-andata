/* Lezioni ed esami di lingua: le frasi dei frasari (js/data/frasari.js) con pronuncia
   e voce del dispositivo. Il livello A1, A2… si ottiene solo superando l'esame. */
(function () {
  var L = G.Lingue = {};
  var U = G.UI, E = G.E, esc = U.esc;

  /* ───────────── voce del dispositivo ───────────── */
  var BCP = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES', pt: 'pt-PT', de: 'de-DE', nl: 'nl-NL', da: 'da-DK', sv: 'sv-SE', no: 'nb-NO', fi: 'fi-FI', is: 'is-IS', et: 'et-EE', lv: 'lv-LV', lt: 'lt-LT', pl: 'pl-PL', cs: 'cs-CZ', sk: 'sk-SK', hu: 'hu-HU', sl: 'sl-SI', hr: 'hr-HR', sr: 'sr-RS', bs: 'bs-BA', cnr: 'sr-ME', mk: 'mk-MK', bg: 'bg-BG', el: 'el-GR', ro: 'ro-RO', sq: 'sq-AL', mt: 'mt-MT', ga: 'ga-IE', lb: 'lb-LU', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', hi: 'hi-IN', th: 'th-TH', ar: 'ar-SA', sw: 'sw-KE', zu: 'zu-ZA', wo: 'wo-SN', mi: 'mi-NZ', fj: 'fj-FJ' };
  /* lingue che, senza una voce propria, si possono leggere con quella di una lingua sorella */
  var ALT = { no: ['nb', 'no', 'nn'], bs: ['bs', 'hr', 'sr'], cnr: ['sr', 'hr', 'bs'], sr: ['sr', 'hr', 'bs'], hr: ['hr', 'bs', 'sr'] };
  var voci = [];
  function carica() { try { voci = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voci = []; } }
  carica();
  try { if (window.speechSynthesis) speechSynthesis.addEventListener('voiceschanged', carica); } catch (e) { }
  L.voce = function (lang) {
    if (!window.speechSynthesis) return null;
    if (!voci.length) carica();
    var pref = ALT[lang] || [lang];
    for (var i = 0; i < pref.length; i++) {
      var v = voci.filter(function (x) { return x.lang && x.lang.toLowerCase().replace('_', '-').split('-')[0] === pref[i]; });
      if (v.length) return v.filter(function (x) { return /natural|online|google|premium|enhanced/i.test(x.name); })[0] || v[0];
    }
    return null;
  };
  L.parla = function (testo, lang) {
    try {
      if (!G.Audio.attivo()) return false;
      var v = L.voce(lang); if (!v) return false;
      var u = new SpeechSynthesisUtterance(String(testo).replace(/[…_]+/g, ' '));
      u.lang = v.lang || BCP[lang]; u.voice = v; u.rate = 0.85;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  };

  /* ───────────── carte delle frasi ───────────── */
  /* frase straniera, con la traslitterazione sotto per gli alfabeti non latini */
  function testoFrase(f, lang) {
    return '<span lang="' + lang + '">' + esc(f.testo) + '</span>' + (f.tr ? '<small>' + esc(f.tr) + '</small>' : '');
  }
  L.testoFrase = testoFrase;
  L.carte = function (frasi, lang, da) {
    var audio = !!L.voce(lang);
    da = da || 0;
    return '<ul class="frasi">' + frasi.map(function (f, i) {
      return '<li class="frase">' +
        '<span class="fr-it">' + esc(f.it) + '</span>' +
        '<span class="fr-testo" lang="' + lang + '">' + esc(f.testo) + '</span>' +
        (f.tr ? '<span class="fr-tr">' + esc(f.tr) + '</span>' : '') +
        '<span class="fr-pron">si legge: ' + esc(f.pron) + '</span>' +
        (audio ? '<button class="fr-audio" data-parla="' + (da + i) + '" aria-label="Ascolta «' + esc(f.testo) + '»">🔊</button>' : '') +
        '</li>';
    }).join('') + '</ul>';
  };
  L.notaVoce = function (lang) {
    return L.voce(lang) ? '' : '<p class="tenue">Su questo dispositivo non c’è una voce per questa lingua: segui la pronuncia scritta.</p>';
  };
  L.collegaAudio = function (root, frasi, lang) {
    root.querySelectorAll('[data-parla]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var f = frasi[+b.getAttribute('data-parla')];
        if (f) L.parla(f.testo, lang);
      });
    });
  };

  /* Il prossimo traguardo: le frasi A1 fino all'A1, poi anche quelle A2 */
  L.livelloFrasi = function (lang) {
    var t = E.esamePronto(lang) || Math.min(E.liv(lang) + 1, 5);
    return t <= 1 ? 1 : 2;
  };
  /* Frasi per una lezione breve: due terzi del livello da raggiungere, un terzo di ripasso */
  L.frasiDaStudiare = function (lang, n) {
    var lf = L.livelloFrasi(lang), base = E.frasi(lang, lf);
    if (!n || n >= base.length) return G.shuffle(base);
    var nuove = G.shuffle(base.filter(function (f) { return f.liv === lf; }));
    var rip = G.shuffle(base.filter(function (f) { return f.liv !== lf; }));
    var kN = Math.min(nuove.length, rip.length ? Math.ceil(n * 2 / 3) : n);
    var out = nuove.slice(0, kN).concat(rip.slice(0, n - kN));
    if (out.length < n) out = out.concat(nuove.slice(kN, kN + n - out.length));
    return G.shuffle(out);
  };

  /* ───────────── frasario (lezione) ───────────── */
  L.lezione = function (lang) {
    var F = G.FRASARI[lang]; if (!F) return;
    G.Guida.segna('frasario');
    var nome = G.LANGS[lang].n, lv = E.liv(lang), pronto = E.esamePronto(lang);
    var a1 = E.frasi(lang, 1), a2 = E.frasi(lang, 2).filter(function (f) { return f.liv === 2; });
    var tutte = a1.concat(a2);
    var chk = pronto ? E.puoEsame(lang) : null;
    var stato = lv ? 'Il tuo livello: ' + G.LANG_LV[lv] : 'Non la parli ancora';
    if (pronto) stato += chk.ok ? '. Sei pronto/a per l’esame ' + G.LANG_LV[pronto] + '.' : '. Esame ' + G.LANG_LV[pronto] + ': riprova il mese prossimo.';
    else if (lv < 5) stato += '. Punti esperienza verso il prossimo esame: ' + Math.min(99, Math.round((G.S.lingue[lang] || {}).xp || 0)) + ' su 100.';
    var html = '<h2 class="titolo-modale">Frasario di ' + esc(nome.toLowerCase()) + '</h2>' +
      '<p class="sotto">' + stato + '</p>' +
      '<p class="nota-lingua">' + esc(F.nota) + '</p>' + L.notaVoce(lang) +
      '<h3 class="sez">A1: le frasi per cavarsela da turista</h3>' + L.carte(a1, lang, 0) +
      '<h3 class="sez">A2: in giro per la città</h3>' + L.carte(a2, lang, a1.length) +
      '<p class="fonte">Frasi controllate sui frasari di Wikivoyage (testi con licenza CC BY-SA). La pronuncia scritta è un aiuto approssimativo, pensato per chi parla italiano.</p>' +
      '<div class="azioni">' +
      (pronto && chk.ok ? '<button class="btn primario" data-lez="esame">Fai l’esame ' + G.LANG_LV[pronto] + '</button>' : '') +
      '<button class="btn' + (pronto && chk.ok ? '' : ' primario') + '" data-lez="pratica">Esercitati</button></div>';
    U.chiudiTutto();
    var m = U.modale(html, { classe: 'scheda-lezione' });
    L.collegaAudio(m, tutte, lang);
    var bE = m.querySelector('[data-lez=esame]'); if (bE) bE.addEventListener('click', function () { L.esame(lang); });
    m.querySelector('[data-lez=pratica]').addEventListener('click', function () { L.quiz(lang, false); });
  };

  /* ───────────── esame ed esercizio ───────────── */
  L.esame = function (lang) {
    var chk = E.puoEsame(lang);
    if (!chk.ok) { U.esito(chk); return; }
    var nome = G.LANGS[lang].n.toLowerCase(), n = chk.livello >= 3 ? 12 : 10;
    var serve = Math.ceil(E.sogliaEsame(chk.livello) * n);
    var html = '<div class="esito-grande">🎓</div><h2 class="titolo-modale">Esame di ' + esc(nome) + ' ' + G.LANG_LV[chk.livello] + '</h2>' +
      '<p>' + n + ' domande sulle frasi del frasario' + (chk.livello >= 3 ? ', anche ascoltando la voce' : '') + ': per superarlo servono almeno <b>' + serve + '</b> risposte giuste.</p>' +
      '<p>Hai un tentativo al mese: se chiudi l’esame a metà, il tentativo conta lo stesso.</p>' +
      '<div class="azioni"><button class="btn" data-lez="ripasso">Prima ripasso</button><button class="btn primario" data-lez="via">Inizia l’esame</button></div>';
    U.chiudiTutto();
    var m = U.modale(html);
    m.querySelector('[data-lez=ripasso]').addEventListener('click', function () { L.lezione(lang); });
    m.querySelector('[data-lez=via]').addEventListener('click', function () {
      var r = E.iniziaEsame(lang);
      if (!r.ok) { U.esito(r); return; }
      L.quiz(lang, true);
    });
  };

  function uniche(lista, giusta, chiave) {
    var visti = {}, out = [];
    visti[chiave(giusta)] = true;
    lista.forEach(function (x) { var k = chiave(x); if (!visti[k]) { visti[k] = true; out.push(x); } });
    var opts = G.shuffle([giusta].concat(out.slice(0, 3)));
    return { opts: opts, ok: opts.indexOf(giusta) };
  }
  function domande(lang, target, vero) {
    var a1 = E.frasi(lang, 1), tutte = E.frasi(lang, 2), a2 = tutte.filter(function (f) { return f.liv === 2; });
    var voce = !!L.voce(lang);
    var n = target >= 3 ? 12 : 10, scelte, tipi;
    if (!vero) n = 8;
    if (target <= 1) {
      scelte = G.shuffle(a1);
      tipi = ['ric', 'ric', 'tra', 'ric', 'tra', 'ric', 'ric', 'tra', 'ric', 'tra'];
    } else if (target === 2) {
      var nA2 = Math.min(Math.round(n * 0.7), a2.length);
      scelte = G.shuffle(a2).slice(0, nA2).concat(G.shuffle(a1).slice(0, n - nA2));
      tipi = ['ric', 'tra'];
    } else {
      scelte = G.shuffle(tutte);
      tipi = ['tra', 'ric', voce ? 'asc' : 'tra', 'tra', 'ric', voce ? 'asc' : 'ric'];
    }
    while (scelte.length < n) scelte = scelte.concat(G.shuffle(scelte));
    scelte = G.shuffle(scelte.slice(0, n));
    return scelte.map(function (f, i) {
      var tipo = tipi[i % tipi.length];
      var altre = G.shuffle(tutte.filter(function (x) { return x.k !== f.k; }));
      if (tipo === 'tra') {
        var o = uniche(altre, f, function (x) { return x.testo; });
        return { tipo: tipo, f: f, q: 'Come si dice «' + f.it + '»?', opts: o.opts, ok: o.ok, frasi: true };
      }
      var o2 = uniche(altre, f, function (x) { return x.it; });
      return { tipo: tipo, f: f, q: tipo === 'asc' ? 'Ascolta: che cosa vuol dire?' : 'Che cosa vuol dire?', opts: o2.opts, ok: o2.ok };
    });
  }
  L.quiz = function (lang, vero) {
    var nome = G.LANGS[lang].n.toLowerCase();
    var target = vero ? E.esamePronto(lang) : (E.esamePronto(lang) || Math.min(E.liv(lang) + 1, 5));
    var dd = domande(lang, target, vero), i = 0, giuste = 0, errori = [], finito = false;
    U.chiudiTutto();
    var m = U.modale('<div class="esame gioco"></div>', { classe: 'modale-esame', noFocus: true });
    var box = U.declina(m.querySelector('.esame'));
    m._onClose = function () {
      // un esame lasciato a metà vale come tentativo non superato
      if (vero && !finito) { finito = true; E.esitoEsame(lang, 0); U.toast('Esame interrotto: potrai ritentare il mese prossimo.', 'errore'); }
      U.aggiornaLeggero();
    };
    function testa() {
      return '<header class="g-testa"><span class="g-ico">' + (vero ? '🎓' : '✍️') + '</span><div><h2>' + (vero ? 'Esame di ' + esc(nome) + ' ' + G.LANG_LV[target] : 'Esercizio di ' + esc(nome)) + '</h2>' +
        '<p>Domanda ' + Math.min(i + 1, dd.length) + ' di ' + dd.length + ', giuste ' + giuste + '</p></div></header>';
    }
    function mostra() {
      var d = dd[i];
      box.innerHTML = testa() +
        '<h3 class="domanda">' + esc(d.q) + '</h3>' +
        (d.tipo === 'ric' ? '<p class="es-frase">' + testoFrase(d.f, lang) + '</p>' : '') +
        (d.tipo === 'asc' ? '<p class="es-frase"><button class="btn" data-ripeti>🔊 Ascolta di nuovo</button></p>' : '') +
        '<div class="risposte">' + d.opts.map(function (o, k) {
          return '<button class="risposta es-opz" data-k="' + k + '">' + (d.frasi ? testoFrase(o, lang) : esc(o.it)) + '</button>';
        }).join('') + '</div><div class="es-dopo"></div>';
      if (d.tipo === 'asc') { L.parla(d.f.testo, lang); box.querySelector('[data-ripeti]').addEventListener('click', function () { L.parla(d.f.testo, lang); }); }
      box.querySelectorAll('.es-opz').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = +b.getAttribute('data-k'), ok = k === d.ok;
          box.querySelectorAll('.es-opz').forEach(function (x, j) { x.disabled = true; if (j === d.ok) x.classList.add('giusta'); });
          if (!ok) { b.classList.add('sbagliata'); errori.push(d.f); } else giuste++;
          G.Audio.nota(ok ? 784 : 196, 0.18, ok ? 'triangle' : 'sawtooth', 0.15);
          L.parla(d.f.testo, lang);
          box.querySelector('.es-dopo').innerHTML = '<p class="spiega"><b>' + (ok ? 'Giusto.' : 'No.') + '</b> «<span lang="' + lang + '">' + esc(d.f.testo) + '</span>»' + (d.f.tr ? ' (' + esc(d.f.tr) + ')' : '') + ' vuol dire «' + esc(d.f.it) + '» e si legge ' + esc(d.f.pron) + '.</p>' +
            '<div class="azioni"><button class="btn primario" data-avanti>' + (i + 1 < dd.length ? 'Prossima domanda' : 'Vedi il risultato') + '</button></div>';
          var av = box.querySelector('[data-avanti]');
          av.addEventListener('click', function () { i++; if (i < dd.length) mostra(); else fine(); });
          try { av.focus({ preventScroll: true }); } catch (e) { }
        });
      });
    }
    function fine() {
      finito = true;
      var p = giuste / dd.length, r = vero ? E.esitoEsame(lang, p) : null;
      var superato = !!(r && r.superato);
      var serve = Math.ceil(E.sogliaEsame(target) * dd.length);
      var rip = errori.filter(function (f, j) { return errori.indexOf(f) === j; });
      var titolo = vero ? (superato ? 'Esame superato' : 'Esame non superato') : 'Esercizio finito';
      box.innerHTML = testa() + '<div class="g-esito es-esito"><div class="esito-grande">' + (vero ? (superato ? '🎓' : '📚') : '✍️') + '</div>' +
        '<h3 class="' + (vero ? (superato ? 'pos' : 'neg') : '') + '">' + titolo + ': ' + giuste + ' risposte giuste su ' + dd.length + '</h3>' +
        (vero ? (superato ? '<p>Ora parli ' + esc(nome) + ' a livello <b>' + G.LANG_LV[r.livello] + '</b>.</p>' :
          '<p>Ne servivano almeno ' + serve + '. Ripassa le frasi qui sotto: potrai ritentare il mese prossimo.</p>') :
          '<p>L’esercizio non conta per il livello, ma allena la memoria.' + (E.esamePronto(lang) ? ' Quando ti senti pronto/a, fai l’esame.' : '') + '</p>') +
        (rip.length ? '<h4 class="sez">Da ripassare</h4>' + L.carte(rip, lang) : '') +
        '<div class="azioni"><button class="btn" data-lez="frasario">Torna al frasario</button><button class="btn primario" data-act="chiudiModale">Chiudi</button></div></div>';
      L.collegaAudio(box, rip, lang);
      box.querySelector('[data-lez=frasario]').addEventListener('click', function () { L.lezione(lang); });
      G.Audio.sfx(vero && !superato ? 'ko' : 'ok');
      if (superato) U.toast('🎓 ' + esc(G.LANGS[lang].n) + ' ' + G.LANG_LV[r.livello] + '!', 'bene');
      U.tabellone();
    }
    mostra();
  };
})();
