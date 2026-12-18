import { CUADRO_DESCRIPTIONS } from './scoutContent';
import type { AkelaEntry, AppState, BioId, Biography, CuadroItem, ExtraChallenge, GlossaryItem, MowgliSpecialty, QuizQuestion, SeisenaPreset, StageId, StageInfo, StageStory, ValueBadge } from '../types/scout';

export const ASSETS = {
  seeoneeHero: '/src/assets/images/seeonee_hero_1797611251401.jpg',
  wolfEmblem: '/src/assets/images/badge_wolf_emblem_1797611253225.jpg',
};

export const STAGES: StageInfo[] = [
  {
    "id": "lobezno",
    "emoji": "🐾",
    "name": "Lobezno",
    "subtitle": "Ingreso · 17 puntos de Lobezno",
    "badge": "Promesa del Lobezno"
  },
  {
    "id": "lobato",
    "emoji": "🐺",
    "name": "Lobato",
    "subtitle": "Preliminar → Promesa",
    "badge": "Promesa de Lobato"
  },
  {
    "id": "estrella1",
    "emoji": "⭐",
    "name": "Primera Estrella",
    "subtitle": "Seeonee y Flor Roja",
    "badge": "1ª Estrella"
  },
  {
    "id": "estrella2",
    "emoji": "⭐⭐",
    "name": "Segunda Estrella",
    "subtitle": "Explorador y Cazador",
    "badge": "2ª Estrella"
  }
];

export const VALUES_BADGES: ValueBadge[] = [
  {
    "id": "escucha",
    "name": "Escucha",
    "emoji": "👂",
    "desc": "Escuchas con atención a tu Viejo Lobo y manada."
  },
  {
    "id": "alegria",
    "name": "Alegría",
    "emoji": "☀️",
    "desc": "Mantienes los ojos y oídos abiertos con alegría."
  },
  {
    "id": "verdad",
    "name": "Verdad",
    "emoji": "🌿",
    "desc": "Dices la verdad aunque sea difícil."
  },
  {
    "id": "servicio",
    "name": "Servicio",
    "emoji": "🤝",
    "desc": "Haces una Buena Acción cada día."
  },
  {
    "id": "superacion",
    "name": "Superación",
    "emoji": "⛰️",
    "desc": "Te vences a ti mismo cada día."
  },
  {
    "id": "companerismo",
    "name": "Compañerismo",
    "emoji": "🐺",
    "desc": "Cuidas y apoyas a tu Seisena."
  }
];

export const GOOD_DEEDS: string[] = [
  "Ayuda hoy a ordenar un espacio de tu casa sin que te lo pidan.",
  "Escucha con atención a alguien de tu familia o escuela cuando te hable.",
  "Invita a jugar a alguien que esté solo o sola en el recreo.",
  "Agradece con una sonrisa a quien prepare tu comida hoy.",
  "Recoge una basura que veas en el suelo y ponla en su lugar."
];

export const SEISENA_PRESETS: SeisenaPreset[] = [
  {
    "name": "Seisena Blanca",
    "emoji": "⚪",
    "colorClass": "bg-light-surface-container-lowest border-light-outline-variant"
  },
  {
    "name": "Seisena Gris",
    "emoji": "🩶",
    "colorClass": "bg-light-surface-container border-light-outline"
  },
  {
    "name": "Seisena Roja",
    "emoji": "🔴",
    "colorClass": "bg-warning-container border-warning"
  },
  {
    "name": "Seisena Marrón",
    "emoji": "🟤",
    "colorClass": "bg-warning-container border-warning"
  },
  {
    "name": "Seisena Negra",
    "emoji": "⚫",
    "colorClass": "bg-light-surface-container-high border-light-on-surface"
  },
  {
    "name": "Seisena Parda",
    "emoji": "🟠",
    "colorClass": "bg-light-surface-variant border-light-primary"
  }
];

export const STORIES: Record<StageId, StageStory> = {
  "lobezno": {
    "title": "El Llamado de la Selva del Seeonee",
    "pill": "🐾 Etapa 1 · Lobezno",
    "keywords": [
      {
        "word": "Akela",
        "def": "El lobo solitario y jefe sabio que dirige el Consejo de la Roca con justicia."
      },
      {
        "word": "Manada",
        "def": "La gran familia de Lobatos y Gacelas que juega, aprende y crece unida."
      },
      {
        "word": "Siempre lo Mejor",
        "def": "El Lema de todos los Lobatos: dar nuestro máximo esfuerzo con alegría."
      }
    ],
    "sections": [
      "En lo profundo de la Selva del Seeonee, bajo la luz tibia de la luna, el gran lobo Akela reunió a toda la Manada alrededor de la Peña del Consejo. Un pequeño cachorro curioso se acercó dando saltitos, con las orejas muy atentas.",
      "Akela sonrió y le dijo: \"Bienvenido a nuestra familia. Aquí aprenderás los 17 puntos de Lobezno, el Saludo con dos dedos en alto como las orejas del lobo, y nuestro Lema que nos guía cada día: Siempre lo Mejor\".",
      "Desde esa noche, el Lobezno entendió que la Ley de la Manada se resume en dos tesoros: escuchar y obedecer al Viejo Lobo, y vencerse a sí mismo para ayudar con alegría a los demás."
    ]
  },
  "lobato": {
    "title": "La Promesa bajo el Tótem",
    "pill": "🐺 Etapa 2 · Lobato",
    "keywords": [
      {
        "word": "Baloo",
        "def": "El oso pardo maestro de la Ley de la Selva que enseña con paciencia y cariño."
      },
      {
        "word": "Bagheera",
        "def": "La pantera negra ágil y valiente que cuida a Mowgli y enseña destrezas."
      },
      {
        "word": "Tótem",
        "def": "El símbolo sagrado que reúne a la Manada y guarda los listones de cada Promesa."
      }
    ],
    "sections": [
      "Cuando el cachorro crece, Baloo y Bagheera lo acompañan en su Preliminar para prepararse rumbo a su Promesa de Lobato. En su Seisena de seis compañeros, aprende a formar el Círculo de la Roca al escuchar \"¡Manada!\".",
      "Juntos cuidan su uniforme y su pañoleta, practican el Gran Clamor y descubren que cada prenda recuerda el compromiso de decir siempre la verdad y mantener los ojos y oídos bien abiertos.",
      "El día de la Ceremonia, frente al Tótem de la Manada, pronuncia su Promesa voluntaria y ata un listón del color de su Seisena, sintiendo el orgullo de pertenecer a la hermandad Scout."
    ]
  },
  "estrella1": {
    "title": "El Primer Ojo Abierto en Seeonee",
    "pill": "⭐ Etapa 3 · Primera Estrella",
    "keywords": [
      {
        "word": "Gran Clamor",
        "def": "El saludo circular de celebración que termina con \"¡Akela, haremos lo mejor!\"."
      },
      {
        "word": "Buena Acción",
        "def": "Un servicio diario hecho con alegría y sin esperar premio a cambio."
      },
      {
        "word": "Hathi",
        "def": "El elefante sabio que guarda la memoria y las leyes antiguas de la selva."
      }
    ],
    "sections": [
      "Así como los lobos cachorros abren primero un ojo para descubrir el mundo, la Primera Estrella marca el momento de explorar con curiosidad los caminos de Seeonee y la Flor Roja.",
      "En esta etapa el Lobato aprende a leer el reloj, practicar nudos de pionerismo, cuidar su fortaleza física, el aseo y el orden, y conocer las señales básicas para ayudar en primeros auxilios.",
      "Con el Gran Clamor resonando en el claro del bosque, recuerda que hacer una Buena Acción cada día transforma la selva y la escuela en un lugar más amable."
    ]
  },
  "estrella2": {
    "title": "Ambos Ojos Abiertos: Explorador y Cazador",
    "pill": "⭐⭐ Etapa 4 · Segunda Estrella",
    "keywords": [
      {
        "word": "Seisenero",
        "def": "El Lobato o Gacela que anima, organiza y cuida con el ejemplo a su equipo de seis."
      },
      {
        "word": "Bandar-log",
        "def": "Los monos desordenados que nos recuerdan por qué es valioso cumplir la palabra."
      },
      {
        "word": "Tropa Scout",
        "def": "La siguiente gran aventura a la que pasa el Lobato al terminar su recorrido."
      }
    ],
    "sections": [
      "Al llegar a la Segunda Estrella, el Lobato abre ambos ojos por completo. Ahora es ejemplo para los Lobeznos recién llegados y guía con paciencia a su Seisena como Lobo Explorador y Lobo Cazador.",
      "Observa las huellas en la naturaleza, cuida las plantas y animales, sirve a su comunidad y evita el desorden de los Bandar-log cumpliendo siempre sus promesas.",
      "Cuando se acerca su pase a la Tropa Scout, mira atrás con gratitud hacia la Peña del Consejo, sabiendo que el espíritu de \"¡Siempre lo Mejor!\" lo acompañará toda la vida."
    ]
  }
};

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    "emoji": "🐺",
    "name": "Akela",
    "tag": "Personaje",
    "desc": "El lobo solitario y jefe sabio de la Manada del Seeonee. Dirige el Consejo de la Roca con justicia."
  },
  {
    "emoji": "🐻",
    "name": "Baloo",
    "tag": "Personaje",
    "desc": "El oso pardo maestro de la Ley de la Selva. Enseña con paciencia y alegría a los lobeznos."
  },
  {
    "emoji": "🐆",
    "name": "Bagheera",
    "tag": "Personaje",
    "desc": "La pantera negra ágil y protectora que enseña a Mowgli a moverse con destreza y valentía."
  },
  {
    "emoji": "🧒🏽",
    "name": "Mowgli",
    "tag": "Personaje",
    "desc": "El niño criado por los lobos del Seeonee cuyo nombre significa \"rana\". Vive la Ley de la Selva."
  },
  {
    "emoji": "🐍",
    "name": "Kaa",
    "tag": "Personaje",
    "desc": "La serpiente sabia y serena que ayuda a rescatar a Mowgli de los monos Bandar-log."
  },
  {
    "emoji": "🐘",
    "name": "Hathi",
    "tag": "Personaje",
    "desc": "El elefante antiguo que guarda el orden, la paz y las historias más viejas de la selva."
  },
  {
    "emoji": "🐯",
    "name": "Shere Khan",
    "tag": "Personaje",
    "desc": "El tigre orgulloso que no respeta la Ley de la Selva y nos recuerda la importancia de la justicia."
  },
  {
    "emoji": "🐒",
    "name": "Bandar-log",
    "tag": "Personaje",
    "desc": "Los monos ruidosos sin ley ni palabra; enseñan por qué es importante ser ordenados y responsables."
  },
  {
    "emoji": "🪵",
    "name": "Tótem de la Manada",
    "tag": "Símbolo",
    "desc": "Insignia central de la Manada con cabeza de lobo donde se atan los listones de cada Promesa."
  },
  {
    "emoji": "🧣",
    "name": "Pañoleta Scout",
    "tag": "Símbolo",
    "desc": "Prenda triangular con los colores de tu Grupo Scout que representa hermandad y servicio."
  },
  {
    "emoji": "⭕",
    "name": "Círculo de la Roca",
    "tag": "Círculo",
    "desc": "Formación ordenada alrededor de Akela para escuchar avisos, cuentos y decisiones de la Manada."
  },
  {
    "emoji": "🗣️",
    "name": "El Gran Clamor",
    "tag": "Ceremonia",
    "desc": "Saludo circular de celebración que termina con fuerza: \"¡Akela, haremos lo mejor!\"."
  },
  {
    "emoji": "👥",
    "name": "Seisena",
    "tag": "Equipo",
    "desc": "Pequeño equipo de seis Lobatos o Gacelas identificados por un color y guiados por un Seisenero."
  }
];

