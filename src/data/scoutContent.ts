import type {
  AkelaEntry,
  BioId,
  Biography,
  GlossaryItem,
  QuizQuestion,
  StageId,
  StageStory,
} from '../types/scout';

// ───────────────────────────────────────────────────────────────────────────
// 1. CUENTOS EXTENSOS POR ETAPA (Kipling + Manual de Lobatos BP, 1916)
// ───────────────────────────────────────────────────────────────────────────

export const EXTENDED_STORIES: Record<StageId, StageStory> = {
  lobezno: {
    title: 'Los Hermanos de Mowgli y la Roca del Consejo',
    pill: 'Etapa 1 · Lobezno (1ª y 2ª Dentellada)',
    keywords: [
      { word: 'Akela', def: 'El gran lobo gris y solitario, jefe de la Manada del Seeonee. Significa «el que está solo».' },
      { word: 'Raksha', def: 'Mamá Loba. Su nombre significa «demonio» porque defendió a Mowgli con valentía ante Shere Khan.' },
      { word: 'Seeonee', def: 'Las colinas y selvas de la India donde vive el Pueblo Libre de los lobos.' },
      { word: 'Roca del Consejo', def: 'Peña donde Akela reúne a la Manada cada luna llena para tomar acuerdos.' },
      { word: 'Baloo', def: 'El oso pardo sabio que enseña la Ley de la Selva a los cachorros.' },
      { word: 'Bagheera', def: 'La pantera negra ágil y valiente que pagó un toro para que Mowgli fuera aceptado.' },
      { word: 'Tabaqui', def: 'El chacal adulador que busca sobras y nunca trabaja en equipo.' },
      { word: 'Shere Khan', def: 'El tigre cojo (Lungri) que se quemó la pata en una fogata y no respeta la Ley.' },
    ],
    sections: [
      'En una noche cálida en las colinas del Seeonee, un enorme tigre cojo llamado Shere Khan buscaba comida cerca del campamento de un leñador. Por mirar solo su presa, pisó unas brasas encendidas y huyó rugiendo y cojeando. El pequeño niño humano quedó solo y caminó sin miedo hasta la cueva de Papá Lobo y Mamá Loba (Raksha).',
      'Papá Lobo levantó al niño con suavidad entre sus cuatro cachorros. Poco después llegó Tabaqui, el chacal adulador, seguido por Shere Khan, cuya enorme cabeza apenas cabía en la entrada estrecha de la cueva. Mamá Loba se plantó firme y lo llamó Mowgli, «la rana», prometiendo protegerlo como a un hijo.',
      'En la noche de luna llena, la Manada se reunió en la Roca del Consejo. Según la Ley de la Selva, dos miembros debían hablar por el cachorro humano. Baloo, el oso pardo maestro de la Ley, alzó su voz gruesa. Luego Bagheera, la pantera negra, ofreció un toro recién cazado. Así Mowgli fue aceptado en el Pueblo Libre.',
      'Como ocurre con cada Lobezno que llega a la Manada, Mowgli empezó sin saber cazar ni conocer las reglas. En la Selva aprendió a escuchar a los Viejos Lobos, a formar en el Círculo de Parada y a saludar con los dos dedos como las orejas atentas del lobo. Ese es el comienzo de tu propio recorrido.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El niño en la entrada de la cueva',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'En una noche cálida en las colinas del Seeonee, un enorme tigre llamado Shere Khan (al que también llamaban Lungri por haber nacido cojo) rondaba el campamento de un leñador. Como no era valiente para enfrentar de frente a personas despiertas, se acercó despacio hasta la fogata, pero puso una pata sobre las brasas calientes. El dolor lo hizo rugir y huir cojeando hacia el río.',
          'Con el susto, la familia huyó y un niño muy pequeño caminó sin rumbo por el bosque hasta llegar a la cueva donde vivían Papá Lobo y Mamá Loba con cuatro cachorros recién nacidos. El niño no tuvo miedo y se acurrucó entre los lobeznos para calentarse. Papá Lobo, asombrado por su valor, lo tomó con suavidad con el hocico y lo dejó seguro junto a sus crías.',
        ],
      },
      {
        title: 'Capítulo 2 · Tabaqui y la valentía de Raksha',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 1ª y 2ª Dentellada',
        paragraphs: [
          'Poco después se deslizó Tabaqui, el chacal que siempre anda buscando sobras y adulando al más fuerte. Él le avisó a Shere Khan dónde estaba el niño. El tigre asomó la cabeza por la entrada baja de la cueva, pero sus hombros eran demasiado anchos para entrar.',
          'Papá Lobo le recordó la Ley de la Selva: nadie debe arrebatar a otro su presa ni romper la paz de los lobos. Mamá Loba, llamada Raksha por su fiereza para defender a los suyos, se puso delante de los cachorros y dejó claro que el pequeño se quedaría con la familia. Shere Khan se marchó gruñendo. Raksha lo llamó Mowgli, que significa «rana», porque no tenía pelo como los lobos.',
        ],
      },
      {
        title: 'Capítulo 3 · La Roca del Consejo',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 1ª y 2ª Dentellada',
        paragraphs: [
          'Cuando los cachorros crecieron un poco, fueron presentados a toda la Manada del Seeonee en la Roca del Consejo, bajo la luz de la luna llena. Allí estaba Akela, el gran lobo gris que significa «el que está solo», presidiendo el consejo con serenidad y sabiduría.',
          'La Ley de la Selva pedía que, si había duda sobre aceptar a un cachorro, al menos dos lobos que no fueran sus padres hablaran por él. Primero habló Baloo, el viejo oso pardo que enseña la Ley a los cachorros: «Yo hablaré por el cachorro humano». Después saltó al círculo Bagheera, la pantera negra, y ofreció un toro gordo para que la Manada lo recibiera. Con dos voces firmes, Mowgli entró al Pueblo Libre.',
        ],
      },
      {
        title: 'Capítulo 4 · Tu primer paso como Lobezno',
        sourceRef: 'Manual de Lobatos BP, 1ª y 2ª Dentellada · Pronunciación de la Selva',
        paragraphs: [
          'Baden-Powell cuenta que a quien quiere ser Lobato se le llama Lobezno (y antes «parchetierno», porque aún está aprendiendo a caminar sin lastimarse en la selva). Igual que Mowgli, tú empiezas conociendo la Ley, la Promesa, el Lema, el Uniforme, el Saludo, la Bandera, la Insignia y el Gran Clamor.',
          'También aprendes a pronunciar bien los nombres de la selva: Akela (A-que-la), Bagheera (Ba-gui-ra), Bander-log (Ban-der-bog), Kaa (Car, con la erre muy suave), Mowgli (Mou-gli), Shere Khan (Sher-Can) y Tabaqui (Ta-ba-qui). Cuando dominas estos secretos con tu Manada, estás listo para tu Gran Aullido.',
        ],
      },
    ],
  },

  lobato: {
    title: 'La Caza de Kaa y la Promesa del Lobato',
    pill: 'Etapa 2 · Lobato (3ª y 4ª Dentellada)',
    keywords: [
      { word: 'Bander-log', def: 'El Pueblo de los Monos: hablan mucho, no tienen Ley y olvidan lo que prometen.' },
      { word: 'Chil', def: 'El milano mensajero del cielo que llevó el aviso de Mowgli a Baloo y Bagheera.' },
      { word: 'Kaa', def: 'La gran serpiente pitón de nueve metros, sabia, paciente y de fuerza tranquila.' },
      { word: 'Danza del Hambre', def: 'El movimiento hipnótico con que Kaa detuvo a los Bander-log en las Moradas Frías.' },
      { word: 'Buena Acción', def: 'Un servicio diario, aunque sea pequeño, hecho sin pedir recompensa.' },
      { word: 'Moradas Frías', def: 'La antigua ciudad en ruinas donde vivían los monos Bander-log.' },
      { word: 'Colmillo Blanco', def: 'Lobo joven que aprendió paciencia al observar al puerco espín antes de actuar.' },
    ],
    sections: [
      'Antes de dar su Promesa, todo Lobato aprende la lección de paciencia de Colmillo Blanco: un lobo apresurado sale lastimado frente al puerco espín, pero quien sabe esperar y obedecer logra vencer cualquier obstáculo. Así viven las dos leyes de la Manada: escuchar al Viejo Lobo y vencerse a sí mismo.',
      'Un día, Mowgli se acercó a los Bander-log, los monos que no tienen Ley ni memoria. Mientras dormía, lo raptaron saltando por las copas de los árboles hacia las Moradas Frías. Sin perder la calma, Mowgli lanzó la llamada de socorro de los pájaros y Chil, el milano, voló a avisar a Baloo y Bagheera.',
      'Baloo y Bagheera buscaron la ayuda de Kaa, la gran pitón de nueve metros. En las ruinas, los monos encerraron a Mowgli en un pabellón lleno de serpientes, pero él pronunció la palabra mágica de su especie y resultó a salvo. Mientras tanto, Bagheera luchaba valiente hasta quedar rodeada en el agua.',
      'Fue Kaa quien derribó la pared de un golpe y calmó a los monos con su Danza del Hambre, rescatando a Mowgli y a sus amigos. Ese día Mowgli entendió por qué la Ley y la Promesa no son cadenas, sino el camino que nos hace libres, confiables y dispuestos a hacer una Buena Acción cada día.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · La paciencia de Colmillo Blanco',
        sourceRef: 'Manual de Lobatos BP, 3ª Dentellada · Ley de la Manada',
        paragraphs: [
          'En la Tercera Dentellada, Baden-Powell recuerda a Colmillo Blanco, el joven lobo que aprendió en el bosque que correr sin pensar no siempre funciona. Al intentar atrapar un puerco espín a la fuerza, recibió un golpe lleno de púas en el hocico. Su madre le mostró que un lobo verdadero espera quieto y paciente.',
          'De esta historia nace el espíritu de la Ley de la Manada: primero, el Lobato escucha y obedece al Viejo Lobo; segundo, el Lobato se vence a sí mismo. Cuando estás cansado o algo te da flojera, vencerte a ti mismo es seguir intentando con alegría hasta lograrlo.',
        ],
      },
      {
        title: 'Capítulo 2 · El secuestro de los Bander-log',
        sourceRef: 'El Libro de la Selva · La Caza de Kaa · 4ª Dentellada',
        paragraphs: [
          'Los Bander-log son el Pueblo de los Monos. Baloo advirtió a Mowgli que nunca se fiara de ellos porque no tienen Ley: gritan grandes planes todo el día, presumen lo que van a hacer, pero en pocos minutos lo olvidan y no terminan nada útil. Son desordenados y nunca trabajan en equipo.',
          'Un día, los monos atraparon a Mowgli mientras descansaba y lo llevaron volando de rama en rama muy alto sobre el suelo. Mowgli no gritó sin sentido: miró al cielo, vio a Chil, el milano mensajero, y dio la llamada de la selva pidiendo que avisara a Baloo y a Bagheera que seguían rumbo a las Moradas Frías.',
        ],
      },
      {
        title: 'Capítulo 3 · El rescate en las Moradas Frías',
        sourceRef: 'El Libro de la Selva · 4ª Dentellada',
        paragraphs: [
          'Baloo y Bagheera pidieron ayuda a Kaa, una serpiente pitón de nueve metros, tranquila pero invencible. Al llegar a la ciudad en ruinas, Bagheera entró primero con valentía, pero miles de monos la rodearon y tuvo que refugiarse en un estanque. Mientras tanto, metieron a Mowgli por el techo en una casa llena de cobras, mas él saludó en la lengua de las serpientes («tú y yo somos de la misma sangre») y no le hicieron daño.',
          'Cuando Kaa llegó, rompió el muro con la fuerza de su cabeza para sacar a Mowgli y comenzó su lenta y misteriosa Danza del Hambre. Los monos se quedaron quietos mirando sus giros. Así regresó Mowgli con sus maestros, agradecido de pertenecer a una Manada con Ley, respeto y amigos de verdad.',
        ],
      },
      {
        title: 'Capítulo 4 · La Promesa y el nudo de la pañoleta',
        sourceRef: 'Manual de Lobatos BP, 4ª Dentellada · 6ª Dentellada',
        paragraphs: [
          'Al cumplir al menos tres meses de servicio activo como Lobezno, estar inscrito y conocer el significado de la Promesa, estás listo para tu ceremonia. En ella dices con el corazón: «Yo prometo hacer siempre lo mejor para cumplir mis deberes para con Dios y la Patria, obedecer la Ley de la Manada y hacer una Buena Acción a alguien cada día».',
          'Baden-Powell sugiere hacer un nudo en la punta de la pañoleta por la mañana para no olvidar tu Buena Acción diaria, y desatarlo cuando la cumplas. Si alguien te ofrece dinero o premio por ayudar, responde con sonrisa: «Gracias, soy Lobato y es mi deber hacer una buena acción».',
        ],
      },
    ],
  },

  estrella1: {
    title: 'Los Buenos Chicos, la Flor Roja y la Primera Estrella',
    pill: 'Etapa 3 · Primera Estrella (5ª a 9ª Dentellada)',
    keywords: [
      { word: 'Flor Roja', def: 'Nombre que los animales de la selva dan al fuego, símbolo de energía, calor y respeto.' },
      { word: 'Buenos Chicos', def: 'Cuento de BP sobre los duendes serviciales que ayudan en casa sin presumir ni esperar premio.' },
      { word: 'Boggarts', def: 'En el cuento de BP, son los niños que dejan desorden y no colaboran con su familia.' },
      { word: 'Periódico de arena', def: 'Técnica de observación donde las huellas cuentan una historia completa en el camino.' },
      { word: 'Zadig', def: 'Sabio observador persa que describió un caballo perdido leyendo solo sus huellas y rastros.' },
      { word: 'Nudo de Rizo', def: 'Nudo de Primera Estrella usado para unir dos cuerdas del mismo grosor o vendajes.' },
      { word: 'Vuelta de Escota', def: 'Nudo de Primera Estrella para unir dos cuerdas de diferente grosor.' },
    ],
    sections: [
      'En la aldea, Tomasito y Juanito deseaban que apareciera un duende «Buen Chico» para hacer los quehaceres de su casa. La sabia lechuza le pidió a Tomasito mirar el reflejo de la luna en el estanque: solo vio su propio rostro. Así descubrió que los verdaderos Buenos Chicos son las niñas y niños que ayudan en silencio.',
      'En la Selva, Akela se hacía mayor y Shere Khan aprovechó para dividir a la Manada. Bagheera aconsejó a Mowgli ir a la aldea de los hombres y traer la Flor Roja —el fuego en una olla de barro con brasas— para defender a Akela con serenidad y sabiduría en la Roca del Consejo.',
      'Con la Primera Estrella también abres el primer ojo del lobo. Aprendes a leer un «periódico de arena» como hizo Zadig con el caballo del rey, a jugar el Juego de Kim, a conocer la Bandera Nacional, a decir la hora en el reloj de manecillas y a cuidar tu salud respirando por la nariz.',
      'En pionerismo dominas tus dos primeros nudos útiles: el Rizo (para vendajes y cuerdas iguales) y el Vuelta de Escota (para cuerdas distintas). Con tus hábitos de orden, servicio e higiene, pasas del símbolo Seeonee a la brillante Flor Roja.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El secreto de los Buenos Chicos',
        sourceRef: 'Manual de Lobatos BP, 5ª Dentellada',
        paragraphs: [
          'Cuenta Baden-Powell que Tomasito y Juanito vivían con su padre y su abuela, pero dejaban todo tirado como los «Boggarts» (chicos descuidados). La abuela les hablaba de un duendecillo llamado el Buen Chico que arreglaba la casa antes de que amaneciera sin esperar que nadie le aplaudiera.',
          'Tomasito salió de noche a preguntar a la vieja lechuza dónde encontrar uno. Ella lo envió al estanque bajo la luna y le dijo un verso mágico: al mirar en el agua solo apareció su propio retrato. Entonces comprendió que él mismo podía ser un Buen Chico: hacer su cama, doblar su ropa, ayudar a limpiar y servir con alegría.',
        ],
      },
      {
        title: 'Capítulo 2 · La Flor Roja en la Roca del Consejo',
        sourceRef: 'El Libro de la Selva · Los Hermanos de Mowgli',
        paragraphs: [
          'Pasaron los años y Akela envejeció. Shere Khan manipuló a los lobos jóvenes que no escuchaban la Ley para que se volvieran contra su jefe. Bagheera, leal y previsora, le dijo a Mowgli que fuera por la Flor Roja —el fuego que arde en las casas de la aldea— porque los animales le temen.',
          'Mowgli llenó una olla de barro con brasas encendidas y la alimentó con ramas secas camino a la Roca del Consejo. Cuando Shere Khan intentó lastimar a Akela, Mowgli levantó una rama encendida y defendió a su viejo amigo. Sin embargo, al darse cuenta de que debía proteger a su gente, el muchacho comprendió cuánto vale el fuego usado con cuidado y responsabilidad.',
        ],
      },
      {
        title: 'Capítulo 3 · Un periódico de arena y el sabio Zadig',
        sourceRef: 'Manual de Lobatos BP, 7ª Dentellada · Observación',
        paragraphs: [
          'Baden-Powell llama «periódico de arena» a las huellas en el suelo: si miras bien, puedes saber que pasó el Señorito Gorrión saltando por pan, se cruzó el Hermano Conejo, la Señora Gata acechó despacio y el perro Pifas salió corriendo detrás de ella.',
          'Igual que Zadig, un observador persa que dedujo la altura, la cola y hasta una cojera del caballo real sin haberlo visto jamás, tú entrenas tus cinco sentidos con el Juego de Kim, el acecho silencioso y la observación respetuosa de aves y árboles sin dañar jamás un nido.',
        ],
      },
      {
        title: 'Capítulo 4 · El primer ojo abierto del lobo',
        sourceRef: 'Manual de Lobatos BP, 6ª, 8ª y 9ª Dentellada · Plan ANSI',
        paragraphs: [
          'Las dos estrellas en la gorra representan los dos ojos abiertos del lobo. Al conquistar la Primera Estrella (pasando de Seeonee a Flor Roja), dominas el Nudo de Rizo y el Vuelta de Escota, la Bandera Nacional, el Himno, leer el reloj, los cuidados de uñas, dientes y pies, y tres meses de servicio constante.',
          'Cada prueba te prepara para ayudarte a ti mismo y ayudar a los demás con una sonrisa, tal como la abeja laboriosa y el lobo atento.',
        ],
      },
    ],
  },

  estrella2: {
    title: 'Los Perros Jaros, las Dos Estrellas y el Paso a Tropa',
    pill: 'Etapa 4 · Segunda Estrella (10ª a 15ª Dentellada)',
    keywords: [
      { word: 'Dholes (Perros Jaros)', def: 'Perros salvajes rojizos del Dekkan que actúan sin Ley y destruyen todo a su paso.' },
      { word: 'El Pueblo Diminuto', def: 'Las abejas negras de los riscos del río Waingunga que ayudaron a defender el valle.' },
      { word: 'Ballestrinque', def: 'Nudo de Segunda Estrella que sujeta firmemente una cuerda a un mástil o tronco.' },
      { word: 'As de Guía', def: 'Nudo de Segunda Estrella que forma una gaza firme que no se corre; sirve para rescate.' },
      { word: 'Barlovento / Sotavento', def: 'Barlovento es el lado de donde sopla el viento; sotavento es el lado opuesto (donde va el humo).' },
      { word: 'Brújula', def: 'Instrumento que señala el Norte y ayuda a ubicar los 8 puntos cardinales.' },
      { word: 'Lobo Rampante', def: 'Insignia terminal ANSI de la Manada, que corona todos los recorridos y especialidades.' },
    ],
    sections: [
      'En las últimas aventuras de la selva, una enorme jauría sin ley —los Dholes o Perros Jaros del Dekkan— amenazaba el valle del Seeonee. Mowgli pidió consejo a Kaa y juntos planearon una estrategia inteligente usando los riscos del río Waingunga donde vivía el Pueblo Diminuto de las Rocas: las abejas negras.',
      'Con disciplina, trabajo en equipo y calma, la Manada logró defender su hogar. Así como en la Quinta y Décima Dentellada, la verdadera fuerza de un Lobato no está en gritar más fuerte, sino en saber pensar, cuidar de sus compañeros y mantenerse firme en la Ley.',
      'La Segunda Estrella abre los dos ojos del lobo. Ahora conoces los 8 puntos cardinales de la brújula, el semáforo o Morse, encender y apagar una fogata cuidando barlovento y sotavento, hacer el Ballestrinque y el As de Guía, y aplicar primeros auxilios sencillos en cortadas y quemaduras.',
      'Finalmente, al completar el Recorrido del Lobo (Lobo Explorador y Lobo Cazador) y tus especialidades del Recorrido de Mowgli, puedes aspirar al Lobo Rampante y prepararte para la Senda para Ser Scout: «la fuerza de la Manada es la Tropa, y la fuerza de la Tropa es la Manada».',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El ataque de los Dholes y la estrategia de Kaa',
        sourceRef: 'El Segundo Libro de la Selva · Los Perros Jaros',
        paragraphs: [
          'Won-Tolla, el lobo solitario, llegó herido a avisar que los Dholes —perros rojizos y feroces del Dekkan— venían en multitud sin respetar ninguna Ley. Muchos querían huir o pelear sin orden, pero Mowgli buscó primero la sabiduría de Kaa.',
          'Kaa conocía los riscos altos sobre el río Waingunga donde habitaba el Pueblo Diminuto de las Rocas: millones de abejas negras. Con una carrera precisa y valiente, Mowgli guio a los perros hacia el acantilado y saltó al río en el instante exacto. La estrategia y el trabajo unido salvaron a toda la Manada del Seeonee.',
        ],
      },
      {
        title: 'Capítulo 2 · Señales, brújula y el cuidado del fuego',
        sourceRef: 'Manual de Lobatos BP, 10ª y 11ª Dentellada',
        paragraphs: [
          'En la Segunda Estrella aprendes a enviar mensajes claros sin gritar: con banderas de Semáforo (usando palabras clave como Asno, Burro, Casa…) o en código Morse (donde la raya dura tres veces más que el punto). También entregas de memoria un recado de al menos 15 palabras.',
          'Aprendes los ocho puntos de la brújula (N, NE, E, SE, S, SO, O, NO) y cómo encender y apagar completamente una fogata. Recuerda: al apagar un incendio o humo, colócate a barlovento (de donde sopla el viento), nunca a sotavento donde te alcanzan el humo y las chispas.',
        ],
      },
      {
        title: 'Capítulo 3 · Nudos de rescate, mochila y primeros auxilios',
        sourceRef: 'Manual de Lobatos BP, 8ª, 13ª y 14ª Dentellada',
        paragraphs: [
          'Como en el accidente en las cataratas del Niágara que relata BP, un buen nudo puede salvar una vida. En esta etapa dominas el Ballestrinque (para asegurar una cuerda a un poste o mástil) y el As de Guía (una gaza que nunca se corre ni ahorca).',
          'También empacas tu mochila de acantonamiento con orden (lo pesado y zapatos abajo; el impermeable y útiles de aseo arriba; ¡el jabón jamás dentro de la taza!) y sabes limpiar una cortada, no reventar ampollas, cubrir una quemadura y pedir siempre ayuda de un adulto.',
        ],
      },
      {
        title: 'Capítulo 4 · Dos ojos abiertos y el paso a la Tropa',
        sourceRef: 'Manual de Lobatos BP, 15ª Dentellada · Plan ANSI',
        paragraphs: [
          'Al completar Lobo Explorador, Lobo Cazador y las especialidades del Recorrido de Mowgli (1 Deportes, 1 Expresión y Comunicación, 1 Ciencia y Tecnología, 2 Humanidades, 2 Ecología y 2 Seguridad y Rescate), coronas tu etapa con la Insignia Terminal: Lobo Rampante.',
          'Entre los diez años y medio y once años te preparas en la Senda para Ser Scout. En la ceremonia, la Manada forma el Círculo de Parada y la Tropa una herradura con una cuerda en medio. Al dar el paso recuerdas el antiguo lema de la selva: «La fuerza de la Manada es la Tropa, y la fuerza de la Tropa es la Manada». ¡Buena Caza!',
        ],
      },
    ],
  },
};

