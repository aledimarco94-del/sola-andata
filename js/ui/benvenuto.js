/* Scheda di benvenuto: le nozioni principali di un paese (js/data/nozioni.js) e le prime
   parole della lingua. Si apre all'inizio della partita, a ogni trasloco e dalla scheda Città;
   le stesse nozioni tornano nelle domande della serata quiz. */
(function () {
  var U = G.UI, E = G.E, esc = U.esc;

  /* «8 ore», «4 ore e mezza», «un’ora» */
  function durata(a) {
    var intere = Math.floor(a), mezza = a % 1 !== 0;
    if (intere === 1 && !mezza) return 'un’ora';
    if (intere === 0) return 'mezz’ora';
    return intere + (intere === 1 ? ' ora' : ' ore') + (mezza ? ' e mezza' : '');
  }
  function ore(x) { return durata(Math.abs(x)) + (x > 0 ? ' avanti' : ' indietro'); }
  /* Differenza con l'Italia, tenendo conto di chi ha l'ora legale e chi no */
  U.fusoTesto = function (N, cid) {
    if (cid === 'IT') return 'UTC+1, l’ora dell’Europa centrale, con l’ora legale d’estate';
    var a = Math.abs(N.fuso);
    var utc = 'UTC' + (N.fuso === 0 ? '' : (N.fuso > 0 ? '+' : '−') + Math.floor(a) + (a % 1 ? ':30' : ''));
    var inverno = N.fuso - 1, estate = N.fuso - 2;
    if (N.oraSud) return utc + ': da ' + (N.fuso - 2) + ' a ' + N.fuso + ' ore avanti rispetto all’Italia, a seconda della stagione (qui l’ora legale va da ottobre ad aprile)';
    var t = utc + ': ' + (inverno === 0 ? 'la stessa ora dell’Italia' : ore(inverno) + ' rispetto all’Italia');
    if (N.ora) return t + ', con l’ora legale d’estate';
    var e = estate === 0 ? 'la stessa ora' : (inverno !== 0 && (estate > 0) === (inverno > 0) ? durata(Math.abs(estate)) : ore(estate));
    return t + ', ' + e + ' quando da noi c’è l’ora legale (qui non si cambia l’ora)';
  };
  function lingue(c) {
    var lista = c.lingue.concat(c.altre || []);
    if (c.tandem && c.tandem !== 'en' && lista.indexOf(c.tandem) < 0) lista.push(c.tandem);
    return lista.map(function (l) {
      var lv = E.livEff(l);
      return esc(G.LANGS[l].n) + ' <span class="liv">' + (l === 'it' ? 'la tua lingua' : lv ? 'tuo livello ' + G.LANG_LV[lv] : 'non la parli') + '</span>';
    }).join(', ');
  }
  function riga(dt, dd) { return '<div><dt>' + dt + '</dt><dd>' + dd + '</dd></div>'; }
  function carica(x) { return esc(x[0]) + ': <b>' + esc(x[1]) + '</b>' + (x[2] ? '<small>' + esc(G.maiusc(x[2])) + '.</small>' : ''); }

  /* Le righe con le nozioni; compatto = solo quelle essenziali (scheda del paese sulla mappa) */
  U.nozioniHtml = function (cid, compatto) {
    var c = G.COUNTRIES[cid], N = G.NOZIONI && G.NOZIONI[cid];
    if (!N) return '';
    var h = '';
    if (!compatto) h += riga('Capitale', esc(c.cap));
    h += riga('Forma di governo', esc(N.gov));
    h += riga('Capo dello Stato', carica(N.cs));
    if (N.cg) h += riga('Capo del governo', carica(N.cg));
    h += riga('Abitanti', esc(G.maiusc(E.abitantiTesto(N.ab))));
    if (compatto) return h;
    h += riga(c.lingue.length + (c.altre || []).length > 1 ? 'Lingue' : 'Lingua', lingue(c));
    h += riga('Moneta', esc(c.valuta));
    h += riga('Fuso orario', esc(U.fusoTesto(N, cid)));
    h += riga('Si guida', 'a ' + esc(N.guida) + (N.guida === 'sinistra' ? ': prima di attraversare guarda a destra' : ''));
    h += riga('Prefisso', esc(N.pref));
    if (N.nd) h += riga('Festa nazionale', '<b>' + esc(N.nd[0]) + '</b>, ' + esc(N.nd[1]));
    if (c.cont === 'EU') {
      var ue = N.ue ? 'Nell’Unione europea dal ' + N.ue + (N.ue === 1958 ? ' (tra i paesi fondatori)' : '') : 'Fuori dall’Unione europea';
      ue += N.euro ? ', usa l’euro' : '';
      ue += N.schengen ? (N.ue ? ', area Schengen' : ', ma fa parte dell’area Schengen') : ', fuori dall’area Schengen';
      h += riga('Europa', esc(ue));
    }
    return h;
  };

  /* La lingua del paese che si studia per prima (non l'italiano) */
  U.linguaPaese = function (cid) {
    var c = G.COUNTRIES[cid];
    return c.lingue.filter(function (l) { return l !== 'it' && G.FRASARI[l]; })[0] || null;
  };

  /* opz: { arrivo: dopo un trasloco, inizio: all'inizio della partita, segna: conta come già vista } */
  U.benvenuto = function (cid, opz) {
    opz = opz || {};
    var s = G.S, c = G.COUNTRIES[cid], lang = U.linguaPaese(cid);
    var titolo = opz.inizio ? 'Si parte dall’Italia' : opz.arrivo ? 'Benvenuto/a ' + G.art(cid, 2) : c.nome;
    var sotto = opz.inizio ? 'Le cose da sapere sul paese da cui parti' : 'Le cose da sapere per vivere ' + G.aCitta(cid);
    var html = '<div class="paese-testa">' + U.bandiera(cid, 'grande') + '<div><h2 class="titolo-modale">' + esc(titolo) + '</h2><p class="sotto">' + esc(sotto) + '</p></div></div>';
    if (opz.arrivo) {
      html += '<div class="avviso festa">✈️ Sei arrivato/a ' + esc(G.aCitta(cid)) + '. Il tempo libero di questo mese se n’è andato tra scatoloni e documenti: quando sei pronto/a, chiudi il mese.' +
        (s.lavoro ? '' : ' Non hai ancora un lavoro: cercalo nella scheda Lavoro.') + '</div>';
    }
    html += '<dl class="fatti nozioni">' + U.nozioniHtml(cid) + '</dl>';
    var frasi = [];
    if (lang) {
      frasi = E.frasi(lang, 1).filter(function (f) { return ['ciao', 'grazie', 'perfavore', 'scusi', 'noncapisco'].indexOf(f.k) >= 0; });
      html += '<h3 class="sez">Le prime parole in ' + esc(G.LANGS[lang].n.toLowerCase()) + '</h3>' + G.Lingue.carte(frasi, lang) + G.Lingue.notaVoce(lang);
    }
    html += '<p class="fonte">Capi di Stato e di governo aggiornati a ' + esc(G.NOZIONI_AGGIORNATE) + ': cambiano con le elezioni. Queste nozioni tornano nelle domande della serata quiz.</p>' +
      '<div class="azioni">' + (lang ? '<button class="btn" data-bv="frasario">Frasario di ' + esc(G.LANGS[lang].n.toLowerCase()) + '</button>' : '') +
      '<button class="btn primario" data-act="chiudiModale">' + (opz.inizio || opz.arrivo ? 'Si comincia' : 'Chiudi') + '</button></div>';
    var m = U.modale(html, { classe: 'scheda-benvenuto' });
    if (lang) {
      G.Lingue.collegaAudio(m, frasi, lang);
      m.querySelector('[data-bv=frasario]').addEventListener('click', function () { G.Lingue.lezione(lang); });
    }
    if (opz.arrivo || opz.inizio || opz.segna) {
      s.benvenuto = s.benvenuto || {};
      s.benvenuto[cid] = s.mese + 1;
      E.salva();
    }
    return m;
  };
})();