export const BIOGRAPHIES: Record<BioId, Biography> = {
  "baden-powell": {
    "emoji": "⛺",
    "title": "Robert Baden-Powell (B-P)",
    "facts": [
      {
        "label": "Nacimiento",
        "val": "22 de febrero de 1857, Londres"
      },
      {
        "label": "Primer campamento",
        "val": "Isla de Brownsea, 1907"
      },
      {
        "label": "Creó los Lobatos",
        "val": "En 1916 con el Manual del Lobato"
      }
    ],
    "story": "Robert Baden-Powell, conocido con cariño como B-P, fue el fundador del Movimiento Scout en todo el mundo. Desde niño disfrutaba explorar bosques, observar animales y dibujar con ambas manos. En 1907 organizó el primer campamento Scout en la Isla de Brownsea, y al ver que los hermanos más pequeños de 7 a 11 años también querían vivir aventuras, creó en 1916 la Manada de Lobatos inspirada en \"El Libro de la Selva\" de su amigo Rudyard Kipling. Su último mensaje nos invitó a dejar el mundo un poco mejor de como lo encontramos."
  },
  "hermano-francisco": {
    "emoji": "🕊️",
    "title": "Hermano Francisco de Asís",
    "facts": [
      {
        "label": "Patrono de la Manada",
        "val": "Amigo de los animales y la paz"
      },
      {
        "label": "Historia famosa",
        "val": "El hermano lobo de Gubbio"
      },
      {
        "label": "Valor principal",
        "val": "Humildad, servicio y alegría"
      }
    ],
    "story": "El Hermano Francisco de Asís nació en Italia y dedicó su vida a cuidar a los más necesitados, amar a todas las criaturas de la naturaleza y sembrar paz. La historia más recordada por los Lobatos cuenta cómo habló con mansedumbre a un lobo feroz que asustaba al pueblo de Gubbio, llamándolo \"Hermano Lobo\" y logrando que hicieran las paces. Por su respeto a la creación, su alegría sencilla y su amor por los animales, es el patrono y amigo especial de todas las Manadas del mundo."
  },
  "historia-scout": {
    "emoji": "📜",
    "title": "Historia del Escultismo y el Lobatismo",
    "facts": [
      {
        "label": "1907 · Brownsea",
        "val": "Nace el Escultismo con 20 jóvenes"
      },
      {
        "label": "1916 · Lobatismo",
        "val": "Nace la Manada de Lobatos"
      },
      {
        "label": "Lema Mundial",
        "val": "¡Siempre lo Mejor! en cada Manada"
      }
    ],
    "story": "La historia del Escultismo comenzó en el verano de 1907 en la isla de Brownsea, Inglaterra, cuando Baden-Powell reunió a jóvenes de distintos orígenes para aprender a acampar, trabajar en equipo y servir. Poco después, en 1908, publicó \"Escultismo para Muchachos\" y el movimiento creció por todos los continentes. En 1916 nació oficialmente la rama de Lobatos, junto con Vera Barclay como la primera Akela, llevando la magia de la Selva del Seeonee, las Seisenas y la Buena Acción diaria a millones de niñas y niños."
  }
};

