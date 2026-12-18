export interface SeisenaColorOption {
  name: string;
  dotClass: string;
  note: string;
}

export interface StageGuideStep {
  id: 'lobezno' | 'lobato' | 'estrella1' | 'estrella2' | 'mowgli' | 'senda';
  order: string;
  phase: 'Preparación al ingreso' | 'Vida en la sección' | 'Preparación al futuro';
  title: string;
  badgeName: string;
  placement: string;
  durationOrAge: string;
  howToEarn: string[];
  insigniasDelivered: string[];
  sourceRef: string;
  summarySpeech: string;
}

export interface SpecialtyAreaGuide {
  id: string;
  name: string;
  icon: string;
  requiredForRampante: number;
  examples: string[];
}

export interface BpSpecialtyItem {
  name: string;
  summary: string;
  requirements: string[];
}

export interface BpSpecialtyGroupGuide {
  id: string;
  roman: string;
  name: string;
  colorName: string;
  accentClass: string;
  description: string;
  items: BpSpecialtyItem[];
}

export interface FaultRemedyRow {
  faults: string;
  cause: string;
  education: string;
  remedy: string;
  bpSpecialties: string;
}

export const SEISENA_COLOR_OPTIONS: SeisenaColorOption[] = [
  { name: 'Amarillo', dotClass: 'bg-amber-400', note: 'Seisena Amarilla' },
  { name: 'Blanco', dotClass: 'bg-stone-100 border border-stone-400', note: 'Seisena Blanca' },
  { name: 'Café', dotClass: 'bg-amber-800', note: 'Seisena Café' },
  { name: 'Gris', dotClass: 'bg-stone-400', note: 'Seisena Gris' },
  { name: 'Negro', dotClass: 'bg-stone-900', note: 'Seisena Negra' },
  { name: 'Pardo', dotClass: 'bg-orange-900', note: 'Seisena Parda' },
  { name: 'Rojo', dotClass: 'bg-red-600', note: 'Seisena Roja' },
];

export const CARGO_OPTIONS = ['Lobezno', 'Lobato', 'Subseisenero', 'Seisenero'] as const;

