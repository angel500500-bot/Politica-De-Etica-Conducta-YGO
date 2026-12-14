"use strict";
/* ============================================================
   CONFIGURACIÓN GENERAL DEL CURSO
   Este es el único archivo que normalmente se edita para ajustar
   el comportamiento general (restricciones, bloques, clave, enlaces).
   ============================================================ */

/* RESTRICT = true  → versión CON restricciones (navegación secuencial,
 *                     audio completo obligatorio).
 * RESTRICT = false → versión SIN restricciones (revisión libre / pruebas).
 * El script de empaquetado (tools/build.py) cambia este valor. */
var RESTRICT = false;

var COURSE = {
  titulo: "Código de Ética y Conducta",
  /* Documento oficial del Código, publicado en Documentos de Chamilo.
   * url: pega aquí el enlace del archivo copiado desde Chamilo
   *      (Documentos → clic derecho sobre el PDF → Copiar enlace).
   *      Si se deja vacío, el botón abre la herramienta Documentos del curso. */
  documento: { nombre: "Código de Ética y Conducta", url: "" },
  /* Botón «Descargar certificado» (pantalla final): abre el certificado que
   * genera Chamilo. Vacío = «Evaluaciones» del curso en Chamilo, detectado solo. */
  certUrl: ""
};

/* ---------- Bloques «Fortalece tus conocimientos» ----------
 * 4 preguntas por bloque · 5 puntos c/u (nota sobre 20)
 * Aprobación: 3 de 4 correctas (75 % · 15/20) · hasta 3 intentos por bloque.
 * Al agotar los 3 intentos el bloque queda PENDIENTE: Gestión Humana entrega
 * una clave que habilita 3 intentos más (queda registrado en Chamilo).
 *
 * CLAVE_HASH = SHA-256 de la clave en MAYÚSCULAS. Para cambiar la clave:
 *     python3 tools/clave.py NUEVACLAVE      → copia aquí el resultado
 * Clave actual: YARGO-GH-2026  (cámbiala antes de publicar) */
var BLOCK_CFG = { questions: 4, points: 5, passOk: 3, maxAttempts: 3 };
var CLAVE_HASH = "4dc3874e692becf7b12684a999719f815ad8b2283b1b0cda5e057e9c2e8c057f";

/* Carpeta donde se colocan los audios grabados (nombre = clave + .mp3).
 * Si un audio no existe, se usa la voz del sistema con el mismo guion. */
var AUDIO_DIR = "assets/audio/";

/* Colores por sección del menú */
var TH = {
  inicio: { c: "#4B5C78", s: "#EEF2F8" },
  intro:  { c: "#008FD7", s: "#EAF3FB" },
  codigo: { c: "#033985", s: "#E8EEF8" },
  cierre: { c: "#0F7C8C", s: "#E3F3F5" }
};

/* Secciones del menú superior (la tabla de contenido muestra las tres últimas) */
var MENU = [
  { key: "inicio", full: "Inicio", abbr: "Inicio" },
  { key: "intro",  full: "Introducción", abbr: "Intro" },
  { key: "codigo", full: "Código de Ética y Conducta", abbr: "Código" },
  { key: "cierre", full: "Cierre", abbr: "Cierre" }
];

/* Lista de pantallas: la llenan los archivos de content/ en orden. */
var SLIDES = [];
