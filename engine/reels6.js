// Tanda 6: básicos útiles y buenas prácticas (18-21 nov)
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const H = ' #pesca #pescaespaña';
const REELS6 = [
  { id: '46_talla_minima', theme: 'day',
    script: '¿Sabes medir bien un pez? En el mar, la talla mínima se mide del extremo de la boca hasta el final de la aleta de la cola. Uno: lleva siempre una regla o una cinta métrica. Dos: mide el pez recto, sin estirarlo. Tres: si no llega a la talla, devuélvelo al agua enseguida. Pescar peces por debajo de la talla es infracción y te puede costar una multa. Sígueme para más.',
    segs: [
      { at: '¿Sabes medir', kind: 'hook', lines: ['¿SABES', 'MEDIR', 'UN PEZ?'], badge: 'TALLA MÍNIMA', icon: 'ruler' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'LLEVA REGLA', icon: 'ruler', sub: 'De la boca al final de la cola' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'RECTO, SIN ESTIRAR', icon: 'ruler', sub: 'Mide con cuidado' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SI NO LLEGA, AL AGUA', icon: 'warning', sub: 'Por debajo es infracción' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Sabes medir bien un pez? 📏🐟\n📌 Guárdalo para tu próxima salida\n\nEn el mar, la talla se mide del extremo de la boca al final de la aleta de la cola.\n\n1️⃣ Lleva siempre regla o cinta métrica.\n2️⃣ Mide el pez recto, sin estirarlo.\n3️⃣ Si no llega, devuélvelo al agua enseguida.\n\n⚠️ Quedarte peces por debajo de la talla es infracción. Consulta las tallas de tu comunidad.\n\n💬 ¿Llevas regla en la caja? 👇' + CTA + '#pesca #pescaespaña #tallaminima #pescaresponsable #pescaenelmar #surfcasting #consejosdepesca #normativa #fishing #topfishingtips' },

  { id: '47_devolver_pez', theme: 'river',
    script: 'Si vas a devolver un pez, hazlo bien para que sobreviva. Uno: mójate las manos antes de tocarlo, para no dañar su capa de mucosa. Dos: no le toques las branquias. Tres: tenlo fuera del agua el menor tiempo posible, y usa alicates para quitar el anzuelo rápido. Cuatro: sujétalo dentro del agua hasta que se vaya nadando él solo. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['CÓMO', 'DEVOLVER', 'UN PEZ'], badge: 'PARA QUE SOBREVIVA', icon: 'barbo', args: [''] },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MANOS MOJADAS', icon: 'tide', sub: 'Protege su mucosa' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'NO TOQUES LAS BRANQUIAS', icon: 'warning', sub: 'Son muy delicadas' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'RÁPIDO', icon: 'pliers', args: ['ALICATES'], sub: 'Poco tiempo fuera del agua' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'QUE SE VAYA SOLO', icon: 'net', sub: 'Sujétalo dentro del agua' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Cómo devolver un pez para que sobreviva 🐟💧\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Mójate las manos antes de tocarlo: protege su mucosa.\n2️⃣ No le toques las branquias.\n3️⃣ El menor tiempo posible fuera del agua; alicates para desanzuelar rápido.\n4️⃣ Sujétalo dentro del agua hasta que se vaya nadando solo.\n\n⚠️ Ojo: las especies exóticas invasoras no siempre se pueden devolver. Consulta la normativa de tu comunidad.\n\n💬 ¿Practicas captura y suelta? 👇' + CTA + '#pesca #pescaespaña #capturaysuelta #catchandrelease #pescaresponsable #pescaderio #consejosdepesca #spinning #fishing #topfishingtips' },

  { id: '48_horas_surfcasting', theme: 'sunset',
    script: '¿A qué hora se pesca mejor en surfcasting? Uno: al amanecer y al anochecer, con poca luz, muchos peces se acercan a la orilla a comer. Dos: la noche suele ser muy buena en playa. Tres: fíjate en la marea. Los momentos en que el agua se mueve suelen dar más picadas que la marea parada. Y antes de salir, mira el estado del mar. Sígueme para más.',
    segs: [
      { at: '¿A qué', kind: 'hook', lines: ['¿A QUÉ HORA', 'SE PESCA MEJOR', 'EN SURFCASTING?'], badge: 'LAS HORAS BUENAS', icon: 'dorada' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'AMANECER Y ANOCHECER', icon: 'sun', sub: 'Poca luz, peces cerca' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'DE NOCHE', icon: 'lamp', sub: 'Muy buena en playa' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AGUA EN MOVIMIENTO', icon: 'tide', sub: 'Mejor que la marea parada' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿A qué hora se pesca mejor en surfcasting? 🌅🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Amanecer y anochecer: con poca luz muchos peces se acercan a comer.\n2️⃣ De noche: suele ser muy buena en playa.\n3️⃣ Marea: cuando el agua se mueve suele haber más picadas que con la marea parada.\n\n⚠️ Mira el estado del mar antes de salir y revisa la normativa de tu comunidad.\n\n💬 ¿Tu hora favorita? 👇' + CTA + '#pesca #pescaespaña #surfcasting #pescadesdeplaya #mareas #pescanocturna #pescaenelmar #consejosdepesca #fishing #topfishingtips' },

  { id: '49_leer_rio', theme: 'river',
    script: '¿Dónde están los peces en un río? Uno: en los remansos, donde el agua corre más despacio y no gastan energía. Dos: detrás de piedras grandes, que les protegen de la corriente. Tres: bajo la sombra de árboles y en orillas con vegetación. Cuatro: donde se juntan dos corrientes, porque el agua trae comida. Sígueme para más trucos.',
    segs: [
      { at: '¿Dónde están', kind: 'hook', lines: ['¿DÓNDE', 'ESTÁN LOS PECES', 'EN UN RÍO?'], badge: 'APRENDE A LEER EL RÍO', icon: 'barbo', args: [''] },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'REMANSOS', icon: 'structure', sub: 'Agua más lenta' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'DETRÁS DE PIEDRAS', icon: 'structure', sub: 'Refugio de la corriente' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SOMBRA Y VEGETACIÓN', icon: 'sun', args: [], sub: 'Orillas con árboles' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'UNIÓN DE CORRIENTES', icon: 'follow', sub: 'El agua trae comida' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Dónde están los peces en un río? 🏞️🐟\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Remansos: el agua corre más despacio.\n2️⃣ Detrás de piedras grandes: refugio de la corriente.\n3️⃣ Sombra de árboles y orillas con vegetación.\n4️⃣ Donde se juntan dos corrientes: el agua trae comida.\n\n⚠️ Licencia en regla y revisa vedas y tramos de tu comunidad.\n\n💬 ¿Cuál es tu sitio favorito del río? 👇' + CTA + '#pesca #pescaespaña #pescaderio #leerelrio #spinning #barbo #consejosdepesca #trucosdepesca #fishing #topfishingtips' },

  { id: '50_freno_carrete', theme: 'dawn',
    script: 'Cómo ajustar el freno del carrete. Uno: una referencia habitual es dejarlo en torno a un tercio de la resistencia del hilo. Dos: compruébalo tirando del hilo con la mano. Tiene que salir con fuerza, pero sin romperse. Tres: si notas que el pez es grande, no lo aprietes en plena pelea, deja que trabaje la caña. Cuatro: al terminar, afloja el freno para guardar el carrete. Sígueme para más.',
    segs: [
      { at: 'Cómo ajustar', kind: 'hook', lines: ['CÓMO', 'AJUSTAR', 'EL FRENO'], badge: 'DEL CARRETE', icon: 'rodbend' },
      { at: 'Uno:', kind: 'tip', n: '1', title: '≈ 1/3 DEL HILO', icon: 'rodbend', sub: 'Referencia habitual' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'PRUÉBALO A MANO', icon: 'leader', args: [''], sub: 'Que salga con fuerza' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'DEJA TRABAJAR LA CAÑA', icon: 'rodbend', sub: 'No aprietes en la pelea' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'AFLÓJALO AL GUARDAR', icon: 'knot', args: [''], sub: 'Cuida el carrete' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Cómo ajustar el freno del carrete 🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Referencia habitual: en torno a un tercio de la resistencia del hilo.\n2️⃣ Pruébalo tirando del hilo con la mano: que salga con fuerza, sin romperse.\n3️⃣ Con un pez grande no lo aprietes en plena pelea: deja que trabaje la caña.\n4️⃣ Al terminar, afloja el freno para guardar el carrete.\n\n💬 ¿Freno duro o suave? 👇' + CTA + '#pesca #pescaespaña #carrete #freno #spinning #surfcasting #pescaprincipiantes #consejosdepesca #fishing #topfishingtips' },

  { id: '51_lance_seguro', theme: 'day',
    script: 'Antes de lanzar, piensa en esto. Uno: mira siempre detrás de ti. Un anzuelo en el aire puede hacer mucho daño. Dos: no lances si hay gente cerca, bañistas o paseantes. Tres: usa gafas de sol, también protegen los ojos de un plomo o un anzuelo. Cuatro: revisa que el hilo no esté enganchado en la puntera antes del lance. Sígueme para más.',
    segs: [
      { at: 'Antes de', kind: 'hook', lines: ['ANTES', 'DE LANZAR', 'PIENSA EN ESTO'], badge: 'SEGURIDAD', icon: 'warning' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MIRA ATRÁS', icon: 'warning', sub: 'Un anzuelo hace mucho daño' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'SIN GENTE CERCA', icon: 'beach', args: [''], sub: 'Bañistas y paseantes' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'GAFAS DE SOL', icon: 'sun', sub: 'Protegen tus ojos' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'REVISA LA PUNTERA', icon: 'rodbend', sub: 'Hilo sin enganches' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Antes de lanzar, piensa en esto ⚠️🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Mira siempre detrás de ti.\n2️⃣ No lances con gente cerca: bañistas y paseantes.\n3️⃣ Usa gafas de sol: también protegen de plomos y anzuelos.\n4️⃣ Revisa que el hilo no esté enganchado en la puntera.\n\n💬 ¿Alguna vez te has llevado un susto? 👇' + CTA + '#pesca #pescaespaña #seguridad #surfcasting #spinning #pescaprincipiantes #consejosdepesca #pescadesdeplaya #fishing #topfishingtips' },

  { id: '52_cebos_mar', theme: 'sunset',
    script: 'Los cebos naturales más usados en el mar. Uno: las gusanas, como el coreano o la americana. Valen para muchas especies de playa. Dos: el mejillón, muy bueno para sargos y doradas. Tres: el cangrejo, un clásico para la dorada. Cuatro: la sardina, que deja mucho olor en el agua. Y cambia el cebo a menudo, que pierde olor. Sígueme para más.',
    segs: [
      { at: 'Los cebos', kind: 'hook', lines: ['LOS CEBOS', 'NATURALES', 'DEL MAR'], badge: 'LOS MÁS USADOS', icon: 'baits' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'GUSANAS', icon: 'worm', sub: 'Coreano · americana' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'MEJILLÓN', icon: 'mussel', sub: 'Sargos y doradas' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CANGREJO', icon: 'crab', sub: 'Clásico para la dorada' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'SARDINA', icon: 'baits', sub: 'Mucho olor en el agua' },
      { at: 'Y cambia', kind: 'tip', n: '+', title: 'CAMBIA EL CEBO', icon: 'foam', sub: 'Pierde olor' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Los cebos naturales más usados en el mar 🪱🦀\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Gusanas (coreano, americana): valen para muchas especies de playa.\n2️⃣ Mejillón: muy bueno para sargos y doradas.\n3️⃣ Cangrejo: un clásico para la dorada.\n4️⃣ Sardina: deja mucho olor en el agua.\n➕ Cambia el cebo a menudo: pierde olor.\n\n💬 ¿Tu cebo estrella? 👇' + CTA + '#pesca #pescaespaña #cebos #surfcasting #gusana #dorada #sargo #pescaenelmar #fishing #topfishingtips' },

  { id: '53_conservar_cebo', theme: 'day',
    script: 'Cómo conservar el cebo vivo para que te dure. Uno: guárdalo en un sitio fresco y a la sombra, nunca al sol. Dos: la gusana, en su caja con algas o serrín húmedo de agua de mar. Tres: nunca la mojes con agua dulce, porque se muere. Cuatro: lleva una nevera pequeña a la playa, sobre todo en verano. Sígueme para más.',
    segs: [
      { at: 'Cómo conservar', kind: 'hook', lines: ['CÓMO', 'CONSERVAR', 'EL CEBO VIVO'], badge: 'QUE TE DURE', icon: 'worm' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'FRESCO Y A LA SOMBRA', icon: 'thermo', args: [], sub: 'Nunca al sol' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'EN SU CAJA', icon: 'worm', sub: 'Con algas o serrín' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SIN AGUA DULCE', icon: 'warning', sub: 'Se muere' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'NEVERA PEQUEÑA', icon: 'thermo', sub: 'Sobre todo en verano' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Cómo conservar el cebo vivo para que te dure 🪱❄️\n📌 Guárdalo para tu próxima salida\n\n1️⃣ En un sitio fresco y a la sombra, nunca al sol.\n2️⃣ La gusana, en su caja con algas o serrín húmedo de agua de mar.\n3️⃣ Nunca la mojes con agua dulce.\n4️⃣ Lleva una nevera pequeña, sobre todo en verano.\n\n💬 ¿Cómo lo guardas tú? 👇' + CTA + '#pesca #pescaespaña #cebovivo #gusana #surfcasting #trucosdepesca #consejosdepesca #pescaenelmar #fishing #topfishingtips' },

  { id: '54_pesca_nocturna', theme: 'night',
    script: 'Si vas a pescar de noche, ten en cuenta esto. Uno: lleva frontal y pilas de repuesto. Dos: conoce el sitio de día antes de ir de noche. Tres: mejor ve acompañado y avisa a alguien de dónde estás. Cuatro: en rocas y espigones, calzado que agarre y mucho cuidado con la ola. Y comprueba si tu comunidad tiene normas para la pesca nocturna. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['PESCAR', 'DE NOCHE', 'CON SEGURIDAD'], badge: 'TEN EN CUENTA ESTO', icon: 'lamp' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'FRONTAL + PILAS', icon: 'lamp', sub: 'Siempre de repuesto' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CONOCE EL SITIO', icon: 'sun', sub: 'Visítalo antes de día' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'VE ACOMPAÑADO', icon: 'warning', sub: 'Avisa de dónde estás' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'CALZADO QUE AGARRE', icon: 'vest', sub: 'Cuidado con la ola' },
      { at: 'Y comprueba', kind: 'tip', n: '!', title: 'NORMATIVA', icon: 'license', args: ['NORMATIVA', 'DE TU COMUNIDAD'], sub: 'Algunas tienen normas nocturnas' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Pescar de noche con seguridad 🌙🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Frontal y pilas de repuesto.\n2️⃣ Conoce el sitio de día antes de ir de noche.\n3️⃣ Mejor acompañado, y avisa a alguien de dónde estás.\n4️⃣ En rocas y espigones: calzado que agarre y cuidado con la ola.\n\n⚠️ Comprueba si tu comunidad tiene normas específicas para la pesca nocturna.\n\n💬 ¿Pescas de noche? 👇' + CTA + '#pesca #pescaespaña #pescanocturna #seguridad #surfcasting #calamar #pescaenelmar #consejosdepesca #fishing #topfishingtips' },

  { id: '55_numeracion_anzuelos', theme: 'day',
    script: '¿Qué significa el número del anzuelo? Uno: en los números normales, cuanto más alto el número, más pequeño es el anzuelo. Un número diez es más pequeño que un número dos. Dos: a partir de ahí aparecen los números con barra cero, y ahí es al revés: un tres barra cero es más grande que un uno barra cero. Tres: elige el tamaño según la boca del pez que buscas. Sígueme para más.',
    segs: [
      { at: '¿Qué significa', kind: 'hook', lines: ['¿QUÉ SIGNIFICA', 'EL NÚMERO', 'DEL ANZUELO?'], badge: 'QUE NO TE LÍEN', icon: 'oldhook', args: [''] },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'Nº ALTO = PEQUEÑO', icon: 'oldhook', args: ['Nº 10 < Nº 2'], sub: 'En los números normales' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CON /0, AL REVÉS', icon: 'oldhook', args: ['3/0 > 1/0'], sub: 'Más alto = más grande' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SEGÚN LA BOCA', icon: 'dorada', sub: 'Del pez que buscas' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Qué significa el número del anzuelo? 🪝\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Números normales: cuanto más alto, más pequeño. Un nº 10 es más pequeño que un nº 2.\n2️⃣ Números con /0: al revés. Un 3/0 es más grande que un 1/0.\n3️⃣ Elige el tamaño según la boca del pez que buscas.\n\n💬 ¿Qué número usas más? 👇' + CTA + '#pesca #pescaespaña #anzuelos #montajes #pescaprincipiantes #surfcasting #consejosdepesca #trucosdepesca #fishing #topfishingtips' },

  { id: '56_recoge_sedal', theme: 'dawn',
    script: 'Nunca dejes hilo de pesca en el agua ni en la orilla. Uno: el sedal de nailon tarda cientos de años en degradarse. Dos: aves, tortugas y peces se enredan en él y pueden morir. Tres: corta los restos en trozos pequeños y llévatelos en una bolsa. Cuatro: si ves hilo abandonado, recógelo tú también. Así cuidamos nuestros sitios de pesca. Sígueme para más.',
    segs: [
      { at: 'Nunca dejes', kind: 'hook', lines: ['NUNCA DEJES', 'HILO EN', 'EL AGUA'], badge: 'CUIDA TU ZONA', icon: 'warning' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CIENTOS DE AÑOS', icon: 'calendar', args: [], sub: 'Lo que tarda el nailon' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'ATRAPA ANIMALES', icon: 'warning', sub: 'Aves, tortugas y peces' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'A LA BOLSA', icon: 'knot', args: [''], sub: 'Córtalo y llévatelo' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'RECOGE EL QUE VEAS', icon: 'net', sub: 'Cuidamos nuestros sitios' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Nunca dejes hilo de pesca en el agua ni en la orilla 🚯🎣\n📌 Guárdalo y compártelo\n\n1️⃣ El nailon tarda cientos de años en degradarse.\n2️⃣ Aves, tortugas y peces se enredan y pueden morir.\n3️⃣ Corta los restos en trozos pequeños y llévatelos en una bolsa.\n4️⃣ Si ves hilo abandonado, recógelo tú también.\n\n💬 ¿Recoges lo que ves? 👇' + CTA + '#pesca #pescaespaña #pescaresponsable #medioambiente #naturaleza #pescaderio #surfcasting #consejosdepesca #fishing #topfishingtips' },

  { id: '57_pesca_boya', theme: 'river',
    script: 'Pesca con boya: lo básico. Uno: la boya te avisa de la picada y mantiene el cebo a la profundidad que quieras. Dos: plomea la boya para que quede casi hundida, solo con la punta fuera. Así nota mejor las picadas. Tres: ajusta la profundidad hasta que el cebo quede cerca del fondo o a media agua, según el pez. Cuatro: cuando la boya se hunda, clava con un tirón firme. Sígueme para más.',
    segs: [
      { at: 'Pesca con', kind: 'hook', lines: ['PESCA', 'CON BOYA', 'LO BÁSICO'], badge: 'PARA EMPEZAR', icon: 'float' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'AVISA DE LA PICADA', icon: 'float', sub: 'Y marca la profundidad' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'BIEN PLOMEADA', icon: 'float', sub: 'Solo la punta fuera' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AJUSTA EL FONDO', icon: 'ruler', args: [''], sub: 'Fondo o media agua' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'SE HUNDE: CLAVA', icon: 'rodbend', sub: 'Tirón firme' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Pesca con boya: lo básico 🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ La boya avisa de la picada y mantiene el cebo a la profundidad que quieras.\n2️⃣ Plomeala para que quede casi hundida, solo con la punta fuera.\n3️⃣ Ajusta la profundidad: cerca del fondo o a media agua según el pez.\n4️⃣ Cuando se hunda, clava con un tirón firme.\n\n⚠️ Licencia en regla y revisa la normativa de tu zona.\n\n💬 ¿Boya o fondo? 👇' + CTA + '#pesca #pescaespaña #pescaconboya #pescaderio #carpa #pescaprincipiantes #consejosdepesca #trucosdepesca #fishing #topfishingtips' }
];
if (typeof module !== 'undefined') module.exports = { REELS6 };
