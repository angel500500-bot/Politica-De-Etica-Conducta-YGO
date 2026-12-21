"use strict";
/* ============================================================
   SEGUIMIENTO DEL PROGRESO Y FINALIZACIÓN
   ------------------------------------------------------------
   · Una pantalla se completa cuando se escucharon sus audios y se
     cumplió su actividad (s.ready).
   · Acceso (versión CON restricciones): cada pantalla indica en
     `req` qué pantallas deben estar completas antes. Por defecto,
     la anterior. "ID~" = basta con haber escuchado su audio
     (p. ej. principios y valores se abren desde #6A).
   · Se guarda en el LMS (cmi.suspend_data): ubicación, pantallas
     completadas y vistas, audios escuchados, estado de cada
     actividad (ST) y bloques de preguntas (BQ).
   · FINALIZACIÓN (cmi.core.lesson_status = "completed"):
       CON restricciones → todas las pantallas completadas
                           (incluye aprobar los tres bloques).
       SIN restricciones → todas las pantallas vistas y los tres
                           bloques aprobados.
   ============================================================ */
var idx = 0;          // pantalla actual
var maxReached = 0;   // pantalla más avanzada visitada
var slideDone = [];   // true = pantalla completada
var seen = [];        // true = pantalla vista al menos una vez
var completed = false;
var ST = {};          // estado de actividades por pantalla: ST[id] = {...}
var BQ = {};          // bloques: BQ[n] = { a:[notas], ok:nota|-1, r:reinicios, att:intentos }
var IC = 0;           // contador propio de cmi.interactions

/* ---------- Identificadores ---------- */
var IDX = {};          // id de pantalla → índice
function sidx(id) { return IDX[id] != null ? IDX[id] : -1; }
function slideById(id) { return SLIDES[sidx(id)]; }
function st(id) { return ST[id] || (ST[id] = {}); }

/* ---------- Registro de audios (para guardar cuáles se escucharon) ---------- */
var ALL_AUDIO = [];
function buildAudioRegistry() {
  var seenK = {};
  SLIDES.forEach(function (s) {
    (s.narr || []).concat(s.extraAudio || []).forEach(function (a) { if (a && a.k && !seenK[a.k]) { seenK[a.k] = 1; ALL_AUDIO.push(a); } });
  });
}

/** ¿Se cumplieron los requisitos de la pantalla i? */
function requirementsMet(i) {
  var s = SLIDES[i];
  if (!narrHeard(i)) return false;
  return s.ready ? !!s.ready(scenes[i], s) : true;
}
/** ¿Se puede avanzar desde la pantalla i? */
function isReady(i) { if (!RESTRICT) return true; return slideDone[i] || requirementsMet(i); }
/** Revisa si la pantalla i quedó completa y actualiza indicadores. */
function tryComplete(i) {
  if (i == null || i < 0) return;
  if (!slideDone[i] && requirementsMet(i)) markSlide(i);
  // Pantallas que dependen de otras (p. ej. #6A depende de principios y valores)
  SLIDES.forEach(function (s, k) { if (s.dependsOn && !slideDone[k] && requirementsMet(k)) slideDone[k] = true; });
  checkCourseComplete();
  refreshProgressUI(); save();
  if (i === idx) refreshNav();
}
function markSlide(i) { slideDone[i] = true; refreshProgressUI(); save(); }

/** Requisitos de acceso de la pantalla i (lista de id). */
function reqOf(i) { var s = SLIDES[i]; if (s.req) return s.req; return i > 0 ? [SLIDES[i - 1].id] : []; }
function reqMet(r) {
  var heardOnly = r.slice(-1) === "~", k = sidx(heardOnly ? r.slice(0, -1) : r);
  if (k < 0) return true;
  return heardOnly ? (slideDone[k] || narrHeard(k)) : slideDone[k];
}
/** ¿Se puede navegar directamente a la pantalla i? */
function canAccess(i) {
  if (!RESTRICT || i === 0) return true;
  if (slideDone[i]) return true;
  return reqOf(i).every(reqMet);
}

