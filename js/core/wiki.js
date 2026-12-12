/* Informazioni e immagini vere da Wikipedia.
   - «Colosseo»: voce di Wikipedia in italiano, da cui arrivano testo e foto.
     Se la voce italiana non ha una foto, si usa quella della stessa voce in inglese.
   - «en:Giraffe Centre», «de:…»: voce in un'altra lingua, per i luoghi che in italiano
     non hanno una voce. Se ne usa la foto, e il testo resta quello del gioco.
   Le richieste partono dal browser (l'API accetta qualsiasi origine con origin=*),
   vengono raggruppate a 20 titoli e memorizzate nel browser per non ripeterle.
   Senza rete il gioco funziona lo stesso con i testi già inclusi; dopo un errore
   si riprova da sola dopo qualche secondo. */
(function () {
  var W = G.Wiki = {};
  var CACHE_KEY = 'solaAndata.wiki.v2';
  var cache = {};       // chiave -> risultato (salvato nel browser)
  var mancanti = {};    // chiave -> true (voci che non esistono: solo per questa sessione)
  var attese = {};      // chiave -> [resolve]
  var code = {};        // lingua -> [titoli in attesa]
  var timer = null;
  var pausaFino = 0;
  W.stato = 'attesa';   // 'attesa' | 'ok' | 'errore'

  var LINGUE = { en: 'in inglese', de: 'in tedesco', fr: 'in francese', es: 'in spagnolo' };
  W.nomeLingua = function (l) { return LINGUE[l] || ''; };

  try {
    window.localStorage.removeItem('solaAndata.wiki.v1');
    cache = JSON.parse(window.localStorage.getItem(CACHE_KEY) || '{}') || {};
  } catch (e) { cache = {}; }
  function salvaCache() {
    try {
      var keys = Object.keys(cache);
      if (keys.length > 500) keys.slice(0, keys.length - 500).forEach(function (k) { delete cache[k]; });
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (e) { }
  }

  function dividi(chiave) {
    var m = /^([a-z]{2,3}):(.+)$/.exec(chiave);
    return m ? { lang: m[1], t: m[2] } : { lang: 'it', t: chiave };
  }
  function chiaveDi(lang, t) { return lang === 'it' ? t : lang + ':' + t; }
  function url(lang, params) {
    return 'https://' + lang + '.wikipedia.org/w/api.php?' + Object.keys(params).map(function (k) {
      return k + '=' + encodeURIComponent(params[k]);
    }).join('&');
  }
  function json(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }

  W.subito = function (chiave) { return cache[chiave] || null; };

  W.get = function (chiave) {
    if (!chiave) return Promise.resolve(null);
    if (cache[chiave]) return Promise.resolve(cache[chiave]);
    if (mancanti[chiave] || typeof fetch === 'undefined' || Date.now() < pausaFino) return Promise.resolve(null);
    return new Promise(function (resolve) {
      if (!attese[chiave]) {
        attese[chiave] = [];
        var d = dividi(chiave);
        (code[d.lang] = code[d.lang] || []).push(d.t);
      }
      attese[chiave].push(resolve);
      if (!timer) timer = setTimeout(svuota, 60);
    });
  };

  function risolvi(chiave, val, memorizza) {
    if (val && memorizza) cache[chiave] = val;
    if (!val && memorizza) mancanti[chiave] = true;
    (attese[chiave] || []).forEach(function (r) { r(val); });
    delete attese[chiave];
  }

  function svuota() {
    timer = null;
    var lang = Object.keys(code).filter(function (l) { return code[l].length; })[0];
    if (!lang) return;
    var titoli = code[lang].splice(0, 20);
    if (Object.keys(code).some(function (l) { return code[l].length; })) timer = setTimeout(svuota, 120);
    richiedi(lang, titoli);
  }

  /* Abbina ogni titolo richiesto alla sua pagina, seguendo normalizzazioni e rinvii.
     Le pagine inesistenti e quelle di disambiguazione valgono come mancanti. */
  function pagineDi(data, titoli) {
    var q = data.query || {}, m = {}, pg = {}, out = {};
    titoli.forEach(function (t) { m[t] = t; });
    [q.normalized || [], q.redirects || []].forEach(function (lista) {
      lista.forEach(function (n) { Object.keys(m).forEach(function (k) { if (m[k] === n.from) m[k] = n.to; }); });
    });
    (q.pages || []).forEach(function (p) { pg[p.title] = p; });
    titoli.forEach(function (t) {
      var p = pg[m[t]];
      var disamb = p && p.pageprops && p.pageprops.disambiguation !== undefined;
      out[t] = p && !p.missing && !p.invalid && !disamb ? p : null;
    });
    return out;
  }

  function estrai(p, lang) {
    return {
      titolo: p.title,
      lingua: lang,
      img: p.thumbnail ? p.thumbnail.source : null,
      testo: lang === 'it' && p.extract ? p.extract.replace(/\s+/g, ' ').trim() : '',
      url: p.fullurl || ('https://' + lang + '.wikipedia.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_')))
    };
  }

  function richiedi(lang, titoli) {
    var it = lang === 'it';
    var p = {
      action: 'query', format: 'json', formatversion: 2, origin: '*', redirects: 1,
      prop: 'pageimages|info|pageprops' + (it ? '|extracts|langlinks' : ''), inprop: 'url', ppprop: 'disambiguation',
      piprop: 'thumbnail', pithumbsize: 800, titles: titoli.join('|')
    };
    if (it) { p.exintro = 1; p.explaintext = 1; p.exsentences = 4; p.exlimit = 20; p.lllang = 'en'; p.lllimit = 'max'; }
    fetch(url(lang, p)).then(json).then(function (data) {
      W.stato = 'ok';
      var pagine = pagineDi(data, titoli);
      var senzaFoto = [];
      titoli.forEach(function (t) {
        var k = chiaveDi(lang, t), pg = pagine[t];
        if (!pg) return risolvi(k, null, true);
        var v = estrai(pg, lang);
        var en = it && !v.img && pg.langlinks && pg.langlinks[0] && pg.langlinks[0].title;
        if (en) senzaFoto.push({ k: k, v: v, en: en });
        else risolvi(k, v, true);
      });
      salvaCache();
      if (senzaFoto.length) fotoInglese(senzaFoto);
    }).catch(function () { erroreRete(lang, titoli); });
  }

  /* Voci italiane senza foto: si prende la foto della voce inglese corrispondente */
  function fotoInglese(lista) {
    var titoli = lista.map(function (x) { return x.en; });
    fetch(url('en', {
      action: 'query', format: 'json', formatversion: 2, origin: '*', redirects: 1,
      prop: 'pageimages', piprop: 'thumbnail', pithumbsize: 800, titles: titoli.join('|')
    })).then(json).then(function (data) {
      var pagine = pagineDi(data, titoli);
      lista.forEach(function (x) {
        var pg = pagine[x.en];
        if (pg && pg.thumbnail) {
          x.v.img = pg.thumbnail.source; x.v.fotoDa = 'en';
          x.v.fotoUrl = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(pg.title.replace(/ /g, '_'));
        }
        risolvi(x.k, x.v, true);
      });
      salvaCache();
    }).catch(function () {
      lista.forEach(function (x) { risolvi(x.k, x.v, false); });
    });
  }

  function erroreRete(lang, titoli) {
    W.stato = 'errore';
    pausaFino = Date.now() + 20000;
    titoli.forEach(function (t) { risolvi(chiaveDi(lang, t), null, false); });
    Object.keys(code).forEach(function (l) {
      code[l].splice(0).forEach(function (t) { risolvi(chiaveDi(l, t), null, false); });
    });
  }

  /* Perché foto e testi non arrivano: in un'anteprima (come quella dell'app di Claude)
     i siti esterni sono bloccati; altrimenti di solito manca la connessione. */
  W.inAnteprima = function () { try { return window.self !== window.top; } catch (e) { return true; } };
  W.motivo = function (breve) {
    var offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (breve) return offline ? 'Sei offline: niente foto da Wikipedia' : W.inAnteprima() ? 'Foto bloccate dall’anteprima: apri il file nel browser' : 'Wikipedia non risponde';
    if (offline) return 'Sei offline: foto e approfondimenti arrivano da Wikipedia quando torni in rete.';
    if (W.inAnteprima()) return 'Questa anteprima blocca i siti esterni, quindi foto e approfondimenti da Wikipedia non arrivano. Scarica il file e aprilo con il browser (Chrome, Edge, Firefox o Safari).';
    return 'Wikipedia non risponde. Se stai guardando il gioco in un’anteprima, come quella dell’app di Claude, scarica il file e aprilo con il browser; altrimenti controlla la connessione.';
  };
})();
