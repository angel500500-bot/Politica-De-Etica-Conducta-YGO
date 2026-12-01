"use strict";
/* ============================================================
   BANCO DE PREGUNTAS · «Fortalece tus conocimientos»
   Tres bloques de cuatro preguntas, selección única, mismo valor
   (5 puntos c/u, nota sobre 20). Orden fijo.
   c = índice de la alternativa correcta (0 = A … 3 = D).
   USO INTERNO DE SISTEMAS: el participante solo ve el resultado
   del bloque, nunca la respuesta correcta ni explicaciones.
   El número de pregunta (1-12) se usa en el identificador de
   Chamilo: B{bloque}_I{intento}_P{número de dos dígitos}.
   ============================================================ */
var BANK = {
  /* BLOQUE 1 — después de #17 */
  1: [
    { q: "Ante un posible conflicto de intereses, ¿qué debes hacer?", c: 1, o: [
      "Resolverlo por tu cuenta, sin informar, si consideras que puedes mantener tu objetividad.",
      "Comunicarlo oportunamente y abstenerte de intervenir en la decisión relacionada con el posible conflicto.",
      "Informarlo únicamente si el conflicto llega a concretarse.",
      "Continuar participando mientras ninguna otra persona cuestione tu intervención."] },
    { q: "Sobre la información confidencial, es correcto afirmar que:", c: 2, o: [
      "Puede compartirse con familiares si no se publica.",
      "La obligación de confidencialidad termina al finalizar la relación laboral.",
      "La obligación de confidencialidad continúa incluso después de terminar la relación laboral o contractual.",
      "Solo comprende la información financiera."] },
    { q: "Te piden confirmar en un registro de trabajo que una actividad está terminada, aunque sabes que todavía falta completarla. ¿Qué debes hacer?", c: 2, o: [
      "Confirmarla si está previsto terminarla ese mismo día.",
      "Confirmarla y corregir el registro después, si fuera necesario.",
      "Registrar el estado real de la actividad, sin dar por realizado lo que está pendiente.",
      "Confirmarla si quien te lo pide acepta asumir la responsabilidad."] },
    { q: "Necesitas utilizar un vehículo de la Organización para trasladar muebles de tu casa y no sabes si ese uso está permitido. ¿Cómo debes actuar?", c: 3, o: [
      "Utilizarlo si está disponible y no interfiere con las actividades de trabajo.",
      "Pedirle las llaves a un compañero, sin consultar las reglas aplicables.",
      "Utilizarlo y comunicarlo después, siempre que lo devuelvas en buen estado.",
      "Consultar las disposiciones aplicables y obtener la autorización correspondiente antes de utilizarlo."] }
  ],
  /* BLOQUE 2 — después de #23 */
  2: [
    { q: "Un compañero que está fuera de la oficina te escribe para pedirte que firmes un documento con su nombre porque el trámite es urgente. ¿Qué debes hacer?", c: 1, o: [
      "Firmar con su nombre y adjuntar el mensaje en el que te lo pidió.",
      "Consultar quién está autorizado para gestionar y firmar el documento, sin firmar con el nombre de tu compañero.",
      "Firmar con su nombre y pedirle que confirme el documento cuando regrese.",
      "Firmar con su nombre si antes verificas que la información del documento es correcta."] },
    { q: "Durante una reunión, dos compañeros discrepan sobre cómo realizar una tarea. ¿Cuál de estas actuaciones es coherente con el Código?", c: 1, o: [
      "Aceptar la propuesta de quien tiene más experiencia, sin plantear las observaciones, para evitar una discusión.",
      "Explicar el desacuerdo con argumentos relacionados con el trabajo, escuchar y mantener un trato respetuoso.",
      "Insistir en la propia propuesta sin escuchar la explicación del compañero, porque se tiene experiencia en esa tarea.",
      "Pedir que se vote de inmediato, sin escuchar los argumentos, para terminar el desacuerdo."] },
    { q: "Para terminar una tarea urgente, un compañero propone omitir una medida prevista en los procedimientos de salud y seguridad en el trabajo —SST—. Señala que tiene experiencia y nunca ha ocurrido un accidente. ¿Qué debes hacer?", c: 2, o: [
      "Omitir la medida y dejar constancia de que la tarea era urgente.",
      "Continuar si el compañero acepta asumir la responsabilidad.",
      "Cumplir la medida y comunicar la dificultad para coordinar una forma segura de realizar la tarea.",
      "Sustituirla por una precaución acordada entre los compañeros, aunque no esté prevista en el procedimiento."] },
    { q: "Al atender a un cliente, proveedor o autoridad, te solicitan información relacionada con tus funciones. ¿Cómo debes actuar?", c: 0, o: [
      "Proporcionar información veraz y derivar lo que no me corresponda atender a la persona autorizada.",
      "Entregar toda la información disponible para demostrar transparencia, aunque exceda mis autorizaciones.",
      "Dar una respuesta aproximada para atender rápidamente y verificarla después.",
      "Negarme a proporcionar cualquier información, incluso aquella que estoy autorizado a brindar."] }
  ],
  /* BLOQUE 3 — después de #28 */
  3: [
    { q: "¿Quién puede pronunciarse en nombre de la Organización ante medios de comunicación u otros terceros?", c: 3, o: [
      "Cualquier colaborador que conozca el tema.",
      "Cualquier jefe de área.",
      "Cualquier persona, desde sus redes sociales personales.",
      "Solo las personas expresamente autorizadas, a través de los canales autorizados."] },
    { q: "Si tienes una duda razonable sobre un posible incumplimiento del Código, ¿qué corresponde hacer?", c: 1, o: [
      "Esperar a tener certeza antes de informar.",
      "Comunicarlo por los canales internos, aun sin certeza previa.",
      "Comentarlo con tus compañeros.",
      "No hacer nada si no te afecta directamente."] },
    { q: "Un colaborador comunica de buena fe un posible incumplimiento. Después de revisarlo, no se confirma que haya ocurrido una falta. ¿Qué establece el Código sobre las represalias?", c: 2, o: [
      "La protección frente a represalias depende de que el colaborador haya presentado pruebas documentales.",
      "La protección frente a represalias se aplica únicamente cuando se confirma el incumplimiento comunicado.",
      "No se adoptarán represalias por haber comunicado de buena fe, aunque el posible incumplimiento no se confirme.",
      "La protección frente a represalias se aplica únicamente si la comunicación se realizó de forma anónima."] },
    { q: "Un colaborador incumple una disposición del Código y señala que desconocía su contenido. Según el Código, ¿qué corresponde considerar?", c: 2, o: [
      "El desconocimiento lo exime de responsabilidad si es la primera vez que ocurre.",
      "Solo existe responsabilidad si un superior le explicó personalmente esa disposición.",
      "El desconocimiento del Código no lo exime de responsabilidad.",
      "La responsabilidad depende únicamente de que el incumplimiento haya causado una pérdida económica."] }
  ]
};
