// Tanda 7 (diciembre): invierno, Navidad, básicos
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS7 = [
  { id: '58_regalos_navidad', theme: 'sunset',
    script: '¿No sabes qué regalar a un pescador esta Navidad? Uno: una linterna frontal, imprescindible para pescar de noche con las manos libres. Dos: unos alicates de pesca, para quitar el anzuelo rápido y sin dañar al pez. Tres: una caja para organizar los señuelos. Y cuatro: unos guantes de neopreno para el frío. Regalos útiles que de verdad va a usar. Sígueme para más.',
    segs: [
      { at: '¿No sabes', kind: 'hook', lines: ['¿QUÉ LE', 'REGALO', 'A UN PESCADOR?'], badge: 'IDEAS PARA NAVIDAD', icon: 'gift' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'LINTERNA FRONTAL', icon: 'headlamp', sub: 'Manos libres de noche' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'ALICATES DE PESCA', icon: 'pliers', sub: 'El anzuelo fuera en segundos' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CAJA DE SEÑUELOS', icon: 'tackle', sub: 'Todo ordenado y a mano' },
      { at: 'cuatro:', kind: 'tip', n: '4', title: 'GUANTES DE NEOPRENO', icon: 'gloves', sub: 'Para las mañanas de frío' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Qué le regalo a un pescador esta Navidad? 🎁🎣\n📌 Guárdalo (o mándaselo a quien te tenga que regalar 😉)\n\n1️⃣ Linterna frontal: para pescar de noche con las manos libres.\n2️⃣ Alicates de pesca: el anzuelo fuera rápido y sin dañar al pez.\n3️⃣ Caja para organizar los señuelos.\n4️⃣ Guantes de neopreno para el frío.\n\nRegalos útiles que de verdad va a usar.\n\n💬 ¿Qué te gustaría que te regalaran a ti? 👇' + CTA + '#pesca #pescaespaña #regalosnavidad #regalospescador #navidad #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '59_ropa_capas', theme: 'dawn',
    script: 'Si pescas en invierno, vístete por capas. Uno: una capa interior térmica que saque el sudor, de lana merino o sintética, nunca de algodón. Dos: una capa intermedia de forro polar que guarde el calor. Tres: una chaqueta exterior impermeable y cortavientos. Y no olvides gorro y guantes: las manos y las orejas son lo primero que se enfría. Sígueme para más.',
    segs: [
      { at: 'Si pescas', kind: 'hook', lines: ['PESCAR', 'CON FRÍO', 'SIN PASARLO MAL'], badge: 'VÍSTETE POR CAPAS', icon: 'snow' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CAPA TÉRMICA', icon: 'thermo', args: ['hot'], sub: 'Merino o sintética, nunca algodón' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'FORRO POLAR', icon: 'layers', sub: 'Guarda el calor' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'IMPERMEABLE', icon: 'wind', sub: 'Corta el viento y la lluvia' },
      { at: 'no olvides', kind: 'tip', n: '4', title: 'GORRO Y GUANTES', icon: 'beanie', sub: 'Lo primero que se enfría' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Pescar con frío sin pasarlo mal: vístete por capas 🧥❄️\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Capa interior térmica: lana merino o sintética. Nunca algodón, que guarda el sudor.\n2️⃣ Capa intermedia de forro polar.\n3️⃣ Chaqueta exterior impermeable y cortavientos.\n4️⃣ Gorro y guantes: manos y orejas son lo primero que se enfría.\n\n💬 ¿Eres de los que aguantan el frío o de los que se quedan en casa? 👇' + CTA + '#pesca #pescaespaña #pescaeninvierno #ropadepesca #frio #consejosdepesca #surfcasting #pescadeportiva #fishing #topfishingtips' },

  { id: '60_mojarra', theme: 'day',
    script: '¿Sabes reconocer una mojarra? Es pariente de la dorada y el sargo. Uno: fíjate en sus dos bandas negras, una en la nuca y otra junto a la cola. Dos: vive cerca de rocas y en fondos de arena, a poca profundidad. Tres: es muy desconfiada, así que usa un bajo fino y cebos pequeños, como gusana o gamba. Y respeta la talla mínima de tu zona. Sígueme para más.',
    segs: [
      { at: '¿Sabes reconocer', kind: 'hook', lines: ['¿SABES', 'RECONOCER', 'UNA MOJARRA?'], badge: 'PRIMA DEL SARGO', icon: 'mojarra' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'DOS BANDAS NEGRAS', icon: 'mojarra', sub: 'En la nuca y junto a la cola' },
      { at: 'Dos: vive', kind: 'tip', n: '2', title: 'ROCA Y ARENA', icon: 'rocks', sub: 'A poca profundidad' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'BAJO FINO', icon: 'leader', sub: 'Gusana o gamba pequeña' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Sabes reconocer una mojarra? 🐟\n📌 Guárdalo para tu próxima salida\n\nEs prima de la dorada y el sargo.\n\n1️⃣ Dos bandas negras: una en la nuca y otra junto a la cola.\n2️⃣ Vive cerca de rocas y en fondos de arena, a poca profundidad.\n3️⃣ Es muy desconfiada: bajo fino y cebos pequeños, como gusana o gamba.\n\n⚠️ Respeta la talla mínima de tu zona.\n\n💬 ¿La has pescado alguna vez? 👇' + CTA + '#pesca #pescaespaña #mojarra #sargo #pescaenelmar #pescaderoca #consejosdepesca #surfcasting #fishing #topfishingtips' },

  { id: '61_corvina', theme: 'sunset',
    script: '¿Sabías que la corvina hace ruido? Produce un sonido grave, como un ronquido, haciendo vibrar su vejiga natatoria. Uno: es uno de los peces más grandes que puedes pescar desde la costa, y puede pasar del metro. Dos: le gustan las desembocaduras y las aguas turbias. Tres: búscala al atardecer y de noche, con cebo vivo o cangrejo. Sígueme para más.',
    segs: [
      { at: '¿Sabías que', kind: 'hook', lines: ['¿SABÍAS', 'QUE RONCA', 'LA CORVINA?'], badge: 'EL PEZ QUE HACE RUIDO', icon: 'corvinaSound' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MÁS DE UN METRO', icon: 'corvina', sub: 'Una gigante desde costa' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'DESEMBOCADURAS', icon: 'waves', sub: 'Le gusta el agua turbia' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ATARDECER Y NOCHE', icon: 'night', sub: 'Cebo vivo o cangrejo' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Sabías que la corvina ronca? 🐟🔊\n📌 Guárdalo para tu próxima salida\n\nProduce un sonido grave, como un ronquido, haciendo vibrar su vejiga natatoria.\n\n1️⃣ Es de los peces más grandes que puedes pescar desde costa: puede pasar del metro.\n2️⃣ Le gustan las desembocaduras y el agua turbia.\n3️⃣ Búscala al atardecer y de noche, con cebo vivo o cangrejo.\n\n💬 ¿Has sacado alguna corvina? ¿De cuánto? 👇' + CTA + '#pesca #pescaespaña #corvina #surfcasting #pescanocturna #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '62_trenzado_nailon', theme: 'river',
    script: '¿Trenzado o nailon? Te lo explico rápido. Uno: el trenzado casi no estira, así que notas cada picada, y a igual grosor es mucho más resistente. Ideal para spinning. Dos: el nailon sí estira, amortigua los tirones y es más barato. Ideal para empezar y para pesca a fondo. Tres: con trenzado, pon siempre un bajo de fluorocarbono, que se ve mucho menos bajo el agua. Sígueme para más.',
    segs: [
      { at: '¿Trenzado o', kind: 'hook', lines: ['¿TRENZADO', 'O NAILON?'], badge: 'CUÁL ELEGIR', icon: 'braidVsMono' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'TRENZADO', icon: 'spool', args: ['#3FAE5A', 'NO ESTIRA'], sub: 'Notas cada picada' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'NAILON', icon: 'spool', args: ['#BFE7F2', 'ESTIRA'], sub: 'Amortigua y es más barato' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'BAJO DE FLUORO', icon: 'leader', sub: 'Se ve menos bajo el agua' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Trenzado o nailon? Te lo explico rápido 🧵🎣\n📌 Guárdalo para cuando cambies el hilo\n\n1️⃣ Trenzado: casi no estira, notas cada picada y a igual grosor es más resistente. Ideal para spinning.\n2️⃣ Nailon: estira, amortigua los tirones y es más barato. Ideal para empezar y para pesca a fondo.\n3️⃣ Con trenzado, pon siempre un bajo de fluorocarbono: se ve mucho menos bajo el agua.\n\n💬 ¿Tú qué llevas en el carrete? 👇' + CTA + '#pesca #pescaespaña #trenzado #nailon #spinning #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '63_coeficiente_mareas', theme: 'day',
    script: '¿Qué es el coeficiente de mareas? Es un número que va de veinte a ciento veinte. Uno: cuanto más alto, más diferencia hay entre la pleamar y la bajamar, y más se mueve el agua. Dos: los coeficientes altos coinciden con la luna llena y la luna nueva, y suelen activar a los peces. Tres: con coeficientes bajos, en cuarto creciente y menguante, el mar está más tranquilo. Sígueme para más.',
    segs: [
      { at: '¿Qué es', kind: 'hook', lines: ['¿QUÉ ES EL', 'COEFICIENTE', 'DE MAREAS?'], badge: 'DE 20 A 120', icon: 'coef' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MÁS ALTO, MÁS MAREA', icon: 'tide', args: ['120'], sub: 'Más se mueve el agua' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'LUNA LLENA Y NUEVA', icon: 'moonTide', sub: 'Coeficientes altos' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'COEFICIENTE BAJO', icon: 'tide', args: ['40'], sub: 'Mar más tranquilo' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Qué es el coeficiente de mareas? 🌊🌕\n📌 Guárdalo para planear tus salidas\n\nEs un número que va de 20 a 120.\n\n1️⃣ Cuanto más alto, más diferencia entre pleamar y bajamar, y más se mueve el agua.\n2️⃣ Los coeficientes altos coinciden con luna llena y luna nueva, y suelen activar a los peces.\n3️⃣ Con coeficientes bajos (cuarto creciente y menguante) el mar está más tranquilo.\n\n💬 ¿Miras el coeficiente antes de salir? 👇' + CTA + '#pesca #pescaespaña #mareas #coeficientedemareas #surfcasting #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '64_tipos_plomo', theme: 'day',
    script: '¿Qué plomo uso para pescar? Uno: el plomo de pirámide se clava en la arena y aguanta con corriente y oleaje. Perfecto para surfcasting. Dos: el plomo de oliva tiene un agujero y deja correr el hilo, así el pez coge el cebo sin notar el peso. Tres: en zonas de roca, ata el plomo con un hilo más fino que el resto: si se engancha, solo pierdes el plomo. Sígueme para más.',
    segs: [
      { at: '¿Qué plomo', kind: 'hook', lines: ['¿QUÉ', 'PLOMO', 'USO?'], badge: 'PIRÁMIDE U OLIVA', icon: 'sinkers' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'PIRÁMIDE', icon: 'sand', sub: 'Se clava en la arena' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'OLIVA CORREDERA', icon: 'sinkerOlive', sub: 'El pez no nota el peso' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'EN ROCA, HILO FINO', icon: 'rocks', sub: 'Si se engancha, solo pierdes el plomo' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Qué plomo uso para pescar? ⚓🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Pirámide: se clava en la arena y aguanta con corriente y oleaje. Perfecto para surfcasting.\n2️⃣ Oliva: tiene agujero y deja correr el hilo, así el pez coge el cebo sin notar el peso.\n3️⃣ En roca, ata el plomo con un hilo más fino que el resto: si se engancha, solo pierdes el plomo.\n\n💬 ¿Cuál usas más? 👇' + CTA + '#pesca #pescaespaña #plomos #surfcasting #pescaafondo #montajes #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '65_limpiar_equipo', theme: 'sunset',
    script: 'Después de pescar en el mar, haz esto o te cargarás el equipo. Uno: enjuaga la caña y el carrete con agua dulce, sin chorro a presión, para quitar la sal. Dos: sécalo todo bien antes de guardarlo. Tres: afloja el freno del carrete. Y cuatro: cambia los anzuelos oxidados. La sal se lo come todo. Sígueme para más.',
    segs: [
      { at: 'Después de', kind: 'hook', lines: ['¿LIMPIAS', 'TU EQUIPO', 'DESPUÉS?'], badge: 'LA SAL LO DESTROZA', icon: 'salt' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'AGUA DULCE', icon: 'reelClean', sub: 'Sin chorro a presión' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'SECA ANTES DE GUARDAR', icon: 'drop', sub: 'Así evitas el óxido' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AFLOJA EL FRENO', icon: 'reel', sub: 'Mientras esté guardado' },
      { at: 'cuatro:', kind: 'tip', n: '4', title: 'ANZUELOS NUEVOS', icon: 'hook', sub: 'Fuera los oxidados' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Después de pescar en el mar, haz esto o te cargarás el equipo 🧂🎣\n📌 Guárdalo y no lo olvides\n\n1️⃣ Enjuaga caña y carrete con agua dulce, sin chorro a presión.\n2️⃣ Sécalo todo bien antes de guardarlo.\n3️⃣ Afloja el freno del carrete mientras esté guardado.\n4️⃣ Cambia los anzuelos oxidados.\n\nLa sal se lo come todo.\n\n💬 ¿Tú lo limpias siempre o solo a veces? 👇' + CTA + '#pesca #pescaespaña #mantenimiento #carrete #materialdepesca #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '66_senales_peces', theme: 'day',
    script: '¿Cómo saber si hay peces sin verlos? Uno: gaviotas lanzándose al agua. Casi siempre hay un banco de pececillos acorralado por depredadores. Dos: saltos o agua que parece hervir en la superficie. Tres: zonas de espuma y corriente, donde se acumula la comida. Cuatro: cambios de color en el agua, como la línea entre agua clara y turbia. Lanza ahí. Sígueme para más.',
    segs: [
      { at: '¿Cómo saber', kind: 'hook', lines: ['¿HAY', 'PECES', 'AHÍ O NO?'], badge: '4 SEÑALES', icon: 'seagull' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'GAVIOTAS', icon: 'seagull', sub: 'Pececillos acorralados' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'SALTOS', icon: 'splash', sub: 'El agua parece hervir' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ESPUMA Y CORRIENTE', icon: 'foam', sub: 'Ahí se acumula la comida' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'CAMBIO DE COLOR', icon: 'waves', sub: 'Entre agua clara y turbia' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cómo saber si hay peces sin verlos? 👀🐟\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Gaviotas lanzándose al agua: suele haber pececillos acorralados por depredadores.\n2️⃣ Saltos o agua que parece hervir.\n3️⃣ Espuma y corriente: ahí se acumula la comida.\n4️⃣ Cambios de color, como la línea entre agua clara y turbia.\n\nLanza ahí 🎯\n\n💬 ¿Cuál es la señal que más te funciona? 👇' + CTA + '#pesca #pescaespaña #spinning #lubina #pescaenelmar #leerelagua #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '67_primera_cana', theme: 'river',
    script: '¿Vas a comprar tu primera caña? Fíjate en tres cosas. Uno: la longitud. Para spinning desde costa, entre dos cuarenta y tres metros. Para surfcasting, de cuatro metros en adelante. Dos: el peso de lance, que viene escrito en la caña. Usa señuelos o plomos dentro de ese rango. Tres: un carrete equilibrado. Para spinning, un tamaño tres mil o cuatro mil es buen comienzo. Sígueme para más.',
    segs: [
      { at: '¿Vas a', kind: 'hook', lines: ['TU', 'PRIMERA', 'CAÑA'], badge: 'NO TE EQUIVOQUES', icon: 'rodbend' },
      { at: 'Uno: la longitud', kind: 'tip', n: '1', title: 'LONGITUD', icon: 'ruler', args: ['2,40 - 3 M'], sub: 'Spinning desde costa' },
      { at: 'Dos: el peso', kind: 'tip', n: '2', title: 'PESO DE LANCE', icon: 'rodbend', sub: 'Viene escrito en la caña' },
      { at: 'Tres: un carrete', kind: 'tip', n: '3', title: 'CARRETE EQUILIBRADO', icon: 'reel', sub: 'Tamaño 3000 o 4000 en spinning' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Vas a comprar tu primera caña? Fíjate en esto 🎣\n📌 Guárdalo antes de ir a la tienda\n\n1️⃣ Longitud: spinning desde costa, entre 2,40 y 3 m. Surfcasting, de 4 m en adelante.\n2️⃣ Peso de lance: viene escrito en la caña. Usa señuelos o plomos dentro de ese rango.\n3️⃣ Carrete equilibrado: para spinning, un tamaño 3000 o 4000 es buen comienzo.\n\n💬 ¿Cuál fue tu primera caña? 👇' + CTA + '#pesca #pescaespaña #primeracaña #spinning #surfcasting #materialdepesca #pescaprincipiantes #consejosdepesca #fishing #topfishingtips' },
];
module.exports = { REELS7 };
