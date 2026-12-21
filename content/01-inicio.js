"use strict";
/* ============================================================
   SECCIÓN 1 · INICIO  (pantallas #1 a #3)
   Cada pantalla: id, menu (sección), tema, title, narr (audios),
   render (HTML). Aparición sincronizada: G(audio, "frase del guion").
   ============================================================ */
SLIDES.push(

/* ---------- #1 · Portada ----------
   Sin «Autoformación», chips ni botón «Iniciar»: el audio se
   reproduce con ▶ del reproductor y se continúa con «Comenzar». */
{ id: "01", menu: "inicio", cardClass: "hero", nextLabel: "Comenzar", title: "Código de Ética y Conducta",
  narr: [{ k: "01-bienvenida", t: "Cada día tomamos decisiones que influyen en nuestra forma de trabajar y relacionarnos. En esta capacitación descubrirás cómo aplicar el Código de Ética y Conducta ante situaciones del trabajo diario de la Organización. Encontrarás ejemplos, casos y preguntas para poner en práctica lo aprendido. Para continuar, selecciona Comenzar." }],
  render: function () {
    return '<div><span class="kicker sq">Capacitación interna</span><h1 class="t sq">Código de Ética<br>y Conducta</h1><div class="tbar sq"></div>' +
      '<div class="meta sq"><span class="chip">' + svg("clock", 15) + " Duración aproximada: 45 minutos</span></div></div>" +
      '<figure class="media"><img src="assets/img/fotos/portada.jpg" alt="Equipo de trabajo de la Organización"></figure>';
  }
},

/* ---------- #2 · ¿Cómo realizar esta capacitación? ----------
   Introducción; cada bloque aparece al comenzar su audio (los anteriores siguen visibles);
   al terminar el cuarto, la franja gris con su audio. */
{ id: "02", menu: "inicio", title: "¿Cómo realizar esta capacitación?",
  narr: [{ k: "02-1-introduccion", t: "Antes de comenzar, conoce cómo se desarrolla esta capacitación." },
         { k: "02-1a-conoce", t: "Descubre cómo el Código nos orienta para tomar decisiones en el trabajo diario." },
         { k: "02-1b-explora", t: "Aprende con ejemplos y casos prácticos. Piensa cómo actuarías y descubre la explicación de cada caso. Estas actividades te ayudarán a aplicar el Código en situaciones del trabajo diario." },
         { k: "02-1c-ponlo-en-practica", t: "Durante la capacitación encontrarás tres bloques de cuatro preguntas para comprobar lo aprendido." },
         { k: "02-1d-aprende-y-avanza", t: "Aprueba cada bloque para continuar. Si lo necesitas, revisa los temas y vuelve a intentarlo. Tendrás hasta tres intentos por bloque." },
         { k: "02-2-a-tu-ritmo", t: "Avanza a tu ritmo. Puedes hacer una pausa y retomar donde te quedaste." }],
  render: function (s) {
    var st = [["bookBulb", "Conoce", "Descubre cómo el Código nos orienta para tomar decisiones en el trabajo diario."],
      ["search", "Explora", "Aprende con ejemplos y casos prácticos. Piensa cómo actuarías y descubre la explicación de cada caso."],
      ["memo2", "Ponlo en práctica", "Durante la capacitación encontrarás tres bloques de cuatro preguntas para comprobar lo aprendido."],
      ["trophy", "Aprende y avanza", "Aprueba cada bloque para continuar. Si lo necesitas, revisa los temas y vuelve a intentarlo."]];
    return head(s) + '<div class="grid g4">' + st.map(function (x, k) {
      return '<div class="stepcard cc"' + G(k + 1) + '><span class="sn">' + (k + 1) + '</span><span class="sic">' + cic(x[0], 34) + "</span><h3>" + x[1] + "</h3><p>" + x[2] + "</p></div>";
    }).join("") + "</div>" +
      '<div class="graystrip"' + G(5) + '><span class="gsi">' + cic("pause", 30) + "</span><span>Avanza a tu ritmo. Puedes hacer una pausa y retomar donde te quedaste.</span></div>";
  }
},

/* ---------- #3 · Tabla de contenido ----------
   Tres columnas: Introducción · Código de Ética y Conducta · Cierre
   (modelo en js/toc.js). Sin numeración ni «Evaluación». */
{ id: "03", menu: "inicio", title: "Tabla de contenido",
  narr: [{ k: "03-estructura", t: "La capacitación se organiza en tres partes. En la Introducción conocerás los objetivos, el alcance del Código y nuestros principios y valores. Luego revisarás los lineamientos del Código de Ética y Conducta, con ejemplos y casos prácticos. Durante este recorrido encontrarás los dos primeros bloques de «Fortalece tus conocimientos». En el Cierre conocerás cómo comunicar un posible incumplimiento, resolverás un caso práctico y completarás el tercer bloque de preguntas. Después, repasaremos las responsabilidades del colaborador y de la Organización, las consecuencias del incumplimiento y la vigencia del Código. Finalmente, accederás a los recursos de consulta y, al completar el contenido y aprobar los tres bloques, podrás descargar tu certificado." }],
  render: function (s) {
    return head(s) + '<div class="tocgrid t3" data-toc="pantalla"></div>' +
      '<div class="postn">' + note("info", "menu", "Selecciona un apartado habilitado para revisarlo. Puedes volver a esta tabla desde el botón de menú <b>☰</b>.") + "</div>";
  },
  /* Cada columna aparece al comenzar su parte del audio. */
  wire: function (sc) {
    renderToc($("[data-toc]", sc));
    var cues = { intro: "en la introducción conocerás", codigo: "luego revisarás los lineamientos", cierre: "en el cierre conocerás" };
    $$("[data-toc] .tocsec", sc).forEach(function (c) { c.setAttribute("data-g", "0"); c.setAttribute("data-cue", cues[c.dataset.sec]); });
    refreshToc();
  }
}

);