// ───────────────────────────────────────────────────────────────────────────
// 2. BIOGRAFÍAS EXPANDIDAS (Baden-Powell, Hermano Francisco, Historia Scout)
// ───────────────────────────────────────────────────────────────────────────

export const EXTENDED_BIOGRAPHIES: Record<BioId, Biography> = {
  'baden-powell': {
    emoji: '⛺',
    title: 'Lord Robert Baden-Powell (B-P)',
    subtitle: '«Impeesa», el lobo que nunca duerme · Fundador del Movimiento Scout',
    facts: [
      { label: 'Nombre completo', val: 'Lord Robert Stephenson Smith Baden-Powell of Gilwell' },
      { label: 'Nacimiento', val: '22 de febrero de 1857, Londres, Inglaterra' },
      { label: 'Fallecimiento', val: '8 de enero de 1941 en Paxtu, Kenia, África' },
      { label: 'Apodo Scout', val: 'Impeesa («El lobo que nunca duerme»)' },
      { label: 'Primer campamento', val: 'Isla de Brownsea, 1907 (4 patrullas)' },
      { label: 'Obra para Manada', val: 'Manual de Lobatos (2 de diciembre de 1916)' },
    ],
    story:
      'Lord Robert Stephenson Smith Baden-Powell of Gilwell nació en Londres el 22 de febrero de 1857. Desde niño disfrutó las excursiones al aire libre por el río Támesis, aprender a observar huellas, dibujar con ambas manos y explorar los bosques vecinos junto a sus hermanos.\n\nIngresó muy joven al ejército británico y alcanzó el grado de Mayor General. En 1899 defendió la ciudad de Mafeking durante 217 días en la guerra de Sudáfrica; allí confió tareas importantes de mensajería y observación a muchachos jóvenes, demostrando que son capaces de actuar con gran valentía y responsabilidad cuando se confía en ellos.\n\nAl volver a Inglaterra descubrió con sorpresa que su pequeño manual «Aids to Scouting» (Guía para el Jefe de Tropa) era usado por maestros en las escuelas. En 1907 organizó el primer campamento Scout en la Isla de Brownsea con cuatro patrullas: Cuervos, Chorlitos, Toros y Lobos. Poco después publicó «Escultismo para muchachos» y más de 10,000 scouts se reunieron en el Palacio de Cristal.\n\nEn 1920, durante el primer Jamboree Mundial, fue nombrado Jefe Scout del Mundo. Destinó el parque de Gilwell para adiestrar dirigentes con la Insignia de Madera, y escribió libros como «Manual de Lobatos» (1916) y «Roverismo hacia el éxito». Pasó sus últimos días en su casa «Paxtu» (Hogar de Paz 2) en Kenia y falleció el 8 de enero de 1941, dejando una herencia mundial de amistad, servicio y alegría.',
    chapters: [
      {
        heading: 'Niñez aventurera y espíritu observador',
        body: 'Baden-Powell nació en Londres el 22 de febrero de 1857. Desde pequeño quedó sin padre y aprendió a valerse con ingenio. Junto a sus hermanos construía botes y exploraba el río Támesis y los bosques cercanos, afinando su oído, su vista y su amor por la naturaleza. Además era un gran dibujante, actor y narrador de historias.',
      },
      {
        heading: 'Mafeking y el apodo «Impeesa»',
        body: 'En Sudáfrica, los pueblos indígenas lo llamaron Impeesa, que significa «El lobo que nunca duerme», por su asombrosa capacidad para rastrear y observar en silencio. En 1899, durante el sitio de Mafeking (217 días), organizó a los muchachos locales como mensajeros y vigías. Su desempeño convenció a B-P de que los jóvenes crecen mejor cuando reciben confianza real.',
      },
      {
        heading: 'Brownsea, Escultismo y el Primer Jamboree',
        body: 'En el verano de 1907 llevó a veinte muchachos a la Isla de Brownsea, en el sur de Inglaterra, probando por primera vez el sistema de patrullas con cuatro grupos: Cuervos, Chorlitos, Toros y Lobos. En 1908 nació «Escultismo para muchachos». El movimiento creció tan rápido que en el Palacio de Cristal se reunieron más de 10,000 scouts, y en 1920 fue proclamado Jefe Scout del Mundo en el primer Jamboree.',
      },
      {
        heading: 'Gilwell, los Lobatos y Paxtu',
        body: 'B-P impulsó Gilwell Park para formar dirigentes con el esquema de la Insignia de Madera y, el 2 de diciembre de 1916, publicó «The Wolf Cub’s Handbook» (Manual de Lobatos) para los más pequeños. Nos dejó una frase sencilla que resume todo su ideal: «Ser felices haciendo felices a otros». Falleció el 8 de enero de 1941 en su hogar Paxtu, en Kenia.',
      },
    ],
    sources: [
      'ANSI · Tu labor en la Manada de Lobatos, pp. 2–4 y 50–51',
      'Lord Baden-Powell · Manual de Lobatos (1916), trad. Ing. Jorge Núñez Prida',
    ],
  },

  'hermano-francisco': {
    emoji: '🕊️',
    title: 'Hermano Francisco de Asís',
    subtitle: 'Ejemplo de humildad, alegría, paz y cuidado de toda la naturaleza',
    facts: [
      { label: 'Ciudad de origen', val: 'Asís, Italia (siglo XIII, 1181–1226)' },
      { label: 'Valores que inspira', val: 'Humildad, fraternidad, sencillez y servicio' },
      { label: 'Historia famosa', val: 'El diálogo de paz con el hermano lobo de Gubbio' },
      { label: 'Relación con la Manada', val: 'Inspiración de la Oración del Lobato y respeto a la vida' },
      { label: 'Símbolo de cercanía', val: 'Amigo de las aves, los animales y los más necesitados' },
      { label: 'Enfoque respetuoso', val: 'Cada Lobato honra su propia fe con bondad y respeto' },
    ],
    story:
      'En la tradición de muchas Manadas de Lobatos, el Hermano Francisco de Asís es recordado como un amigo cercano de la naturaleza, la paz y los animales. Nació en Asís, Italia, a finales del siglo XII, y eligió una vida sencilla dedicada a servir a quienes más lo necesitaban, siempre con una sonrisa y palabras amables.\n\nUna de las leyendas más queridas cuenta que cerca de la ciudad de Gubbio vivía un lobo hambriento al que todos temían. En lugar de atacarlo, Francisco salió a hablarle con calma y respeto, llamándolo «Hermano Lobo». Lo escuchó, comprendió que tenía hambre y ayudó a hacer un acuerdo de paz entre la gente del pueblo y el animal.\n\nPara los Lobatos, esta historia no busca imponer ninguna creencia ni juzgar la fe de nadie —tal como recuerda la Conferencia Internacional Scout de 1924—, sino mostrar que la humildad, el respeto hacia cada ser vivo y el deseo de construir la paz valen para todas las personas. Su ejemplo inspira el espíritu de servicio y la Oración del Lobato.',
    chapters: [
      {
        heading: 'Una vida de sencillez y alegría',
        body: 'Francisco nació en Asís, Italia, en una familia acomodada, pero pronto descubrió que la verdadera alegría no estaba en acumular riquezas ni en presumir, sino en compartir, escuchar y ayudar con sencillez a quienes atravesaban dificultades.',
      },
      {
        heading: 'El hermano lobo de Gubbio',
        body: 'Según la tradición, el pueblo de Gubbio tenía miedo de un lobo feroz. Francisco salió sin armas, caminó con tranquilidad y lo saludó con respeto como «Hermano Lobo». Logró que el pueblo compartiera comida con él y que el lobo viviera en paz junto a la comunidad. Es una metáfora poderosa: la escucha y la bondad resuelven conflictos mejor que la violencia.',
      },
      {
        heading: 'Hermano de la naturaleza y respeto a cada creencia',
        body: 'Francisco llamaba hermanos al sol, al agua, a los árboles y a las aves. Su respeto por la creación conecta directamente con el amor al aire libre de los Scouts. En nuestra Manada recordamos la resolución de Copenhague de 1924: el Escultismo es universal y fortalece las convicciones personales de cada Lobato sin discriminar ni presionar a nadie.',
      },
      {
        heading: 'Relación con la Oración del Lobato',
        body: 'La tradición lobata recoge este espíritu de humildad y bondad en la Oración del Lobato: «Dulce y buen Señor mío; enséñame a ser humilde y bondadoso, a imitar tu ejemplo, a amarte con todo mi corazón, y a seguir el camino que ha de llevarme al cielo junto a ti».',
      },
    ],
    sources: [
      'ANSI · Tu labor en la Manada de Lobatos, pp. 4, 11–12',
      'Manual de Lobatos BP · Resolución de Copenhague (1924) y Apéndices',
    ],
  },

  'historia-scout': {
    emoji: '📜',
    title: 'Historia del Escultismo y del Lobatismo',
    subtitle: 'De Brownsea (1907) y los Junior Scouts (1914) a la Gran Hermandad Mundial',
    facts: [
      { label: '1907', val: 'Campamento en la Isla de Brownsea (4 patrullas)' },
      { label: '1914', val: 'B-P y Percy Everett idean los «Junior Scouts»' },
      { label: '1916', val: 'Publicación del Manual de Lobatos (2 de diciembre)' },
      { label: 'Pionera Akela', val: 'Vera Barclay consolida la sección (1914–1917)' },
      { label: 'América', val: 'Chile fue el 1er país fuera del Imperio Británico' },
      { label: 'Edición en español', val: 'Scouts de México publica el Manual en marzo de 1943' },
    ],
    story:
      'Cuando nació el Movimiento Scout en 1907, miles de jóvenes de todo el mundo quisieron unirse. Pronto llegaron también los hermanos y hermanas más pequeños pidiendo entrar en las Patrullas. Baden-Powell comprendió que los niños de 7 a 11 años necesitaban su propio juego, alegre y adaptado a su edad.\n\nEn 1914, junto a Percy Everett, B-P diseñó las primeras reglas para los llamados «Junior Scouts» (con gorra verde oscura de cordón amarillo y jersey). Entre 1914 y 1917 funcionaron las primeras Manadas experimentales, destacando el trabajo pionero de Vera Barclay en Hertfordshire, Inglaterra, quien ayudó a integrar el ambiente mágico de «El Libro de la Selva» de Rudyard Kipling.\n\nEl 2 de diciembre de 1916 se publicó en Inglaterra «The Wolf Cub’s Handbook» (Manual de Lobatos). A pesar de los años difíciles de la guerra, en su primer año el Lobatismo ya sumaba 30,000 integrantes. Desde Inglaterra viajó por todo el planeta —llegando primero en América a Chile— y en marzo de 1943 se editó por primera vez en español en México, dando origen a generaciones de Manadas unidas como una «Familia Feliz».',
    chapters: [
      {
        heading: 'Los primeros pasos: 1907–1913',
        body: 'Tras el éxito de Brownsea (con las patrullas Cuervos, Chorlitos, Toros y Lobos) y la publicación por entregas de «Escultismo para muchachos», el movimiento se extendió por Europa y llegó a América (siendo Chile el primer país fuera del Imperio Británico). Muy pronto los más pequeños comenzaron a tocar las puertas de los locales scout.',
      },
      {
        heading: '1914: Los Junior Scouts y Vera Barclay',
        body: 'En 1914 Baden-Powell y Percy Everett propusieron crear una sección menor para niños de 9 a 11 años. Las primeras Manadas experimentales maduraron gracias a pioneras como Vera Barclay, en Hertfordshire, Inglaterra. Como el programa para pequeños permitía que las mujeres dirigieran Manadas, su papel fue clave durante y después de la guerra.',
      },
      {
        heading: '2 de diciembre de 1916: Nace el Manual de Lobatos',
        body: 'Al unir el método de B-P con la fantasía de «El Libro de la Selva» de Rudyard Kipling nació una sección inconfundible. El 2 de diciembre de 1916 apareció el Manual de Lobatos, estructurado en «Dentelladas» —bocados divertidos de aprendizaje—. Solo en su primer año ya había 30,000 Lobatos en acción.',
      },
      {
        heading: 'En español y la Familia Feliz hoy (ANSI)',
        body: 'En marzo de 1943, la Asociación de Scouts de México publicó la primera edición en español del Manual de Lobatos (traducida por el Ing. Jorge Núñez Prida), con un plan de adelanto actualizado en 1961. Hoy, en nuestra Asociación Nacional de Scouts Independientes (miembro de WFIS), seguimos viviendo los 5 puntos del Método Scout a través de los Recorridos de la Selva, el Lobo, Mowgli y la Senda para Ser Scout.',
      },
    ],
    sources: [
      'ANSI · Tu labor en la Manada de Lobatos, pp. 3–8 y 11–18',
      'Manual de Lobatos BP · Presentación de la 5ª edición (1943 / 1961)',
    ],
  },
};

