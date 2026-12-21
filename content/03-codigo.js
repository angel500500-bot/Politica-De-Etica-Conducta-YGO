"use strict";
/* ============================================================
   SECCIÓN 3 · CÓDIGO DE ÉTICA Y CONDUCTA
   Recorrido: #9 (mapa) → tema → vuelve al mapa → siguiente tema.
     Asumimos nuestras responsabilidades:   #9A → #10 · #13 → #12 → #14
     Cuidamos la información y los recursos: #15 → #18 · #16 · #17 · Bloque 1
     Actuamos con integridad y respeto:     #19 · #20 → #22 · #23 · Bloque 2 ·
                                            #24 → #25 · #26
   Sin etiquetas «Tema x de 11» ni numeración de casos.
   ============================================================ */

/* ---------- Temas del mapa #9 (once temas + dos bloques) ---------- */
var MAP_ITEMS = [
  { g: 1, n: "Responsabilidades y lineamientos de conducta", ids: ["09A", "10"] },
  { g: 1, n: "Conflicto de intereses", ids: ["13", "12", "14"] },
  { g: 2, n: "Confidencialidad y protección de información", ids: ["15", "18"] },
  { g: 2, n: "Uso adecuado de bienes y recursos", ids: ["16"] },
  { g: 2, n: "Integridad financiera y contable", ids: ["17"] },
  { g: 2, n: "Fortalece tus conocimientos — Bloque 1", ids: ["B1"], block: true },
  { g: 3, n: "Actos de deshonestidad", ids: ["19"] },
  { g: 3, n: "Anticorrupción, soborno y regalos", ids: ["20"] },
  { g: 3, n: "Relaciones laborales y respeto", ids: ["22"] },
  { g: 3, n: "Relación con clientes, proveedores y autoridades", ids: ["23"] },
  { g: 3, n: "Fortalece tus conocimientos — Bloque 2", ids: ["B2"], block: true },
  { g: 3, n: "Comunicaciones responsables", ids: ["24", "25"] },
  { g: 3, n: "Cumplimiento normativo", ids: ["26"] }
];
var MAP_GROUPS = [
  { g: 1, n: "Asumimos nuestras responsabilidades", ic: "briefcase", cue: "primero, cómo asumimos" },
  { g: 2, n: "Cuidamos la información y los recursos", ic: "docLock", cue: "luego, cómo cuidamos" },
  { g: 3, n: "Actuamos con integridad y respeto", ic: "handshake", cue: "finalmente, cómo actuamos" }
];
function mapItemDone(it) { return it.ids.every(function (id) { return slideDone[sidx(id)]; }); }
function mapTopicsDone() { return MAP_ITEMS.filter(function (it) { return !it.block && mapItemDone(it); }).length; }
function mapAllDone() { return MAP_ITEMS.every(mapItemDone); }

