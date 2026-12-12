/* Avvio del gioco */
(function () {
  window.addEventListener('error', function (e) {
    if (G.UI && G.UI.toast) G.UI.toast('Qualcosa non ha funzionato: ' + G.UI.esc(e.message || 'errore'), 'errore');
  });
  function avvia() { G.Avvio.titolo(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
