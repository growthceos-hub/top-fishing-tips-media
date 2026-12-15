// Tanda de carruseles 28-33 (6 slides: portada + 4 + cierre)
module.exports = [
  {
    id: '28_errores_novato', theme: 'sunset', coverIcon: 'cross', tag: 'EL 4 LO HACE CASI TODO EL MUNDO',
    hook: [{ t: '4 ERRORES' }, { t: 'QUE TE HACEN', }, { t: 'PERDER PECES', y: 1, big: 1 }],
    items: [
      { num: 1, title: 'Freno muy apretado', rows: [
        { icon: 'reel', b: 'El hilo revienta', s: 'En la arrancada del pez, sin aviso' },
        { icon: 'check', b: 'Ajústalo a 1/3', s: 'De la resistencia del hilo, más o menos' }] },
      { num: 2, title: 'Clavar demasiado pronto', rows: [
        { icon: 'rodbend', b: 'Toque y tirón', s: 'Le quitas el cebo antes de tragar' },
        { icon: 'clock', b: 'Espera a que tire', s: 'Que la puntera se doble y se quede' }] },
      { num: 3, title: 'Anzuelo sin punta', rows: [
        { icon: 'hook', b: 'Rocas = punta roma', s: 'Picada que no se queda clavada' },
        { icon: 'nail', b: 'Prueba de la uña', s: 'Si resbala, cambia el anzuelo' }] },
      { num: 4, title: 'Hacer ruido en la orilla', rows: [
        { icon: 'warning', b: 'Pisotones y linterna', s: 'Los peces de orilla se espantan' },
        { icon: 'calm', b: 'Silencio y sombra', s: 'Sin luz al agua y sin golpes' }] },
    ],
    final: { title: '¿Cuál cometías tú?', text: 'Dímelo en comentarios. El 1 y el 2 son los que más peces cuestan.' },
    caption: '4 errores que te hacen perder peces (el 4 lo hace casi todo el mundo) 🎣❌\n\n1️⃣ Freno muy apretado\n2️⃣ Clavar demasiado pronto\n3️⃣ Anzuelo sin punta\n4️⃣ Hacer ruido en la orilla\n\n¿Cuál cometías tú? Dímelo en comentarios 👇\n📌 Guárdalo y compártelo con tu compañero de pesca\n👉 Sígueme para más trucos de pesca\n\n#pesca #pescaespaña #pescadesdecosta #surfcasting #spinning #trucosdepesca #pescador #pescamar #fishing #fishingspain',
  },
  {
    id: '29_regalo_pescador', theme: 'xmas', coverIcon: 'gift', tag: 'TODO POR MENOS DE 20 €',
    hook: [{ t: '¿TU PAREJA' }, { t: 'PESCA?' , y: 1, big: 1 }, { t: 'REGÁLALE ESTO' }],
    items: [
      { num: 1, title: 'Para pescar de noche', rows: [
        { icon: 'headlamp', b: 'Linterna frontal', s: 'Con luz roja: no espanta a los peces' },
        { icon: 'beanie', b: 'Gorro y braga', s: 'El frío en la roca no perdona' }] },
      { num: 2, title: 'Para el día a día', rows: [
        { icon: 'pliers', b: 'Alicates de pesca', s: 'Para quitar anzuelos sin dañar' },
        { icon: 'scissors', b: 'Tijeras de trenzado', s: 'El trenzado no se corta con cualquiera' }] },
      { num: 3, title: 'Para organizarse', rows: [
        { icon: 'tackle', b: 'Caja de señuelos', s: 'Siempre falta una más' },
        { icon: 'gloves', b: 'Guantes de pesca', s: 'Agarre y manos calientes' }] },
      { num: 4, title: 'El que siempre acierta', rows: [
        { icon: 'leader', b: 'Bobina de fluorocarbono', s: 'Todo pescador gasta bajo de línea' },
        { icon: 'glasses', b: 'Gafas polarizadas', s: 'Para ver el fondo y los peces' }] },
    ],
    final: { title: 'Regalo acertado', text: 'Ninguno falla. Envíaselo a quien tenga que hacerte el regalo.', share: 'con quien te tiene que regalar' },
    caption: 'Si tu pareja pesca, regálale esto 🎁🎣 (todo por menos de 20 €)\n\n🔦 Linterna frontal con luz roja\n🧢 Gorro y braga\n🪝 Alicates de pesca\n✂️ Tijeras de trenzado\n🧰 Caja de señuelos\n🧤 Guantes\n🧵 Bobina de fluorocarbono\n🕶️ Gafas polarizadas\n\n📤 Envíaselo a quien te tiene que regalar 😏\n👉 Sígueme para más trucos de pesca\n\n#regalospesca #navidad #pesca #pescador #regalosnavidad #pescaespaña #surfcasting #spinning #fishing',
  },
  {
    id: '30_cada_cuanto', theme: 'day', coverIcon: 'calendar', tag: 'LA CHULETA QUE NADIE TE DA',
    hook: [{ t: '¿CADA CUÁNTO' }, { t: 'SE CAMBIA', }, { t: 'CADA COSA?', y: 1, big: 1 }],
    items: [
      { num: 1, title: 'El hilo', rows: [
        { big: '1 año', b: 'Nailon', s: 'Antes si está rizado, blanco o con rozaduras' },
        { big: '2 años', b: 'Trenzado', s: 'Dale la vuelta en la bobina y dura el doble' }] },
      { num: 2, title: 'El bajo de línea', rows: [
        { icon: 'leader', b: 'Cada salida', s: 'Pásalo entre los dedos: si raspa, fuera' },
        { icon: 'fish', b: 'Tras cada pez grande', s: 'Los dientes y las rocas lo dañan' }] },
      { num: 3, title: 'Los anzuelos', rows: [
        { icon: 'nail', b: 'Cuando pierdan punta', s: 'Prueba de la uña: si resbala, cámbialo' },
        { icon: 'salt', b: 'Si tienen óxido', s: 'Un anzuelo oxidado se abre con el pez' }] },
      { num: 4, title: 'Carrete y caña', rows: [
        { icon: 'tap', b: 'Agua dulce siempre', s: 'Después de cada salida al mar' },
        { icon: 'reel', b: 'Engrase 1 vez al año', s: 'Y revisa las anillas con un algodón' }] },
    ],
    final: { title: 'Guárdate la chuleta', text: 'Con esto tu equipo te dura años y no pierdes el pez de tu vida por un hilo viejo.' },
    caption: '¿Cada cuánto se cambia cada cosa? 🧵🪝 La chuleta que nadie te da\n\n🧵 Nailon: 1 año (antes si está rizado o blanco)\n🧵 Trenzado: 2 años (dale la vuelta en la bobina)\n🎣 Bajo de línea: cada salida si raspa\n🪝 Anzuelos: cuando pierdan punta o tengan óxido\n⚙️ Carrete: agua dulce siempre y engrase 1 vez al año\n\n📌 Guárdalo para tu próxima salida\n👉 Sígueme para más trucos de pesca\n\n#pesca #trucosdepesca #pescaespaña #surfcasting #spinning #mantenimiento #pescador #fishing',
  },
  {
    id: '31_que_pescar_invierno', theme: 'winter', coverIcon: 'snow', tag: 'EN EL MAR, EN ESPAÑA',
    hook: [{ t: 'QUÉ SE PESCA' }, { t: 'EN INVIERNO', y: 1, big: 1 }, { t: '(Y CÓMO)' }],
    items: [
      { num: 1, title: 'Lubina', rows: [
        { icon: 'lubina', k: .42, b: 'Con mar movida', s: 'Espuma y agua revuelta tras temporal' },
        { icon: 'night', b: 'Amanecer y noche', s: 'Señuelo o gusana en la orilla' }] },
      { num: 2, title: 'Calamar', rows: [
        { icon: 'squid', b: 'Puertos de noche', s: 'Donde hay luz sobre el agua' },
        { icon: 'egi', b: 'Potera o egi', s: 'Recogida lenta con tirones suaves' }] },
      { num: 3, title: 'Sargo', rows: [
        { icon: 'rocks', b: 'Pegado a las rocas', s: 'Con algo de mar, nunca en calma total' },
        { icon: 'worm', b: 'Cebo natural', s: 'Gusana, cangrejo o mejillón' }] },
      { num: 4, title: 'Lisa', rows: [
        { icon: 'lisa', k: .42, b: 'Todo el año', s: 'En puertos y desembocaduras' },
        { icon: 'bread', b: 'Pan y engodo', s: 'Boya fina y anzuelo pequeño' }] },
    ],
    final: { title: 'El frío no es excusa', text: 'Busca horas de luz baja y mar con algo de movimiento. Abrígate bien.' },
    caption: 'Qué se pesca en invierno en el mar (y cómo) ❄️🎣\n\n🐟 Lubina: con mar movida, al amanecer o de noche\n🦑 Calamar: en puertos con luz, de noche\n🐟 Sargo: pegado a las rocas con algo de mar\n🐟 Lisa: todo el año, con pan y engodo\n\n¿Qué pescas tú en invierno? 👇\n📌 Guárdalo y compártelo con tu compañero de pesca\n👉 Sígueme para más trucos de pesca\n\n#pescainvierno #pesca #lubina #calamar #sargo #pescaespaña #surfcasting #spinning #fishing',
  },
  {
    id: '32_que_nudo', theme: 'dawn', coverIcon: 'hook', tag: 'EL 3 ES EL MÁS FUERTE',
    hook: [{ t: '¿QUÉ NUDO' }, { t: 'USO PARA', }, { t: 'CADA COSA?', y: 1, big: 1 }],
    items: [
      { num: 1, title: 'Anzuelo o emerillón', rows: [
        { icon: 'hook', b: 'Palomar', s: 'Fácil, rápido y muy resistente' },
        { icon: 'circlehook', b: 'Clinch mejorado', s: 'Para nailon fino y anzuelos pequeños' }] },
      { num: 2, title: 'Unir dos hilos', rows: [
        { icon: 'spool', b: 'Doble uni', s: 'Une hilos de distinto grosor' },
        { big: '1:1', bigFill: '#1F7A86', b: 'Nudo de sangre', s: 'Para hilos de grosor parecido' }] },
      { num: 3, title: 'Trenzado a fluoro', rows: [
        { icon: 'reel', b: 'Nudo FG', s: 'Fino y fuerte: pasa por las anillas' },
        { icon: 'check', b: 'Alternativa fácil', s: 'Doble uni con más vueltas en el trenzado' }] },
      { num: 4, title: 'El truco que falla todo el mundo', rows: [
        { icon: 'drop', b: 'Moja el nudo', s: 'Saliva o agua antes de apretar' },
        { icon: 'scissors', b: 'Deja 3 mm al cortar', s: 'Si cortas a ras, el nudo se suelta' }] },
    ],
    final: { title: 'Nudos que no fallan', text: 'Practica el palomar en casa: en la roca, con frío, no hay tiempo para aprender.' },
    caption: '¿Qué nudo uso para cada cosa? 🪢🎣\n\n🪝 Anzuelo o emerillón: palomar o clinch mejorado\n🧵 Unir dos hilos: doble uni o nudo de sangre\n🔗 Trenzado a fluoro: nudo FG\n💧 Truco: moja el nudo antes de apretar y deja 3 mm al cortar\n\n¿Cuál usas tú? 👇\n📌 Guárdalo para tu próxima salida\n👉 Sígueme para más trucos de pesca\n\n#nudosdepesca #pesca #trucosdepesca #pescaespaña #surfcasting #spinning #pescador #fishing',
  },
  {
    id: '33_grosor_hilo', theme: 'day', coverIcon: 'spool', tag: 'GUÁRDALO ANTES DE COMPRAR',
    hook: [{ t: '¿QUÉ GROSOR' }, { t: 'DE HILO', y: 1, big: 1 }, { t: 'USO?' }],
    items: [
      { num: 1, title: 'Pesca de puerto', rows: [
        { big: '0,18', bigFill: '#1F7A86', b: 'Lisas y peces pequeños', s: 'Entre 0,18 y 0,22 mm de nailon' },
        { big: '0,25', bigFill: '#1F7A86', b: 'Doradas y sargos', s: 'Bajo de 0,25 a 0,30 mm' }] },
      { num: 2, title: 'Surfcasting', rows: [
        { big: '0,30', bigFill: '#1F7A86', b: 'Línea madre', s: 'Entre 0,30 y 0,35 mm de nailon' },
        { big: '0,57', bigFill: '#E4572E', b: 'Puente o shock leader', s: 'Para lanzar plomo fuerte sin romper' }] },
      { num: 3, title: 'Spinning a lubina', rows: [
        { big: 'PE 1', bigFill: '#1F7A86', b: 'Trenzado PE 0,8–1,2', s: 'Lanza más lejos y nota todo' },
        { big: '0,30', bigFill: '#1F7A86', b: 'Bajo de fluoro', s: 'Entre 0,28 y 0,35 mm, 1 m o más' }] },
      { num: 4, title: 'Calamar (eging)', rows: [
        { big: 'PE 0,6', bigFill: '#1F7A86', b: 'Trenzado fino', s: 'PE 0,6–0,8 para lanzar la potera' },
        { big: '0,22', bigFill: '#1F7A86', b: 'Bajo de fluoro', s: 'Entre 0,22 y 0,26 mm' }] },
    ],
    final: { title: 'Regla de oro', text: 'Cuanto más fino, más picadas. Cuanto más grueso, menos roturas. Equilibra según el fondo.' },
    caption: '¿Qué grosor de hilo uso? 🧵 La chuleta para no fallar\n\n⚓ Puerto: 0,18–0,22 (lisas) · bajo 0,25–0,30 (doradas y sargos)\n🌊 Surfcasting: línea madre 0,30–0,35 + puente ~0,57\n🐟 Spinning lubina: PE 0,8–1,2 + fluoro 0,28–0,35\n🦑 Calamar: PE 0,6–0,8 + fluoro 0,22–0,26\n\n📌 Guárdalo antes de ir a la tienda\n👉 Sígueme para más trucos de pesca\n\n#pesca #hilodepesca #trucosdepesca #surfcasting #spinning #eging #pescaespaña #fishing',
  },
];
