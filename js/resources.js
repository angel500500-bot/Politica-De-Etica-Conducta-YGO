"use strict";
/* ============================================================
   RECURSOS Y CERTIFICADO
   · Enlace al documento oficial publicado en Documentos de Chamilo.
   · Certificado generado con los datos del participante que entrega
     el LMS, con el mismo diseño de la plantilla de Chamilo.
   ============================================================ */

/**
 * Datos del curso en Chamilo, tomados de la página que ejecuta el SCORM.
 * Chamilo abre las lecciones con ?cidReq=<código>&id_session=<n> y sirve el
 * paquete desde <raíz>/courses/<código>/scorm/…
 */
function chamiloContext() {
  var cid = "", sid = "0", root = "", w = window;
  for (var n = 0; n < 6 && w; n++) {
    try {
      var u = new URL(w.location.href);
      if (!cid && u.searchParams.get("cidReq")) cid = u.searchParams.get("cidReq");
      if (u.searchParams.get("id_session")) sid = u.searchParams.get("id_session");
      var m = u.href.match(/^(.*?\/)(?:app\/)?(?:courses|main)\//); if (!root && m) root = m[1];
    } catch (e) { break; }
    if (w === w.parent) break; w = w.parent;
  }
  if (!cid) { var m2 = location.pathname.match(/\/courses\/([^\/]+)\/scorm\//); if (m2) cid = m2[1]; }
  if (!root) { var mp = location.pathname.match(/^(.*?)\/(?:app\/)?courses\//); if (mp) root = location.protocol + "//" + location.host + mp[1] + "/"; }
  return root && cid ? { root: root, cid: cid, sid: sid } : null;
}
/**
 * Enlace del documento oficial:
 * 1) el enlace exacto configurado en COURSE.documento.url, o
 * 2) la herramienta Documentos del mismo curso en Chamilo.
 */
function documentLink() {
  if (COURSE.documento.url) return { href: COURSE.documento.url, exact: true };
  var c = chamiloContext();
  if (c) return { href: c.root + "main/document/document.php?cidReq=" + encodeURIComponent(c.cid) + "&id_session=" + encodeURIComponent(c.sid) + "&gidReq=0&gradebook=0&origin=", exact: false };
  return null;
}
/** Configura el botón del documento en la pantalla de recursos. */
function wireDocumentLink(a) {
  var L = documentLink(), small = a.querySelector("small");
  if (L) { a.href = L.href; small.textContent = L.exact ? "Documento oficial · abrir o descargar" : "Se abre la sección Documentos del curso"; }
  else { a.removeAttribute("href"); a.classList.add("off"); small.textContent = "Disponible en la sección Documentos del curso en Chamilo"; a.querySelector(".go").style.display = "none"; }
}

/** URL del botón de certificado: abre «Evaluaciones» del curso en Chamilo.
 *  Al entrar ahí, Chamilo genera el certificado (si se alcanzó la nota mínima)
 *  y muestra el enlace para descargarlo. El código del curso se toma de la
 *  página de Chamilo que ejecuta el SCORM (?cidReq=…) o de la ruta
 *  …/courses/CODIGO/scorm/…. Si no se detecta, abre «Mis certificados». */
function certUrl() {
  if (COURSE.certUrl) return COURSE.certUrl;
  var cid = "", sid = "0", root = "", w = window;
  for (var n = 0; n < 6 && w; n++) {
    try {
      var u = new URL(w.location.href);
      if (!cid && u.searchParams.get("cidReq")) cid = u.searchParams.get("cidReq");
      if (u.searchParams.get("id_session")) sid = u.searchParams.get("id_session");
      var mr = u.href.match(/^(.*?\/)(?:app\/)?(?:courses|main)\//); if (!root && mr) root = mr[1];
    } catch (e) { break; }
    if (w === w.parent) break; w = w.parent;
  }
  if (!cid) { var mc = location.pathname.match(/\/courses\/([^\/]+)\/scorm\//); if (mc) cid = mc[1]; }
  if (!root) { var mp = location.pathname.match(/^(.*?)\/(?:app\/)?courses\//); root = location.protocol + "//" + location.host + (mp ? mp[1] : "") + "/"; }
  if (cid) return root + "main/gradebook/index.php?cidReq=" + encodeURIComponent(cid) + "&id_session=" + encodeURIComponent(sid) + "&gidReq=0&gradebook=0&origin=";
  return root + "main/gradebook/my_certificates.php";
}
/** Botones de la pantalla final:
 *  CON restricciones → «Descargar certificado» al completar el contenido y aprobar
 *                      los tres bloques (curso completado) y escuchar el audio final.
 *  SIN restricciones → siempre habilitados (versión de prueba). */
function paintCert(sc) {
  var i = sidx("33"); sc = sc || scenes[i]; if (!sc) return;
  var heardEnd = narrHeard(i), ok = !RESTRICT || (completed && heardEnd);
  $("[data-cert]", sc).disabled = !ok;
  $("[data-finish]", sc).disabled = RESTRICT && !heardEnd;
  $("[data-certtxt]", sc).textContent = ok ? "Se abrirá en una pestaña nueva con tu certificado de Chamilo." :
    !blocksApproved() ? "Disponible al aprobar los tres bloques de «Fortalece tus conocimientos»." :
    "Disponible al completar todo el contenido y escuchar este audio.";
}
/** Se llama cuando se registra la finalización en el LMS (js/progress.js). */
function onCourseComplete() { writeScore(); paintCert(); }
/** Cierra la sesión en el LMS. */
function finishCourse() { saveNow(); SCORM.finish(); modal("endModal", true); }
