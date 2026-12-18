// Tanda 12 (18/12): formato lista 1-2-3 con gancho de curiosidad
const CTA = '\n➡️ Sígueme @top.fishing.tips: un truco nuevo cada día 🎣\n\n';
const REELS12 = [
  { id: '98_mejor_hora_marea', theme: 'dawn',
    script: '¿A qué hora se pesca mejor? Depende de la marea, no del reloj. Uno: las dos horas antes de la pleamar. Dos: la primera hora de bajada. Tres: si coincide con el amanecer o el anochecer, mejor todavía. Envíaselo a quien siempre va a la hora mala. Sígueme para más.',
    segs: [
      { at: '¿A qué', kind: 'hook', lines: ['¿A QUÉ HORA', 'SE PESCA MEJOR?'], badge: 'MIRA LA MAREA', icon: 'tide' },
      { at: 'Uno:', kind: 'tip', n: '1', title: '2 H ANTES DE PLEAMAR', icon: 'tide', sub: 'El agua sube y los peces entran' },
      { at: 'Dos:', kind: 'tip', n: '2', title: '1ª HORA DE BAJADA', icon: 'waves', sub: 'Todavía hay corriente' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'CON AMANECER', icon: 'sunicon', sub: 'O anochecer: mejor todavía' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: '¿A qué hora se pesca mejor? 🌊 Depende de la marea, no del reloj\n📌 Guárdalo y envíaselo a quien siempre va a la hora mala 😅\n\n1️⃣ Las dos horas antes de la pleamar.\n2️⃣ La primera hora de bajada.\n3️⃣ Si coincide con el amanecer o el anochecer, mejor todavía.\n\n💬 ¿A qué hora sueles ir tú? 👇' + CTA + '#pesca #pescaespaña #mareas #surfcasting #spinning #lubina #consejosdepesca #fishing #topfishingtips' },

  { id: '99_calamar_noche', theme: 'sunset',
    script: 'Si quieres pescar calamares, haz esto. Uno: ve al anochecer; es cuando más se acercan. Dos: busca zonas de puerto con luz en el agua. Tres: deja bajar la potera y recoge con tirones suaves y pausas; pican en la pausa. Envíaselo a tu compañero de pesca. Sígueme para más.',
    segs: [
      { at: 'Si quieres', kind: 'hook', lines: ['¿QUIERES', 'CALAMARES?'], badge: 'HAZ ESTO', icon: 'squid' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'AL ANOCHECER', icon: 'night', sub: 'Cuando más se acercan' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'LUZ EN EL AGUA', icon: 'headlamp', sub: 'Zonas iluminadas del puerto' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'TIRÓN Y PAUSA', icon: 'egi', sub: 'Pican en la pausa' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si quieres pescar calamares, haz esto 🦑🎣\n📌 Guárdalo y envíaselo a tu compañero de pesca\n\n1️⃣ Ve al anochecer: es cuando más se acercan.\n2️⃣ Busca zonas de puerto con luz en el agua.\n3️⃣ Deja bajar la potera y recoge con tirones suaves y pausas. Pican en la pausa.\n\n💬 ¿Cuántos sacaste la última vez? 👇' + CTA + '#pesca #pescaespaña #calamar #eging #potera #pescanocturna #consejosdepesca #fishing #topfishingtips' },

  { id: '100_pescar_con_frio', theme: 'day',
    script: 'Si vas a pescar con este frío, lleva esto. Uno: ropa por capas; mejor tres finas que una gorda. Dos: guantes sin dedos, para poder montar el cebo. Tres: un termo con algo caliente; parece una tontería, pero aguantas el doble. Envíaselo al que siempre pasa frío. Sígueme para más.',
    segs: [
      { at: 'Si vas', kind: 'hook', lines: ['¿PESCAS', 'CON FRÍO?'], badge: 'LLEVA ESTO', icon: 'snow' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'ROPA POR CAPAS', icon: 'layers', sub: 'Tres finas mejor que una gorda' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'GUANTES SIN DEDOS', icon: 'gloves', sub: 'Para montar el cebo' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'UN TERMO', icon: 'thermo', sub: 'Aguantas el doble' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Si vas a pescar con este frío, lleva esto 🥶🎣\n📌 Guárdalo y envíaselo al que siempre pasa frío 😅\n\n1️⃣ Ropa por capas: mejor tres finas que una gorda.\n2️⃣ Guantes sin dedos, para poder montar el cebo.\n3️⃣ Un termo con algo caliente: aguantas el doble.\n\n💬 ¿Qué no te falta a ti en invierno? 👇' + CTA + '#pesca #pescaespaña #pescaeninvierno #surfcasting #spinning #pescadesdeorilla #consejosdepesca #fishing #topfishingtips' },

  { id: '101_tras_temporal', theme: 'sunset',
    script: 'Después de un temporal, no te quedes en casa. Uno: espera a que el mar baje un poco; nunca te juegues la vida. Dos: busca la espuma y el agua revuelta cerca de la orilla. Tres: ahí entra la lubina a comer lo que ha removido el mar. Envíaselo a quien pesca contigo. Sígueme para más.',
    segs: [
      { at: 'Después', kind: 'hook', lines: ['DESPUÉS DE', 'UN TEMPORAL'], badge: 'NO TE QUEDES EN CASA', icon: 'waves' },
      { at: 'Uno:', kind: 'tip', n: '1', title: 'QUE BAJE EL MAR', icon: 'warning', sub: 'Nunca te juegues la vida' },
      { at: 'Dos:', kind: 'tip', n: '2', title: 'BUSCA LA ESPUMA', icon: 'foam', sub: 'Agua revuelta en la orilla' },
      { at: 'Tres:', kind: 'tip', n: '3', title: 'AHÍ ESTÁ LA LUBINA', icon: 'lubina', sub: 'Come lo que remueve el mar' },
      { at: 'Sígueme', kind: 'cta' }
    ],
    caption: 'Después de un temporal, no te quedes en casa 🌊🎣\n📌 Guárdalo y envíaselo a quien pesca contigo\n\n1️⃣ Espera a que el mar baje un poco. Nunca te juegues la vida.\n2️⃣ Busca la espuma y el agua revuelta cerca de la orilla.\n3️⃣ Ahí entra la lubina a comer lo que ha removido el mar.\n\n💬 ¿Has pescado alguna vez después de un temporal? 👇' + CTA + '#pesca #pescaespaña #lubina #spinning #surfcasting #temporal #consejosdepesca #fishing #topfishingtips' },
];
module.exports = { REELS12, REELS9: REELS12 };
