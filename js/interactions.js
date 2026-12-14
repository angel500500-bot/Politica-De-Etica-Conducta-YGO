"use strict";
/* ============================================================
   CASOS PRÁCTICOS «EN LA PRÁCTICA / VERIFICACIÓN DE LA REALIDAD»
   (formativos, SIN NOTA)  · pantallas #18, #25 y #28
   ------------------------------------------------------------
   · Situación + visual (chat, publicación o tabla) a la izquierda;
     pregunta, alternativas y «Haz lo correcto» a la derecha.
   · Selección única + Enviar. Al enviar se destaca la correcta en
     verde y se reproduce UNA retroalimentación (correcta o incorrecta).
   · No suma a la nota ni se registra como evaluación.

   Uso en content/:
     realityCase({ id, menu, title, header, situation, visual, opts[4],
                   correct (0-3), doRight (texto visible), okText, noText,
                   next, nextLabel })
   Audios: <id>-consigna, <id>-correcta, <id>-incorrecta
   ============================================================ */
var CONSIGNA = "Lee con atención la siguiente situación y selecciona cómo deberías actuar. Luego presiona Enviar.";

function realityCase(o) {
  var pre = o.id;
  o.type = "case";
  o.narr = [{ k: pre + "-consigna", t: CONSIGNA }];
  o.okA = { k: pre + "-correcta", t: o.okText };
  o.noA = { k: pre + "-incorrecta", t: o.noText };
  o.extraAudio = [o.okA, o.noA];
  o.hint = "Responde el caso y escucha la retroalimentación";
  o.render = function (s) {
    return head(s) + '<div class="casegrid">' +
      '<div class="sitbox"' + G(0, "lee con atención") + '><div class="sithead">' + svg("eye", 17) + " " + (s.header || "En la práctica") + '</div><div class="sittext">' + s.situation + '</div><div class="sitvis">' + s.visual + "</div></div>" +
      '<div' + G(0, "selecciona cómo") + '><div class="qn">' + svg("help", 22) + ' ¿Qué deberías hacer?</div><div class="opts" role="radiogroup" aria-label="Alternativas">' +
      s.opts.map(function (t, k) { return '<button type="button" class="opt" role="radio" aria-checked="false" data-opt="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + t + "</span></button>"; }).join("") +
      '</div><div class="submitrow"><button type="button" class="btn primary" data-submit disabled>Enviar ' + svg("arrowR", 16) + '</button><span class="status" data-status aria-live="polite"></span></div>' +
      '<div class="dorite" data-dorite><span class="di">' + svg("thumb", 22) + "</span><div><b>Haz lo correcto</b><p>" + s.doRight + "</p></div></div></div></div>";
  };
  o.wire = function (sc, s) {
    var sub = $("[data-submit]", sc);
    $$("[data-opt]", sc).forEach(function (b) {
      b.addEventListener("click", function () {
        if (st(s.id).ans != null) return; s.sel = +b.dataset.opt;
        $$("[data-opt]", sc).forEach(function (x) { var on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-checked", on); });
        sub.disabled = false;
      });
    });
    sub.addEventListener("click", function () {
      if (s.sel == null || st(s.id).ans != null) return;
      st(s.id).ans = s.sel; paintCase(sc, s); save();
      var a = s.sel === s.correct ? s.okA : s.noA;
      speak(a.k, a.t, function () { tryComplete(idx); });
    });
  };
  /* Al volver se muestra la respuesta ya enviada (el caso se responde una vez). */
  o.reset = function (sc, s) { if (st(s.id).ans != null) paintCase(sc, s); };
  o.ready = function (sc, s) { return st(s.id).ans != null && (heard[s.okA.k] || heard[s.noA.k]); };
  return o;
}
function paintCase(sc, s) {
  var ans = st(s.id).ans, ok = ans === s.correct;
  $$("[data-opt]", sc).forEach(function (x) { var k = +x.dataset.opt; x.classList.add("locked"); x.classList.remove("sel"); x.classList.toggle("correct", k === s.correct); x.classList.toggle("wrong", k === ans && !ok); });
  var stt = $("[data-status]", sc); stt.className = "status show " + (ok ? "ok" : "no");
  stt.innerHTML = '<span class="si">' + svg(ok ? "check" : "x", 14) + "</span>" + (ok ? "¡Respuesta correcta!" : "Revisa la orientación");
  $("[data-submit]", sc).style.display = "none"; $("[data-dorite]", sc).classList.add("show"); fitScene(sc);
}
