"use strict";
/* ============================================================
   BLOQUES «FORTALECE TUS CONOCIMIENTOS» (preguntas calificadas)
   ------------------------------------------------------------
   · 4 preguntas por bloque (content/preguntas.js), 5 puntos c/u.
   · Aprobación: BLOCK_CFG.passOk correctas (3 de 4 · 75 % · 15/20).
   · Hasta BLOCK_CFG.maxAttempts intentos. Aprobado = bloque cerrado.
   · Al participante solo se le muestra el resultado del bloque:
       «Acertaste X de 4 — Y %.»  (sin respuestas correctas).
   · Intentos agotados → bloque PENDIENTE. Gestión Humana entrega
     una clave (SHA-256 en CLAVE_HASH, js/config.js) que habilita
     3 intentos más; la numeración de intentos continúa.

   REGISTRO EN CHAMILO (cmi.interactions → tabla c_lp_iv_interaction)
     Respuesta:  B{b}_I{i}_P{pp}            type=choice
                 student_response = letra elegida, correct_responses = letra
                 correcta, result = correct | wrong, weighting = 5
     Resumen:    B{b}_I{i}_RES_{AAAAMMDD}_{HHMMSS}  type=numeric
                 student_response = nota /20, result = correct (aprobado) | wrong
     Reinicio:   B{b}_REINICIO_{n}_{AAAAMMDD}_{HHMMSS}  type=performance, result=neutral
       b = bloque (1-3) · i = número de intento · pp = pregunta (01-12)
     Nota del curso (cmi.core.score.raw, 0-100): al aprobar los tres
     bloques = promedio de las notas de aprobación /20 × 5.
   ============================================================ */