export const STAGES_GUIDE: StageGuideStep[] = [
  {
    id: 'lobezno',
    order: '01',
    phase: 'Preparación al ingreso',
    title: 'Recorrido para ser Lobato (Lobezno)',
    badgeName: 'Promesa del Lobato',
    placement: 'Insignia de Compromiso (Flor de Lis) y Cabeza de Lobo en gorra y camisa',
    durationOrAge: 'Ingreso (6 a 10 años · BP sugiere al menos 3 meses antes de la Promesa en el Plan de 1961)',
    howToEarn: [
      'Conocer y vivir las siete presas iniciales: Conocimiento del Escultismo, Conocimiento del Lobatismo, Espíritu del Lobato, Habilidades físicas, Salud e Higiene, Servicio a la Comunidad y Seguridad.',
      'Aprender de memoria y explicar el significado de la Ley de la Manada, la Promesa, el Lema («Siempre lo Mejor»), las 5 Máximas y la Oración del Lobato.',
      'Practicar el Saludo Scout, las palabras mágicas («Buena Caza»), el Gran Clamor (Gran Aullido), el Círculo de la Roca y el Círculo de Parada.',
      'Conocer la Bandera de la Manada, la insignia de Cabeza de Lobo, el Tótem, la historia de Mowgli y la pronunciación correcta de los nombres de la selva.',
      'Demostrar que puede empacar su mochila de cacería y aceptar voluntariamente su compromiso de Promesa.',
    ],
    insigniasDelivered: [
      'Pañoleta de Grupo',
      'Insignia de Compromiso (Flor de Lis)',
      'Motas de color amarillo',
      'Insignia del Lobo (Cabeza de Lobo)',
    ],
    sourceRef: 'ANSI «Tu labor en la Manada de Lobatos», pp. 28–29 · Manual de Lobatos BP, 1ª–6ª Dentellada y p. 183',
    summarySpeech:
      'Primera etapa: Recorrido para ser Lobato. El Lobezno aprende la Ley, la Promesa, el Lema, las Máximas, el Saludo, el Gran Clamor, el Uniforme, el Tótem y la historia de Mowgli. Al dar su Promesa recibe su pañoleta, la Flor de Lis, las motas amarillas y la insignia del Lobo.',
  },
  {
    id: 'lobato',
    order: '02',
    phase: 'Preparación al ingreso',
    title: 'Ceremonia de Promesa y vida en Seisena',
    badgeName: 'Lobato Promesado',
    placement: 'Parche hexagonal del color de la Seisena en el brazo izquierdo, a dos dedos de la costura del hombro',
    durationOrAge: 'Posterior al periodo de Lobezno (con inscripción y credencial vigente)',
    howToEarn: [
      'Estar inscrito en la Asociación y contar con credencial al corriente.',
      'En la ceremonia frente a Akela y el Círculo de Parada, responder sobre la Ley de la Manada y pronunciar con el corazón la Promesa.',
      'Estrechar la mano izquierda a Akela, saludar a la Manada y participar por primera vez en el Gran Clamor como Lobato.',
      'Integrarse a su Seisena (grupo de 6 compañeros con Seisenero y Subseisenero) y cuidar su cinta en el Tótem de Manada.',
    ],
    insigniasDelivered: [
      'Derecho pleno a portar el Uniforme de Lobato y la pañoleta',
      'Cinta con su nombre en el Tótem de Manada (nudo simple al hacer la Promesa)',
      'Posibilidad futura de ganar Nombre de Selva permanente',
    ],
    sourceRef: 'ANSI pp. 21, 25–27 y 51 · Manual de Lobatos BP, 6ª Dentellada (p. 42)',
    summarySpeech:
      'Al prometer ser Lobato se compromete a hacer siempre lo mejor, obedecer la Ley de la Manada y hacer una Buena Acción cada día. Se integra a su Seisena y coloca su cinta en el Tótem.',
  },
  {
    id: 'estrella1',
    order: '03',
    phase: 'Vida en la sección',
    title: 'Primera Estrella (Seeonee y Flor Roja)',
    badgeName: 'Primera Estrella · Seeonee → Flor Roja',
    placement: 'Brazo izquierdo debajo del parche de Seisena (Flor Roja sustituye a Seeonee) · 1ª Estrella en la gorra',
    durationOrAge: 'BP 1961: al menos 3 meses de servicio satisfactorio como Lobato',
    howToEarn: [
      'Cubrir el Recorrido de la Selva en orden ascendente: primero Seeonee y después Flor Roja.',
      'Completar las presas de Civismo (Bandera, Himno, hora del reloj), Pionerismo (nudos de Rizo y Vuelta de Escota), Fortaleza física (maromas, salto de rana, equilibrio, pelota y ejercicios BP).',
      'Demostrar hábitos de Aseo y orden (manos, uñas, dientes, pies, respirar por la nariz, doblar ropa y cuidar calzado), Primeros auxilios básicos, Señalización y Habilidad manual y creativa.',
      'En el Plan de BP 1961 se incluye además conocer reglas de seguridad vial (Tránsito) y germinar una planta (bulbo, bellota o semillas en franela).',
    ],
    insigniasDelivered: [
      'Insignia Seeonee (al cerrar la primera parte)',
      'Insignia Flor Roja (sustituye a Seeonee en la manga izquierda)',
      'Primera Estrella en la gorra (el primer ojo abierto del lobo)',
    ],
    sourceRef: 'ANSI pp. 29–30 · Manual de Lobatos BP, 6ª–9ª Dentellada y pp. 183–184',
    summarySpeech:
      'Primera Estrella: en ANSI se recorre Seeonee y luego Flor Roja, trabajando Civismo, Pionerismo con nudos Rizo y Vuelta de Escota, Fortaleza física, Aseo y orden, Primeros auxilios, Señalización y Creatividad.',
  },
  {
    id: 'estrella2',
    order: '04',
    phase: 'Vida en la sección',
    title: 'Segunda Estrella (Lobo Explorador y Lobo Cazador)',
    badgeName: 'Segunda Estrella · Explorador → Cazador',
    placement: 'Brazo izquierdo debajo de Flor Roja (Lobo Cazador sustituye a Lobo Explorador) · 2ª Estrella en la gorra',
    durationOrAge: 'BP 1961: al menos 9 meses de servicio satisfactorio como Lobato',
    howToEarn: [
      'Cubrir el Recorrido del Lobo en orden: primero Lobo Explorador y luego Lobo Cazador.',
      'Trabajar sus 6 presas: Expresión manual y creativa, Conocimiento de la naturaleza, Observación (aves, árboles, pista), Exploración (brújula de 8 puntos, fogata segura), Formación espiritual y Servicio a la comunidad.',
      'En el Plan de BP 1961 se añaden ahorro con trabajo propio, recado de memoria de 15 palabras, Semáforo o Morse, nudos Ballestrinque y As de Guía, saltar cuerda 30/30, tablón de equilibrio y primeros auxilios de cortadas, quemaduras y escaldaduras.',
      'En la investidura de Segunda Estrella se renueva la Promesa sosteniendo el Tótem de la Manada.',
    ],
    insigniasDelivered: [
      'Insignia Lobo Explorador',
      'Insignia Lobo Cazador (sustituye a Lobo Explorador en la manga izquierda)',
      'Segunda Estrella en la gorra (los dos ojos abiertos del lobo)',
    ],
    sourceRef: 'ANSI pp. 30–31 · Manual de Lobatos BP, 10ª–14ª Dentellada y pp. 184–185',
    summarySpeech:
      'Segunda Estrella: se recorre Lobo Explorador y luego Lobo Cazador. Abre los dos ojos del lobo con observación, naturaleza, brújula, fogata, señales, nudos Ballestrinque y As de Guía, ahorro y primeros auxilios.',
  },
  {
    id: 'mowgli',
    order: '05',
    phase: 'Vida en la sección',
    title: 'Recorrido de Mowgli e Insignia Terminal: Lobo Rampante',
    badgeName: 'Lobo Rampante',
    placement: 'Manga izquierda (sustituye a Flor Roja y Lobo Cazador al pasar a Tropa); rodeada por las especialidades en orden alfabético',
    durationOrAge: 'Al completar todos los recorridos y mínimo 9 especialidades requeridas',
    howToEarn: [
      'Completar todos los recorridos de vida en la sección: Seeonee, Flor Roja, Lobo Explorador y Lobo Cazador.',
      'Obtener especialidades en el Recorrido de Mowgli bajo guía de un sinodal (aprox. 3 meses por especialidad).',
      'Cumplir el mínimo exacto de ANSI para Lobo Rampante: 1 de Deportes, 1 de Expresión y Comunicación, 1 de Ciencia y Tecnología, 2 de Humanidades, 2 de Ecología y 2 de Seguridad y Rescate.',
      'Mantener la actitud de servicio y espíritu de Familia Feliz en toda la Manada.',
    ],
    insigniasDelivered: [
      'Insignias de Especialidad en color según cantidad del grupo (Amarillo = 1, Verde = 2, Rojo = 3; 4ª = certificado)',
      'Insignia Terminal Lobo Rampante (y diploma de reconocimiento ANSI)',
    ],
    sourceRef: 'ANSI pp. 32–33',
    summarySpeech:
      'Lobo Rampante es la insignia terminal ANSI de la Manada. Pide cubrir los recorridos previos más 1 especialidad de Deportes, 1 de Expresión y Comunicación, 1 de Ciencia y Tecnología, 2 de Humanidades, 2 de Ecología y 2 de Seguridad y Rescate.',
  },
  {
    id: 'senda',
    order: '06',
    phase: 'Preparación al futuro',
    title: 'Senda para Ser Scout (Paso a Tropa)',
    badgeName: 'Paso a Tropa',
    placement: 'Ceremonia de transición entre Manada (Círculo de Parada) y Tropa (Herradura)',
    durationOrAge: 'Entre los 10½ y 11 años de edad (independiente del avance previo)',
    howToEarn: [
      'Iniciar la Senda para Ser Scout junto con Akela y el Jefe de Tropa al acercarse a los 11 años.',
      'Cumplir los retos de introducción a la vida Scout (equivalentes a la etapa de ingreso de Tropa).',
      'Participar en la ceremonia de Paso a Tropa: cruzar la cuerda entre el Círculo de Parada y la herradura de la Tropa, repetir por última vez la Promesa de Lobato y despedirse de sus hermanos con un «Buena Caza».',
      'Recordar la frase de la 15ª Dentellada: «La fuerza de la Manada es la Tropa, y la fuerza de la Tropa es la Manada».',
    ],
    insigniasDelivered: [
      'Reconocimiento de despedida de la Manada',
      'Bienvenida a una Patrulla en la Tropa Scout (su cinta permanece en el Tótem)',
    ],
    sourceRef: 'ANSI p. 34 · Manual de Lobatos BP, 15ª Dentellada (pp. 112–114)',
    summarySpeech:
      'Entre los diez años y medio y los once años, el Lobato recorre la Senda para Ser Scout en coordinación con Akela y el Jefe de Tropa. En la ceremonia cruza la cuerda hacia la Tropa recordando que la fuerza de la Manada es la Tropa.',
  },
];

