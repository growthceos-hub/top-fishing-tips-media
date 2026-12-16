// Tanda 11 (16/12, extra): temas para enviar a alguien, formato "¿Cada cuánto…?" y errores
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS11 = [
  { id: '95_pescar_con_ninos', theme: 'day',
    script: 'Si vas a pescar con niños, haz esto o no querrán volver. Uno: un sitio cómodo y seguro, un espigón ancho y sin olas. Dos: anzuelo pequeño y gusana; que piquen rápido, aunque sean peces pequeños. Tres: salidas cortas, de una hora; si se aburren, a casa. Envíaselo a quien pesca con sus hijos. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['¿PESCAS', 'CON NIÑOS?'], badge: 'HAZ ESTO', icon: 'fish' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'SITIO SEGURO', icon: 'check', sub: 'Espigón ancho y sin olas' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'QUE PIQUEN RÁPIDO', icon: 'wormhook', sub: 'Anzuelo pequeño y gusana' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SALIDAS CORTAS', icon: 'clock', sub: 'Una hora y a casa' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si vas a pescar con niños, haz esto o no querrán volver 👦🎣\n📌 Guárdalo y envíaselo a quien pesca con sus hijos ❤️\n\n1️⃣ Un sitio cómodo y seguro: un espigón ancho y sin olas.\n2️⃣ Anzuelo pequeño y gusana: que piquen rápido, aunque sean peces pequeños.\n3️⃣ Salidas cortas, de una hora. Si se aburren, a casa.\n\n💬 ¿Con quién aprendiste tú a pescar? 👇' + CTA + '#pesca #pescaespaña #pescaconniños #pescaenfamilia #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '96_cada_cuanto_hilo', theme: 'sunset',
    script: '¿Cada cuánto hay que cambiar el hilo? Más a menudo de lo que crees. Uno: el nailon, una vez al año; antes si está rizado o blanquecino. Dos: el trenzado aguanta más, unos dos años; dale la vuelta en la bobina. Tres: el bajo de línea, en cuanto roce con piedras. Envíaselo al que lleva años con el mismo hilo. Sígueme para más.',
    segs: [
      { at: '¿Cada cuánto', kind: 'hook', lines: ['¿CADA CUÁNTO', 'SE CAMBIA EL HILO?'], badge: 'MÁS DE LO QUE CREES', icon: 'spool' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'NAILON: 1 AÑO', icon: 'curly', sub: 'Antes si está rizado o blanco' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'TRENZADO: 2 AÑOS', icon: 'spool', sub: 'Dale la vuelta en la bobina' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'BAJO DE LÍNEA', icon: 'rocks', sub: 'En cuanto roce con piedras' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cada cuánto hay que cambiar el hilo? 🧵 Más a menudo de lo que crees\n📌 Guárdalo y envíaselo al que lleva años con el mismo hilo 😅\n\n1️⃣ Nailon: una vez al año. Antes si está rizado o blanquecino.\n2️⃣ Trenzado: unos dos años. Dale la vuelta en la bobina.\n3️⃣ Bajo de línea: en cuanto roce con piedras.\n\n💬 ¿Cuándo cambiaste el tuyo por última vez? 👇' + CTA + '#pesca #pescaespaña #hilodepesca #trenzado #surfcasting #spinning #consejosdepesca #fishing #topfishingtips' },

  { id: '97_espantas_peces', theme: 'dawn',
    script: 'Por esto los peces se van en cuanto llegas. Uno: pisas fuerte en las rocas; el ruido llega al agua. Dos: de noche apuntas con la linterna al agua. Tres: tu sombra cae justo donde pescas. Envíaselo al que siempre espanta los peces. Sígueme para más.',
    segs: [
      { at: 'Por esto', kind: 'hook', lines: ['POR ESTO', 'SE VAN LOS PECES'], badge: 'EL 2 ES EL MÁS COMÚN', icon: 'fish' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'PISAS FUERTE', icon: 'rocks', sub: 'El ruido llega al agua' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'LUZ AL AGUA', icon: 'headlamp', sub: 'De noche, apunta al suelo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'TU SOMBRA', icon: 'sunicon', sub: 'Que no caiga donde pescas' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Por esto los peces se van en cuanto llegas 🐟💨\n📌 Guárdalo y envíaselo al que siempre espanta los peces 😅\n\n1️⃣ Pisas fuerte en las rocas: el ruido llega al agua.\n2️⃣ De noche apuntas con la linterna al agua.\n3️⃣ Tu sombra cae justo donde pescas.\n\n💬 ¿Cuál hacías tú? 👇' + CTA + '#pesca #pescaespaña #pescadesdeorilla #spinning #surfcasting #trucosdepesca #consejosdepesca #fishing #topfishingtips' },
];
module.exports = { REELS11, REELS9: REELS11 };