/* ---------- SHA-256 (para validar la clave de GH sin guardarla en el código) ---------- */
function sha256(str) {
  function R(n, x) { return (x >>> n) | (x << (32 - n)); }
  var K = [], H0 = [], p = 2, n = 0;
  function frac(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
  while (n < 64) { var ok = true; for (var d = 2; d * d <= p; d++) if (p % d === 0) { ok = false; break; } if (ok) { if (n < 8) H0[n] = frac(Math.pow(p, 1 / 2)); K[n] = frac(Math.pow(p, 1 / 3)); n++; } p++; }
  var b = unescape(encodeURIComponent(str)), bytes = [];
  for (var i = 0; i < b.length; i++) bytes.push(b.charCodeAt(i));
  var l = bytes.length * 8; bytes.push(0x80); while (bytes.length % 64 !== 56) bytes.push(0);
  for (i = 7; i >= 0; i--) bytes.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  var h = H0.slice();
  for (var o = 0; o < bytes.length; o += 64) {
    var w = [];
    for (i = 0; i < 16; i++) w[i] = (bytes[o + i * 4] << 24) | (bytes[o + i * 4 + 1] << 16) | (bytes[o + i * 4 + 2] << 8) | bytes[o + i * 4 + 3];
    for (i = 16; i < 64; i++) { var s0 = R(7, w[i - 15]) ^ R(18, w[i - 15]) ^ (w[i - 15] >>> 3), s1 = R(17, w[i - 2]) ^ R(19, w[i - 2]) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    var a = h[0], bb = h[1], c = h[2], dd = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (i = 0; i < 64; i++) {
      var t1 = (hh + (R(6, e) ^ R(11, e) ^ R(25, e)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((R(2, a) ^ R(13, a) ^ R(22, a)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
      hh = g; g = f; f = e; e = (dd + t1) | 0; dd = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + dd) | 0; h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }
  return h.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
}

/* ---------- Registro SCORM ---------- */
function two(n) { return (n < 10 ? "0" : "") + n; }
function stamp(d) { return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + "_" + two(d.getHours()) + two(d.getMinutes()) + two(d.getSeconds()); }
function hhmmss(d) { return two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds()); }
/** Siguiente posición libre en cmi.interactions (nunca sobrescribe). */
function nextInteraction() { var c = parseInt(SCORM.get("cmi.interactions._count"), 10); var n = Math.max(isNaN(c) ? 0 : c, IC); IC = n + 1; return n; }
function putInteraction(o) {
  var n = nextInteraction(), p = "cmi.interactions." + n + ".";
  SCORM.set(p + "id", o.id); SCORM.set(p + "type", o.type); SCORM.set(p + "time", o.time);
  if (o.weighting != null) SCORM.set(p + "weighting", String(o.weighting));
  if (o.correct != null) SCORM.set(p + "correct_responses.0.pattern", String(o.correct));
  SCORM.set(p + "student_response", String(o.resp)); SCORM.set(p + "result", o.result);
}
/** Registra el compromiso en Chamilo como interacción SCORM (una sola vez):
 *  COMPROMISO_{AAAAMMDD}_{HHMMSS} · respuesta «t» · resultado correct.
 *  Si alguien lo marcó con una versión anterior (sin registro), se registra
 *  al abrir el curso con la fecha de ese momento. Lo lee la vista v_etica_compromiso. */
function logCompromiso(d) {
  var o = st("32C"); if (!o.ok || o.lg) return;
  d = d || new Date();
  putInteraction({ id: "COMPROMISO_" + stamp(d), type: "true-false", time: hhmmss(d), correct: "t", resp: "t", result: "correct" });
  o.lg = stamp(d); save(); try { SCORM.commit && SCORM.commit(); } catch (e) {}
}

function BS(n) { var b = BQ[n] || (BQ[n] = {}); if (!b.a) b.a = []; if (b.ok == null) b.ok = -1; b.r = b.r || 0; b.att = b.att || 0; return b; }
function attemptsLeft(n) { var b = BS(n); return b.ok >= 0 ? 0 : BLOCK_CFG.maxAttempts - b.att; }

/** Nota del curso: promedio de las notas de aprobación (solo si los tres bloques están aprobados). */
function globalGrade() { if (!blocksApproved()) return null; var s = 0; [1, 2, 3].forEach(function (n) { s += BQ[n].ok; }); return s / 3; }
function writeScore() {
  var g = globalGrade(); if (g == null) return;
  SCORM.set("cmi.core.score.min", "0"); SCORM.set("cmi.core.score.max", "100");
  SCORM.set("cmi.core.score.raw", (Math.round(g * 5 * 100) / 100).toFixed(2));
}

/* ---------- Pantalla de bloque ---------- */
function blockSlide(o) {
  var n = o.n, Q = BANK[n], NQ = BLOCK_CFG.questions;
  o.title = "Fortalece tus conocimientos — Bloque " + n;
  o.type = "block"; o.hint = "Aprueba el bloque para continuar";
  o.ready = function () { return BS(n).ok >= 0; };
  var cur = { q: 0, ans: [] }; // intento en curso (no se guarda hasta enviar)

  o.render = function (s) { return head(s) + '<div class="bq" data-bq></div>'; };

  function view(sc, html) { var box = $("[data-bq]", sc); box.innerHTML = html; fitScene(sc); return box; }
  function chips() {
    var b = BS(n), num = b.a.length + 1;
    return '<div class="bqchips"><span class="chip2">' + svg("list", 15) + " " + NQ + ' preguntas</span><span class="chip2">' + svg("target", 15) + " Aprobación: " + BLOCK_CFG.passOk + " de " + NQ + " respuestas correctas</span>" +
      '<span class="chip2">' + svg("refresh", 15) + " Intento " + num + " · te quedan " + attemptsLeft(n) + " de " + BLOCK_CFG.maxAttempts + "</span></div>";
  }
  /* Inicio del bloque */
  function startView(sc) {
    var box = view(sc, '<div class="bqstart">' + '<span class="bqic">' + cic("memo2", 64) + "</span>" +
      "<p>Responde las " + NQ + " preguntas de este bloque. Selecciona una alternativa en cada una y, al final, envía tus respuestas.</p>" + chips() +
      '<button type="button" class="btn primary" data-go>Comenzar ' + svg("arrowR", 16) + "</button></div>");
    $("[data-go]", box).addEventListener("click", function () { cur = { q: 0, ans: [] }; qView(sc); });
  }
  /* Pregunta i */
  function qView(sc) {
    var i = cur.q, it = Q[i], last = i === NQ - 1;
    var box = view(sc, '<div class="bqq"><div class="bqprog"><span>Pregunta ' + (i + 1) + " de " + NQ + '</span><span class="bqbar">' + Q.map(function (x, k) { return "<i" + (k < i ? ' class="d"' : k === i ? ' class="c"' : "") + "></i>"; }).join("") + "</span></div>" +
      '<p class="bqtext">' + it.q + '</p><div class="opts" role="radiogroup" aria-label="Alternativas">' +
      it.o.map(function (t, k) { var on = cur.ans[i] === k; return '<button type="button" class="opt' + (on ? " sel" : "") + '" role="radio" aria-checked="' + on + '" data-o="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + t + "</span></button>"; }).join("") +
      '</div><div class="submitrow">' + (i > 0 ? '<button type="button" class="btn ghost" data-back>' + svg("chevL", 16) + " Anterior</button>" : "") +
      '<button type="button" class="btn primary" data-fw' + (cur.ans[i] == null ? " disabled" : "") + ">" + (last ? "Enviar respuestas " + svg("check", 16) : "Siguiente pregunta " + svg("chevR", 16)) + "</button></div></div>");
    $$("[data-o]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        cur.ans[i] = +b.dataset.o;
        $$("[data-o]", box).forEach(function (x) { var on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-checked", on); });
        $("[data-fw]", box).disabled = false;
      });
    });
    var bk = $("[data-back]", box); if (bk) bk.addEventListener("click", function () { cur.q--; qView(sc); });
    $("[data-fw]", box).addEventListener("click", function () { if (cur.ans[i] == null) return; if (last) submit(sc); else { cur.q++; qView(sc); } });
  }
  /* Envío del intento: calificación y registro */
  function submit(sc) {
    var b = BS(n), d = new Date(), att = b.a.length + 1, ok = 0;
    Q.forEach(function (it, k) {
      var right = cur.ans[k] === it.c; if (right) ok++;
      putInteraction({ id: "B" + n + "_I" + att + "_P" + two((n - 1) * NQ + k + 1), type: "choice", time: hhmmss(d), weighting: BLOCK_CFG.points,
        correct: "abcd"[it.c], resp: "abcd"[cur.ans[k]], result: right ? "correct" : "wrong" });
    });
    var nota = ok * BLOCK_CFG.points, pass = ok >= BLOCK_CFG.passOk;
    putInteraction({ id: "B" + n + "_I" + att + "_RES_" + stamp(d), type: "numeric", time: hhmmss(d), weighting: NQ * BLOCK_CFG.points,
      correct: String(BLOCK_CFG.passOk * BLOCK_CFG.points), resp: nota, result: pass ? "correct" : "wrong" });
    b.a.push(nota); b.att++; if (pass) { b.ok = nota; b.s = cur.ans.slice(); }
    writeScore(); saveNow();
    tryComplete(idx); refreshNav();
    resultView(sc, ok);
  }
  /* Resultado (solo el del bloque, sin respuestas correctas) */
  function resultView(sc, ok) {
    var b = BS(n), pct = Math.round(ok / NQ * 100), pass = b.ok >= 0, left = attemptsLeft(n);
    var html = '<div class="bqres ' + (pass ? "pass" : left ? "fail" : "pend") + '"><span class="bqric">' + cic(pass ? "trophy" : left ? "refresh" : "locked", 60) + "</span>" +
      "<h3>Acertaste " + ok + " de " + NQ + " — " + pct + " %.</h3>";
    if (pass) html += '<p class="big">Puedes continuar.</p><p class="muted">Bloque aprobado. ' + (n < 3 ? "Vuelve a los temas para continuar." : "Continúa con la capacitación.") + "</p>" +
      (b.s ? '<div class="submitrow center"><button type="button" class="btn ghost" data-mine>' + svg("list", 16) + " Ver mis respuestas</button></div>" : "");
    else if (left) html += '<p class="big">Aún no apruebas este bloque.</p><p class="muted">Necesitas al menos ' + BLOCK_CFG.passOk + " respuestas correctas de " + NQ + ". Te " + (left === 1 ? "queda 1 intento" : "quedan " + left + " intentos") + ".</p>" +
      '<div class="submitrow center"><button type="button" class="btn ghost" data-review>' + svg("book", 16) + ' Revisar los temas</button><button type="button" class="btn primary" data-retry>' + svg("refresh", 16) + " Volver a intentar</button></div>";
    /* Intentos agotados: no se pide clave al colaborador. Gestión Humana solicita a Sistemas
       la nueva oportunidad; Sistemas la habilita con su clave desde el enlace discreto. */
    else html += '<p class="big">Has agotado los tres intentos de este bloque.</p><p class="muted">Acércate a Gestión Humana para recibir orientación y coordinar la continuación de la capacitación.</p>' +
      '<details class="sysunlock"><summary>Uso exclusivo de Sistemas</summary><div class="clave"><label for="clave' + n + '">Clave de habilitación</label><div><input id="clave' + n + '" type="password" autocomplete="off" spellcheck="false" data-key><button type="button" class="btn primary" data-unlock>Habilitar intentos</button></div><small data-kmsg aria-live="polite"></small></div></details>' +
      '<div class="submitrow center"><button type="button" class="btn ghost" data-review>' + svg("book", 16) + " Revisar los temas</button></div>";
    var box = view(sc, html + "</div>");
    var rv = $("[data-review]", box); if (rv) rv.addEventListener("click", function () { if (o.reviewGroup) toMap(o.reviewGroup); else goId(o.reviewId); });
    var rt = $("[data-retry]", box); if (rt) rt.addEventListener("click", function () { startView(sc); });
    var mi = $("[data-mine]", box); if (mi) mi.addEventListener("click", function () { mineView(sc, 0); });
    var ul = $("[data-unlock]", box); if (ul) {
      var inp = $("[data-key]", box);
      var tryKey = function () {
        var v = (inp.value || "").trim().toUpperCase();
        if (!v || sha256(v) !== CLAVE_HASH) { $("[data-kmsg]", box).textContent = "La clave no es válida."; return; }
        var bb = BS(n), d = new Date(); bb.r++; bb.att = 0;
        putInteraction({ id: "B" + n + "_REINICIO_" + bb.r + "_" + stamp(d), type: "performance", time: hhmmss(d), resp: "CLAVE_GH", result: "neutral" });
        saveNow(); startView(sc);
      };
      ul.addEventListener("click", tryKey);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") tryKey(); });
    }
  }
  /* Bloque aprobado: el colaborador puede recorrer las 4 preguntas y ver lo que respondió
     (acierto o no). No se muestra la alternativa correcta de las que falló. */
  function mineView(sc, i) {
    var b = BS(n), it = Q[i], k = b.s[i], ok = k === it.c, last = i === NQ - 1;
    var box = view(sc, '<div class="bqq bqmine"><div class="bqprog"><span>Tus respuestas · Pregunta ' + (i + 1) + " de " + NQ + '</span><span class="bqbar">' + Q.map(function (x, j) { return "<i" + (j === i ? ' class="c"' : ' class="d"') + "></i>"; }).join("") + "</span></div>" +
      '<p class="bqtext">' + it.q + '</p><div class="opts">' +
      it.o.map(function (t, j) { return '<div class="opt locked' + (j === k ? (ok ? " correct" : " wrong") : "") + '"><span class="k">' + "ABCD"[j] + "</span><span>" + t + "</span></div>"; }).join("") +
      '</div><p class="bqmark ' + (ok ? "ok" : "no") + '">' + svg(ok ? "check" : "x", 16) + (ok ? " Respuesta correcta" : " Respuesta incorrecta") + "</p>" +
      '<div class="bqnav">' + (i ? '<button type="button" class="btn ghost" data-mb>' + svg("chevL", 16) + " Anterior</button>" : "<span></span>") +
      '<button type="button" class="btn ghost" data-mres>Volver al resultado</button>' +
      (last ? "<span></span>" : '<button type="button" class="btn primary" data-mf>Siguiente ' + svg("chevR", 16) + "</button>") + "</div></div>");
    var x;
    if ((x = $("[data-mb]", box))) x.addEventListener("click", function () { mineView(sc, i - 1); });
    if ((x = $("[data-mf]", box))) x.addEventListener("click", function () { mineView(sc, i + 1); });
    $("[data-mres]", box).addEventListener("click", function () { resultView(sc, b.ok / BLOCK_CFG.points); });
  }
  o.enter = function (sc) {
    var b = BS(n);
    if (b.ok >= 0) resultView(sc, b.ok / BLOCK_CFG.points);
    else if (b.a.length && attemptsLeft(n) <= 0) resultView(sc, b.a[b.a.length - 1] / BLOCK_CFG.points);
    else startView(sc);
  };
  return o;
}