// ───────────────────────────────────────────────────────────────────────────
// 3. GLOSARIO AMPLIADO DE LA SELVA (62 entradas fieles a ANSI pp. 39–51)
// ───────────────────────────────────────────────────────────────────────────

export const EXTENDED_GLOSSARY: GlossaryItem[] = [
  // Viejos Lobos (Dirigentes)
  { emoji: '🐺', name: 'Akela', tag: 'Viejo Lobo', desc: 'Lobo gris solitario, único Jefe de la Manada del Seeonee. Significa «el que está solo». Preside la Roca del Consejo.' },
  { emoji: '🐻', name: 'Baloo', tag: 'Viejo Lobo', desc: 'Gran oso pardo, maestro de la Ley y los secretos de la Selva. Representa la amistad, la alegría y la sabiduría.' },
  { emoji: '🐆', name: 'Bagheera', tag: 'Viejo Lobo', desc: 'Pantera negra ágil y astuta que enseñó a Mowgli a cazar. Representa destreza, valentía y cuidado atento.' },
  { emoji: '🐺', name: 'Raksha', tag: 'Viejo Lobo', desc: 'Mamá Loba. Su nombre significa «demonio» por cómo defendió a Mowgli. Representa ternura, abrigo y valentía.' },
  { emoji: '🐍', name: 'Kaa', tag: 'Viejo Lobo', desc: 'Pitón de nueve metros, tranquila, sabia y paciente. Ayudó a rescatar a Mowgli de los Bander-log.' },
  { emoji: '🐘', name: 'Hathi', tag: 'Viejo Lobo', desc: 'Elefante sabio, jefe de los elefantes y vigilante del cumplimiento de la Ley de la Selva. Representa orden y obediencia.' },
  { emoji: '🐾', name: 'Fao', tag: 'Viejo Lobo', desc: 'Lobo joven que sucedió a Akela en la jefatura de la Manada sin dejar nunca de consultar su consejo.' },
  { emoji: '🦭', name: 'Kotick', tag: 'Viejo Lobo', desc: 'La foca blanca solidaria, educada y perseverante que buscó un lugar seguro para todo su pueblo.' },
  { emoji: '🐘', name: 'Tha', tag: 'Viejo Lobo', desc: 'El Gran Elefante, considerado el primero de los animales que dio forma a valles y senderos de la selva.' },
  { emoji: '🐦', name: 'Darzee', tag: 'Viejo Lobo', desc: 'Pájaro tejedor incansable del cuento Rikki-Tikki-Tavi; destaca por su habilidad manual y constancia.' },
  { emoji: '🧭', name: 'Faona', tag: 'Viejo Lobo', desc: 'Lobo de campo de Akela, reconocido como el mejor guía de orientación y habilidades de campismo.' },
  { emoji: '🏡', name: 'Messua', tag: 'Viejo Lobo', desc: 'Madre humana de Mowgli que vivía en la aldea de Khanhiwara; símbolo de afecto, calma y conciliación.' },
  { emoji: '🦇', name: 'Mang', tag: 'Viejo Lobo', desc: 'El murciélago atento y curioso; destaca por su orientación y por estar siempre alerta en la noche.' },
  { emoji: '🐺', name: 'Hermano Gris', tag: 'Viejo Lobo', desc: 'Uno de los cuatro hermanos lobo de Mowgli; compañero fiel y amigo inseparable en cada aventura.' },
  { emoji: '🐺', name: 'Won-Tolla', tag: 'Viejo Lobo', desc: 'Lobo solitario que avisó a la Manada la llegada de los Dholes. Representa resistencia y lealtad.' },

  // Personajes
  { emoji: '🧒', name: 'Mowgli', tag: 'Personaje', desc: 'Protagonista del Libro de la Selva («la rana»). No se asigna como nombre de caza porque todos nos reflejamos en él.' },
  { emoji: '🦅', name: 'Chil', tag: 'Personaje', desc: 'Milano mensajero del cielo que avisó a Baloo y Bagheera dónde habían llevado a Mowgli.' },
  { emoji: '🦡', name: 'Rikki-Tikki-Tavi', tag: 'Personaje', desc: 'Mangosta valiente, leal y muy alegre que protegió a su familia adoptiva sin perder el ánimo.' },
  { emoji: '🐂', name: 'Rama', tag: 'Personaje', desc: 'Gran toro guía del rebaño que ayudó a Mowgli en la estampida contra Shere Khan.' },
  { emoji: '🐂', name: 'Mysa', tag: 'Personaje', desc: 'Búfalo cuyo nombre significa «el que escucha»; paciente y atento con los demás.' },
  { emoji: '🦚', name: 'Mao', tag: 'Personaje', desc: 'Pavo real alegre y gran bailarín, cuidadoso de su porte y amante de las danzas de la selva.' },
  { emoji: '🦚', name: 'Mor', tag: 'Personaje', desc: 'Pavo real educado y cortés que nunca perdió sus buenos modales ni siquiera en momentos difíciles.' },
  { emoji: '🧘', name: 'Purum-Bhagat', tag: 'Personaje', desc: 'Ermitaño sabio y amigo de todos los animales y de la naturaleza.' },
  { emoji: '🦌', name: 'Barasing', tag: 'Personaje', desc: 'Ciervo ágil y solidario del cuento de Purum-Bhagat que acompañó y cuidó al ermitaño.' },
  { emoji: '🐍', name: 'Capucha Blanca', tag: 'Personaje', desc: 'Gran cobra blanca responsable de custodiar los tesoros reales; símbolo de cuidado del material.' },
  { emoji: '🐘', name: 'Toomai', tag: 'Personaje', desc: 'Joven cuidador de elefantes, tenaz y responsable, que presenció la gran danza de los elefantes.' },
  { emoji: '🐘', name: 'Kalanag', tag: 'Personaje', desc: 'Gran elefante fuerte y noble («Serpiente Negra») que siempre respetó a Toomai con bondad.' },

  // Nombres de Caza destacados
  { emoji: '🦗', name: 'Pukeena', tag: 'Nombre de Caza', desc: 'Saltamontes muy activo, veloz y saltarín. Recomendado por Gilcraft para lobatos muy inquietos y rápidos.' },
  { emoji: '🦔', name: 'Ikki (Sahi)', tag: 'Nombre de Caza', desc: 'Puerco espín que conocía todas las noticias de la selva; buen narrador o secretario del Libro de Caza.' },
  { emoji: '🦅', name: 'Rann', tag: 'Nombre de Caza', desc: 'Pájaro mensajero de excelente vista y muy atento a todo lo que ocurre a su alrededor.' },
  { emoji: '🐭', name: 'Chikai', tag: 'Nombre de Caza', desc: 'Ratoncillo saltador del Dekkan, amigable, juguetón y alegre con toda la Manada.' },
  { emoji: '🐀', name: 'Chua', tag: 'Nombre de Caza', desc: 'La rata algo despeinada pero simpática de los cuentos posteriores de Kipling.' },
  { emoji: '🐸', name: 'Dahinda', tag: 'Nombre de Caza', desc: 'Sapo saltarín e inquieto, con mucho humor y entusiasmo para las actividades.' },
  { emoji: '🐦', name: 'Ferao', tag: 'Nombre de Caza', desc: 'Pájaro carpintero escarlata que anuncia la primavera con su canto; ideal para músicos o carpinteros.' },
  { emoji: '🌿', name: 'Karela', tag: 'Nombre de Caza', desc: 'La vid enredadera. Gilcraft propone este nombre para el lobato experto en nudos.' },
  { emoji: '👁️', name: 'Ojo de Halcón', tag: 'Nombre de Caza', desc: 'Nombre de origen indio propuesto por Gilcraft para el lobato gran observador.' },
  { emoji: '⚡', name: 'Naway', tag: 'Nombre de Caza', desc: 'Significa «El Despierto»; para quien siempre está alerta y atento a los demás.' },
  { emoji: '🐢', name: 'Oo', tag: 'Nombre de Caza', desc: 'La tortuga tranquila y constante que hace las cosas despacio pero bien hechas.' },
  { emoji: '🦤', name: 'Shada', tag: 'Nombre de Caza', desc: 'El pelícano perseverante que nunca se rinde ante un reto difícil.' },
  { emoji: '🐦', name: 'Shaw Shaw', tag: 'Nombre de Caza', desc: 'La golondrina viajera, entusiasta de las excursiones y de explorar el bosque.' },
  { emoji: '🦁', name: 'Singum', tag: 'Nombre de Caza', desc: 'León protector de los más pequeños, trabajador, bondadoso y amante de los libros.' },
  { emoji: '🐦', name: 'Limmershin', tag: 'Nombre de Caza', desc: 'Pajarillo del cuento de Kotick que no sabía mentir; símbolo de decir siempre la verdad.' },
  { emoji: '🧭', name: 'Kim', tag: 'Nombre de Caza', desc: 'Muchacho servicial y gran observador, siempre listo para ayudar a Akela y a sus compañeros.' },
  { emoji: '🦌', name: 'Adheek', tag: 'Nombre de Caza', desc: 'Reno veloz y gran jugador de equipo que colabora con todos sus compañeros.' },
  { emoji: '🎨', name: 'Pluma de Oro', tag: 'Nombre de Caza', desc: 'Nombre ideal para el lobato artista en dibujo, pintura, tallado o actuación.' },
  { emoji: '🔥', name: 'Pluma Escarlata', tag: 'Nombre de Caza', desc: 'Propuesto para quien sabe preparar, encender y apagar fogatas con seguridad.' },

  // Símbolos
  { emoji: '🗿', name: 'Tótem de Manada', tag: 'Símbolo', desc: 'Emblema tallado con cabeza de lobo. De él cuelgan listones con nuditos por la Promesa y avances de cada lobato.' },
  { emoji: '🔥', name: 'Flor Roja', tag: 'Símbolo', desc: 'Nombre con que el pueblo de la selva llama al fuego. También es la segunda etapa de la Primera Estrella.' },
  { emoji: '🚩', name: 'Bordón', tag: 'Símbolo', desc: 'Palo derecho de aprox. 1.4 m con banderín y lema de la Manada; acompaña formaciones y ceremonias.' },
  { emoji: '🎗️', name: 'Seisenero / Subseisenero', tag: 'Símbolo', desc: 'Líderes de la Seisena. Seisenero lleva 2 cintas amarillas en el brazo derecho; Subseisenero lleva 1 cinta.' },
  { emoji: '⭐', name: 'Lobo Rampante', tag: 'Símbolo', desc: 'Insignia terminal ANSI de la Manada; reconoce haber completado recorridos y especialidades requeridas.' },
  { emoji: '🐺', name: 'Impeesa', tag: 'Símbolo', desc: 'Apodo dado a Baden-Powell en Sudáfrica: «El lobo que nunca duerme», por su gran capacidad de observación.' },
  { emoji: '🌟', name: 'Chacal de la Luna', tag: 'Símbolo', desc: 'Nombre que en la selva se da a la primera estrella que brilla al atardecer.' },
  { emoji: '💎', name: 'Ankus del Rey', tag: 'Símbolo', desc: 'Daga antigua con un rubí que causó envidia y avaricia; recuerda que el verdadero valor no está en lo material.' },

  // Lugares
  { emoji: '🪨', name: 'Roca del Consejo', tag: 'Lugar', desc: 'Lugar donde Akela reunía a la Manada. Hoy es la reunión para escuchar ideas, gustos y opiniones de los Lobatos.' },
  { emoji: '🏠', name: 'Cubil', tag: 'Lugar', desc: 'Local o «casa» de la Manada, decorado con mapas del Seeonee y recuerdos de las actividades.' },
  { emoji: '🌿', name: 'Seeonee', tag: 'Lugar', desc: 'Región de selva y colinas donde habita el Pueblo Libre. También da nombre a la primera insignia de 1ª Estrella.' },
  { emoji: '🏛️', name: 'Moradas Frías', tag: 'Lugar', desc: 'Ciudad abandonada y en ruinas en la selva donde se reunían los monos Bander-log.' },
  { emoji: '🏡', name: 'Khanhiwara', tag: 'Lugar', desc: 'Aldea donde vivía Messua, la madre biológica de Mowgli.' },
  { emoji: '🏜️', name: 'Dekkan', tag: 'Lugar', desc: 'Región de donde procedían los fieros Perros Jaros (Dholes).' },
  { emoji: '🌳', name: 'Dhak', tag: 'Lugar', desc: 'Árbol donde se citaban Mowgli y Hermano Gris cuando Mowgli regresó a la aldea humana.' },
  { emoji: '🐝', name: 'Pueblo Diminuto', tag: 'Lugar', desc: 'Las abejas negras laboriosas que habitaban los riscos sobre el río Waingunga.' },
  { emoji: '🕊️', name: 'Paxtu', tag: 'Lugar', desc: 'Nombre del hogar de B-P en Kenia («Hogar de Paz 2»). También nombra reuniones regionales de Manadas.' },

  // Tradiciones
  { emoji: '🤝', name: 'Familia Feliz', tag: 'Tradición', desc: 'Nombre afectuoso de la Manada completa: unidad unida por la alegría, la ayuda mutua y la convivencia.' },
  { emoji: '👨‍👩‍👧‍👦', name: 'Pueblo Libre', tag: 'Tradición', desc: 'Nombre de la Manada del Seeonee por vivir con una Ley justa que guía a todos.' },
  { emoji: '🏃', name: 'Cacería', tag: 'Tradición', desc: 'Excursión al aire libre o encuentro entre varias Manadas para jugar, explorar y convivir.' },
  { emoji: '🔥', name: 'Fogón de la Flor Roja', tag: 'Tradición', desc: 'Velada con canciones, danzas, historias y representaciones donde cada Seisena comparte su antorcha simbólica.' },
  { emoji: '📘', name: 'Libro de Oro', tag: 'Tradición', desc: 'Álbum donde la Manada guarda fotos, dibujos y recuerdos de sus cacerías y campamentos.' },
  { emoji: '🐾', name: 'Buena Caza', tag: 'Tradición', desc: 'Saludo y despedida entre Lobatos para desearse éxito, alegría y aprendizaje en cada aventura.' },
  { emoji: '✨', name: 'Espíritu del Lobato', tag: 'Tradición', desc: 'Fuerza interior que se nota en la alegría, el entusiasmo y la forma amable de compartir según la Ley.' },
  { emoji: '🐺', name: 'Viejo Lobo', tag: 'Tradición', desc: 'Así se llama a cada dirigente de la Manada (y también se invita a reconocer así a padres y maestros).' },

  // Referencia (no se usan como nombre de caza)
  { emoji: '🐒', name: 'Bander-log', tag: 'Referencia', desc: 'No se otorga como nombre. Símbolo del desorden: hablan mucho, no tienen Ley ni constancia.' },
  { emoji: '🦊', name: 'Tabaqui', tag: 'Referencia', desc: 'No se otorga como nombre. Chacal adulador que vive de sobras y no trabaja en equipo.' },
  { emoji: '🐯', name: 'Shere Khan (Lungri)', tag: 'Referencia', desc: 'No se otorga como nombre. Tigre cojo y engañoso que rompe las leyes de la selva.' },
  { emoji: '🐕', name: 'Dholes (Perros Jaros)', tag: 'Referencia', desc: 'No se otorga como nombre. Perros salvajes sin ley que representan la violencia descontrolada.' },
  { emoji: '🎯', name: 'Buldeo', tag: 'Referencia', desc: 'Cazador supersticioso de la aldea que persiguió a Mowgli con engaños.' },
];

