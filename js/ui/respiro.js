/* Respirazione guidata: un minuto a tempo (inspira 4 secondi, espira 6), una volta al mese.
   Per tutto il minuto il gioco è fermo: il resto della pagina diventa inerte e il tempo
   conta solo mentre la pagina è in primo piano. Alla fine dà felicità senza usare tempo libero. */
(function () {
  var R = G.Respiro = {};
  var U = G.UI, E = G.E;
  var DURATA = 60, INSPIRA = 4, ESPIRA = 6, CICLO = INSPIRA + ESPIRA;
  var velo = null, inerti = [], attivo = false, frame = 0;

  function blocca() {
    inerti = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== velo && !el.inert && el.tagName !== 'SCRIPT') { el.inert = true; inerti.push(el); }
    });
  }
  function sblocca() { inerti.forEach(function (el) { el.inert = false; }); inerti = []; }
  function chiudi() {
    attivo = false;
    if (frame) cancelAnimationFrame(frame);
    document.removeEventListener('keydown', tastiera, true);
    sblocca();
    if (velo) velo.remove();
    velo = null;
    U.aggiornaLeggero();
  }
  /* Nessuna scorciatoia fa uscire: niente Esc, il Tab resta dentro la finestra */
  function tastiera(e) {
    if (!velo) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); }
    if (e.key === 'Tab') {
      var b = velo.querySelectorAll('button');
      if (!b.length) { e.preventDefault(); return; }
      var primo = b[0], ultimo = b[b.length - 1];
      if (e.shiftKey && document.activeElement === primo) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primo.focus(); }
    }
  }
  function contenuto(html) {
    velo.querySelector('.rs-dentro').innerHTML = G.gx(html);
    var b = velo.querySelector('[data-fuoco]') || velo.querySelector('button');
    if (b) try { b.focus({ preventScroll: true }); } catch (e) { }
  }

  R.apri = function () {
    if (!E.puoRespirare()) { U.toast('La respirazione guidata si fa una volta al mese.', 'errore'); return; }
    U.chiudiTutto();
    velo = document.createElement('div');
    velo.className = 'respiro';
    velo.setAttribute('role', 'dialog');
    velo.setAttribute('aria-modal', 'true');
    velo.setAttribute('aria-label', 'Respirazione guidata');
    velo.innerHTML = '<div class="rs-dentro"></div><p class="vh" aria-live="assertive" data-voce></p>';
    document.body.appendChild(velo);
    blocca();
    document.addEventListener('keydown', tastiera, true);
    contenuto('<h2 class="rs-titolo">Prenditi un minuto per te stesso/a/*</h2>' +
      '<p class="rs-testo">Per sessanta secondi il gioco si ferma. Siediti comodo/a, spalle giù. Segui il cerchio: quando cresce inspira dal naso, quando si stringe espira piano dalla bocca.</p>' +
      '<p class="rs-testo tenue">Inspiri per 4 secondi ed espiri per 6: sei respiri lenti in un minuto.</p>' +
      '<div class="rs-bottoni"><button class="btn primario" data-rs="via" data-fuoco>Comincia</button><button class="btn" data-rs="no">Non ora</button></div>');
    velo.querySelector('[data-rs=via]').addEventListener('click', via);
    velo.querySelector('[data-rs=no]').addEventListener('click', chiudi);
  };

  function via() {
    contenuto('<div class="rs-cerchio" aria-hidden="true"><span class="rs-fase">Inspira</span><span class="rs-conta">1</span></div>' +
      '<p class="rs-tempo"><span data-resto>1:00</span></p>' +
      '<div class="rs-barra" aria-hidden="true"><i></i></div>' +
      '<p class="rs-nota">Il gioco riprende tra un minuto.</p>' +
      '<button class="link rs-stop" data-rs="stop">Interrompi (niente felicità)</button>');
    var cerchio = velo.querySelector('.rs-cerchio'), fase = velo.querySelector('.rs-fase'), conta = velo.querySelector('.rs-conta');
    var resto = velo.querySelector('[data-resto]'), barra = velo.querySelector('.rs-barra i'), voce = velo.querySelector('[data-voce]');
    velo.querySelector('[data-rs=stop]').addEventListener('click', function () {
      chiudi();
      U.toast('Respirazione interrotta: puoi rifarla quando vuoi, questo mese.', 'errore');
    });
    var trascorso = 0, ultimo = performance.now(), faseAttuale = -1, secondoAttuale = -1;
    attivo = true;
    function passo(ora) {
      if (!attivo) return;
      // il tempo scorre solo con la pagina in vista: se si cambia scheda, il minuto si ferma
      if (!document.hidden) trascorso += Math.min(ora - ultimo, 250);
      ultimo = ora;
      var sec = trascorso / 1000;
      if (sec >= DURATA) { finito(); return; }
      var t = sec % CICLO, inspira = t < INSPIRA;
      var k = inspira ? t / INSPIRA : 1 - (t - INSPIRA) / ESPIRA;
      k = 0.5 - Math.cos(Math.PI * k) / 2; // movimento morbido
      cerchio.style.setProperty('--k', k.toFixed(3));
      var f = inspira ? 0 : 1;
      if (f !== faseAttuale) {
        faseAttuale = f;
        fase.textContent = inspira ? 'Inspira' : 'Espira';
        cerchio.classList.toggle('esp', !inspira);
        voce.textContent = inspira ? 'Inspira' : 'Espira';
        G.Audio.nota(inspira ? 392 : 294, inspira ? 1.2 : 1.6, 'sine', 0.05);
      }
      var n = Math.floor(inspira ? t : t - INSPIRA) + 1;
      if (n !== secondoAttuale) { secondoAttuale = n; conta.textContent = n; }
      var rimasti = Math.ceil(DURATA - sec);
      resto.textContent = '0:' + (rimasti < 10 ? '0' : '') + rimasti;
      barra.style.width = (sec / DURATA * 100).toFixed(1) + '%';
      frame = requestAnimationFrame(passo);
    }
    frame = requestAnimationFrame(passo);
  }

  function finito() {
    attivo = false;
    var r = E.respiro();
    G.Audio.sfx('ok');
    contenuto('<h2 class="rs-titolo">Fatto</h2>' +
      '<p class="rs-testo">' + (r.ok ? (r.fel >= 0.5 ? 'Un minuto solo per te: <b>+' + Math.round(r.fel) + ' felicità</b>, senza usare tempo libero.' : 'Un minuto solo per te. La felicità era già al massimo.') : U.esc(r.msg)) + '</p>' +
      '<p class="rs-testo tenue">Potrai rifarlo il mese prossimo.</p>' +
      '<div class="rs-bottoni"><button class="btn primario" data-rs="fine" data-fuoco>Torna al gioco</button></div>');
    velo.querySelector('[data-rs=fine]').addEventListener('click', chiudi);
  }
})();
