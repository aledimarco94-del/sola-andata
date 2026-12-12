// Simulazione di bilanciamento: carica i dati e il motore in un contesto Node.
const vm = require('vm'); const fs = require('fs');
function load(seedRandom) {
  const ctx = { console, Math: Object.create(Math) };
  ctx.window = ctx; ctx.localStorage = { getItem(){return null}, setItem(){}, removeItem(){} };
  ctx.window.localStorage = ctx.localStorage;
  vm.createContext(ctx);
  const files = ['js/core/base.js','js/data/lingue.js','js/data/frasari.js','js/data/gioco.js','js/data/europa1.js','js/data/europa2.js','js/data/europa3.js','js/data/mondo.js','js/data/viaggi.js','js/data/weekend1.js','js/data/weekend2.js','js/data/weekend3.js','js/data/weekend4.js','js/data/nozioni.js','js/core/engine.js'];
  for (const f of files) vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', f),'utf8'), ctx, {filename:f});
  return ctx.G;
}
/* Il bot sostiene gli esami di lingua pronti: li supera con probabilità pari alla sua abilità */
function esami(G, E, opt) {
  for (const l of Object.keys(G.S.lingue)) {
    if (!E.esamePronto(l) || !E.puoEsame(l).ok) continue;
    E.iniziaEsame(l);
    E.esitoEsame(l, Math.random() < opt.abilita ? 0.9 : 0.6);
  }
}
/* Prossima destinazione: il paese sbloccato e non completato più vicino */
function prossimaMeta(G, E) {
  const s = G.S, c = E.paese();
  return G.ORDER.filter(id => id !== s.paese && s.continenti.includes(G.COUNTRIES[id].cont) && !E.completamento(id).completo)
    .sort((a, b) => G.distKm(c, G.COUNTRIES[a]) - G.distKm(c, G.COUNTRIES[b]))[0] || null;
}
function botMonth(G, E, opt) {
  const s = G.S; const c = E.paese();
  const comp = E.completamento(s.paese);
  esami(G, E, opt);
  const meta = comp.pct >= 50 ? prossimaMeta(G, E) : null;
  const linguaMeta = meta && E.livLingua(meta) < 1 ? G.COUNTRIES[meta].lingue.find(l => l !== 'it') : null;
  // sblocca continenti
  if (E.sblocchiDisponibili() > 0) { const cont = G.CONT_ORDER.find(k => s.continenti.indexOf(k) < 0); E.sbloccaContinente(cont); }
  // kit hobby
  for (const h of ['cucina','musica','foto']) if (!s.hobby[h].kit && s.soldi > G.HOBBIES[h].kit + 2*E.speseFisse()) E.compraKit(h);
  // corso
  if (!s.corso && opt.studia) {
    const buffer = 1.5*E.speseFisse();
    let scelta = null;
    const locali = c.lingue.filter(l=>l!=='it');
    if (E.livLocale(s.paese) < 3 && locali.length && !E.esamePronto(locali[0])) scelta = ['lingua', locali[0]];
    if (!scelta) {
      // skill che sblocca il lavoro migliore qui
      let best = null;
      for (const j of G.JOBS) {
        const miss = Object.keys(j.req).filter(k => (s.skill[k]||0) < j.req[k]);
        if (miss.length !== 1) continue;
        if ((s.skill[miss[0]]||0) + 1 < j.req[miss[0]]) continue;
        const st = E.stipendio(j.id, s.paese);
        if (s.lavoro && st <= s.lavoro.stip*1.08) continue;
        if (!best || st > best.st) best = { st, k: miss[0] };
      }
      if (best) scelta = ['skill', best.k];
    }
    if (!scelta && linguaMeta && !E.esamePronto(linguaMeta)) scelta = ['lingua', linguaMeta];
    if (!scelta && E.liv('en') < 4 && !E.esamePronto('en')) scelta = ['lingua','en'];
    if (!scelta) { // lingua di un paese vicino non completato
      const target = G.ORDER.filter(id => s.continenti.includes(G.COUNTRIES[id].cont) && !E.completamento(id).completo && id!==s.paese)
        .sort((a,b)=>G.distKm(c,G.COUNTRIES[a])-G.distKm(c,G.COUNTRIES[b]))[0];
      if (target) { const l = G.COUNTRIES[target].lingue[0]; if (E.liv(l) < 3) scelta = ['lingua', l]; }
    }
    if (scelta) { const inf = E.infoCorso(scelta[0], scelta[1], false); if (inf && s.soldi - inf.costo > buffer) E.iscriviti(scelta[0], scelta[1], false); }
  }
  // lavoro migliore qui
  if (s.ap > 0) {
    const off = E.offerte().filter(o => o.ok && o.aperto && (!s.lavoro || o.stip > s.lavoro.stip*1.05));
    if (off.length) E.colloquio(off[0].id);
  }
  let guard = 0;
  const apStop = Math.max(0, s.ap - (opt.apUse === undefined ? 99 : opt.apUse));
  while (s.ap > apStop && guard++ < 10) {
    const fd = E.festaDisponibile();
    if (fd && !fd.fatta && s.soldi > fd.costo) { E.vaiFesta(); continue; }
    const fel = s.fel;
    const costoMeta = p => p.v ? E.stimaWeekend(p, E.durateWeekend(p)[0]).costo + 40 : E.costoLuogo(p);
    const apMeta = p => p.v ? E.durateWeekend(p)[0] : 1;
    const unvisited = c.luoghi.filter(p => !s.visti[p.id] && s.ap >= apMeta(p) && s.soldi - costoMeta(p) > 0.5*E.speseFisse());
    /* Il bot organizza i viaggi da solo: mezzo più comodo ed economico, ostello, prima il luogo famoso */
    const visita = p => {
      if (!p.v) return E.visita(p.id).ok;
      const durate = E.durateWeekend(p);
      const giorni = durate.indexOf(2) >= 0 && s.ap >= 2 && Math.random() < 0.5 ? 2 : durate[0];
      const m = E.mezziWeekend(p, giorni).sort((a, b) => a.persi - b.persi || a.costo - b.costo)[0];
      const r = E.partiWeekend(p.id, giorni, m.id, giorni === 2 ? 'ostello' : null);
      if (!r.ok) return false;
      while (s.weekend && s.weekend.fatte.length < s.weekend.momenti.length) {
        const att = E.attivitaWeekend(p).filter(a => (a.tipo === 'giro' || s.weekend.fatte.indexOf(a.k) < 0) && a.costo <= s.soldi)
          .sort((a, b) => (b.tipo === 'luogo') - (a.tipo === 'luogo') || b.fel - a.fel);
        if (!att.length || !E.attivitaInViaggio(att[0].k).ok) break;
      }
      E.fineWeekend();
      return true;
    };
    const doHobby = (h, esito) => { const r = E.iniziaHobby(h); if (!r.ok) return false; const ok = Math.random() < opt.abilita; esito.successo = ok; esito.punteggio = ok ? 0.9 : 0.4; E.fineHobby(h, esito); return true; };
    const recipe = c.ricette.find(r => !s.ricette[r.id]);
    if (E.puoRespirare()) E.respiro();
    if (unvisited.length && E.uso('visite') + E.uso('weekend') < 2 && visita(unvisited[0])) continue;
    if (recipe && s.hobby.cucina.kit && E.uso('hobby:cucina') < 1 && doHobby('cucina', {ricetta: recipe.id})) continue;
    if (!s.musica[s.paese] && s.hobby.musica.kit && E.uso('hobby:musica') < 1 && doHobby('musica', {paese: s.paese})) continue;
    if (!s.quiz[s.paese] && E.uso('hobby:quiz') < 1 && doHobby('quiz', {paese: s.paese})) continue;
    const loc = c.lingue.find(l => l !== 'it' && E.liv(l) < 3 && !E.esamePronto(l));
    if (loc && E.uso('hobby:tandem') < 1 && doHobby('tandem', {lingua: loc})) continue;
    if (linguaMeta && !E.esamePronto(linguaMeta) && E.uso('hobby:tandem') < 2 && doHobby('tandem', {lingua: linguaMeta})) continue;
    if (unvisited.length && visita(unvisited[0])) continue;
    const fotoP = c.luoghi.find(p => s.visti[p.id] && !s.foto[p.id]);
    if (fotoP && s.hobby.foto.kit && E.uso('hobby:foto') < 1 && doHobby('foto', {foto: fotoP.id})) continue;
    if (s.soldi < 2*E.speseFisse() && s.lavoro && E.uso('straordinari') < 1 && fel > 50) { E.straordinari(); continue; }
    // svago
    const sv = ['amici','passeggiata','cinema','riposo'].find(id => E.uso('svago:'+id) < 1);
    if (sv) { const r = E.svago(sv); if (r.ok) continue; }
    E.svago('riposo'); 
  }
  esami(G, E, opt);
  // trasloco se paese completato (o quasi) 
  const comp2 = E.completamento(s.paese);
  const stuck = comp2.luoghi[0]===comp2.luoghi[1] && comp2.ricette[0]===comp2.ricette[1] && comp2.musica && comp2.quiz;
  if ((comp2.completo || (stuck && E.livLocale(s.paese) < 3 && s.mesiQui > 14)) && s.ap === 0) s._vuoleTraslocare = true;
  return stuck;
}
function tryMove(G, E) {
  const s = G.S;
  const cands = [];
  for (const id of G.ORDER) {
    if (id === s.paese) continue;
    const cc = G.COUNTRIES[id];
    if (!s.continenti.includes(cc.cont)) continue;
    if (E.completamento(id).completo) continue;
    for (const casa of [0,1]) {
      const scelte = [];
      if (s.lavoro && G.JOB[s.lavoro.id].remoto) scelte.push({tipo:'remoto'});
      for (const o of E.offerte(id)) if (o.ok && o.aperto) scelte.push({tipo:'lavoro', id:o.id});
      for (const sc of scelte) {
        const req = E.requisitiTrasloco(id, casa, sc);
        if (!req.every(r=>r.ok)) continue;
        const pr = E.preventivo(id, casa, sc);
        if (s.soldi - pr.totale < 2*E.speseFisse(id, casa)) continue;
        if (pr.saldo < 150) continue;
        cands.push({ id, casa, sc, saldo: pr.saldo, km: pr.km, score: pr.saldo - pr.km*0.2 + (casa===1?60:0) });
      }
    }
  }
  if (!cands.length) return false;
  cands.sort((a,b)=>b.score-a.score);
  const best = cands[0];
  const r = E.trasloca(best.id, best.casa, best.sc);
  return r.trasferito;
}
function run(jobId, opt, months) {
  const G = load(); const E = G.E;
  E.nuovaPartita({ nome:'Bot', diff: opt.diff||'normale', lavoro: jobId, casa: opt.casa ?? 0 });
  const s = G.S; const traccia = [];
  let complete5 = null, firstMove = null, minFel = 100, sumFel = 0, burn = 0;
  for (let m = 0; m < months; m++) {
    if (s.gameOver) break;
    if (opt.bot) botMonth(G, E, opt);
    if (opt.bot && s._vuoleTraslocare) { s.ap = Math.max(s.ap, 1); if (tryMove(G, E)) { s._vuoleTraslocare = false; if (firstMove===null) firstMove = m; } }
    else if (opt.bot && s.mesiQui > 30 && s.ap>0) { if (tryMove(G,E) && firstMove===null) firstMove = m; }
    const r = E.fineMese();
    if (r.burnout) burn++;
    minFel = Math.min(minFel, s.fel); sumFel += s.fel;
    const nc = E.nazioniComplete().length;
    if (nc >= 5 && complete5 === null) complete5 = s.mese;
    if (m % 12 === 11) traccia.push(`${E.dataTesto()} ${s.paese} €${Math.round(s.soldi)} fel${Math.round(s.fel)} job:${s.lavoro? s.lavoro.id+'@'+s.lavoro.stip : '-'} compl:${nc} lingue:${Object.entries(s.lingue).filter(([k,v])=>k!=='it'&&v.l>0).map(([k,v])=>k+v.l).join(',')}`);
  }
  return { jobId, months: s.mese, soldi: Math.round(s.soldi), fel: Math.round(s.fel), minFel, avgFel: Math.round(sumFel/s.mese), burn, gameOver: s.gameOver, complete: E.nazioniComplete(), complete5, firstMove, conts: s.continenti, traccia, punteggio: E.punteggio(), traslochi: s.stats.traslochi };
}
module.exports = { run, load };
if (require.main === module) {
  const mode = process.argv[2] || 'bot';
  if (mode === 'idle') {
    for (const j of ['cameriere','dev_junior','infermiere']) { const r = run(j, {bot:false}, 36); console.log('IDLE', j, 'fel', r.fel, 'minFel', r.minFel, 'burnouts', r.burn, 'soldi', r.soldi, r.gameOver ? 'GAMEOVER' : ''); }
  } else {
    const starters = (process.argv[3]||'cameriere,commesso,operaio,receptionist,impiegato,cuoco,grafico,insegnante,infermiere,dev_junior').split(',');
    const extra = JSON.parse(process.argv[4]||'{}');
    for (const j of starters) {
      const runs = []; for (let k=0;k<5;k++) runs.push(run(j, Object.assign({bot:true, studia:true, abilita:0.8}, extra), 120));
      const c5 = runs.map(r=>r.complete5).filter(x=>x!==null);
      console.log(j.padEnd(13), 'compl5 mesi:', c5.length? c5.join(',') : 'mai', '| compl@120:', runs.map(r=>r.complete.length).join(','), '| fel medio', runs.map(r=>r.avgFel).join(','), '| burn', runs.map(r=>r.burn).join(','), '| soldi', runs.map(r=>r.soldi).join(','), '| GO', runs.filter(r=>r.gameOver).length, '| primo trasloco', runs.map(r=>r.firstMove).join(','));
    }
    const r = run('cameriere', {bot:true, studia:true, abilita:0.8}, 120); console.log(r.traccia.join('\n')); console.log('complete', r.complete.join(','), 'continenti', r.conts.join(','));
  }
}