/** Bloques aprobados. */
function blocksApproved() { return [1, 2, 3].every(function (n) { return BQ[n] && BQ[n].ok >= 0; }); }
/** ¿Se cumplen las condiciones de finalización del curso? */
function courseCompleteMet() {
  if (RESTRICT) return slideDone.every(Boolean);
  return SLIDES.every(function (s, i) { return seen[i]; }) && blocksApproved();
}
/** Registra la finalización en el LMS (una sola vez). */
function checkCourseComplete() {
  if (completed || !courseCompleteMet()) return false;
  completed = true;
  SCORM.set("cmi.core.lesson_status", "completed");
  save(); SCORM.commit();
  if (typeof onCourseComplete === "function") onCourseComplete();
  return true;
}

/** Primera pantalla pendiente a la que se puede acceder (punto en el que debe continuar). */
function frontier() {
  for (var i = 0; i < SLIDES.length; i++) if (!slideDone[i] && canAccess(i)) return i;
  return SLIDES.length - 1;
}
function overallPct() { return Math.round(slideDone.filter(Boolean).length / SLIDES.length * 100); }
/** Pantallas de una sección del menú. */
function secSlides(key) { var a = []; SLIDES.forEach(function (s, i) { if (s.menu === key) a.push(i); }); return a; }
/** Estado de un grupo de pantallas: done | current | next | pending | locked */
function groupState(list) {
  var done = list.every(function (i) { return slideDone[i]; }), f = frontier();
  if (list.indexOf(idx) >= 0) return { st: "current", done: done };
  if (done) return { st: "done", done: true };
  if (!list.some(canAccess)) return { st: "locked", done: false };
  if (list.indexOf(f) >= 0) return { st: "next", done: false };
  return { st: "pending", done: false };
}
/** Primera pantalla a la que conviene ir dentro de un grupo. */
function groupTarget(list) {
  for (var k = 0; k < list.length; k++) if (!slideDone[list[k]] && canAccess(list[k])) return list[k];
  return list[0];
}

/** Actualiza todos los indicadores de progreso (barra, menú, tabla de contenido). */
function refreshProgressUI() {
  $("#cprogFill").style.width = overallPct() + "%";
  if (typeof refreshMenu === "function") refreshMenu();
  if (typeof refreshToc === "function") refreshToc();
}

/* ---------- Guardado y recuperación en el LMS (cmi.suspend_data, máx. 4096 caracteres) ---------- */
function bits(a, n) { var o = ""; for (var k = 0; k < n; k++) o += a[k] ? 1 : 0; return o; }
function saveNow() {
  var d = { v: 3, i: idx, m: maxReached, d: bits(slideDone, SLIDES.length), s: bits(seen, SLIDES.length),
    h: ALL_AUDIO.map(function (a) { return heard[a.k] ? 1 : 0; }).join(""), st: ST, b: BQ, ic: IC };
  SCORM.set("cmi.core.lesson_location", String(idx));
  SCORM.set("cmi.suspend_data", JSON.stringify(d));
  SCORM.set("cmi.core.exit", completed ? "" : "suspend");
  SCORM.commit();
}
var _saveT = null, holdSave = false;
function save() { if (holdSave) return; clearTimeout(_saveT); _saveT = setTimeout(saveNow, 250); }

/** Recupera el avance guardado. Devuelve la pantalla donde se quedó (o null). */
function load() {
  completed = SCORM.get("cmi.core.lesson_status") === "completed";
  var raw = SCORM.get("cmi.suspend_data"); if (!raw) return null;
  try {
    var d = JSON.parse(raw); if (!d || d.v !== 3) return null;
    (d.d || "").split("").forEach(function (c, k) { if (k < SLIDES.length) slideDone[k] = c === "1"; });
    (d.s || "").split("").forEach(function (c, k) { if (k < SLIDES.length) seen[k] = c === "1"; });
    (d.h || "").split("").forEach(function (c, k) { if (c === "1" && ALL_AUDIO[k]) heard[ALL_AUDIO[k].k] = true; });
    ST = d.st || {}; BQ = d.b || {}; IC = d.ic || 0;
    maxReached = Math.min(d.m || 0, SLIDES.length - 1);
    setTimeout(function () { if (window.logCompromiso) logCompromiso(); }, 1500); // compromiso marcado antes de que existiera el registro
    var at = Math.min(d.i || 0, SLIDES.length - 1);
    return canAccess(at) ? at : frontier();
  } catch (e) { return null; }
}

/* ---------- Cierre de la sesión: se guarda antes de salir o recargar ---------- */
function endSession() { clearTimeout(_saveT); if (!holdSave) saveNow(); SCORM.finish(); }
window.addEventListener("pagehide", endSession);
window.addEventListener("beforeunload", endSession);