export const BIO_QUESTIONS: Record<BioId, QuizQuestion[]> = {
  "baden-powell": [
    {
      "id": "bp1",
      "stage": "lobezno",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Quién fue el fundador del Movimiento Scout mundial?",
      "options": [
        "Robert Baden-Powell",
        "Rudyard Kipling",
        "Akela",
        "Ernest Seton"
      ],
      "answer": 0,
      "hint": "Sus iniciales son B-P.",
      "explanation": "Robert Baden-Powell fundó el Escultismo en 1907."
    },
    {
      "id": "bp2",
      "stage": "lobezno",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿En qué ciudad nació Robert Baden-Powell?",
      "options": [
        "Londres",
        "París",
        "Madrid",
        "Roma"
      ],
      "answer": 0,
      "hint": "Es la capital de Inglaterra.",
      "explanation": "Nació en Londres el 22 de febrero de 1857."
    },
    {
      "id": "bp3",
      "stage": "lobezno",
      "topic": "Biografía",
      "format": "boolean",
      "text": "Baden-Powell organizó el primer campamento Scout en la Isla de Brownsea en 1907.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Fue una pequeña isla al sur de Inglaterra.",
      "explanation": "¡Exacto! En 1907 comenzó la aventura Scout en Brownsea."
    },
    {
      "id": "bp4",
      "stage": "lobato",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿En qué año creó Baden-Powell la rama de los Lobatos?",
      "options": [
        "1916",
        "1950",
        "1890",
        "1985"
      ],
      "answer": 0,
      "hint": "Nueve años después del campamento de Brownsea.",
      "explanation": "En 1916 publicó el Manual del Lobato y nació la Manada."
    },
    {
      "id": "bp5",
      "stage": "lobato",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Qué famoso libro inspiró a Baden-Powell para ambientar a la Manada?",
      "options": [
        "El Libro de la Selva",
        "La Isla del Tesoro",
        "Don Quijote",
        "El Principito"
      ],
      "answer": 0,
      "hint": "Lo escribió su amigo Rudyard Kipling.",
      "explanation": "El Libro de la Selva dio vida a Mowgli, Akela y Baloo en la Manada."
    },
    {
      "id": "bp6",
      "stage": "lobato",
      "topic": "Biografía",
      "format": "boolean",
      "text": "Baden-Powell sabía dibujar y escribir muy bien tanto con la mano derecha como con la izquierda.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Era ambidiestro.",
      "explanation": "¡Cierto! Eso también inspira el apretón de mano izquierda Scout."
    },
    {
      "id": "bp7",
      "stage": "estrella1",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Cómo llamaban con cariño los Scouts a Robert Baden-Powell?",
      "options": [
        "B-P",
        "Jefe Rojo",
        "Señor Lobo",
        "Capitán Sur"
      ],
      "answer": 0,
      "hint": "Son las iniciales de sus dos apellidos.",
      "explanation": "En todo el mundo se le conoce con cariño como B-P."
    },
    {
      "id": "bp8",
      "stage": "estrella1",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Qué día se celebra el Día del Pensamiento Scout en honor al cumpleaños de B-P?",
      "options": [
        "22 de febrero",
        "15 de septiembre",
        "1 de mayo",
        "25 de diciembre"
      ],
      "answer": 0,
      "hint": "Es en el segundo mes del año.",
      "explanation": "El 22 de febrero nacieron tanto Robert como Olave Baden-Powell."
    },
    {
      "id": "bp9",
      "stage": "estrella1",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Qué consejo dejó B-P en su carta de despedida a los Scouts?",
      "options": [
        "Dejar el mundo un poco mejor de como lo encontramos",
        "Jugar solo cuando haga sol",
        "Guardar todas las insignias en un cajón",
        "No hablar con nadie nuevo"
      ],
      "answer": 0,
      "hint": "Nos invita a mejorar el mundo con nuestras acciones.",
      "explanation": "Dejar el mundo mejor de como lo encontramos es una gran meta Scout."
    },
    {
      "id": "bp10",
      "stage": "estrella2",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Quién fue la esposa de Baden-Powell y Jefa Guía Mundial?",
      "options": [
        "Olave Baden-Powell",
        "Vera Barclay",
        "Agnes Baden-Powell",
        "María Montessori"
      ],
      "answer": 0,
      "hint": "También nació un 22 de febrero.",
      "explanation": "Olave Baden-Powell impulsó el Guidismo y el Escultismo femenino en todo el mundo."
    },
    {
      "id": "bp11",
      "stage": "estrella2",
      "topic": "Biografía",
      "format": "boolean",
      "text": "El primer campamento de Brownsea tuvo 4 patrullas: Lobos, Toros, Chorlitos y Cuervos.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Eran 20 jóvenes divididos en 4 equipos.",
      "explanation": "Sí, allí nacieron las primeras patrullas Scout."
    },
    {
      "id": "bp12",
      "stage": "estrella2",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Qué instrumento usaba B-P para llamar a los jóvenes en Brownsea?",
      "options": [
        "Un cuerno de kudú",
        "Una campana eléctrica",
        "Un megáfono",
        "Un tambor de metal"
      ],
      "answer": 0,
      "hint": "Era un cuerno tradicional africano.",
      "explanation": "El cuerno de kudú se convirtió en símbolo de llamada Scout."
    },
    {
      "id": "bp13",
      "stage": "lobezno",
      "topic": "Biografía",
      "format": "situation",
      "text": "¿Qué harías tú para vivir hoy la enseñanza de B-P en tu escuela?",
      "options": [
        "Dejar limpio mi lugar y ayudar a un compañero",
        "Dejar la basura para que otro la recoja",
        "No prestar mis colores",
        "Irse sin despedirse"
      ],
      "answer": 0,
      "hint": "Recuerda dejar el lugar mejor de como lo encontraste.",
      "explanation": "Pequeñas buenas acciones diarias hacen realidad el sueño de B-P."
    },
    {
      "id": "bp14",
      "stage": "lobato",
      "topic": "Biografía",
      "format": "multiple",
      "text": "¿Cómo se llamó el libro que B-P escribió para los jóvenes en 1908?",
      "options": [
        "Escultismo para Muchachos",
        "Manual de la Roca",
        "Viajes por África",
        "Guía de Nudos"
      ],
      "answer": 0,
      "hint": "Lleva la palabra Escultismo en el título.",
      "explanation": "Escultismo para Muchachos inspiró grupos Scouts en todo el planeta."
    },
    {
      "id": "bp15",
      "stage": "estrella1",
      "topic": "Biografía",
      "format": "boolean",
      "text": "Baden-Powell pensaba que la alegría y el juego al aire libre ayudan a aprender mejor.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "El método Scout aprende jugando.",
      "explanation": "¡Claro! En la Manada aprendemos jugando y disfrutando la naturaleza."
    }
  ],
  "hermano-francisco": [
    {
      "id": "hf1",
      "stage": "lobezno",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿De qué ciudad de Italia era el Hermano Francisco?",
      "options": [
        "Asís",
        "Venecia",
        "Nápoles",
        "Milán"
      ],
      "answer": 0,
      "hint": "Siempre se le llama Francisco de...",
      "explanation": "El Hermano Francisco nació en Asís, Italia."
    },
    {
      "id": "hf2",
      "stage": "lobezno",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Con qué animal tuvo el Hermano Francisco un famoso encuentro de paz en Gubbio?",
      "options": [
        "Con un lobo",
        "Con un león",
        "Con un águila",
        "Con un oso"
      ],
      "answer": 0,
      "hint": "Es el mismo animal que da nombre a nuestra Manada.",
      "explanation": "Habló con dulzura al Hermano Lobo de Gubbio y trajo paz al pueblo."
    },
    {
      "id": "hf3",
      "stage": "lobezno",
      "topic": "Hermano Francisco",
      "format": "boolean",
      "text": "El Hermano Francisco es considerado amigo especial y patrono de las Manadas de Lobatos.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Por su amor a los animales y la paz.",
      "explanation": "¡Sí! Su amor por la naturaleza inspira a los Lobatos."
    },
    {
      "id": "hf4",
      "stage": "lobato",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Cómo llamaba el Hermano Francisco al sol, al agua y a los animales?",
      "options": [
        "Hermanos y hermanas",
        "Objetos lejanos",
        "Rivales del bosque",
        "Propiedades privadas"
      ],
      "answer": 0,
      "hint": "Sentía que todos formábamos una gran familia.",
      "explanation": "Llamaba Hermano Sol, Hermana Agua y Hermano Lobo a toda la creación."
    },
    {
      "id": "hf5",
      "stage": "lobato",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Qué valor mostró el Hermano Francisco al acercarse sin miedo al lobo de Gubbio?",
      "options": [
        "Valentía, paz y respeto",
        "Enojo y gritos",
        "Orgullo y prisa",
        "Miedo y silencio"
      ],
      "answer": 0,
      "hint": "No usó armas, sino palabras amables.",
      "explanation": "Con respeto y valentía transformó el miedo en amistad."
    },
    {
      "id": "hf6",
      "stage": "lobato",
      "topic": "Hermano Francisco",
      "format": "boolean",
      "text": "El Hermano Francisco enseñaba que debemos cuidar las plantas y respetar a los animales.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Cuidaba toda la naturaleza.",
      "explanation": "Cuidar la naturaleza es una enseñanza central del Hermano Francisco."
    },
    {
      "id": "hf7",
      "stage": "estrella1",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Qué celebran muchas Manadas alrededor del 4 de octubre?",
      "options": [
        "La fiesta del Hermano Francisco y el cuidado animal",
        "El inicio del invierno",
        "La carrera de bicicletas",
        "El cambio de año"
      ],
      "answer": 0,
      "hint": "Es la fecha en que se recuerda a Francisco de Asís.",
      "explanation": "El 4 de octubre recordamos su ejemplo de paz y respeto por los animales."
    },
    {
      "id": "hf8",
      "stage": "estrella1",
      "topic": "Hermano Francisco",
      "format": "situation",
      "text": "¿Qué harías tú si ves a una mascota o ave lastimada siguiendo el ejemplo del Hermano Francisco?",
      "options": [
        "Avisar a un adulto y ayudar con cuidado",
        "Molestarla o asustarla",
        "Ignorarla y reír",
        "Lanzarle piedras"
      ],
      "answer": 0,
      "hint": "El Lobato protege a los seres vivos.",
      "explanation": "Pedir ayuda y cuidar con ternura refleja el espíritu del Hermano Francisco."
    },
    {
      "id": "hf9",
      "stage": "estrella1",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Qué significa la palabra \"paz\" en la vida del Hermano Francisco?",
      "options": [
        "Llevarse bien, perdonar y ayudar con alegría",
        "No hablar nunca con nadie",
        "Ganar todas las discusiones",
        "Estar siempre serio"
      ],
      "answer": 0,
      "hint": "Construir amistad donde había problemas.",
      "explanation": "Ser constructor de paz es dialogar y ayudar con alegría."
    },
    {
      "id": "hf10",
      "stage": "estrella2",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Qué compuso el Hermano Francisco para agradecer por la naturaleza?",
      "options": [
        "El Cántico de las Criaturas",
        "El Mapa del Tesoro",
        "La Canción del Tren",
        "El Reglamento de Fútbol"
      ],
      "answer": 0,
      "hint": "Es un canto agradeciendo por el sol, la luna y la tierra.",
      "explanation": "En el Cántico de las Criaturas agradeció por toda la creación."
    },
    {
      "id": "hf11",
      "stage": "estrella2",
      "topic": "Hermano Francisco",
      "format": "boolean",
      "text": "Según la historia de Gubbio, el pueblo y el lobo hicieron un pacto de amistad y respeto.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "El pueblo prometió darle alimento y el lobo no asustar más.",
      "explanation": "¡Exacto! Ambos cumplieron su palabra con respeto."
    },
    {
      "id": "hf12",
      "stage": "estrella2",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Cómo se relaciona la Oración del Lobato con el ejemplo del Hermano Francisco?",
      "options": [
        "Pidiendo ser alegre, servicial y cuidar la creación",
        "Pidiendo muchos juguetes",
        "Pidiendo no hacer tareas",
        "Pidiendo ganar siempre"
      ],
      "answer": 0,
      "hint": "Habla de amar, servir y alegrar a los demás.",
      "explanation": "Ambos nos invitan a servir con humildad y alegría."
    },
    {
      "id": "hf13",
      "stage": "lobezno",
      "topic": "Hermano Francisco",
      "format": "boolean",
      "text": "El Hermano Francisco vivía con sencillez y compartía lo que tenía con los demás.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Prefería ayudar que acumular cosas.",
      "explanation": "Vivir con sencillez y generosidad nos acerca a todos."
    },
    {
      "id": "hf14",
      "stage": "lobato",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Qué cualidad del Hermano Francisco podemos imitar en nuestra Seisena?",
      "options": [
        "Escuchar con paciencia y unir al equipo",
        "Pelear por el primer lugar",
        "Esconder los materiales",
        "Burlarse de quien se equivoca"
      ],
      "answer": 0,
      "hint": "Busca la armonía del grupo.",
      "explanation": "Escuchar con paciencia fortalece la unión de la Seisena."
    },
    {
      "id": "hf15",
      "stage": "estrella1",
      "topic": "Hermano Francisco",
      "format": "multiple",
      "text": "¿Por qué es importante ahorrar agua y no desperdiciar comida?",
      "options": [
        "Porque cuidamos los regalos de la naturaleza",
        "Para que sobre espacio en la mochila",
        "Porque lo dicen las películas",
        "No tiene importancia"
      ],
      "answer": 0,
      "hint": "Es respeto por la Hermana Agua y la Tierra.",
      "explanation": "Cuidar el agua y los alimentos honra la naturaleza que compartimos."
    }
  ],
  "historia-scout": [
    {
      "id": "hs1",
      "stage": "lobezno",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿En qué año nació el Movimiento Scout en el mundo?",
      "options": [
        "1907",
        "1957",
        "1999",
        "1810"
      ],
      "answer": 0,
      "hint": "Con el campamento de Brownsea.",
      "explanation": "En 1907 comenzó el Escultismo en la Isla de Brownsea."
    },
    {
      "id": "hs2",
      "stage": "lobezno",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Quién escribió \"El Libro de la Selva\", fuente de inspiración de la Manada?",
      "options": [
        "Rudyard Kipling",
        "Julio Verne",
        "Baden-Powell",
        "Miguel de Cervantes"
      ],
      "answer": 0,
      "hint": "Era un escritor amigo de Baden-Powell.",
      "explanation": "Rudyard Kipling escribió las historias de Mowgli en la Selva del Seeonee."
    },
    {
      "id": "hs3",
      "stage": "lobezno",
      "topic": "Historia Scout",
      "format": "boolean",
      "text": "Al inicio, el Escultismo solo tenía jóvenes mayores de 11 años y luego se creó la Manada.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Los hermanos menores pidieron su propia sección.",
      "explanation": "¡Así es! En 1916 nació la Manada para niñas y niños de 7 a 11 años."
    },
    {
      "id": "hs4",
      "stage": "lobato",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Quién fue la primera mujer en dirigir Lobatos y ayudar a crear sus juegos y ceremonias?",
      "options": [
        "Vera Barclay",
        "Olave Baden-Powell",
        "Juana de Arco",
        "Marie Curie"
      ],
      "answer": 0,
      "hint": "Fue la primera Akela de la historia.",
      "explanation": "Vera Barclay fue la primera Akela y ayudó a formar las primeras Manadas."
    },
    {
      "id": "hs5",
      "stage": "lobato",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Qué significa la palabra \"Scout\" en español?",
      "options": [
        "Explorador",
        "Marinero",
        "Constructor",
        "Músico"
      ],
      "answer": 0,
      "hint": "Alguien que observa el camino y va adelante.",
      "explanation": "Scout significa explorador: quien observa, aprende y abre camino."
    },
    {
      "id": "hs6",
      "stage": "lobato",
      "topic": "Historia Scout",
      "format": "boolean",
      "text": "El saludo con la mano izquierda simboliza amistad y confianza porque está más cerca del corazón.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Es una tradición Scout en todo el mundo.",
      "explanation": "¡Exacto! El apretón con la mano izquierda es signo de hermandad."
    },
    {
      "id": "hs7",
      "stage": "estrella1",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Cuál es el símbolo mundial que une a todos los Scouts?",
      "options": [
        "La Flor de Lis",
        "Una estrella azul",
        "Un triángulo rojo",
        "Una brújula cuadrada"
      ],
      "answer": 0,
      "hint": "Sus tres pétalos recuerdan los tres puntos de la Promesa.",
      "explanation": "La Flor de Lis señala el norte y une a millones de Scouts en el mundo."
    },
    {
      "id": "hs8",
      "stage": "estrella1",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Qué representa el nudo al final de la pañoleta o en el emblema Scout?",
      "options": [
        "Recordar hacer una Buena Acción cada día",
        "Decorar la camisa",
        "Sujetar la gorra",
        "No significa nada"
      ],
      "answer": 0,
      "hint": "Se llama el nudo de la Buena Acción.",
      "explanation": "Nos recuerda ayudar a alguien cada día sin esperar recompensa."
    },
    {
      "id": "hs9",
      "stage": "estrella1",
      "topic": "Historia Scout",
      "format": "boolean",
      "text": "El Jamboree es un gran encuentro donde se reúnen Scouts de muchos países.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "El primero fue en 1920 en Londres.",
      "explanation": "¡Correcto! Jamboree significa reunión alegre de muchas tribus o grupos."
    },
    {
      "id": "hs10",
      "stage": "estrella2",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Por qué los Lobatos nos saludamos con dos dedos en alto?",
      "options": [
        "Representan las orejas atentas del lobo y los dos artículos de la Ley",
        "Para pedir silencio en la calle",
        "Para señalar hacia arriba",
        "Porque sí"
      ],
      "answer": 0,
      "hint": "Recuerda al lobo y a la Ley de la Manada.",
      "explanation": "Simbolizan las orejas atentas del lobo y los dos artículos de nuestra Ley."
    },
    {
      "id": "hs11",
      "stage": "estrella2",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Qué edad abarca tradicionalmente la sección de Manada de Lobatos?",
      "options": [
        "De 7 a 11 años",
        "De 15 a 18 años",
        "De 2 a 4 años",
        "De 20 a 25 años"
      ],
      "answer": 0,
      "hint": "Es la etapa antes de pasar a la Tropa Scout.",
      "explanation": "La Manada acompaña a Lobatos y Gacelas entre los 7 y 11 años."
    },
    {
      "id": "hs12",
      "stage": "estrella2",
      "topic": "Historia Scout",
      "format": "boolean",
      "text": "El Gran Clamor fue creado para celebrar y saludar a Akela antes de iniciar las actividades.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "answer": 0,
      "hint": "Termina diciendo \"¡Akela, haremos lo mejor!\".",
      "explanation": "¡Sí! Es una de las tradiciones más alegres y antiguas del Lobatismo."
    },
    {
      "id": "hs13",
      "stage": "lobezno",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Cómo se llama el pequeño equipo de seis integrantes en la Manada?",
      "options": [
        "Seisena",
        "Patrulla",
        "Escuadra",
        "Brigada"
      ],
      "answer": 0,
      "hint": "Su nombre viene del número seis.",
      "explanation": "La Manada se organiza en Seisenas de seis participantes."
    },
    {
      "id": "hs14",
      "stage": "lobato",
      "topic": "Historia Scout",
      "format": "multiple",
      "text": "¿Qué colores llevan las pañoletas de cada Grupo Scout?",
      "options": [
        "Los colores propios que identifican la historia de su Grupo",
        "Todas son iguales de color gris",
        "Solo se usan en invierno",
        "Cambian cada semana"
      ],
      "answer": 0,
      "hint": "Cada Grupo Scout elige sus propios colores.",
      "explanation": "Cada pañoleta cuenta la identidad y orgullo de su Grupo Scout."
    },
    {
      "id": "hs15",
      "stage": "estrella1",
      "topic": "Historia Scout",
      "format": "situation",
      "text": "¿Qué harías tú si conoces a un Lobato de otro Grupo Scout en un campamento?",
      "options": [
        "Saludarlo con la mano izquierda y compartir juegos",
        "No hablarle porque es de otro grupo",
        "Esconder mis cosas",
        "Competir para ver quién es mejor"
      ],
      "answer": 0,
      "hint": "Todos formamos una sola hermandad mundial.",
      "explanation": "La hermandad Scout nos une con respeto y alegría en cualquier lugar."
    }
  ]
};

