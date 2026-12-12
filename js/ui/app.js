/* Comportamenti dell'app installata sul telefono: valgono solo quando il gioco si apre
   dall'icona a schermo intero, non nel browser e non nel file aperto con doppio clic. */
(function () {
  var U = G.UI;
  var inApp = !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  G.inApp = inApp;
  if (!inApp) return;
  document.documentElement.classList.add('in-app');

  // la partita sta nella memoria del browser: si chiede di non svuotarla quando manca spazio
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }

  /* Tasto Indietro di Android: chiude la finestra aperta, poi riporta alla scheda Città o alla
     schermata iniziale. Da lì il primo Indietro avvisa e il secondo esce dall'app.
     Funziona con una voce «di guardia» nella cronologia, rimessa dopo ogni Indietro gestito. */
  var armata = false, attesa = null;
  function arma() {
    clearTimeout(attesa);
    if (!armata) { history.pushState({ sa: 'guardia' }, ''); armata = true; }
  }
  history.replaceState({ sa: 'radice' }, '');
  arma();

  window.addEventListener('popstate', function () {
    armata = false;
    var root = U.$('#modale-root'), su = root && root.lastElementChild;
    if (document.querySelector('.respiro')) { arma(); return; }        // il minuto per sé non si interrompe
    if (su) {
      if (!su.querySelector('.no-esc')) U.chiudiModale(su);
      arma();
      return;
    }
    if (document.body.classList.contains('in-avvio')) {
      if (!document.querySelector('[data-av=nuova]')) { G.Avvio.titolo(); arma(); return; }
    } else if (U.scheda() !== 'citta') {
      U.vai('citta');
      window.scrollTo(0, 0);
      arma();
      return;
    }
    // niente da chiudere: un altro Indietro entro qualche secondo chiude l'app
    U.toast('Premi ancora Indietro per uscire');
    attesa = setTimeout(arma, 2500);
  });
  // se dopo l'avviso si torna a giocare, la guardia torna al suo posto
  document.addEventListener('click', function () { if (!armata) arma(); }, true);
})();