// ───────────────────────────────────────────────────────────────────────────
// 4. DESCRIPCIONES PARA CADA UNO DE LOS 56 RETOS DEL CUADRO DE ADELANTO
// ───────────────────────────────────────────────────────────────────────────

export const CUADRO_DESCRIPTIONS: Record<string, { description: string; presa: string }> = {
  // Recorrido para ser Lobato (23 retos)
  l1: { presa: 'Espíritu del Lobato', description: 'Memorizar, comprender y practicar las 5 máximas: pensar en los demás, ojos y oídos abiertos, estar limpio, ser alegre y decir la verdad.' },
  l2: { presa: 'Servicio a la Comunidad', description: 'Realizar cada día un pequeño servicio voluntario sin aceptar recompensa, recordando la respuesta del Lobato.' },
  l3: { presa: 'Conocimiento del Lobatismo', description: 'Conocer qué representa el Tótem de la Manada y por qué lleva una cabeza de lobo y listones de cada Lobato.' },
  l4: { presa: 'Conocimiento del Escultismo', description: 'Identificar los colores y significado de tu pañoleta de grupo, el escudo de tu sección y los datos básicos de tu Grupo Scout.' },
  l5: { presa: 'Conocimiento del Escultismo', description: 'Relatar datos esenciales de Lord Robert Baden-Powell: su nacimiento en Londres, Brownsea (1907), Mafeking y el Manual de Lobatos.' },
  l6: { presa: 'Conocimiento del Lobatismo', description: 'Explicar cómo nacieron los Lobatos en 1914–1916 junto a Percy Everett y Vera Barclay con el Libro de la Selva.' },
  l7: { presa: 'Habilidades físicas y Salud', description: 'Aprender a empacar con orden una mochila de cacería: lo pesado abajo, impermeable arriba y objetos de aseo protegidos.' },
  l8: { presa: 'Espíritu del Lobato', description: 'Conocer la historia del Hermano Francisco de Asís como ejemplo de paz, humildad, sencillez y respeto a la naturaleza.' },
  l9: { presa: 'Conocimiento del Lobatismo', description: 'Comprender cómo se organiza la Manada en Seisenas de 6 integrantes, Seisenero, Subseisenero y Viejos Lobos.' },
  l10: { presa: 'Conocimiento del Lobatismo', description: 'Ejecutar las formaciones y llamadas: Círculo de la Roca, Círculo de Parada, «Manada, Manada, Manada» y silencio con un solo «Manada».' },
  l11: { presa: 'Espíritu del Lobato', description: 'Conocer el desarrollo sencillo, breve y respetuoso de la ceremonia en la que un Lobezno realiza su Promesa.' },
  l12: { presa: 'Conocimiento del Escultismo', description: 'Conocer cada prenda del uniforme de Lobato, cuidarlo limpio y usarlo con orgullo y buen porte.' },
  l13: { presa: 'Espíritu del Lobato', description: 'Saber de memoria y explicar los dos puntos de la Ley: escuchar y obedecer al Viejo Lobo, y vencerse a sí mismo.' },
  l14: { presa: 'Espíritu del Lobato', description: 'Recitar y vivir la Promesa: deberes con Dios y la Patria, obedecer la Ley de la Manada y hacer una Buena Acción diaria.' },
  l15: { presa: 'Espíritu del Lobato', description: 'Explicar el significado del lema «¡Siempre lo Mejor!» en el juego, la casa, la escuela y la Manada.' },
  l16: { presa: 'Espíritu del Lobato', description: 'Conocer la Oración del Lobato como invitación a ser humilde, bondadoso y respetuoso con todos.' },
  l17: { presa: 'Conocimiento del Lobatismo', description: 'Ejecutar el Gran Clamor (Gran Aullido) en círculo saludando con alegría a Akela y listos para escuchar.' },
  l18: { presa: 'Conocimiento del Lobatismo', description: 'Hacer el saludo de los dos dedos (orejas del lobo y dos partes de la Promesa), el apretón de mano izquierda y decir «Buena Caza».' },
  l19: { presa: 'Conocimiento del Lobatismo', description: 'Reconocer las insignias básicas del Lobato (compromiso, seisena, lobo, adelanto y especialidades) y su lugar en el uniforme.' },
  l20: { presa: 'Conocimiento del Escultismo', description: 'Conocer los colores, elementos y el respeto debido a la Bandera de la Manada y a la Bandera Nacional.' },
  l21: { presa: 'Conocimiento del Lobatismo', description: 'Identificar y pronunciar correctamente a Akela, Baloo, Bagheera, Kaa, Raksha, Tabaqui, Shere Khan y los Bander-log.' },
  l22: { presa: 'Conocimiento del Lobatismo', description: 'Contar cómo Mowgli llegó a la cueva de los lobos y fue aceptado en el Consejo de la Roca por Baloo y Bagheera.' },
  l23: { presa: 'Conocimiento del Lobatismo', description: 'Participar respetuosamente en el Consejo de la Roca para compartir ideas, gustos y propuestas con la Manada.' },

  // Seeonee · Primera Estrella (6 retos)
  s1: { presa: 'Preliminar 1ª Estrella', description: 'Cumplir al menos 3 meses de servicio activo como Lobato con credencial vigente y recordar las pruebas de ingreso.' },
  s2: { presa: 'Civismo', description: 'Conocer la composición de la Bandera Nacional, cómo se iza correctamente y cantar el coro y dos estrofas del Himno.' },
  s3: { presa: 'Civismo / Vida diaria', description: 'Leer correctamente la hora en un reloj de manecillas (horas y minutos) para ayudar con puntualidad a los demás.' },
  s4: { presa: 'Pionerismo', description: 'Hacer y demostrar el uso práctico del Nudo de Rizo (cuerdas iguales / vendajes) y Vuelta de Escota (cuerdas distintas).' },
  s5: { presa: 'Fortaleza Física', description: 'Practicar maromas, salto de rana, brinco en un pie, lanzamiento de pelota, equilibrio y ejercicios de respiración de BP.' },
  s6: { presa: 'Aseo y Orden', description: 'Explicar por qué respirar por la nariz, cuidar uñas, dientes y pies, doblar ropa, limpiar calzado y mantener limpio el Cubil.' },

  // Flor Roja · Primera Estrella (7 retos)
  f1: { presa: 'Preliminar Flor Roja', description: 'Haber completado Seeonee y demostrar constancia en el servicio y espíritu de la Ley y Promesa.' },
  f2: { presa: 'Civismo y Seguridad', description: 'Respetar reglas de tránsito y seguridad peatonal en la ciudad, además de cuidar símbolos patrios y espacios comunitarios.' },
  f3: { presa: 'Primeros Auxilios', description: 'Conocer medidas básicas para atender una raspadura o cortada menor con higiene y pedir siempre ayuda a un adulto.' },
  f4: { presa: 'Señalización', description: 'Reconocer señales básicas de silbato, pistas sencillas y órdenes de reunión en la Manada.' },
  f5: { presa: 'Pionerismo', description: 'Reforzar el dominio de nudos de Primera Estrella con los ojos cerrados y conocer cómo cuidar la cuerda.' },
  f6: { presa: 'Fortaleza Física', description: 'Superar metas físicas progresivas (agilidad, postura y juego en equipo) cuidando siempre la respiración y el calentamiento.' },
  f7: { presa: 'Habilidad Manual y Creativa', description: 'Realizar una manualidad, tejido o germinación de una planta (bulbo, bellota o frijol en algodón/franela) con dedicación.' },

  // Lobo Explorador · Segunda Estrella (6 retos)
  e1: { presa: 'Preliminar 2ª Estrella', description: 'Contar con al menos 9 meses de servicio como Lobato, credencial vigente y poder repasar pruebas anteriores.' },
  e2: { presa: 'Conocimiento de la Naturaleza', description: 'Observar y reconocer al menos tres aves no domésticas, tres árboles y otros elementos naturales de tu entorno.' },
  e3: { presa: 'Observación', description: 'Agudizar los cinco sentidos con juegos como Kim, lectura de huellas («periódico de arena») y observación silenciosa.' },
  e4: { presa: 'Exploración', description: 'Usar la brújula para señalar los 8 puntos cardinales (N, NE, E, SE, S, SO, O, NO) y ubicarse con el Sol.' },
  e5: { presa: 'Formación Espiritual', description: 'Reflexionar con respeto sobre los deberes personales, el cuidado de la vida y la gratitud diaria desde tu propia convicción.' },
  e6: { presa: 'Servicio a la Comunidad', description: 'Entregar de memoria un mensaje de al menos 15 palabras, usar el teléfono en emergencia y practicar el ahorro ganado con esfuerzo.' },

  // Lobo Cazador · Segunda Estrella (5 retos)
  c1: { presa: 'Preliminar Lobo Cazador', description: 'Avanzar de Lobo Explorador con constancia, reforzando Ballestrinque, As de Guía y liderazgo en la Seisena.' },
  c2: { presa: 'Observación', description: 'Desarrollar atención al detalle en el campo o ciudad, anotando hallazgos en tu libreta sin dañar flora ni fauna.' },
  c3: { presa: 'Exploración', description: 'Preparar, encender con seguridad y apagar por completo una fogata cuidando barlovento y sotavento (con adultos).' },
  c4: { presa: 'Naturaleza', description: 'Identificar rastros, cuidados del entorno y buenas prácticas de acantonamiento («dejar el lugar mejor que como lo encontramos»).'},
  c5: { presa: 'Formación Espiritual', description: 'Demostrar respeto por los demás, sinceridad, bondad y coherencia diaria con la Ley y la Promesa de la Manada.' },

  // Recorrido de Mowgli · Especialidades (7 retos)
  m1: { presa: 'Preliminar Mowgli', description: 'Conocer las 6 áreas de especialidad ANSI, elegir un sinodal y comprender que cada insignia dura aprox. 3 meses (niveles amarillo, verde y rojo).' },
  m2: { presa: 'Especialidad · Deportes', description: 'Ejemplos ANSI: Atletismo, Ciclismo, Defensa Personal, Deportes en Equipo, Natación o Patinaje. (Requerida: al menos 1).' },
  m3: { presa: 'Especialidad · Ecología', description: 'Ejemplos ANSI: Acecho, Amigo del Mar, Botánica, Ornitología o Zoología. (Requeridas para Terminal: 2).' },
  m4: { presa: 'Especialidad · Expresión y Com.', description: 'Ejemplos ANSI: Artesanías, Baile, Cocina, Coleccionista, Dibujo, Escritor, Fotografía, Modelado, Música u Oratoria. (Requerida: al menos 1).' },
  m5: { presa: 'Especialidad · Humanidades', description: 'Ejemplos ANSI: Ajedrecista, Historia, Intérprete, Lector, Liturgo o Tradiciones Indígenas. (Requeridas para Terminal: 2).' },
  m6: { presa: 'Especialidad · Seguridad y Rescate', description: 'Ejemplos ANSI: Guía, Higiene, Intendente, Ordenanza, Primeros Auxilios, Seguridad Vial o Señalación. (Requeridas para Terminal: 2).' },
  m7: { presa: 'Especialidad · Ciencia y Tec.', description: 'Ejemplos ANSI: Astronomía, Biología, Carpintería, Computación, Electricista, Geografía, Geología, Horticultura o Matemáticas. (Requerida: al menos 1).' },

  // Insignia Terminal: Lobo Rampante (2 retos)
  t1: { presa: 'Insignia Terminal', description: 'Contar con 24 meses de registro activo ante la Asociación (3er registro) habiendo completado los recorridos anteriores.' },
  t2: { presa: 'Insignia Terminal', description: 'Alcanzar al menos 2º nivel (verde) en Ecología, Humanidades y Seguridad y Rescate, y 1er nivel en Deportes, Expresión y Ciencia/Tec.' },
};

