/* Controlla che ogni capitale, ogni luogo e ogni tappa dei weekend punti a una voce di Wikipedia
   esistente, che non sia una pagina di disambiguazione e che abbia una foto
   (anche presa dalla voce inglese, come fa il gioco). Serve la connessione.
   Uso: node strumenti/verifica-wikipedia.js        (Node 18 o più recente) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/core/base.js', 'js/data/europa1.js', 'js/data/europa2.js', 'js/data/europa3.js', 'js/data/mondo.js', 'js/data/viaggi.js', 'js/data/weekend1.js', 'js/data/weekend2.js', 'js/data/weekend3.js', 'js/data/weekend4.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const G = ctx.G;

const voci = [];
for (const id of G.ORDER) {
  const c = G.COUNTRIES[id];
  voci.push({ dove: id + ' capitale', w: c.capW });
  for (const p of c.luoghi) {
    voci.push({ dove: id + ' ' + p.n, w: p.w });
    (p.tappe || []).forEach(t => { if (t.w) voci.push({ dove: id + ' ' + p.citta + ' (tappa) ' + t.n, w: t.w }); });
    if (p.cibo && p.cibo.w) voci.push({ dove: id + ' ' + p.citta + ' (specialità) ' + p.cibo.n, w: p.cibo.w });
    if (p.v && p.wc) voci.push({ dove: id + ' ' + p.citta + ' (foto della passeggiata)', w: p.wc });
  }
}
const dividi = w => { const m = /^([a-z]{2,3}):(.+)$/.exec(w); return m ? { lang: m[1], t: m[2] } : { lang: 'it', t: w }; };
const api = (lang, p) => 'https://' + lang + '.wikipedia.org/w/api.php?' + Object.entries(p).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
const pausa = ms => new Promise(r => setTimeout(r, ms));

async function interroga(lang, titoli, extra) {
  const out = {};
  for (let i = 0; i < titoli.length; i += 20) {
    const lotto = titoli.slice(i, i + 20);
    const r = await fetch(api(lang, Object.assign({
      action: 'query', format: 'json', formatversion: 2, redirects: 1,
      prop: 'pageimages|pageprops' + (extra ? '|langlinks' : ''), ppprop: 'disambiguation', piprop: 'thumbnail', pithumbsize: 400,
      titles: lotto.join('|')
    }, extra ? { lllang: 'en', lllimit: 'max' } : {})), { headers: { 'User-Agent': 'SolaAndata-verifica/1.0' } });
    const d = await r.json();
    const q = d.query || {}, m = {}, pg = {};
    lotto.forEach(t => m[t] = t);
    [q.normalized || [], q.redirects || []].forEach(l => l.forEach(n => { for (const k in m) if (m[k] === n.from) m[k] = n.to; }));
    (q.pages || []).forEach(p => pg[p.title] = p);
    lotto.forEach(t => {
      const p = pg[m[t]];
      if (!p || p.missing || p.invalid) out[t] = { esito: 'manca' };
      else if (p.pageprops && p.pageprops.disambiguation !== undefined) out[t] = { esito: 'disambiguazione', titolo: p.title };
      else out[t] = { esito: 'ok', titolo: p.title, foto: !!p.thumbnail, en: (p.langlinks || [])[0] && p.langlinks[0].title };
    });
    await pausa(150);
  }
  return out;
}

(async () => {
  const perLingua = {};
  voci.forEach(v => { const d = dividi(v.w); (perLingua[d.lang] = perLingua[d.lang] || new Set()).add(d.t); });
  const ris = {};
  for (const lang of Object.keys(perLingua)) ris[lang] = await interroga(lang, [...perLingua[lang]], lang === 'it');
  // foto dalla voce inglese per le voci italiane senza immagine
  const senza = Object.entries(ris.it || {}).filter(([, r]) => r.esito === 'ok' && !r.foto && r.en);
  if (senza.length) {
    const en = await interroga('en', senza.map(([, r]) => r.en), false);
    senza.forEach(([t, r]) => { if (en[r.en] && en[r.en].foto) { r.foto = true; r.fotoDa = 'en'; } });
  }
  const problemi = [];
  let conFoto = 0;
  voci.forEach(v => {
    const d = dividi(v.w), r = ris[d.lang][d.t];
    if (r.esito !== 'ok') problemi.push(v.dove + ': «' + v.w + '» ' + r.esito);
    else if (!r.foto) problemi.push(v.dove + ': «' + v.w + '» senza foto');
    else conFoto++;
  });
  console.log(voci.length + ' voci controllate, ' + conFoto + ' con foto.');
  if (problemi.length) { console.log('Da sistemare:\n- ' + problemi.join('\n- ')); process.exitCode = 1; }
  else console.log('Tutto a posto.');
})().catch(e => { console.error('Errore: ' + e.message + ' (serve la connessione a internet)'); process.exitCode = 2; });
