"use strict";
/* ============================================================
   TABLA DE CONTENIDO
   ------------------------------------------------------------
   Tres columnas: Introducción · Código de Ética y Conducta · Cierre.
   Cada apartado indica las pantallas que agrupa (ids) para calcular
   su estado, y su destino:
     · go: id de pantalla → abre la primera pendiente del apartado.
     · map: n → abre el mapa #9 destacando el grupo n.
   Se muestra en dos lugares sincronizados:
     · Panel lateral (botón ☰), disponible en todo el curso.
     · Pantalla #3 «Tabla de contenido».
   Estados: completado · en curso · siguiente · pendiente · bloqueado.
   ============================================================ */
var TOC = [
  { key: "intro", items: [
    { name: "Objetivos", ids: ["04"] },
    { name: "Mensaje de Gerencia General", ids: ["05"] },
    { name: "¿A quién aplica el Código?", ids: ["06"] },
    { name: "Principios y valores en nuestra forma de trabajar", ids: ["06A", "07", "08"] }] },
  { key: "codigo", items: [
    { name: "Asumimos nuestras responsabilidades", ids: ["09", "09A", "10", "13", "12", "14"], map: 1 },
    { name: "Cuidamos la información y los recursos", ids: ["15", "18", "16", "17"], map: 2 },
    { name: "Actuamos con integridad y respeto", ids: ["19", "20", "22", "23", "24", "25", "26"], map: 3 },
    { name: "Fortalece tus conocimientos — Bloque 1", ids: ["B1"], cls: "blockitem" },
    { name: "Fortalece tus conocimientos — Bloque 2", ids: ["B2"], cls: "blockitem" }] },
  { key: "cierre", items: [
    { name: "¿Cómo comunicar un posible incumplimiento?", ids: ["27", "27b", "27c"] },
    { name: "Comunicar un posible incumplimiento — caso práctico", ids: ["28"] },
    { name: "Fortalece tus conocimientos — Bloque 3", ids: ["B3"], cls: "blockitem" },
    { name: "Conocer, comprender y cumplir el Código", ids: ["30"] },
    { name: "Consecuencias del incumplimiento y vigencia", ids: ["29"] },
    { name: "Recursos y certificado", ids: ["33"] }] }
];
var TAGS = { current: "En curso", next: "Continuar", locked: "", done: "", pending: "" };
function itemSlides(it) { return it.ids.map(sidx).filter(function (i) { return i >= 0; }); }

/** HTML de una columna de la tabla. */
function tocSectionHTML(sec, si) {
  var m = MENU.filter(function (x) { return x.key === sec.key; })[0];
  return '<div class="tocsec" style="--sc:' + TH[sec.key].c + '" data-sec="' + sec.key + '"><div class="th">' + ringHTML() + "<span>" + m.full + '</span><small data-secpct></small></div><ul>' +
    sec.items.map(function (it, k) {
      return '<li><button type="button" class="titem' + (it.cls ? " " + it.cls : "") + '" data-ti="' + si + "." + k + '"><span class="st"></span><span class="tn">' + it.name + '</span><span class="tg"></span></button></li>';
    }).join("") + "</ul></div>";
}
function tocItem(b) { var p = b.dataset.ti.split("."); return TOC[+p[0]].items[+p[1]]; }
/** Dibuja la tabla en un contenedor. */
function renderToc(container) {
  container.innerHTML = TOC.map(tocSectionHTML).join("");
  $$(".titem", container).forEach(function (b) {
    b.addEventListener("click", function () {
      var it = tocItem(b), list = itemSlides(it);
      if (it.map) { if (canAccess(sidx("09"))) toMap(it.map); return; }
      go(groupTarget(list));
    });
  });
}
/** Actualiza los estados de todas las tablas visibles. */
function refreshToc() {
  $$("[data-toc]").forEach(function (box) {
    $$(".titem", box).forEach(function (b) {
      var it = tocItem(b), list = itemSlides(it), g = groupState(list);
      if (it.map && g.st === "locked" && canAccess(sidx("09"))) g.st = "pending";
      b.className = "titem" + (it.cls ? " " + it.cls : "") + " " + g.st + (g.done ? " done" : "");
      b.querySelector(".st").innerHTML = g.done ? svg("check", 12) : g.st === "locked" ? svg("lock", 11) : "";
      b.querySelector(".tg").textContent = TAGS[g.st] || "";
      b.setAttribute("aria-disabled", g.st === "locked");
      var lbl = { done: "completado", current: "en curso", next: "siguiente apartado", pending: "pendiente", locked: "bloqueado" }[g.st];
      b.setAttribute("aria-label", b.querySelector(".tn").textContent + " (" + lbl + ")");
    });
    $$(".tocsec", box).forEach(function (sec) {
      var k = sec.dataset.sec, f = secFrac(k), th = sec.querySelector(".th");
      setRing(th, f); th.classList.toggle("done", f === 1);
      sec.querySelector("[data-secpct]").textContent = Math.round(f * 100) + "%";
    });
  });
  var dp = $("#tocPct"); if (dp) { dp.textContent = overallPct() + "% completado"; $("#tocBar").style.width = overallPct() + "%"; }
}

/* ---------- Panel lateral (botón ☰) ---------- */
function openToc() { refreshToc(); $("#tocDrawer").classList.add("on"); $("#tocBg").classList.add("on"); $("#tocBtn").setAttribute("aria-expanded", "true"); setTimeout(function () { var c = $("#tocDrawer .titem.current") || $("#tocDrawer .dclose"); if (c) c.focus(); }, 80); }
function closeToc() { var d = $("#tocDrawer"); if (!d || !d.classList.contains("on")) return; d.classList.remove("on"); $("#tocBg").classList.remove("on"); $("#tocBtn").setAttribute("aria-expanded", "false"); }
function initToc() {
  renderToc($("#tocList"));
  $("#tocBtn").addEventListener("click", function () { if ($("#tocDrawer").classList.contains("on")) closeToc(); else openToc(); });
  $("#tocClose").addEventListener("click", closeToc);
  $("#tocBg").addEventListener("click", closeToc);
}
