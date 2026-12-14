"use strict";
/* ============================================================
   SECCIÓN 2 · INTRODUCCIÓN  (#4, #5, #6, #6A, #7, #8)
   #6A es la puerta de entrada a #7 (principios) y #8 (valores):
   el participante elige el orden; #7 y #8 vuelven a #6A con
   «Volver a principios y valores» en cualquier momento.
   ============================================================ */
SLIDES.push(

/* ---------- #4 · Objetivos ----------
   Audio primero; al terminar aparecen los tres bloques, uno tras otro (sin narrarse). */
{ id: "04", menu: "intro", title: "Objetivos",
  narr: [{ k: "04-objetivos", tail: 22, t: "Nuestra forma de trabajar y relacionarnos construye la cultura de la Organización. El Código establece las pautas de conducta que debemos llevar a la práctica. A continuación, conocerás qué podrás lograr al finalizar esta capacitación." }],
  render: function (s) {
    var ob = [["Comprender qué se espera de ti", "Reconocer tu responsabilidad de actuar conforme a los principios y lineamientos del Código en el ejercicio de tus funciones.", cic("userCheck", 40)],
      ["Tomar decisiones con integridad", "Aplicar el Código ante situaciones del trabajo diario, incluso cuando existan presiones, intereses personales o dudas sobre cómo actuar.", cic("compass", 40)],
      ["Consultar y comunicar con confianza", "Identificar cuándo y a quién acudir para solicitar orientación o comunicar de buena fe un posible incumplimiento.", cic("speech", 40)]];
    return head(s) + '<p class="lead"' + G(0, "a continuación") + '>Al finalizar esta capacitación podrás:</p><div class="grid g3 obj3" data-obj>' + ob.map(function (x, k) {
      return '<div class="stepcard cc" data-tail="' + (k * 10) + '"><span class="sn">' + (k + 1) + '</span><span class="sic">' + x[2] + "</span><h3>" + x[0] + "</h3><p>" + x[1] + "</p></div>";
    }).join("") + "</div>";
  },
  /* El MP3 lleva 22 s de silencio al final: la viñeta 1 aparece al terminar la voz,
     la 2 a los 10 s y la 3 a los 20 s del silencio. Al terminar el audio, todas visibles. */
  afterNarr: function (sc) { $$("[data-obj] > *", sc).forEach(function (e) { e.classList.add("show"); }); fitScene(sc); },
  enter: function (sc, s, revisit) { $$("[data-obj] > *", sc).forEach(function (e) { e.classList.toggle("show", !!revisit || (!RESTRICT && !audioUnlocked)); }); }
},

/* ---------- #5 · Mensaje de Gerencia General ----------
   El cuadro azul (cita) aparece solo. El MP3 de Gerencia General empieza con 7 segundos
   de silencio (lead: 7) para leer la cita; luego cada bloque aparece con su párrafo. */
{ id: "05", menu: "intro", title: "Mensaje de Gerencia General",
  narr: [{ k: "05-mensaje-gerencia", lead: 7, t: "La manera de alcanzar nuestros objetivos es parte de nuestro compromiso. Desarrollamos nuestras actividades con transparencia, respeto mutuo y cumplimiento de la ley y de nuestras disposiciones internas. Como Organización dedicada a la compra, importación y venta de medicamentos, cumplimos las buenas prácticas de almacenamiento, distribución, transporte y farmacovigilancia, según corresponda. Promoveremos que las consultas y los reportes de posibles incumplimientos se traten con la debida confidencialidad y sin represalias contra quienes actúen de buena fe. Gracias por tu compromiso y profesionalismo. Hagamos del Código una guía para nuestras decisiones de cada día." }],
  render: function (s) {
    return head(s) + '<div class="split even" style="align-items:stretch"><div class="quote qcard sq1"><div class="qm">“</div><blockquote>El éxito y la sostenibilidad de nuestra Organización se fundamentan en la integridad de nuestras acciones.</blockquote><cite>— GERENCIA GENERAL</cite></div>' +
      '<div class="grid">' + pblk("Alcanzamos nuestros objetivos con integridad", "la manera de alcanzar") +
      pblk("Nuestra actividad exige responsabilidad", "como organización dedicada") +
      pblk("Respaldamos las consultas y los reportes de buena fe", "promoveremos") + "</div></div>";
  }
},

/* ---------- #6 · ¿A quién aplica el Código? ---------- */
{ id: "06", menu: "intro", title: "¿A quién aplica el Código?",
  narr: [{ k: "06-alcance", t: "El Código establece pautas generales de conducta ética para todas las actividades de la Organización. Aplica a Colaboradores, Practicantes, Personal de dirección y confianza, Locadores de servicios, Proveedores, Contratistas y a toda persona que actúe en representación o interés de la Organización. Todas estas personas deben actuar conforme a los principios establecidos en el Código." }],
  render: function (s) {
    var a = [["users", "Colaboradores y Practicantes", "aplica a colaboradores"], ["briefcase", "Personal de dirección y confianza", "personal de dirección"], ["idcard", "Locadores de servicios", "locadores"], ["truck", "Proveedores", "proveedores"], ["building", "Contratistas", "contratistas"], ["handshake", "Toda persona que actúe en representación o interés de la Organización", "y a toda persona"]];
    return head(s) + '<div class="grid g3">' + a.map(function (x) { return blk(x[0], "", { title: x[1], g: 0, cue: x[2], cls: "center" }); }).join("") + "</div>" +
      note("ok", "check", "Todas estas personas deben actuar conforme a los principios establecidos en el Código.", { g: 0, cue: "todas estas personas" });
  }
},

/* ---------- #6A · Principios y valores en nuestra forma de trabajar ----------
   Audio solo la primera vez. «Explorar principios» → #7, «Explorar valores» → #8.
   Cada tarjeta muestra «Completado» al terminar su recorrido.
   «Siguiente» → #9 cuando ambos estén completos. */
{ id: "06A", menu: "intro", title: "Principios y valores en nuestra forma de trabajar", dependsOn: true, next: "09",
  hint: "Explora los principios y los valores para continuar",
  narr: [{ k: "06A-principios-valores", t: "Los principios y los valores se complementan. Los principios orientan nuestra conducta ética y nuestras decisiones. Los valores expresan cómo queremos trabajar y alcanzar nuestros objetivos. Explora ambos para conocer cómo llevarlos a la práctica." }],
  render: function (s) {
    function card(id, icon, title, text, btn, cue) {
      return '<div class="hubcard" data-hub="' + id + '"' + G(0, cue) + '><span class="hubok">' + svg("check", 14) + " Completado</span><h3>" + title + "</h3><p>" + text + '</p><button type="button" class="btn primary il" data-goto="' + id + '">' + btn + " " + svg("arrowR", 16) + "</button></div>";
    }
    return head(s) + '<div class="grid g2 hub">' + card("07", "compass", "Nuestros principios", "Orientan nuestra conducta ética y nuestras decisiones.", "Explorar principios", "los principios orientan") +
      card("08", "star", "Nuestros valores", "Expresan cómo queremos realizar nuestro trabajo y alcanzar nuestros objetivos.", "Explorar valores", "los valores expresan") + "</div>";
  },
  wire: function (sc) { $$("[data-goto]", sc).forEach(function (b) { b.addEventListener("click", function () { goId(b.dataset.goto); }); }); },
  enter: function (sc) { $$("[data-hub]", sc).forEach(function (c) { c.classList.toggle("done", !!slideDone[sidx(c.dataset.hub)]); }); },
  ready: function () { return slideDone[sidx("07")] && slideDone[sidx("08")]; }
},

/* ---------- #7 · Nuestros principios ----------
   Introducción la primera vez. Al elegir un principio: definición y «Ver ejemplo»
   (sin audio). «Ver ejemplo» muestra la franja «EN LA PRÁCTICA» y reproduce su audio.
   El principio queda revisado al terminar el audio de su ejemplo. */
(function () {
  var P5 = [
    { n: "Integridad", cue: "integridad", ic: "shield", img: "fin-gasto.jpg", def: "Actuar con honestidad, rectitud y transparencia en todas las actividades y relaciones comerciales.", a: IA("07-1-integridad", "Si los resultados de nuestra área no alcanzan la meta, los presentamos tal como son, sin alterar cifras ni ocultar información para mostrar un mejor desempeño.") },
    { n: "Respeto", cue: "respeto", ic: "handshake", img: "pr-respeto.jpg", def: "Relacionarnos con respeto mutuo, dignidad, colaboración y trato adecuado, entre compañeros y con terceros.", a: IA("07-2-respeto", "Si un compañero comete un error de despacho, lo abordamos con respeto y colaboramos para corregirlo.") },
    { n: "Cumplimiento normativo", cue: "cumplimiento normativo", ic: "scale", img: "pr-cumplimiento.jpg", def: "Actuar conforme a la legislación vigente y a las políticas, procedimientos y disposiciones internas.", a: IA("07-3-cumplimiento", "Si un pedido es urgente, realizamos las verificaciones previstas antes de despacharlo. La urgencia no justifica omitir los procedimientos.") },
    { n: "Confidencialidad", cue: "confidencialidad", ic: "docLock", img: "pr-confidencialidad.jpg", def: "Proteger la información confidencial, estratégica, comercial, financiera o personal a la que accedemos por nuestras funciones.", a: IA("07-4-confidencialidad", "Al terminar una reunión, retiramos los documentos confidenciales de la sala compartida y los guardamos para evitar que personas no autorizadas accedan a ellos.") },
    { n: "Profesionalismo", cue: "profesionalismo", ic: "personStar", img: "pr-profesionalismo.jpg", def: "Mantener una conducta ética, responsable y adecuada en el ejercicio de nuestras funciones.", a: IA("07-5-profesionalismo", "Si un cliente comunica una entrega incompleta, atendemos el reporte, coordinamos su revisión y damos seguimiento hasta conocer el resultado.") }];
  function S() { var o = st("07"); o.d = o.d || []; return o; }
  function paint(sc) {
    var o = S();
    $$("[data-p]", sc).forEach(function (c) { var k = +c.dataset.p; c.classList.toggle("done", o.d.indexOf(k) >= 0); c.classList.toggle("open", o.sel === k); });
    setCounter(sc, o.d.length, 5);
  }
  /** Cierra la franja «En la práctica» (y su audio, si estaba sonando). */
  function hideEx(sc) {
    var ex = $("[data-ex]", sc); if (ex.hidden) return;
    if (P.itemAudio) { stopPlayback(); if (narrHeard(idx)) showHeardTrack(idx); }
    ex.hidden = true; $$("[data-p]", sc).forEach(function (c) { c.classList.remove("playing"); });
  }
  function showEx(sc, k, play) {
    var p = P5[k], ex = $("[data-ex]", sc);
    ex.hidden = false;
    $("img", ex).src = "assets/img/fotos/" + p.img; $("img", ex).alt = p.n;
    $("[data-ext]", ex).textContent = p.n + " — EN LA PRÁCTICA";
    $("[data-exp]", ex).textContent = p.a.t;
    $("[data-exp]", ex).setAttribute("data-ia", p.a.k);
    $$("[data-p]", sc).forEach(function (c) { c.classList.toggle("playing", +c.dataset.p === k && play); });
    if (play) playItem(p.a, ex, function () {
      var o = S(); if (o.d.indexOf(k) < 0) o.d.push(k);
      $$("[data-p]", sc).forEach(function (c) { c.classList.remove("playing"); });
      paint(sc);
    });
    else revealItem(ex, p.a.k);
    fitScene(sc);
  }
  return { id: "07", menu: "intro", title: "Nuestros principios", req: ["06A~"], next: "06A", prev: "06A", freeNext: true,
    nextLabel: "Volver a principios y valores",
    narr: [{ k: "07-0-principios", t: "Nuestras actividades se rigen por cinco principios: integridad, respeto, cumplimiento normativo, confidencialidad y profesionalismo. Explora cada principio y descubre cómo aplicarlo." }],
    extraAudio: P5.map(function (p) { return p.a; }),
    render: function (s) {
      return head(s, "Explora cada principio y descubre cómo aplicarlo.") + '<div class="grid g5 pgrid">' + P5.map(function (p, k) {
        return '<div class="pcard il" data-p="' + k + '" role="button" tabindex="0"' + G(0, p.cue) + '><span class="tick">' + svg("check", 15) + "</span><h3>" + p.n + '</h3><div class="pbody"><p class="ptx">' + p.def + '</p><button type="button" class="btn primary sm" data-ver="' + k + '">' + svg("eye", 14) + " Ver ejemplo</button></div></div>";
      }).join("") + "</div>" +
        '<div class="exstrip" data-ex hidden><figure><img alt=""></figure><div><b class="extag" data-ext></b><p data-exp></p></div></div>' + counter(5, "", G(0, "explora cada principio"));
    },
    wire: function (sc, s) {
      $$("[data-p]", sc).forEach(function (c) {
        var sel = function () { var o = S(), k = +c.dataset.p; if (o.sel !== k) hideEx(sc); o.sel = k; paint(sc); fitScene(sc); save(); };
        c.addEventListener("click", function (e) { if (e.target.closest("[data-ver]")) return; sel(); });
        c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel(); } });
      });
      $$("[data-ver]", sc).forEach(function (b) { b.addEventListener("click", function () { showEx(sc, +b.dataset.ver, true); }); });
    },
    enter: function (sc) { paint(sc); $("[data-ex]", sc).hidden = true; },
    ready: function () { return S().d.length >= 5; },
    hint: "Revisa el ejemplo de los cinco principios"
  };
})(),

