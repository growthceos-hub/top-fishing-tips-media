// Tanda 10 (16/12): aplica el informe del 15/12, con temas para enviar a alguien, el formato "¿Cada cuánto…?" y un motivo para compartir
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS10 = [
  { id: '90_cambiar_anzuelo', theme: 'day',
    script: '¿Cada cuánto hay que cambiar el anzuelo? Casi nadie lo hace a tiempo. Uno: cuando pierde la punta; pásalo por la uña, y si resbala, cámbialo. Dos: en cuanto veas óxido, aunque sea poco. Tres: si se ha abierto o doblado después de un pez grande. Envíaselo al que nunca cambia los anzuelos. Sígueme para más.',
    segs: [
      { at: '¿Cada cuánto', kind: 'hook', lines: ['¿CADA CUÁNTO', 'SE CAMBIA EL ANZUELO?'], badge: 'CASI NADIE LO HACE', icon: 'hook' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'SIN PUNTA', icon: 'nail', sub: 'Si resbala en la uña, fuera' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CON ÓXIDO', icon: 'warning', sub: 'Aunque sea poco' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ABIERTO O DOBLADO', icon: 'hook', sub: 'Tras un pez grande' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cada cuánto hay que cambiar el anzuelo? 🪝 Casi nadie lo hace a tiempo\n📌 Guárdalo y envíaselo al que nunca cambia los anzuelos 😅\n\n1️⃣ Cuando pierde la punta: pásalo por la uña, y si resbala, cámbialo.\n2️⃣ En cuanto veas óxido, aunque sea poco.\n3️⃣ Si se ha abierto o doblado después de un pez grande.\n\n💬 ¿Cada cuánto los cambias tú? 👇' + CTA + '#pesca #pescaespaña #anzuelos #trucosdepesca #surfcasting #spinning #consejosdepesca #fishing #topfishingtips' },

  { id: '91_lo_que_ensena_abuelo', theme: 'sunset',
    script: 'Lo que te enseña un pescador de toda la vida y no viene en ningún vídeo. Uno: mira el mar antes de montar la caña; el agua te dice dónde están los peces. Dos: el cebo, siempre fresco; un cebo malo no pesca. Tres: paciencia, pero no te quedes en un sitio muerto toda la tarde. Mándaselo a quien te enseñó a pescar. Sígueme para más.',
    segs: [
      { at: 'Lo que', kind: 'hook', lines: ['LO QUE ENSEÑA', 'UN PESCADOR DE SIEMPRE'], badge: 'Y NO VIENE EN VÍDEOS', icon: 'rodbend' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MIRA EL MAR', icon: 'waves', sub: 'Antes de montar la caña' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'CEBO FRESCO', icon: 'worm', sub: 'Un cebo malo no pesca' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'PACIENCIA, CON CABEZA', icon: 'clock', sub: 'Sitio muerto, cambia' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Lo que te enseña un pescador de toda la vida y no viene en ningún vídeo 👴🎣\n📌 Mándaselo a quien te enseñó a pescar ❤️\n\n1️⃣ Mira el mar antes de montar la caña: el agua te dice dónde están los peces.\n2️⃣ El cebo, siempre fresco. Un cebo malo no pesca.\n3️⃣ Paciencia, pero no te quedes en un sitio muerto toda la tarde.\n\n💬 ¿Quién te enseñó a pescar a ti? 👇' + CTA + '#pesca #pescaespaña #abuelo #padre #pescadeportiva #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '92_empezar_a_pescar', theme: 'dawn',
    script: '¿Quieres empezar a pescar en el mar? Esto es todo lo que necesitas. Uno: una caña de tres a cuatro metros y un carrete mediano. Dos: una boya o un plomo, anzuelos pequeños y gusana o coreana de cebo. Tres: la licencia de pesca recreativa de tu comunidad; se saca por internet. Envíaselo a quien quiera empezar. Sígueme para más.',
    segs: [
      { at: '¿Quieres', kind: 'hook', lines: ['¿QUIERES', 'EMPEZAR A PESCAR?'], badge: 'TODO LO QUE NECESITAS', icon: 'tackle' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CAÑA DE 3 A 4 M', icon: 'rodbend', sub: 'Y un carrete mediano' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'BOYA O PLOMO', icon: 'float', sub: 'Anzuelo pequeño y gusana' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'LICENCIA', icon: 'file', sub: 'La de tu comunidad, por internet' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Quieres empezar a pescar en el mar? Esto es todo lo que necesitas 🎣🌊\n📌 Envíaselo a quien quiera empezar\n\n1️⃣ Una caña de 3 a 4 metros y un carrete mediano.\n2️⃣ Una boya o un plomo, anzuelos pequeños y gusana o coreana de cebo.\n3️⃣ La licencia de pesca recreativa de tu comunidad: se saca por internet.\n\n💬 ¿Con qué empezaste tú? 👇' + CTA + '#pesca #pescaespaña #empezarapescar #principiantes #pescadesdeorilla #licenciadepesca #consejosdepesca #fishing #topfishingtips' },

  { id: '93_limpiar_carrete', theme: 'day',
    script: '¿Cada cuánto hay que limpiar el carrete? Si pescas en el mar, más de lo que crees. Uno: después de cada salida, agua dulce por encima, sin chorro a presión. Dos: al guardarlo, afloja el freno; si no, se estropea. Tres: una vez al año, desmóntalo y engrásalo, o llévalo a la tienda. Envíaselo al que deja el carrete con sal. Sígueme para más.',
    segs: [
      { at: '¿Cada cuánto', kind: 'hook', lines: ['¿CADA CUÁNTO', 'SE LIMPIA EL CARRETE?'], badge: 'MÁS DE LO QUE CREES', icon: 'reel' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'CADA SALIDA', icon: 'tap', sub: 'Agua dulce, sin presión' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'AFLOJA EL FRENO', icon: 'reel', sub: 'Al guardarlo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'ENGRASE ANUAL', icon: 'calendar', sub: 'O llévalo a la tienda' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿Cada cuánto hay que limpiar el carrete? ⚙️🧂 Si pescas en el mar, más de lo que crees\n📌 Guárdalo y envíaselo al que deja el carrete con sal 😅\n\n1️⃣ Después de cada salida: agua dulce por encima, sin chorro a presión.\n2️⃣ Al guardarlo, afloja el freno. Si no, se estropea.\n3️⃣ Una vez al año, desmóntalo y engrásalo, o llévalo a la tienda.\n\n💬 ¿Tú lo limpias? Sé sincero 👇' + CTA + '#pesca #pescaespaña #carrete #mantenimiento #surfcasting #spinning #consejosdepesca #fishing #topfishingtips' },

  { id: '94_no_pescas_lubinas', theme: 'dawn',
    script: 'Por esto no pescas lubinas. Uno: vas con el mar en calma y el agua clara; la lubina busca espuma y agua movida. Dos: vas a mediodía; las mejores horas son el amanecer y el anochecer. Tres: recoges el señuelo siempre igual; cambia la velocidad y haz paradas. Envíaselo al que nunca saca una. Sígueme para más.',
    segs: [
      { at: 'Por esto', kind: 'hook', lines: ['POR ESTO', 'NO PESCAS LUBINAS'], badge: 'EL 3 ES EL MÁS COMÚN', icon: 'lubina' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'MAR EN CALMA', icon: 'foam', sub: 'Busca espuma y agua movida' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'A MEDIODÍA', icon: 'sunicon', sub: 'Mejor amanecer y anochecer' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'SIEMPRE IGUAL', icon: 'reel', sub: 'Cambia el ritmo y para' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Por esto no pescas lubinas 🐟❌\n📌 Guárdalo y envíaselo al que nunca saca una 😅\n\n1️⃣ Vas con el mar en calma y el agua clara: la lubina busca espuma y agua movida.\n2️⃣ Vas a mediodía: las mejores horas son el amanecer y el anochecer.\n3️⃣ Recoges el señuelo siempre igual: cambia la velocidad y haz paradas.\n\n💬 ¿Cuál fallabas tú? 👇' + CTA + '#pesca #pescaespaña #lubina #spinning #señuelos #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },
];
module.exports = { REELS10, REELS9: REELS10 };
