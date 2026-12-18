// Carruseles 37-39 (18/12)
module.exports = [
  {
    id: '37_mareas_explicadas', theme: 'dawn', coverIcon: 'tide', tag: 'EL 3 CAMBIA TUS SALIDAS',
    hook: [{ t: 'CÓMO LEER' }, { t: 'LAS MAREAS', y: 1, big: 1 }, { t: 'EN 1 MINUTO' }],
    items: [
      { num: 1, title: 'Pleamar y bajamar', rows: [
        { icon: 'tide', b: 'Pleamar', s: 'El momento de marea más alta' },
        { icon: 'waves', b: 'Bajamar', s: 'El momento de marea más baja' }] },
      { num: 2, title: 'El coeficiente', rows: [
        { icon: 'coef', b: 'Coeficiente alto', s: 'Más de 70: más corriente' },
        { icon: 'calm', b: 'Coeficiente bajo', s: 'Menos de 50: agua más quieta' }] },
      { num: 3, title: 'Cuándo ir', rows: [
        { icon: 'clock', b: '2 horas antes de la pleamar', s: 'El agua sube y los peces entran' },
        { icon: 'clock', b: '1ª hora de bajada', s: 'Todavía hay movimiento' }] },
      { num: 4, title: 'La luna manda', rows: [
        { icon: 'moon', b: 'Luna llena y nueva', s: 'Mareas vivas, coeficientes altos' },
        { icon: 'calendar', b: 'Cuarto creciente y menguante', s: 'Mareas muertas, más flojas' }] },
    ],
    final: { title: '¿Las mirabas antes de ir?', text: 'Revisa la tabla de mareas de tu puerto antes de cada salida.', share: 'con quien va sin mirar la marea' },
    caption: 'Cómo leer las mareas en 1 minuto 🌊🎣 (el 3 cambia tus salidas)\n\n1️⃣ Pleamar = marea más alta · Bajamar = marea más baja\n2️⃣ Coeficiente alto (más de 70) = más corriente; bajo (menos de 50) = agua más quieta\n3️⃣ Ve las 2 horas antes de la pleamar o la 1ª hora de bajada\n4️⃣ Luna llena y nueva = mareas vivas; cuartos = mareas muertas\n\n¿Las mirabas antes de ir? 👇\n📌 Guárdalo para tu próxima salida\n👉 Sígueme para más trucos de pesca\n\n#pesca #pescaespaña #mareas #surfcasting #spinning #lubina #trucosdepesca #fishing',
  },
  {
    id: '38_errores_invierno', theme: 'day', coverIcon: 'snow', tag: 'EL 2 LO HACE CASI TODO EL MUNDO',
    hook: [{ t: 'ERRORES AL' }, { t: 'PESCAR EN INVIERNO', y: 1, big: 1 }, { t: 'QUE TE DEJAN SIN PECES' }],
    items: [
      { num: 1, title: 'Ir a la hora de siempre', rows: [
        { icon: 'clock', b: 'El agua está más fría', s: 'Los peces comen menos rato' },
        { icon: 'sunicon', b: 'Aprovecha el sol', s: 'Las horas centrales también funcionan' }] },
      { num: 2, title: 'Recoger rápido', rows: [
        { icon: 'reel', b: 'Con frío van lentos', s: 'Recoge más despacio de lo normal' },
        { icon: 'rodbend', b: 'Picadas más suaves', s: 'Atento a cualquier toque' }] },
      { num: 3, title: 'Cebo grande', rows: [
        { icon: 'worm', b: 'Cebo más pequeño', s: 'Con frío comen menos' },
        { icon: 'hook', b: 'Anzuelo acorde', s: 'Baja un número de anzuelo' }] },
      { num: 4, title: 'Ir mal abrigado', rows: [
        { icon: 'layers', b: 'Ropa por capas', s: 'Si pasas frío, te vas antes' },
        { icon: 'gloves', b: 'Guantes sin dedos', s: 'Para poder montar el cebo' }] },
    ],
    final: { title: '¿Cuál hacías tú?', text: 'En invierno se pesca, pero hay que cambiar el chip.', share: 'con quien dice que en invierno no se pesca' },
    caption: 'Errores al pescar en invierno que te dejan sin peces 🥶🎣 (el 2 lo hace casi todo el mundo)\n\n1️⃣ Ir a la hora de siempre: aprovecha también las horas de sol\n2️⃣ Recoger rápido: con frío los peces van lentos\n3️⃣ Cebo grande: usa cebo y anzuelo más pequeños\n4️⃣ Ir mal abrigado: ropa por capas y guantes sin dedos\n\n¿Cuál hacías tú? 👇\n📌 Guárdalo y envíaselo a quien dice que en invierno no se pesca\n👉 Sígueme para más trucos de pesca\n\n#pesca #pescaespaña #pescaeninvierno #surfcasting #spinning #trucosdepesca #pescador #fishing',
  },
  {
    id: '39_montar_cebo', theme: 'sunset', coverIcon: 'wormhook', tag: 'EL 3 NADIE TE LO CUENTA',
    hook: [{ t: 'ASÍ SE MONTA' }, { t: 'LA GUSANA', y: 1, big: 1 }, { t: 'PARA QUE NO TE LA ROBEN' }],
    items: [
      { num: 1, title: 'Entra por la cabeza', rows: [
        { icon: 'wormhook', b: 'Pincha por la boca', s: 'Y sube la gusana por el anzuelo' },
        { icon: 'hook', b: 'Tapa la tija', s: 'Que no se vea el metal' }] },
      { num: 2, title: 'Deja la punta fuera', rows: [
        { icon: 'hook', b: 'La punta libre', s: 'Si la tapas, no clavas' },
        { icon: 'worm', b: 'Un trozo colgando', s: 'Se mueve y llama la atención' }] },
      { num: 3, title: 'El truco del hilo', rows: [
        { icon: 'spool', b: 'Hilo elástico', s: 'Unas vueltas y no se sale' },
        { icon: 'check', b: 'Aguanta el lance', s: 'Llega entera al fondo' }] },
      { num: 4, title: 'Siempre fresca', rows: [
        { icon: 'bucket', b: 'En sitio fresco', s: 'Nunca al sol' },
        { icon: 'warning', b: 'Si está blanda, cámbiala', s: 'Una gusana mala no pesca' }] },
    ],
    final: { title: '¿Así la montabas?', text: 'Pruébalo en tu próxima salida y verás la diferencia.', share: 'con quien siempre pierde el cebo' },
    caption: 'Así se monta la gusana para que no te la roben 🪱🎣 (el 3 nadie te lo cuenta)\n\n1️⃣ Pincha por la boca y súbela por el anzuelo tapando la tija\n2️⃣ Deja la punta del anzuelo libre y un trozo colgando\n3️⃣ Unas vueltas de hilo elástico y aguanta el lance\n4️⃣ Siempre fresca: si está blanda, cámbiala\n\n¿Así la montabas? 👇\n📌 Guárdalo y envíaselo a quien siempre pierde el cebo\n👉 Sígueme para más trucos de pesca\n\n#pesca #pescaespaña #surfcasting #cebos #gusana #trucosdepesca #pescador #fishing',
  },
];
