// Tanda 9 (diciembre)
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS9 = [
  { id: '78_color_potera', theme: 'night',
    script: '¿De qué color pongo la potera para el calamar? Depende de la luz. Uno: de día y con agua clara, colores naturales, como marrón o verde. Dos: con agua turbia o nublado, colores llamativos, como naranja o rosa. Tres: de noche, potera fosforescente, y mejor cerca de una farola. Sígueme para más.',
    segs: [
      { at: '¿De qué', kind: 'hook', lines: ['¿DE QUÉ COLOR', 'LA POTERA?'], badge: 'DEPENDE DE LA LUZ', icon: 'egi' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'DÍA: NATURALES', icon: 'sunicon', sub: 'Marrón o verde, agua clara' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'TURBIA: LLAMATIVOS', icon: 'egi', sub: 'Naranja o rosa' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'NOCHE: FOSFORITO', icon: 'night', sub: 'Mejor cerca de una farola' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿De qué color pongo la potera para el calamar? 🦑🎨\n📌 Guárdalo para tu próxima salida\n\nDepende de la luz:\n\n1️⃣ De día y con agua clara: colores naturales, como marrón o verde.\n2️⃣ Con agua turbia o nublado: colores llamativos, como naranja o rosa.\n3️⃣ De noche: potera fosforescente, y mejor cerca de una farola.\n\n💬 ¿Cuál es tu color estrella? 👇' + CTA + '#pesca #pescaespaña #calamar #egi #eging #poteras #pescanocturna #consejosdepesca #fishing #topfishingtips' },

  { id: '79_pesca_frio', theme: 'river',
    script: 'Si pescas con frío, haz esto. Con el agua fría los peces se mueven menos y comen menos. Uno: recoge más despacio, sobre todo con señuelos. Dos: usa cebos y señuelos más pequeños. Tres: en río y embalse, aprovecha las horas centrales del día, cuando el agua se calienta un poco. Sígueme para más.',
    segs: [
      { at: 'Si pescas', kind: 'hook', lines: ['¿PESCAS', 'CON FRÍO?'], badge: 'LOS PECES COMEN MENOS', icon: 'snow' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'RECOGE MÁS DESPACIO', icon: 'reel', sub: 'Sobre todo con señuelos' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CEBOS MÁS PEQUEÑOS', icon: 'worm', sub: 'Y señuelos también' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'HORAS CENTRALES', icon: 'clock', sub: 'Cuando el agua se templa' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si pescas con frío, haz esto ❄️🎣\n📌 Guárdalo para tus salidas de invierno\n\nCon el agua fría los peces se mueven menos y comen menos.\n\n1️⃣ Recoge más despacio, sobre todo con señuelos.\n2️⃣ Usa cebos y señuelos más pequeños.\n3️⃣ En río y embalse, aprovecha las horas centrales del día, cuando el agua se calienta un poco.\n\n💬 ¿Sales a pescar en invierno? 👇' + CTA + '#pesca #pescaespaña #pescaeninvierno #frio #pescaderio #embalse #consejosdepesca #pescadeportiva #fishing #topfishingtips' },
  { id: '80_ver_picada', theme: 'night',
    script: '¿Cómo sabes si pican en surfcasting? Mira la puntera. Uno: si la puntera tiembla a golpes cortos, es picada; si se mueve con ritmo, son las olas. Dos: de noche, pon una luz química en la puntera o un cascabel. Tres: si el hilo se queda flojo de golpe, el pez ha cogido el cebo y viene hacia ti: recoge y clava. Sígueme para más.',
    segs: [
      { at: '¿Cómo sabes', kind: 'hook', lines: ['¿CÓMO SABES', 'SI PICAN?'], badge: 'MIRA LA PUNTERA', icon: 'rodbend' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'GOLPES CORTOS', icon: 'rodbend', sub: 'Si va con ritmo, son las olas' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'LUZ O CASCABEL', icon: 'night', sub: 'Para verla de noche' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'HILO FLOJO', icon: 'reel', sub: 'Recoge y clava' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cómo sabes si pican en surfcasting? 🎣👀\n📌 Guárdalo para tu próxima salida\n\nMira la puntera:\n\n1️⃣ Si tiembla a golpes cortos, es picada. Si se mueve con ritmo, son las olas.\n2️⃣ De noche, pon una luz química en la puntera o un cascabel.\n3️⃣ Si el hilo se queda flojo de golpe, el pez ha cogido el cebo y viene hacia ti: recoge y clava.\n\n💬 ¿Luz química o cascabel? 👇' + CTA + '#pesca #pescaespaña #surfcasting #picada #pescanocturna #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '81_cebar_sardina', theme: 'dawn',
    script: 'Así se pone la sardina para que no se salga en el lance. Uno: córtala en trozos, mejor que entera, y usa sardina bien fría. Dos: atraviesa el lomo con el anzuelo, por la parte más dura, y deja la punta fuera. Tres: dale unas vueltas de hilo elástico para sujetarla. Sígueme para más.',
    segs: [
      { at: 'Así se', kind: 'hook', lines: ['SARDINA QUE', 'NO SE SALE'], badge: 'AGUANTA EL LANCE', icon: 'fish' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'EN TROZOS', icon: 'scissors', sub: 'Y bien fría' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'POR EL LOMO', icon: 'hook', sub: 'Con la punta fuera' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'HILO ELÁSTICO', icon: 'spool', sub: 'Unas vueltas para sujetarla' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Así se pone la sardina para que no se salga en el lance 🐟🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Córtala en trozos, mejor que entera, y usa sardina bien fría.\n2️⃣ Atraviesa el lomo con el anzuelo, por la parte más dura, y deja la punta fuera.\n3️⃣ Dale unas vueltas de hilo elástico para sujetarla.\n\n💬 ¿Pescas con sardina? 👇' + CTA + '#pesca #pescaespaña #sardina #cebo #surfcasting #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '82_enganches_roca', theme: 'day',
    script: 'Si te enganchas mucho en las rocas, haz esto. Uno: pon el bajo de línea más fino que el hilo principal, así si se engancha solo pierdes el anzuelo. Dos: usa un plomo barato y átalo con un hilo más fino, para que se suelte él y no todo el aparejo. Tres: en cuanto caiga, recoge rápido los primeros metros para que no toque el fondo. Sígueme para más.',
    segs: [
      { at: 'Si te', kind: 'hook', lines: ['¿TE ENGANCHAS', 'EN LAS ROCAS?'], badge: 'PIERDE MENOS APAREJOS', icon: 'rocks' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'BAJO MÁS FINO', icon: 'leader', sub: 'Solo pierdes el anzuelo' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'PLOMO DE SACRIFICIO', icon: 'sinkers', sub: 'Atado con hilo más fino' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'RECOGE RÁPIDO', icon: 'reel', sub: 'Los primeros metros' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si te enganchas mucho en las rocas, haz esto 🪨🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Pon el bajo de línea más fino que el hilo principal: si se engancha, solo pierdes el anzuelo.\n2️⃣ Usa un plomo barato y átalo con un hilo más fino, para que se suelte él y no todo el aparejo.\n3️⃣ En cuanto caiga, recoge rápido los primeros metros para que no toque el fondo.\n\n💬 ¿Cuántos aparejos pierdes por salida? 👇' + CTA + '#pesca #pescaespaña #pescaenroca #aparejos #enganches #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '83_cucharilla', theme: 'river',
    script: 'La cucharilla es el señuelo más fácil para empezar en el río. Uno: usa tallas pequeñas, del uno al tres, para trucha y black bass. Dos: recoge lo justo para que la pala gire; si no gira, no pesca. Tres: lanza un poco aguas arriba y recoge a favor de la corriente, como un bicho que baja. Sígueme para más.',
    segs: [
      { at: 'La cucharilla', kind: 'hook', lines: ['LA CUCHARILLA', 'GIRATORIA'], badge: 'EL SEÑUELO MÁS FÁCIL', icon: 'target' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'TALLA 1 A 3', icon: 'ruler', sub: 'Para trucha y black bass' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'QUE GIRE', icon: 'reel', sub: 'Si no gira, no pesca' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AGUAS ARRIBA', icon: 'waves', sub: 'Y recoge a favor' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'La cucharilla: el señuelo más fácil para empezar en el río 🌀🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Usa tallas pequeñas, del 1 al 3, para trucha y black bass.\n2️⃣ Recoge lo justo para que la pala gire. Si no gira, no pesca.\n3️⃣ Lanza un poco aguas arriba y recoge a favor de la corriente, como un bicho que baja.\n\n⚠️ Revisa siempre la normativa de tu comunidad: tramos, vedas y señuelos permitidos.\n\n💬 ¿Plateada o dorada? 👇' + CTA + '#pesca #pescaespaña #cucharilla #spinning #pescaderio #trucha #blackbass #consejosdepesca #fishing #topfishingtips' },

  { id: '84_hilo_rompe', theme: 'sunset',
    script: '¿Se te rompe el hilo y no sabes por qué? Mira estas tres cosas. Uno: moja el nudo antes de apretarlo; en seco se calienta y se debilita. Dos: pasa los dedos por los últimos metros; si notas rozaduras, corta ese trozo. Tres: no aprietes el freno a tope; si el pez tira fuerte, el freno tiene que soltar hilo. Sígueme para más.',
    segs: [
      { at: '¿Se te', kind: 'hook', lines: ['¿SE TE', 'ROMPE EL HILO?'], badge: 'MIRA ESTO', icon: 'scissors' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MOJA EL NUDO', icon: 'drop', sub: 'En seco se debilita' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'BUSCA ROZADURAS', icon: 'spool', sub: 'Corta el trozo dañado' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'FRENO NO A TOPE', icon: 'reel', sub: 'Que suelte hilo' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Se te rompe el hilo y no sabes por qué? 🧵💥\n📌 Guárdalo para tu próxima salida\n\nMira estas tres cosas:\n\n1️⃣ Moja el nudo antes de apretarlo: en seco se calienta y se debilita.\n2️⃣ Pasa los dedos por los últimos metros: si notas rozaduras, corta ese trozo.\n3️⃣ No aprietes el freno a tope: si el pez tira fuerte, el freno tiene que soltar hilo.\n\n💬 ¿Cuál era tu fallo? 👇' + CTA + '#pesca #pescaespaña #nudos #hilodepesca #carrete #equipodepesca #consejosdepesca #fishing #topfishingtips' },

  { id: '85_conservar_pescado', theme: 'day',
    script: 'Si te vas a comer lo que pescas, consérvalo bien. Uno: lleva una nevera con hielo; el pescado al sol se estropea en muy poco tiempo. Dos: sacrifícalo nada más sacarlo, con un golpe seco en la cabeza; sufre menos y la carne sale mejor. Tres: límpialo cuanto antes, quitando las tripas. Y respeta siempre la talla mínima. Sígueme para más.',
    segs: [
      { at: 'Si te', kind: 'hook', lines: ['CONSERVA BIEN', 'TU PESCADO'], badge: 'DEL AGUA A LA MESA', icon: 'fish' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'NEVERA CON HIELO', icon: 'bucket', sub: 'Nunca al sol' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'SACRIFÍCALO YA', icon: 'check', sub: 'Golpe seco en la cabeza' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'LIMPIA LAS TRIPAS', icon: 'scissors', sub: 'Cuanto antes' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si te vas a comer lo que pescas, consérvalo bien 🐟❄️\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Lleva una nevera con hielo: el pescado al sol se estropea en muy poco tiempo.\n2️⃣ Sacrifícalo nada más sacarlo, con un golpe seco en la cabeza: sufre menos y la carne sale mejor.\n3️⃣ Límpialo cuanto antes, quitando las tripas.\n\n📏 Y respeta siempre la talla mínima.\n\n💬 ¿Cómo lo cocinas? 👇' + CTA + '#pesca #pescaespaña #pescado #nevera #tallaminima #pescaresponsable #consejosdepesca #fishing #topfishingtips' },

  { id: '86_gamba_viva', theme: 'dawn',
    script: 'La gamba viva es de los mejores cebos para lubina y dorada. Uno: guárdala en un cubo con agua de mar y, si puedes, con un aireador. Dos: clava el anzuelo por la cola o bajo el cuerno, sin tocar la mancha oscura de la cabeza, para que siga viva. Tres: usa poco plomo para que se mueva natural. Sígueme para más.',
    segs: [
      { at: 'La gamba', kind: 'hook', lines: ['GAMBA', 'VIVA'], badge: 'LUBINA Y DORADA', icon: 'lubina' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CUBO CON AIREADOR', icon: 'bucket', sub: 'Con agua de mar' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'COLA O CUERNO', icon: 'hook', sub: 'Sin tocar la mancha oscura' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'POCO PLOMO', icon: 'sinkerOlive', sub: 'Que se mueva natural' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'La gamba viva: de los mejores cebos para lubina y dorada 🦐🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Guárdala en un cubo con agua de mar y, si puedes, con un aireador.\n2️⃣ Clava el anzuelo por la cola o bajo el cuerno, sin tocar la mancha oscura de la cabeza, para que siga viva.\n3️⃣ Usa poco plomo para que se mueva natural.\n\n💬 ¿La has probado? 👇' + CTA + '#pesca #pescaespaña #gambaviva #cebovivo #lubina #dorada #consejosdepesca #fishing #topfishingtips' },

  { id: '87_kayak_seguro', theme: 'sunset',
    script: 'Si vas a pescar en kayak, no salgas sin esto. Uno: chaleco salvavidas puesto, no guardado. Dos: mira el viento antes de salir; con viento de tierra te aleja de la costa y cuesta mucho volver. Tres: avisa a alguien de dónde vas y a qué hora vuelves, y lleva el móvil en una funda estanca. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['¿PESCAS', 'EN KAYAK?'], badge: 'NO SALGAS SIN ESTO', icon: 'warning' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CHALECO PUESTO', icon: 'check', sub: 'No guardado' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'MIRA EL VIENTO', icon: 'wind', sub: 'El de tierra te aleja' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AVISA A ALGUIEN', icon: 'clock', sub: 'Y móvil en funda estanca' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si vas a pescar en kayak, no salgas sin esto 🛶⚠️\n📌 Guárdalo y compártelo con quien sale en kayak\n\n1️⃣ Chaleco salvavidas puesto, no guardado.\n2️⃣ Mira el viento antes de salir: con viento de tierra te aleja de la costa y cuesta mucho volver.\n3️⃣ Avisa a alguien de dónde vas y a qué hora vuelves, y lleva el móvil en una funda estanca.\n\n💬 ¿Pescas en kayak? 👇' + CTA + '#pesca #pescaespaña #kayakfishing #pescaenkayak #seguridad #pescademar #consejosdepesca #fishing #topfishingtips' },
  { id: '88_espantas_peces', theme: 'river',
    script: 'Estás espantando a los peces sin darte cuenta. Uno: no pises fuerte en la orilla; las vibraciones llegan al agua y los peces se van. Dos: no dejes que tu sombra caiga sobre el agua; colócate con el sol de cara. Tres: de noche, no apuntes con la linterna al agua; usa luz roja en el frontal. Sígueme para más.',
    segs: [
      { at: 'Estás espantando', kind: 'hook', lines: ['ESTÁS ESPANTANDO', 'A LOS PECES'], badge: 'SIN DARTE CUENTA', icon: 'warning' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'NO PISES FUERTE', icon: 'waves', sub: 'Las vibraciones llegan al agua' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'OJO CON TU SOMBRA', icon: 'sunicon', sub: 'Ponte con el sol de cara' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'LUZ ROJA', icon: 'headlamp', sub: 'Nunca apuntes al agua' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Estás espantando a los peces sin darte cuenta 😱🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ No pises fuerte en la orilla: las vibraciones llegan al agua y los peces se van.\n2️⃣ No dejes que tu sombra caiga sobre el agua: colócate con el sol de cara.\n3️⃣ De noche, no apuntes con la linterna al agua: usa luz roja en el frontal.\n\n💬 ¿Cuál hacías tú? 👇' + CTA + '#pesca #pescaespaña #pescaderio #trucos #errores #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '89_pescar_con_ninos', theme: 'day',
    script: 'Si vas a pescar con niños, haz esto y querrán repetir. Uno: busca un sitio con picadas fáciles, como un puerto con peces pequeños; lo importante es que piquen. Dos: usa una caña corta y una boya grande que vean bien. Tres: salidas cortas, de una o dos horas, con merienda y chaleco si hay agua profunda. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['PESCAR', 'CON NIÑOS'], badge: 'QUE QUIERAN REPETIR', icon: 'gift' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'PICADAS FÁCILES', icon: 'fish', sub: 'Lo importante es que piquen' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CAÑA CORTA Y BOYA', icon: 'float', sub: 'Que la vean bien' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SALIDAS CORTAS', icon: 'clock', sub: 'Merienda y chaleco' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si vas a pescar con niños, haz esto y querrán repetir 👦👧🎣\n📌 Guárdalo y compártelo con quien tenga peques\n\n1️⃣ Busca un sitio con picadas fáciles, como un puerto con peces pequeños: lo importante es que piquen.\n2️⃣ Usa una caña corta y una boya grande que vean bien.\n3️⃣ Salidas cortas, de una o dos horas, con merienda y chaleco si hay agua profunda.\n\n💬 ¿Con qué edad empezaste tú? 👇' + CTA + '#pesca #pescaespaña #pescaconniños #familia #pescaenpuerto #pescadeportiva #consejosdepesca #fishing #topfishingtips' },
];
module.exports = { REELS9 };