export const ANSI_SPECIALTY_STEPS = [
  'Elegir una especialidad que te apasione o que te ayude a superar un reto personal (con apoyo de tus Viejos Lobos).',
  'Contar con un sinodal (preferentemente una persona externa a la Manada que domine el tema) para asesorarte y evaluar tu constancia.',
  'Practicar y servir durante un periodo recomendado de aproximadamente 3 meses: el objetivo no es solo cumplir requisitos, sino seguir mejorándola y poniéndola al servicio de la comunidad.',
  'Colocar la insignia en la manga izquierda, a los costados de Seeonee/Flor Roja/Lobo Explorador/Lobo Cazador en orden alfabético.',
  'Nivel por color del área: 1 especialidad en un grupo = Amarillo (1er nivel), 2 especialidades = Verde (2do nivel), 3 especialidades = Rojo (3er nivel). Si obtienes una 4ª especialidad del mismo grupo, no se sustituye la insignia: se entrega certificado.',
];

export const ANSI_SPECIALTIES_GUIDE: SpecialtyAreaGuide[] = [
  {
    id: 'deportes',
    name: 'Deportes',
    icon: 'directions_run',
    requiredForRampante: 1,
    examples: ['Atletismo', 'Ciclismo', 'Defensa personal', 'Deportes en equipo', 'Natación', 'Patinaje'],
  },
  {
    id: 'ecologia',
    name: 'Ecología',
    icon: 'eco',
    requiredForRampante: 2,
    examples: ['Acecho', 'Amigo del mar', 'Botánica', 'Ornitología', 'Zoología'],
  },
  {
    id: 'expresion',
    name: 'Expresión y Comunicación',
    icon: 'theater_comedy',
    requiredForRampante: 1,
    examples: [
      'Artesanías',
      'Baile',
      'Bordado',
      'Cocina',
      'Coleccionista',
      'Costura',
      'Decoración',
      'Escritor',
      'Filatelia',
      'Fotografía',
      'Histrión',
      'Jardinería',
      'Juguetería',
      'Modelado',
      'Modelismo',
      'Música',
      'Oratoria',
      'Pintura',
      'Pirograbado',
    ],
  },
  {
    id: 'humanidades',
    name: 'Humanidades',
    icon: 'auto_stories',
    requiredForRampante: 2,
    examples: ['Ajedrecista', 'Historia', 'Intérprete', 'Lector', 'Liturgio', 'Tradiciones indígenas'],
  },
  {
    id: 'seguridad',
    name: 'Seguridad y Rescate',
    icon: 'medical_services',
    requiredForRampante: 2,
    examples: ['Guía', 'Higiene', 'Intendente', 'Ordenanza', 'Primeros auxilios', 'Seguridad vial', 'Señalación'],
  },
  {
    id: 'ciencia',
    name: 'Ciencia y Tecnología',
    icon: 'science',
    requiredForRampante: 1,
    examples: [
      'Astronomía',
      'Biología',
      'Carpintería',
      'Computación',
      'Electricista',
      'Geografía',
      'Geología',
      'Horticultura',
      'Matemáticas',
      'Mecanografía',
      'Piscicultura',
    ],
  },
];