// ───────────────────────────────────────────────────────────────────────────
// 5. BASE DE CONOCIMIENTO OFFLINE AMPLIADA DE AKELA (14 entradas)
// ───────────────────────────────────────────────────────────────────────────

export const EXTENDED_AKELA_KB: AkelaEntry[] = [
  {
    cat: 'Ley y Promesa',
    keywords: ['ley', 'promesa', 'lema', 'maxima', 'oracion', 'obedecer', 'vence'],
    q: '¿Cuáles son la Ley, Promesa, Lema, Máximas y Oración del Lobato?',
    a: 'Ley: (1) El Lobato escucha y obedece al Viejo Lobo. (2) El Lobato se vence a sí mismo. Promesa: «Yo prometo hacer siempre lo mejor para cumplir mis deberes para con Dios y la Patria, obedecer la Ley de la Manada y hacer una Buena Acción a alguien cada día». Lema: ¡Siempre lo Mejor! Máximas: piensa primero en los demás; ojos y oídos bien abiertos; siempre limpio; alegre; dice siempre la verdad.',
    source: 'Manual de Lobatos BP (1916) y ANSI p. 11',
  },
  {
    cat: 'Círculos y Saludo',
    keywords: ['circulo', 'roca', 'parada', 'saludo', 'gran clamor', 'aullido', 'dyb', 'dob', 'llamada'],
    q: '¿Cómo se hacen el Saludo, el Gran Clamor y los Círculos?',
    a: 'Saludo: mano derecha con índice y medio juntos a la altura de la gorra (orejas del lobo y dos partes de la Promesa); apretón con mano izquierda. Círculo de la Roca: alrededor de Akela para conversar. Círculo de Parada: tomados de las manos caminando hacia atrás. Llamada «Manada, Manada, Manada»: correr a formar; un solo «Manada» significa silencio. En el Gran Clamor gritamos «A-k-e-l-a h-a-r-e-m-o-s l-o m-e-j-o-r» y respondemos «dob, dob, dob, dob».',
    source: 'Manual de Lobatos BP · 1ª y 2ª Dentellada',
  },
  {
    cat: 'Uniforme y Etapas',
    keywords: ['uniforme', 'short', 'gorra', 'panoleta', 'seisena', 'estrellas', 'preliminar', 'cinta'],
    q: '¿Qué lleva el uniforme y cómo son las Seisenas?',
    a: 'Short azul, camisola caqui con detalles amarillos, calcetas azules, cinturón negro, zapatos oscuros cerrados, gorra azul, pañoleta de grupo y parche hexagonal de Seisena. Una Seisena tiene 6 Lobatos (el Seisenero lleva 2 cintas amarillas en el brazo derecho y el Subseisenero 1). Las dos estrellas en la gorra representan los dos ojos abiertos del lobo.',
    source: 'Manual de Lobatos BP · 6ª Dentellada y ANSI pp. 19–26',
  },
  {
    cat: 'Selva del Seeonee',
    keywords: ['akela', 'baloo', 'bagheera', 'kaa', 'raksha', 'tabaqui', 'banderlog', 'mowgli', 'shere khan', 'pronunciar'],
    q: '¿Cómo se pronuncian los nombres de la selva?',
    a: 'Según BP: Akela (A-que-la), Bagheera (Ba-gui-ra), Bander-log (Ban-der-bog), Kaa (Car, erre suave), Mowgli (Mou-gli), Shere Khan (Sher-Can) y Tabaqui (Ta-ba-qui). Recuerda: Bander-log son los monos sin ley, Tabaqui el chacal adulador y Shere Khan el tigre engañoso; ninguno se da como nombre de caza.',
    source: 'Manual de Lobatos BP · 2ª Dentellada y ANSI p. 48',
  },
  {
    cat: 'Nudos y Pionerismo',
    keywords: ['nudo', 'rizo', 'escota', 'ballestrinque', 'as de guia', 'cuerda', 'pionerismo'],
    q: '¿Qué nudos pide cada Estrella?',
    a: 'Primera Estrella: Nudo de Rizo (para unir cuerdas iguales y vendajes) y Vuelta de Escota (para cuerdas de diferente grosor). Segunda Estrella: Ballestrinque (para sujetar una cuerda a un poste o mástil) y As de Guía (gaza firme que no se corre, ideal para rescate).',
    source: 'Manual de Lobatos BP · 8ª Dentellada y Apéndice 1961',
  },
  {
    cat: 'Fogatas y Seguridad',
    keywords: ['fogata', 'fuego', 'incendio', 'barlovento', 'sotavento', 'mochila', 'campamento'],
    q: '¿Qué son barlovento y sotavento y cómo empacar la mochila?',
    a: 'Barlovento es el lado de donde sopla el viento; sotavento es el lado opuesto (a donde van humo y chispas). Al apagar un fuego colócate siempre a barlovento y asegúrate con agua o tierra de que no queden brasas. En la mochila: zapatos y lo pesado abajo, cobijas y ropa en medio, impermeable y aseo arriba, y ¡el jabón jamás dentro de la taza!',
    source: 'Manual de Lobatos BP · 11ª y 13ª Dentellada',
  },
  {
    cat: 'Primeros Auxilios',
    keywords: ['cortada', 'quemadura', 'escaldadura', 'ampolla', 'auxilios', 'herida', 'sangre'],
    q: '¿Qué hace un Lobato ante una herida o quemadura?',
    a: 'En una cortada menor: lava con agua limpia y cubre con gasa o pañuelo limpio para evitar gérmenes. En quemaduras o escaldaduras menores: cubre suavemente sin apretar y NO rompas jamás las ampollas. En todo accidente serio conserva la calma y avisa de inmediato a un adulto.',
    source: 'Manual de Lobatos BP · 14ª Dentellada',
  },
  {
    cat: 'Brújula y Señales',
    keywords: ['brujula', 'norte', 'puntos cardinales', 'semaforo', 'morse', 'silbato', 'reloj'],
    q: '¿Qué debemos saber de la brújula, Semáforo y Morse?',
    a: 'La brújula siempre señala el Norte y debes ubicar los 8 puntos: N, NE, E, SE, S, SO, O y NO (el Sol sale por el Este y se oculta por el Oeste). En Morse, una raya dura tres veces más que un punto. En Semáforo se usan palabras clave como Asno, Burro, Casa… para no confundir letras.',
    source: 'Manual de Lobatos BP · 10ª y 11ª Dentellada',
  },
  {
    cat: 'Buena Acción',
    keywords: ['buena accion', 'recompensa', 'dinero', 'nudo', 'servicio', 'buenos chicos'],
    q: '¿Qué respondo si me ofrecen premio por una Buena Acción?',
    a: 'Un Lobato nunca acepta dinero ni recompensa por una Buena Acción. Sonríe y responde: «Gracias, soy Lobato y es mi deber hacer una buena acción». Puedes hacer un nudo en tu pañoleta por la mañana y desatarlo cuando la cumplas.',
    source: 'Manual de Lobatos BP · 4ª Dentellada',
  },
  {
    cat: 'Tótem y Bandera',
    keywords: ['totem', 'liston', 'bandera', 'bordón', 'cubil', 'libro de oro'],
    q: '¿Para qué sirve el Tótem de la Manada?',
    a: 'El Tótem lleva una cabeza de lobo arriba y representa a toda la Manada. Se coloca un listón del color de la Seisena con el nombre y avances de cada Lobato (con nuditos según su etapa o especialidad). Recuerda: importa más el espíritu de «familia feliz» que el número de insignias.',
    source: 'Manual de Lobatos BP · 6ª Dentellada y ANSI p. 22',
  },
  {
    cat: 'Lobo Real',
    keywords: ['lobo', 'olfato', 'manada', 'cola', 'orejas', 'caza', 'animal'],
    q: '¿Cómo vive un lobo real en la naturaleza?',
    a: 'El lobo real caza en grupo trabajando en equipo, es muy limpio y se comunica con aullidos, miradas y movimientos de cola y orejas. Su extraordinario sentido del olfato puede detectar olores a más de tres kilómetros de distancia.',
    source: 'Recorrido para ser Lobato · Datos del lobo real',
  },
  {
    cat: 'Biografías e Historia',
    keywords: ['baden', 'bp', 'francisco', 'brownsea', 'mafeking', 'vera barclay', '1916', 'impeesa', 'paxtu'],
    q: '¿Quiénes marcaron la historia de los Lobatos?',
    a: 'Lord Robert Baden-Powell (1857–1941), apodado Impeesa, fundó el Escultismo en Brownsea (1907). En 1914 creó con Percy Everett los Junior Scouts; Vera Barclay fue pionera como Akela en Inglaterra. El 2 de diciembre de 1916 se publicó el Manual de Lobatos (en español desde marzo de 1943).',
    source: 'ANSI pp. 2–8 · Manual de Lobatos BP',
  },
  {
    cat: 'Recorrido de Mowgli',
    keywords: ['mowgli', 'especialidad', 'rampante', 'sinodal', 'nivel', 'deportes', 'ecologia'],
    q: '¿Cómo funcionan las especialidades ANSI y el Lobo Rampante?',
    a: 'Hay 6 áreas de especialidad: Deportes, Ecología, Expresión y Comunicación, Humanidades, Seguridad y Rescate, y Ciencia y Tecnología. Los niveles son amarillo (1), verde (2) y rojo (3), recomendando 3 meses con un sinodal. Para el Lobo Rampante necesitas 1 en Deportes, 1 Expresión, 1 Ciencia/Tec., 2 Humanidades, 2 Ecología y 2 Seguridad/Rescate.',
    source: 'ANSI · Tu labor en la Manada de Lobatos, pp. 32–34',
  },
  {
    cat: 'Valores y Espiritualidad',
    keywords: ['dios', 'patria', 'hogar', 'religion', 'respeto', 'feliz', 'valores'],
    q: '¿Cómo trata el Escultismo la espiritualidad?',
    a: 'Desde la Conferencia Internacional de 1924, el Movimiento Scout es universal: fortalece las creencias personales de cada Lobato sin juzgar ni presionar a nadie, y fomenta el respeto a Dios, la Patria y el Hogar, «siendo felices haciendo felices a otros».',
    source: 'Manual de Lobatos BP · Resolución de Copenhague (1924)',
  },
];

