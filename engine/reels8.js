// Tanda 8 (diciembre): especies, seguridad y técnica básica
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS8 = [
  { id: '68_pez_arana', theme: 'day',
    script: 'Cuidado con este pez: el pez araña. Se entierra en la arena de la orilla y tiene espinas venenosas en la aleta de la espalda y en las agallas. Uno: si lo pescas, no lo cojas con la mano. Usa alicates o una toalla. Dos: si te pica, mete la zona en agua lo más caliente que aguantes sin quemarte. Tres: y ve al médico o a la cruz roja de la playa. Sígueme para más.',
    segs: [
      { at: 'Cuidado con', kind: 'hook', lines: ['CUIDADO', 'PEZ ARAÑA', 'EN LA ORILLA'], badge: 'ESPINAS VENENOSAS', icon: 'arana' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'NO LO COJAS CON LA MANO', icon: 'pliers', sub: 'Usa alicates o una toalla' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'AGUA CALIENTE', icon: 'thermo', args: ['hot'], sub: 'Lo que aguantes sin quemarte' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AL MÉDICO', icon: 'firstaid', sub: 'O a la Cruz Roja de la playa' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Cuidado con el pez araña ⚠️🐟\n📌 Guárdalo y compártelo con quien vaya a la playa\n\nSe entierra en la arena de la orilla y tiene espinas venenosas en la aleta dorsal y en las agallas.\n\n1️⃣ Si lo pescas, no lo cojas con la mano: alicates o toalla.\n2️⃣ Si te pica, mete la zona en agua lo más caliente que aguantes sin quemarte.\n3️⃣ Y ve al médico o a la Cruz Roja de la playa.\n\n💬 ¿Te ha picado alguna vez? 👇' + CTA + '#pesca #pescaespaña #pezaraña #seguridad #surfcasting #playa #consejosdepesca #pescaenelmar #fishing #topfishingtips' },

  { id: '69_herrera', theme: 'day',
    script: '¿Conoces la herrera? Es un pez de playa muy buscado en surfcasting. Uno: se reconoce por sus bandas verticales oscuras sobre el cuerpo plateado y su hocico alargado. Dos: vive en fondos de arena, donde hoza buscando gusanos y pequeños bichos. Tres: los mejores cebos son la gusana, el coreano y la navaja. Sígueme para más.',
    segs: [
      { at: '¿Conoces la', kind: 'hook', lines: ['¿CONOCES', 'LA HERRERA?'], badge: 'REINA DE LA ARENA', icon: 'herrera' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'BANDAS VERTICALES', icon: 'herrera', sub: 'Y hocico alargado' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'FONDOS DE ARENA', icon: 'sand2', sub: 'Busca gusanos enterrados' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'GUSANA Y NAVAJA', icon: 'worm', sub: 'También coreano' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Conoces la herrera? 🐟🏖️\n📌 Guárdalo para tu próxima salida de surfcasting\n\n1️⃣ Bandas verticales oscuras sobre el cuerpo plateado y hocico alargado.\n2️⃣ Vive en fondos de arena, donde hoza buscando gusanos y pequeños bichos.\n3️⃣ Cebos: gusana, coreano y navaja.\n\n⚠️ Respeta la talla mínima de tu zona.\n\n💬 ¿La has pescado alguna vez? 👇' + CTA + '#pesca #pescaespaña #herrera #surfcasting #pescadeplaya #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '70_lisa_pan', theme: 'dawn',
    script: '¿Quieres pescar algo seguro en el puerto? Prueba con la lisa. Uno: el cebo estrella es la miga de pan, bien amasada en el anzuelo. Dos: usa un anzuelo pequeño y una boya fina, porque pica con mucha delicadeza. Tres: echa trocitos de pan al agua para atraerlas y mantenerlas cerca. Es un pez muy peleón y perfecto para empezar. Sígueme para más.',
    segs: [
      { at: '¿Quieres pescar', kind: 'hook', lines: ['LISAS', 'CON PAN', 'EN EL PUERTO'], badge: 'PICADA SEGURA', icon: 'lisa' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MIGA DE PAN', icon: 'bread', sub: 'Bien amasada en el anzuelo' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'ANZUELO PEQUEÑO', icon: 'float', sub: 'Y boya fina' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ATRÁELAS CON PAN', icon: 'lisa', sub: 'Trocitos al agua' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Lisas con pan en el puerto: picada segura 🍞🐟\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Cebo estrella: miga de pan bien amasada en el anzuelo.\n2️⃣ Anzuelo pequeño y boya fina: pica con mucha delicadeza.\n3️⃣ Echa trocitos de pan al agua para atraerlas y mantenerlas cerca.\n\nEs muy peleona y perfecta para empezar.\n\n⚠️ Consulta las normas de tu puerto: en algunos no se puede pescar.\n\n💬 ¿Has probado alguna vez? 👇' + CTA + '#pesca #pescaespaña #lisa #pescaenpuerto #pescaconboya #pescaprincipiantes #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '71_anzuelo_circular', theme: 'river',
    script: '¿Para qué sirve el anzuelo circular? Su punta está girada hacia dentro. Uno: el pez se clava casi siempre en la comisura de la boca, no en la garganta. Dos: así es mucho más fácil soltarlo vivo si lo vas a devolver. Tres: el truco es no dar un tirón fuerte al clavar. Solo tensa el hilo y recoge, y el anzuelo hace el resto. Sígueme para más.',
    segs: [
      { at: '¿Para qué', kind: 'hook', lines: ['¿PARA QUÉ', 'SIRVE ESTE', 'ANZUELO?'], badge: 'ANZUELO CIRCULAR', icon: 'circlehook' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'EN LA COMISURA', icon: 'circlehook', sub: 'No en la garganta' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'FÁCIL DE SOLTAR', icon: 'check', sub: 'Ideal si lo vas a devolver' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SIN TIRÓN FUERTE', icon: 'rodbend', sub: 'Tensa y recoge' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Para qué sirve el anzuelo circular? 🪝\n📌 Guárdalo para tu próxima salida\n\nSu punta está girada hacia dentro.\n\n1️⃣ El pez se clava casi siempre en la comisura de la boca, no en la garganta.\n2️⃣ Así es mucho más fácil soltarlo vivo.\n3️⃣ El truco: no des un tirón fuerte. Tensa el hilo, recoge y el anzuelo hace el resto.\n\n💬 ¿Lo has usado alguna vez? 👇' + CTA + '#pesca #pescaespaña #anzuelos #capturaysuelta #pescaafondo #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '72_punta_anzuelo', theme: 'sunset',
    script: 'Si fallas muchas picadas, mira la punta del anzuelo. Uno: apóyala con suavidad sobre la uña. Si se queda clavada, está bien. Si resbala, está roma. Dos: revísala después de tocar fondo o rocas, porque se estropea enseguida. Tres: si está roma, afílala con una lima pequeña o, mejor, cambia el anzuelo. Un anzuelo afilado clava mucho más. Sígueme para más.',
    segs: [
      { at: 'Si fallas', kind: 'hook', lines: ['¿FALLAS', 'PICADAS?', 'MIRA ESTO'], badge: 'LA PUNTA DEL ANZUELO', icon: 'hook' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'PRUEBA DE LA UÑA', icon: 'nail', sub: 'Si resbala, está roma' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'REVÍSALA A MENUDO', icon: 'rocks', sub: 'Después de tocar fondo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AFÍLALA O CÁMBIALA', icon: 'file', sub: 'Afilado clava más' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Fallas muchas picadas? Mira la punta del anzuelo 🪝\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Apóyala con suavidad sobre la uña: si se queda clavada, bien. Si resbala, está roma.\n2️⃣ Revísala después de tocar fondo o rocas.\n3️⃣ Si está roma, afílala con una lima pequeña o cambia el anzuelo.\n\nUn anzuelo afilado clava mucho más.\n\n💬 ¿Tú lo revisas? 👇' + CTA + '#pesca #pescaespaña #anzuelos #trucosdepesca #surfcasting #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '73_viento', theme: 'day',
    script: 'El viento también cuenta cuando pescas en el mar. Uno: con viento de tierra, el mar suele estar más calmado y el agua más clara. Dos: con viento del mar, entra oleaje y espuma, y a peces como la lubina les gusta ese movimiento. Tres: si te da de cara, lanza más bajo y usa algo más de plomo. Y si el viento es muy fuerte, mejor quédate en casa. Sígueme para más.',
    segs: [
      { at: 'El viento', kind: 'hook', lines: ['¿PESCAR', 'CON VIENTO?'], badge: 'DE DÓNDE SOPLA', icon: 'wind' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'VIENTO DE TIERRA', icon: 'calm', sub: 'Mar calmado y agua clara' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'VIENTO DEL MAR', icon: 'foam', sub: 'Oleaje y espuma' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'DE CARA: LANCE BAJO', icon: 'sinkerPyr', sub: 'Y algo más de plomo' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Pescar con viento? Mira de dónde sopla 🌬️🌊\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Viento de tierra: mar más calmado y agua más clara.\n2️⃣ Viento del mar: entra oleaje y espuma, y a peces como la lubina les gusta ese movimiento.\n3️⃣ Si te da de cara, lanza más bajo y usa algo más de plomo.\n\n⚠️ Si el viento es muy fuerte, mejor quédate en casa.\n\n💬 ¿Con qué viento pescas mejor en tu zona? 👇' + CTA + '#pesca #pescaespaña #viento #lubina #surfcasting #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '74_engodo', theme: 'dawn',
    script: '¿Sabes cebar el agua para atraer peces? Se llama engodo. Uno: mezcla pan duro mojado con sardina picada y un poco de arena, para que baje al fondo. Dos: echa poca cantidad y a menudo, no todo de golpe. Así los peces se quedan cerca. Tres: echa siempre en el mismo sitio donde está tu cebo. Y antes, consulta si en tu zona está permitido. Sígueme para más.',
    segs: [
      { at: '¿Sabes cebar', kind: 'hook', lines: ['¿SABES', 'CEBAR', 'EL AGUA?'], badge: 'ENGODO', icon: 'bucket' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'PAN, SARDINA Y ARENA', icon: 'bucket', sub: 'La arena lo baja al fondo' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'POCO Y A MENUDO', icon: 'clock', sub: 'Los peces se quedan cerca' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'JUNTO A TU CEBO', icon: 'target', sub: 'Siempre en el mismo sitio' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Sabes cebar el agua? Así se hace un engodo 🪣🐟\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Mezcla pan duro mojado, sardina picada y un poco de arena para que baje al fondo.\n2️⃣ Poco y a menudo, no todo de golpe.\n3️⃣ Siempre en el mismo sitio donde está tu cebo.\n\n⚠️ Consulta si en tu zona está permitido.\n\n💬 ¿Tienes alguna receta secreta? 👇' + CTA + '#pesca #pescaespaña #engodo #cebado #pescaenpuerto #pescaenelmar #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '75_cambiar_hilo', theme: 'river',
    script: '¿Cada cuánto hay que cambiar el hilo? Uno: el nailon se estropea con el sol y el tiempo. Si lo usas a menudo, cámbialo al menos una vez por temporada. Dos: si hace muchos rizos al salir del carrete, ya está viejo. Tres: después de pescar entre rocas, pasa los dedos por los últimos metros. Si notas rozaduras, córtalos. Más vale perder un metro que un pez. Sígueme para más.',
    segs: [
      { at: '¿Cada cuánto', kind: 'hook', lines: ['¿CADA CUÁNTO', 'CAMBIAS', 'EL HILO?'], badge: 'NO ESPERES A ROMPER', icon: 'spool', args: ['#BFE7F2', ''] },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'UNA VEZ POR TEMPORADA', icon: 'calendar', args: ['1 VEZ'], sub: 'El sol estropea el nailon' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'SI HACE RIZOS', icon: 'curly', sub: 'Ya está viejo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ROZADURAS: CORTA', icon: 'scissors', sub: 'Revisa los últimos metros' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cada cuánto hay que cambiar el hilo? 🧵\n📌 Guárdalo y revisa tu carrete\n\n1️⃣ El nailon se estropea con el sol y el tiempo: si pescas a menudo, cámbialo al menos una vez por temporada.\n2️⃣ Si hace muchos rizos al salir del carrete, ya está viejo.\n3️⃣ Después de pescar entre rocas, revisa los últimos metros y corta si notas rozaduras.\n\nMás vale perder un metro que un pez.\n\n💬 ¿Cuándo lo cambiaste por última vez? 👇' + CTA + '#pesca #pescaespaña #hilodepesca #nailon #mantenimiento #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '76_cebar_gusana', theme: 'sunset',
    script: '¿Cómo se pone bien una gusana en el anzuelo? Uno: entra por la cabeza y enhébrala a lo largo del anzuelo, subiendo por encima del ojal. Dos: deja la punta del anzuelo un poco fuera, para que clave bien. Tres: deja un trocito colgando que se mueva, eso atrae a los peces. Si es muy larga, usa una aguja de cebar. Sígueme para más.',
    segs: [
      { at: '¿Cómo se', kind: 'hook', lines: ['ASÍ SE PONE', 'LA GUSANA'], badge: 'QUE NO TE LA ROBEN', icon: 'worm' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'ENHÉBRALA', icon: 'wormhook', sub: 'A lo largo del anzuelo' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'PUNTA UN POCO FUERA', icon: 'hook', sub: 'Para que clave bien' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'UN TROZO QUE SE MUEVA', icon: 'worm', sub: 'Eso atrae a los peces' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cómo se pone bien una gusana en el anzuelo? 🪱🪝\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Entra por la cabeza y enhébrala a lo largo del anzuelo, subiendo por encima del ojal.\n2️⃣ Deja la punta del anzuelo un poco fuera para que clave bien.\n3️⃣ Deja un trocito colgando que se mueva.\n\nSi es muy larga, usa una aguja de cebar.\n\n💬 ¿Gusana, coreano o americano? 👇' + CTA + '#pesca #pescaespaña #gusana #cebos #surfcasting #pescaafondo #consejosdepesca #pescadeportiva #fishing #topfishingtips' },

  { id: '77_gafas_polarizadas', theme: 'day',
    script: 'Un accesorio que cambia tu forma de pescar: las gafas polarizadas. Uno: quitan los reflejos del agua y te dejan ver el fondo, las rocas y hasta los peces. Dos: protegen tus ojos del sol, que en el agua refleja muchísimo. Tres: y te protegen de un anzuelo o un plomo que salga volando en un mal lance. Sígueme para más.',
    segs: [
      { at: 'Un accesorio', kind: 'hook', lines: ['EL ACCESORIO', 'QUE LO', 'CAMBIA TODO'], badge: 'GAFAS POLARIZADAS', icon: 'glasses' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'SIN REFLEJOS', icon: 'glasses', sub: 'Ves el fondo y los peces' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'PROTEGEN DEL SOL', icon: 'sunicon', sub: 'El agua refleja muchísimo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'Y DE LOS ANZUELOS', icon: 'hook', sub: 'Si algo sale volando' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'El accesorio que cambia tu forma de pescar: gafas polarizadas 🕶️🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Quitan los reflejos del agua: ves el fondo, las rocas y hasta los peces.\n2️⃣ Protegen tus ojos del sol, que en el agua refleja muchísimo.\n3️⃣ Y te protegen de un anzuelo o un plomo que salga volando en un mal lance.\n\n💬 ¿Pescas con gafas? 👇' + CTA + '#pesca #pescaespaña #gafaspolarizadas #spinning #seguridad #materialdepesca #consejosdepesca #pescadeportiva #fishing #topfishingtips' },
];
module.exports = { REELS8 };
