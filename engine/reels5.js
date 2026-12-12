// Tanda 5: invierno, técnica y básicos (15-17 nov)
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS5 = [
  { id: '37_carpa_invierno', theme: 'river',
    script: 'Carpa en invierno: cómo seguir pescándola con frío. Uno: con el agua fría la carpa come mucho menos, así que ceba poco. Un puñado es suficiente. Dos: busca las orillas que reciben el sol de la tarde, porque ahí el agua se calienta un poco más. Tres: usa cebos pequeños, como unos granos de maíz o un boilie pequeño. Cuatro: ten paciencia, las picadas son más suaves y más espaciadas. Sígueme para más trucos.',
    segs: [
      { at: 'Carpa en', kind: 'hook', lines: ['CARPA', 'EN INVIERNO', '¿CÓMO PESCARLA?'], badge: 'CON EL AGUA FRÍA', icon: 'carpa' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CEBA POCO', icon: 'thermo', sub: 'Con frío come mucho menos' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'ORILLAS AL SOL', icon: 'sunbank', sub: 'El agua se calienta más' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CEBOS PEQUEÑOS', icon: 'corn', sub: 'Maíz o boilie pequeño' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'PACIENCIA', icon: 'rodbend', sub: 'Picadas suaves y espaciadas' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Carpa en invierno: cómo seguir pescándola con frío 🐟❄️\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Ceba poco: con el agua fría come mucho menos.\n2️⃣ Busca orillas con sol de tarde: el agua se calienta un poco más.\n3️⃣ Cebos pequeños: unos granos de maíz o un boilie pequeño.\n4️⃣ Paciencia: las picadas son más suaves y espaciadas.\n\n⚠️ Licencia en regla y revisa la normativa de tu comunidad y del tramo.\n\n💬 ¿Pescas carpa en invierno? 👇' + CTA + '#pesca #pescaespaña #carpa #carpfishing #pescaeninvierno #pescaderio #embalse #trucosdepesca #fishing #topfishingtips' },

  { id: '38_blackbass_invierno', theme: 'river',
    script: 'Black bass en invierno: no lo des por perdido. Uno: con el frío se mueve poco, así que trabaja el señuelo muy despacio. Dos: búscalo más profundo y pegado a estructura, como piedras, troncos o caídas. Tres: un vinilo en montaje texas o un jig, arrastrado por el fondo con pausas largas. Cuatro: los días de sol, por la tarde, el agua se templa y puede estar más activo. Sígueme para más.',
    segs: [
      { at: 'Black bass', kind: 'hook', lines: ['BLACK BASS', 'EN INVIERNO', 'NO LO DES POR PERDIDO'], badge: 'ASÍ SIGUE PICANDO', icon: 'blackbass' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MUY DESPACIO', icon: 'thermo', sub: 'Con frío se mueve poco' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'HONDO Y EN ESTRUCTURA', icon: 'structure', sub: 'Piedras · troncos · caídas' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'TEXAS O JIG', icon: 'texas', sub: 'Por el fondo, pausas largas' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'TARDES DE SOL', icon: 'sun', sub: 'El agua se templa' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Black bass en invierno: no lo des por perdido 🎣❄️\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Trabaja el señuelo muy despacio: con frío se mueve poco.\n2️⃣ Búscalo más profundo y pegado a estructura: piedras, troncos, caídas.\n3️⃣ Vinilo en texas o jig, por el fondo y con pausas largas.\n4️⃣ Tardes de sol: el agua se templa y puede estar más activo.\n\n⚠️ El black bass es especie exótica invasora: consulta la normativa de tu comunidad sobre su pesca y si se puede devolver.\n\n💬 ¿Texas o jig? 👇' + CTA + '#pesca #pescaespaña #blackbass #bassfishing #pescaeninvierno #texasrig #embalse #señuelos #fishing #topfishingtips' },

  { id: '39_fluorocarbono', theme: 'day',
    script: '¿Para qué sirve el bajo de fluorocarbono? Uno: en el agua se ve menos que el nailon, y eso ayuda con peces desconfiados y agua clara. Dos: aguanta mejor el roce contra piedras, conchas y rocas. Tres: se hunde, así que va bien para pescar a fondo. Ojo: es más rígido, así que moja siempre el nudo antes de apretarlo. Sígueme para más trucos.',
    segs: [
      { at: '¿Para qué', kind: 'hook', lines: ['¿PARA QUÉ', 'SIRVE EL', 'FLUOROCARBONO?'], badge: 'EL BAJO DE LÍNEA', icon: 'fluoro' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'SE VE MENOS', icon: 'fluoro', sub: 'Agua clara y peces desconfiados' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'AGUANTA EL ROCE', icon: 'structure', sub: 'Piedras, conchas y rocas' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SE HUNDE', icon: 'leader', sub: 'Ideal para pescar a fondo' },
      { at: 'Ojo:', kind: 'tip', n: '!', title: 'MOJA EL NUDO', icon: 'knot', sub: 'Es más rígido' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Para qué sirve el bajo de fluorocarbono? 🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Se ve menos que el nailon en el agua: ayuda con agua clara y peces desconfiados.\n2️⃣ Aguanta mejor el roce con piedras, conchas y rocas.\n3️⃣ Se hunde: va bien para pescar a fondo.\n⚠️ Es más rígido: moja siempre el nudo antes de apretarlo.\n\n💬 ¿Usas fluoro o nailon? 👇' + CTA + '#pesca #pescaespaña #fluorocarbono #bajodelinea #montajes #spinning #trucosdepesca #consejosdepesca #fishing #topfishingtips' },

  { id: '40_nudo_clinch', theme: 'day',
    script: 'El nudo clinch mejorado, para atar el anzuelo o el señuelo. Uno: pasa el hilo por el ojal. Dos: da cinco o seis vueltas alrededor del hilo principal. Tres: mete la punta por el lazo que queda junto al ojal, y luego por el lazo grande que se acaba de formar. Cuatro: moja el nudo, aprieta despacio y corta el sobrante. Guárdalo y sígueme para más.',
    segs: [
      { at: 'El nudo', kind: 'hook', lines: ['NUDO', 'CLINCH', 'MEJORADO'], badge: 'EL QUE NO FALLA', icon: 'knot' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'POR EL OJAL', icon: 'oldhook', args: [''], sub: 'Pasa el hilo' },
      { at: 'Dos:', kind: 'tip', n: '2', title: '5-6 VUELTAS', icon: 'knot', sub: 'Alrededor del hilo principal' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'POR LOS 2 LAZOS', icon: 'knot', sub: 'Primero el pequeño, luego el grande' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'MOJA Y APRIETA', icon: 'pliers', sub: 'Despacio · corta el sobrante' },
      { at: 'Guárdalo', kind: 'cta' }
    ],
    caption: 'El nudo clinch mejorado: para atar anzuelo o señuelo 🪢\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Pasa el hilo por el ojal.\n2️⃣ Da 5 o 6 vueltas alrededor del hilo principal.\n3️⃣ Mete la punta por el lazo junto al ojal y luego por el lazo grande.\n4️⃣ Moja el nudo, aprieta despacio y corta el sobrante.\n\n💬 ¿Clinch o palomar? 👇' + CTA + '#pesca #pescaespaña #nudosdepesca #nudoclinch #montajes #trucosdepesca #pescaprincipiantes #consejosdepesca #fishing #topfishingtips' },

  { id: '41_lucio_invierno', theme: 'river',
    script: 'Lucio en invierno: así se pesca. Uno: usa señuelos grandes, como vinilos o cucharillas grandes. Es un depredador que caza presas de buen tamaño. Dos: recoge despacio y con pausas, que con el frío no persigue mucho. Tres: pon siempre un bajo de acero o de fluorocarbono grueso, porque sus dientes cortan el hilo normal. Cuatro: busca remansos cerca de vegetación o de estructura. Sígueme para más.',
    segs: [
      { at: 'Lucio en', kind: 'hook', lines: ['LUCIO', 'EN INVIERNO', 'ASÍ SE PESCA'], badge: 'EL TIGRE DEL RÍO', icon: 'lucio' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'SEÑUELOS GRANDES', icon: 'spoon', sub: 'Vinilos o cucharillas grandes' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'DESPACIO Y CON PAUSAS', icon: 'thermo', sub: 'Con frío persigue poco' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'BAJO DE ACERO', icon: 'leader', sub: 'Sus dientes cortan el hilo' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'REMANSOS', icon: 'structure', sub: 'Cerca de vegetación o estructura' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Lucio en invierno: así se pesca 🐊🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Señuelos grandes: vinilos o cucharillas grandes.\n2️⃣ Recoge despacio y con pausas: con frío persigue poco.\n3️⃣ Bajo de acero o fluorocarbono grueso: sus dientes cortan el hilo normal.\n4️⃣ Busca remansos cerca de vegetación o estructura.\n\n⚠️ El lucio es especie exótica invasora: consulta la normativa de tu comunidad sobre su pesca.\n\n💬 ¿Has sacado alguno en invierno? 👇' + CTA + '#pesca #pescaespaña #lucio #pikefishing #pescaeninvierno #spinning #pescaderio #señuelos #fishing #topfishingtips' },

  { id: '42_kit_basico', theme: 'day',
    script: 'Lo que siempre llevo en la mochila de pesca. Uno: unos alicates, para quitar el anzuelo rápido y sin dañar al pez. Dos: bajo de línea de repuesto. Tres: un cortahilos. Cuatro: la licencia y el documento de identidad. Cinco: un frontal, para cuando se hace de noche. Y tú, ¿qué añadirías? Sígueme para más.',
    segs: [
      { at: 'Lo que', kind: 'hook', lines: ['LO QUE', 'SIEMPRE LLEVO', 'EN LA MOCHILA'], badge: 'KIT BÁSICO DE PESCA', icon: 'pliers' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'ALICATES', icon: 'pliers', sub: 'Desanzuelar rápido' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'BAJO DE REPUESTO', icon: 'leader', sub: 'Siempre de sobra' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CORTAHILOS', icon: 'knot', sub: 'Cortes limpios' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'LICENCIA Y DNI', icon: 'license', sub: 'Siempre encima' },
      { at: 'Cinco:', kind: 'tip', n: '5', title: 'FRONTAL', icon: 'lamp', sub: 'Para cuando anochece' },
      { at: 'Y tú,', kind: 'cta' }
    ],
    caption: 'Lo que siempre llevo en la mochila de pesca 🎒🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Alicates: para quitar el anzuelo rápido y sin dañar al pez.\n2️⃣ Bajo de línea de repuesto.\n3️⃣ Cortahilos.\n4️⃣ Licencia y documento de identidad.\n5️⃣ Frontal para cuando se hace de noche.\n\n💬 ¿Qué añadirías tú? 👇' + CTA + '#pesca #pescaespaña #materialdepesca #equipodepesca #pescaprincipiantes #consejosdepesca #trucosdepesca #spinning #fishing #topfishingtips' },

  { id: '43_lluvia_rio', theme: 'river',
    script: '¿Se puede pescar en el río después de la lluvia? Sí, y a veces muy bien. Uno: con la crecida, el agua baja turbia y arrastra comida, como lombrices e insectos. Dos: por eso la lombriz es un cebo muy natural esos días. Tres: busca orillas y remansos, donde el agua corre menos. Cuatro: si el río baja muy crecido, no te arriesgues y espera. Sígueme para más.',
    segs: [
      { at: '¿Se puede', kind: 'hook', lines: ['¿PESCAR', 'DESPUÉS', 'DE LLOVER?'], badge: 'A VECES ES LO MEJOR', icon: 'barbo' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'AGUA TURBIA', icon: 'tide', sub: 'Arrastra comida' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'LOMBRIZ', icon: 'worm', sub: 'El cebo más natural esos días' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ORILLAS Y REMANSOS', icon: 'structure', sub: 'Donde el agua corre menos' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'SI HAY CRECIDA, ESPERA', icon: 'warning', sub: 'Tu seguridad primero' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Se puede pescar en el río después de la lluvia? Sí, y a veces muy bien 🌧️🎣\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Con la crecida el agua baja turbia y arrastra comida: lombrices, insectos…\n2️⃣ Por eso la lombriz es un cebo muy natural esos días.\n3️⃣ Busca orillas y remansos, donde el agua corre menos.\n4️⃣ Si el río baja muy crecido, no te arriesgues: espera.\n\n⚠️ Respeta épocas de veda y los cebos permitidos en cada tramo: revisa la normativa de tu comunidad.\n\n💬 ¿Sales después de llover? 👇' + CTA + '#pesca #pescaespaña #pescaderio #barbo #lombriz #pescaconlluvia #trucosdepesca #consejosdepesca #fishing #topfishingtips' },

  { id: '44_lubina_temporal', theme: 'sunset',
    script: 'Lubina después de un temporal. Uno: cuando el mar empieza a bajar tras días de mala mar, queda mucha espuma y agua blanca, y ahí la lubina sale a comer. Dos: busca rocas y salientes donde rompe la ola. Tres: usa un minnow o un vinilo con algo de peso, para que el agua no te lo arrastre. Cuatro: nunca te pongas en una roca a la que llegue la ola. Tu seguridad, lo primero. Sígueme para más.',
    segs: [
      { at: 'Lubina después', kind: 'hook', lines: ['LUBINA', 'DESPUÉS DE', 'UN TEMPORAL'], badge: 'EL MEJOR MOMENTO', icon: 'lubina' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MAR BAJANDO', icon: 'foam', sub: 'Espuma y agua blanca' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'ROCAS Y SALIENTES', icon: 'structure', sub: 'Donde rompe la ola' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CON ALGO DE PESO', icon: 'minnow', sub: 'Minnow o vinilo' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'LEJOS DE LA OLA', icon: 'vest', sub: 'Tu seguridad, lo primero' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Lubina después de un temporal: el momento que no te puedes perder 🌊🐟\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Cuando el mar empieza a bajar tras días de mala mar, queda espuma y agua blanca: ahí sale a comer.\n2️⃣ Busca rocas y salientes donde rompe la ola.\n3️⃣ Minnow o vinilo con algo de peso para que el agua no lo arrastre.\n4️⃣ Nunca te pongas en una roca a la que llegue la ola.\n\n⚠️ Consulta el estado del mar y la normativa de tallas y cupos de tu comunidad.\n\n💬 ¿Sales después de temporal? 👇' + CTA + '#pesca #pescaespaña #lubina #spinning #rockfishing #lubinaaspinning #temporal #pescaenelmar #fishing #topfishingtips' },

  { id: '45_errores_principiante', theme: 'dawn',
    script: 'Errores de principiante que te hacen perder peces. Uno: el freno demasiado duro, y el hilo se rompe en el primer tirón. Dos: no revisar el nudo ni el bajo, que se desgastan con el uso. Tres: aflojar la tensión mientras peleas, y el anzuelo se suelta. Cuatro: sacar a pulso un pez grande. Para eso está la sacadera. Sígueme para más trucos.',
    segs: [
      { at: 'Errores de', kind: 'hook', lines: ['ERRORES', 'QUE TE HACEN', 'PERDER PECES'], badge: 'DE PRINCIPIANTE', icon: 'rodbend' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'FRENO DURO', icon: 'rodbend', sub: 'El hilo se rompe' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'NO REVISAR EL NUDO', icon: 'knot', sub: 'Nudo y bajo se desgastan' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AFLOJAR TENSIÓN', icon: 'jerk', sub: 'El anzuelo se suelta' },
      { at: 'Cuatro:', kind: 'tip', n: '4', title: 'SACAR A PULSO', icon: 'net', sub: 'Usa la sacadera' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Errores de principiante que te hacen perder peces 🎣❌\n📌 Guárdalo para tu próxima salida\n\n1️⃣ Freno demasiado duro: el hilo se rompe en el primer tirón.\n2️⃣ No revisar nudo ni bajo: se desgastan con el uso.\n3️⃣ Aflojar la tensión en la pelea: el anzuelo se suelta.\n4️⃣ Sacar a pulso un pez grande: para eso está la sacadera.\n\n💬 ¿Cuál te ha pasado? 😅👇' + CTA + '#pesca #pescaespaña #pescaprincipiantes #trucosdepesca #consejosdepesca #spinning #surfcasting #pescaderio #fishing #topfishingtips' }
];
if (typeof module !== 'undefined') module.exports = { REELS5 };
