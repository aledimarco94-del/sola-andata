/* Mappa interattiva in SVG: confini da Natural Earth (inclusi nel file), capitali,
   colore delle nazioni in base al completamento, trascinamento e zoom. */
(function () {
  var M = G.Mappa = {};
  var NS = 'http://www.w3.org/2000/svg';
  var D = null, svg, gPaesi, gLinea, gMarker, cont, view = null, anim = null;
  var selezionato = null;
  var markers = {}, etichette = {}, paths = {};

  M.proietta = function (lon, lat) {
    return [D.W / 2 + D.s * lon * Math.PI / 180, D.ty - D.s * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
  };
  function boxToView(box) {
    var a = M.proietta(box[0], box[1]), b = M.proietta(box[2], box[3]);
    return adatta({ x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] });
  }
  function adatta(v) {
    var cw = Math.max(cont.clientWidth, 200), ch = Math.max(cont.clientHeight, 200);
    var ra = cw / ch, rv = v.w / v.h;
    if (rv > ra) { var nh = v.w / ra; v.y -= (nh - v.h) / 2; v.h = nh; }
    else { var nw = v.h * ra; v.x -= (nw - v.w) / 2; v.w = nw; }
    return v;
  }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  M.monta = function (contenitore) {
    D = G.MAPDATA; cont = contenitore;
    if (svg && svg.parentNode === cont) { M.aggiorna(); return; }
    cont.innerHTML = '';
    svg = el('svg', { 'class': 'mappa-svg', role: 'img', 'aria-label': 'Mappa delle capitali' }, cont);
    el('rect', { x: -500, y: -500, width: D.W + 1000, height: D.H + 1000, 'class': 'mare' }, svg);
    el('path', { d: D.bg, 'class': 'terra-altro' }, svg);
    gPaesi = el('g', {}, svg);
    Object.keys(D.countries).forEach(function (cid) {
      if (!G.COUNTRIES[cid]) { el('path', { d: D.countries[cid], 'class': 'terra-altro' }, gPaesi); return; }
      paths[cid] = el('path', { d: D.countries[cid], 'class': 'terra', 'data-cid': cid }, gPaesi);
    });
    gLinea = el('g', { 'class': 'rotta' }, svg);
    gMarker = el('g', {}, svg);
    G.ORDER.forEach(function (cid) {
      var c = G.COUNTRIES[cid], p = M.proietta(c.lon, c.lat);
      var g = el('g', { 'class': 'capitale', 'data-cid': cid, transform: 'translate(' + p[0] + ',' + p[1] + ')' }, gMarker);
      el('circle', { r: 10, 'class': 'alone' }, g);
      el('circle', { r: 4, 'class': 'punto' }, g);
      var t = el('text', { x: 7, y: 3, 'class': 'nome' }, g);
      t.textContent = c.cap;
      markers[cid] = g; etichette[cid] = t;
    });
    // interazione: trascina, zoom con rotella e pizzico, tocco per selezionare
    var punti = {}, inizio = null, mosso = false, pinch = null;
    svg.addEventListener('pointerdown', function (e) {
      svg.setPointerCapture(e.pointerId);
      punti[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(punti);
      if (ids.length === 1) { inizio = { x: e.clientX, y: e.clientY, v: Object.assign({}, view) }; mosso = false; }
      if (ids.length === 2) {
        var a = punti[ids[0]], b = punti[ids[1]];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), v: Object.assign({}, view), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
        mosso = true;
      }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!punti[e.pointerId]) return;
      punti[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(punti), r = svg.getBoundingClientRect();
      if (ids.length === 2 && pinch) {
        var a = punti[ids[0]], b = punti[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomIntorno(pinch.v, pinch.d / Math.max(d, 1), (pinch.cx - r.left) / r.width, (pinch.cy - r.top) / r.height);
      } else if (inizio) {
        var dx = e.clientX - inizio.x, dy = e.clientY - inizio.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) mosso = true;
        if (mosso) {
          stopAnim();
          view = { x: inizio.v.x - dx * inizio.v.w / r.width, y: inizio.v.y - dy * inizio.v.h / r.height, w: inizio.v.w, h: inizio.v.h };
          applica();
        }
      }
    });
    function fine(e) {
      var era = punti[e.pointerId];
      delete punti[e.pointerId];
      if (Object.keys(punti).length < 2) pinch = null;
      if (Object.keys(punti).length === 0) {
        if (!mosso && era) {
          var t = document.elementFromPoint(e.clientX, e.clientY);
          var target = t && t.closest ? t.closest('[data-cid]') : null;
          if (target) M.tocca(target.getAttribute('data-cid'));
        }
        inizio = null;
      }
    }
    svg.addEventListener('pointerup', fine);
    svg.addEventListener('pointercancel', fine);
    svg.addEventListener('wheel', function (e) {
      e.preventDefault(); stopAnim();
      var r = svg.getBoundingClientRect();
      zoomIntorno(view, Math.exp(e.deltaY * 0.0015), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    }, { passive: false });
    window.addEventListener('resize', function () { if (view && cont.clientWidth) { view = adatta(view); applica(); } });
    M.vai(G.COUNTRIES[G.S.paese].cont, false);
    M.aggiorna();
  };

  function zoomIntorno(base, f, fx, fy) {
    var w = G.clamp(base.w * f, 25, D.W * 1.2);
    var k = w / base.w;
    var h = base.h * k;
    view = { x: base.x + (base.w - w) * fx, y: base.y + (base.h - h) * fy, w: w, h: h };
    applica();
  }
  function stopAnim() { if (anim) { cancelAnimationFrame(anim); anim = null; } }
  function applica() {
    svg.setAttribute('viewBox', view.x + ' ' + view.y + ' ' + view.w + ' ' + view.h);
    var u = view.w / Math.max(cont.clientWidth, 200); // unità SVG per pixel
    var mostraNomi = u < 0.55;
    var occupati = [];
    function libero(b) {
      for (var i = 0; i < occupati.length; i++) {
        var o = occupati[i];
        if (b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y) return false;
      }
      return true;
    }
    // i pallini delle capitali sono ostacoli per le etichette
    Object.keys(markers).forEach(function (cid) {
      var g = markers[cid];
      var cur = cid === G.S.paese, sel = cid === selezionato;
      g.children[0].setAttribute('r', (cur ? 13 : 10) * u);
      g.children[1].setAttribute('r', (cur ? 6.5 : sel ? 5.5 : 4.2) * u);
      var c = G.COUNTRIES[cid], p = M.proietta(c.lon, c.lat);
      occupati.push({ x: p[0] - 4 * u, y: p[1] - 4 * u, w: 8 * u, h: 8 * u, cid: cid });
    });
    // etichette: prima la città dove vivi e quella selezionata, poi le altre; a destra o a sinistra del punto
    var ordine = Object.keys(markers).sort(function (a, b) {
      function prio(x) { return x === G.S.paese ? 0 : x === selezionato ? 1 : 2; }
      return prio(a) - prio(b);
    });
    ordine.forEach(function (cid) {
      var t = etichette[cid];
      var cur = cid === G.S.paese, sel = cid === selezionato;
      if (!(mostraNomi || cur || sel)) { t.style.display = 'none'; return; }
      var c = G.COUNTRIES[cid], p = M.proietta(c.lon, c.lat);
      var fs = (cur || sel ? 13 : 11) * u, w = c.cap.length * fs * 0.55, h = fs;
      var proprio = occupati.filter(function (o) { return o.cid === cid; })[0];
      if (proprio) proprio.cid = null, proprio.w = 0;
      var dx = { x: p[0] + 7 * u, y: p[1] - h * 0.7, w: w, h: h };
      var sx = { x: p[0] - 7 * u - w, y: dx.y, w: w, h: h };
      var box = libero(dx) ? dx : (libero(sx) ? sx : null);
      if (proprio) proprio.w = 8 * u;
      if (!box && !(cur || sel)) { t.style.display = 'none'; return; }
      box = box || dx;
      occupati.push(box);
      t.style.display = '';
      t.style.fontSize = fs + 'px';
      t.setAttribute('x', box === sx ? -7 * u : 7 * u);
      t.setAttribute('y', 4 * u);
      t.setAttribute('text-anchor', box === sx ? 'end' : 'start');
    });
    if (gLinea.firstChild) gLinea.firstChild.style.strokeDasharray = (6 * u) + ' ' + (5 * u);
  }

  M.vai = function (contId, animato) {
    if (!svg) return; // mappa non ancora aperta (telefono): si centra da sola quando si monta
    var box = (G.CONTINENTS[contId] || G.CONTINENTS.EU).box;
    var dest = boxToView(box);
    if (!animato || !view || G.UI.motoRidotto()) { view = dest; applica(); return; }
    stopAnim();
    var da = Object.assign({}, view), t0 = performance.now(), dur = 650;
    function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      view = { x: da.x + (dest.x - da.x) * e, y: da.y + (dest.y - da.y) * e, w: da.w + (dest.w - da.w) * e, h: da.h + (dest.h - da.h) * e };
      applica();
      if (k < 1) anim = requestAnimationFrame(step); else anim = null;
    }
    anim = requestAnimationFrame(step);
  };
  M.centra = function (cid, animato) {
    if (!svg) return;
    var c = G.COUNTRIES[cid], p = M.proietta(c.lon, c.lat);
    var w = view ? Math.min(view.w, 420) : 420, h = w * (cont.clientHeight / Math.max(cont.clientWidth, 1));
    var dest = { x: p[0] - w / 2, y: p[1] - h / 2, w: w, h: h };
    if (!animato || G.UI.motoRidotto()) { view = dest; applica(); return; }
    var da = Object.assign({}, view), t0 = performance.now();
    stopAnim();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 550), e = 1 - Math.pow(1 - k, 3);
      view = { x: da.x + (dest.x - da.x) * e, y: da.y + (dest.y - da.y) * e, w: da.w + (dest.w - da.w) * e, h: da.h + (dest.h - da.h) * e };
      applica();
      if (k < 1) anim = requestAnimationFrame(step); else anim = null;
    })(performance.now());
  };

  M.tocca = function (cid) {
    if (!G.COUNTRIES[cid]) return;
    M.seleziona(cid);
    G.UI.apriPaese(cid);
  };
  M.seleziona = function (cid) {
    selezionato = cid;
    M.aggiorna();
  };
  M.selezionato = function () { return selezionato; };

  function coloreCompletamento(p) {
    // dalla carta chiara al verde bosco, in cinque gradini
    var scala = ['#d7e2cc', '#bcd5b6', '#97c09c', '#6ea984', '#3f8a63', '#2b6b4c'];
    if (p >= 100) return scala[5];
    return scala[Math.min(4, Math.floor(p / 20))];
  }

  M.aggiorna = function () {
    if (!svg || !G.S) return;
    var s = G.S;
    Object.keys(paths).forEach(function (cid) {
      var c = G.COUNTRIES[cid], p = paths[cid];
      var sbloccato = s.continenti.indexOf(c.cont) >= 0;
      p.classList.toggle('bloccata', !sbloccato);
      p.classList.toggle('qui', cid === s.paese);
      p.classList.toggle('scelta', cid === selezionato);
      p.style.fill = sbloccato ? coloreCompletamento(G.E.completamento(cid).pct) : '';
    });
    Object.keys(markers).forEach(function (cid) {
      var c = G.COUNTRIES[cid], g = markers[cid];
      var sbloccato = s.continenti.indexOf(c.cont) >= 0;
      g.classList.toggle('bloccata', !sbloccato);
      g.classList.toggle('qui', cid === s.paese);
      g.classList.toggle('scelta', cid === selezionato);
      g.classList.toggle('completa', !!s.complete[cid]);
    });
    // rotta verso la capitale selezionata
    gLinea.innerHTML = '';
    if (selezionato && selezionato !== s.paese) {
      var a = M.proietta(G.COUNTRIES[s.paese].lon, G.COUNTRIES[s.paese].lat);
      var b = M.proietta(G.COUNTRIES[selezionato].lon, G.COUNTRIES[selezionato].lat);
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.18;
      el('path', { d: 'M' + a[0] + ',' + a[1] + ' Q' + mx + ',' + my + ' ' + b[0] + ',' + b[1] }, gLinea);
    }
    if (view) applica();
  };
})();
