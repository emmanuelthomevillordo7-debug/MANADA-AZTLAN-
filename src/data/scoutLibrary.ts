import type { ClassicStory, StageId, StageStory } from '../types/scout';

// ───────────────────────────────────────────────────────────────────────────
// 1. CUENTOS DE LAS 4 ETAPAS — VERSIÓN LARGA (6 capítulos × 4 párrafos)
// Basados fielmente en El Libro de la Selva (Kipling) y el Manual de Lobatos
// de Lord Baden-Powell (1916, Dentelladas 1 a 15).
// ───────────────────────────────────────────────────────────────────────────

export const EXPANDED_STAGE_STORIES: Record<StageId, StageStory> = {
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
      'En una noche cálida en las colinas del Seeonee, Shere Khan pisó unas brasas encendidas en el campamento de un leñador y huyó rugiendo y cojeando. El pequeño niño humano caminó sin miedo hasta la cueva de Papá Lobo y Mamá Loba (Raksha).',
      'Tabaqui, el chacal adulador, avisó a Shere Khan dónde estaba el pequeño, pero Raksha y Papá Lobo defendieron la entrada estrecha de la cueva y llamaron al niño Mowgli, «la rana».',
      'En la noche de luna llena, la Manada se reunió en la Roca del Consejo bajo la dirección de Akela. Baloo habló por Mowgli y Bagheera ofreció un toro recién cazado para que fuera aceptado en el Pueblo Libre.',
      'Como cada Lobezno que llega a la Manada, aprendes poco a poco la Ley, la Promesa, el Saludo, el Gran Clamor y la pronunciación de los nombres de la selva junto a tus Viejos Lobos.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El despertar de la selva y la fogata del leñador',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'Era las siete de la tarde de un día muy caluroso en las colinas del Seeonee, en la India. Papá Lobo despertó de su sueño diario, se rascó, bostezó y estiró las patas una tras otra para quitarse la pereza. Mamá Loba descansaba junto a cuatro cachorros inquietos que gruñían y jugaban mientras la luna comenzaba a iluminar la entrada de la cueva.',
          'Muy lejos, en el valle, un enorme tigre llamado Shere Khan —a quien su madre había apodado Lungri por haber nacido cojo— buscaba comida sin respetar las costumbres de los cazadores. Al acercarse a un campamento de leñadores, quiso sorprender a los humanos mientras dormían, porque en el fondo temía enfrentarlos de día y cara a cara.',
          'Por ir fijando la vista solo en su presa y no mirar dónde pisaba, Shere Khan puso una pata sobre unas brasas encendidas de la fogata. El dolor lo hizo rugir con rabia y salir huyendo hacia el río para enfriar su quemadura. Los leñadores se despertaron asustados y corrieron hacia la aldea en la oscuridad de la noche.',
          'En medio de la confusión, un niño muy pequeño se alejó del campamento dando pasos inseguros entre la hierba alta. No lloraba ni se quejaba; subía despacio por la ladera iluminada por la luna, guiado por su curiosidad, hasta detenerse justo frente a la cueva donde vivían los lobos del Seeonee.',
        ],
      },
      {
        title: 'Capítulo 2 · El cachorro humano y la visita de Tabaqui',
        sourceRef: 'El Libro de la Selva · 1ª y 2ª Dentellada',
        paragraphs: [
          'Papá Lobo salió a ver qué se movía entre los matorrales y se quedó asombrado al descubrir a un niño pequeño, sin armas ni abrigo, que lo miraba sonriendo. En lugar de asustarse, el pequeño se dejó levantar con enorme suavidad por el hocico del lobo, igual que Papá Lobo llevaba a sus propios cachorros.',
          'Apenas lo dejó en el fondo tibio de la cueva, el niño se acercó a los cuatro lobeznos recién nacidos y se acomodó entre ellos para dormir. Mamá Loba, con ojos atentos y cálidos, miró al recién llegado y sintió una profunda ternura por su valentía silenciosa.',
          'En ese instante se escuchó una risita nerviosa en la entrada: era Tabaqui, el chacal del pueblo de los Gindur-log. Baden-Powell recuerda que Tabaqui nunca caza ni trabaja como un lobo; prefiere adular a los más fuertes y recoger las sobras que dejan otros animales. Tabaqui avisó al tigre Shere Khan dónde se escondía el pequeño.',
          'De pronto, la enorme sombra de Shere Khan tapó la luna en la boca de la cueva. Metió la cabeza rugiendo y exigió que le entregaran al niño, pero sus hombros anchos no cabían por la entrada baja y estrecha. Papá Lobo lo miró sin temblar y le recordó la Ley de la Selva: ningún animal puede quitarle a otro lo que protege ni cazar a un ser humano porque ello trae problemas a toda la selva.',
        ],
      },
      {
        title: 'Capítulo 3 · La valentía de Raksha y el nombre de Mowgli',
        sourceRef: 'El Libro de la Selva · Los Hermanos de Mowgli',
        paragraphs: [
          'Mamá Loba comprendió que Shere Khan no se rendiría fácilmente con solo palabras. Dio un paso al frente, colocándose delante de los cuatro cachorros y del niño humano, con la mirada brillante y el lomo erguido. Su nombre en la selva era Raksha, que significa «demonio», no por ser mala, sino porque era capaz de defender a su familia sin importar el peligro.',
          'Con voz firme, Raksha le dijo al tigre que el cachorro humano se quedaría con la Manada, que correría con los lobos y cazaría con los lobos. Shere Khan comprendió que dentro de aquella cueva estrecha él llevaba la peor parte; entre gruñidos y amenazas vacías, retrocedió hacia la maleza y prometió que algún día reclamaría su presa.',
          'Cuando el silencio volvió a la colina, Papá Lobo explicó con calma que ahora debían presentar al pequeño ante toda la Manada. El niño aún no hablaba el idioma de los animales, pero aprendía rápido mirando cada gesto y escuchando con atención. Raksha le puso el nombre de Mowgli, que significa «la rana», porque tenía la piel suave y no tenía pelaje.',
          'Al crecer junto a Hermano Gris y sus otros tres hermanos de cueva, Mowgli empezó a conocer las primeras reglas: no alejarse demasiado de los padres, volver corriendo al escuchar una señal silenciosa y jugar sin rendirse aunque una tarea pareciera difícil al principio.',
        ],
      },
      {
        title: 'Capítulo 4 · La noche de luna llena en la Roca del Consejo',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'Una vez al mes, cuando la luna llena iluminaba el valle, la Manada del Seeonee se reunía en la Roca del Consejo: una cima cubierta de piedras donde podían sentarse cien lobos en círculo. En lo más alto descansaba Akela, el gran lobo gris y solitario, cuyo nombre significa «el que está solo». Él guiaba con calma, experiencia y equidad.',
          'Cada pareja de lobos llevaba a sus cachorros al centro del círculo para que todos los reconocieran y pudieran correr libres sin ser dañados. Cuando llegó el turno de Papá Lobo, empujó suavemente a Mowgli hacia el centro. El niño se sentó tranquilo en el suelo y empezó a jugar con unas piedritas brillantes bajo la mirada de decenas de lobos.',
          'Desde la sombra de las rocas se escuchó el rugido de Shere Khan exigiendo que le entregaran al niño. Akela no se dejó intimidar ni gritó enojado; miró con serenidad a la Manada y recordó la Ley: si había duda para aceptar a un cachorro, al menos dos miembros del consejo que no fueran sus padres debían hablar a favor suyo.',
          'Primero se puso en pie Baloo, el viejo oso pardo de buen corazón que enseña la Ley de la Selva a los cachorros. Con su voz pausada dijo: «Yo hablaré por el cachorro humano; dejadlo correr con la Manada». Hubo un momento de silencio esperando la segunda voz. Entonces saltó con agilidad silenciosa Bagheera, la pantera negra, y ofreció un toro recién cazado para que la Manada aceptara a Mowgli. Gracias a la palabra de dos Viejos Lobos, el niño entró al Pueblo Libre.',
        ],
      },
      {
        title: 'Capítulo 5 · Las primeras lecciones de un cachorro en la selva',
        sourceRef: 'Manual de Lobatos BP, 1ª Dentellada · Veredas del Norte',
        paragraphs: [
          'Baden-Powell cuenta en la Primera Dentellada que los cachorros de lobo tienen mucho que aprender antes de poder salir a cazar con los adultos. En las tardes soleadas, sus padres los llevan a campos abiertos para atrapar chapulines y saltar sobre las hojas secas. Parece solo un juego divertido, pero así desarrollan agilidad, equilibrio y paciencia.',
          'De igual modo, la Manada de Lobatos enseña cosas grandes por medio del juego alegre. A quien llega nuevo se le llama Lobezno —y en el antiguo manual también «parchetierno»— porque todavía está aprendiendo a caminar por la selva sin cansarse ni perder el rumbo.',
          'Cuando el Viejo Lobo llama «¡Manada, Manada, Manada!», todos corren con alegría a formar el Círculo de Parada, tomados de las manos y dando un paso atrás para que haya espacio. Cuando dice una sola vez «¡Manada!», todos guardan silencio y escuchan con atención.',
          'En el Gran Clamor o Gran Aullido, los lobatos se sientan sobre los talones con las manos en el suelo, saludan mirando hacia arriba a Akela y gritan con fuerza «¡A-k-e-l-a h-a-r-e-m-o-s l-o m-e-j-o-r!», saltando después con ambos dedos arriba como las orejas atentas del lobo. Al responder «dyb, dyb, dyb, dyb» y «dob, dob, dob, dob», recuerdan que harán siempre lo mejor con ambas manos y todo el corazón.',
        ],
      },
      {
        title: 'Capítulo 6 · El saludo, el Tótem y los nombres que se pronuncian bien',
        sourceRef: 'Manual de Lobatos BP, 2ª Dentellada · ANSI pp. 21–22',
        paragraphs: [
          'Como parte de su camino de ingreso, todo Lobezno descubre el significado de sus primeros símbolos. El saludo ordinario se hace levantando la mano derecha a la altura de la gorra con los dedos índice y medio separados: representan las dos orejas alertas del lobo y recuerdan las dos partes de la Promesa. Entre hermanos Scouts también se saluda dando la mano izquierda, el lado más cercano al corazón.',
          'La insignia de la Cabeza de Lobo une a Lobatos de todo el mundo, y el uniforme limpio y ordenado muestra que pertenecemos a una gran familia feliz que ayuda sin presumir. En el local o Cubil se guarda el Tótem de Manada, un bastón con cabeza de lobo donde cuelga la cinta con el nombre de cada integrante.',
          'También es muy importante pronunciar correctamente los nombres del Libro de la Selva, tal como enseñó Baden-Powell en la Segunda Dentellada: Akela se dice A-que-la; Bagheera, Ba-gui-ra; Bander-log, Ban-der-bog; Kaa suena casi como «Car» con la erre muy suave; Mowgli se dice Mou-gli; Shere Khan, Sher-Can; y Tabaqui, Ta-ba-qui.',
          'Cuando un Lobezno domina estos conocimientos básicos junto con la Ley, la Promesa, la Bandera, el Lema y la mochila de cacería, está listo para dar el gran paso de su ceremonia y convertirse en un Lobato de la Manada del Seeonee.',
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
      { word: 'Danza del Hambre', def: 'El movimiento lento con que Kaa detuvo a los Bander-log en las Moradas Frías.' },
      { word: 'Buena Acción', def: 'Un servicio diario, aunque sea pequeño, hecho sin pedir recompensa.' },
      { word: 'Moradas Frías', def: 'La antigua ciudad en ruinas donde vivían los monos Bander-log.' },
      { word: 'Colmillo Blanco', def: 'Lobo joven que aprendió paciencia al observar al puerco espín antes de actuar.' },
    ],
    sections: [
      'Antes de dar su Promesa, todo Lobato aprende la lección de paciencia de Colmillo Blanco y las dos leyes de la Manada: escuchar al Viejo Lobo y vencerse a sí mismo.',
      'Los Bander-log raptaron a Mowgli mientras dormía y se lo llevaron por las copas de los árboles hasta las Moradas Frías. Mowgli usó la llamada de socorro de los pájaros para que Chil avisara a Baloo y Bagheera.',
      'Con la ayuda de Kaa, la gran pitón de nueve metros, rescataron a Mowgli y mostraron cuánto vale la calma, la disciplina y la verdadera amistad.',
      'Al hacer su Promesa, el Lobato se compromete a hacer siempre lo mejor y a realizar una Buena Acción cada día sin aceptar recompensa.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · La paciencia de Colmillo Blanco y el puerco espín',
        sourceRef: 'Manual de Lobatos BP, 3ª Dentellada · Ley de la Manada',
        paragraphs: [
          'En la Tercera Dentellada, Baden-Powell invita a leer sobre Colmillo Blanco, un lobo joven que salió por primera vez de su cueva para explorar el bosque. Al principio se asustó con una ardilla veloz que trepó por un tronco y luego intentó atrapar un ave que le picó la nariz por haberse acercado sin cuidado.',
          'Su mejor lección llegó al encontrar un puerco espín. Como el joven lobo tuvo prisa y se lanzó de golpe, el animal se enroscó en una bola de púas y le dejó la nariz llena de dolorosas espinas. Su madre le enseñó después el secreto del buen cazador: observar quieto, controlar la impaciencia y esperar el momento adecuado.',
          'Así también funciona la Ley de la Manada en la vida diaria: el Lobato escucha y obedece al Viejo Lobo, y el Lobato se vence a sí mismo. Vencerse a sí mismo significa no rendirse cuando algo cuesta trabajo, controlar el mal humor y terminar con alegría la tarea que empezamos.',
          'Cuando un grupo de lobos caza junto en las montañas, no pelea por ver quién brilla más: cada uno cumple su papel en silencio para beneficio de toda la Manada. Eso mismo recuerda el fundador: un buen Lobato siempre sabe «jugar su juego» con honradez y compañerismo.',
        ],
      },
      {
        title: 'Capítulo 2 · Baloo enseña las Palabras Mágicas de la Selva',
        sourceRef: 'El Libro de la Selva · La Caza de Kaa',
        paragraphs: [
          'Baloo, el viejo oso pardo, tenía mucha paciencia para enseñar a Mowgli la Ley de la Selva. Aunque a veces era estricto y le pedía repetir las frases una y otra vez, siempre lo hacía por amor, porque sabía que el niño era más pequeño y frágil que los animales grandes.',
          'Mowgli aprendió las «Palabras Mágicas» para saludar con respeto a cada pueblo de la selva: «Tú y yo somos de la misma sangre». Así se dirigía a los pájaros, a las serpientes y a los cazadores del bosque, recordando que todos merecen respeto y ayuda en momentos de necesidad.',
          'Un día, cansado de estudiar, Mowgli le contó a Baloo y a Bagheera que había visitado a los monos Bander-log en las copas de los árboles. Le pareció divertido que no tuvieran horarios ni reglas, y hasta dijo que le habían prometido nombrarlo su jefe algún día.',
          'Al oírlo, Baloo se puso serio y Bagheera dio un salto de preocupación. Le explicaron con claridad que los Bander-log no tienen Ley ni memoria: presumen de grandes proyectos todo el tiempo, pero jamás cumplen sus promesas, tiran palos a los animales heridos y viven en el desorden total. Baloo le pidió que nunca se juntara con ellos.',
        ],
      },
      {
        title: 'Capítulo 3 · El rapto en las copas y la llamada a Chil',
        sourceRef: 'El Libro de la Selva · 4ª Dentellada',
        paragraphs: [
          'Los Bander-log estaban escondidos entre las hojas observando a Mowgli mientras construía una pequeña choza con ramas y enredaderas. Pensaron que sería muy útil atraparlo para que les enseñara a tejer refugios contra la lluvia, aunque en realidad jamás tendrían la constancia de terminar una casa.',
          'Mientras Mowgli descansaba la siesta, los monos bajaron sin ruido, lo tomaron de los brazos y comenzaron a saltar de árbol en árbol a toda velocidad. El suelo desapareció muy lejos debajo de ellos y las ramas se mecían con el viento. Cualquier niño asustado habría gritado sin pensar, pero Mowgli recordaba las lecciones de Baloo.',
          'Miró hacia el cielo azul y distinguió a Chil, el milano mensajero, volando en círculos sobre la selva. Con voz clara y tranquila, Mowgli pronunció la llamada de las aves: «¡Tú y yo somos de la misma sangre! ¡Señala el rastro y avisa a Baloo y a Bagheera!».',
          'Chil saludó con alegría por la cortesía y la buena memoria de Mowgli. Sin perder un segundo, siguió desde lo alto el camino ruidoso de los monos hasta comprobar que se dirigían a las Moradas Frías, una antigua ciudad abandonada llena de patios y muros rotos.',
        ],
      },
      {
        title: 'Capítulo 4 · La alianza con Kaa, la gran pitón',
        sourceRef: 'El Libro de la Selva · 4ª Dentellada',
        paragraphs: [
          'Cuando Chil llevó el recado, Baloo y Bagheera comprendieron que solos tendrían mucha desventaja contra miles de monos furiosos. Por eso decidieron pedir ayuda a Kaa, una serpiente pitón de nueve metros, muy anciana, tranquila y sumamente sabia, a quien hasta los monos temían de verdad.',
          'Al principio Kaa escuchó con calma y no parecía interesada en correr hacia la ciudad en ruinas. Pero Bagheera, astuta y directa, le contó que los Bander-log se habían burlado de ella llamándola «lombriz amarilla de tierra, sin pies». Aquella falta de respeto convenció a Kaa de unir fuerzas.',
          'Los tres amigos marcharon velozmente rumbo a las Moradas Frías. Bagheera, ligera como la noche, llegó primero y se lanzó al centro del patio lleno de monos para rescatar al niño. Sin embargo, eran demasiados; la rodearon entre gritos y golpes y tuvo que refugiarse en un estanque de agua profunda hasta que llegaran sus compañeros.',
          'Mientras tanto, los Bander-log soltaron a Mowgli por el techo roto de un pabellón oscuro repleto de cobras. Antes de que lo mordieran, Mowgli recordó su lección y susurró calmadamente: «Tú y yo somos de la misma sangre». Las serpientes se detuvieron en silencio y lo cuidaron hasta que llegaron Baloo y Kaa.',
        ],
      },
      {
        title: 'Capítulo 5 · La Danza del Hambre y el rescate',
        sourceRef: 'El Libro de la Selva · Manual de Lobatos BP, 4ª Dentellada',
        paragraphs: [
          'Cuando Baloo entró al patio, los monos se arrojaron también sobre él con toda su fuerza. El combate parecía perdido hasta que se oyó un siseo hondo desde lo alto de los muros: Kaa se lanzó al ataque con serenidad implacable, golpeando a izquierda y derecha y obligando a los monos a retroceder llenos de espanto.',
          'Con un golpe firme de su cabeza, Kaa rompió la pared del pabellón para abrir una salida segura y sacar sano y salvo a Mowgli. Después, en medio del patio iluminado por la luna, comenzó la famosa Danza del Hambre: se enroscaba lentamente dibujando círculos y ochos en el suelo, silbando con calma hasta que todos los monos quedaron quietos sin poder apartar la mirada.',
          'Baloo y Bagheera aprovecharon el momento para ayudar a Mowgli a salir de las ruinas. En el camino de regreso a la selva, el muchacho comprendió su error y pidió disculpas de corazón por haber escuchado a los Bander-log en vez de obedecer a sus maestros.',
          'De esta historia nace una gran enseñanza para la Manada: quien vive sin reglas y solo habla sin hacer nada termina perdido. En cambio, quien cumple la Ley y confía en sus compañeros sabe actuar con valentía cuando más importa.',
        ],
      },
      {
        title: 'Capítulo 6 · La Promesa, la Buena Acción y la sonrisa del Lobato',
        sourceRef: 'Manual de Lobatos BP, 4ª y 6ª Dentellada · ANSI pp. 11–12',
        paragraphs: [
          'Cuando un Lobezno ha demostrado constancia —y al menos tres meses de servicio activo en el plan preliminar— está listo para su Promesa: «Yo prometo hacer siempre lo mejor para cumplir mis deberes para con Dios y la Patria, obedecer la Ley de la Manada y hacer una Buena Acción a alguien cada día».',
          'Baden-Powell explica que hacer una Buena Acción no requiere hazañas gigantes: basta ayudar en casa sin que te lo pidan, acompañar a quien se siente solo, ceder el asiento o cuidar a un animal. Un truco clásico es hacer un nudo en la punta de la pañoleta al despertar y desatarlo en cuanto cumples tu servicio.',
          'La regla de oro es nunca aceptar dinero ni premios por una Buena Acción. Si alguien te ofrece una recompensa, sonríe y responde con educación: «Gracias, soy Lobato y es mi deber hacer una buena acción». Así tu ayuda nace de la alegría y no del interés.',
          'Finalmente, BP recuerda la «sonrisa del Lobato»: así como un lobo feliz parece sonreír, el Lobato mantiene buen ánimo aun en los momentos difíciles o cansados. No se trata de no sentir tristeza nunca, sino de elegir la esperanza, el respeto y el compañerismo cada día.',
        ],
      },
    ],
  },

  estrella1: {
    title: 'Los Buenos Chicos, la Flor Roja y la Primera Estrella',
    pill: 'Etapa 3 · Primera Estrella (5ª a 9ª Dentellada)',
    keywords: [
      { word: 'Flor Roja', def: 'Nombre que los animales de la selva dan al fuego, símbolo de calor, cuidado y energía.' },
      { word: 'Buenos Chicos', def: 'Cuento de BP sobre ayudar en casa sin presumir ni esperar aplausos.' },
      { word: 'Boggarts', def: 'En el cuento de BP, son los niños que dejan desorden y no colaboran en casa.' },
      { word: 'Periódico de arena', def: 'Observación de huellas en el suelo que cuentan qué ocurrió antes.' },
      { word: 'Zadig', def: 'Observador persa que describió un caballo perdido leyendo solo sus huellas.' },
      { word: 'Nudo de Rizo', def: 'Nudo de Primera Estrella para unir cuerdas del mismo grosor o vendajes.' },
      { word: 'Vuelta de Escota', def: 'Nudo de Primera Estrella para unir cuerdas de diferente grosor.' },
    ],
    sections: [
      'En la aldea, Tomasito y Juanito descubrieron con ayuda de la sabia lechuza que los verdaderos Buenos Chicos son quienes ayudan en casa en silencio y con alegría.',
      'Cuando Akela envejeció, Mowgli trajo la Flor Roja desde la aldea para defender a su jefe con serenidad en la Roca del Consejo.',
      'Con la Primera Estrella aprendes a leer el «periódico de arena», como Zadig, y a cuidar aves, árboles, tu higiene y tu salud.',
      'Dominas el Nudo de Rizo y el Vuelta de Escota, la Bandera Nacional, el reloj y el trabajo constante para pasar de Seeonee a Flor Roja.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El misterio de los Buenos Chicos y el estanque',
        sourceRef: 'Manual de Lobatos BP, 5ª Dentellada',
        paragraphs: [
          'En una pequeña aldea junto al bosque vivían un sastre, su anciana abuela y dos hermanos llamados Tomasito y Juanito. Aunque sus familiares los querían mucho, los dos chicos dejaban la ropa tirada, ensuciaban los muebles y solo pensaban en jugar sin ayudar con los quehaceres del hogar.',
          'La abuela les contaba historias de tiempos pasados, cuando en la casa habitaba un duende servicial llamado «El Buen Chico». Antes de que saliera el sol, aquel duendecillo silencioso barría el piso, ponía la mesa, encendía el fogón y se marchaba sin dejarse ver ni esperar las gracias.',
          'Tomasito quiso encontrar un Buen Chico para que hiciera el trabajo por él y salió de noche a preguntar a la vieja lechuza del bosque. El ave sabia lo mandó al borde norte del estanque bajo la luz de la luna, le dio un verso misterioso y le dijo que mirara el agua después de dar tres vueltas.',
          'Cuando Tomasito se inclinó sobre el estanque, no apareció ningún duende mágico: solo vio su propio retrato reflejado en el agua plateada. Al volver con la lechuza, comprendió el secreto: él mismo podía convertirse en un Buen Chico en vez de actuar como un descuidado «Boggart». Desde la mañana siguiente, ambos hermanos arreglaron su cama, doblaron su ropa y ayudaron con alegría sin esperar premio.',
        ],
      },
      {
        title: 'Capítulo 2 · Mowgli busca la Flor Roja',
        sourceRef: 'El Libro de la Selva · Los Hermanos de Mowgli',
        paragraphs: [
          'Mientras tanto en la selva del Seeonee, pasaron varios años y Akela envejeció. Shere Khan aprovechó que algunos lobos jóvenes no recordaban bien la Ley para hablar mal del viejo jefe y convencerlos de apartarlo de la Roca del Consejo. El tigre esperaba una noche en que Akela errara el salto en una cacería para ocupar su sitio.',
          'Bagheera, que conocía la vida de los hombres, llamó a Mowgli aparte y le explicó con tristeza el peligro que corría Akela. Para proteger a su amigo sin violencia injusta, le aconsejó bajar a la aldea humana y traer un poco de la «Flor Roja», el nombre que los animales le daban al fuego.',
          'Mowgli descendió cauteloso al atardecer y observó cómo los aldeanos cuidaban una pequeña olla llena de brasas brillantes. Esperó en silencio hasta que pudo tomar una vasija con rescoldo encendido y, regresando por la selva, fue alimentándola con ramitas secas y cortezas para que no se apagara.',
          'Aquella caminata le enseñó a Mowgli que el fuego es una herramienta poderosa que exige respeto y cuidado. No se usa para presumir ni para dañar la naturaleza, sino para dar luz, calor y protección cuando se actúa con responsabilidad.',
        ],
      },
      {
        title: 'Capítulo 3 · Defensa en la Roca del Consejo',
        sourceRef: 'El Libro de la Selva · Los Hermanos de Mowgli',
        paragraphs: [
          'En la siguiente luna llena, Akela falló al fin una cacería y Shere Khan reunió a los lobos desobedientes para exigir que entregaran a Mowgli. La atmósfera en la Roca del Consejo era tensa y muchos habían olvidado el amor y la sabiduría con que Akela los había guiado durante tantos años.',
          'Mowgli avanzó con serenidad llevando la olla de la Flor Roja. Encendió una rama seca que ardió con llama limpia y clara, y defendió en voz alta a Akela recordando a todos que el viejo lobo había dedicado su vida entera a cuidar la Manada. Shere Khan retrocedió asustado ante la luz del fuego.',
          'Sin embargo, el corazón de Mowgli estaba lleno de tristeza al darse cuenta de que algunos hermanos ya no querían escuchar la Ley. Antes de partir rumbo a la aldea de los hombres para evitar más divisiones, prometió que cuidaría a los suyos y volvería cuando la selva lo necesitara.',
          'En la Manada de Lobatos, la insignia de la Flor Roja honra precisamente ese paso: crecer en valentía, serenidad y responsabilidad, sabiendo encender en nosotros la luz del buen ejemplo.',
        ],
      },
      {
        title: 'Capítulo 4 · El periódico de arena y el sabio Zadig',
        sourceRef: 'Manual de Lobatos BP, 7ª Dentellada · Observación',
        paragraphs: [
          'Baden-Powell llama «periódico de arena» a las huellas que quedan dibujadas sobre la tierra húmeda o la playa. Si aprendes a mirar con calma, una sola vereda te cuenta una historia completa: el gorrión que saltó con ambas patitas por un trozo de pan, el conejo que cruzó primero, la gata silenciosa que se acercó al acecho y el perro Pifas que corrió tras ella.',
          'También cuenta la historia de Zadig, un gran observador persa que caminaba por el bosque cuando los guardias del rey le preguntaron si habían visto al mejor caballo real. Zadig respondió que no lo había visto, pero describió con exactitud su altura, el largo de su cola, su herradura de plata y hasta una leve cojera en la pata izquierda delantera.',
          'Cuando hallaron al caballo, Zadig explicó cómo lo supo: la distancia y profundidad de las pisadas mostraban la cojera; los arbustos barridos a los lados del camino medían la cola; y unos pelos claros en una rama baja revelaban su estatura y color.',
          'Todo Lobato de Primera Estrella entrena sus cinco sentidos mediante el Juego de Kim, la observación silenciosa de aves sin tocar jamás sus nidos, y la curiosidad atenta en cada excursión al aire libre.',
        ],
      },
      {
        title: 'Capítulo 5 · Bandera, reloj y tus primeros nudos útiles',
        sourceRef: 'Manual de Lobatos BP, 6ª, 8ª y 9ª Dentellada',
        paragraphs: [
          'Abrir el primer ojo del lobo significa comprender mejor el mundo que te rodea. En Civismo aprendes la composición de tu Bandera Nacional, cómo cuidarla e izarla correctamente, cantar el Himno con respeto y leer la hora exacta en un reloj de manecillas para ser puntual y poder ayudar a otros.',
          'En Pionerismo dominas tus dos primeros nudos esenciales: el Nudo de Rizo, plano y seguro para unir dos cuerdas del mismo grosor o atar vendajes sin lastimar la piel, y la Vuelta de Escota, ideal para unir dos cuerdas de diferente grosor.',
          'El fundador recuerda que un buen nudo nunca se practica enredando cordones al azar, sino usando una cuerda firme, primero con luz y después incluso a oscuras, para estar siempre listos cuando alguien necesite ayuda.',
          'También aprendes a cuidar tu cuerpo como un buen explorador: respirar por la nariz para filtrar el polvo y entibiar el aire, lavarte manos y uñas antes de comer, cepillar tus dientes y secar bien tus pies y calzado después de caminar.',
        ],
      },
      {
        title: 'Capítulo 6 · De Seeonee a la brillante Flor Roja',
        sourceRef: 'ANSI pp. 29–30 · Manual de Lobatos BP, 9ª Dentellada',
        paragraphs: [
          'En el Plan de Adelanto ANSI, la Primera Estrella se recorre en dos tramos ascendentes: primero conquistas Seeonee y luego Flor Roja, que sustituye a Seeonee en tu manga izquierda. Cada reto —o dentellada— fortalece una presa distinta.',
          'En Fortaleza física pruebas maromas hacia adelante y atrás, salto de rana, equilibrio llevando un libro sobre la cabeza y lanzamiento de pelota con ambas manos, para crecer coordinado y fuerte sin importar la estatura.',
          'A su vez, en el Plan de BP de 1961 también se cuida la seguridad vial y se germina una planta en agua, tierra o franela húmeda para comprender la paciencia de la naturaleza viva.',
          'Al terminar este recorrido comprendes por qué las estrellas en la gorra representan los ojos abiertos del lobo: ya ves con claridad cómo servir en casa, en la escuela y en tu Manada.',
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
      { word: 'Ballestrinque', def: 'Nudo de Segunda Estrella que sujeta firmemente una cuerda a un poste o tronco.' },
      { word: 'As de Guía', def: 'Nudo de Segunda Estrella que forma una gaza fija que no se corre; muy útil en rescates.' },
      { word: 'Barlovento / Sotavento', def: 'Barlovento es el lado de donde sopla el viento; sotavento es el lado opuesto (hacia donde va el humo).' },
      { word: 'Brújula', def: 'Instrumento magnético que señala el Norte y muestra los 8 puntos cardinales.' },
      { word: 'Lobo Rampante', def: 'Insignia terminal ANSI de la Manada, que corona los recorridos y especialidades.' },
    ],
    sections: [
      'Cuando los Dholes (Perros Jaros) amenazaron el valle del Seeonee, Mowgli pidió consejo a Kaa y juntos usaron la inteligencia y la calma para salvar a toda la Manada.',
      'La Segunda Estrella abre los dos ojos del lobo: Semáforo o Morse, brújula de 8 puntos, fogatas seguras y nudos Ballestrinque y As de Guía.',
      'También aprendes primeros auxilios básicos, ahorro con esfuerzo propio y cómo empacar tu mochila de acantonamiento con orden.',
      'Con Lobo Explorador, Lobo Cazador y las especialidades de Mowgli coronas tu camino con Lobo Rampante antes de cruzar la Senda para Ser Scout.',
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El aviso herido de Won-Tolla',
        sourceRef: 'El Segundo Libro de la Selva · Los Perros Jaros',
        paragraphs: [
          'En un año de mucha calma en el Seeonee llegó corriendo al valle Won-Tolla, un lobo solitario y valiente que llegaba herido y agotado. Traía una noticia terrible: desde el sur venían marchando los Dholes, también llamados Perros Jaros, una inmensa jauría rojiza del Dekkan que nunca respetaba la Ley de la Selva.',
          'Los Dholes no cazaban solo por hambre; avanzaban en desorden destruyendo todo a su paso. Muchos lobos jóvenes pensaron en huir separados o en pelear sin ningún plan, lo que habría sido un desastre frente a tantos adversarios.',
          'En cambio, Mowgli y el nuevo jefe Fao decidieron escuchar primero a los más sabios. Mowgli fue a visitar a Kaa junto al río Waingunga para pensar juntos con la cabeza fría antes de actuar.',
          'Esa es una gran enseñanza de la Segunda Estrella: la verdadera valentía no es actuar impulsivamente, sino guardar silencio, escuchar consejos sabios y diseñar un buen plan en equipo.',
        ],
      },
      {
        title: 'Capítulo 2 · El Pueblo Diminuto de las Rocas',
        sourceRef: 'El Segundo Libro de la Selva · Los Perros Jaros',
        paragraphs: [
          'Kaa conocía un lugar temido por todos los animales del bosque: los altos acantilados del río Waingunga donde habitaba el Pueblo Diminuto de las Rocas, millones de abejas negras sumamente protectoras de su colmena.',
          'El plan exigía disciplina exacta, confianza total y serenidad. Mowgli corrió por el bosque para atraer la atención de los Dholes y guiarlos, con gran agilidad y cuidado, directamente por la estrecha cima sobre los panales de las abejas.',
          'Cuando el rugido de la jauría despertó al Pueblo Diminuto, Mowgli saltó en el instante preciso al agua fresca del río donde Kaa lo esperaba segura. La estrategia inteligente dio ventaja al Pueblo Libre y, gracias a la unión entre lobos, Mowgli y sus hermanos, el hogar del Seeonee quedó protegido.',
          'El precio de la paz fue alto —incluso el viejo Akela se despidió con honor recordándole a Mowgli cuánto lo había querido—, pero la Manada aprendió que el amor a la comunidad y el trabajo unido son más fuertes que cualquier amenaza.',
        ],
      },
      {
        title: 'Capítulo 3 · Señales a distancia, brújula y el viento en el fuego',
        sourceRef: 'Manual de Lobatos BP, 10ª y 11ª Dentellada',
        paragraphs: [
          'Para trabajar juntos como verdaderos exploradores, un Lobato de Segunda Estrella aprende a enviar y recibir mensajes claros a distancia. Puede usar Semáforo con dos banderas pequeñas (donde los brazos forman líneas rectas y limpias) o código Morse (recordando que una raya dura siempre tres veces más que un punto).',
          'También aprende a memorizar un recado de al menos quince palabras y entregarlo sin equivocaciones tras seguir una ruta, demostrando que la atención vale más que correr sin pensar.',
          'Con la brújula identifica los ocho puntos cardinales: Norte, Noreste, Este, Sureste, Sur, Suroeste, Oeste y Noroeste. Y al preparar una fogata en campo abierto cuida tres cosas: limpiar alrededor para evitar incendios, distinguir barlovento (de donde viene el viento) de sotavento (a donde va el humo), y apagar por completo las brasas con agua o tierra antes de retirarse.',
          'Nunca debemos colocarnos a sotavento al apagar humo o chispas; proteger el bosque y prevenir accidentes es un deber sagrado del Lobato.',
        ],
      },
      {
        title: 'Capítulo 4 · Mochila ordenada, ahorro y nudos que salvan vidas',
        sourceRef: 'Manual de Lobatos BP, 8ª, 12ª y 13ª Dentellada',
        paragraphs: [
          'La Octava Dentellada enseña que dos nudos pueden marcar la diferencia en una emergencia: el Ballestrinque, que asegura con firmeza una cuerda alrededor de un poste o tronco, y el As de Guía, que forma una gaza fija que nunca se cierra ni aprieta.',
          'En la preparación para los acantonamientos aprendes a empacar tu mochila con lógica: los objetos pesados y el calzado al fondo; las mudas y mantas dobladas al centro; el impermeable, toalla y útiles de aseo arriba para alcanzarlos rápido si llueve. ¡Y nunca metas el jabón dentro de la taza!',
          'En la Duodécima Dentellada, Baden-Powell anima a ahorrar con esfuerzo propio, guardando una parte de lo ganado o del domingo en lugar de gastarlo todo de golpe, tal como los lobos guardan reservas para el invierno.',
          'También aprendes a limpiar con agua limpia y cubrir una cortada pequeña, a cubrir una quemadura o escaldadura sin reventar jamás las ampollas, y a pedir siempre ayuda inmediata de una persona adulta.',
        ],
      },
      {
        title: 'Capítulo 5 · El Recorrido del Lobo y el Lobo Rampante',
        sourceRef: 'ANSI pp. 30–33 · Manual de Lobatos BP, 14ª Dentellada',
        paragraphs: [
          'En el sistema ANSI, la Segunda Estrella cobra vida a través del Recorrido del Lobo: primero cubres Lobo Explorador y después Lobo Cazador, trabajando seis presas llenas de aire libre y servicio: Expresión manual y creativa, Conocimiento de la naturaleza, Observación, Exploración, Formación espiritual y Servicio a la comunidad.',
          'En paralelo avanza el Recorrido de Mowgli, donde eliges especialidades reales bajo la guía de un sinodal. Cuando reúnes todos los recorridos previos más al menos 1 especialidad de Deportes, 1 de Expresión y Comunicación, 1 de Ciencia y Tecnología, 2 de Humanidades, 2 de Ecología y 2 de Seguridad y Rescate, te haces acreedor a la insignia terminal: Lobo Rampante.',
          'En la investidura clásica de Segunda Estrella, el Lobato toma el Tótem de Manada y renueva su Promesa. Ahora lleva sus dos ojos abiertos: mira hacia adelante para prepararse, alrededor para ayudar a sus semejantes y hacia atrás para recordar lo aprendido.',
          'Pero el propio manual aclara algo hermoso: aunque sea insignia terminal, nunca se deja de aprender. Lo más valioso es seguir siendo parte de una Familia Feliz.',
        ],
      },
      {
        title: 'Capítulo 6 · Ascendiendo: la Senda para Ser Scout',
        sourceRef: 'Manual de Lobatos BP, 15ª Dentellada · ANSI p. 34',
        paragraphs: [
          'Al llegar entre los diez años y medio y los once años, los intereses de cada Lobato empiezan a crecer. Es el momento de recorrer la Senda para Ser Scout, una etapa puente acompañada tanto por Akela como por el Jefe de Tropa.',
          'Al principio puede dar nostalgia dejar el Cubil, las danzas y las Seisenas, pero el fundador recuerda que un Lobato jamás abandona de verdad a su Manada: lleva su buen ejemplo a la Tropa Scout y honra el lugar donde abrió los ojos.',
          'En la ceremonia de Paso a Tropa, la Manada forma el Círculo de Parada a un lado y la Tropa forma una herradura al otro, separados por una cuerda baja que simboliza el nuevo paso. El Lobato repite su Promesa por última vez, estrecha la mano de cada compañero y salta hacia su nueva aventura mientras todos gritan: «¡Buena Caza!».',
          'Así se cumple la antigua ley de la selva que une a ambas secciones para siempre: «La fuerza de la Manada es la Tropa, y la fuerza de la Tropa es la Manada».',
        ],
      },
    ],
  },
};