/* ---------- #8 · Nuestros valores ----------
   Un solo audio introductorio. Cada valor muestra fotografía y frase (sin audio).
   «Ver definición del Código» abre un recuadro con «Cerrar» (opcional). */
(function () {
  var V5 = [
    { n: "Excelencia", cue: "excelencia", ic: "star", img: "va-excelencia.jpg", f: "Realizamos nuestro trabajo con calidad y buscamos mejorarlo.", d: "Desarrollar las actividades con calidad, eficiencia y orientación a la mejora continua, procurando alcanzar altos estándares en el desempeño de las funciones." },
    { n: "Compromiso", cue: "compromiso", ic: "heart", img: "va-compromiso.jpg", f: "Cumplimos nuestras responsabilidades y contribuimos a los objetivos comunes.", d: "Asumir las responsabilidades y obligaciones con dedicación y disposición, contribuyendo al cumplimiento de los objetivos de la Organización." },
    { n: "Perseverancia", cue: "perseverancia", ic: "mountain", img: "va-perseverancia.jpg", f: "Ante una dificultad, buscamos alternativas y mantenemos el esfuerzo.", d: "Mantener la constancia y el esfuerzo frente a las dificultades, buscando alternativas que permitan alcanzar los objetivos establecidos." },
    { n: "Proactividad", cue: "proactividad", ic: "rocket", img: "va-proactividad.jpg", f: "Anticipamos necesidades y proponemos mejoras.", d: "Actuar con iniciativa y anticipación ante las necesidades y situaciones que se presenten, proponiendo soluciones y oportunidades de mejora." },
    { n: "Trabajo en equipo", cue: "trabajo en equipo", ic: "puzzle", img: "compromiso.jpg", f: "Compartimos conocimientos y nos apoyamos para lograr objetivos comunes.", d: "Colaborar de manera coordinada y respetuosa, compartiendo conocimientos y brindando apoyo para alcanzar objetivos comunes." }];
  function S() { var o = st("08"); o.v = o.v || []; return o; }
  function paint(sc) {
    var o = S();
    $$("[data-v]", sc).forEach(function (b) { var k = +b.dataset.v; b.classList.toggle("done", o.v.indexOf(k) >= 0); b.classList.toggle("active", o.sel === k); });
    setCounter(sc, o.v.length, 5);
    var d = $("[data-vd]", sc), v = V5[o.sel];
    if (!v) { d.innerHTML = '<div class="vph">' + svg("pointer", 40) + "Selecciona un valor para conocerlo.</div>"; return; }
    d.innerHTML = '<figure class="vimg anim"><img src="assets/img/fotos/' + v.img + '" alt="' + esc(v.n) + '"></figure><div class="anim"><h3>' + v.n + "</h3><p>" + v.f + '</p><button type="button" class="btn ghost sm" data-def>' + svg("book", 15) + " Ver definición del Código</button></div>";
    $("[data-def]", d).addEventListener("click", function () { openPop(sc, "<h4>" + v.n + "</h4><p>" + v.d + "</p>"); });
    fitScene(sc);
  }
  return { id: "08", menu: "intro", title: "Nuestros valores", req: ["06A~"], next: "06A", prev: "06A", freeNext: true,
    nextLabel: "Volver a principios y valores",
    narr: [{ k: "08-0-valores", t: "Nuestros valores se reflejan en cómo realizamos nuestro trabajo: Excelencia, Compromiso, Perseverancia, Proactividad y Trabajo en equipo. Selecciona cada valor para descubrir cómo ponerlo en práctica en tus actividades diarias." }],
    render: function (s) {
      return head(s, "Explora los valores que orientan nuestra forma de trabajar.") + '<div class="vmaster"><div class="vlist">' + V5.map(function (v, k) {
        return '<button type="button" class="vbtn2 il" data-v="' + k + '"' + G(0, v.cue) + ">" + v.n + '<span class="vck">' + svg("check", 13) + "</span></button>";
      }).join("") + '</div><div class="vdetail" data-vd' + G(0, "selecciona cada valor") + '></div></div>' + counter(5, "", G(0, "selecciona cada valor")) + popbox("Definición del Código", "");
    },
    wire: function (sc) {
      $$("[data-v]", sc).forEach(function (b) { b.addEventListener("click", function () { var o = S(), k = +b.dataset.v; o.sel = k; if (o.v.indexOf(k) < 0) o.v.push(k); paint(sc); tryComplete(idx); }); });
      wirePop(sc);
    },
    enter: function (sc) { $("[data-pop]", sc).hidden = true; paint(sc); },
    ready: function () { return S().v.length >= 5; },
    hint: "Consulta los cinco valores"
  };
})()

);
