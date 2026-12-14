"use strict";
/* ============================================================
   SECCIÓN 4 · CIERRE
   #27 (pantalla principal) ⇄ #27b «Cómo comunicar» ⇄ #27c «Buena fe,
   confidencialidad y no represalias» → #28 caso → Bloque 3 →
   #30 Conocer, comprender y cumplir → #29 Consecuencias → #33 Recursos.
   ============================================================ */
function d27(id) { return !!slideDone[sidx(id)]; }

SLIDES.push(

/* ---------- #27 · ¿Cómo comunicar un posible incumplimiento? ----------
   Introducción; dos canales (círculos) con su explicación y audio.
   Luego los apartados «Cómo comunicar» y «Buena fe…». «Continuar al caso»
   → #28 cuando ambos apartados estén completos. */
{ id: "27", menu: "cierre", title: "¿Cómo comunicar un posible incumplimiento?", dependsOn: true, next: "28", nextLabel: "Continuar al caso", noReplay: true,
  hint: "Revisa los dos apartados para continuar al caso",
  narr: [{ k: "27-1-intro", t: "Si tienes conocimiento o dudas razonables sobre un posible incumplimiento del Código, de la normativa aplicable o de las disposiciones internas, no necesitas tener certeza previa para comunicarlo. Puedes acudir a:" },
         { k: "27-2-jefe", t: "Jefe Inmediato. Para comunicar la situación y recibir orientación sobre cómo proceder." },
         { k: "27-3-otros", t: "Otros canales internos. Gestión Humana o Gerencia General, si no te sientes cómodo comunicándolo a tu Jefe Inmediato o necesitas escalar la situación. También están disponibles los demás canales internos definidos por la Organización." },
         { k: "27-4-invitacion", t: "Antes de continuar al caso, revisa los dos apartados: «Cómo comunicar» y «Buena fe, confidencialidad y no represalias». Selecciona uno para comenzar." }],
  render: function (s) {
    function ch(g, title, text, icon) { return '<div class="chan"' + G(g) + '><span class="circ"><b>' + title + "</b></span><p>" + text + "</p></div>"; }
    return head(s) + '<p class="lead"' + G(0) + ">Si tienes conocimiento o dudas razonables sobre un posible incumplimiento del Código, de la normativa aplicable o de las disposiciones internas, <b>no necesitas tener certeza previa para comunicarlo</b>. Puedes acudir a:</p>" +
      '<div class="chans">' + ch(1, "Jefe<br>Inmediato", "Para comunicar la situación y recibir orientación sobre cómo proceder.", "user") +
      ch(2, "Otros canales<br>internos", "Gestión Humana o Gerencia General, si no te sientes cómodo comunicándolo a tu Jefe Inmediato o necesitas escalar la situación. También están disponibles los demás canales internos definidos por la Organización.", "users") + "</div>" +
      '<div class="subnav"' + G(3) + '><button type="button" class="subbtn il" data-sub="27b">Cómo comunicar<span class="sbok">' + svg("check", 13) + " Completado</span>" + svg("chevR", 16) + "</button>" +
      '<button type="button" class="subbtn il" data-sub="27c">Buena fe, confidencialidad y no represalias<span class="sbok">' + svg("check", 13) + " Completado</span>" + svg("chevR", 16) + "</button></div>";
  },
  wire: function (sc) { $$("[data-sub]", sc).forEach(function (b) { b.addEventListener("click", function () { goId(b.dataset.sub); }); }); },
  enter: function (sc) { $$("[data-sub]", sc).forEach(function (b) { b.classList.toggle("done", d27(b.dataset.sub)); }); },
  ready: function () { return d27("27b") && d27("27c"); }
},

/* ---------- #27b · Cómo comunicar ---------- */
{ id: "27b", menu: "cierre", title: "Cómo comunicar", req: ["27~"], prev: "27", next: "27", nextLabel: "Volver a la pantalla principal",
  narr: [{ k: "27b-1-intro", t: "Comunica lo que conoces y distingue los hechos de tus dudas o interpretaciones." },
         { k: "27b-2-haz-lo-correcto", t: "Describe qué ocurrió y cuándo y dónde sucedió, según lo que conozcas. Distingue lo que observaste directamente de lo que te contaron o de lo que sospechas. Incluye la información o los documentos que ya tengas legítimamente disponibles. Explica qué te genera preocupación, aunque no puedas confirmar un incumplimiento." },
         { k: "27b-3-ten-cuidado", t: "Ten cuidado con esperar a tener pruebas concluyentes antes de comunicar una duda razonable; difundir rumores o compartir la situación con personas que no necesitan conocerla; presentar suposiciones como si fueran hechos comprobados; acceder a información fuera de tus autorizaciones para intentar investigar por tu cuenta." }],
  render: function (s) {
    var ok = [["Describe qué ocurrió y cuándo y dónde sucedió, según lo que conozcas.", "describe qué"], ["Distingue lo que observaste directamente de lo que te contaron o de lo que sospechas.", "distingue lo que"], ["Incluye la información o los documentos que ya tengas legítimamente disponibles.", "incluye la información"], ["Explica qué te genera preocupación, aunque no puedas confirmar un incumplimiento.", "explica qué"]];
    var no = [["Esperar a tener pruebas concluyentes antes de comunicar una duda razonable.", "esperar a tener"], ["Difundir rumores o compartir la situación con personas que no necesitan conocerla.", "difundir rumores"], ["Presentar suposiciones como si fueran hechos comprobados.", "presentar suposiciones"], ["Acceder a información fuera de tus autorizaciones para intentar investigar por tu cuenta.", "acceder a información"]];
    function col(g, cls, icon, title, list) { return '<div class="dcol ' + cls + '"' + G(g, g === 1 ? "describe qué" : "ten cuidado") + '><div class="dch">' + svg(icon, 18) + " " + title + "</div><ul>" + list.map(function (x) { return "<li" + G(g, x[1]) + ">" + x[0] + "</li>"; }).join("") + "</ul></div>"; }
    return head(s, "Comunica lo que conoces y distingue los hechos de tus dudas o interpretaciones.") + '<div class="grid g2">' + col(1, "ok", "thumb", "Haz lo correcto", ok) + col(2, "no", "alert", "Ten cuidado con", no) + "</div>";
  }
},

/* ---------- #27c · Buena fe, confidencialidad y no represalias ----------
   Si falta «Cómo comunicar», el botón indica «Revisar Cómo comunicar». */
{ id: "27c", menu: "cierre", title: "Buena fe, confidencialidad y no represalias", req: ["27~"], prev: "27",
  next: function () { return d27("27b") ? "28" : "27b"; },
  nextLabel: function () { return d27("27b") ? "Continuar al caso" : "Revisar Cómo comunicar"; },
  narr: [{ k: "27c-1-buena-fe", t: "Comunica honestamente lo que conoces o lo que razonablemente te preocupa." },
         { k: "27c-2-confidencialidad", t: "Tu consulta o reporte debe tratarse con la debida reserva." },
         { k: "27c-3-no-represalias", t: "La Organización no adoptará represalias contra quienes formulen consultas o comuniquen posibles incumplimientos de buena fe." }],
  render: function (s) {
    var b = [["com-buenafe.jpg", "Buena fe", "Comunica honestamente lo que conoces o lo que razonablemente te preocupa."], ["com-confidencialidad.jpg", "Confidencialidad", "Tu consulta o reporte debe tratarse con la debida reserva."], ["com-norepresalias.jpg", "No represalias", "La Organización no adoptará represalias contra quienes formulen consultas o comuniquen posibles incumplimientos de buena fe."]];
    return head(s) + '<div class="grid bfrows">' + b.map(function (x, k) { return '<div class="bfrow"' + G(k) + ">" + foto(x[0], x[1]) + "<div><b>" + x[1] + "</b><p>" + x[2] + "</p></div></div>"; }).join("") + "</div>";
  }
},

/* ---------- #28 · Comunicar un posible incumplimiento (caso, sin nota) ---------- */
realityCase({ id: "28", menu: "cierre", title: "Comunicar un posible incumplimiento", header: "Verificación de la realidad", req: ["27"], prev: "27",
  situation: "Al revisar un cuadro comparativo de proveedores, notas que los importes registrados no coinciden con las cotizaciones recibidas. Al consultar por la diferencia, un compañero te pide que no la menciones para que la compra siga adelante. No sabes por qué te lo pide.",
  visual: '<div class="mock ledger"><div class="cap">' + svg("list", 14) + ' Cuadro comparativo vs. cotizaciones</div><table><tr><th>Proveedor</th><th>Importe registrado</th><th>Importe cotizado</th></tr><tr><td>Proveedor A</td><td>S/ 2 500</td><td>S/ 2 500</td></tr><tr class="diff"><td>Proveedor B</td><td>S/ 3 800</td><td>S/ 3 200</td></tr><tr class="diff"><td>Proveedor C</td><td>S/ 4 200</td><td>S/ 3 600</td></tr></table></div>',
  opts: ["Esperar a tener pruebas concluyentes de un incumplimiento antes de decir algo.", "Comentarlo con otros compañeros para confirmar tus sospechas.", "Comunicar las diferencias y lo que te pidieron a tu Jefe Inmediato o a Gestión Humana, aunque desconozcas la causa.", "Confrontar directamente a tu compañero y exigirle que corrija el cuadro comparativo."],
  correct: 2,
  doRight: "Una diferencia puede deberse a un error, pero pedir que no se comunique es una señal de alerta. Comunica lo que observaste y lo que te pidieron, sin atribuir intenciones. No necesitas pruebas concluyentes para comunicar una duda razonable. Tu comunicación de buena fe se tratará con confidencialidad y sin represalias.",
  okText: "¡Muy bien! Una diferencia puede deberse a un error, pero pedir que no se comunique es una señal de alerta. Comunica lo que observaste y lo que te pidieron, sin atribuir intenciones. No necesitas pruebas concluyentes para comunicar una duda razonable. Tu comunicación de buena fe se tratará con confidencialidad y sin represalias.",
  noText: "Esa no es la mejor forma de actuar. La respuesta correcta es la C. Una diferencia puede deberse a un error, pero pedir que no se comunique es una señal de alerta. Comunica lo que observaste y lo que te pidieron, sin atribuir intenciones. No necesitas pruebas concluyentes para comunicar una duda razonable. Tu comunicación de buena fe se tratará con confidencialidad y sin represalias." }),

/* ---------- Bloque 3 · después de #28 ---------- */
blockSlide({ id: "B3", n: 3, menu: "cierre", reviewId: "27" }),

/* ---------- #30 · Conocer, comprender y cumplir el Código ---------- */
{ id: "30", menu: "cierre", title: "Conocer, comprender y cumplir el Código",
  narr: [{ k: "30-1-conocer", t: "Tú, como parte de nuestra Organización, debes: conocer el Código y comprender lo que exige." },
         { k: "30-2-cumplir", t: "Cumplir sus principios y lineamientos en tus decisiones diarias. El cumplimiento del Código forma parte de las responsabilidades de tu relación laboral." },
         { k: "30-3-organizacion", t: "La Organización debe asegurar la difusión y capacitación del Código y mantener los registros correspondientes como evidencia de su comunicación y conocimiento por parte del personal." }],
  render: function (s) {
    return head(s) + '<div class="split even c30"><div class="grid"><p class="lead" style="margin:0"' + G(0) + "><b>Tú, como parte de nuestra Organización, debes:</b></p>" +
      blk("bookBulb", "<b style=\"display:inline\">Conocer</b> el Código y <b style=\"display:inline\">comprender</b> lo que exige.", { g: 0, cue: "conocer el código", cls: "center" }) +
      blk("checkBtn", "<b style=\"display:inline\">Cumplir</b> sus principios y lineamientos en tus decisiones diarias.", { g: 1, cue: "cumplir sus principios", cls: "center" }) +
      note("info", "briefcase", "El cumplimiento del Código forma parte de las responsabilidades de tu relación laboral.", { g: 1, cue: "el cumplimiento del código" }) + "</div>" +
      '<figure class="media"><img src="assets/img/fotos/compromiso.jpg" alt="Equipo de trabajo"></figure></div>' +
      '<div class="orgstrip"' + G(2) + '><span class="osi">' + cic("building", 30) + "</span><div><b>La Organización debe:</b><p>Asegurar la difusión y capacitación del Código y mantener los registros correspondientes como evidencia de su comunicación y conocimiento por parte del personal.</p></div></div>";
  }
},

/* ---------- #29 · Consecuencias del incumplimiento y vigencia ---------- */
{ id: "29", menu: "cierre", title: "Consecuencias del incumplimiento y vigencia",
  narr: [{ k: "29-consecuencias-vigencia", t: "El incumplimiento del Código puede dar lugar a las medidas que correspondan, de acuerdo con la normativa interna y la legislación aplicable. El Código rige desde su aprobación por la Gerencia General de la Organización y es de cumplimiento obligatorio para todas las personas comprendidas en su alcance." }],
  render: function (s) {
    function big(icon, color, soft, title, text, cue) { return '<div class="bigpanel"' + G(0, cue) + ' style="background:' + soft + '"><span class="bi" style="background:' + color + '">' + svg(icon, 32) + "</span><h3>" + title + "</h3><p>" + text + "</p></div>"; }
    return head(s) + '<div class="grid g2">' +
      big("alert", "var(--warn)", "var(--warn-soft)", "Consecuencias", "El incumplimiento de las disposiciones del Código puede dar lugar a las medidas que correspondan, de conformidad con la normativa interna de la Organización y la legislación aplicable.", "el incumplimiento") +
      big("calcheck", "var(--teal)", "var(--theme-soft)", "Vigencia", "El Código rige desde su aprobación por la Gerencia General de la Organización y es de cumplimiento obligatorio para todas las personas comprendidas en su alcance.", "el código rige") + "</div>";
  }
},

/* ---------- #32C · Constancia de compromiso ----------
   Sin audio. El participante marca el compromiso para continuar al certificado.
   La marca se guarda solo en el avance del curso (suspend_data): al volver
   aparece ya marcada. No se envía a ningún otro sistema. */
{ id: "32C", menu: "cierre", title: "Constancia de compromiso",
  hint: "Marca la casilla de compromiso para continuar",
  render: function (s) {
    return head(s) + '<div class="cmpcard"><div class="cmphead"><span class="cmpi">' + cic("shieldCheck", 30) + '</span><div><b>Código de Ética y Conducta</b><span>Compromiso de cumplimiento</span></div></div>' +
      '<div class="cmpbody"><p class="cmpintro">Antes de recibir tu certificado, revisa el Código cuando lo necesites y confirma tu compromiso.</p>' +
      '<a class="reslink cmpdoc" data-doc target="_blank" rel="noopener"><span class="ic cc">' + cic("book", 26) + "</span><span>Consultar documento oficial para lectura<small>Documento oficial</small></span><span class=\"go\">" + svg("arrowR", 18) + "</span></a>" +
      '<label class="cmpcheck"><input type="checkbox" data-cmp><span class="box">' + svg("check", 16) + '</span><span class="txt">Confirmo mi compromiso de cumplir las disposiciones del Código de Ética y Conducta vigente.</span></label>' +
      '<p class="cmpok" data-cmpok>' + svg("shieldCheck", 17) + ' Compromiso registrado. Ya puedes continuar al certificado.</p></div></div>';
  },
  wire: function (sc, s) {
    wireDocumentLink($("[data-doc]", sc));
    var c = $("[data-cmp]", sc);
    c.addEventListener("change", function () {
      if (!c.checked) return;
      st("32C").ok = 1; c.disabled = true; sc.classList.add("cmpdone");
      save(); tryComplete(idx); refreshNav();
    });
  },
  enter: function (sc) { var on = !!st("32C").ok, c = $("[data-cmp]", sc); c.checked = on; c.disabled = on; sc.classList.toggle("cmpdone", on); },
  ready: function () { return !!st("32C").ok; }
},

/* ---------- #33 · Recursos y certificado ----------
   Se muestran los bloques y, tras un segundo, inicia el audio.
   Al terminar: «Descargar certificado» y «Finalizar capacitación».
   El certificado lo genera Chamilo (Mis certificados). */
{ id: "33", menu: "cierre", title: "Recursos y certificado", last: true, narrDelay: 1000,
  narr: [{ k: "33-cierre", t: "¡Felicitaciones! Has finalizado la capacitación sobre el Código de Ética y Conducta. Consulta el Código cuando necesites revisar sus disposiciones. Para recibir orientación o comunicar una situación, puedes acudir a tu jefe inmediato, a Gestión Humana o a Gerencia General. Ya puedes descargar tu certificado." }],
  render: function (s) {
    return head(s) + '<div class="resgrid stagger"><div class="grid">' + lbl("Recursos de consulta", "", "book") +
      '<a class="reslink" data-doc target="_blank" rel="noopener"><span class="ic cc">' + cic("book", 30) + "</span><span>" + COURSE.documento.nombre + "<small>Documento oficial</small></span><span class=\"go\">" + svg("arrowR", 18) + "</span></a>" +
      '<div class="reslink"><span class="ic cc">' + cic("peopleChat", 30) + "</span><span>Orientación y comunicaciones<small>Puedes acudir a tu jefe inmediato, a Gestión Humana o a Gerencia General.</small></span></div></div>" +
      '<div class="certcard"><span class="cic">' + svg("award", 38) + '</span><h3>Tu certificado</h3><p data-certtxt></p><button type="button" class="btn good" data-cert disabled>' + svg("printer", 16) + " Descargar certificado</button>" +
      '<button type="button" class="btn ghost" data-finish disabled>' + svg("exit", 16) + " Finalizar capacitación</button></div></div>";
  },
  wire: function (sc) {
    $("[data-cert]", sc).addEventListener("click", function () { if (this.disabled) return; saveNow(); window.open(certUrl(), "_blank"); });
    $("[data-finish]", sc).addEventListener("click", finishCourse);
    wireDocumentLink($("[data-doc]", sc));
  },
  enter: function (sc) { paintCert(sc); },
  afterNarr: function (sc) { paintCert(sc); }
}

);