// ───────────────────────────────────────────────────────────────────────────
// 6. PREGUNTAS ADICIONALES FIELES A AMBOS PDF (32 preguntas con correctText)
// ───────────────────────────────────────────────────────────────────────────

export const EXTRA_PDF_QUESTIONS: QuizQuestion[] = [
  // Lobezno
  {
    id: 'pdf_lob_1',
    stage: 'lobezno',
    topic: 'Personajes',
    format: 'multiple',
    text: 'Según el Manual de Lobatos de Baden-Powell, ¿qué significa el nombre Akela?',
    options: ['El que está solo', 'El más veloz del río', 'La pantera negra', 'El oso dormilón'],
    answer: 0,
    correctText: 'El que está solo',
    hint: 'Akela vigila desde lo alto de la Roca del Consejo.',
    explanation: 'Akela es una palabra india que significa «el que está solo», por eso solo hay un Jefe de Manada.',
  },
  {
    id: 'pdf_lob_2',
    stage: 'lobezno',
    topic: 'Personajes',
    format: 'multiple',
    text: '¿Cómo se pronuncia correctamente el nombre de Bagheera según el Manual de BP?',
    options: ['Ba-gui-ra', 'Ba-ge-ra', 'Ba-yo-ra', 'Bag-he-ra'],
    answer: 0,
    correctText: 'Ba-gui-ra',
    hint: 'La segunda sílaba suena suave, como «gui».',
    explanation: 'En la 2ª Dentellada, BP nos enseña a pronunciar Bagheera como «Ba-gui-ra».',
  },
  {
    id: 'pdf_lob_3',
    stage: 'lobezno',
    topic: 'Círculos',
    format: 'multiple',
    text: 'Si el Viejo Lobo dice una sola vez la palabra «Manada», ¿qué significa?',
    options: ['Silencio y atención', 'Correr a formar fila', 'Terminar la reunión', 'Saltar en un pie'],
    answer: 0,
    correctText: 'Silencio y atención',
    hint: 'Es distinto a repetir «Manada» tres veces.',
    explanation: 'Un solo «Manada» pide silencio y escuchar al Viejo Lobo; tres veces significa correr a formar el Círculo de Parada.',
  },
  {
    id: 'pdf_lob_4',
    stage: 'lobezno',
    topic: 'Círculos',
    format: 'boolean',
    text: 'En el Gran Clamor, los lobatos gritan «A-k-e-l-a h-a-r-e-m-o-s l-o m-e-j-o-r» con alegría.',
    options: ['Verdadero', 'Falso'],
    answer: 0,
    correctText: 'Verdadero',
    hint: 'Es el saludo de bienvenida para Akela.',
    explanation: 'En el Gran Clamor todos se sientan sobre los talones y saludan con entusiasmo al Viejo Lobo listos para obedecer.',
  },
  {
    id: 'pdf_lob_5',
    stage: 'lobezno',
    topic: 'Personajes',
    format: 'match',
    text: 'Une cada personaje con su pronunciación según la 2ª Dentellada de BP:',
    pairs: [
      { left: 'Mowgli', right: 'Mou-gli' },
      { left: 'Kaa', right: 'Car (r suave)' },
      { left: 'Shere Khan', right: 'Sher-Can' },
    ],
    hint: 'Recuerda cómo los escribe el Manual de Lobatos.',
    explanation: 'BP incluyó esta guía para que toda la Manada pronuncie los nombres de la selva con claridad.',
  },
  {
    id: 'pdf_lob_6',
    stage: 'lobezno',
    topic: 'Lobo real',
    format: 'multiple',
    text: '¿A qué distancia aproximada puede detectar olores un lobo real?',
    options: ['Más de tres kilómetros', 'Solo un metro', 'Diez metros', 'No tiene olfato'],
    answer: 0,
    correctText: 'Más de tres kilómetros',
    hint: 'El olfato del lobo es extraordinario.',
    explanation: 'Los lobos reales cazan en grupo, son muy limpios y su olfato alcanza más de tres kilómetros.',
  },
  {
    id: 'pdf_lob_7',
    stage: 'lobezno',
    topic: 'Saludo',
    format: 'physical',
    text: 'Ponte firme, haz el saludo de dos dedos tocando tu frente y di: «¡Siempre lo Mejor!».',
    hint: 'Los dos dedos representan las orejas del lobo.',
    explanation: 'El saludo recuerda las dos orejas atentas del lobo y las dos partes de nuestra Promesa.',
  },
  {
    id: 'pdf_lob_8',
    stage: 'lobezno',
    topic: 'Ley',
    format: 'multiple',
    text: '¿Qué significa la palabra «lobezno» antes de convertirte en Lobato?',
    options: ['Quien quiere ser Lobato y aún aprende lo básico', 'Quien ya pasó a la Tropa', 'El jefe de la Seisena', 'Un mono de la selva'],
    answer: 0,
    correctText: 'Quien quiere ser Lobato y aún aprende lo básico',
    hint: 'Es el primer paso de ingreso a la Manada.',
    explanation: 'Antes de hacer la Promesa, aprendes Ley, Promesa, Lema, Uniforme, Saludo, Bandera, Insignia y Gran Clamor.',
  },

  // Lobato
  {
    id: 'pdf_lbt_1',
    stage: 'lobato',
    topic: 'Promesa',
    format: 'multiple',
    text: 'En el Preliminar para ser Lobato, ¿cuánto tiempo mínimo de servicio activo se pide como Lobezno?',
    options: ['Tres meses', 'Una semana', 'Dos años', 'Un día'],
    answer: 0,
    correctText: 'Tres meses',
    hint: 'También se pide estar inscrito y tener credencial.',
    explanation: 'El Preliminar solicita al menos tres meses de servicio activo como lobezno, estar inscrito y tener credencial.',
  },
  {
    id: 'pdf_lbt_2',
    stage: 'lobato',
    topic: 'Buena Acción',
    format: 'situation',
    text: 'Ayudaste a llevar unas bolsas y te ofrecen una moneda de premio. ¿Qué respondes?',
    options: [
      '«Gracias, soy Lobato y es mi deber hacer una buena acción»',
      '«Dame el doble por favor»',
      'La guardo rápido sin decir nada',
      'Digo que ya no ayudo más',
    ],
    answer: 0,
    correctText: '«Gracias, soy Lobato y es mi deber hacer una buena acción»',
    hint: 'Una Buena Acción no busca recompensa.',
    explanation: 'El manual enseña que aceptar pago convierte la Buena Acción en un trabajo cobrado.',
  },
  {
    id: 'pdf_lbt_3',
    stage: 'lobato',
    topic: 'Círculos',
    format: 'multiple',
    text: '¿Cuántas cintas amarillas lleva un Seisenero en su brazo derecho (ANSI)?',
    options: ['Dos cintas amarillas', 'Ninguna cinta', 'Cinco cintas rojas', 'Una estrella azul'],
    answer: 0,
    correctText: 'Dos cintas amarillas',
    hint: 'El Subseisenero lleva solo una cinta.',
    explanation: 'Según el manual ANSI, el Seisenero porta dos cintas amarillas y el Subseisenero porta una.',
  },
  {
    id: 'pdf_lbt_4',
    stage: 'lobato',
    topic: 'Uniforme',
    format: 'multiple',
    text: 'Según el Manual de BP, ¿qué importa más en el Tótem de la Manada que la eficiencia en insignias?',
    options: ['El espíritu de familia feliz', 'Tener el palo más alto', 'Ganarle siempre a otras Manadas', 'Llenar el palo de monedas'],
    answer: 0,
    correctText: 'El espíritu de familia feliz',
    hint: 'La Manada es una unidad de amistad y alegría.',
    explanation: 'En la Segunda Parte del Manual, BP recuerda que el espíritu de «familia feliz» vale más que cualquier premio.',
  },
  {
    id: 'pdf_lbt_5',
    stage: 'lobato',
    topic: 'Personajes',
    format: 'multiple',
    text: '¿Quién rescató a Mowgli de los Bander-log usando la Danza del Hambre?',
    options: ['Kaa, la serpiente pitón', 'Tabaqui el chacal', 'Shere Khan', 'Buldeo'],
    answer: 0,
    correctText: 'Kaa, la serpiente pitón',
    hint: 'Es una serpiente de nueve metros, tranquila y sabia.',
    explanation: 'Kaa derribó la pared de las Moradas Frías y detuvo a los monos con su Danza del Hambre.',
  },
  {
    id: 'pdf_lbt_6',
    stage: 'lobato',
    topic: 'Buena Acción',
    format: 'boolean',
    text: 'Hacer un nudo en la punta de la pañoleta recuerda hacer tu Buena Acción del día.',
    options: ['Verdadero', 'Falso'],
    answer: 0,
    correctText: 'Verdadero',
    hint: 'Lo desatas en cuanto cumples tu servicio.',
    explanation: 'Es una costumbre clásica que BP explica en la 4ª Dentellada para recordar nuestro servicio diario.',
  },
  {
    id: 'pdf_lbt_7',
    stage: 'lobato',
    topic: 'Seisenas',
    format: 'multiple',
    text: '¿Cuántos Lobatos forman normalmente una Seisena?',
    options: ['Seis', 'Tres', 'Veinte', 'Doce'],
    answer: 0,
    correctText: 'Seis',
    hint: 'El propio nombre lo dice.',
    explanation: 'Cada Seisena tiene 6 Lobatos con un color oficial (amarillo, blanco, café, gris, negro, pardo o rojo).',
  },
  {
    id: 'pdf_lbt_8',
    stage: 'lobato',
    topic: 'Gran Clamor',
    format: 'multiple',
    text: '¿Qué significan las sílabas «dyb, dyb, dyb, dyb» y «dob, dob, dob, dob» en el Gran Clamor?',
    options: ['Hagan lo mejor / Haremos lo mejor', 'Silencio total / Dormir', 'Corran rápido / Esperen', 'Salten alto / Canten'],
    answer: 0,
    correctText: 'Hagan lo mejor / Haremos lo mejor',
    hint: 'Vienen del lema inglés «Do Your Best» y «Do Our Best».',
    explanation: 'BP explica que el Viejo Lobo pregunta «dyb» (hagan lo mejor) y la Manada responde «dob» (haremos lo mejor).',
  },

  // Primera Estrella
  {
    id: 'pdf_e1_1',
    stage: 'estrella1',
    topic: 'Pionerismo',
    format: 'multiple',
    text: '¿Qué par de nudos corresponden a la Primera Estrella en el Manual de BP?',
    options: ['Rizo y Vuelta de Escota', 'Ballestrinque y As de Guía', 'Margarita y Pescador', 'Nudo de horca y corbata'],
    answer: 0,
    correctText: 'Rizo y Vuelta de Escota',
    hint: 'Sirven para unir vendajes o dos cuerdas.',
    explanation: 'En la 8ª Dentellada, Rizo y Vuelta de Escota son los nudos de Primera Estrella.',
  },
  {
    id: 'pdf_e1_2',
    stage: 'estrella1',
    topic: 'Observación',
    format: 'multiple',
    text: '¿Qué vio Tomasito en el estanque cuando buscaba al duende «Buen Chico»?',
    options: ['Su propio retrato reflejado', 'Un lobo blanco', 'Una olla con oro', 'Un pez parlante'],
    answer: 0,
    correctText: 'Su propio retrato reflejado',
    hint: 'La lechuza le enseñó que él mismo podía ser servicial.',
    explanation: 'Tomasito comprendió que cualquier niño o niña puede ser un «Buen Chico» ayudando en casa sin esperar premios.',
  },
  {
    id: 'pdf_e1_3',
    stage: 'estrella1',
    topic: 'Salud',
    format: 'multiple',
    text: 'Según la 9ª Dentellada de BP, ¿por qué conviene respirar por la nariz?',
    options: ['Entibia y filtra el aire antes de llegar a la garganta', 'Porque es más ruidoso', 'Para hablar más rápido', 'Para no sentir olores'],
    answer: 0,
    correctText: 'Entibia y filtra el aire antes de llegar a la garganta',
    hint: 'La nariz ayuda a atrapar el polvo y los gérmenes.',
    explanation: 'Respirar por la nariz protege la garganta, atrapa impurezas y evita secar la boca.',
  },
  {
    id: 'pdf_e1_4',
    stage: 'estrella1',
    topic: 'Observación',
    format: 'multiple',
    text: '¿Cómo llamó BP a leer las huellas de animales y personas en el camino?',
    options: ['Un periódico de arena', 'Un libro de hierro', 'Una mapa de fuego', 'Una canción muda'],
    answer: 0,
    correctText: 'Un periódico de arena',
    hint: 'Allí puedes leer las «noticias» de quién pasó primero.',
    explanation: 'En la 7ª Dentellada, BP muestra cómo las huellas del gorrión, conejo, gata y perro cuentan una historia.',
  },
  {
    id: 'pdf_e1_5',
    stage: 'estrella1',
    topic: 'Civismo',
    format: 'multiple',
    text: '¿Qué significan las dos estrellas que lleva la insignia Scout y la gorra del Lobato?',
    options: ['Los dos ojos abiertos del lobo', 'Los dos zapatos del uniforme', 'Los dos ríos de la selva', 'Dos días de campamento'],
    answer: 0,
    correctText: 'Los dos ojos abiertos del lobo',
    hint: 'Recuerdan observar todo lo que nos rodea.',
    explanation: 'Al ganar la Primera y Segunda Estrella, el Lobato abre ambos ojos para aprender y ayudar mejor.',
  },
  {
    id: 'pdf_e1_6',
    stage: 'estrella1',
    topic: 'Etapas',
    format: 'multiple',
    text: 'En el plan ANSI, ¿qué insignia sustituye a «Seeonee» al avanzar en la Primera Estrella?',
    options: ['Flor Roja', 'Lobo Cazador', 'Tabaqui', 'Bander-log'],
    answer: 0,
    correctText: 'Flor Roja',
    hint: 'En la selva, la Flor Roja simboliza el fuego.',
    explanation: 'El Recorrido de la Selva avanza de Seeonee hacia la insignia Flor Roja.',
  },
  {
    id: 'pdf_e1_7',
    stage: 'estrella1',
    topic: 'Pionerismo',
    format: 'boolean',
    text: 'El nudo Vuelta de Escota sirve para unir dos cuerdas de diferente grosor.',
    options: ['Verdadero', 'Falso'],
    answer: 0,
    correctText: 'Verdadero',
    hint: 'El Rizo es para cuerdas del mismo grosor.',
    explanation: 'Exacto: Rizo une cuerdas iguales (y vendajes), mientras que Vuelta de Escota une cuerdas de distinta mena o grosor.',
  },
  {
    id: 'pdf_e1_8',
    stage: 'estrella1',
    topic: 'Etapas',
    format: 'order',
    text: 'Ordena los pasos del plan ANSI desde el ingreso hasta la Primera Estrella:',
    steps: ['Lobezno (Preparación al ingreso)', 'Promesa de Lobato', 'Seeonee', 'Flor Roja'],
    hint: 'Primero aprendes lo básico, luego haces tu Promesa.',
    explanation: 'Es un recorrido progresivo: Lobezno → Promesa → Seeonee → Flor Roja.',
    revisar: true,
  },

  // Segunda Estrella
  {
    id: 'pdf_e2_1',
    stage: 'estrella2',
    topic: 'Pionerismo',
    format: 'multiple',
    text: '¿Cuáles son los dos nudos de la Segunda Estrella en el Manual de BP?',
    options: ['Ballestrinque y As de Guía', 'Rizo y Vuelta de Escota', 'Nudo simple y lazo', 'Moño de zapato'],
    answer: 0,
    correctText: 'Ballestrinque y As de Guía',
    hint: 'Uno sujeta a un mástil; el otro forma una gaza segura.',
    explanation: 'Ballestrinque fija la cuerda a un poste y As de Guía forma una gaza que no se corre.',
  },
  {
    id: 'pdf_e2_2',
    stage: 'estrella2',
    topic: 'Exploración',
    format: 'multiple',
    text: 'Al apagar una fogata o fuego de campo, ¿de qué lado debes colocarte?',
    options: ['A barlovento (de donde sopla el viento)', 'A sotavento (donde va el humo)', 'Encima de las brasas', 'Con los ojos cerrados'],
    answer: 0,
    correctText: 'A barlovento (de donde sopla el viento)',
    hint: 'Evita recibir humo, chispas y llamas de frente.',
    explanation: 'En la 11ª Dentellada, BP advierte ponerse a barlovento y no a sotavento.',
  },
  {
    id: 'pdf_e2_3',
    stage: 'estrella2',
    topic: 'Primeros Auxilios',
    format: 'boolean',
    text: 'Ante una escaldadura o quemadura menor, debes romper las ampollas para que sanen más rápido.',
    options: ['Verdadero', 'Falso'],
    answer: 1,
    correctText: 'Falso',
    hint: 'La piel de la ampolla protege la herida de gérmenes.',
    explanation: 'En la 14ª Dentellada, BP pide tener cuidado especial de NO romper ni quitar las ampollas, y avisar siempre a un adulto.',
  },
  {
    id: 'pdf_e2_4',
    stage: 'estrella2',
    topic: 'Señalización',
    format: 'multiple',
    text: 'En el código Morse, ¿cuánto dura una raya comparada con un punto?',
    options: ['Tres veces más larga', 'La mitad', 'Igual que un punto', 'Diez veces más larga'],
    answer: 0,
    correctText: 'Tres veces más larga',
    hint: 'Así quien recibe distingue claro entre punto y raya.',
    explanation: 'La 10ª Dentellada indica que toda raya dura tres veces lo que un punto.',
  },
  {
    id: 'pdf_e2_5',
    stage: 'estrella2',
    topic: 'Campamento',
    format: 'multiple',
    text: 'Al empacar la mochila de acantonamiento, ¿qué consejo gracioso da BP sobre el jabón?',
    options: ['No meterlo dentro de la taza', 'Dejarlo en el bosque', 'Guardarlo en el zapato', 'Partirlo en veinte trozos'],
    answer: 0,
    correctText: 'No meterlo dentro de la taza',
    hint: 'Piensa a qué sabría tu bebida por la mañana.',
    explanation: 'En la 13ª Dentellada, BP recomienda guardar el jabón en un saquito aparte, ¡nunca dentro del jarro o taza!',
  },
  {
    id: 'pdf_e2_6',
    stage: 'estrella2',
    topic: 'Etapas',
    format: 'multiple',
    text: '¿Cómo se llama la Insignia Terminal de la Manada de Lobatos en ANSI?',
    options: ['Lobo Rampante', 'Puerco Espín Dorado', 'Chacal de la Luna', 'Bander-log Mayor'],
    answer: 0,
    correctText: 'Lobo Rampante',
    hint: 'Corona los recorridos de la Selva, el Lobo y Mowgli.',
    explanation: 'El Lobo Rampante reconoce el esfuerzo integral antes de pasar a la Senda para Ser Scout.',
  },
  {
    id: 'pdf_e2_7',
    stage: 'estrella2',
    topic: 'Historia',
    format: 'multiple',
    text: '¿En qué fecha se publicó por primera vez «The Wolf Cub’s Handbook» (Manual de Lobatos)?',
    options: ['2 de diciembre de 1916', '22 de febrero de 1857', '8 de enero de 1941', '1 de julio de 2000'],
    answer: 0,
    correctText: '2 de diciembre de 1916',
    hint: 'Fue durante los años de las primeras Manadas experimentales.',
    explanation: 'Baden-Powell publicó el Manual de Lobatos el 2 de diciembre de 1916; en su primer año sumó 30,000 Lobatos.',
  },
  {
    id: 'pdf_e2_8',
    stage: 'estrella2',
    topic: 'Etapas',
    format: 'order',
    text: 'Ordena las palabras del consejo de la 15ª Dentellada para el Paso a Tropa:',
    steps: ['La fuerza de la Manada', 'es la Tropa,', 'y la fuerza de la Tropa', 'es la Manada.'],
    hint: 'Muestra que ambas secciones se necesitan como una familia.',
    explanation: 'Es la cita clásica de Kipling con la que BP despide a los Lobatos hacia la Tropa.',
    revisar: true,
  },
];

