/* Sola Andata — motore di gioco.
   Tutta la logica sta qui e lavora sullo stato G.S, senza toccare l'interfaccia:
   così si può anche simulare una partita in Node per bilanciare i numeri. */
(function () {
  var E = G.E = {};
  var CFG = G.CFG;

  /* ───────────── utilità di stato ───────────── */
  E.S = function () { return G.S; };
  E.diff = function () { return G.DIFFICOLTA[G.S.diff] || G.DIFFICOLTA.normale; };
  E.paese = function (cid) { return G.COUNTRIES[cid || G.S.paese]; };
  E.data = function (mese) {
    if (mese === undefined) mese = G.S.mese;
    return { m: mese % 12, anno: CFG.annoInizio + Math.floor(mese / 12) };
  };
  E.dataTesto = function (mese) { var d = E.data(mese); return G.MESI[d.m] + ' ' + d.anno; };

  E.hash = function (str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ((h >>> 0) % 100000) / 100000;
  };

  /* Registro del mese: entrate, uscite e variazioni di felicità, per il riepilogo */
  E.nuovoRegistro = function () { return { entrate: [], uscite: [], fel: [], eventi: [] }; };
  E.soldi = function (delta, motivo) {
    var s = G.S; delta = Math.round(delta);
    s.soldi += delta;
    if (delta >= 0) { s.reg.entrate.push([motivo, delta]); s.stats.entrate += delta; }
    else { s.reg.uscite.push([motivo, delta]); s.stats.uscite -= delta; }
    return delta;
  };
  E.fel = function (delta, motivo) {
    var s = G.S; var prima = s.fel;
    s.fel = G.clamp(s.fel + delta, 0, 100);
    var eff = Math.round((s.fel - prima) * 10) / 10;
    if (eff !== 0) s.reg.fel.push([motivo, eff]);
    return eff;
  };
  /* Le attività rendono di più quando si è giù e di meno quando si è già molto felici
     (adattamento edonico): così la felicità va coltivata, non si accumula all'infinito. */
  E.felAttivita = function (delta, motivo) {
    var k = G.clamp(1 - (G.S.fel - 45) / 100, 0.4, 1.2);
    return E.fel(delta * k, motivo);
  };
  /* Quanta felicità darebbe un'attività adesso, senza farla (per mostrarla sui pulsanti) */
  E.stimaFel = function (delta, chiave, curva) {
    var k = G.clamp(1 - (G.S.fel - 45) / 100, 0.4, 1.2);
    var m = chiave ? E.moltiplicatore(chiave, curva) : 1;
    return Math.max(0, Math.min(delta * k * m, 100 - G.S.fel));
  };
  E.log = function (testo, tipo) {
    G.S.diario.unshift({ m: G.S.mese, t: testo, k: tipo || 'info' });
    if (G.S.diario.length > 250) G.S.diario.length = 250;
  };

  /* Rendimenti decrescenti: ripetere la stessa attività nello stesso mese rende meno */
  E.uso = function (chiave) { return G.S.uso[chiave] || 0; };
  E.moltiplicatore = function (chiave, curva) {
    curva = curva || [1, 0.6, 0.35, 0.2];
    var n = E.uso(chiave);
    return curva[Math.min(n, curva.length - 1)];
  };
  E.usa = function (chiave) { G.S.uso[chiave] = (G.S.uso[chiave] || 0) + 1; };

  /* ───────────── lingue ───────────── */
  E.liv = function (lang) { var l = G.S.lingue[lang]; return l ? l.l : 0; };
  /* Livello effettivo: le lingue molto vicine (es. ceco/slovacco, croato/serbo,
     danese/svedese/norvegese) contano un livello in meno l'una per l'altra. */
  E.livEff = function (lang) {
    var best = E.liv(lang);
    var grp = G.LANGS[lang] && G.LANGS[lang].grp;
    if (grp) {
      Object.keys(G.S.lingue).forEach(function (k) {
        if (k !== lang && G.LANGS[k] && G.LANGS[k].grp === grp) best = Math.max(best, E.liv(k) - 1);
      });
    }
    return best;
  };
  E.livLocale = function (cid) {
    var c = E.paese(cid);
    var best = 0;
    c.lingue.forEach(function (l) { best = Math.max(best, E.livEff(l)); });
    if (c.italiano) best = Math.max(best, 2); // in Albania e a Malta l'italiano è molto capito
    return best;
  };
  E.lingueStraniereC1 = function () {
    return Object.keys(G.S.lingue).filter(function (k) { return k !== 'it' && E.liv(k) >= 5; }).length;
  };
  E.nomeLingueLocali = function (cid) {
    return E.paese(cid).lingue.map(function (l) { return G.LANGS[l].n.toLowerCase(); }).join(' o ');
  };
  /* I punti esperienza (vita nel paese, tandem) portano fino all'esame: il livello
     si ottiene solo superandolo, cioè dimostrando di conoscere davvero le frasi. */
  E.aggiungiXP = function (lang, xp, motivo) {
    var s = G.S;
    if (!s.lingue[lang]) s.lingue[lang] = { l: 0, xp: 0 };
    var L = s.lingue[lang];
    if (L.l >= 5 || L.esame) { L.xp = Math.min((L.xp || 0) + (L.l >= 5 ? 0 : xp), 100); return null; }
    L.xp += xp;
    var bloccata = s.corso && s.corso.tipo === 'lingua' && s.corso.id === lang;
    if (L.xp >= 100 && !bloccata && G.FRASARI[lang]) {
      L.xp = 100; L.esame = L.l + 1;
      E.log('🗣️ Grazie a ' + motivo + ' sei pronto/a per l’esame di ' + G.LANGS[lang].n.toLowerCase() + ' ' + G.LANG_LV[L.esame] + ': lo trovi nella scheda Studio.', 'lingua');
      return L.esame;
    }
    L.xp = Math.min(L.xp, 99);
    return null;
  };

  /* ───────────── frasari, lezioni ed esami ───────────── */
  E.frasi = function (lang, maxLiv) {
    var F = G.FRASARI[lang]; if (!F) return [];
    return G.FRASI.map(function (c, i) {
      var v = F.f[i]; if (!v || c.liv > (maxLiv || 9)) return null;
      return { k: c.k, it: (F.it && F.it[c.k]) || c.it, liv: c.liv, testo: v[0], tr: v.length === 3 ? v[1] : '', pron: v[v.length - 1] };
    }).filter(Boolean);
  };
  E.esamePronto = function (lang) { var L = G.S.lingue[lang]; return L && L.esame ? L.esame : 0; };
  E.puoEsame = function (lang) {
    var L = G.S.lingue[lang];
    if (!L || !L.esame) return { ok: false, msg: 'Non hai ancora un esame da sostenere in questa lingua.' };
    if (L.ultimoEsame === G.S.mese) return { ok: false, msg: 'Hai già provato l’esame questo mese: ripassa le frasi e riprova il mese prossimo.' };
    return { ok: true, livello: L.esame };
  };
  /* Il tentativo si conta all'inizio: chiudere l'esame a metà non permette di ripeterlo subito */
  E.iniziaEsame = function (lang) {
    var chk = E.puoEsame(lang); if (!chk.ok) return chk;
    G.S.lingue[lang].ultimoEsame = G.S.mese;
    E.salva();
    return chk;
  };
  E.sogliaEsame = function (livello) { return livello >= 3 ? 0.75 : 0.8; };
  E.esitoEsame = function (lang, punteggio) {
    var s = G.S, L = s.lingue[lang], n = G.LANGS[lang].n.toLowerCase();
    if (!L || !L.esame || L.ultimoEsame !== s.mese) return { ok: false, msg: 'Nessun esame in corso in questa lingua.' };
    var soglia = E.sogliaEsame(L.esame);
    if (punteggio >= soglia) {
      L.l = L.esame; L.esame = 0; L.xp = 0; L.ultimoEsame = null;
      var f = E.fel(4, 'Esame superato');
      E.log('🎓 Esame superato: ora parli ' + n + ' a livello ' + G.LANG_LV[L.l] + '.', 'lingua');
      E.controllaTraguardi(); E.salva();
      return { ok: true, superato: true, livello: L.l, fel: f };
    }
    E.fel(-1, 'Esame non superato');
    E.log('📚 Esame di ' + n + ' ' + G.LANG_LV[L.esame] + ' non superato: si può ritentare dal mese prossimo.', 'lingua');
    E.salva();
    return { ok: true, superato: false, soglia: soglia };
  };
  /* Livello nelle lingue ufficiali del paese, senza l'aiuto dell'italiano capito sul posto */
  E.livLingua = function (cid) {
    var best = 0;
    E.paese(cid).lingue.forEach(function (l) { best = Math.max(best, E.livEff(l)); });
    return best;
  };

  /* ───────────── economia ───────────── */
  E.affitto = function (cid, casa) {
    var c = E.paese(cid);
    return G.round10(c.affitto * G.HOUSING[casa].k * E.diff().costi);
  };
  E.vita = function (cid) { return G.round10(E.paese(cid).vita * E.diff().costi); };
  E.speseFisse = function (cid, casa) {
    if (cid === undefined) { cid = G.S.paese; casa = G.S.casa; }
    return E.affitto(cid, casa) + E.vita(cid);
  };
  /* Stipendio netto mensile: parte dal valore di Roma e lo adatta al livello salariale
     del paese. Le professioni meno qualificate seguono meno le differenze tra paesi,
     quelle internazionali sono pagate meglio anche nei paesi a salari bassi. */
  E.stipendio = function (jobId, cid) {
    var j = G.JOB[jobId];
    if (j.fisso) return j.base;
    var F = E.paese(cid).sal / G.COUNTRIES.IT.sal;
    var alpha = [0, 0.85, 0.92, 0.97, 1, 1][j.tier];
    var Feff = j.intl ? Math.max(F, 0.55 + 0.45 * F) : F;
    return G.round10(j.base * Math.pow(Feff, alpha));
  };
  E.stipendioAttuale = function () { return G.S.lavoro ? G.S.lavoro.stip : 0; };
  /* Chi lavora da remoto e si sposta in un paese con salari più bassi
     subisce un adeguamento (fino al -40%); verso paesi più cari lo stipendio resta uguale. */
  E.stipendioRemoto = function (to) {
    var s = G.S; if (!s.lavoro) return 0;
    var f = Math.sqrt(G.COUNTRIES[to].sal / E.paese().sal);
    return G.round10(s.lavoro.stip * G.clamp(f, 0.6, 1));
  };
  E.saldoMensile = function (cid, casa, stip) {
    return stip - E.affitto(cid, casa) - E.vita(cid);
  };

  /* ───────────── requisiti dei lavori ───────────── */
  E.requisiti = function (jobId, cid) {
    var s = G.S, j = G.JOB[jobId], c = E.paese(cid);
    var out = [];
    if (j.solo && j.solo.indexOf(cid) < 0) {
      out.push({ t: 'Solo nelle sedi UE: ' + j.solo.map(function (x) { return G.COUNTRIES[x].cap; }).join(', '), ok: false });
      return out;
    }
    Object.keys(j.req).forEach(function (k) {
      var have = s.skill[k] || 0;
      out.push({ t: G.SKILLS[k].ico + ' ' + G.SKILLS[k].n + ' ' + G.SKILL_LV[j.req[k]], ok: have >= j.req[k] });
    });
    if (j.ling > 0) {
      var lo = E.linguaOk(jobId, cid);
      out.push({ t: '🗣️ ' + lo.testo, ok: lo.ok });
    }
    if (j.eng) out.push({ t: '🇬🇧 Inglese ' + G.LANG_LV[j.eng], ok: E.liv('en') >= j.eng });
    if (j.luoghi) {
      var n = c.luoghi.filter(function (p) { return s.visti[p.id]; }).length;
      out.push({ t: '🏛️ Conoscere la città: ' + j.luoghi + ' luoghi visitati qui (' + n + ')', ok: n >= j.luoghi });
    }
    if (j.hobby) Object.keys(j.hobby).forEach(function (h) {
      var lv = E.hobbyLv(h);
      out.push({ t: G.HOBBIES[h].ico + ' ' + G.HOBBIES[h].n + ': livello ' + G.HOBBY_LV[j.hobby[h]], ok: lv >= j.hobby[h] });
    });
    if (j.special === 'lingue') {
      if (c.lingue.indexOf('it') >= 0) out.push({ t: '🇬🇧 Qui insegneresti inglese: serve il C1', ok: E.liv('en') >= 5 });
      else out.push({ t: '🇮🇹 Insegni italiano, la tua lingua madre', ok: true });
    }
    if (j.special === 'traduttore') out.push({ t: '📚 Due lingue straniere a livello C1 (' + E.lingueStraniereC1() + ')', ok: E.lingueStraniereC1() >= 2 });
    if (j.special === 'interprete') out.push({ t: '📚 Tre lingue straniere a livello C1 (' + E.lingueStraniereC1() + ')', ok: E.lingueStraniereC1() >= 3 });
    return out;
  };
  E.linguaOk = function (jobId, cid) {
    var j = G.JOB[jobId], c = E.paese(cid);
    var nomi = E.nomeLingueLocali(cid);
    var loc = E.livLocale(cid), en = E.liv('en');
    var testo = 'Lingua locale (' + nomi + ') ' + G.LANG_LV[j.ling];
    if (loc >= j.ling) return { ok: true, testo: testo };
    if (c.ingl === 2 && j.ling <= 4 && c.lingue.indexOf('en') < 0) {
      var need = Math.max(3, j.ling);
      testo += ' oppure inglese ' + G.LANG_LV[need];
      if (en >= need) return { ok: true, testo: testo };
    } else if (j.intl && c.lingue.indexOf('en') < 0) {
      var needI = c.ingl >= 1 ? 4 : 5;
      testo += ' oppure inglese ' + G.LANG_LV[needI] + ' (ambiente internazionale)';
      if (en >= needI) return { ok: true, testo: testo };
    }
    return { ok: false, testo: testo };
  };
  E.idoneo = function (jobId, cid) {
    return E.requisiti(jobId, cid).every(function (r) { return r.ok; });
  };
  E.nomeLavoro = function (jobId, cid) {
    var j = G.JOB[jobId];
    if (j.special === 'lingue') return E.paese(cid).lingue.indexOf('it') >= 0 ? 'Insegnante d’inglese' : 'Insegnante d’italiano';
    return j.n;
  };
  /* Non tutte le posizioni sono aperte ogni mese */
  E.aperto = function (jobId, cid) {
    if (G.S.lavoro && G.S.lavoro.id === jobId && G.S.paese === cid) return true;
    return E.hash(jobId + '|' + cid + '|' + G.S.mese + '|' + G.S.seed) < 0.75;
  };
  E.probColloquio = function (jobId, cid) {
    var s = G.S, j = G.JOB[jobId];
    var p = 0.62;
    var surplus = 0;
    Object.keys(j.req).forEach(function (k) { surplus += Math.min(2, (s.skill[k] || 0) - j.req[k]); });
    p += 0.07 * G.clamp(surplus, 0, 4);
    if (j.ling > 0 && E.livLocale(cid) > j.ling) p += 0.05;
    p -= 0.05 * (j.tier - 1);
    if (s.fel >= 75) p += 0.1; else if (s.fel < 30) p -= 0.15;
    p += s.bonusColloquio || 0;
    return G.clamp(p, 0.15, 0.95);
  };
  E.offerte = function (cid) {
    cid = cid || G.S.paese;
    return G.JOBS.filter(function (j) { return !j.solo || j.solo.indexOf(cid) >= 0; }).map(function (j) {
      var req = E.requisiti(j.id, cid);
      return {
        id: j.id, job: j, nome: E.nomeLavoro(j.id, cid), stip: E.stipendio(j.id, cid), req: req,
        ok: req.every(function (r) { return r.ok; }), aperto: E.aperto(j.id, cid), prob: E.probColloquio(j.id, cid),
        attuale: !!(G.S.lavoro && G.S.lavoro.id === j.id && !G.S.lavoro.remoto && G.S.paese === cid)
      };
    }).sort(function (a, b) { return b.stip - a.stip; });
  };

  /* ───────────── hobby ───────────── */
  var HOBBY_SOGLIE = [3, 8, 15, 25];
  E.hobbyLv = function (h) {
    var xp = (G.S.hobby[h] && G.S.hobby[h].xp) || 0, lv = 0;
    HOBBY_SOGLIE.forEach(function (t) { if (xp >= t) lv++; });
    return lv;
  };
  E.hobbyProssimo = function (h) {
    var xp = G.S.hobby[h].xp, lv = E.hobbyLv(h);
    if (lv >= 4) return null;
    var prev = lv === 0 ? 0 : HOBBY_SOGLIE[lv - 1];
    return { xp: xp - prev, tot: HOBBY_SOGLIE[lv] - prev };
  };
  E.costoSessione = function (h) {
    var k = G.HOBBIES[h].sess;
    return k ? Math.max(5, Math.round(k * E.vita())) : 0;
  };
  E.compraKit = function (h) {
    var s = G.S, H = G.HOBBIES[h];
    if (s.hobby[h].kit) return { ok: false, msg: 'Hai già tutto il necessario.' };
    if (s.soldi < H.kit) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    E.soldi(-H.kit, 'Attrezzatura: ' + H.n);
    s.hobby[h].kit = true;
    E.log(H.ico + ' Hai comprato ' + H.kitN + ' per ' + G.eur(H.kit) + '.', 'hobby');
    return { ok: true };
  };
  E.puoHobby = function (h) {
    var s = G.S;
    if (!s.hobby[h].kit) return { ok: false, msg: 'Ti serve prima ' + G.HOBBIES[h].kitN + '.' };
    if (s.ap < 1) return { ok: false, msg: 'Non hai più tempo libero questo mese.' };
    var c = E.costoSessione(h);
    if (s.soldi < c) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    return { ok: true, costo: c };
  };
  /* Il tempo e il costo si pagano all'inizio: niente furbizie chiudendo il minigioco */
  E.iniziaHobby = function (h) {
    var chk = E.puoHobby(h); if (!chk.ok) return chk;
    G.S.ap -= 1;
    if (chk.costo) E.soldi(-chk.costo, G.HOBBIES[h].n);
    return { ok: true };
  };
  /* esito: { successo, punteggio 0..1, ricetta, paese, foto, lingua, corrette } */
  E.fineHobby = function (h, esito) {
    var s = G.S, H = G.HOBBIES[h], lv = E.hobbyLv(h), msgs = [];
    var mult = E.moltiplicatore('hobby:' + h);
    E.usa('hobby:' + h);
    var base = 4 + lv;
    var f = E.felAttivita((esito.successo ? base : base * 0.4) * mult, H.n);
    s.hobby[h].xp += esito.successo ? 2 : 1;
    if (E.hobbyLv(h) > lv) { msgs.push(H.ico + ' Sei diventato/a ' + G.HOBBY_LV[E.hobbyLv(h)].toLowerCase() + ' in ' + H.n.toLowerCase() + '!'); E.log(msgs[msgs.length - 1], 'hobby'); }
    if (esito.successo) {
      if (h === 'cucina' && esito.ricetta && !s.ricette[esito.ricetta]) {
        s.ricette[esito.ricetta] = s.mese + 1;
        msgs.push('📗 Ricetta imparata: ' + G.RECIPES[esito.ricetta].n);
        E.log('🍳 Hai imparato a cucinare ' + G.RECIPES[esito.ricetta].n + '.', 'cultura');
      }
      if (h === 'musica' && esito.paese && !s.musica[esito.paese]) {
        s.musica[esito.paese] = s.mese + 1;
        msgs.push('🎶 Tradizione appresa: ' + G.COUNTRIES[esito.paese].musica.n);
        E.log('🎵 Hai imparato a suonare ' + G.COUNTRIES[esito.paese].musica.n + '.', 'cultura');
      }
      if (h === 'foto' && esito.foto && !s.foto[esito.foto]) {
        s.foto[esito.foto] = s.mese + 1;
        msgs.push('🖼️ Foto aggiunta all’album: ' + G.PLACES[esito.foto].n);
        E.log('📷 Hai sviluppato la foto di ' + G.PLACES[esito.foto].n + '.', 'cultura');
      }
      if (h === 'quiz' && esito.paese && !s.quiz[esito.paese]) {
        s.quiz[esito.paese] = s.mese + 1;
        msgs.push('🏅 Quiz superato: ora conosci meglio ' + G.art(esito.paese));
        E.log('🧠 Hai vinto la serata quiz ' + G.art(esito.paese, 1).replace(/^d/, 'sul').replace(/^sulel/, 'sulla').replace(/^sullaa/, 'sulla') + '.', 'cultura');
      }
    }
    if (h === 'tandem' && esito.lingua) {
      var L = E.liv(esito.lingua), giaPronto = E.esamePronto(esito.lingua);
      var xp = Math.round((esito.successo ? (L < 2 ? 22 : L < 4 ? 14 : 8) : 5) * (0.6 + 0.4 * (esito.punteggio || 0)));
      if (giaPronto) msgs.push('🗣️ Ottimo ripasso: l’esame di ' + G.LANGS[esito.lingua].n.toLowerCase() + ' ' + G.LANG_LV[giaPronto] + ' ti aspetta nella scheda Studio.');
      else if (L >= 5) msgs.push('🗣️ Conversazione piacevole: il tuo ' + G.LANGS[esito.lingua].n.toLowerCase() + ' è già al livello massimo.');
      else {
        var up = E.aggiungiXP(esito.lingua, xp, 'il tandem');
        msgs.push('🗣️ ' + G.LANGS[esito.lingua].n + ' +' + xp + ' punti esperienza' + (up ? ': sei pronto/a per l’esame ' + G.LANG_LV[up] + '!' : ''));
      }
      if (s.corso && s.corso.tipo === 'lingua' && s.corso.id === esito.lingua && esito.successo) {
        s.corso.fatti += 0.25;
        msgs.push('📚 Il tandem accelera il tuo corso.');
      }
    }
    E.controllaTraguardi();
    E.salva();
    return { fel: f, msgs: msgs };
  };

  /* ───────────── luoghi, svaghi, feste ───────────── */
  E.costoLuogo = function (p) { return Math.round(p.c * E.diff().costi); };
  /* Viaggi verso i luoghi famosi fuori dalla capitale: treno o aereo andata e ritorno,
     più una notte fuori se si va lontano; oltre i 250 km serve un weekend (2 azioni). */
  E.kmViaggio = function (p) { return p.v ? Math.round(G.distKm(E.paese(p.paese), p)) : 0; };
  E.apLuogo = function (p) { return p.v && E.kmViaggio(p) > 250 ? 2 : 1; };
  E.costoViaggio = function (p) {
    if (!p.v) return E.costoLuogo(p);
    var km = E.kmViaggio(p);
    var trasporto = (40 + 0.25 * km) * E.diff().costi;
    var notte = km > 120 ? 0.06 * E.vita(p.paese) : 0;
    return G.round10(trasporto + notte) + E.costoLuogo(p);
  };
  var CURVA_VISITE = [1, 1, 0.75, 0.5, 0.35];
  function felLuogo(p, prima) { return prima ? (p.v ? 12 : p.o ? 10 : 7) : (p.v ? 3 : 2); }
  E.stimaVisita = function (p) { return E.stimaFel(felLuogo(p, !G.S.visti[p.id]), 'visite', CURVA_VISITE); };
  E.visita = function (placeId) {
    var s = G.S, p = G.PLACES[placeId];
    if (!p || p.paese !== s.paese) return { ok: false, msg: 'Questo luogo non è nel paese in cui vivi.' };
    var ap = E.apLuogo(p);
    if (s.ap < ap) return { ok: false, msg: ap > 1 ? 'Per questo viaggio servono ' + ap + ' azioni libere (un weekend intero).' : 'Non hai più tempo libero questo mese.' };
    var costo = E.costoViaggio(p);
    if (s.soldi < costo) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    s.ap -= ap;
    if (costo) E.soldi(-costo, (p.v ? 'Viaggio: ' : 'Visita: ') + p.n);
    var prima = !s.visti[p.id];
    var mult = E.moltiplicatore('visite', CURVA_VISITE);
    E.usa('visite');
    var f = E.felAttivita(felLuogo(p, prima) * mult, prima ? 'Scoperta: ' + p.n : 'Di nuovo a ' + p.n);
    s.visti[p.id] = (s.visti[p.id] || 0) + 1;
    if (prima) E.log((p.v ? '🚆 Viaggio a ' + p.citta + ': hai visitato ' : '🏛️ Hai visitato ') + p.n + '.', 'cultura');
    E.controllaTraguardi(); E.salva();
    return { ok: true, prima: prima, fel: f, costo: costo };
  };
  /* ───────────── weekend e gite fuori porta ─────────────
     Si sceglie una meta (uno dei viaggi del paese), la durata, il mezzo e dove dormire; poi,
     momento per momento, cosa fare: il luogo famoso, due tappe vicine, la specialità del posto
     o una passeggiata. Viaggio e notte si pagano alla partenza, ingressi e cibo sul posto. */
  var MEZZI = {
    tav: { n: 'Treno veloce', ico: '🚄', v: 170, eur: 0.15, fisso: 6, terra: true },
    treno: { n: 'Treno', ico: '🚆', v: 85, eur: 0.10, fisso: 4, terra: true },
    bus: { n: 'Pullman', ico: '🚌', v: 65, eur: 0.06, fisso: 3, terra: true },
    auto: { n: 'Auto a noleggio', ico: '🚗', v: 80, eur: 0.12, noleggio: 45, terra: true },
    aereo: { n: 'Aereo', ico: '✈️', v: 650, eur: 0.07, fisso: 45, attesa: 2.5 },
    nave: { n: 'Traghetto', ico: '⛴️', v: 40, eur: 0.10, fisso: 12, attesa: 0.7 },
    barca: { n: 'Barca', ico: '🚤', v: 25, eur: 0.3, fisso: 8, attesa: 0.3 }
  };
  var ALLOGGI = {
    ostello: { n: 'Ostello', ico: '🛏️', quota: 0.04, fel: 0, d: 'Letto in camerata e cucina in comune: si spende poco e si conosce gente.' },
    bb: { n: 'B&B', ico: '🏡', quota: 0.075, fel: 1, d: 'Una camera in una casa del posto, con la colazione fatta in casa.' },
    hotel: { n: 'Hotel con vista', ico: '🏨', quota: 0.13, fel: 2, d: 'Camera comoda e vista sul panorama: il weekend diventa una piccola vacanza.' }
  };
  var CURVA_WEEKEND = [1, 0.7, 0.5, 0.35];
  var MOMENTI = { 1: ['Mattina', 'Pomeriggio'], 2: ['Sabato mattina', 'Sabato pomeriggio', 'Sabato sera', 'Domenica mattina'] };
  E.MEZZI = MEZZI; E.ALLOGGI = ALLOGGI;
  /* Prezzi di trasporti e alloggi rispetto all'Italia */
  function fattorePrezzi(cid) { return G.clamp(G.COUNTRIES[cid].vita / G.COUNTRIES.IT.vita, 0.4, 1.8) * E.diff().costi; }
  /* Mezzi possibili per una meta, con costo andata e ritorno, ore di viaggio e momenti persi */
  E.mezziWeekend = function (p, giorni) {
    var km = E.kmViaggio(p), f = fattorePrezzi(p.paese), tipo = p.mezzi || '';
    var ids = tipo === 'aereo' ? ['aereo'] : tipo === 'barca' ? ['barca'] : tipo === 'nave' ? ['nave'] :
      tipo === 'strada' ? ['bus', 'auto'] : tipo === 'tav' ? ['tav', 'bus', 'auto'] : ['treno', 'bus', 'auto'];
    if ((km > 350 && tipo !== 'aereo' && tipo !== 'barca') || (tipo === 'nave' && km > 150)) ids.push('aereo');
    var out = ids.map(function (id) {
      var m = MEZZI[id], dist = m.terra ? km * 1.25 : km;
      var ore = (m.attesa || 0.3) + dist / m.v;
      var costo = 2 * ((m.fisso || 0) + m.eur * dist) * f + (m.noleggio ? m.noleggio * giorni * f : 0);
      var persi = giorni === 1 ? (ore > 2 ? 1 : 0) : (ore > 7.5 ? 2 : ore > 4.5 ? 1 : 0);
      return { id: id, n: m.n, ico: m.ico, ore: Math.round(ore * 2) / 2, costo: G.round10(costo), persi: persi };
    });
    var limite = giorni === 1 ? 3.5 : 10;
    var buoni = out.filter(function (m) { return m.ore <= limite; });
    if (!buoni.length && giorni === 2) buoni = out.sort(function (a, b) { return a.ore - b.ore; }).slice(0, 1);
    return buoni;
  };
  /* Gita in giornata (1 azione) solo per le mete vicine; il weekend (2 azioni) sempre */
  E.durateWeekend = function (p) {
    var d = [];
    if (E.kmViaggio(p) <= 250 && E.mezziWeekend(p, 1).length) d.push(1);
    d.push(2);
    return d;
  };
  E.alloggiWeekend = function (p) {
    var v = E.vita(p.paese);
    return Object.keys(ALLOGGI).map(function (id) {
      var a = ALLOGGI[id];
      return { id: id, n: a.n, ico: a.ico, d: a.d, fel: a.fel, costo: Math.max(10, Math.round(a.quota * v / 5) * 5) };
    });
  };
  /* Cosa si può fare alla meta: valori di felicità più alti la prima volta */
  E.attivitaWeekend = function (p) {
    var s = G.S, tappe = s.tappe || {}, costi = E.diff().costi, out = [];
    out.push({ k: p.id, tipo: 'luogo', ico: '⭐', n: p.n, w: p.w, d: p.d, f: p.f, costo: E.costoLuogo(p), fel: s.visti[p.id] ? 3 : 7, nuovo: !s.visti[p.id] });
    (p.tappe || []).forEach(function (t) {
      out.push({ k: t.id, tipo: 'tappa', ico: '📍', n: t.n, w: t.w, d: t.d, f: t.f, costo: Math.round(t.c * costi), fel: tappe[t.id] ? 2 : 4, nuovo: !tappe[t.id] });
    });
    if (p.cibo) out.push({ k: p.cibo.id, tipo: 'cibo', ico: '🍽️', n: p.cibo.n, w: p.cibo.w, d: p.cibo.d, costo: Math.max(5, Math.round(0.02 * E.vita(p.paese))), fel: tappe[p.cibo.id] ? 1 : 3, nuovo: !tappe[p.cibo.id] });
    out.push({ k: p.id + '~giro', tipo: 'giro', ico: '🚶', n: 'Passeggiata senza meta', w: p.wc || p.citta, d: 'Vicoli, piazze e un caffè seduto a guardare la gente: a volte è il ricordo più bello del viaggio.', costo: 0, fel: 2 });
    return out;
  };
  /* Stima per i pulsanti: costo minimo per partire e felicità massima possibile */
  E.stimaWeekend = function (p, giorni) {
    giorni = giorni || E.durateWeekend(p)[0];
    var mezzi = E.mezziWeekend(p, giorni);
    var minM = Math.min.apply(null, mezzi.map(function (m) { return m.costo; }));
    var alloggio = giorni === 2 ? E.alloggiWeekend(p)[0].costo : 0;
    var att = E.attivitaWeekend(p).map(function (a) { return a.fel; }).sort(function (a, b) { return b - a; });
    var fel = att.slice(0, MOMENTI[giorni].length).reduce(function (a, b) { return a + b; }, 0) + (giorni === 2 ? 2 : 0) + 1;
    return { ap: giorni, costo: minM + alloggio, fel: E.stimaFel(fel, 'weekend', CURVA_WEEKEND) };
  };
  E.partiWeekend = function (pid, giorni, mezzoId, alloggioId) {
    var s = G.S, p = G.PLACES[pid];
    if (!p || !p.v || p.paese !== s.paese) return { ok: false, msg: 'Questa meta non è nel paese in cui vivi.' };
    if (s.weekend) return { ok: false, msg: 'Sei già in viaggio.' };
    if (E.durateWeekend(p).indexOf(giorni) < 0) return { ok: false, msg: 'Per questa meta serve un weekend intero.' };
    var m = E.mezziWeekend(p, giorni).filter(function (x) { return x.id === mezzoId; })[0];
    if (!m) return { ok: false, msg: 'Scegli come arrivarci.' };
    var a = giorni === 2 ? E.alloggiWeekend(p).filter(function (x) { return x.id === alloggioId; })[0] : null;
    if (giorni === 2 && !a) return { ok: false, msg: 'Scegli dove dormire.' };
    if (s.ap < giorni) return { ok: false, msg: giorni === 2 ? 'Per un weekend servono 2 azioni libere.' : 'Non hai più tempo libero questo mese.' };
    var costo = m.costo + (a ? a.costo : 0);
    if (s.soldi < costo) return { ok: false, msg: 'Non hai abbastanza soldi per il viaggio.' };
    s.ap -= giorni;
    E.soldi(-costo, (giorni === 2 ? 'Weekend a ' : 'Gita a ') + p.citta + ': ' + m.n.toLowerCase() + (a ? ' e ' + a.n.toLowerCase() : ''));
    var mult = E.moltiplicatore('weekend', CURVA_WEEKEND);
    E.usa('weekend');
    var momenti = MOMENTI[giorni].slice(Math.min(m.persi, MOMENTI[giorni].length - 1));
    s.weekend = { id: pid, giorni: giorni, mezzo: m.id, ore: m.ore, alloggio: a ? a.id : null, momenti: momenti, fatte: [], spesa: costo, fel: 0, mult: mult };
    E.salva();
    return { ok: true, w: s.weekend, persi: MOMENTI[giorni].length - momenti.length };
  };
  E.attivitaInViaggio = function (k) {
    var s = G.S, w = s.weekend;
    if (!w) return { ok: false, msg: 'Non sei in viaggio.' };
    if (w.fatte.length >= w.momenti.length) return { ok: false, msg: 'Il tempo del viaggio è finito.' };
    var p = G.PLACES[w.id], a = E.attivitaWeekend(p).filter(function (x) { return x.k === k; })[0];
    if (!a) return { ok: false, msg: 'Attività sconosciuta.' };
    if (a.tipo !== 'giro' && w.fatte.indexOf(k) >= 0) return { ok: false, msg: 'L’hai già fatto in questo viaggio.' };
    if (s.soldi < a.costo) return { ok: false, msg: 'Non hai abbastanza soldi per questa tappa.' };
    s.tappe = s.tappe || {};
    if (a.costo) E.soldi(-a.costo, (a.tipo === 'cibo' ? 'Assaggio: ' : 'Ingresso: ') + a.n);
    var prima = false;
    if (a.tipo === 'luogo') {
      prima = !s.visti[p.id];
      s.visti[p.id] = (s.visti[p.id] || 0) + 1;
      if (prima) E.log('🧳 ' + p.citta + ': hai visitato ' + p.n + '.', 'cultura');
    } else if (a.tipo !== 'giro') {
      prima = !s.tappe[k];
      s.tappe[k] = (s.tappe[k] || 0) + 1;
    }
    var f = E.felAttivita(a.fel * w.mult, (a.tipo === 'cibo' ? 'Assaggio: ' : a.tipo === 'giro' ? 'Passeggiata a ' + p.citta : prima ? 'Scoperta: ' : 'Di nuovo a ') + (a.tipo === 'giro' ? '' : a.n));
    w.fatte.push(k); w.spesa += a.costo; w.fel += f;
    E.controllaTraguardi(); E.salva();
    return { ok: true, a: a, fel: f, costo: a.costo, prima: prima, finito: w.fatte.length >= w.momenti.length };
  };
  E.fineWeekend = function () {
    var s = G.S, w = s.weekend;
    if (!w) return null;
    var p = G.PLACES[w.id], extra = 0;
    if (w.alloggio && ALLOGGI[w.alloggio].fel) extra += E.felAttivita(ALLOGGI[w.alloggio].fel * w.mult, ALLOGGI[w.alloggio].n + ' a ' + p.citta);
    if (w.fatte.length && w.fatte.length >= w.momenti.length) extra += E.felAttivita(w.mult, 'Viaggio senza perdere un momento');
    w.fel += extra;
    var att = E.attivitaWeekend(p), nomi = w.fatte.map(function (k) { return att.filter(function (a) { return a.k === k; })[0]; }).filter(Boolean)
      .map(function (a) { return a.tipo === 'giro' ? 'una passeggiata' : a.n; });
    E.log('🧳 ' + (w.giorni === 2 ? 'Weekend' : 'Gita') + ' a ' + p.citta + (nomi.length ? ': ' + nomi.join(', ') : ', ma senza vedere niente') + '.', 'cultura');
    s.stats.weekend = (s.stats.weekend || 0) + 1;
    var r = { id: w.id, citta: p.citta, giorni: w.giorni, fatte: w.fatte.slice(), momenti: w.momenti.length, spesa: w.spesa, fel: w.fel, extra: extra };
    s.weekend = null;
    E.salva();
    return r;
  };

  /* ───────────── respirazione guidata ─────────────
     Un minuto a tempo, una volta al mese: dà felicità senza consumare tempo libero. */
  var FEL_RESPIRO = 6;
  E.stimaRespiro = function () { return E.stimaFel(FEL_RESPIRO); };
  E.puoRespirare = function () { return !E.uso('respiro'); };
  E.respiro = function () {
    if (E.uso('respiro')) return { ok: false, msg: 'La respirazione guidata si fa una volta al mese.' };
    E.usa('respiro');
    var f = E.felAttivita(FEL_RESPIRO, 'Respirazione guidata');
    E.log('🌬️ Un minuto di respirazione guidata.', 'info');
    E.salva();
    return { ok: true, fel: f };
  };

  E.costoSvago = function (sv) { return Math.round(sv.costo * E.vita()); };
  var CURVA_SVAGHI = [1, 0.5, 0.25, 0.1];
  E.stimaSvago = function (sv) { return E.stimaFel(sv.fel, 'svago:' + sv.id, CURVA_SVAGHI); };
  E.stimaHobby = function (h) { return E.stimaFel(4 + E.hobbyLv(h), 'hobby:' + h); };
  E.svago = function (id) {
    var s = G.S, sv = G.SVAGHI.filter(function (x) { return x.id === id; })[0];
    var ap = sv.ap || 1, costo = E.costoSvago(sv);
    if (s.ap < ap) return { ok: false, msg: ap > 1 ? 'Servono ' + ap + ' azioni libere.' : 'Non hai più tempo libero questo mese.' };
    if (s.soldi < costo) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    s.ap -= ap;
    if (costo) E.soldi(-costo, sv.n);
    var mult = E.moltiplicatore('svago:' + id, CURVA_SVAGHI);
    E.usa('svago:' + id);
    var f = E.felAttivita(sv.fel * mult, sv.n);
    E.salva();
    return { ok: true, fel: f, costo: costo };
  };
  E.festaDisponibile = function () {
    var s = G.S, c = E.paese(), d = E.data();
    if (c.festa.m - 1 !== d.m) return null;
    var key = c.id + '-' + d.anno;
    return { festa: c.festa, fatta: !!s.feste[key], key: key, costo: Math.round(0.08 * E.vita()), fel: E.stimaFel(12) };
  };
  E.vaiFesta = function () {
    var s = G.S, fd = E.festaDisponibile();
    if (!fd || fd.fatta) return { ok: false, msg: 'Nessuna festa questo mese.' };
    if (s.ap < 1) return { ok: false, msg: 'Non hai più tempo libero questo mese.' };
    if (s.soldi < fd.costo) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    s.ap -= 1;
    E.soldi(-fd.costo, fd.festa.n);
    s.feste[fd.key] = true;
    var f = E.felAttivita(12, fd.festa.n);
    E.log('🎉 Hai partecipato a «' + fd.festa.n + '» (' + E.paese().cap + ').', 'cultura');
    E.controllaTraguardi(); E.salva();
    return { ok: true, fel: f };
  };

  /* ───────────── lavoro ───────────── */
  E.straordinari = function () {
    var s = G.S;
    if (!s.lavoro) return { ok: false, msg: 'Non hai un lavoro.' };
    if (s.ap < 1) return { ok: false, msg: 'Non hai più tempo libero questo mese.' };
    if (E.uso('straordinari') >= 2) return { ok: false, msg: 'Al massimo due turni extra al mese.' };
    s.ap -= 1; E.usa('straordinari');
    var g = G.round10(s.lavoro.stip * 0.11);
    E.soldi(g, 'Straordinari');
    E.fel(-4 * E.diff().stress, 'Straordinari');
    E.salva();
    return { ok: true, soldi: g };
  };
  E.colloquio = function (jobId) {
    var s = G.S, cid = s.paese;
    if (s.ap < 1) return { ok: false, msg: 'Non hai più tempo libero questo mese.' };
    if (!E.aperto(jobId, cid)) return { ok: false, msg: 'Nessuna posizione aperta questo mese.' };
    if (!E.idoneo(jobId, cid)) return { ok: false, msg: 'Non hai ancora i requisiti.' };
    if (s.lavoro && !s.lavoro.remoto && s.lavoro.id === jobId) return { ok: false, msg: 'Fai già questo lavoro.' };
    var p = E.probColloquio(jobId, cid);
    s.ap -= 1; s.bonusColloquio = 0;
    if (Math.random() < p) {
      var prima = s.lavoro ? G.JOB[s.lavoro.id].n : null;
      s.lavoro = { id: jobId, paese: cid, stip: E.stipendio(jobId, cid), mesi: 0, remoto: false };
      E.fel(5, 'Nuovo lavoro');
      E.log('💼 Assunto/a come ' + E.nomeLavoro(jobId, cid) + ' ' + G.aCitta(cid) + ' (' + G.eur(s.lavoro.stip) + ' netti al mese).', 'lavoro');
      E.controllaTraguardi(); E.salva();
      return { ok: true, assunto: true, prima: prima };
    }
    E.fel(-2, 'Colloquio andato male');
    E.log('📄 Colloquio per ' + E.nomeLavoro(jobId, cid) + ' andato male. Riprova il mese prossimo.', 'lavoro');
    E.salva();
    return { ok: true, assunto: false };
  };
  E.licenziati = function () {
    var s = G.S;
    if (!s.lavoro) return { ok: false };
    E.log('🚪 Ti sei licenziato/a da ' + G.JOB[s.lavoro.id].n + '.', 'lavoro');
    s.lavoro = null; E.salva();
    return { ok: true };
  };
  E.cambiaCasa = function (casa) {
    var s = G.S;
    if (casa === s.casa) return { ok: false };
    if (s.ap < 1) return { ok: false, msg: 'Serve un’azione libera per il trasloco in città.' };
    var nuova = E.affitto(s.paese, casa) * CFG.cauzioneMesi;
    var furgone = G.round10(0.15 * E.vita());
    var netto = nuova - s.cauzione + furgone;
    if (s.soldi < netto) return { ok: false, msg: 'Servono ' + G.eur(netto) + ' tra cauzione e furgone.' };
    s.ap -= 1;
    E.soldi(s.cauzione, 'Cauzione restituita');
    E.soldi(-nuova, 'Nuova cauzione');
    E.soldi(-furgone, 'Furgone e scatoloni');
    s.cauzione = nuova; s.casa = casa;
    E.log('📦 Ti sei trasferito/a in: ' + G.HOUSING[casa].n.toLowerCase() + '.', 'casa');
    E.salva();
    return { ok: true };
  };

  /* ───────────── corsi ───────────── */
  E.prezzoCitta = function () { return G.clamp(Math.pow(E.vita() / 650, 0.6), 0.6, 1.5); };
  E.infoCorso = function (tipo, id, intensivo) {
    var s = G.S, target, costo, mesi;
    if (tipo === 'lingua') {
      target = E.liv(id) + 1;
      if (target > 5) return null;
      var L = G.LANGS[id];
      var tempo = L.diff;
      var fam = false, vicina = false;
      Object.keys(s.lingue).forEach(function (k) {
        if (k === id || E.liv(k) < 3) return;
        if (L.grp && G.LANGS[k].grp === L.grp) vicina = true;
        else if (G.LANGS[k].fam === L.fam) fam = true;
      });
      if (vicina) tempo *= 0.6; else if (fam && id !== 'en') tempo *= 0.85;
      var immersione = E.paese().lingue.indexOf(id) >= 0 || E.paese().tandem === id;
      if (immersione) tempo *= 0.7;
      costo = CFG.linguaCosto[target] * (0.75 + 0.25 * L.diff) * E.prezzoCitta() * (immersione ? 0.85 : 1);
      mesi = Math.max(1, Math.round(CFG.linguaMesi[target] * tempo));
      var note = [];
      if (vicina) note.push('lingua molto simile a una che conosci');
      else if (fam && id !== 'en') note.push('stessa famiglia di una lingua che conosci');
      if (immersione) note.push('immersione: la parli ogni giorno');
      var info = { tipo: tipo, id: id, target: target, nome: G.LANGS[id].n + ' ' + G.LANG_LV[target], note: note };
    } else {
      target = (s.skill[id] || 0) + 1;
      if (target > 5) return null;
      var Sk = G.SKILLS[id];
      costo = CFG.skillCosto[target] * Sk.costo * E.prezzoCitta();
      mesi = Math.max(1, Math.round(CFG.skillMesi[target] * Sk.tempo));
      info = { tipo: tipo, id: id, target: target, nome: Sk.n + ' – ' + G.SKILL_LV[target], note: [] };
    }
    if (intensivo) { mesi = Math.max(1, Math.ceil(mesi / 2)); costo *= 1.25; }
    info.costo = G.round10(costo); info.mesi = mesi; info.ap = intensivo ? 2 : 1; info.intensivo = !!intensivo;
    return info;
  };
  E.iscriviti = function (tipo, id, intensivo) {
    var s = G.S;
    if (s.corso) return { ok: false, msg: 'Stai già seguendo un corso.' };
    if (tipo === 'lingua' && E.esamePronto(id)) return { ok: false, msg: 'Prima supera l’esame che hai in sospeso in questa lingua.' };
    var info = E.infoCorso(tipo, id, intensivo);
    if (!info) return { ok: false, msg: 'Hai già il livello massimo.' };
    if (s.soldi < info.costo) return { ok: false, msg: 'Non hai abbastanza soldi.' };
    E.soldi(-info.costo, 'Corso: ' + info.nome);
    s.corso = { tipo: tipo, id: id, target: info.target, mesi: info.mesi, fatti: 0, ap: info.ap, nome: info.nome };
    E.log('🎓 Iscritto/a al corso «' + info.nome + '» (' + info.mesi + ' mesi).', 'studio');
    E.salva();
    return { ok: true, info: info };
  };
  E.abbandonaCorso = function () {
    var s = G.S; if (!s.corso) return;
    E.log('🎓 Hai abbandonato il corso «' + s.corso.nome + '».', 'studio');
    s.corso = null; E.salva();
  };
  /* Un corso di lingua finisce con l'esame: il livello arriva solo superandolo */
  E.completaCorso = function () {
    var s = G.S, c = s.corso;
    if (c.tipo === 'lingua') {
      if (!s.lingue[c.id]) s.lingue[c.id] = { l: 0, xp: 0 };
      var L = s.lingue[c.id];
      if (L.l < c.target) { L.esame = c.target; L.xp = 100; }
      c.esame = true;
    } else s.skill[c.id] = Math.max(s.skill[c.id] || 0, c.target);
    s.corso = null;
    E.fel(5, 'Corso completato');
    E.log('🎓 Corso completato: ' + c.nome + '!' + (c.esame ? ' Ora supera l’esame nella scheda Studio.' : ''), 'studio');
    return c;
  };

  /* ───────────── traslochi ───────────── */
  E.stessoContinente = function (a, b) { return G.COUNTRIES[a].cont === G.COUNTRIES[b].cont; };
  E.costoTrasporto = function (from, to) {
    var km = G.distKm(G.COUNTRIES[from], G.COUNTRIES[to]);
    var T = CFG.trasloco;
    var c = E.stessoContinente(from, to) ? T.base + km * T.km : T.interBase + km * T.interKm;
    return { km: km, costo: G.round50(c * E.diff().costi) };
  };
  E.preventivo = function (to, casa, scelta) {
    var s = G.S, c = E.paese(to);
    var tr = E.costoTrasporto(s.paese, to);
    var cauz = E.affitto(to, casa) * CFG.cauzioneMesi;
    var visto = c.ue ? 0 : (c.visto ? c.visto.c : 0);
    var totale = tr.costo + cauz + visto - s.cauzione;
    var stip = 0;
    if (scelta && scelta.tipo === 'lavoro') stip = E.stipendio(scelta.id, to);
    if (scelta && scelta.tipo === 'remoto' && s.lavoro) stip = E.stipendioRemoto(to);
    return {
      km: tr.km, trasporto: tr.costo, cauzione: cauz, rimborso: s.cauzione, visto: visto,
      totale: totale, stip: stip, saldo: stip - E.affitto(to, casa) - E.vita(to)
    };
  };
  /* Controlla se ci si può trasferire: restituisce la lista dei requisiti */
  E.requisitiTrasloco = function (to, casa, scelta) {
    var s = G.S, c = E.paese(to), out = [];
    if (to === s.paese) return [{ t: 'Vivi già qui', ok: false }];
    if (s.continenti.indexOf(c.cont) < 0) return [{ t: 'Continente non ancora sbloccato', ok: false }];
    var pr = E.preventivo(to, casa, scelta);
    // per vivere in un paese bisogna conoscerne almeno le frasi di base
    out.push({ t: '🗣️ Lingua del paese: ' + E.nomeLingueLocali(to) + ' almeno A1 (esame delle frasi di base)', ok: E.livLingua(to) >= 1, lingua: true });
    if (scelta.tipo === 'lavoro') {
      E.requisiti(scelta.id, to).forEach(function (r) { out.push(r); });
      out.push({ t: '📬 Posizione aperta questo mese', ok: E.aperto(scelta.id, to) });
    } else if (scelta.tipo === 'remoto') {
      var okR = s.lavoro && G.JOB[s.lavoro.id].remoto;
      out.push({ t: '🛰️ Il tuo lavoro si può fare da remoto', ok: !!okR });
    } else {
      out.push({ t: '🇪🇺 Libera circolazione (UE/SEE/Svizzera) per cercare lavoro sul posto', ok: c.ue });
      var okN = E.livLocale(to) >= 2 || (c.ingl === 2 && E.liv('en') >= 4);
      out.push({ t: '🗣️ ' + E.nomeLingueLocali(to) + ' A2' + (c.ingl === 2 && c.lingue.indexOf('en') < 0 ? ' oppure inglese B2' : ''), ok: okN });
    }
    if (!c.ue && c.visto) {
      if (c.visto.min > 0 && scelta.tipo !== 'nessuno')
        out.push({ t: '🛂 ' + c.visto.n + ': stipendio di almeno ' + G.eur(c.visto.min), ok: pr.stip >= c.visto.min });
    }
    out.push({ t: '💶 Soldi per trasloco, cauzione' + (pr.visto ? ' e visto' : '') + ': ' + G.eur(Math.max(0, pr.totale)), ok: s.soldi >= pr.totale });
    out.push({ t: '⏳ Almeno un’azione libera questo mese', ok: s.ap >= 1 });
    return out;
  };
  E.trasloca = function (to, casa, scelta) {
    var s = G.S;
    var req = E.requisitiTrasloco(to, casa, scelta);
    if (!req.every(function (r) { return r.ok; })) return { ok: false, msg: 'Non hai ancora tutti i requisiti.' };
    var c = E.paese(to), pr = E.preventivo(to, casa, scelta);
    if (scelta.tipo === 'lavoro') {
      var p = Math.max(0.15, E.probColloquio(scelta.id, to) - 0.05);
      if (Math.random() >= p) {
        s.ap -= 1; s.bonusColloquio = 0;
        E.fel(-2, 'Colloquio a distanza andato male');
        E.log('📞 Il colloquio a distanza per un lavoro ' + G.aCitta(to) + ' non è andato bene.', 'lavoro');
        E.salva();
        return { ok: true, trasferito: false };
      }
    }
    var da = E.paese();
    E.soldi(-pr.trasporto, 'Trasloco ' + da.cap + ' → ' + c.cap);
    if (pr.visto) E.soldi(-pr.visto, c.visto.n);
    E.soldi(pr.rimborso, 'Cauzione restituita');
    E.soldi(-pr.cauzione, 'Cauzione nuova casa');
    s.cauzione = pr.cauzione;
    s.paese = to; s.casa = casa; s.ap = 0; s.novita = 2; s.bonusColloquio = 0; s.mesiQui = 0;
    if (s.vissuti[to] === undefined) s.vissuti[to] = 0;
    s.stats.traslochi++;
    if (scelta.tipo === 'lavoro') {
      s.lavoro = { id: scelta.id, paese: to, stip: E.stipendio(scelta.id, to), mesi: 0, remoto: false };
    } else if (scelta.tipo === 'remoto') {
      s.lavoro.remoto = true; s.stats.remoto = true;
      if (pr.stip !== s.lavoro.stip) {
        E.log('📉 Il tuo datore di lavoro adegua lo stipendio al costo della vita del nuovo paese: ' + G.eur(pr.stip) + '.', 'lavoro');
        s.lavoro.stip = pr.stip;
      }
    } else s.lavoro = null;
    var testo = '✈️ Trasferito/a ' + G.aCitta(to) + ' (' + c.nome + '), ' + pr.km + ' km da ' + da.cap + '.';
    if (s.lavoro) testo += ' Lavoro: ' + E.nomeLavoro(s.lavoro.id, to) + (s.lavoro.remoto ? ' da remoto' : '') + '.';
    else testo += ' Cercherai lavoro sul posto.';
    E.log(testo, 'viaggio');
    E.controllaTraguardi(); E.salva();
    return { ok: true, trasferito: true };
  };

  /* ───────────── completamento nazioni e continenti ───────────── */
  E.completamento = function (cid) {
    var s = G.S, c = G.COUNTRIES[cid];
    var l = c.luoghi.filter(function (p) { return s.visti[p.id]; }).length;
    var r = c.ricette.filter(function (x) { return s.ricette[x.id]; }).length;
    var lang = Math.min(3, E.livLocale(cid));
    var mus = !!s.musica[cid], qz = !!s.quiz[cid];
    var pct = 0.35 * l / c.luoghi.length + 0.25 * r / c.ricette.length + 0.2 * lang / 3 + 0.1 * (mus ? 1 : 0) + 0.1 * (qz ? 1 : 0);
    pct = Math.round(pct * 100);
    var completo = l === c.luoghi.length && r === c.ricette.length && lang >= 3 && mus && qz;
    if (completo) pct = 100; else pct = Math.min(pct, 99);
    return { pct: pct, completo: completo, luoghi: [l, c.luoghi.length], ricette: [r, c.ricette.length], lingua: lang, musica: mus, quiz: qz };
  };
  E.nazioniComplete = function () {
    return G.ORDER.filter(function (id) { return E.completamento(id).completo; });
  };
  E.sblocchiDisponibili = function () {
    var n = E.nazioniComplete().length;
    var giaSbloccati = G.S.continenti.length - 1;
    return Math.max(0, Math.floor(n / CFG.sbloccoOgni) - giaSbloccati);
  };
  E.sbloccaContinente = function (cont) {
    var s = G.S;
    if (E.sblocchiDisponibili() < 1 || s.continenti.indexOf(cont) >= 0) return { ok: false };
    s.continenti.push(cont);
    E.log('🌍 Hai sbloccato un nuovo continente: ' + G.CONTINENTS[cont].n + '!', 'viaggio');
    E.controllaTraguardi(); E.salva();
    return { ok: true };
  };

  /* ───────────── traguardi ───────────── */
  var CHECK = {
    primo_trasloco: function (s) { return s.stats.traslochi >= 1; },
    nomade: function (s) { return Object.keys(s.vissuti).length >= 5; },
    poliglotta: function (s) { return Object.keys(s.lingue).filter(function (k) { return k !== 'it' && s.lingue[k].l >= 3; }).length >= 3; },
    chef: function (s) { return Object.keys(s.ricette).length >= 10; },
    esploratore: function (s) { return Object.keys(s.visti).length >= 25; },
    fotografo: function (s) { return Object.keys(s.foto).length >= 10; },
    melomane: function (s) { return Object.keys(s.musica).length >= 5; },
    cervellone: function (s) { return Object.keys(s.quiz).length >= 5; },
    formichina: function (s) { return s.soldi >= 10000; },
    patrimonio: function (s) { return s.soldi >= 50000; },
    zen: function (s) { return s.fel >= 95; },
    carriera: function (s) { return s.lavoro && s.lavoro.stip >= 3000; },
    prima_bandiera: function () { return E.nazioniComplete().length >= 1; },
    cinque_stelle: function () { return E.nazioniComplete().length >= 5; },
    oltre: function (s) { return s.continenti.length >= 2; },
    festaiolo: function (s) { return Object.keys(s.feste).length >= 5; },
    nomade_digitale: function (s) { return !!s.stats.remoto; },
    rialzarsi: function (s) { return s.stats.burnout > 0 && s.fel >= 60; }
  };
  E.controllaTraguardi = function () {
    var s = G.S, nuovi = [];
    G.ACHIEVEMENTS.forEach(function (a) {
      if (!s.traguardi[a.id] && CHECK[a.id](s)) {
        s.traguardi[a.id] = s.mese + 1; nuovi.push(a);
        E.log(a.ico + ' Traguardo sbloccato: ' + a.n + '!', 'traguardo');
      }
    });
    // completamento delle nazioni
    G.ORDER.forEach(function (id) {
      if (!s.complete[id] && E.completamento(id).completo) {
        s.complete[id] = s.mese + 1;
        nuovi.push({ id: 'paese-' + id, n: 'Nazione completata al 100%: ' + G.COUNTRIES[id].nome, ico: '🏁' });
        E.log('🏁 Hai completato ' + G.art(id) + ' al 100%!', 'traguardo');
      }
    });
    if (nuovi.length) s.nuoviTraguardi = (s.nuoviTraguardi || []).concat(nuovi);
    return nuovi;
  };

  E.punteggio = function () {
    var s = G.S, p = 0;
    G.ORDER.forEach(function (id) { p += E.completamento(id).pct * 5; });
    p += Object.keys(s.visti).length * 15 + Object.keys(s.ricette).length * 20 + Object.keys(s.musica).length * 20;
    p += Object.keys(s.foto).length * 10 + Object.keys(s.quiz).length * 20;
    Object.keys(s.lingue).forEach(function (k) { if (k !== 'it') p += s.lingue[k].l * 40; });
    p += Object.keys(s.traguardi).length * 100 + Math.max(0, s.soldi) / 50;
    return Math.round(p);
  };

  /* ───────────── quiz ───────────── */
  E.generaQuiz = function (cid, n) {
    n = n || 5;
    var c = G.COUNTRIES[cid];
    var affini = E.affini(cid);
    var stessiCont = G.ORDER.filter(function (x) { return x !== cid && G.COUNTRIES[x].cont === c.cont && affini.indexOf(x) < 0; });
    var altri = G.ORDER.filter(function (x) { return x !== cid && affini.indexOf(x) < 0; });
    function pool(list, k) { return G.shuffle(list).slice(0, k); }
    function scelte(giusta, sbagliate) {
      var uniq = [];
      sbagliate.forEach(function (x) { if (x !== giusta && uniq.indexOf(x) < 0) uniq.push(x); });
      var opts = G.shuffle([giusta].concat(uniq.slice(0, 3)));
      return { opts: opts, ok: opts.indexOf(giusta) };
    }
    var gen = [];
    gen.push(function () {
      var x = scelte(c.cap, pool(stessiCont.length > 3 ? stessiCont : altri, 6).map(function (k) { return G.COUNTRIES[k].cap; }));
      return { q: 'Qual è la capitale ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: c.cap + ' è la capitale ' + G.art(cid, 1) + '.' };
    });
    gen.push(function () {
      // prima le monete dello stesso continente, poi le altre
      var vicine = [], lontane = [];
      G.ORDER.forEach(function (k) {
        var v = G.COUNTRIES[k].valuta;
        if (/Euro/.test(v) || v === c.valuta || vicine.indexOf(v) >= 0 || lontane.indexOf(v) >= 0) return;
        (G.COUNTRIES[k].cont === c.cont ? vicine : lontane).push(v);
      });
      var sb = G.shuffle(vicine).concat(G.shuffle(lontane)).slice(0, /Euro/.test(c.valuta) ? 3 : 2);
      if (!/Euro/.test(c.valuta)) sb.push('Euro');
      var x = scelte(c.valuta, sb);
      return { q: 'Quale moneta si usa ' + G.art(cid, 2) + '?', opts: x.opts, ok: x.ok, spiega: G.maiusc(G.art(cid, 2)) + ' si paga in ' + c.valuta + '.' };
    });
    gen.push(function () {
      var giusta = G.LANGS[c.lingue[0]].n;
      var esclusi = c.lingue.concat(c.altre || []).concat(c.tandem ? [c.tandem] : []).concat(['it']);
      var grp = G.LANGS[c.lingue[0]].grp;
      var sb = G.shuffle(Object.keys(G.LANGS).filter(function (k) {
        return esclusi.indexOf(k) < 0 && !(grp && G.LANGS[k].grp === grp);
      })).map(function (k) { return G.LANGS[k].n; });
      var x = scelte(giusta, sb);
      return { q: 'Quale di queste lingue si parla ' + G.aCitta(cid) + '?', opts: x.opts, ok: x.ok, spiega: G.maiusc(G.aCitta(cid)) + ' si parla ' + c.lingue.map(function (k) { return G.LANGS[k].n.toLowerCase(); }).join(' e ') + '.' };
    });
    gen.push(function () {
      var p = G.pick(c.luoghi);
      var x = scelte(c.nome, pool(stessiCont.length > 3 ? stessiCont : altri, 6).map(function (k) { return G.COUNTRIES[k].nome; }));
      return { q: 'In quale paese si trova «' + p.n + '»?', opts: x.opts, ok: x.ok, spiega: p.d };
    });
    var tappeQuiz = [];
    c.luoghi.forEach(function (p) {
      (p.tappe || []).forEach(function (t) {
        // salta le descrizioni che contengono già il nome
        var parole = t.n.toLowerCase().split(/[^a-zà-ÿ]+/).filter(function (x) { return x.length >= 5; });
        if (!parole.some(function (x) { return t.d.toLowerCase().indexOf(x) >= 0; })) tappeQuiz.push({ t: t, p: p });
      });
    });
    if (tappeQuiz.length >= 2) gen.push(function () {
      var x0 = G.pick(tappeQuiz), t = x0.t;
      var altre = tappeQuiz.filter(function (y) { return y.t !== t; }).map(function (y) { return y.t.n; });
      altri.forEach(function (k) { G.COUNTRIES[k].luoghi.forEach(function (p) { (p.tappe || []).forEach(function (y) { if (altre.length < 40) altre.push(y.n); }); }); });
      var x = scelte(t.n, G.shuffle(altre).slice(0, 8));
      return { q: '«' + t.d + '» Di quale luogo si tratta?', opts: x.opts, ok: x.ok, spiega: t.n + ': ' + t.f };
    });
    gen.push(function () {
      var p = G.pick(c.luoghi);
      var altriLuoghi = pool(altri, 8).map(function (k) { return G.pick(G.COUNTRIES[k].luoghi).n; });
      var x = scelte(p.n, altriLuoghi);
      return { q: 'Quale di questi luoghi si trova ' + G.art(cid, 2) + '?', opts: x.opts, ok: x.ok, spiega: p.n + (p.v ? ' (' + p.citta + ')' : '') + ': ' + p.f };
    });
    gen.push(function () {
      var r = G.pick(c.ricette);
      var x = scelte(c.nome, pool(stessiCont.length > 3 ? stessiCont : altri, 6).map(function (k) { return G.COUNTRIES[k].nome; }));
      return { q: '«' + r.n + '» è un piatto tipico di…', opts: x.opts, ok: x.ok, spiega: r.d };
    });
    gen.push(function () {
      var x = scelte(c.musica.n, pool(altri, 6).map(function (k) { return G.COUNTRIES[k].musica.n; }));
      return { q: 'Quale tradizione musicale è tipica ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: c.musica.d };
    });
    gen.push(function () {
      var x = scelte(G.MESI[c.festa.m - 1], G.shuffle(G.MESI.slice()));
      return { q: 'In che mese si celebra «' + c.festa.n + '»?', opts: x.opts, ok: x.ok, spiega: c.festa.d };
    });
    gen.push(function () {
      var r = G.pick(c.ricette);
      var giusta = G.pick(r.i);
      var x = scelte(giusta, G.shuffle(r.t.slice()));
      return { q: 'Quale di questi ingredienti serve per «' + r.n + '»?', opts: x.opts, ok: x.ok, spiega: 'Ingredienti: ' + r.i.join(', ') + '.' };
    });
    // domande sulle nozioni della scheda di benvenuto
    var noz = E.nozioniQuiz(cid);
    var scelti = G.shuffle(noz).slice(0, Math.min(2, noz.length));
    return G.shuffle(scelti.concat(G.shuffle(gen).slice(0, n - scelti.length))).map(function (f) { return f(); });
  };

  E.nozioniQuiz = function (cid) {
    var N = G.NOZIONI && G.NOZIONI[cid]; if (!N) return [];
    var noq = N.noq || [], altri = G.ORDER.filter(function (x) { return x !== cid && G.NOZIONI[x]; });
    function scelte(giusta, sbagliate) {
      var uniq = [];
      G.shuffle(sbagliate).forEach(function (x) { if (x && x !== giusta && uniq.indexOf(x) < 0) uniq.push(x); });
      var opts = G.shuffle([giusta].concat(uniq.slice(0, 3)));
      return { opts: opts, ok: opts.indexOf(giusta) };
    }
    var gen = [];
    gen.push(function () {
      var x = scelte(N.gov, altri.map(function (k) { return G.NOZIONI[k].gov; }));
      return { q: 'Qual è la forma di governo ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: 'Forma di governo ' + G.art(cid, 1) + ': ' + N.gov.toLowerCase() + '.' };
    });
    if (noq.indexOf('cs') < 0) gen.push(function () {
      var x = scelte(N.cs[1], altri.filter(function (k) { return (G.NOZIONI[k].noq || []).indexOf('cs') < 0; }).map(function (k) { return G.NOZIONI[k].cs[1]; }));
      return { q: 'Chi è il capo dello Stato ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: N.cs[0] + ': ' + N.cs[1] + ' (dati di ' + G.NOZIONI_AGGIORNATE + ').' };
    });
    if (N.cg && noq.indexOf('cg') < 0) gen.push(function () {
      var x = scelte(N.cg[1], altri.filter(function (k) { return G.NOZIONI[k].cg; }).map(function (k) { return G.NOZIONI[k].cg[1]; }));
      return { q: 'Chi guida il governo ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: N.cg[0] + ': ' + N.cg[1] + ' (dati di ' + G.NOZIONI_AGGIORNATE + ').' };
    });
    gen.push(function () {
      var giusta = 'A ' + N.guida, x = scelte(giusta, ['A ' + (N.guida === 'destra' ? 'sinistra' : 'destra')]);
      return { q: G.maiusc(G.art(cid, 2)) + ' da che lato della strada si guida?', opts: x.opts, ok: x.ok, spiega: G.maiusc(G.art(cid, 2)) + ' si guida a ' + N.guida + '.' };
    });
    gen.push(function () {
      var x = scelte(N.pref, altri.map(function (k) { return G.NOZIONI[k].pref; }));
      return { q: 'Qual è il prefisso telefonico ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: 'Per telefonare ' + G.art(cid, 2) + ' dall’estero si compone il ' + N.pref + '.' };
    });
    if (N.nd) gen.push(function () {
      var x = scelte(N.nd[0], altri.filter(function (k) { return G.NOZIONI[k].nd; }).map(function (k) { return G.NOZIONI[k].nd[0]; }));
      return { q: 'In che giorno si celebra la festa nazionale ' + G.art(cid, 1) + '?', opts: x.opts, ok: x.ok, spiega: 'Il ' + N.nd[0] + ': ' + N.nd[1] + '.' };
    });
    gen.push(function () {
      var giusta = E.abitantiTesto(N.ab);
      var lontani = altri.filter(function (k) { var r = G.NOZIONI[k].ab / N.ab; return r > 1.8 || r < 0.55; });
      var x = scelte(giusta, lontani.map(function (k) { return E.abitantiTesto(G.NOZIONI[k].ab); }));
      return { q: 'Quanti sono gli abitanti ' + G.art(cid, 1) + ', più o meno?', opts: x.opts, ok: x.ok, spiega: 'Abitanti ' + G.art(cid, 1) + ': ' + giusta + (N.ab >= 1 ? ' di persone.' : ' persone.') };
    });
    return gen;
  };
  /* «circa 5,4 milioni», «circa 680.000», «circa 1,41 miliardi» */
  E.abitantiTesto = function (mln) {
    if (mln >= 1000) return 'circa ' + (mln / 1000).toFixed(2).replace('.', ',') + ' miliardi';
    if (mln < 1) return 'circa ' + G.fmt(Math.round(mln * 100) * 10000);
    return 'circa ' + (mln >= 20 ? String(Math.round(mln)) : String(Math.round(mln * 10) / 10).replace('.', ',')) + ' milioni';
  };

  /* Paesi culturalmente vicini (piatti e musiche in comune): esclusi dalle risposte sbagliate */
  E.affini = function (cid) {
    var out = [];
    (G.CLUSTERS || []).forEach(function (g) { if (g.indexOf(cid) >= 0) g.forEach(function (x) { if (x !== cid && out.indexOf(x) < 0) out.push(x); }); });
    return out;
  };

  /* Dispensa del minigioco di cucina: ingredienti giusti, trappole e qualche intruso */
  E.dispensa = function (recipeId, extra) {
    var r = G.RECIPES[recipeId];
    var giusti = r.i.map(function (x) { return x.toLowerCase(); });
    var intrusi = [];
    G.shuffle(Object.keys(G.RECIPES)).forEach(function (k) {
      if (intrusi.length >= (extra || 3)) return;
      var cand = G.pick(G.RECIPES[k].i);
      var low = cand.toLowerCase();
      if (giusti.indexOf(low) < 0 && r.t.map(function (x) { return x.toLowerCase(); }).indexOf(low) < 0 &&
        intrusi.map(function (x) { return x.toLowerCase(); }).indexOf(low) < 0 &&
        !giusti.some(function (g) { return g.split(' ')[0] === low.split(' ')[0]; })) intrusi.push(cand);
    });
    return G.shuffle(r.i.map(function (x) { return { n: x, ok: true }; })
      .concat(r.t.map(function (x) { return { n: x, ok: false, trappola: true }; }))
      .concat(intrusi.map(function (x) { return { n: x, ok: false }; })));
  };

  /* ───────────── fine mese ───────────── */
  E.EVENTI = [
    { id: 'bolletta', p: 1, t: 'La bolletta della luce è più salata del previsto.', fx: function () { E.soldi(-G.round10(0.18 * E.vita()), 'Bolletta imprevista'); } },
    { id: 'rimborso', p: 0.8, c: function (s) { return s.lavoro; }, t: 'Arriva un rimborso fiscale inaspettato!', fx: function (s) { E.soldi(G.round10(0.25 * s.lavoro.stip), 'Rimborso fiscale'); } },
    { id: 'influenza', p: 0.9, t: 'Influenza: il prossimo mese avrai un’azione libera in meno.', fx: function (s) { s.malusProssimo += 1; E.fel(-3, 'Influenza'); } },
    { id: 'amico', p: 1, c: function (s) { return s.paese !== 'IT'; }, t: 'Un amico dall’Italia viene a trovarti per qualche giorno.', fx: function () { E.fel(6, 'Visita di un amico'); E.soldi(-G.round10(0.1 * E.vita()), 'Ospitalità'); } },
    { id: 'bonus', p: 0.6, c: function (s) { return s.lavoro && !s.lavoro.remoto; }, t: 'Il tuo capo è soddisfatto: bonus produttività!', fx: function (s) { E.soldi(G.round10(0.15 * s.lavoro.stip), 'Bonus produttività'); } },
    { id: 'telefono', p: 0.6, t: 'Ti cade il telefono: schermo in frantumi.', fx: function () { E.soldi(-180, 'Riparazione telefono'); } },
    { id: 'lotteria', p: 0.25, t: 'Un gratta e vinci fortunato!', fx: function () { E.soldi(100, 'Vincita'); } },
    { id: 'collega', p: 1, c: function (s) { return s.lavoro; }, t: 'Hai legato con una collega simpatica: nuove amicizie!', fx: function () { E.fel(4, 'Nuova amicizia'); } },
    { id: 'coinquilino', p: 1.2, c: function (s) { return s.casa === 0; }, t: 'Il coinquilino lascia i piatti sporchi da una settimana.', fx: function () { E.fel(-5, 'Coinquilino'); } },
    { id: 'sole', p: 0.8, c: function () { var m = E.data().m; return m >= 3 && m <= 8; }, t: 'Una settimana di sole splendido.', fx: function () { E.fel(3, 'Bel tempo'); } },
    { id: 'sciopero', p: 0.8, t: 'Sciopero dei trasporti: un’ora a piedi per andare al lavoro.', fx: function () { E.fel(-3, 'Sciopero'); } },
    { id: 'nostalgia', p: 1, c: function (s) { return s.paese !== 'IT' && s.mesiQui > 4; }, t: 'Ti manca casa: una videochiamata con la famiglia aiuta un po’.', fx: function () { E.fel(-3, 'Nostalgia'); } },
    { id: 'pacco', p: 0.6, c: function (s) { return s.paese !== 'IT'; }, t: 'Dall’Italia arriva un pacco con pasta, caffè e formaggio.', fx: function () { E.fel(3, 'Pacco da casa'); } },
    { id: 'multa', p: 0.5, t: 'Multa per aver dimenticato di convalidare il biglietto.', fx: function () { E.soldi(-G.round10(0.08 * E.vita()), 'Multa'); } },
    { id: 'recruiter', p: 0.6, c: function (s) { return s.lavoro && E.offerte().some(function (o) { return o.ok && o.stip > s.lavoro.stip; }); }, t: 'Un recruiter ti contatta su LinkedIn: il prossimo colloquio avrà più probabilità di successo.', fx: function (s) { s.bonusColloquio = 0.2; } }
  ];

  E.apDisponibili = function () {
    var s = G.S;
    var res = CFG.apMese - (s.corso ? s.corso.ap : 0) - s.malusAP;
    return Math.max(0, res);
  };

  E.fineMese = function () {
    if (G.S.weekend) E.fineWeekend();
    var s = G.S, c = E.paese(), d = E.data();
    var ini = s.inizioMese || { fel: s.fel, soldi: s.soldi };
    var r = { mese: E.dataTesto(), felPrima: ini.fel, soldiPrima: ini.soldi, eventi: [], novita: [] };
    // il registro del mese contiene già spese e svaghi; aggiungiamo le voci fisse
    // tempo libero non usato
    if (s.ap > 0) E.fel(s.ap * 1, 'Tempo libero non programmato');
    // entrate
    if (s.lavoro) {
      var stip = s.lavoro.stip;
      if (s.burnoutMese) { stip = G.round10(stip * 0.8); }
      E.soldi(stip, 'Stipendio' + (s.lavoro.remoto ? ' (da remoto)' : '') + (s.burnoutMese ? ' (malattia)' : ''));
    }
    // uscite fisse
    E.soldi(-E.affitto(s.paese, s.casa), 'Affitto: ' + G.HOUSING[s.casa].n.toLowerCase());
    E.soldi(-E.vita(), 'Spesa, bollette e trasporti');
    if (s.soldi < 0) E.soldi(-Math.round(-s.soldi * 0.015), 'Interessi sul debito');
    // felicità: lavoro, casa, contesto
    var dif = E.diff();
    if (s.lavoro) E.fel(-G.JOB[s.lavoro.id].stress * dif.stress, 'Stress da lavoro');
    else E.fel(-6, 'Disoccupazione');
    if (G.HOUSING[s.casa].fel) E.fel(G.HOUSING[s.casa].fel, 'Casa: ' + G.HOUSING[s.casa].n.toLowerCase());
    if (s.corso) E.fel(-3 * s.corso.ap, 'Fatica dello studio');
    if (s.soldi < 0) E.fel(-5, 'Preoccupazioni per i debiti');
    else if (s.soldi < E.speseFisse()) E.fel(-2, 'Conto in banca quasi vuoto');
    if (s.novita > 0) { E.fel(s.novita === 2 ? 5 : 2, 'Entusiasmo per la nuova città'); s.novita--; }
    if (c.nordico && (d.m >= 10 || d.m <= 1)) E.fel(-3, 'Buio dell’inverno nordico');
    if (c.nordico && (d.m === 5 || d.m === 6)) E.fel(2, 'Notti bianche d’estate');
    if (s.lavoro && s.lavoro.remoto) E.fel(-1, 'Lavoro da remoto: pochi colleghi intorno');
    // corso
    if (s.corso) {
      s.corso.fatti += 1;
      if (s.fel >= 75 && Math.random() < 0.25) { s.corso.fatti += 1; r.novita.push('📚 Sei motivato/a: il corso procede più veloce.'); }
      if (s.corso.fatti >= s.corso.mesi) { var cc = E.completaCorso(); r.novita.push('🎓 Corso completato: ' + cc.nome + '!' + (cc.esame ? ' Ora supera l’esame nella scheda Studio per ottenere il livello.' : '')); if (cc.esame) r.esame = cc.id; }
    }
    // immersione linguistica
    var lingueQui = c.lingue.slice(); if (c.tandem && lingueQui.indexOf(c.tandem) < 0) lingueQui.push(c.tandem);
    lingueQui.forEach(function (l) {
      var lv = E.liv(l); if (lv >= 6) return;
      var xp = lv <= 1 ? 7 : lv <= 3 ? 5 : 3;
      if (l === c.tandem && c.lingue.indexOf(l) < 0) xp = 2;
      var up = E.aggiungiXP(l, xp, 'l’immersione quotidiana');
      if (up) { r.novita.push('🗣️ Vivendo qui il tuo ' + G.LANGS[l].n.toLowerCase() + ' è pronto per l’esame ' + G.LANG_LV[up] + ': lo trovi nella scheda Studio.'); r.esame = l; }
    });
    // anzianità
    if (s.lavoro) {
      s.lavoro.mesi++;
      if (s.lavoro.mesi % 12 === 0) {
        s.lavoro.stip = G.round10(s.lavoro.stip * 1.03);
        r.novita.push('📈 Scatto di anzianità: lo stipendio sale a ' + G.eur(s.lavoro.stip) + '.');
        E.log('📈 Scatto di anzianità: ' + G.eur(s.lavoro.stip) + ' netti.', 'lavoro');
      }
    }
    // evento casuale
    if (Math.random() < 0.38) {
      var pool = E.EVENTI.filter(function (e) { return !e.c || e.c(s); });
      var tot = pool.reduce(function (a, e) { return a + e.p; }, 0), x = Math.random() * tot;
      for (var i = 0; i < pool.length; i++) { x -= pool[i].p; if (x <= 0) { pool[i].fx(s); r.eventi.push(pool[i].t); E.log('🎲 ' + pool[i].t, 'evento'); break; } }
    }
    // burnout
    s.burnoutMese = false;
    if (s.fel <= 0) {
      s.stats.burnout++;
      s.burnoutMese = true;
      s.malusProssimo = Math.max(s.malusProssimo, 3);
      s.fel = 25;
      r.burnout = true;
      E.log('🔥 Burnout: sei esausto/a. Il prossimo mese sarai in malattia, con stipendio ridotto e poco tempo libero.', 'allarme');
    } else if (s.fel < 20 && Math.random() < 0.35) {
      s.malusProssimo += 1;
      r.novita.push('😮‍💨 Sei molto stanco/a: il prossimo mese avrai un’azione in meno.');
    }
    s.malusAP = s.malusProssimo; s.malusProssimo = 0;
    // statistiche di residenza
    s.vissuti[s.paese] = (s.vissuti[s.paese] || 0) + 1;
    s.mesiQui = (s.mesiQui || 0) + 1;
    // bancarotta
    if (s.soldi < -CFG.bancarottaMesi * E.speseFisse()) {
      s.gameOver = { motivo: 'bancarotta', mese: s.mese };
      E.log('💸 Bancarotta: i debiti sono diventati insostenibili.', 'allarme');
    }
    // chiusura
    r.reg = s.reg; r.felDopo = s.fel; r.soldiDopo = s.soldi;
    s.ultimoRiepilogo = r;
    s.mese++;
    s.reg = E.nuovoRegistro();
    s.uso = {};
    s.ap = E.apDisponibili();
    s.inizioMese = { fel: s.fel, soldi: s.soldi };
    var nuovi = E.controllaTraguardi();
    r.traguardi = nuovi;
    var fd = E.festaDisponibile();
    if (fd && !fd.fatta) r.festa = fd.festa;
    E.salva();
    return r;
  };

  /* ───────────── nuova partita e salvataggi ───────────── */
  E.nuovaPartita = function (opt) {
    var d = G.DIFFICOLTA[opt.diff || 'normale'];
    var j = G.JOB[opt.lavoro];
    var s = {
      v: 1, nome: opt.nome || 'Giramondo', genere: opt.genere || null, diff: opt.diff || 'normale', seed: Math.floor(Math.random() * 1e9),
      mese: 0, soldi: d.soldi, fel: CFG.felStart, ap: CFG.apMese,
      paese: 'IT', casa: opt.casa === undefined ? 0 : opt.casa, cauzione: 0, mesiQui: 0,
      lavoro: { id: j.id, paese: 'IT', stip: 0, mesi: 0, remoto: false },
      skill: {}, lingue: { it: { l: 6, xp: 0 }, en: { l: j.stEn || 2, xp: 0 } },
      corso: null, hobby: {}, visti: {}, tappe: {}, weekend: null, ricette: {}, musica: {}, quiz: {}, foto: {}, feste: {},
      vissuti: { IT: 0 }, continenti: ['EU'], traguardi: {}, complete: {},
      uso: {}, malusAP: 0, malusProssimo: 0, novita: 0, bonusColloquio: 0, burnoutMese: false,
      diario: [], stats: { traslochi: 0, entrate: 0, uscite: 0, burnout: 0, remoto: false },
      reg: null, gameOver: null, ultimoRiepilogo: null, audio: true
    };
    G.S = s;
    G.genere = s.genere;
    s.reg = E.nuovoRegistro();
    Object.keys(j.st || {}).forEach(function (k) { s.skill[k] = j.st[k]; });
    Object.keys(G.SKILLS).forEach(function (k) { if (s.skill[k] === undefined) s.skill[k] = 0; });
    Object.keys(G.HOBBIES).forEach(function (h) { s.hobby[h] = { xp: 0, kit: G.HOBBIES[h].kit === 0 }; });
    s.lavoro.stip = E.stipendio(j.id, 'IT');
    s.cauzione = E.affitto('IT', s.casa) * CFG.cauzioneMesi;
    s.inizioMese = { fel: s.fel, soldi: s.soldi };
    E.log('🎡 La roulette ha deciso: sei ' + j.n.toLowerCase() + ' a Roma, con ' + G.eur(s.lavoro.stip) + ' netti al mese. Si parte!', 'lavoro');
    E.salva();
    return s;
  };

  var KEY = 'solaAndata.salvataggio.v1';
  var memoria = null;
  E.salva = function () {
    if (!G.S) return;
    var txt = JSON.stringify(G.S);
    memoria = txt;
    try { window.localStorage.setItem(KEY, txt); } catch (e) { /* anteprima senza storage: resta in memoria */ }
  };
  E.caricaTesto = function () {
    try { var t = window.localStorage.getItem(KEY); if (t) return t; } catch (e) { }
    return memoria;
  };
  E.esisteSalvataggio = function () { return !!E.caricaTesto(); };
  E.carica = function (txt) {
    txt = txt || E.caricaTesto();
    if (!txt) return false;
    var s = JSON.parse(txt);
    if (!s || s.v !== 1 || !s.paese) throw new Error('Salvataggio non valido');
    G.S = s;
    G.genere = s.genere || null;   // i salvataggi più vecchi lo chiedono una volta all'avvio
    if (!s.reg) s.reg = E.nuovoRegistro();
    if (!s.tappe) s.tappe = {};
    E.salva();
    return true;
  };
  E.cancella = function () {
    memoria = null;
    try { window.localStorage.removeItem(KEY); } catch (e) { }
    G.S = null;
    G.genere = null;
  };
  E.impostaGenere = function (g) {
    if (!G.S || ['m', 'f', 'x'].indexOf(g) < 0) return { ok: false };
    G.S.genere = G.genere = g;
    E.salva();
    return { ok: true };
  };
})();