SLIDES.push(

/* ---------- #9 · El Código en nuestro trabajo diario (mapa de temas) ----------
   Los tres grupos aparecen sincronizados con el audio. Sin «Siguiente»:
   el participante entra al tema destacado con «Continuar aquí».
   Al volver al mapa no se repite el audio ni la animación. */
{ id: "09", menu: "codigo", title: "El Código en nuestro trabajo diario", req: ["06A"], hideNext: true, next: "27", noReplay: true,
  showNext: function () { return mapAllDone(); },
  narr: [{ k: "09-mapa", t: "Ya conoces el propósito del Código, a quiénes aplica y nuestros principios y valores. Ahora revisaremos once temas organizados en tres grupos. Primero, cómo asumimos nuestras responsabilidades. Luego, cómo cuidamos la información y los recursos. Finalmente, cómo actuamos con integridad y respeto. A través de ejemplos y casos prácticos, veremos cómo aplicar estos lineamientos en las situaciones que pueden presentarse en nuestro trabajo diario." }],
  render: function (s) {
    return head(s, "Explora los temas y reconoce cómo aplicar el Código en tus decisiones.") + '<div class="mapgrid">' + MAP_GROUPS.map(function (gr) {
      return '<div class="mapcol" data-mg="' + gr.g + '"' + G(0, gr.cue) + '><div class="mh">' + gr.n + "</div>" +
        MAP_ITEMS.map(function (it, k) {
          if (it.g !== gr.g) return "";
          return '<button type="button" class="mapit' + (it.block ? " blockit" : "") + ' il" data-mi="' + k + '"><span class="ms"></span><span class="mn">' + it.n + '</span><span class="here">Continuar aquí ' + svg("arrowR", 13) + "</span></button>";
        }).join("") + "</div>";
    }).join("") + '</div><div class="mapfoot"' + G(0, "a través de ejemplos") + '><span>' + svg("refresh", 15) + ' Al terminar cada tema, vuelve a este mapa para continuar.</span><span class="mcount" data-mcount></span></div>';
  },
  wire: function (sc) {
    $$("[data-mi]", sc).forEach(function (b) {
      b.addEventListener("click", function () {
        var it = MAP_ITEMS[+b.dataset.mi], list = it.ids.map(sidx);
        var t = groupTarget(list); if (canAccess(t)) go(t);
      });
    });
  },
  afterNarr: function (sc, s) { s.enter(sc, s); },
  enter: function (sc) {
    var hereSet = false;
    MAP_ITEMS.forEach(function (it, k) {
      var b = $('[data-mi="' + k + '"]', sc), done = mapItemDone(it), acc = canAccess(groupTarget(it.ids.map(sidx)));
      var here = !done && !hereSet && acc; if (here) hereSet = true;
      b.classList.toggle("done", done); b.classList.toggle("hereon", here); b.classList.toggle("locked", !done && !acc);
      b.disabled = !done && !acc;
      $(".ms", b).innerHTML = done ? svg("check", 12) : !acc ? svg("lock", 11) : "";
    });
    $("[data-mcount]", sc).textContent = mapTopicsDone() + " de 11 completados";
    $$("[data-mg]", sc).forEach(function (c) { c.classList.toggle("hl", +c.dataset.mg === MAP_HL); });
    if (MAP_HL) { var g = MAP_HL; setTimeout(function () { var c = $('[data-mg="' + g + '"]', sc); if (c) c.classList.remove("hl"); }, 2600); MAP_HL = 0; }
  }
},

/* ---------- #9A · Tomar buenas decisiones ----------
   Se abre en el primer acceso a «Responsabilidades». Guía de reflexión
   (no evalúa). Rombos y conexiones aparecen sincronizados con el audio. */
{ id: "09A", menu: "codigo", title: "Tomar buenas decisiones", req: ["09~"], prev: "09", next: "10", nextLabel: "Continuar a Responsabilidades",
  narr: [{ k: "09A-decisiones", t: "Antes de actuar, revisa estas preguntas. Si tienes dudas, solicita orientación. ¿Mi decisión cumple la ley y las normas internas de la Organización? ¿Es coherente con nuestro Código, principios y valores? ¿Está dentro de mis funciones y cuento con las autorizaciones necesarias? Si alguna respuesta es «no» o tienes dudas, detente y consulta. Solicita orientación antes de actuar. Si las tres respuestas son «sí», actúa con responsabilidad. Cumple los procedimientos y las autorizaciones que correspondan." }],
  render: function (s) {
    var q = [["¿Mi decisión cumple la ley y las normas internas de la Organización?", "¿mi decisión cumple"], ["¿Es coherente con nuestro Código, principios y valores?", "¿es coherente"], ["¿Está dentro de mis funciones y cuento con las autorizaciones necesarias?", "¿está dentro"]];
    var h = "";
    q.forEach(function (x, k) {
      var r = k * 2 + 1;
      h += '<div class="dia" style="grid-row:' + r + '"' + G(0, x[1]) + "><span>" + x[0] + "</span></div>" +
        '<div class="dno" style="grid-row:' + r + '"' + G(0, x[1]) + "><span>No / Tengo dudas</span>" + svg("arrowR", 18) + "</div>" +
        '<div class="dyes" style="grid-row:' + (r + 1) + '"' + G(0, k < 2 ? q[k + 1][1] : "si las tres") + ">Sí " + svg("arrowD", 15) + "</div>";
    });
    h += '<div class="dstop" style="grid-row:1/6"' + G(0, "si alguna respuesta") + ' data-free><span class="dic">' + cic("stop", 40) + "</span><b>Detente y consulta</b><p>Solicita orientación antes de actuar.</p></div>" +
      '<div class="dact" style="grid-row:7" data-act' + G(0, "si las tres respuestas") + '><span class="dic">' + cic("checkBtn", 34) + "</span><div><b>Actúa con responsabilidad</b><p>Cumple los procedimientos y las autorizaciones que correspondan.</p></div></div>";
    return head(s, "Antes de actuar, revisa estas preguntas. Si tienes dudas, solicita orientación.") + '<div class="flowdec">' + h + "</div>";
  },
  afterNarr: function (sc) { $("[data-act]", sc).classList.add("hl"); },
  enter: function (sc, s, revisit) { $("[data-act]", sc).classList.toggle("hl", !!revisit); }
},

/* ---------- #10 · Responsabilidades y lineamientos de conducta ----------
   Audios 1-3 → tres bloques. Audio 4 (breve) presenta «En la práctica».
   «Haz lo correcto» → orientación + su audio → botón «Una responsabilidad adicional».
   Al pulsarlo, «En la práctica» se retira y en su lugar aparece la responsabilidad
   adicional con su fotografía, sincronizada con su audio. */
(function () {
  var A4 = IA("10-4-haz-lo-correcto", "Antes de comenzar, consulta el procedimiento vigente y aclara tus dudas con tu jefe inmediato o la instancia correspondiente. La experiencia de un compañero puede ayudarte, pero no sustituye las disposiciones internas. Consultar también forma parte de tus responsabilidades."),
      A5 = IA("10-5-responsabilidad-adicional", "Si formas parte del personal de dirección y confianza, te corresponde promover una cultura ética dentro de tu equipo y liderar con el ejemplo. Gestiona oportunamente las situaciones que puedan representar riesgos éticos o incumplimientos. Fomenta un ambiente que facilite las consultas y los reportes de buena fe.");
  function lead(sc, play) {
    st("10").lb = true; save();
    $("[data-prac]", sc).hidden = true; $("[data-leadbtn]", sc).hidden = true;
    var L = $("[data-lead]", sc); L.hidden = false; fitScene(sc);
    if (play) playItem(A5, L); else revealItem(L, A5.k);
  }
  return { id: "10", menu: "codigo", title: "Responsabilidades y lineamientos de conducta", prev: "09", next: "09", nextLabel: "Volver al mapa",
    narr: [{ k: "10-1-integridad-respeto", t: "Actúa con ética, transparencia, diligencia y profesionalismo en tus funciones. Mantén relaciones de respeto y cordialidad con compañeros, clientes, proveedores y terceros. Evita conductas que puedan afectar la reputación, la imagen o los intereses de la Organización." },
           { k: "10-2-cumple-informado", t: "Cumple el Código, las políticas internas, los procedimientos y la normativa aplicable. Participa en las capacitaciones que disponga la Organización y mantente informado sobre las disposiciones internas vigentes." },
           { k: "10-3-recursos-consulta", t: "Utiliza adecuadamente los bienes, recursos y herramientas que proporciona la Organización. Consulta a tu Jefe Inmediato o a Gestión Humana cuando tengas dudas sobre cómo aplicar o interpretar las disposiciones internas. Reporta oportunamente cualquier incumplimiento o conducta contraria a los principios y disposiciones del Código." },
           { k: "10-3b-en-la-practica", t: "Ahora lee la situación y piensa qué harías antes de comenzar. Luego, selecciona «Haz lo correcto»." }],
    extraAudio: [A4, A5],
    hint: "Revisa «Haz lo correcto» y la responsabilidad adicional",
    render: function (s) {
      var b = [["Actúa con integridad y respeto", ["Actúa con ética y profesionalismo.", "Mantén un trato respetuoso.", "Cuida la reputación de la Organización."]],
        ["Cumple y mantente informado", ["Cumple las normas y los procedimientos.", "Participa en las capacitaciones.", "Mantente actualizado."]],
        ["Cuida los recursos, consulta y comunica", ["Usa adecuadamente los recursos.", "Consulta tus dudas.", "Reporta oportunamente posibles incumplimientos."]]];
      return head(s, "Cada persona debe llevar estas responsabilidades a la práctica en sus funciones.") +
        '<div class="grid g3">' + b.map(function (x, k) { return '<div class="rcard"' + G(k) + '><div class="rh"><b>' + x[0] + "</b></div><ul>" + x[1].map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>" +
        '<div class="r10" data-prac' + G(3) + ">" + practice({ img: "resp-situacion.jpg", alt: "Colaboradora revisando una actividad", cls: "wide", text: "Te asignan una actividad que no realizas habitualmente y no tienes claro qué procedimiento corresponde. Un compañero te dice: «Hazlo como siempre lo hacemos».", q: "¿Qué harías antes de comenzar?",
          extra: doRight('<span' + GI(A4.k, "antes de comenzar") + '>Consulta el procedimiento vigente y aclara tus dudas con tu jefe inmediato o la instancia correspondiente antes de realizar la actividad. La experiencia de un compañero puede ayudarte, pero no sustituye las disposiciones internas.</span>', '<p class="em"' + GI(A4.k, "consultar también") + ">Consultar también forma parte de tus responsabilidades.</p>", true) +
          '<button type="button" class="btn primary leadbtn" data-leadbtn hidden>Una responsabilidad adicional ' + svg("arrowR", 16) + "</button>" }) + "</div>" +
        '<div class="leadbox" data-lead hidden><div><b class="lt">Una responsabilidad adicional…</b><p class="ls">Si formas parte del personal de dirección y confianza:</p><ul>' +
        '<li' + GI(A5.k, "si formas parte") + ">Promueve la ética en tu equipo y lidera con el ejemplo.</li>" +
        '<li' + GI(A5.k, "gestiona oportunamente") + ">Gestiona oportunamente situaciones que puedan representar riesgos éticos o incumplimientos.</li>" +
        '<li' + GI(A5.k, "fomenta un ambiente") + ">Facilita las consultas y los reportes de buena fe, creando un ambiente de confianza.</li></ul></div>" + foto("resp-liderazgo.jpg", "Líder conversando con su equipo") + "</div>";
    },
    wire: function (sc, s) {
      $("[data-do]", sc).addEventListener("click", function () {
        st("10").or = true; showDoRight(sc); save();
        playItem(A4, $("[data-dobox]", sc), function () { $("[data-leadbtn]", sc).hidden = false; fitScene(sc); });
      });
      $("[data-leadbtn]", sc).addEventListener("click", function () { lead(sc, true); });
    },
    enter: function (sc) {
      var o = st("10");
      $("[data-dobox]", sc).hidden = !o.or; $("[data-lead]", sc).hidden = true; $("[data-prac]", sc).hidden = false; $("[data-leadbtn]", sc).hidden = true;
      if (o.or) { showDoRight(sc); revealItem(sc, A4.k); }
      if (o.lb) lead(sc, !H(A5) && audioUnlocked);
      else if (H(A4)) $("[data-leadbtn]", sc).hidden = false;
    },
    ready: function () { return !!st("10").or && H(A4) && H(A5); }
  };
})(),

/* ---------- #13 · Identificación de conflictos de intereses ----------
   Introducción; cada bloque se despliega con su fotografía, viñetas y audio
   (revisado al terminar su audio). Con los tres: «Pregúntate» + cierre. */
(function () {
  var B = [
    { n: "Decisiones sobre personas", ic: "users", img: "ci-personas.jpg", li: ["Participas en la contratación o evaluación de tu pareja, un familiar o una persona cercana.", "Decides sobre sus permisos, remuneración o beneficios.", "Tienes a esa persona bajo tu supervisión."],
      a: IA("13-1-personas", "Participar en decisiones laborales sobre tu pareja, un familiar o una persona cercana puede comprometer tu imparcialidad. Esto incluye su contratación, evaluación, permisos, remuneración o beneficios, así como tener a esa persona bajo tu supervisión. Lo que debemos identificar es cómo se cruza con nuestras responsabilidades, incluso cuando creemos que podemos actuar objetivamente."), cues: ["participar en decisiones", "esto incluye", "así como tener"] },
    { n: "Intereses económicos y relaciones comerciales", ic: "moneyBag", img: "ci-economicos.jpg", li: ["Participas en la selección, negociación o aprobación de condiciones de un proveedor o cliente en el que tú o una persona cercana tienen intereses económicos.", "El Código prohíbe manipular operaciones para beneficiar a clientes o proveedores.", "También prohíbe aceptar sobornos de estos."],
      a: IA("13-2-economicos", "Un posible conflicto surge cuando tienes intereses económicos en un proveedor o cliente y, por tu función, intervienes en decisiones que lo afectan. También puede ocurrir si esos intereses pertenecen a una persona cercana. Aunque la propuesta comercial sea favorable para la Organización, ese vínculo puede influir, o parecer influir, en tu criterio. El Código también incluye las transacciones amañadas, es decir, operaciones manipuladas para beneficiar a determinados clientes o proveedores, y la aceptación de sobornos de estos. Estas son conductas prohibidas."), cues: ["un posible conflicto", "el código también", "y la aceptación"] },
    { n: "Información, recursos y controles", ic: "key", img: "ci-informacion.jpg", li: ["Tu función te da acceso a información o recursos que beneficiarían a un negocio propio o de alguien cercano.", "Te corresponde revisar una actividad en la que tienes un interés personal."],
      a: IA("13-3-informacion", "Presta atención cuando tus intereses personales se cruzan con la información, los recursos o los controles a tu cargo. Por ejemplo, si tienes acceso a información comercial que beneficiaría a un negocio propio, o te corresponde verificar un servicio prestado por una empresa de la que eres socio. El posible conflicto existe antes de utilizar esa información o de aprobar el servicio."), cues: ["por ejemplo, si tienes", "o te corresponde"] }];
  var C = IA("13-4-cierre", "Pregúntate: ¿existe un interés o vínculo personal que pueda influir, o parecer influir, en mi decisión? Reconocerlo a tiempo nos ayuda a cumplir el Código y a tomar decisiones con imparcialidad.");
  function S() { var o = st("13"); o.d = o.d || []; o.o = o.o || []; return o; }
  function paint(sc) {
    var o = S();
    $$("[data-x]", sc).forEach(function (c) { var k = +c.dataset.x; c.classList.toggle("done", o.d.indexOf(k) >= 0); c.classList.toggle("open", o.o.indexOf(k) >= 0); });
    setCounter(sc, o.d.length, 3); fitScene(sc);
  }
  function closing(sc, play) { var c = $("[data-close]", sc); c.hidden = false; if (play) playItem(C, c); else revealItem(c, C.k); fitScene(sc); }
  function open(sc, k) {
    var o = S(), card = $('[data-x="' + k + '"]', sc);
    if (o.o.indexOf(k) < 0) o.o.push(k);
    $$("[data-x]", sc).forEach(function (c) { c.classList.toggle("playing", c === card); });
    paint(sc); save();
    playItem(B[k].a, card, function () {
      card.classList.remove("playing"); if (o.d.indexOf(k) < 0) o.d.push(k); paint(sc);
      if (o.d.length === 3 && !H(C)) closing(sc, true);
    });
  }
  return { id: "13", menu: "codigo", title: "Identificación de conflictos de intereses", prev: "09",
    narr: [{ k: "13-0-intro", t: "Un conflicto de intereses puede surgir en situaciones cotidianas, incluso cuando no existe intención de favorecer a alguien. Revisa estas situaciones y piensa si alguna podría presentarse en tus funciones." }],
    extraAudio: B.map(function (b) { return b.a; }).concat([C]),
    hint: "Revisa los tres bloques y escucha el cierre",
    render: function (s) {
      return head(s, "Identifica cuándo un interés o vínculo personal puede influir en tus decisiones laborales.") + '<div class="grid g3 xgrid">' + B.map(function (b, k) {
        return '<div class="xcard" data-x="' + k + '"' + G(0, "revisa estas situaciones") + '><button type="button" class="xh il" data-xo="' + k + '"><b>' + b.n + "</b>" + listenState("Explorar") + '<span class="tick">' + svg("check", 15) + '</span></button><div class="xb">' +
          foto(b.img, b.n) + "<ul>" + b.li.map(function (t, j) { return "<li" + GI(b.a.k, b.cues[j]) + ">" + t + "</li>"; }).join("") + "</ul></div></div>";
      }).join("") + "</div>" + counter(3, "", G(0, "revisa estas situaciones")) +
        '<div class="askbox" data-close hidden><div class="ask"' + GI(C.k, "pregúntate") + "><b>Pregúntate:</b> ¿Existe un interés o vínculo personal que pueda influir, o parecer influir, en mi decisión?</div>" +
        '<p class="asknote"' + GI(C.k, "reconocerlo a tiempo") + ">Reconocer a tiempo un posible conflicto nos ayuda a cumplir el Código y a tomar decisiones con imparcialidad.</p></div>";
    },
    wire: function (sc) { $$("[data-xo]", sc).forEach(function (b) { b.addEventListener("click", function () { open(sc, +b.dataset.xo); }); }); },
    enter: function (sc) {
      var o = S(); paint(sc); $$("[data-x]", sc).forEach(function (c) { revealItem(c, B[+c.dataset.x].a.k); });
      $("[data-close]", sc).hidden = true;
      if (o.d.length === 3) closing(sc, !H(C) && audioUnlocked);
    },
    ready: function () { return H(C); }
  };
})(),

/* ---------- #12 · Conflicto de intereses: cómo actuar ----------
   Introducción con los tres encabezados visibles; el texto de cada bloque
   se despliega con su audio (Evita, Comunica, Abstente) y luego el cierre. */
{ id: "12", menu: "codigo", title: "Conflicto de intereses: cómo actuar", prev: "13",
  narr: [{ k: "12-0-intro", t: "Después de reconocer una situación que pueda afectar tu imparcialidad, corresponde actuar. El Código establece tres responsabilidades: evitar los conflictos de intereses, comunicarlos oportunamente y abstenerse de intervenir en las decisiones relacionadas." },
         { k: "12-1-evita", t: "Evita situaciones que generen conflictos de intereses reales, potenciales o aparentes. No utilices tu cargo ni tus funciones para obtener beneficios personales o favorecer indebidamente a otras personas. Si una situación ya existe, identificarla permite comenzar a gestionarla." },
         { k: "12-2-comunica", t: "Comunica oportunamente la situación a tu Jefe Inmediato, a Gestión Humana o a Gerencia General, según corresponda. Puedes acudir directamente a Gestión Humana. Si tu Jefe Inmediato está involucrado o no te sientes cómodo utilizando ese canal, acude a otra de estas instancias." },
         { k: "12-3-abstente", t: "Abstente de participar en decisiones en las que tengas un interés personal o puedas obtener un beneficio indebido. Haber comunicado la situación no significa que estés autorizado a seguir interviniendo. Solicita orientación para que se determine cómo gestionar el conflicto y quién debe asumir la decisión." },
         { k: "12-4-cierre", t: "No necesitas esperar a que ocurra un perjuicio para comunicar un posible conflicto. Si tienes dudas, solicita orientación antes de actuar." }],
  render: function (s) {
    var c = [["ban", "Evita", "Evita situaciones en las que tus intereses personales comprometan tu imparcialidad.<br><br>No utilices tu cargo para obtener beneficios personales o favorecer indebidamente a otras personas.", "evitar los conflictos"],
      ["megaphone", "Comunica", "Comunica la situación a tu Jefe Inmediato, Gestión Humana o Gerencia General, según corresponda.<br><br>Si tienes dudas, solicita orientación.", "comunicarlos oportunamente"],
      ["hand", "Abstente", "Abstente de intervenir en decisiones en las que tengas un interés personal o puedas obtener un beneficio indebido.", "abstenerse de intervenir"]];
    return head(s, "Si identificas un posible conflicto de intereses, actúa oportunamente.") + '<div class="grid g3">' + c.map(function (x, k) {
      return '<div class="actcard"' + G(0, x[3]) + '><div class="ah">' + cic(x[0], 34) + "<b>" + x[1] + '</b></div><p' + G(k + 1) + ">" + x[2] + "</p></div>";
    }).join("") + "</div>";
  }
},

/* ---------- #14 · Conflicto de intereses: casos (sin nota) ----------
   Dos casos A/B/C (B correcta en ambos). Cada respuesta reproduce su
   retroalimentación. A o C → «Volver a intentar». B (caso 1) → «Siguiente caso».
   B (caso 2) → mensaje de cierre y «Volver a los temas» → #9. */
(function () {
  function fb(k, t) { return IA(k, t); }
  var CS = [
    { t: "Un posible conflicto de intereses en tu equipo", img: "caso-jefatura.jpg", q: "¿Qué harías?",
      sit: "Te proponen asumir la jefatura de un nuevo equipo. Antes de concretar la asignación, te preguntan si existe alguna situación personal que pudiera afectar tu imparcialidad.",
      a: IA("14-1-consigna", "Te proponen asumir la jefatura de un nuevo equipo. Antes de concretar la asignación, te preguntan si existe alguna situación personal que pudiera afectar tu imparcialidad. ¿Qué harías? Selecciona una respuesta."),
      o: ["Acepto la jefatura sin comunicar ninguna situación personal, porque confío en mi capacidad para actuar con imparcialidad.", "Evalúo si existe algún posible conflicto de intereses y, de ser así, lo comunico a Gestión Humana antes de concretar la asignación para que se evalúe y gestione oportunamente.", "Acepto la jefatura y comunico la situación únicamente si surge algún inconveniente."],
      f: [fb("14-1-a", "Revisa tu decisión. Aunque confíes en tu imparcialidad, una situación personal podría influir en tus decisiones o dar esa impresión. Si identificas un posible conflicto, comunícalo a Gestión Humana antes de aceptar la jefatura."),
          fb("14-1-b", "Correcto. Identificar y comunicar oportunamente un posible conflicto de intereses permite a la Organización evaluar la situación y determinar las medidas correspondientes. Debes abstenerte de intervenir en las decisiones que puedan comprometer tu imparcialidad."),
          fb("14-1-c", "Revisa tu decisión. Esperar a que surja un problema impide actuar a tiempo. Si identificas un posible conflicto, comunícalo a Gestión Humana antes de concretar la asignación.")] },
    { t: "Un encargo personal", img: "caso-encargo.jpg", q: "¿Cómo actuarías?",
      sit: "Coordinas la contratación de un servicio de transporte para la Organización. Necesitas trasladar unos muebles a tu casa y consideras incluir ese traslado personal en el servicio que pagará la empresa.",
      a: IA("14-2-consigna", "Coordinas la contratación de un servicio de transporte para la Organización. Necesitas trasladar unos muebles a tu casa y consideras incluir ese traslado personal en el servicio que pagará la empresa. ¿Cómo actuarías? Selecciona una respuesta."),
      o: ["Incluyo el traslado porque supone un gasto pequeño y no afecta el servicio.", "Me abstengo de incluir mi traslado personal en el servicio contratado por la Organización.", "Pido al proveedor que incluya el traslado como un favor, sin detallarlo en la cotización."],
      f: [fb("14-2-a", "Revisa tu decisión. Que el gasto sea pequeño no elimina el interés personal. Estarías utilizando tu función para incluir una necesidad personal en un servicio que paga la Organización."),
          fb("14-2-b", "Correcto. Reconoces que tu necesidad personal puede influir en una decisión que corresponde a tus funciones. Al abstenerte, evitas utilizar tu cargo y los recursos de la Organización en beneficio propio."),
          fb("14-2-c", "Revisa tu decisión. Pedirlo como un favor no elimina el conflicto: seguirías aprovechando tu función y un servicio contratado por la Organización para obtener un beneficio personal.")] }];
  var OK = 1, curC = 0;
  function S() { return st("14"); }
  /* Dibuja el caso c sin responder (o con la respuesta correcta ya dada). */
  function draw(sc, c) {
    var x = CS[c]; curC = c; tabs(sc);
    $("h2.t", sc).textContent = x.t;
    $("[data-cimg]", sc).src = "assets/img/fotos/" + x.img;
    $("[data-csit]", sc).textContent = x.sit;
    $("[data-cq]", sc).textContent = x.q;
    $("[data-copts]", sc).innerHTML = x.o.map(function (t, k) { return '<button type="button" class="opt" data-o="' + k + '"><span class="k">' + "ABC"[k] + "</span><span>" + t + "</span></button>"; }).join("");
    $("[data-cfb]", sc).hidden = true; $("[data-cact]", sc).innerHTML = ""; $("[data-cend]", sc).hidden = true;
    $$("[data-o]", sc).forEach(function (b) { b.addEventListener("click", function () { answer(sc, c, +b.dataset.o); }); });
    fitScene(sc);
  }
  /* Pestañas «Caso 1 / Caso 2»: aparecen cuando el caso 1 ya se resolvió, para volver a revisar cualquiera. */
  function tabs(sc) {
    var o = S(), t = $("[data-ctabs]", sc); if (!t) return;
    t.hidden = !o.ok1;
    $$("[data-ct]", t).forEach(function (b) { var on = +b.dataset.ct === curC; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  }
  /* Muestra el caso c ya resuelto (o pendiente) sin reproducir; el reproductor queda con su enunciado. */
  function openCase(sc, c) {
    var o = S(); stopPlayback(); draw(sc, c);
    if (c === 0 ? o.ok1 : o.ok2) paintAns(sc, c, OK, true);
    prepare(CS[c].a.k, CS[c].a.t, null); P.itemAudio = false; P.ended = true; P.syncPos = P.len; renderProgress(1); updateSeekLock();
  }
  function paintAns(sc, c, k, done) {
    var x = CS[c], ok = k === OK;
    $$("[data-o]", sc).forEach(function (b) { var j = +b.dataset.o; b.classList.add("locked"); b.classList.toggle("correct", ok && j === k); b.classList.toggle("wrong", !ok && j === k); });
    var f = $("[data-cfb]", sc); f.hidden = false; f.className = "cfb " + (ok ? "ok" : "no");
    $("[data-cfbt]", sc).textContent = ok ? "Correcto" : "Revisa tu decisión";
    $("[data-cfbp]", sc).textContent = x.f[k].t.replace(/^(Correcto|Revisa tu decisión)\.\s*/, "");
    if (done) actions(sc, c, k);
    fitScene(sc);
  }
  function actions(sc, c, k) {
    var box = $("[data-cact]", sc), ok = k === OK;
    if (!ok) { box.innerHTML = '<button type="button" class="btn ghost" data-again>' + svg("refresh", 16) + " Volver a intentar</button>"; $("[data-again]", box).addEventListener("click", function () { stopPlayback(); draw(sc, c); }); }
    else if (c === 0) { box.innerHTML = '<button type="button" class="btn primary" data-nextcase>Siguiente caso ' + svg("chevR", 16) + "</button>"; $("[data-nextcase]", box).addEventListener("click", function () { draw(sc, 1); playItem(CS[1].a, null); }); }
    else { box.innerHTML = ""; $("[data-cend]", sc).hidden = false; }
    fitScene(sc);
  }
  function answer(sc, c, k) {
    var o = S(); if ($("[data-o].locked", sc)) return;
    paintAns(sc, c, k, false);
    playItem(CS[c].f[k], null, function () {
      if (k === OK) { if (c === 0) o.ok1 = true; else o.ok2 = true; save(); }
      actions(sc, c, k); refreshNav();
    });
  }
  return { id: "14", menu: "codigo", title: CS[0].t, prev: "12", next: "09", nextLabel: "Volver a los temas", hideNext: true,
    showNext: function () { return !!S().ok2; },
    narr: [CS[0].a],
    extraAudio: [CS[1].a].concat(CS[0].f, CS[1].f),
    hint: "Resuelve los dos casos",
    render: function (s) {
      return '<h2 class="t">' + s.title + '</h2><div class="tbar"></div>' +
        '<div class="ctabs" data-ctabs role="tablist" hidden><button type="button" role="tab" data-ct="0">Caso 1</button><button type="button" role="tab" data-ct="1">Caso 2</button></div>' +
        '<div class="casegrid c14"><div class="sitbox"><div class="sithead">' + svg("eye", 17) + ' En la práctica</div><figure class="cimg"><img data-cimg alt=""></figure><div class="sittext" data-csit></div></div>' +
        '<div' + G(0, "qué harías") + '><div class="qn">' + svg("help", 22) + ' <span data-cq></span></div><div class="opts" data-copts></div>' +
        '<div class="cfb" data-cfb hidden><b data-cfbt></b><p data-cfbp></p></div><div class="submitrow" data-cact></div>' +
        '<div class="note info big" data-cend hidden><span class="ni">' + svg("shieldCheck", 19) + "</span><span>Evita utilizar tu cargo y los recursos de la Organización en beneficio propio.</span></div></div></div>";
    },
    /* Si ya se muestra el caso 2, el reproductor corresponde a ese caso (no al caso 1). */
    wire: function (sc) { $$("[data-ct]", sc).forEach(function (b) { b.addEventListener("click", function () { var c = +b.dataset.ct; if (c !== curC) openCase(sc, c); }); }); },
    enter: function (sc) {
      var o = S(); draw(sc, o.ok1 ? 1 : 0); if (o.ok2) paintAns(sc, 1, OK, true);
      if (o.ok1 && !P.playing) { prepare(CS[1].a.k, CS[1].a.t, null); P.itemAudio = false; P.ended = true; P.syncPos = P.len; renderProgress(1); updateSeekLock(); }
    },
    /* ▶ en una pantalla ya escuchada: reproduce el enunciado del caso que está en pantalla. */
    replayAudio: function (sc) {
      if (!S().ok1) return false;
      var o = S(), c = curC;
      if (!(c === 0 ? o.ok1 : o.ok2)) draw(sc, c);
      playItem(CS[c].a, null); return true;
    },
    ready: function () { return !!S().ok2; }
  };
})(),

/* ---------- #15 · Confidencialidad y protección de información ----------
   Lista de información (lectura) + tres obligaciones sincronizadas con
   los audios 1-3 + fotografía y «Llévalo a tus decisiones» con el audio 4. */
{ id: "15", menu: "codigo", title: "Confidencialidad y protección de información", prev: "09",
  narr: [{ k: "15-0-intro", t: "Por nuestro trabajo accedemos a información que debemos proteger. Aquí encontrarás algunos tipos de información confidencial y las obligaciones que debemos cumplir al utilizarla." },
         { k: "15-1-funciones", wait: 15, t: "Úsala solo para tus funciones. Tener acceso a información no significa que puedas utilizarla para cualquier propósito. Úsala únicamente para las funciones que te han asignado." },
         { k: "15-2-autorizacion", t: "No la compartas sin autorización previa. El Código prohíbe divulgar, reproducir, utilizar o entregar información confidencial sin autorización previa de la Organización. Antes de compartirla, verifica qué puedes entregar y a quién." },
         { k: "15-3-continua", t: "La confidencialidad continúa después de tu salida. Aunque termine tu relación laboral o contractual con la Organización, debes seguir protegiendo la información confidencial a la que tuviste acceso." },
         { k: "15-4-decisiones", t: "Antes de compartir información, verifica que la persona esté autorizada para recibirla y que tú tengas autorización para compartirla. Si tienes dudas, consulta antes de hacerlo." }],
  render: function (s) {
    var inf = [["barchart", "Información financiera y contable"], ["briefcase", "Información comercial y estratégica"], ["idcard", "Datos personales"], ["users", "Información de clientes, proveedores y otros terceros"], ["file", "Contratos y documentación interna"], ["key", "Claves y accesos a sistemas"], ["locked", "Cualquier otra información no pública"]];
    var ob = [["briefcase", "Úsala solo para tus funciones", "Utiliza la información únicamente para el trabajo asignado."], ["ban", "No la compartas sin autorización previa", "No la divulgues, copies, utilices ni entregues sin autorización de la Organización."], ["refresh", "La confidencialidad continúa después de tu salida", "La obligación se mantiene incluso después de finalizar la relación laboral o contractual."]];
    return head(s) + '<div class="split c15"><div' + G(0, "aquí encontrarás") + '><div class="lbl">' + svg("lock", 16) + '¿Qué información debemos proteger?</div><div class="grid g2 infolist">' +
      inf.map(function (x) { return '<div class="inf">' + cic(x[0], 24) + "<span>" + x[1] + "</span></div>"; }).join("") + "</div></div>" +
      '<div class="grid">' + ob.map(function (x, k) { return blk(x[0], x[2], { title: x[1], g: k + 1, cls: "compact" }); }).join("") + "</div></div>" +
      '<div class="strip"' + G(4) + ">" + foto("conf-decisiones.jpg", "Colaborador revisando antes de compartir información") + '<div><b class="stt">Llévalo a tus decisiones</b><p>Antes de compartir información, verifica que la persona esté autorizada para recibirla y que tú tengas autorización para compartirla. Si tienes dudas, consulta antes de hacerlo.</p></div></div>';
  }
},

/* ---------- #18 · Confidencialidad: caso original (WhatsApp) · sin nota ---------- */
realityCase({ id: "18", menu: "codigo", title: "Confidencialidad y protección de información", header: "En la práctica", prev: "15", next: "09", nextLabel: "Volver a los temas",
  situation: "Un excompañero que ahora trabaja en otra droguería te escribe por WhatsApp. Te pide <b>la lista de precios y los principales clientes</b> “solo como referencia”, y promete no compartirla.",
  visual: '<div class="mock chat"><div class="ch"><span class="av">' + svg("user", 18) + '</span><div><b>Excompañero</b><small>en línea</small></div></div><div class="bub">¡Hola! ¿Cómo va todo por allá? 😊<span class="tm">10:41</span></div><div class="bub">¿Me pasas la lista de precios y los principales clientes? Es solo como referencia, te prometo que no la comparto 🙏<span class="tm">10:42</span></div></div>',
  opts: ["Enviarla, porque él ya conocía parte de esa información.", "Enviar solo la lista de precios, sin los clientes.", "No compartir la información y, si insiste, informarlo a tu jefe inmediato.", "Enviarla desde tu correo personal para no dejar registro."],
  correct: 2,
  doRight: "La información comercial y estratégica es confidencial: no se entrega sin autorización previa, sin importar a quién ni por qué medio.",
  okText: "¡Muy bien! Tu manera de actuar fue la correcta. La lista de precios y los clientes son información comercial confidencial. No puede entregarse sin autorización previa de la Organización, sin importar la relación que tengas con quien la pide ni el medio que se use.",
  noText: "Esa no es la mejor forma de actuar. La respuesta correcta es la C. La lista de precios y los clientes son información comercial confidencial. No puede entregarse sin autorización previa de la Organización, sin importar la relación que tengas con quien la pide ni el medio que se use." }),

/* ---------- #16 · Uso adecuado de bienes y recursos ----------
   Franja + tres bloques con audio. Luego «¿Qué harías?» (lectura) y
   «Haz lo correcto» despliega la orientación (sin audio ni nota). */
{ id: "16", menu: "codigo", title: "Uso adecuado de bienes y recursos", prev: "09", next: "09",
  narr: [{ k: "16-0-intro", t: "Los bienes, como las unidades de transporte, los equipos y las herramientas, y los recursos, como los sistemas informáticos y los accesos, se usan exclusivamente para fines de la Organización." },
         { k: "16-1-trabajo", t: "Destina los equipos y recursos a las actividades de la Organización. Evita utilizarlos para fines personales no autorizados." },
         { k: "16-2-cuida", t: "No dañes, alteres ni hagas un uso indebido de los bienes. Usa los sistemas conforme a la ley y las políticas internas." },
         { k: "16-3-autorizaciones", t: "Actúa dentro de las facultades, autorizaciones y accesos otorgados. Tener acceso a un sistema no significa que estés autorizado para cualquier uso." },
         { k: "16-4-invitacion", t: "Lee la situación y piensa cómo actuarías. Luego, selecciona «Haz lo correcto» para conocer la orientación." }],
  hint: "Pulsa «Haz lo correcto» para consultar la orientación",
  render: function (s) {
    var b = [["laptop", "Úsalos para el trabajo", ["Destina equipos y recursos a las actividades de la Organización.", "Evita usos personales no autorizados."]],
      ["shield", "Cuida lo que recibes", ["No dañes, alteres ni uses indebidamente los bienes.", "Usa los sistemas conforme a la ley y las políticas internas."]],
      ["key", "Respeta tus autorizaciones", ["Actúa dentro de las facultades, autorizaciones y accesos otorgados.", "Tener acceso no autoriza cualquier uso."]]];
    return head(s) + defpanel("box", "<b>Bienes</b> (unidades de transporte, equipos, herramientas) y <b>recursos</b> (sistemas informáticos y accesos) se usan exclusivamente para fines de la Organización.", { g: 0 }) +
      '<div class="grid g3">' + b.map(function (x, k) { return '<div class="rcard"' + G(k + 1) + '><div class="rh">' + cic(x[0], 30) + "<b>" + x[1] + "</b></div><ul>" + x[2].map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>" +
      "<div" + G(4) + ">" + practice({ img: "bienes-accesos.jpg", alt: "Colaborador frente a una pantalla de acceso", tag: "¿Qué harías?", cls: "wide", text: "Necesitas completar una tarea, pero tu usuario no tiene el acceso requerido. Un compañero te ofrece ingresar con su cuenta.",
        extra: doRight("Utiliza tu propia cuenta y solicita el acceso correspondiente por los canales internos. Que otra persona te facilite su cuenta no amplía tus autorizaciones.") }) + "</div>";
  },
  wire: function (sc) { $("[data-do]", sc).addEventListener("click", function () { st("16").or = true; showDoRight(sc); tryComplete(idx); }); },
  enter: function (sc) { $("[data-dobox]", sc).hidden = !st("16").or; },
  ready: function () { return !!st("16").or; }
},

/* ---------- #17 · Integridad financiera y contable ----------
   Audio original con las cuatro prohibiciones; luego «En la práctica»
   (lectura) y «Haz lo correcto» con orientación y recordatorio (sin audio). */
{ id: "17", menu: "codigo", title: "Integridad financiera y contable", prev: "09", next: "09", nextLabel: "Volver a los temas",
  narr: [{ k: "17-integridad-financiera", t: "Todo registro, reporte o documento financiero y contable debe reflejar de forma veraz, exacta y transparente lo que realmente ocurrió. Por eso, está prohibido: alterar información financiera o contable; registrar operaciones inexistentes o inexactas; ocultar información relevante; y usar documentación falsa, adulterada o fraudulenta." },
         { k: "17-2-invitacion", t: "Lee la situación y piensa cómo actuarías. Luego, selecciona «Haz lo correcto» para conocer la orientación." }],
  hint: "Pulsa «Haz lo correcto» para consultar la orientación",
  render: function (s) {
    var p = [["docEdit", "Alterar información financiera o contable.", "alterar información"], ["receipt", "Registrar operaciones inexistentes o inexactas.", "registrar operaciones"], ["eye", "Ocultar información relevante.", "ocultar información"], ["file", "Usar documentación falsa, adulterada o fraudulenta.", "y usar documentación"]];
    return head(s) + defpanel("ledger", "Toda operación, registro, reporte o documento financiero y contable debe reflejar de forma <b>veraz, exacta y transparente</b> lo que realmente ocurrió.", { g: 0, cue: "todo registro" }) +
      '<div' + G(0, "por eso, está prohibido") + ">" + lbl("Está prohibido:", "no", "ban") + "</div>" +
      '<div class="grid g4">' + p.map(function (x) { return blk(x[0], x[1], { g: 0, cue: x[2], cls: "no stack" }); }).join("") + "</div>" +
      "<div" + G(1) + ">" + practice({ img: "fin-gasto.jpg", alt: "Registro de un gasto con su comprobante", cls: "wide", text: "Al registrar un gasto, el comprobante muestra un importe distinto al que te indican. Te piden ingresarlo así para cerrar el reporte. ¿Cómo actúas?",
        extra: doRight("Aclara la diferencia antes de registrar. No ingreses un importe que sabes que es inexacto ni modifiques el comprobante para que coincida. Solicita orientación por el canal interno correspondiente.",
          '<p class="remind">' + svg("lock", 15) + " Recuerda: la información financiera y contable de la Organización es confidencial.</p>", true) }) + "</div>";
  },
  wire: function (sc) { $("[data-do]", sc).addEventListener("click", function () { st("17").or = true; showDoRight(sc); tryComplete(idx); }); },
  enter: function (sc) { $("[data-dobox]", sc).hidden = !st("17").or; },
  ready: function () { return !!st("17").or; }
},

/* ---------- Bloque 1 · después de #17 ---------- */
blockSlide({ id: "B1", n: 1, menu: "codigo", next: "09", nextLabel: "Volver a los temas", reviewGroup: 1 }),

/* ---------- #19 · Actos de deshonestidad ----------
   Introducción; tres temas (uno abierto a la vez) con sus viñetas
   resaltadas mientras se narran. Con los tres revisados: franja azul + audio. */
(function () {
  var T = [
    { n: "Desarrollo de las actividades", cue: "desarrollo de las actividades", ic: "alert", li: [["Perturbar el normal desarrollo de las actividades de la Organización.", "perturbar"], ["Contravenir los principios, fines o disposiciones de los reglamentos internos.", "contravenir"], ["Realizar actividades ajenas a tus funciones que afecten las operaciones.", "realizar actividades"]] },
    { n: "Información e ingreso a las instalaciones", cue: "información e ingreso", ic: "office", li: [["Acceder o utilizar indebidamente información de la Organización, incluyendo información financiera y contable, comercial y estratégica, datos personales y documentación interna.", "acceder o utilizar"], ["Permitir el ingreso de personas ajenas a las instalaciones, con fines personales y sin autorización.", "permitir el ingreso"]] },
    { n: "Documentos e identidad", cue: "y documentos e identidad", ic: "idcard", li: [["Usar documentos falsos, fraudulentos o adulterados para acreditar un hecho u obtener un beneficio.", "usar documentos"], ["Suplantar la identidad de otra persona o permitir que lo hagan.", "suplantar"]] }];
  T.forEach(function (t, k) { t.a = IA("19-" + (k + 1) + ["-actividades", "-informacion", "-documentos"][k], t.li.map(function (x) { return x[0]; }).join(" ")); });
  var F = IA("19-4-recordatorio", "Actúa siempre con honestidad, transparencia y buena fe.");
  function S() { var o = st("19"); o.d = o.d || []; return o; }
  function paint(sc) {
    var o = S();
    $$("[data-t]", sc).forEach(function (c) { var k = +c.dataset.t; c.classList.toggle("done", o.d.indexOf(k) >= 0); c.classList.toggle("open", o.op === k); });
    setCounter(sc, o.d.length, 3, "temas revisados"); fitScene(sc);
  }
  function final(sc, play) { var f = $("[data-final]", sc); f.hidden = false; if (play) playItem(F, f); else revealItem(f, F.k); fitScene(sc); }
  function open(sc, k, play) {
    var o = S(), c = $('[data-t="' + k + '"]', sc); o.op = k; paint(sc); save();
    $$("[data-t]", sc).forEach(function (x) { x.classList.toggle("playing", x === c && play); });
    if (!play) { revealItem(c, T[k].a.k); return; }
    playItem(T[k].a, c, function () {
      c.classList.remove("playing"); if (o.d.indexOf(k) < 0) o.d.push(k); paint(sc);
      if (o.d.length === 3 && !H(F)) final(sc, true);
    });
  }
  return { id: "19", menu: "codigo", title: "Actos de deshonestidad", prev: "09", next: "09",
    narr: [{ k: "19-0-intro", t: "La Organización rechaza las conductas deshonestas. Las hemos agrupado en tres temas: desarrollo de las actividades; información e ingreso a las instalaciones; y documentos e identidad. Selecciona cada tema para conocer las conductas no permitidas." }],
    extraAudio: T.map(function (t) { return t.a; }).concat([F]),
    hint: "Revisa los tres temas y escucha el recordatorio",
    render: function (s) {
      return head(s, "Selecciona cada tema para conocer las conductas no permitidas.") + '<div class="split c19"><div class="acc">' + T.map(function (t, k) {
        return '<div class="accit" data-t="' + k + '"' + G(0, t.cue) + '><button type="button" class="acch il" data-to="' + k + '"><b>' + t.n + "</b>" + listenState("Explorar") + '<span class="tick">' + svg("check", 15) + "</span>" + svg("chevR", 18) + '</button><div class="accb"><ul>' +
          t.li.map(function (x) { return "<li" + GI(t.a.k, x[1]) + ">" + x[0] + "</li>"; }).join("") + '</ul><button type="button" class="btn ghost sm" data-rep="' + k + '">' + svg("volHi", 14) + " Escuchar de nuevo</button></div></div>";
      }).join("") + counter(3, "temas revisados", G(0, "selecciona cada tema")) + "</div>" + foto("deshonestidad.jpg", "Colaboradores revisando documentos") + "</div>" +
        '<div class="note info big blue" data-final hidden><span class="ni">' + svg("shieldCheck", 19) + '</span><span' + GI(F.k) + ">Actúa siempre con honestidad, transparencia y buena fe.</span></div>";
    },
    wire: function (sc) {
      $$("[data-to]", sc).forEach(function (b) { b.addEventListener("click", function () { var k = +b.dataset.to; open(sc, k, S().d.indexOf(k) < 0); }); });
      $$("[data-rep]", sc).forEach(function (b) { b.addEventListener("click", function () { open(sc, +b.dataset.rep, true); }); });
    },
    enter: function (sc) {
      var o = S(); paint(sc); $("[data-final]", sc).hidden = true;
      if (o.op != null) revealItem($('[data-t="' + o.op + '"]', sc), T[o.op].a.k);
      if (o.d.length === 3) final(sc, !H(F) && audioUnlocked);
    },
    ready: function () { return H(F); }
  };
})(),

/* ---------- #20 · Anticorrupción, soborno y regalos ----------
   Aparición secuencial sincronizada con el audio. Sin fotografía.
   «Siguiente» → #22 (el caso #21 queda fuera del recorrido). */
{ id: "20", menu: "codigo", title: "Anticorrupción, soborno y regalos", prev: "09",
  narr: [{ k: "20-anticorrupcion", t: "La Empresa mantiene una política de tolerancia cero frente a cualquier acto de corrupción, soborno, fraude o conducta indebida. ¿Cómo reconocer un soborno? Puede tratarse de dinero, regalos, favores u otros beneficios ofrecidos o recibidos para influir indebidamente en una decisión u obtener una ventaja indebida. En consecuencia, queda prohibido: Ofrecer, prometer, entregar o recibir, directa o indirectamente, pagos indebidos o cualquier beneficio ilícito. Solicitar o aceptar regalos, beneficios, favores o atenciones que puedan influir indebidamente en una decisión comercial o profesional. Realizar actos que vulneren el principio de integridad. Los regalos, atenciones u otras cortesías de negocio, permitidos por la legislación vigente y las disposiciones internas aplicables, podrán aceptarse siempre que no comprometan la independencia, objetividad o imparcialidad de quien los recibe. Su recepción deberá comunicarse al Jefe Inmediato y a Gerencia General. ¿Tienes dudas o consultas? Si tienes dudas sobre ofrecer o recibir regalos, atenciones o cortesías, consulta a tu Jefe Inmediato o, según corresponda, a Gerencia General antes de actuar." }],
  render: function (s) {
    var p = [["moneyWings", "Ofrecer, prometer, entregar o recibir, directa o indirectamente, pagos indebidos o cualquier beneficio ilícito.", "ofrecer, prometer"], ["gift", "Solicitar o aceptar regalos, beneficios, favores o atenciones que puedan influir indebidamente en una decisión comercial o profesional.", "solicitar o aceptar"], ["ban", "Realizar actos que vulneren el principio de integridad.", "realizar actos"]];
    return head(s) + defpanel("ban", "La Empresa mantiene una política de <b>tolerancia cero</b> frente a cualquier acto de corrupción, soborno, fraude o conducta indebida.", { g: 0, cue: "la empresa mantiene", cls: "danger" }) +
      '<div class="bribe"' + G(0, "¿cómo reconocer") + "><b>¿Cómo reconocer un soborno?</b> Puede tratarse de dinero, regalos, favores u otros beneficios ofrecidos o recibidos para influir indebidamente en una decisión u obtener una ventaja indebida.</div>" +
      '<div' + G(0, "en consecuencia") + ">" + lbl("Está prohibido:", "no", "ban") + "</div>" +
      '<div class="grid g3">' + p.map(function (x) { return blk(x[0], x[1], { g: 0, cue: x[2], cls: "no compact" }); }).join("") + "</div>" +
      '<div class="gifts"' + G(0, "los regalos, atenciones") + '><div class="gh">' + cic("gift", 26) + "<b>Regalos, atenciones y cortesías de negocio</b></div><p>Los regalos, atenciones u otras cortesías de negocio, permitidos por la legislación vigente y las disposiciones internas aplicables, podrán aceptarse siempre que no comprometan la independencia, objetividad o imparcialidad de quien los recibe.</p>" +
      '<p class="gcom"' + G(0, "su recepción") + ">" + svg("megaphone", 15) + " Su recepción deberá comunicarse al Jefe Inmediato y a Gerencia General.</p></div>" +
      note("info", "help", "<b>¿Tienes dudas o consultas?</b> Si tienes dudas sobre ofrecer o recibir regalos, atenciones o cortesías, consulta a tu Jefe Inmediato o, según corresponda, a Gerencia General antes de actuar.", { g: 0, cue: "¿tienes dudas" });
  }
},

/* ---------- #22 · Relaciones laborales y respeto ----------
   Cuatro pilares: al seleccionar cada uno se muestra su fotografía y texto
   y se reproduce su audio. «Volver a los temas» al completar los cuatro. */
(function () {
  var PL = [
    { n: "Igualdad y no discriminación", ic: "scale", img: "rel-igualdad.jpg", tx: "Relaciones basadas en el respeto, la igualdad de oportunidades y el trato equitativo, sin discriminación por ningún motivo.", a: IA("22-1-igualdad", "Nuestras relaciones laborales se basan en el respeto, la igualdad de oportunidades y el trato equitativo. No se admite ningún acto de discriminación.") },
    { n: "Libre de acoso", ic: "hand", img: "rel-acoso.jpg", tx: "No se tolera ninguna forma de hostigamiento, acoso, violencia o maltrato.", a: IA("22-2-acoso", "No toleramos ninguna forma de hostigamiento, acoso, violencia o maltrato.") },
    { n: "Entorno respetuoso", ic: "peopleChat", img: "rel-entorno.jpg", tx: "Conducta respetuosa y profesional, también fuera de las instalaciones cuando representas a la Organización. No se tolera el abuso de autoridad.", a: IA("22-3-entorno", "Mantén una conducta respetuosa y profesional, también fuera de las instalaciones cuando representas a la Organización. Tampoco se tolera el abuso de autoridad.") },
    { n: "Ambiente seguro y saludable", ic: "shield", img: "rel-seguro.jpg", tx: "Cumple las disposiciones de seguridad y salud en el trabajo y actúa con responsabilidad para protegerte y proteger a los demás.", a: IA("22-4-seguro", "Cumple las disposiciones de seguridad y salud en el trabajo y actúa con responsabilidad para proteger tu seguridad y la de los demás.") }];
  function S() { var o = st("22"); o.d = o.d || []; o.o = o.o || []; return o; }
  function paint(sc) {
    var o = S();
    $$("[data-pl]", sc).forEach(function (c) { var k = +c.dataset.pl; c.classList.toggle("done", o.d.indexOf(k) >= 0); c.classList.toggle("open", o.o.indexOf(k) >= 0); });
    setCounter(sc, o.d.length, 4); fitScene(sc);
  }
  return { id: "22", menu: "codigo", title: "Relaciones laborales y respeto", prev: "09", next: "09", nextLabel: "Volver a los temas",
    narr: [{ k: "22-0-intro", t: "La Organización promueve relaciones laborales basadas en el respeto y un ambiente de trabajo seguro. Selecciona cada pilar para conocerlo." }],
    extraAudio: PL.map(function (p) { return p.a; }),
    hint: "Explora los cuatro pilares",
    render: function (s) {
      return head(s, "Promovemos un ambiente de trabajo respetuoso, seguro y adecuado. Selecciona cada pilar.") + '<div class="grid g4">' + PL.map(function (p, k) {
        return '<button type="button" class="flip pillar il" data-pl="' + k + '"' + G(0, "selecciona cada pilar") + '><span class="tick">' + svg("check", 15) + '</span><div class="fh"><h3>' + p.n + "</h3>" + listenState("Explorar") + '</div><div class="fb2">' + foto(p.img, p.n) + "<p>" + p.tx + "</p></div></button>";
      }).join("") + "</div>" + counter(4, "", G(0, "selecciona cada pilar"));
    },
    wire: function (sc) {
      $$("[data-pl]", sc).forEach(function (c) {
        c.addEventListener("click", function () {
          var o = S(), k = +c.dataset.pl; if (o.o.indexOf(k) < 0) o.o.push(k);
          $$("[data-pl]", sc).forEach(function (x) { x.classList.toggle("playing", x === c); }); paint(sc); save();
          playItem(PL[k].a, c, function () { c.classList.remove("playing"); if (o.d.indexOf(k) < 0) o.d.push(k); paint(sc); });
        });
      });
    },
    enter: function (sc) { paint(sc); },
    ready: function () { return S().d.length >= 4; }
  };
})(),

/* ---------- #23 · Relación con clientes, proveedores y autoridades ----------
   Resumen: tres bloques sincronizados con el audio. */
{ id: "23", menu: "codigo", title: "Relación con clientes, proveedores y autoridades", prev: "09", next: "09", nextLabel: "Volver a los temas",
  narr: [{ k: "23-relaciones", t: "Nuestras relaciones con clientes y proveedores se basan en la transparencia, el profesionalismo, la buena fe y el respeto, con negociaciones y relaciones comerciales basadas en criterios objetivos y sin prácticas que afecten la libre competencia o nuestra reputación. Con las autoridades, colaboramos de forma transparente, veraz y oportuna, brindamos la información que corresponda según la ley y no realizamos conductas que afecten la integridad de sus actuaciones. Y la Organización reafirma su compromiso de cumplir todas las obligaciones legales y regulatorias aplicables." }],
  render: function (s) {
    var c = [["handshake", "Clientes y proveedores", [["Relaciones con transparencia, profesionalismo, buena fe y respeto.", "nuestras relaciones"], ["Negociaciones y relaciones comerciales basadas en criterios objetivos.", "con negociaciones"], ["Sin prácticas indebidas que afecten la libre competencia o la reputación de la Organización.", "y sin prácticas"]]],
      ["gov", "Autoridades", [["Colaborar de forma transparente, veraz y oportuna.", "con las autoridades"], ["Brindar la información que corresponda según la ley.", "brindamos la información"], ["No realizar conductas que afecten la integridad de las actuaciones administrativas o de otra naturaleza.", "y no realizamos"]]],
      ["scroll", "Obligaciones legales", [["La Organización reafirma su compromiso de cumplir todas las obligaciones legales y regulatorias aplicables.", "y la organización reafirma"]]]];
    return head(s) + '<div class="grid g3">' + c.map(function (x) {
      return '<div class="rcard tall"' + G(0, x[2][0][1]) + '><div class="rh">' + cic(x[0], 32) + "<b>" + x[1] + '</b></div><ul class="checks">' + x[2].map(function (l) { return "<li" + G(0, l[1]) + ">" + svg("check", 14) + "<span>" + l[0] + "</span></li>"; }).join("") + "</ul></div>";
    }).join("") + "</div>";
  }
},

/* ---------- Bloque 2 · después de #23 ---------- */
blockSlide({ id: "B2", n: 2, menu: "codigo", next: "09", nextLabel: "Volver a los temas", reviewGroup: 3 }),

/* ---------- #24 · Comunicaciones responsables ----------
   Contenido original + «Ten cuidado con» (recuadro sin audio, con «Cerrar»).
   «Continuar al caso» → #25 al terminar el audio y abrir el recuadro. */
{ id: "24", menu: "codigo", title: "Comunicaciones responsables", prev: "09", next: "25", nextLabel: "Continuar al caso",
  narr: [{ k: "24-comunicaciones", t: "Nuestras comunicaciones internas y externas deben ser veraces, profesionales y coherentes con nuestros valores. Cuando informes sobre la Organización, hazlo con responsabilidad y dentro de tus funciones, también en redes sociales y medios digitales. Sin autorización expresa, nadie puede hablar en nombre de la Organización, asumir compromisos ni presentar opiniones personales como si fueran oficiales. Las comunicaciones institucionales las realizan únicamente las personas y los canales autorizados. Selecciona «Ten cuidado con» y lee las situaciones que debes evitar." }],
  hint: "Abre «Ten cuidado con» para continuar",
  render: function (s) {
    return head(s) + '<div class="split"><div><div class="grid g2">' +
      blk("chat", "Tus comunicaciones internas y externas deben ser coherentes con nuestros valores y disposiciones.", { title: "Veraces y profesionales.", g: 0, cue: "nuestras comunicaciones" }) +
      blk("phone", "Al informar sobre la Organización, sé veraz y actúa dentro de tus funciones, incluso en redes sociales y medios digitales.", { title: "Con responsabilidad, también en redes.", g: 0, cue: "cuando informes" }) +
      blk("ban", "Nadie puede declarar, asumir compromisos ni presentar opiniones personales como posiciones oficiales de la Organización.", { title: "Sin autorización, no hables en su nombre.", g: 0, cue: "sin autorización expresa", cls: "no" }) +
      blk("megaphone", "Las comunicaciones institucionales las realizan únicamente las personas y los canales autorizados.", { title: "Solo canales autorizados.", g: 0, cue: "las comunicaciones institucionales" }) +
      '</div><button type="button" class="btn warnbtn il" data-care' + G(0, "selecciona «ten cuidado") + '>' + svg("alert", 16) + " Ten cuidado con</button></div>" +
      '<figure class="media"><img src="assets/img/fotos/com-redes.jpg" alt="Persona atendiendo una llamada"></figure></div>' +
      popbox("Ten cuidado con", '<ul class="carelist"><li>Responder desde tu cuenta personal a comentarios sobre la empresa como si fueras su portavoz, sin autorización.</li><li>Publicar documentos, capturas o información no pública para explicar o defender una situación, sin autorización.</li><li>Reenviar información no verificada sobre la Organización, sus actividades o terceros vinculados.</li></ul>', "warn");
  },
  wire: function (sc) { $("[data-care]", sc).addEventListener("click", function () { st("24").tc = true; openPop(sc); tryComplete(idx); }); wirePop(sc); },
  enter: function (sc) { $("[data-pop]", sc).hidden = true; $("[data-care]", sc).classList.toggle("used", !!st("24").tc); },
  ready: function () { return !!st("24").tc; }
},

/* ---------- #25 · Comunicaciones responsables: caso (sin nota) ---------- */
realityCase({ id: "25", menu: "codigo", title: "Comunicaciones responsables", header: "Verificación de la realidad", prev: "24",
  situation: "Un cliente publica en redes sociales una queja por un despacho retrasado y <b>etiqueta a la empresa</b>. Tú conoces lo que pasó y quieres aclararlo.",
  visual: '<div class="mock post"><div class="ph"><span class="av">C</span><div><b>Cliente</b><small>hace 15 min · Público</small></div></div><p>Mi pedido debía llegar ayer y todavía no llega 😡 ¿Alguien me puede explicar qué pasa? <span class="at">@laempresa</span></p><div class="acts"><span>👍 Me gusta</span><span>💬 Comentar</span><span>↗ Compartir</span></div></div>',
  opts: ["Responder desde tu cuenta personal explicando lo que ocurrió internamente.", "Informar a tu jefe inmediato para que la respuesta se gestione por el canal autorizado.", "Responder en nombre de la empresa, porque conoces el caso.", "Publicar un comentario personal cuestionando al cliente."],
  correct: 1,
  doRight: "Solo las personas autorizadas pueden pronunciarse en nombre de la Organización. Lo que sabes es valioso: compártelo con tu jefe inmediato para que la respuesta se gestione por el canal autorizado.",
  okText: "¡Muy bien! Tu manera de actuar fue la correcta. Solo las personas autorizadas pueden pronunciarse en nombre de la Organización. Lo que sabes es valioso: compártelo con tu jefe inmediato para que la respuesta se gestione por el canal autorizado.",
  noText: "Esa no es la mejor forma de actuar. La respuesta correcta es la B. Solo las personas autorizadas pueden pronunciarse en nombre de la Organización. Lo que sabes es valioso: compártelo con tu jefe inmediato para que la respuesta se gestione por el canal autorizado." }),

/* ---------- #26 · Cumplimiento normativo ----------
   Franja azul y recordatorio ámbar a la izquierda; fotografía a la derecha. */
{ id: "26", menu: "codigo", title: "Cumplimiento normativo", prev: "09",
  narr: [{ k: "26-cumplimiento", t: "Todas las personas comprendidas en este Código deben cumplir la ley y las políticas, procedimientos y disposiciones internas de la Organización. Recuerda: desconocer el Código no te exime de responsabilidad." }],
  render: function (s) {
    return head(s) + '<div class="split even" style="align-items:center"><div class="grid">' +
      defpanel("gavel", "Cumplimos la <b>normativa legal vigente</b> y las <b>políticas, procedimientos y disposiciones internas</b> de la Organización.", { g: 0, cue: "todas las personas" }) +
      note("warn", "alert", "El desconocimiento de las disposiciones del Código <b>no exime de responsabilidad</b>.", { g: 0, cue: "recuerda", big: true }) + "</div>" +
      '<figure class="media"><img src="assets/img/fotos/cumplimiento.jpg" alt="Colaboradora revisando un procedimiento"></figure></div>';
  }
}

);
