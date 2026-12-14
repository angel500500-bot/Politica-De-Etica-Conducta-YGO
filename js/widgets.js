"use strict";
/* ============================================================
   WIDGETS DE CONTENIDO
   Utilidades comunes a las pantallas interactivas del Código.
   ------------------------------------------------------------
   · Audios de elementos (tarjetas, retroalimentación, apartados):
       IA(clave, texto)                 → objeto de audio {k, t}
       playItem(a, cont, onEnd)         → reproduce el audio y
         muestra/resalta los elementos [data-ia="clave"] del
         contenedor cuando la narración llega a su data-cue.
       revealItem(cont, clave)          → muestra esos elementos sin audio.
   · Estado persistente de cada pantalla: st(id) (js/progress.js).
   · Botones y retornos: goId(id), toMap(grupo).
   · Clases:
       .postn  aparece al terminar la locución de la pantalla.
       .il     interacción bloqueada mientras suena la introducción.
   ============================================================ */

function IA(k, t) { return { k: k, t: t }; }
/** Atributos de un elemento sincronizado con un audio de elemento. */
function GI(key, cue) { return ' data-ia="' + key + '"' + (cue ? ' data-cue="' + esc(cue) + '"' : ""); }

/** Elementos asociados a un audio de elemento, con su punto de activación. */
function itemCues(cont, a) {
  var els = $$('[data-ia="' + a.k + '"]', cont), low = a.t.toLowerCase(), prev = 0, n = els.length;
  return els.map(function (el, k) {
    var cue = el.getAttribute("data-cue"), pos = -1;
    if (cue) { pos = low.indexOf(cue.toLowerCase(), prev); if (pos < 0) pos = low.indexOf(cue.toLowerCase()); if (pos < 0 && window.console) console.warn("[sync] Frase no encontrada en " + a.k + ": «" + cue + "»"); }
    if (pos < 0) pos = Math.round((k / Math.max(1, n)) * 0.8 * a.t.length);
    pos = Math.max(pos, prev); prev = pos;
    return { el: el, pos: pos };
  });
}
/** Reproduce un audio de elemento con sincronización. */
function playItem(a, cont, onEnd) {
  var cues = cont ? itemCues(cont, a) : [];
  cues.forEach(function (c) { c.el.classList.remove("in", "now"); });
  speak(a.k, a.t, function () {
    cues.forEach(function (c) { c.el.classList.add("in"); c.el.classList.remove("now"); });
    if (onEnd) onEnd();
    tryComplete(idx);
  }, function (r, pos) {
    var now = null;
    cues.forEach(function (c) { if (pos >= c.pos - 1) { if (!c.el.classList.contains("in")) { c.el.classList.add("in"); fitScene(); } now = c.el; } });
    cues.forEach(function (c) { c.el.classList.toggle("now", c.el === now); });
  });
  fitScene();
}
/** Muestra los elementos de un audio de elemento sin reproducirlo. */
function revealItem(cont, key) { $$('[data-ia="' + key + '"]', cont).forEach(function (e) { e.classList.add("in"); e.classList.remove("now"); }); }
function hideItem(cont, key) { $$('[data-ia="' + key + '"]', cont).forEach(function (e) { e.classList.remove("in", "now"); }); }

/** ¿El audio ya se escuchó completo? */
function H(a) { return !!heard[a.k]; }
/** Navega a una pantalla por id (respeta restricciones). */
function goId(id) { audioUnlocked = true; primeAudio(); var i = sidx(id); if (i >= 0 && canAccess(i)) { closeToc(); show(i); return true; } return false; }

/* ---------- Retorno al mapa #9 con un grupo destacado ---------- */
var MAP_HL = 0; // grupo a destacar al abrir el mapa (1-3); 0 = ninguno
function toMap(group) { MAP_HL = group || 0; return goId("09"); }

/* ---------- Ventana dentro de la pantalla (definiciones, «Ten cuidado con») ---------- */
function popbox(title, body, cls) {
  return '<div class="popbox' + (cls ? " " + cls : "") + '" data-pop hidden><div class="pbx"><div class="pbh"><b>' + title + '</b><button type="button" class="btn ghost sm" data-popclose>Cerrar ' + svg("x", 14) + '</button></div><div class="pbb" data-popbody>' + body + "</div></div></div>";
}
function openPop(sc, html) { var p = $("[data-pop]", sc); if (html != null) $("[data-popbody]", p).innerHTML = html; p.hidden = false; var b = $("[data-popclose]", p); setTimeout(function () { b.focus(); }, 40); fitScene(sc); }
function wirePop(sc, onClose) { var p = $("[data-pop]", sc); $("[data-popclose]", p).addEventListener("click", function () { p.hidden = true; if (onClose) onClose(); fitScene(sc); }); p.addEventListener("click", function (e) { if (e.target === p) { p.hidden = true; if (onClose) onClose(); } }); }

/* ---------- Contador «n de N revisados» ---------- */
function counter(n, txt, at) { return '<div class="cardcount" data-count' + (at || "") + '><span class="bar"><i></i></span><span data-ctxt>0 de ' + n + " " + (txt || "revisados") + "</span></div>"; }
function setCounter(sc, k, n, txt) { var c = $("[data-count]", sc); if (!c) return; $("i", c).style.width = (k / n * 100) + "%"; $("[data-ctxt]", c).textContent = k + " de " + n + " " + (txt || "revisados"); }

/** Franja de ejemplo práctico con fotografía. */
function practice(o) {
  return '<div class="practice' + (o.cls ? " " + o.cls : "") + '"' + (o.attrs || "") + ">" + (o.img ? '<figure class="pph"><img src="assets/img/fotos/' + o.img + '" alt="' + esc(o.alt || "") + '"></figure>' : "") +
    '<div class="pbody"><div class="ptag">' + svg("eye", 15) + " " + (o.tag || "En la práctica") + "</div>" + (o.text ? '<p class="psit">' + o.text + "</p>" : "") + (o.q ? '<p class="pq">' + o.q + "</p>" : "") + (o.extra || "") + "</div></div>";
}
/** Botón «Haz lo correcto» + orientación (oculta hasta pulsarlo). */
function doRight(text, extra, noTitle) {
  return '<button type="button" class="btn primary dobtn il" data-do>' + svg("thumb", 16) + " Haz lo correcto " + svg("chevR", 14) + "</button>" +
    '<div class="doright" data-dobox hidden><span class="di">' + svg("thumb", 20) + "</span><div>" + (noTitle ? "" : "<b>Haz lo correcto</b>") + "<p>" + text + "</p>" + (extra || "") + "</div></div>";
}
function showDoRight(sc) { var b = $("[data-dobox]", sc); if (b) b.hidden = false; var d = $("[data-do]", sc); if (d) d.classList.add("used"); fitScene(sc); }

/** Bloque de texto sin ícono (p. ej. #5). */
function pblk(title, cue) { return '<div class="blk center big plain"' + G(0, cue) + "><p><b>" + title + "</b></p></div>"; }

/** Fotografía simple. */
function foto(file, alt, cls, attrs) { return '<figure class="foto' + (cls ? " " + cls : "") + '"' + (attrs || "") + '><img src="assets/img/fotos/' + file + '" alt="' + esc(alt || "") + '"></figure>'; }