// ───────────────────────────────────────────────────────────────────────────
// 2. BIBLIOTECA CLÁSICA DE KIPLING Y BADEN-POWELL (6 relatos independientes)
// ───────────────────────────────────────────────────────────────────────────

export const CLASSIC_LIBRARY: ClassicStory[] = [
  {
    id: 'rikki-tikki-tavi',
    title: 'Rikki-Tikki-Tavi, la mangosta valiente',
    authorRef: 'El Libro de la Selva (Rudyard Kipling) · ANSI p. 46',
    summary: 'La historia de la pequeña mangosta alegre y leal que protegió a su familia adoptiva enfrentando con ingenio a las cobras Nag y Nagaina.',
    lesson: 'El verdadero valor no consiste en no sentir miedo, sino en actuar con alegría, calma y lealtad para proteger a quienes amamos.',
    keywords: [
      { word: 'Rikki-Tikki-Tavi', def: 'Pequeña mangosta curiosa, alegre y valiente que vivía en un jardín de la India.' },
      { word: 'Darzee', def: 'El pájaro tejedor que construye su nido con gran cuidado junto a su esposa.' },
      { word: 'Chuchundra', def: 'El ratón almizclero tímido que siempre caminaba pegado a la pared por miedo.' },
      { word: 'Nag y Nagaina', def: 'La pareja de cobras negras que amenazaban la paz del jardín y de la casa.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El hallazgo tras la tormenta',
        sourceRef: 'El Libro de la Selva · Rikki-Tikki-Tavi',
        paragraphs: [
          'En un jardín soleado de Segowlee, en la India, una fuerte lluvia de verano arrastró a una joven mangosta fuera de su madriguera. El agua la dejó aturdida en la vereda hasta que un niño llamado Teddy y su familia la encontraron y la secaron con una toalla tibia.',
          'En cuanto recobró fuerzas, Rikki-Tikki demostró la principal virtud de toda mangosta: una curiosidad sin descanso. Corrió por la mesa, olfateó las lámparas, examinó los zapatos y se sentó sobre el hombro del niño. Como era cariñoso y limpio, la familia decidió cuidarlo y darle la bienvenida como parte del hogar.',
          'Los padres se preguntaron si no sería peligroso tenerlo suelto en casa, pero recordaron que las mangostas mantienen los jardines libres de serpientes y peligros. Desde el primer instante, Rikki-Tikki adoptó la costumbre de vigilar cada rincón con sus ojos brillantes.',
        ],
      },
      {
        title: 'Capítulo 2 · Los amigos y los peligros del jardín',
        sourceRef: 'El Libro de la Selva · Rikki-Tikki-Tavi',
        paragraphs: [
          'A la mañana siguiente, Rikki-Tikki salió a explorar el jardín lleno de rosas, bambú y naranjos. Allí oyó un canto triste: eran Darzee, el pájaro tejedor, y su esposa, llorando porque una enorme cobra negra llamada Nag había alcanzado uno de sus polluelos caídos del nido.',
          'Apenas Rikki-Tikki preguntó con firmeza quién era Nag, la enorme serpiente asomó entre la hierba tratando de asustarlo con su capucha extendida. Mientras hablaba para distraerlo, Nagaina —la cobra esposa— intentó sorprenderlo por la espalda, pero Rikki-Tikki saltó con gran agilidad y escapó del ataque.',
          'En ese momento comprendió que su deber iba más allá de jugar: debía mantenerse alerta por la seguridad de sus amigos del jardín y de la familia que le había abierto las puertas de su casa.',
        ],
      },
      {
        title: 'Capítulo 3 · El consejo en la oscuridad y la defensa del hogar',
        sourceRef: 'El Libro de la Selva · Rikki-Tikki-Tavi',
        paragraphs: [
          'Esa noche, cuando la casa quedó en silencio, Rikki-Tikki escuchó los pasos suaves de Chuchundra, el pequeño ratón que siempre tenía miedo de cruzar el centro del cuarto. Aunque temblaba, Chuchundra se armó de valor y le susurró un consejo valioso: debía escuchar junto al desagüe del baño porque las cobras tramaban entrar.',
          'Allí descubrió que Nag planeaba esperar en la oscuridad para atacar a la familia. Sin hacer ruido, Rikki-Tikki aguantó la respiración, calculó su movimiento con paciencia y logró detener a Nag hasta que los adultos acudieron a poner a salvo a todos.',
          'Al amanecer, la esposa de Darzee ideó un plan inteligente fingiendo tener un ala rota para distraer a Nagaina mientras Rikki-Tikki encontraba los huevos escondidos en el melonar. El trabajo en equipo —la valentía de la mangosta y la astucia del pájaro— devolvió la paz al jardín.',
        ],
      },
      {
        title: 'Capítulo 4 · La alegría que nunca se pierde',
        sourceRef: 'ANSI p. 46 · Nombres de Caza',
        paragraphs: [
          'Cuando el peligro pasó al fin, Rikki-Tikki se echó a descansar satisfecho sobre la hierba tibia. Pero jamás presumió ni exigió aplausos: al día siguiente volvió a jugar con el niño y a recorrer el jardín con la misma sonrisa curiosa.',
          'Por eso, en la tradición Scout de las Manadas, Rikki-Tikki-Tavi simboliza al Lobato alegre, cariñoso y leal que nunca pierde el buen ánimo ni siquiera cuando enfrenta una tarea difícil.',
        ],
      },
    ],
  },
  {
    id: 'la-foca-blanca',
    title: 'Kotick, la Foca Blanca',
    authorRef: 'El Libro de la Selva (Rudyard Kipling) · ANSI p. 40 y 44',
    summary: 'Kotick nació con pelaje blanco entre miles de focas grises y recorrió los océanos buscando una isla tranquila y segura donde toda su comunidad pudiera vivir en paz.',
    lesson: 'La perseverancia y el cariño por tu comunidad te ayudan a encontrar caminos nuevos incluso cuando los demás se rinden.',
    keywords: [
      { word: 'Kotick', def: 'Foca blanca perseverante, amable y buena nadadora que buscó un hogar seguro para su pueblo.' },
      { word: 'Gancho de Mar', def: 'El padre de Kotick, protector firme y valiente de su familia.' },
      { word: 'Limmershin', def: 'El pequeño pajarito narrador que nunca dice mentiras y contó la historia de Kotick.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · Una cría distinta en el mar de Bering',
        sourceRef: 'El Libro de la Selva · La Foca Blanca',
        paragraphs: [
          'Muy al norte, en las playas frías de las islas Pribilof del mar de Bering, vivían cientos de miles de focas cada verano. Una tarde nació una cría muy especial: en lugar de ser gris o parda como todas las demás, su pelaje era tan blanco como la nieve recién caída. Su padre, Gancho de Mar, la llamó Kotick.',
          'Su madre le enseñó a nadar con calma, a bucear sin miedo entre las olas heladas y a ser educado con todas las demás focas jóvenes. Kotick crecía veloz y ágil, y siempre compartía juegos con sus compañeros.',
        ],
      },
      {
        title: 'Capítulo 2 · Un propósito nacido del cariño',
        sourceRef: 'El Libro de la Selva · La Foca Blanca',
        paragraphs: [
          'Un año, Kotick descubrió con tristeza que las playas donde descansaba su pueblo ya no eran seguras: los cazadores llegaban en barcos y causaban mucho sufrimiento. Al preguntar a las focas mayores por qué no se mudaban, todas respondieron resignadas que sus abuelos siempre habían vivido allí y que no existía otro lugar.',
          'Pero Kotick no se conformó con una excusa cómoda. Prometió en su corazón que recorrería todos los mares hasta encontrar una isla tranquila donde ninguna foca estuviera en peligro.',
        ],
      },
      {
        title: 'Capítulo 3 · Cinco años buscando entre las olas',
        sourceRef: 'El Libro de la Selva · La Foca Blanca',
        paragraphs: [
          'Durante cinco largos años, Kotick nadó sin descanso por corrientes cálidas y heladas. Preguntó al albatros viajero, a las morsas serenas y a la vieja vaca marina, quien finalmente le mostró un túnel submarino secreto que llevaba hacia una bahía escondida con playas tranquilas y abundantes peces.',
          'Cada vez que regresaba a contar su hallazgo, algunos se reían o dudaban de él. Sin embargo, Kotick mantuvo su paciencia, su cortesía y su ejemplo constante hasta demostrarles con hechos que aquella bahía segura existía de verdad.',
        ],
      },
      {
        title: 'Capítulo 4 · Un hogar en paz para todos',
        sourceRef: 'ANSI p. 40 · Nombres de Selva para Dirigentes',
        paragraphs: [
          'Por fin, una a una, las focas siguieron a Kotick hasta el nuevo refugio donde pudieron descansar y criar a sus pequeños sin temor. Lummershin, el pajarito que jamás dice mentiras, llevó esta historia por todo el océano.',
          'En la Manada recordamos a Kotick como ejemplo de constancia: el verdadero líder no busca comodidad solo para sí mismo, sino el bienestar de todos sus hermanos.',
        ],
      },
    ],
  },
  {
    id: 'toomai-elefantes',
    title: 'Toomai el de los Elefantes',
    authorRef: 'El Libro de la Selva (Rudyard Kipling) · ANSI p. 47',
    summary: 'El pequeño Toomai cuidaba con ternura al enorme elefante Kala Nag y, por su tenacidad y valentía, presenció la legendaria danza de los elefantes en el corazón de la montaña.',
    lesson: 'El tamaño o la edad no limitan la valentía: cuidar con constancia tus tareas pequeñas te prepara para grandes aventuras.',
    keywords: [
      { word: 'Toomai', def: 'Niño cuidador de elefantes, tenaz, respetuoso y muy valiente.' },
      { word: 'Kala Nag', def: 'Su nombre significa «Serpiente Negra»; era inmenso y fuerte, pero amable y obediente.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El niño y el gigante amable',
        sourceRef: 'El Libro de la Selva · Toomai el de los Elefantes',
        paragraphs: [
          'Kala Nag había servido durante casi cincuenta años ayudando a mover troncos pesados y cruzar ríos en la India. Era gigantesco y sumamente fuerte, pero tenía un corazón bondadoso y obedecía siempre con dulzura a la familia que lo cuidaba.',
          'El pequeño Toomai tenía apenas diez años, pero ayudaba con enorme cuidado a cepillar a Kala Nag, revisarle las patas y llevarle hierba fresca. Un jefe cazador le dijo en broma que solo sería verdadero hombre de la selva cuando viera la mítica danza secreta de los elefantes.',
        ],
      },
      {
        title: 'Capítulo 2 · La llamada silenciosa de la noche',
        sourceRef: 'El Libro de la Selva · Toomai el de los Elefantes',
        paragraphs: [
          'Una noche sin viento en el campamento de montaña, Kala Nag rompió despacio sus ataduras y empezó a caminar hacia el bosque oscuro. Toomai, lejos de entrar en pánico, confió en su amigo y se subió sobre su cuello para acompañarlo en silencio.',
          'Subieron por senderos empinados entre la niebla hasta un amplio claro rodeado de árboles altos. Poco a poco llegaron decenas y decenas de elefantes salvajes de todas partes de las colinas, en un silencio respetuoso.',
        ],
      },
      {
        title: 'Capítulo 3 · El baile en el claro de la luna',
        sourceRef: 'El Libro de la Selva · Toomai el de los Elefantes',
        paragraphs: [
          'Cuando el claro se llenó, todos los elefantes comenzaron a pisar al unísono, balanceándose con ritmo solemne hasta que la tierra misma pareció vibrar como un tambor. Al amanecer regresaron despacio a sus bosques y Kala Nag volvió al campamento con el niño dormido sobre su lomo.',
          'Nadie podía creer lo que había visto el pequeño hasta que los rastreadores hallaron el claro recién pisoteado. Desde entonces, toda la región lo llamó con respeto «Toomai el de los Elefantes», recordando que la constancia y el cariño hacia los animales valen más que la fuerza bruta.',
        ],
      },
    ],
  },
  {
    id: 'ankus-del-rey',
    title: 'El Ankus del Rey y el valor del desprendimiento',
    authorRef: 'El Segundo Libro de la Selva (Rudyard Kipling) · ANSI p. 49',
    summary: 'Mowgli y Kaa hallan una daga antigua cubierta de joyas en la cámara del tesoro custodiada por Capucha Blanca, descubriendo el daño que causa la envidia.',
    lesson: 'Las cosas brillantes no dan felicidad si despiertan codicia; la verdadera riqueza es la amistad, la lealtad y la paz.',
    keywords: [
      { word: 'Ankus del Rey', def: 'Daga antigua con rubí y oro que provocaba codicia y peleas en quien la deseaba.' },
      { word: 'Capucha Blanca (Thuu)', def: 'Anciana cobra blanca guardiana de los tesoros bajo las Moradas Frías.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · La cámara oculta bajo las ruinas',
        sourceRef: 'El Segundo Libro de la Selva · El Ankus del Rey',
        paragraphs: [
          'Jugando con Kaa cerca de las Moradas Frías, Mowgli descubrió unas bóvedas antiguas donde se guardaban cofres de oro, escudos y joyas de reyes olvidados. Allí vivía Capucha Blanca, una cobra albina que había vigilado el tesoro durante siglos creyéndose la dueña de lo más valioso del mundo.',
          'Mowgli miró las monedas brillantes sin codicia, pues en la selva no servían ni para comer ni para abrigarse. Solo le llamó la atención una pequeña vara labrada con un rubí rojo y un gancho de oro: el Ankus del Rey.',
        ],
      },
      {
        title: 'Capítulo 2 · El veneno invisible de la envidia',
        sourceRef: 'El Segundo Libro de la Selva · El Ankus del Rey',
        paragraphs: [
          'Al salir al bosque, Mowgli dejó el Ankus apoyado en un árbol porque no lo necesitaba. Sin embargo, al regresar al día siguiente, descubrió con gran tristeza junto a Bagheera que varias personas habían peleado y perdido la paz intentando quedarse con aquella joya.',
          'Bagheera explicó con calma una lección que Mowgli nunca olvidaría: cuando las personas dejan que el deseo de tener más que los demás domine su corazón, se olvidan del respeto y se convierten en sus propios enemigos.',
        ],
      },
      {
        title: 'Capítulo 3 · Devolver el tesoro a la oscuridad',
        sourceRef: 'ANSI p. 49 · Terminología de Manada',
        paragraphs: [
          'Sin dudarlo, Mowgli recogió el Ankus y lo devolvió de inmediato a la profunda cámara subterránea para que jamás volviera a causar envidia ni peleas. Después regresó a correr libre junto a sus hermanos de la selva.',
          'Para los Lobatos, este cuento ilumina la primera máxima: pensar primero en los demás y alegrarnos con lo sencillo nos protege de la avaricia.',
        ],
      },
    ],
  },
  {
    id: 'muchacho-zulu',
    title: 'La prueba del Muchacho Zulú y los Caballeros',
    authorRef: 'Manual de Lobatos BP, 1ª Dentellada (pp. 8–11)',
    summary: 'Baden-Powell compara el aprendizaje de los Lobatos con los jóvenes exploradores zulúes de África del Sur y los antiguos pajes que llegaban a ser caballeros.',
    lesson: 'Un Lobato se entrena desde pequeño en la autonomía, la obediencia y el honor para convertirse en un ciudadano útil y servicial.',
    keywords: [
      { word: 'Um-fan', def: 'Nombre de los jóvenes principiantes zulúes que observaban y aprendían antes de ser guerreros.' },
      { word: 'Paje y escudero', def: 'Pasos de aprendizaje de los antiguos caballeros basados en el honor y el servicio.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · ¿Por qué nos llamamos Lobatos?',
        sourceRef: 'Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'Baden-Powell explica que tanto en las praderas de Norteamérica como en África del Sur, la palabra «Lobo» era un título de honor para el mejor explorador: alguien atento, capaz de hallar su camino de día o de noche, preparar su alimento y obedecer con lealtad a sus guías.',
          'Por eso, los Scouts más pequeños recibieron el nombre de Lobatos: pequeños lobos que se preparan jugando con entusiasmo para crecer fuertes, ingeniosos y serviciales.',
        ],
      },
      {
        title: 'Capítulo 2 · Los jóvenes zulúes y la paciencia',
        sourceRef: 'Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'En África del Sur, los jóvenes aprendían primero observando a distancia y ayudando a llevar provisiones. Para demostrar que podían valerse por sí mismos, pasaban un tiempo en la naturaleza siguiendo huellas sin hacer ruido, encendiendo fuego sin dejar exceso de humo y reconociendo qué plantas eran útiles y cuáles peligrosas.',
          'Aunque hoy no enfrentamos esas duras pruebas, un Lobato sí practica valerse por sí mismo: ordena su cuarto, hace su cama, aprende a orientarse y guarda calma cuando algo se complica.',
        ],
      },
      {
        title: 'Capítulo 3 · Caballeros de hoy',
        sourceRef: 'Manual de Lobatos BP, 1ª Dentellada',
        paragraphs: [
          'Igual que los caballeros de antaño empezaban siendo pajes que aprendían buenos modales y después escuderos que practicaban el deber, los Lobatos aprenden cada día a ser justos, generosos con los más pequeños y respetuosos con los mayores.',
          'Quien vive la Promesa, ayuda sin buscar aplausos y dice siempre la verdad es un verdadero caballero o dama de nuestro tiempo.',
        ],
      },
    ],
  },
  {
    id: 'niagara-y-cornwell',
    title: 'El accidente en el Niágara y el ejemplo de Jack Cornwell',
    authorRef: 'Manual de Lobatos BP, 8ª Dentellada (pp. 57–63)',
    summary: 'Dos relatos reales que Baden-Powell cuenta en el Manual de Lobatos para explicar por qué saber hacer buenos nudos y cumplir nuestro deber con serenidad puede salvar vidas.',
    lesson: 'Aprender cosas sencillas —como un buen nudo o permanecer fiel a tu responsabilidad— te prepara para servir cuando más hace falta.',
    keywords: [
      { word: 'Gaza fija', def: 'Lazo seguro que no se corre ni aprieta, como el As de Guía.' },
      { word: 'Jack Cornwell', def: 'Joven marinero recordado por BP por cumplir su deber con serenidad y valentía en su puesto.' },
    ],
    chapters: [
      {
        title: 'Capítulo 1 · El valor de una cuerda bien anudada',
        sourceRef: 'Manual de Lobatos BP, 8ª Dentellada',
        paragraphs: [
          'Baden-Powell relata un accidente ocurrido en pleno invierno cerca de las cataratas del Niágara, cuando un puente natural de hielo se rompió y tres personas quedaron atrapadas sobre témpanos flotantes llevados por la corriente.',
          'Desde los puentes se lanzaron cuerdas para rescatarlas, pero las cuerdas no llevaban una gaza hecha en el extremo y las manos frías de los náufragos no lograron anudarlas. BP subrayó esta lección para todos los Lobatos: una habilidad tan sencilla como hacer el As de Guía o el Nudo de Rizo puede salvar una vida en una emergencia.',
        ],
      },
      {
        title: 'Capítulo 2 · El portero invisible y el deber cumplido',
        sourceRef: 'Manual de Lobatos BP, 8ª Dentellada',
        paragraphs: [
          'En el mismo capítulo, BP recuerda que cuando jugaba fútbol en la escuela muchas veces le tocaba ser portero: quieto, pasando frío y sin que nadie aplaudiera durante casi todo el partido. Sin embargo, cuando el balón llegaba al arco, todo el equipo dependía de que hubiera permanecido atento en su puesto.',
          'Esa es la actitud del verdadero Scout: cumplir su responsabilidad aunque nadie lo esté mirando ni le entregue un trofeo.',
        ],
      },
      {
        title: 'Capítulo 3 · Jack Cornwell: fidelidad al puesto',
        sourceRef: 'Manual de Lobatos BP, 8ª Dentellada',
        paragraphs: [
          'Jack Cornwell era un joven marinero de dieciséis años que cumplió su tarea con serena fidelidad en su puesto, incluso en el momento más difícil. Baden-Powell lo propuso como ejemplo de disciplina, calma y servicio silencioso.',
          'Por supuesto, los Lobatos no buscan el peligro; demuestran ese mismo espíritu cumpliendo con cuidado sus encargos en casa, ayudando en la escuela y cuidando a sus compañeros en cada juego.',
        ],
      },
    ],
  },
];