export const BP_1916_SPECIALTY_RULES = [
  'En el Manual de Lobatos de 1916, Baden-Powell diseñó las especialidades como actividades individuales pensadas principalmente para Lobatos de Segunda Estrella (aunque los de Primera también podían iniciarlas), sin reemplazar el juego diario de la Manada.',
  'Se otorgaban por recomendación de un sinodal competente e independiente aprobado por la Asociación Local, usándolas en hileras paralelas sobre el brazo derecho.',
  'Su propósito era doble: corregir pequeños defectos de la infancia mediante hábitos positivos y fortalecer el carácter y la salud física.',
  'Cada vez que un Lobato ganaba una especialidad, se agregaba al Tótem un listón del color del grupo con su nombre escrito en una etiqueta.',
];

export const BP_1916_SPECIALTIES_GUIDE: BpSpecialtyGroupGuide[] = [
  {
    id: 'caracter',
    roman: 'Grupo I',
    name: 'Carácter',
    colorName: 'Insignia Azul',
    accentClass: 'bg-sky-100 text-sky-900 border-sky-300',
    description: 'Fomenta la inteligencia, la observación paciente y la perseverancia frente a la inexperiencia.',
    items: [
      {
        name: 'Coleccionista',
        summary: 'Orden, sistema y curiosidad sostenida.',
        requirements: [
          'Formar una colección ordenada durante al menos 3 meses (estampillas, monedas, plumas, hojas reproducidas o álbum de recortes).',
          'Explicar qué contiene y mostrar interés genuino por aprender sobre ella.',
        ],
      },
      {
        name: 'Observador',
        summary: 'Atención a la naturaleza y memoria visual.',
        requirements: [
          'Observar en su entorno y conocer hábitos de 6 animales, 6 aves, o 6 flores y 6 árboles.',
          'Encontrar el camino hasta 300 m siguiendo brújula o señales de pista.',
          'Recordar 9 de 12 objetos en el Juego de Kim.',
        ],
      },
      {
        name: 'Jardinero',
        summary: 'Constancia y cuidado de la vida vegetal.',
        requirements: [
          'Cuidar un jardín (aprox. 2 m²), jardinera de ventana o 2 plantas perennes durante 4 meses.',
          'Nombrar 6 plantas/hortalizas, 4 semillas, 3 enemigos y 3 amigos del jardín, y hacer crecer 2 cultivos sencillos.',
        ],
      },
    ],
  },
  {
    id: 'manualidades',
    roman: 'Grupo II',
    name: 'Manualidades',
    colorName: 'Insignia Amarilla',
    accentClass: 'bg-amber-100 text-amber-900 border-amber-300',
    description: 'Canaliza la energía hacia la creatividad, el cuidado de las cosas y la destreza con las manos.',
    items: [
      {
        name: 'Artista',
        summary: 'Expresión visual y observación de la forma.',
        requirements: [
          'Dibujar ante el sinodal una ilustración original (mínimo 18 × 12 cm), llevar álbum de 3 meses, ilustrar un cuento en 4 escenas o modelar en barro/arcilla.',
        ],
      },
      {
        name: 'Remendón',
        summary: 'Autonomía y cuidado de la propia ropa.',
        requirements: [
          'Enhebrar aguja, pegar un botón, zurcir un agujero y remendar un rasgón.',
          'Completar 2 extras: tejer, malla, punto de cruz, tapete, lavar/planchar pañoleta, canasta o rafia.',
        ],
      },
      {
        name: 'Juguetero',
        summary: 'Ingenio construyendo con materiales sencillos.',
        requirements: [
          'Crear un artículo con materiales sobrantes y un juguete compuesto (o reacondicionar 2 juguetes duraderos) distinto al presentado en Segunda Estrella.',
        ],
      },
    ],
  },
  {
    id: 'servicio',
    roman: 'Grupo III',
    name: 'Servicio a otros',
    colorName: 'Insignia Roja',
    accentClass: 'bg-red-100 text-red-900 border-red-300',
    description: 'Cultiva la empatía, la obediencia útil y la disposición a ayudar al prójimo.',
    items: [
      {
        name: 'Primeros Auxilios',
        summary: 'Atención calmada en accidentes menores.',
        requirements: [
          'Limpiar y cubrir raspaduras, vendar mano y rodilla y poner un cabestrillo grande.',
          'Saber detener sangrado nasal, apagar ropa incendiada, atender quemaduras menores y pedir ayuda a adultos.',
        ],
      },
      {
        name: 'Guía',
        summary: 'Orientación clara y cortesía ciudadana.',
        requirements: [
          'Dar direcciones claras y corteses a un visitante.',
          'Ubicar policía, médico, farmacia, bomberos y transporte local, y saber llamar a emergencias.',
        ],
      },
      {
        name: 'Doméstico',
        summary: 'Ayuda real y alegre en el hogar.',
        requirements: [
          'Preparar una bebida caliente y cocinar huevo/papas con seguridad.',
          'Tender la cama, lavar trastes, limpiar ventanas, barrer y servir la mesa para al menos 3 personas.',
        ],
      },
    ],
  },
  {
    id: 'cultura-fisica',
    roman: 'Grupo IV',
    name: 'Cultura Física',
    colorName: 'Insignia Verde',
    accentClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    description: 'Desarrolla fuerza, coordinación, higiene y espíritu deportivo con respeto.',
    items: [
      {
        name: 'Atleta',
        summary: 'Pruebas adaptadas por edad (Clase A: 7–9 años, Clase B: 9–11 años).',
        requirements: [
          'Carrera (45 m / 54 m en 10 s), salto de altura (75 / 80 cm), salto de longitud (1.80 / 2.25 m).',
          'Trepar árbol o cuerda, lanzar pelota y atraparla.',
        ],
      },
      {
        name: 'Nadador',
        summary: 'Seguridad y confianza en el agua con supervisión.',
        requirements: [
          'Nadar 25 m, flotar de espalda, nadar de espalda 15 m y sumergirse o dar un salto seguro desde la orilla.',
        ],
      },
      {
        name: 'Jugador de Equipo',
        summary: 'Cooperación, juego limpio y autocontrol.',
        requirements: [
          'Participar regularmente en un equipo organizado (mínimo 6 partidos) y recibir recomendación por su espíritu deportivo.',
        ],
      },
    ],
  },
];

export const BP_FAULTS_REMEDIES: FaultRemedyRow[] = [
  {
    faults: 'Exhibicionismo, bravuconadas, timidez, mentira',
    cause: 'Inexperiencia',
    education: 'Carácter',
    remedy: 'Inteligencia y perseverancia',
    bpSpecialties: 'Coleccionista, Observador, Jardinero',
  },
  {
    faults: 'Travesura, destructividad, descuido, impaciencia',
    cause: 'Falta de interés y curiosidad',
    education: 'Carácter',
    remedy: 'Manualidades',
    bpSpecialties: 'Artista, Remendón, Juguetero',
  },
  {
    faults: 'Desobediencia, egoísmo, crueldad',
    cause: 'Desprecio por los demás',
    education: 'Carácter',
    remedy: 'Servicio al prójimo',
    bpSpecialties: 'Primeros auxilios, Doméstico, Guía (y Lector/Cocina en ANSI)',
  },
  {
    faults: 'Torpeza, desarrollo físico inadecuado',
    cause: 'Falta de conocimientos y ejercicios',
    education: 'Salud física',
    remedy: 'Gimnasia e higiene',
    bpSpecialties: 'Atleta, Nadador, Jugador de equipo',
  },
];
