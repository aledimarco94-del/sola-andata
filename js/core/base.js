/* Sola Andata — namespace globale e registro dei contenuti.
   Tutti i file sono script "classici" (niente moduli ES) così il gioco
   funziona anche aprendo index.html con doppio clic (file://). */
window.G = window.G || {};

G.COUNTRIES = {};   // nazioni indicizzate per codice ISO2
G.ORDER = [];       // ordine di inserimento
G.PLACES = {};      // luoghi indicizzati per id
G.RECIPES = {};     // ricette indicizzate per id

G.slug = function (s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
};

/* ───── Genere di chi gioca ─────
   I testi sono scritti con le due forme: «pronto/a», «Sviluppatore/trice», «stesso/a/*».
   G.gx le declina secondo la scelta fatta a inizio partita: 'm', 'f' oppure 'x', la forma
   con l'asterisco («pront*»). Finché non c'è una scelta i testi restano come sono scritti.
   Le finestre, le schede e le notifiche passano tutte da qui prima di arrivare alla pagina. */
G.genere = null;
G.GENERI = [
  { id: 'm', n: 'Maschio', es: 'Sei pronto?' },
  { id: 'f', n: 'Femmina', es: 'Sei pronta?' },
  { id: 'x', n: 'Non binario', es: 'Sei pront*?' }
];
(function () {
  var L = 'A-Za-zÀ-ÖØ-öø-ÿ';
  var prima = '(^|[^' + L + '0-9/_.:%=-])';  // una parola intera, non un pezzo di indirizzo
  var dopo = '(?=$|[^' + L + '0-9/+=%_])';  // niente pezzi di indirizzi o di codici
  var reTrice = new RegExp(prima + '([' + L + ']+)tore/trice' + dopo, 'g');
  var reOA = new RegExp(prima + '([' + L + ']+)([oe])/a' + dopo, 'g');
  G.gx = function (s, g) {
    g = g || G.genere;
    if (!g || typeof s !== 'string' || s.indexOf('/') < 0) return s;
    s = s.replace(/\/a\/\*/g, '/a');
    s = s.replace(reTrice, function (m, p, r) { return p + r + (g === 'f' ? 'trice' : g === 'x' ? 'tor*' : 'tore'); });
    return s.replace(reOA, function (m, p, r, fine) { return p + r + (g === 'f' ? 'a' : g === 'x' ? '*' : fine); });
  };
})();

/* Registra una nazione con i suoi luoghi e le sue ricette.
   Campi principali:
   id, nome, cap (capitale), capW (titolo Wikipedia della capitale), cont (continente)
   lat, lon, lingue (lingue di lavoro), tandem (lingua del minigioco, opzionale)
   ingl: 0 = l'inglese serve poco, 1 = basta nei lavori internazionali, 2 = si lavora in inglese quasi ovunque
   ue: libera circolazione per un cittadino italiano; visto: {c: costo, min: netto minimo, n: nome}
   sal: stipendio medio netto mensile nella capitale (€), affitto: bilocale in centro (€), vita: spese essenziali senza affitto (€)
   luoghi: [{n, w, c, d, f, o}]  (o = gita fuori porta)
     w = titolo della voce su it.wikipedia; per un luogo senza voce in italiano si usa
     la voce di un'altra lingua con il prefisso, per esempio 'en:Giraffe Centre' (solo la foto)
   ricette: [{n, d, i: ingredienti, t: trappole, p: passaggi}]
   musica: {n, s, d, sc: scala in semitoni, tb: timbro}
   festa: {m: mese 1-12, n, d} */
G.addCountry = function (c) {
  c.luoghi.forEach(function (p) {
    p.id = c.id + '-' + G.slug(p.n);
    p.paese = c.id;
    G.PLACES[p.id] = p;
  });
  c.ricette.forEach(function (r) {
    r.id = c.id + '-' + G.slug(r.n);
    r.paese = c.id;
    G.RECIPES[r.id] = r;
  });
  G.COUNTRIES[c.id] = c;
  G.ORDER.push(c.id);
};