export const QUESTIONS: QuizQuestion[] = [
  {
    "id": "q1",
    "stage": "lobezno",
    "topic": "Lema",
    "format": "multiple",
    "text": "¿Cuál es el Lema de todos los Lobatos?",
    "options": [
      "Siempre lo Mejor",
      "Siempre Listo",
      "Servir sin descanso",
      "Unidos en la Cumbre"
    ],
    "answer": 0,
    "hint": "Son tres palabras que nos invitan a dar nuestro máximo esfuerzo.",
    "explanation": "Nuestro lema es \"¡Siempre lo Mejor!\" para recordar dar nuestro máximo esfuerzo."
  },
  {
    "id": "q2",
    "stage": "lobezno",
    "topic": "Ley",
    "format": "boolean",
    "text": "La Ley dice que el Lobato escucha y obedece al Viejo Lobo y se vence a sí mismo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Piensa en los dos artículos principales de la Ley de la Manada.",
    "explanation": "¡Exacto! El Lobato escucha y obedece al Viejo Lobo, y se vence a sí mismo."
  },
  {
    "id": "q3",
    "stage": "lobezno",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Quién es el jefe sabio de la Manada en la Selva del Seeonee?",
    "options": [
      "Akela",
      "Shere Khan",
      "Tabaqui",
      "Ikki"
    ],
    "answer": 0,
    "hint": "Dirige el Consejo de la Roca con justicia.",
    "explanation": "Akela es el lobo solitario y jefe de la Manada del Seeonee."
  },
  {
    "id": "q12",
    "stage": "lobezno",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Quién es el niño humano criado por los lobos en el Libro de la Selva?",
    "options": [
      "Mowgli",
      "Rikki-Tikki",
      "Hathi",
      "Toomai"
    ],
    "answer": 0,
    "hint": "Su nombre significa \"rana\" en el cuento de la selva.",
    "explanation": "Mowgli creció en la Manada del Seeonee aprendiendo la Ley de la Selva."
  },
  {
    "id": "q13",
    "stage": "lobezno",
    "topic": "Círculos",
    "format": "multiple",
    "text": "¿Cómo se llama el gran grupo de lobatos que juega y aprende junto?",
    "options": [
      "Manada",
      "Tropa",
      "Clan",
      "Comunidad"
    ],
    "answer": 0,
    "hint": "Es el nombre que usan los lobos en la selva.",
    "explanation": "Todos juntos formamos la Manada, inspirada en la familia de lobos del Seeonee."
  },
  {
    "id": "q14",
    "stage": "lobezno",
    "topic": "Saludo",
    "format": "boolean",
    "text": "Al hacer el saludo del Lobato usamos dos dedos que representan las orejas del lobo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Son los dedos índice y medio bien atentos.",
    "explanation": "Sí, los dos dedos representan las orejas atentas del lobo y los dos artículos de la Ley."
  },
  {
    "id": "q15",
    "stage": "lobezno",
    "topic": "Máximas",
    "format": "situation",
    "text": "¿Qué harías tú? Llegas a tu primera reunión y ves a alguien nuevo un poco tímido.",
    "options": [
      "Lo invito a jugar con mi grupo",
      "Lo ignoro y sigo corriendo",
      "Me río de su timidez",
      "Le pido que se quede sentado"
    ],
    "answer": 0,
    "hint": "El Lobato recibe con alegría a todos en la Manada.",
    "explanation": "Recibir con amabilidad hace que todos se sientan parte de la Manada."
  },
  {
    "id": "q16",
    "stage": "lobezno",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Cómo se llama la selva donde vive la Manada de Akela?",
    "options": [
      "Selva del Seeonee",
      "Selva Amazónica",
      "Bosque Encantado",
      "Valle Dorado"
    ],
    "answer": 0,
    "hint": "Empieza con S y aparece en el Libro de la Selva.",
    "explanation": "La historia de Mowgli y la Manada ocurre en la Selva del Seeonee."
  },
  {
    "id": "q17",
    "stage": "lobezno",
    "topic": "Saludo",
    "format": "physical",
    "text": "Reto sin pantalla: Sonríe y di en voz alta \"¡Siempre lo Mejor!\" con energía.",
    "hint": "Es el lema que nos acompaña desde el primer día.",
    "explanation": "¡Gran energía! Recordar nuestro lema nos da ánimo en cada reto."
  },
  {
    "id": "q18",
    "stage": "lobezno",
    "topic": "Ley",
    "format": "multiple",
    "text": "¿Qué significa que el Lobato \"se vence a sí mismo\"?",
    "options": [
      "Superar la pereza o el enojo para hacer lo correcto",
      "Ganarle a todos en las carreras",
      "No pedir nunca ayuda",
      "Quedarse callado siempre"
    ],
    "answer": 0,
    "hint": "Tiene que ver con dominarse cuando algo cuesta trabajo.",
    "explanation": "Vencerse a sí mismo es esforzarse y elegir el bien aunque dé pereza."
  },
  {
    "id": "q4",
    "stage": "lobato",
    "topic": "Círculos",
    "format": "multiple",
    "text": "Cuando el Viejo Lobo llama una sola vez \"¡Manada!\", ¿qué significa?",
    "options": [
      "Silencio y atención inmediata",
      "Correr en círculos",
      "Sentarse a merendar",
      "Saltar en un pie"
    ],
    "answer": 0,
    "hint": "Es una señal para escuchar lo que viene después.",
    "explanation": "Un solo \"¡Manada!\" pide silencio y atención para escuchar al Viejo Lobo."
  },
  {
    "id": "q5",
    "stage": "lobato",
    "topic": "Saludo",
    "format": "order",
    "text": "Ordena los 4 pasos para hacer correctamente el Saludo del Lobato:",
    "steps": [
      "Ponerse firme con la espalda recta",
      "Levantar la mano derecha a la altura de la sien",
      "Unir los dedos índice y medio como orejas de lobo",
      "Recordar los dos artículos de la Ley"
    ],
    "hint": "Empieza por la postura, luego la mano, los dedos y su significado.",
    "explanation": "Los dos dedos levantados representan las orejas del lobo y nuestra Promesa."
  },
  {
    "id": "q6",
    "stage": "lobato",
    "topic": "Personajes",
    "format": "match",
    "text": "Empareja cada personaje del Libro de la Selva con su papel:",
    "pairs": [
      {
        "left": "🐺 Akela",
        "right": "Jefe sabio de la Manada"
      },
      {
        "left": "🐻 Baloo",
        "right": "Oso maestro de la Ley"
      },
      {
        "left": "🐆 Bagheera",
        "right": "Pantera que enseña a cazar"
      },
      {
        "left": "🐍 Kaa",
        "right": "Serpiente sabia y amiga"
      }
    ],
    "hint": "Baloo es el oso que enseña la Ley de la Selva.",
    "explanation": "Akela dirige, Baloo enseña la Ley, Bagheera cuida y Kaa apoya con sabiduría."
  },
  {
    "id": "q7",
    "stage": "lobato",
    "topic": "Uniforme",
    "format": "multiple",
    "text": "¿Cuántos lobatos forman normalmente una Seisena?",
    "options": [
      "Seis integrantes",
      "Diez integrantes",
      "Dos integrantes",
      "Quince integrantes"
    ],
    "answer": 0,
    "hint": "El mismo nombre \"Seisena\" te da la pista.",
    "explanation": "Una Seisena es un pequeño equipo de seis lobatos con un Seisenero."
  },
  {
    "id": "q19",
    "stage": "lobato",
    "topic": "Círculos",
    "format": "order",
    "text": "Ordena los 4 pasos para formar el Círculo de la Roca:",
    "steps": [
      "Escuchar la llamada del Viejo Lobo",
      "Guardar silencio al instante",
      "Acercarse rápido sin empujar",
      "Formar un círculo ordenado alrededor de Akela"
    ],
    "hint": "Primero escuchamos, luego guardamos silencio y formamos el círculo.",
    "explanation": "El Círculo de la Roca nos reúne con orden y respeto para escuchar."
  },
  {
    "id": "q20",
    "stage": "lobato",
    "topic": "Uniforme",
    "format": "match",
    "text": "Empareja cada prenda o símbolo con su significado o uso:",
    "pairs": [
      {
        "left": "🧣 Pañoleta",
        "right": "Identifica a tu Grupo Scout"
      },
      {
        "left": "🧢 Gorra",
        "right": "Protege del sol en actividades"
      },
      {
        "left": "🐺 Insignia",
        "right": "Muestra tu etapa del recorrido"
      },
      {
        "left": "🪵 Tótem",
        "right": "Reúne los listones de Promesa"
      }
    ],
    "hint": "La pañoleta lleva los colores de tu grupo.",
    "explanation": "Cada parte del uniforme nos recuerda quiénes somos y nos cuida en la selva."
  },
  {
    "id": "q21",
    "stage": "lobato",
    "topic": "Ley",
    "format": "boolean",
    "text": "La Promesa del Lobato es un compromiso voluntario que hacemos ante la Manada.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Nadie nos obliga; la hacemos cuando estamos listos.",
    "explanation": "Hacer la Promesa es una decisión alegre y voluntaria frente a toda la Manada."
  },
  {
    "id": "q22",
    "stage": "lobato",
    "topic": "Máximas",
    "format": "situation",
    "text": "¿Qué harías tú? Rompiste sin querer un juego de tu Seisena.",
    "options": [
      "Digo la verdad y ayudo a repararlo",
      "Lo escondo para que nadie lo vea",
      "Culpo a otro compañero",
      "Me voy sin avisar"
    ],
    "answer": 0,
    "hint": "Recuerda la Máxima: el Lobato dice siempre la verdad.",
    "explanation": "Decir la verdad con valentía fortalece la confianza en tu Seisena."
  },
  {
    "id": "q23",
    "stage": "lobato",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Quién es el tigre cojo y orgulloso que no respeta la Ley de la Selva?",
    "options": [
      "Shere Khan",
      "Baloo",
      "Rama",
      "Hathi"
    ],
    "answer": 0,
    "hint": "Es el principal rival de Mowgli en el cuento.",
    "explanation": "Shere Khan rompe las reglas de la selva, al contrario de la Manada."
  },
  {
    "id": "q24",
    "stage": "lobato",
    "topic": "Saludo",
    "format": "physical",
    "text": "Reto sin pantalla: Haz la seña de silencio de la Manada levantando la mano cerrada.",
    "hint": "Cuando el Viejo Lobo levanta la mano, todos guardamos silencio.",
    "explanation": "¡Muy bien! La seña de silencio nos ayuda a escucharnos sin gritar."
  },
  {
    "id": "q8",
    "stage": "estrella1",
    "topic": "Uniforme",
    "format": "boolean",
    "text": "Al hacer la Promesa, se agrega al Tótem un listón del color de tu Seisena.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Es una tradición muy especial cuando te unes oficialmente a la Manada.",
    "explanation": "¡Así es! Cada Promesa suma un listón del color de la Seisena al Tótem."
  },
  {
    "id": "q9",
    "stage": "estrella1",
    "topic": "Máximas",
    "format": "situation",
    "text": "¿Qué harías tú? Un compañero olvidó su agua en la caminata y tiene sed.",
    "options": [
      "Comparto de mi cantimplora con alegría",
      "Sigo caminando sin mirar",
      "Le digo que la próxima no la olvide",
      "Tomo más rápido para que no pida"
    ],
    "answer": 0,
    "hint": "Recuerda que el Lobato piensa primero en los demás.",
    "explanation": "Compartir con alegría refleja nuestras Máximas y el espíritu de servicio."
  },
  {
    "id": "q25",
    "stage": "estrella1",
    "topic": "Máximas",
    "format": "multiple",
    "text": "¿Cuál de estas es una Máxima del Lobato?",
    "options": [
      "El Lobato es alegre y sonríe ante las dificultades",
      "El Lobato solo juega si gana",
      "El Lobato guarda sus cosas solo para sí",
      "El Lobato nunca pide ayuda"
    ],
    "answer": 0,
    "hint": "Habla de mantener el buen ánimo incluso cuando algo cuesta.",
    "explanation": "Sonreír ante las dificultades nos ayuda a superar retos juntos."
  },
  {
    "id": "q26",
    "stage": "estrella1",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Qué animal es Hathi, el que cuenta las historias antiguas de la selva?",
    "options": [
      "Un elefante sabio",
      "Un mono travieso",
      "Un chacal",
      "Un búfalo"
    ],
    "answer": 0,
    "hint": "Tiene trompa y mucha memoria.",
    "explanation": "Hathi es el elefante guardián del orden y la memoria de la selva."
  },
  {
    "id": "q27",
    "stage": "estrella1",
    "topic": "Uniforme",
    "format": "multiple",
    "text": "¿Para qué sirve el Tótem de la Manada?",
    "options": [
      "Es el símbolo que reúne a la Manada y guarda sus listones",
      "Es un bastón para correr",
      "Es una mochila de campamento",
      "Es un silbato de madera"
    ],
    "answer": 0,
    "hint": "Lleva la cabeza de lobo arriba y los listones de colores.",
    "explanation": "El Tótem representa la unidad y la historia viva de toda la Manada."
  },
  {
    "id": "q28",
    "stage": "estrella1",
    "topic": "Ley",
    "format": "boolean",
    "text": "La Primera Estrella representa que el Lobato abre un ojo para descubrir el mundo.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Así como los cachorros de lobo abren primero un ojo y luego el otro.",
    "explanation": "¡Correcto! La Primera Estrella simboliza el primer ojo abierto del lobato."
  },
  {
    "id": "q29",
    "stage": "estrella1",
    "topic": "Círculos",
    "format": "multiple",
    "text": "¿Cómo se llama el gran saludo circular de celebración de la Manada?",
    "options": [
      "El Gran Clamor",
      "La Ronda Final",
      "El Salto del Tigre",
      "La Danza del Río"
    ],
    "answer": 0,
    "hint": "Termina con \"¡Akela, haremos lo mejor!\".",
    "explanation": "El Gran Clamor es nuestra celebración y saludo especial hacia Akela."
  },
  {
    "id": "q30",
    "stage": "estrella1",
    "topic": "Máximas",
    "format": "boolean",
    "text": "Hacer una Buena Acción diaria significa esperar un premio a cambio.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 1,
    "hint": "La Buena Acción nace del corazón, no de una recompensa.",
    "explanation": "Falso: la Buena Acción se hace con alegría sin esperar premio ni pago."
  },
  {
    "id": "q31",
    "stage": "estrella1",
    "topic": "Saludo",
    "format": "physical",
    "text": "Reto sin pantalla: Practica un nudo simple (como el rizo) o ata tus agujetas sin ayuda.",
    "hint": "La destreza con las manos es clave en la Primera Estrella.",
    "explanation": "¡Bien hecho! Aprender habilidades prácticas nos hace más útiles."
  },
  {
    "id": "q32",
    "stage": "estrella1",
    "topic": "Personajes",
    "format": "multiple",
    "text": "¿Quiénes son los Bandar-log en el Libro de la Selva?",
    "options": [
      "Los monos desordenados sin ley",
      "Los lobos del consejo",
      "Las abejas de las rocas",
      "Los ciervos del río"
    ],
    "answer": 0,
    "hint": "No cumplen sus promesas y hacen mucho ruido.",
    "explanation": "Los Bandar-log nos enseñan por qué es importante tener palabra y orden."
  },
  {
    "id": "q10",
    "stage": "estrella2",
    "topic": "Saludo",
    "format": "physical",
    "text": "Reto sin pantalla: Ponte de pie y haz el Saludo del Lobato con dos dedos en alto.",
    "hint": "Índice y medio arriba como orejas de lobo, pulgar sobre anular y meñique.",
    "explanation": "¡Excelente! Tu saludo muestra respeto y compromiso con la Manada."
  },
  {
    "id": "q11",
    "stage": "estrella2",
    "topic": "Máximas",
    "format": "multiple",
    "text": "¿Qué enseña la Máxima \"El Lobato tiene los ojos y oídos bien abiertos\"?",
    "options": [
      "Observar y aprender de todo lo que nos rodea",
      "No dormir nunca",
      "Hablar más fuerte que los demás",
      "Mirar solo el celular"
    ],
    "answer": 0,
    "hint": "Es estar atento a la naturaleza y a quien necesita ayuda.",
    "explanation": "Tener ojos y oídos abiertos nos ayuda a descubrir, aprender y servir mejor."
  },
  {
    "id": "q33",
    "stage": "estrella2",
    "topic": "Ley",
    "format": "boolean",
    "text": "La Segunda Estrella simboliza que el Lobato ya tiene ambos ojos bien abiertos.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "Completa la etapa de crecimiento junto a la Primera Estrella.",
    "explanation": "¡Exacto! Con la Segunda Estrella el lobato tiene los dos ojos abiertos y listos."
  },
  {
    "id": "q34",
    "stage": "estrella2",
    "topic": "Máximas",
    "format": "situation",
    "text": "¿Qué harías tú? Un Lobezno nuevo no sabe cómo formar el Círculo de la Roca.",
    "options": [
      "Le explico con paciencia y lo pongo a mi lado",
      "Le digo que ya debería saberlo",
      "Sigo en mi lugar sin ayudarlo",
      "Me río de que no sepa"
    ],
    "answer": 0,
    "hint": "En Segunda Estrella eres ejemplo para los más pequeños.",
    "explanation": "Ayudar a los Lobeznos demuestra verdadero compañerismo y liderazgo."
  },
  {
    "id": "q35",
    "stage": "estrella2",
    "topic": "Uniforme",
    "format": "multiple",
    "text": "¿Qué hace el Seisenero o Seisenera dentro de su Seisena?",
    "options": [
      "Anima, organiza y cuida a su equipo de seis",
      "Da órdenes gritando",
      "Juega solo sin su equipo",
      "Elige quién no participa"
    ],
    "answer": 0,
    "hint": "Es un compañero que apoya con el ejemplo.",
    "explanation": "Quien guía la Seisena anima con alegría y cuida que todos participen."
  },
  {
    "id": "q36",
    "stage": "estrella2",
    "topic": "Círculos",
    "format": "order",
    "text": "Ordena los 4 momentos clave de una Buena Acción:",
    "steps": [
      "Mantener ojos y oídos abiertos",
      "Descubrir quién necesita ayuda hoy",
      "Actuar con alegría sin esperar premio",
      "Dejar el lugar mejor de como estaba"
    ],
    "hint": "Primero observamos con atención, luego ayudamos.",
    "explanation": "Tener ojos abiertos nos permite descubrir dónde podemos servir mejor."
  },
  {
    "id": "q37",
    "stage": "estrella2",
    "topic": "Personajes",
    "format": "match",
    "text": "Empareja cada valor con el personaje que lo representa en la selva:",
    "pairs": [
      {
        "left": "🐺 Akela",
        "right": "Justicia y liderazgo"
      },
      {
        "left": "🐻 Baloo",
        "right": "Sabiduría y enseñanza"
      },
      {
        "left": "🐆 Bagheera",
        "right": "Valentía y cuidado"
      },
      {
        "left": "🐘 Hathi",
        "right": "Memoria y orden"
      }
    ],
    "hint": "Cada Viejo Lobo aporta una cualidad especial a Mowgli.",
    "explanation": "Akela guía con justicia, Baloo enseña la Ley, Bagheera cuida y Hathi guarda la memoria."
  },
  {
    "id": "q38",
    "stage": "estrella2",
    "topic": "Lema",
    "format": "multiple",
    "text": "Cuando el Lobato termina su recorrido en la Manada, ¿a qué sección pasa después?",
    "options": [
      "A la Tropa Scout",
      "Se queda para siempre en Lobeznos",
      "Al grupo de música",
      "Al club de natación"
    ],
    "answer": 0,
    "hint": "Es la siguiente gran aventura después de los 11 años.",
    "explanation": "Al crecer, el Lobato pasa con alegría a la Tropa Scout llevando su lema."
  },
  {
    "id": "q39",
    "stage": "estrella2",
    "topic": "Máximas",
    "format": "boolean",
    "text": "Cuidar la naturaleza, las plantas y los animales es parte de la vida del Lobato.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "answer": 0,
    "hint": "La Selva del Seeonee es nuestro hogar.",
    "explanation": "¡Claro! El Lobato protege la naturaleza y la deja mejor de como la encontró."
  },
  {
    "id": "q40",
    "stage": "estrella2",
    "topic": "Ley",
    "format": "multiple",
    "text": "¿Cuál es el mejor resumen de lo que significa ser Lobato?",
    "options": [
      "Vivir con alegría, escuchar, decir la verdad y ayudar cada día",
      "Tener muchas insignias sin ayudar",
      "Competir siempre contra tu Seisena",
      "Guardar silencio todo el día"
    ],
    "answer": 0,
    "hint": "Une la Ley, las Máximas y la Buena Acción.",
    "explanation": "Ser Lobato es crecer alegre, veraz y servicial haciendo ¡Siempre lo Mejor!"
  }
];

