/* Piccolo sintetizzatore con la Web Audio API: note per il minigioco musicale
   ed effetti sonori.
   I browser lasciano suonare una pagina solo dopo un tocco o un clic: il contesto audio
   nasce e si sblocca al primo gesto, dentro il gestore dell'evento. Su iPhone e iPad la
   Web Audio tace con l'interruttore del silenzioso: si chiede la sessione «playback»
   (navigator.audioSession) o, dove non c'è, si tiene acceso un audio muto in loop. */
(function () {
  var A = G.Audio = {};
  var ctx = null, sbloccato = false, muto = null;
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function crea() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { ctx = null; }
    return ctx;
  }
  /* WAV di un secondo di silenzio, generato al volo (niente file esterni) */
  function silenzio() {
    var n = 8000, b = new ArrayBuffer(44 + n), v = new DataView(b), i;
    function str(o, s) { for (i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    str(36, 'data'); v.setUint32(40, n, true);
    for (i = 0; i < n; i++) v.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function sblocca() {
    var ac = crea(); if (!ac) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    if (ac.state !== 'running') { try { ac.resume(); } catch (e) { } }
    if (!sbloccato) {
      try { // un campione vuoto suonato dentro il gesto: necessario sui vecchi Safari
        var buf = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource();
        src.buffer = buf; src.connect(ac.destination); src.start(0);
      } catch (e) { }
      if (IOS && !navigator.audioSession && !muto) {
        try {
          muto = new Audio(silenzio()); muto.loop = true; muto.setAttribute('playsinline', '');
          muto.disableRemotePlayback = true; muto.play().catch(function () { });
        } catch (e) { muto = null; }
      }
    }
    sbloccato = ac.state === 'running' || sbloccato;
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (A.attivo()) sblocca(); }, true);
  });
  document.addEventListener('visibilitychange', function () {
    if (!muto) return;
    if (document.hidden) muto.pause(); else if (sbloccato) muto.play().catch(function () { });
  });

  /* Il contesto si usa solo dopo il primo gesto: prima non c'è niente da suonare */
  function c() {
    if (!ctx) return null;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { } }
    return ctx;
  }
  A.attivo = function () { return !G.S || G.S.audio !== false; };
  A.stato = function () {
    if (!(window.AudioContext || window.webkitAudioContext)) return 'assente';
    if (!A.attivo()) return 'spento';
    return ctx && ctx.state === 'running' ? 'ok' : 'bloccato';
  };
  A.prova = function () { sblocca(); A.nota(523.25, 0.25, 'triangle', 0.22); A.nota(659.25, 0.25, 'triangle', 0.22, 0.18); A.nota(783.99, 0.4, 'triangle', 0.22, 0.36); };
  A.ios = IOS;
  A.freq = function (semitoni, base) { return (base || 261.63) * Math.pow(2, semitoni / 12); };

  A.nota = function (freq, durata, timbro, volume, ritardo) {
    if (!A.attivo()) return;
    var ac = c(); if (!ac) return;
    var t = ac.currentTime + (ritardo || 0);
    var osc = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    osc.type = timbro || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    f.type = 'lowpass'; f.frequency.value = timbro === 'sine' ? 4000 : 2400;
    var v = volume || 0.18;
    if (timbro === 'square' || timbro === 'sawtooth') v *= 0.45;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (durata || 0.35));
    osc.connect(f); f.connect(g); g.connect(ac.destination);
    osc.start(t); osc.stop(t + (durata || 0.35) + 0.05);
  };

  A.sfx = function (tipo) {
    if (!A.attivo()) return;
    switch (tipo) {
      case 'click': A.nota(660, 0.06, 'sine', 0.08); break;
      case 'flap': for (var i = 0; i < 6; i++) A.nota(1800 + Math.random() * 600, 0.025, 'square', 0.05, i * 0.035); break;
      case 'monete': A.nota(988, 0.09, 'sine', 0.12); A.nota(1319, 0.2, 'sine', 0.12, 0.08); break;
      case 'ok': A.nota(523, 0.12, 'triangle'); A.nota(659, 0.12, 'triangle', 0.18, 0.1); A.nota(784, 0.25, 'triangle', 0.18, 0.2); break;
      case 'ko': A.nota(220, 0.25, 'sawtooth', 0.15); A.nota(185, 0.35, 'sawtooth', 0.15, 0.15); break;
      case 'timbro': A.nota(110, 0.12, 'square', 0.2); A.nota(70, 0.18, 'sine', 0.3, 0.02); break;
      case 'treno': A.nota(587, 0.3, 'triangle', 0.15); A.nota(740, 0.3, 'triangle', 0.15, 0.32); A.nota(880, 0.5, 'triangle', 0.15, 0.64); break;
    }
  };
})();