/* Luoghi famosi fuori dalla capitale (js/data/viaggi.js): si raggiungono con un viaggio */
/* Weekend e gite: per ogni viaggio due tappe nella stessa zona e una specialità da assaggiare.
   luoghi = { 'Nome del viaggio': [tappa, tappa, cibo, mezzi] }
   tappa = [nome, titolo Wikipedia, ingresso in euro, descrizione, curiosità]
   cibo = [nome, titolo Wikipedia ('' se manca), descrizione]
   mezzi (facoltativo): 'tav' c'è il treno veloce, 'strada' niente treni, 'aereo' solo in aereo,
   'nave' traghetto (o aereo), 'barca' solo una barca. */
G.aggiungiWeekend = function (cid, luoghi) {
  Object.keys(luoghi).forEach(function (nome) {
    var p = G.PLACES[cid + '-' + G.slug(nome)], x = luoghi[nome];
    if (!p) { if (window.console) console.warn('Weekend: viaggio sconosciuto', cid, nome); return; }
    p.tappe = [x[0], x[1]].map(function (t) {
      return { id: p.id + '~' + G.slug(t[0]), n: t[0], w: t[1], c: t[2], d: t[3], f: t[4] };
    });
    p.cibo = { id: p.id + '~cibo', n: x[2][0], w: x[2][1], d: x[2][2] };
    p.mezzi = x[3] || '';
  });
};
/* Voce di Wikipedia della città di ogni meta (per la foto della passeggiata) */
G.cittaWeekend = function (mappa) {
  Object.keys(G.PLACES).forEach(function (id) {
    var p = G.PLACES[id];
    if (p.v) p.wc = mappa[p.paese + ':' + p.citta] || p.wc || p.citta;
  });
};
G.aggiungiViaggi = function (cid, luoghi) {
  var c = G.COUNTRIES[cid];
  luoghi.forEach(function (p) {
    p.v = 1;
    p.id = cid + '-' + G.slug(p.n);
    p.paese = cid;
    c.luoghi.push(p);
    G.PLACES[p.id] = p;
  });
};