export const EXTRA_CHALLENGES: ExtraChallenge[] = [
  {
    "value": "Alegría",
    "place": "En casa",
    "action": "Prepara una nota amable o dibuja una sonrisa para alguien de tu familia sin que lo espere."
  },
  {
    "value": "Servicio",
    "place": "En tu cuarto",
    "action": "Ordena tus libros, mochila o zapatos hoy para ayudar a mantener la armonía en casa."
  },
  {
    "value": "Escucha",
    "place": "En la escuela",
    "action": "Escucha con atención completa a un compañero cuando cuente una idea sin interrumpirlo."
  },
  {
    "value": "Verdad",
    "place": "Con tu Seisena",
    "action": "Reconoce un esfuerzo de un compañero y felicítalo diciendo \"¡Siempre lo Mejor!\"."
  },
  {
    "value": "Superación",
    "place": "Al aire libre",
    "action": "Recoge dos residuos que veas en un parque o patio y deposítalos en su contenedor."
  },
  {
    "value": "Compañerismo",
    "place": "En el recreo",
    "action": "Invita a jugar a alguien que esté solo o ayúdale a recoger sus cosas."
  }
];

export const AKELA_KB: AkelaEntry[] = [
  {
    "cat": "Ley y Promesa",
    "keywords": [
      "ley",
      "promesa",
      "lema",
      "siempre lo mejor",
      "obedece",
      "vence"
    ],
    "q": "¿Cuál es la Ley, el Lema y la Promesa del Lobato?",
    "a": "La Ley del Lobato tiene dos artículos: 1) El Lobato escucha y obedece al Viejo Lobo. 2) El Lobato se vence a sí mismo. Nuestro Lema es \"¡Siempre lo Mejor!\", y la Promesa es el compromiso alegre y voluntario de cumplir la Ley y hacer una Buena Acción cada día.",
    "source": "Manual \"Recorrido para ser Lobato\" · Ley y Promesa"
  },
  {
    "cat": "Círculos y Saludo",
    "keywords": [
      "saludo",
      "dedos",
      "circulo",
      "roca",
      "clamor",
      "silencio",
      "manada"
    ],
    "q": "¿Cómo se hacen el Saludo, el Círculo de la Roca y el Gran Clamor?",
    "a": "El Saludo del Lobato se hace con la mano derecha en alto mostrando dos dedos unidos como orejas de lobo (por los 2 artículos de la Ley). Cuando Akela llama \"¡Manada!\", formamos el Círculo de la Roca en silencio y celebramos con el Gran Clamor: \"¡Akela, haremos lo mejor!\".",
    "source": "Manual \"Recorrido para ser Lobato\" · Ceremonias"
  },
  {
    "cat": "Uniforme y Etapas",
    "keywords": [
      "uniforme",
      "panoleta",
      "totem",
      "estrella",
      "lobezno",
      "seisena",
      "etapa"
    ],
    "q": "¿Qué significan las 4 etapas, la Seisena y el Tótem?",
    "a": "El recorrido avanza por Lobezno (17 puntos), Lobato (Preliminar y Promesa), Primera Estrella (un ojo abierto) y Segunda Estrella (ambos ojos abiertos). Trabajamos en Seisenas de 6 integrantes y atamos nuestro listón al Tótem al hacer la Promesa.",
    "source": "Manual \"Recorrido para ser Lobato\" · Etapas y Uniforme"
  },
  {
    "cat": "Selva del Seeonee",
    "keywords": [
      "akela",
      "baloo",
      "bagheera",
      "mowgli",
      "kaa",
      "hathi",
      "shere khan",
      "bandar",
      "seeonee"
    ],
    "q": "¿Quiénes son los personajes de la Selva del Seeonee?",
    "a": "Mowgli es el niño criado por los lobos. Akela es el jefe sabio de la Manada; Baloo el oso maestro de la Ley; Bagheera la pantera valiente; Kaa la serpiente sabia y Hathi el elefante antiguo. Shere Khan y los Bandar-log nos muestran lo que pasa cuando no se respeta la Ley.",
    "source": "El Libro de la Selva · Selva del Seeonee"
  },
  {
    "cat": "Biografías e Historia",
    "keywords": [
      "baden",
      "powell",
      "bp",
      "francisco",
      "asis",
      "gubbio",
      "historia",
      "brownsea",
      "1907",
      "1916"
    ],
    "q": "¿Quiénes fueron Baden-Powell y el Hermano Francisco?",
    "a": "Robert Baden-Powell (B-P) fundó el Escultismo en 1907 en Brownsea y creó los Lobatos en 1916. El Hermano Francisco de Asís es el amigo y patrono de las Manadas por su amor a los animales, la paz y su famoso encuentro con el Hermano Lobo de Gubbio.",
    "source": "Apartados Especiales · Historia y Biografías"
  }
];