// ───────────────────────────────────────────────────────────────────────────
// 7. GUÍA PARA EL PANEL DE DIRIGENTES (ambos PDFs)
// ───────────────────────────────────────────────────────────────────────────

export const DIRIGENTES_GUIDE = {
  meetingSchedule: [
    { time: 'Inicio', activity: 'Gran Clamor (Gran Aullido)' },
    { time: '5 min', activity: 'Inspección alegre del uniforme y registro de cuotas' },
    { time: '10 min', activity: 'Juego activo mental y físico (ej. relevos)' },
    { time: '15 min', activity: 'Adiestramiento por Seisenas con Seiseneros, supervisado por Viejos Lobos' },
    { time: '10 min', activity: 'Juegos sosegados para enfocar atención' },
    { time: '10 min', activity: 'Adiestramiento impartido directamente por los Viejos Lobos' },
    { time: '5 min', activity: 'Juego sosegado corto' },
    { time: '5 min', activity: 'Historieta de la Selva (sin interrupciones hasta el final)' },
    { time: 'Cierre', activity: 'Ceremonia breve (si corresponde) y Gran Clamor final' },
  ],
  ceremonyRules: [
    { title: 'Preparación', desc: 'Los Lobatos conocen su significado y participan activamente; ideal al aire libre.' },
    { title: 'Sencillez', desc: 'Si es complicada o larga, los niños de 7 a 11 años pierden atención.' },
    { title: 'Brevedad', desc: 'Nunca debe resultar tediosa ni hacer esperar de más al Lobato.' },
    { title: 'Motivación', desc: 'Debe ser memorable para que el mensaje quede guardado en su corazón.' },
    { title: 'Individual', desc: 'Mejor celebrar una ceremonia a la vez para que cada niño la sienta suya.' },
  ],
  scoutMethod5: [
    'Aceptación voluntaria de un compromiso personal llamado Promesa.',
    'Técnica de «Aprender Haciendo» mediante el juego y proyectos.',
    'Pertenencia a pequeños grupos naturales (Seisenas dentro de la Familia Feliz).',
    'Actividades al aire libre y observación respetuosa de la naturaleza.',
    'Participación estimulante y no interferente del adulto («hermano mayor»).',
  ],
  bpObjectives5: [
    'Desarrollo del carácter',
    'Salud e higiene',
    'Habilidades manuales y prácticas',
    'Conciencia de los demás («ser felices haciendo felices a otros»)',
    'Conciencia de Dios y respeto a la fe personal',
  ],
  leaderNames: [
    { name: 'Akela', role: 'Jefe único de Manada («el que está solo»). Dirección con serenidad y ejemplo.' },
    { name: 'Baloo', role: 'Dirigente encargado de charlas serias y enseñanza de la Ley y valores.' },
    { name: 'Bagheera', role: 'Dirigente muy activo que juega codo a codo con los Lobatos.' },
    { name: 'Raksha', role: 'Figura afectuosa que cuida y arropa a los más pequeños.' },
    { name: 'Kaa', role: 'Dirigente de perfil tranquilo, observador y firme apoyo para la Manada.' },
    { name: 'Hathi', role: 'Vigilante del orden y la Ley (o Asesor Espiritual de la rama).' },
    { name: 'Kotick / Hermano Gris', role: 'Asistentes jóvenes, solidarios y compañeros de aventura.' },
  ],
  mowgliGroups: [
    { group: 'Deportes', req: 'Mín. 1', examples: 'Atletismo, Ciclismo, Deportes en equipo, Natación, Patinaje' },
    { group: 'Ecología', req: 'Mín. 2 (2º nivel p/ Terminal)', examples: 'Acecho, Amigo del Mar, Botánica, Ornitología, Zoología' },
    { group: 'Expresión y Comunicación', req: 'Mín. 1', examples: 'Artesanías, Baile, Cocina, Coleccionista, Escritor, Fotografía, Música' },
    { group: 'Humanidades', req: 'Mín. 2 (2º nivel p/ Terminal)', examples: 'Ajedrecista, Historia, Intérprete, Lector, Liturgo, Tradiciones' },
    { group: 'Seguridad y Rescate', req: 'Mín. 2 (2º nivel p/ Terminal)', examples: 'Guía, Higiene, Intendente, Ordenanza, Primeros Auxilios, Señalación' },
    { group: 'Ciencia y Tecnología', req: 'Mín. 1', examples: 'Astronomía, Biología, Carpintería, Computación, Electricista, Geografía' },
  ],
  faultsDiagram: [
    { fault: 'Exhibicionismo, timidez, mentira', cause: 'Inexperiencia', remedy: 'Inteligencia y perseverancia', badges: 'Coleccionista, Observador, Jardinero' },
    { fault: 'Travesura, descuido, impaciencia', cause: 'Falta de interés y curiosidad', remedy: 'Manualidades', badges: 'Artesanías, Costura, Juguetero' },
    { fault: 'Desobediencia, egoísmo, crueldad', cause: 'Desprecio por los demás', remedy: 'Servicio al prójimo', badges: 'Primeros Auxilios, Cocina, Lector, Guía' },
    { fault: 'Torpeza, desarrollo físico inadecuado', cause: 'Falta de conocimientos y ejercicio', remedy: 'Gimnasia e higiene', badges: 'Atleta, Natación, Deportes en equipo' },
  ],
};