/* Nomi con articolo e preposizioni: [con articolo, «di», «in»] */
G.ARTICOLI = {
  IT: ['l’Italia', 'dell’Italia', 'in Italia'], FR: ['la Francia', 'della Francia', 'in Francia'],
  ES: ['la Spagna', 'della Spagna', 'in Spagna'], PT: ['il Portogallo', 'del Portogallo', 'in Portogallo'],
  GB: ['il Regno Unito', 'del Regno Unito', 'nel Regno Unito'], IE: ['l’Irlanda', 'dell’Irlanda', 'in Irlanda'],
  DE: ['la Germania', 'della Germania', 'in Germania'], AT: ['l’Austria', 'dell’Austria', 'in Austria'],
  CH: ['la Svizzera', 'della Svizzera', 'in Svizzera'], NL: ['i Paesi Bassi', 'dei Paesi Bassi', 'nei Paesi Bassi'],
  BE: ['il Belgio', 'del Belgio', 'in Belgio'], LU: ['il Lussemburgo', 'del Lussemburgo', 'in Lussemburgo'],
  DK: ['la Danimarca', 'della Danimarca', 'in Danimarca'], SE: ['la Svezia', 'della Svezia', 'in Svezia'],
  NO: ['la Norvegia', 'della Norvegia', 'in Norvegia'], FI: ['la Finlandia', 'della Finlandia', 'in Finlandia'],
  IS: ['l’Islanda', 'dell’Islanda', 'in Islanda'], EE: ['l’Estonia', 'dell’Estonia', 'in Estonia'],
  LV: ['la Lettonia', 'della Lettonia', 'in Lettonia'], LT: ['la Lituania', 'della Lituania', 'in Lituania'],
  PL: ['la Polonia', 'della Polonia', 'in Polonia'], CZ: ['la Repubblica Ceca', 'della Repubblica Ceca', 'nella Repubblica Ceca'],
  SK: ['la Slovacchia', 'della Slovacchia', 'in Slovacchia'], HU: ['l’Ungheria', 'dell’Ungheria', 'in Ungheria'],
  SI: ['la Slovenia', 'della Slovenia', 'in Slovenia'], HR: ['la Croazia', 'della Croazia', 'in Croazia'],
  GR: ['la Grecia', 'della Grecia', 'in Grecia'], MT: ['Malta', 'di Malta', 'a Malta'], CY: ['Cipro', 'di Cipro', 'a Cipro'],
  RO: ['la Romania', 'della Romania', 'in Romania'], BG: ['la Bulgaria', 'della Bulgaria', 'in Bulgaria'],
  RS: ['la Serbia', 'della Serbia', 'in Serbia'], BA: ['la Bosnia ed Erzegovina', 'della Bosnia ed Erzegovina', 'in Bosnia ed Erzegovina'],
  ME: ['il Montenegro', 'del Montenegro', 'in Montenegro'], AL: ['l’Albania', 'dell’Albania', 'in Albania'],
  MK: ['la Macedonia del Nord', 'della Macedonia del Nord', 'in Macedonia del Nord'], MD: ['la Moldavia', 'della Moldavia', 'in Moldavia'],
  JP: ['il Giappone', 'del Giappone', 'in Giappone'], KR: ['la Corea del Sud', 'della Corea del Sud', 'in Corea del Sud'],
  CN: ['la Cina', 'della Cina', 'in Cina'], IN: ['l’India', 'dell’India', 'in India'], TH: ['la Thailandia', 'della Thailandia', 'in Thailandia'],
  MA: ['il Marocco', 'del Marocco', 'in Marocco'], EG: ['l’Egitto', 'dell’Egitto', 'in Egitto'], SN: ['il Senegal', 'del Senegal', 'in Senegal'],
  KE: ['il Kenya', 'del Kenya', 'in Kenya'], ZA: ['il Sudafrica', 'del Sudafrica', 'in Sudafrica'],
  US: ['gli Stati Uniti', 'degli Stati Uniti', 'negli Stati Uniti'], CA: ['il Canada', 'del Canada', 'in Canada'],
  MX: ['il Messico', 'del Messico', 'in Messico'], CR: ['il Costa Rica', 'del Costa Rica', 'in Costa Rica'],
  AR: ['l’Argentina', 'dell’Argentina', 'in Argentina'], BR: ['il Brasile', 'del Brasile', 'in Brasile'],
  PE: ['il Perù', 'del Perù', 'in Perù'], CO: ['la Colombia', 'della Colombia', 'in Colombia'],
  AU: ['l’Australia', 'dell’Australia', 'in Australia'], NZ: ['la Nuova Zelanda', 'della Nuova Zelanda', 'in Nuova Zelanda'],
  FJ: ['le Figi', 'delle Figi', 'alle Figi']
};
G.art = function (cid, k) {
  var a = G.ARTICOLI[cid];
  return a ? a[k || 0] : (['', 'di ', 'in '][k || 0] + G.COUNTRIES[cid].nome);
};
G.maiusc = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
/* Città con articolo (Il Cairo, La Valletta): «a» e «di» si fondono con l'articolo */
G.aCitta = function (cid) {
  var cap = G.COUNTRIES[cid].cap;
  if (/^Il /.test(cap)) return 'al ' + cap.slice(3);
  if (/^La /.test(cap)) return 'alla ' + cap.slice(3);
  return (/^[AÀ]/.test(cap) ? 'ad ' : 'a ') + cap;
};
G.diCitta = function (cid) {
  var cap = G.COUNTRIES[cid].cap;
  if (/^Il /.test(cap)) return 'del ' + cap.slice(3);
  if (/^La /.test(cap)) return 'della ' + cap.slice(3);
  return 'di ' + cap;
};

G.MESI = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio',
  'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
G.MESI_BREVI = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

G.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
G.round10 = function (v) { return Math.round(v / 10) * 10; };
G.round50 = function (v) { return Math.round(v / 50) * 50; };
G.fmt = function (n) {
  var neg = n < 0; n = Math.round(Math.abs(n));
  var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '−' : '') + s;
};
G.eur = function (n) { return G.fmt(n) + ' €'; };

/* Distanza ortodromica in km (formula dell'haversine) */
G.distKm = function (a, b) {
  var R = 6371, toR = Math.PI / 180;
  var dLat = (b.lat - a.lat) * toR, dLon = (b.lon - a.lon) * toR;
  var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
};

/* Generatore pseudo-casuale riproducibile (mulberry32) */
G.rng = function (seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
G.shuffle = function (arr, rnd) {
  rnd = rnd || Math.random;
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};
G.pick = function (arr, rnd) { rnd = rnd || Math.random; return arr[Math.floor(rnd() * arr.length)]; };