export const INITIAL_CUADRO_ITEMS: CuadroItem[] = [
  { "id": "l1", "group": "lobato", "title": "Máximas de la Manada", "done": false, "date": "" },
  { "id": "l2", "group": "lobato", "title": "Buena Acción", "done": false, "date": "" },
  { "id": "l3", "group": "lobato", "title": "Tótem de la Manada", "done": false, "date": "" },
  { "id": "l4", "group": "lobato", "title": "Pañoleta, Escudo y Grupo", "done": false, "date": "" },
  { "id": "l5", "group": "lobato", "title": "Biografía de Baden Powell", "done": false, "date": "" },
  { "id": "l6", "group": "lobato", "title": "Historia inicio del Lobatismo", "done": false, "date": "" },
  { "id": "l7", "group": "lobato", "title": "Mochila de Cacería", "done": false, "date": "" },
  { "id": "l8", "group": "lobato", "title": "Biog. Hermano Francisco", "done": false, "date": "" },
  { "id": "l9", "group": "lobato", "title": "Organización de la Manada", "done": false, "date": "" },
  { "id": "l10", "group": "lobato", "title": "Formaciones en la Manada", "done": false, "date": "" },
  { "id": "l11", "group": "lobato", "title": "Ceremonia de Promesa", "done": false, "date": "" },
  { "id": "l12", "group": "lobato", "title": "Uniforme Completo", "done": false, "date": "" },
  { "id": "l13", "group": "lobato", "title": "Ley de la Manada", "done": false, "date": "" },
  { "id": "l14", "group": "lobato", "title": "Promesa", "done": false, "date": "" },
  { "id": "l15", "group": "lobato", "title": "Lema de la Manada", "done": false, "date": "" },
  { "id": "l16", "group": "lobato", "title": "Oración", "done": false, "date": "" },
  { "id": "l17", "group": "lobato", "title": "Gran Aullido", "done": false, "date": "" },
  { "id": "l18", "group": "lobato", "title": "Saludos y palabras mágicas", "done": false, "date": "" },
  { "id": "l19", "group": "lobato", "title": "Insignias del Lobato", "done": false, "date": "" },
  { "id": "l20", "group": "lobato", "title": "Bandera de la Manada", "done": false, "date": "" },
  { "id": "l21", "group": "lobato", "title": "Personajes del Libro de la Selva", "done": false, "date": "" },
  { "id": "l22", "group": "lobato", "title": "Historia de Mowgli", "done": false, "date": "" },
  { "id": "l23", "group": "lobato", "title": "Consejo de la Roca", "done": false, "date": "" },
  { "id": "s1", "group": "seeonee", "title": "Preliminar", "done": false, "date": "" },
  { "id": "s2", "group": "seeonee", "title": "Civismo", "done": false, "date": "" },
  { "id": "s3", "group": "seeonee", "title": "Reloj", "done": false, "date": "" },
  { "id": "s4", "group": "seeonee", "title": "Pionerismo", "done": false, "date": "" },
  { "id": "s5", "group": "seeonee", "title": "Fortaleza Física", "done": false, "date": "" },
  { "id": "s6", "group": "seeonee", "title": "Aseo y Orden", "done": false, "date": "" },
  { "id": "f1", "group": "flor-roja", "title": "Preliminar", "done": false, "date": "" },
  { "id": "f2", "group": "flor-roja", "title": "Civismo", "done": false, "date": "" },
  { "id": "f3", "group": "flor-roja", "title": "Primeros Auxilios", "done": false, "date": "" },
  { "id": "f4", "group": "flor-roja", "title": "Señalización", "done": false, "date": "" },
  { "id": "f5", "group": "flor-roja", "title": "Pionerismo", "done": false, "date": "" },
  { "id": "f6", "group": "flor-roja", "title": "Fortaleza Física", "done": false, "date": "" },
  { "id": "f7", "group": "flor-roja", "title": "Trabajos manuales", "done": false, "date": "" },
  { "id": "e1", "group": "explorador", "title": "Preliminar", "done": false, "date": "" },
  { "id": "e2", "group": "explorador", "title": "Conocimiento de la Naturaleza", "done": false, "date": "" },
  { "id": "e3", "group": "explorador", "title": "Observación", "done": false, "date": "" },
  { "id": "e4", "group": "explorador", "title": "Exploración", "done": false, "date": "" },
  { "id": "e5", "group": "explorador", "title": "Deberes para con Dios", "done": false, "date": "" },
  { "id": "e6", "group": "explorador", "title": "Servicio a la Comunidad", "done": false, "date": "" },
  { "id": "c1", "group": "cazador", "title": "Preliminar", "done": false, "date": "" },
  { "id": "c2", "group": "cazador", "title": "Observación", "done": false, "date": "" },
  { "id": "c3", "group": "cazador", "title": "Exploración", "done": false, "date": "" },
  { "id": "c4", "group": "cazador", "title": "Naturaleza", "done": false, "date": "" },
  { "id": "c5", "group": "cazador", "title": "Formación Espiritual", "done": false, "date": "" },
  { "id": "m1", "group": "mowgli", "title": "Preliminar", "done": false, "date": "" },
  { "id": "m2", "group": "mowgli", "title": "Deportes", "done": false, "date": "" },
  { "id": "m3", "group": "mowgli", "title": "Ecología", "done": false, "date": "" },
  { "id": "m4", "group": "mowgli", "title": "Expresión y Comunicación", "done": false, "date": "" },
  { "id": "m5", "group": "mowgli", "title": "Humanidades", "done": false, "date": "" },
  { "id": "m6", "group": "mowgli", "title": "Seguridad y Rescate", "done": false, "date": "" },
  { "id": "m7", "group": "mowgli", "title": "Tecnologías y Ciencias", "done": false, "date": "" },
  { "id": "t1", "group": "terminal", "title": "24 Meses de Registro ante la asociación (3er Registro)", "done": false, "date": "" },
  { "id": "t2", "group": "terminal", "title": "Seguridad y Ecología de Segundo Nivel", "done": false, "date": "" },
];

