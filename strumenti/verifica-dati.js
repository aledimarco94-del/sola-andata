const vm = require('vm'); const fs = require('fs');
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['js/core/base.js','js/data/lingue.js','js/data/frasari.js','js/data/gioco.js','js/data/europa1.js','js/data/europa2.js','js/data/europa3.js','js/data/mondo.js','js/data/viaggi.js','js/data/weekend1.js','js/data/weekend2.js','js/data/weekend3.js','js/data/weekend4.js','js/data/nozioni.js']) {
  vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', f),'utf8'), ctx, {filename:f});
}
const G = ctx.G;
const ids = G.ORDER; console.log('countries', ids.length, 'places', Object.keys(G.PLACES).length, 'recipes', Object.keys(G.RECIPES).length);
const byCont = {}; ids.forEach(i=>{const c=G.COUNTRIES[i]; byCont[c.cont]=(byCont[c.cont]||0)+1;}); console.log(byCont);
let problems = [];
let nPlaces = 0;
for (const id of ids) {
  const c = G.COUNTRIES[id];
  for (const k of ['nome','cap','capW','cont','lat','lon','lingue','valuta','sal','affitto','vita','luoghi','ricette','musica','festa']) if (c[k]===undefined) problems.push(id+' missing '+k);
  c.lingue.forEach(l=>{ if(!G.LANGS[l]) problems.push(id+' lang '+l); });
  if (c.tandem && !G.LANGS[c.tandem]) problems.push(id+' tandem '+c.tandem);
  if (c.luoghi.length<4) problems.push(id+' few places');
  c.luoghi.forEach(p=>{ if(!p.w||!p.d||!p.f||typeof p.c!=='number') problems.push(id+' place '+p.n); });
  c.ricette.forEach(r=>{ if(r.i.length<4||r.i.length>8) problems.push(id+' recipe ing count '+r.n+' '+r.i.length); if(r.p.length<4) problems.push(id+' steps '+r.n); if(r.t.length<3) problems.push(id+' traps '+r.n);
     r.t.forEach(t=>{ if (r.i.map(x=>x.toLowerCase()).includes(t.toLowerCase())) problems.push(id+' trap equals ing '+t); }); });
  if (!c.musica.sc || c.musica.sc.length<5) problems.push(id+' scale');
  if (!(c.festa.m>=1&&c.festa.m<=12)) problems.push(id+' festa');
}
// duplicate place ids
const seen = {}; for (const id of ids) for (const p of G.COUNTRIES[id].luoghi) { if (seen[p.id]) problems.push('dup '+p.id); seen[p.id]=1; }
// langs words unique
for (const [k,L] of Object.entries(G.LANGS)) { const loc = L.w.map(w=>w[1]); if (new Set(loc).size!==loc.length) problems.push('dup words '+k); if (L.w.length<8) problems.push('few words '+k); const it = L.w.map(w=>w[0]); if (new Set(it).size!==it.length) problems.push('dup it '+k); }
// emoji fallbacks
const fb = new Set(); for (const r of Object.values(G.RECIPES)) for (const i of r.i.concat(r.t)) if (G.emojiFor(i)==='🥄') fb.add(i);
console.log('emoji fallback:', [...fb].join(', '));
// viaggi: coordinate plausibili (tra 3 e 4500 km dalla capitale), città indicata
for (const id of ids) {
  const c = G.COUNTRIES[id], viaggi = c.luoghi.filter(p => p.v);
  if (viaggi.length < 1) problems.push(id + ' senza viaggi');
  viaggi.forEach(p => {
    if (!p.citta || typeof p.lat !== 'number' || typeof p.lon !== 'number') problems.push(id + ' viaggio senza città o coordinate: ' + p.n);
    else { const km = G.distKm(c, p); if (km < 3 || km > 4500) problems.push(id + ' viaggio a ' + km + ' km: ' + p.n); }
  });
}
// frasari: ogni lingua straniera di lavoro o di tandem ne ha uno, con le frasi A1 quasi complete
const usate = new Set(); ids.forEach(id => { const c = G.COUNTRIES[id]; c.lingue.concat(c.tandem ? [c.tandem] : []).forEach(l => { if (l !== 'it') usate.add(l); }); });
for (const l of usate) {
  const F = G.FRASARI[l];
  if (!F) { problems.push('frasario mancante: ' + l); continue; }
  if (F.f.length !== G.FRASI.length) problems.push('frasario ' + l + ': ' + F.f.length + ' voci invece di ' + G.FRASI.length);
  const a1 = G.FRASI.filter((c, i) => c.liv === 1 && F.f[i]).length;
  if (a1 < 10) problems.push('frasario ' + l + ': solo ' + a1 + ' frasi A1');
  F.f.forEach((v, i) => { if (v && (v.length < 2 || v.length > 3 || v.some(x => typeof x !== 'string' || !x.trim()))) problems.push('frasario ' + l + ' voce ' + G.FRASI[i].k); });
  const testi = F.f.filter(Boolean).map(v => v[0].toLowerCase()); if (new Set(testi).size !== testi.length) problems.push('frasario ' + l + ': frasi doppie');
  if (!F.nota) problems.push('frasario ' + l + ': manca la nota');
}
// nozioni: tutte le nazioni, campi completi
for (const id of ids) {
  const N = G.NOZIONI[id];
  if (!N) { problems.push('nozioni mancanti: ' + id); continue; }
  for (const k of ['gov', 'cs', 'ab', 'fuso', 'guida', 'pref']) if (N[k] === undefined) problems.push('nozioni ' + id + ' senza ' + k);
  if (!Array.isArray(N.cs) || N.cs.length < 2) problems.push('nozioni ' + id + ': capo dello Stato');
  if (N.cg && N.cg.length < 2) problems.push('nozioni ' + id + ': capo del governo');
  if (!/^\+\d+$/.test(N.pref)) problems.push('nozioni ' + id + ': prefisso ' + N.pref);
  if (['destra', 'sinistra'].indexOf(N.guida) < 0) problems.push('nozioni ' + id + ': guida');
  if (!(N.ab > 0)) problems.push('nozioni ' + id + ': abitanti');
}
// weekend: ogni viaggio ha due tappe e una specialità, mezzi validi
for (const p of Object.values(G.PLACES).filter(p => p.v)) {
  if (!p.tappe || p.tappe.length !== 2 || !p.cibo) { problems.push('weekend mancante: ' + p.id); continue; }
  p.tappe.forEach(t => { if (!t.n || !t.d || !t.f || typeof t.c !== 'number') problems.push('tappa incompleta: ' + t.id); });
  if (!p.cibo.n || !p.cibo.d) problems.push('specialità incompleta: ' + p.id);
  if (['', 'tav', 'strada', 'aereo', 'nave', 'barca'].indexOf(p.mezzi) < 0) problems.push('mezzi sconosciuti: ' + p.id + ' ' + p.mezzi);
}
console.log('viaggi', Object.values(G.PLACES).filter(p => p.v).length, 'frasari', Object.keys(G.FRASARI).length, 'nozioni', Object.keys(G.NOZIONI).length);
console.log(problems.length? problems.join('\n') : 'no problems');