export const DEFAULT_LOBATO_FIELDS = {
  nombre: '',
  grupo: '',
  nombreSelva: '',
  seisena: '',
  cargo: 'Lobato',
  ingreso: '',
  nacimiento: '',
  telefono: '',
  paseTropa: '',
};

export const DEFAULT_MOWGLI: MowgliSpecialty[] = [
  {
    "id": "mow-1",
    "name": "Deportes",
    "icon": "sports_soccer",
    "status": "pendiente",
    "detail": "Pendiente",
    "required": false
  },
  {
    "id": "mow-2",
    "name": "Ecología",
    "icon": "eco",
    "status": "pendiente",
    "detail": "Requerida para Lobo Rampante",
    "required": true
  },
  {
    "id": "mow-3",
    "name": "Expresión y Comunicación",
    "icon": "campaign",
    "status": "pendiente",
    "detail": "Pendiente",
    "required": false
  },
  {
    "id": "mow-4",
    "name": "Humanidades",
    "icon": "menu_book",
    "status": "pendiente",
    "detail": "Pendiente",
    "required": false
  },
  {
    "id": "mow-5",
    "name": "Seguridad y Rescate",
    "icon": "medical_services",
    "status": "pendiente",
    "detail": "Requerida para Lobo Rampante",
    "required": true
  },
  {
    "id": "mow-6",
    "name": "Tecnologías y Ciencias",
    "icon": "science",
    "status": "pendiente",
    "detail": "Pendiente",
    "required": false
  }
];

export const DEFAULT_STATE: AppState = {
  nickname: '',
  selectedStage: 'lobezno',
  voiceEnabled: false,
  timerEnabled: false,
  activeStages: { lobezno: true, lobato: true, estrella1: true, estrella2: true },
  questionsPerRound: 10,
  totalPoints: 0,
  stageProgress: {"lobezno":0,"lobato":0,"estrella1":0,"estrella2":0},
  specialsProgress: {"baden-powell":0,"hermano-francisco":0,"historia-scout":0},
  unlockedStages: {"lobezno":true,"lobato":false,"estrella1":false,"estrella2":false},
  unlockedValues: [],
  missedIds: [],
  topicMistakes: {},
  reflections: [],
  readChapters: [],
  extraQuestions: [],
  seisenaCount: 3,
  aztlanStageTab: 'lobato',
  lobatoFields: { ...DEFAULT_LOBATO_FIELDS },
  cuadroItems: INITIAL_CUADRO_ITEMS.map((item) => ({
    ...item,
    ...(CUADRO_DESCRIPTIONS[item.id] || {}),
  })),
  aztlanMowgli: DEFAULT_MOWGLI.map((item) => ({ ...item })),
};