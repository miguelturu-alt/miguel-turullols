export interface NewsItem {
  slug: string;
  category: string;
  categoryColor: string;
  imageEmoji: string;
  imageGradient: string;
  date: string;       // ISO format for <time dateTime>
  dateLabel: string;  // Human-readable
  title: string;
  excerpt: string;
  body: string[];     // Paragraphs for detail page
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "christopher-nolan-lleva-la-odisea-al-cine",
    category: "Cine",
    categoryColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    imageEmoji: "🎬",
    imageGradient: "from-amber-400 via-orange-500 to-red-600",
    date: "2026-03-14",
    dateLabel: "14 de marzo de 2026",
    title: "Christopher Nolan lleva La Odisea al cine",
    excerpt:
      "El director de Oppenheimer e Interstellar ha confirmado que su próximo proyecto será una adaptación cinematográfica de La Odisea de Homero. Una noticia que ha entusiasmado a todos los amantes de la mitología clásica.",
    body: [
      "Christopher Nolan, el director británico responsable de títulos como Oppenheimer, Interstellar o la trilogía de El Caballero Oscuro, ha confirmado oficialmente que su próximo largometraje será una ambiciosa adaptación de La Odisea de Homero. La noticia ha sacudido el mundo del cine y ha desatado una oleada de expectación entre los amantes de la cultura clásica.",
      "Según las primeras informaciones, Nolan llevaría a la gran pantalla la épica travesía de Odiseo, rey de Ítaca, desde los campos de batalla de Troya hasta las costas de su hogar, con todos los dioses, monstruos y aventuras que los lectores de todas las épocas han amado. El director ha declarado que lleva años fascinado por el poema de Homero y que cree que es «la historia definitiva sobre el deseo humano de regresar a casa».",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Los aficionados a la mitología esperan con impaciencia los primeros detalles del reparto y la fecha de producción, que todavía no han sido revelados oficialmente por el estudio.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. La adaptación de Nolan promete ser fiel al espíritu del original mientras lo traduce al lenguaje visual contemporáneo.",
    ],
  },
  {
    slug: "mitologia-griega-vuelve-a-las-aulas",
    category: "Educación",
    categoryColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    imageEmoji: "🏛️",
    imageGradient: "from-blue-400 via-blue-600 to-indigo-700",
    date: "2025-11-20",
    dateLabel: "20 de noviembre de 2025",
    title: "La mitología griega vuelve a las aulas españolas",
    excerpt:
      "Cada vez más colegios incluyen episodios de mitología clásica en sus programas de lectura. Los estudios demuestran que los mitos mejoran el vocabulario, la comprensión lectora y la imaginación de los niños.",
    body: [
      "Una tendencia imparable se está extendiendo por los colegios españoles: la incorporación de la mitología clásica como recurso educativo en las clases de lengua, historia y educación artística. Lejos de ser un contenido aburrido o anticuado, los mitos griegos se están revelando como una herramienta extraordinaria para capturar la atención de los más jóvenes.",
      "Varios estudios realizados por universidades españolas y europeas apuntan en la misma dirección: los alumnos que trabajan con textos mitológicos muestran una mejora significativa en comprensión lectora, vocabulario y capacidad de análisis crítico. Además, el componente narrativo de los mitos facilita que los niños desarrollen su propia imaginación y creatividad.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Profesores de primaria y secundaria de toda España están reportando resultados muy positivos con actividades basadas en personajes como Odiseo, Heracles o Perseo. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. La editorial especializada en materiales didácticos ha lanzado una nueva colección de guías de lectura pensadas específicamente para trabajar los mitos en el aula, con actividades adaptadas a diferentes grupos de edad.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. En definitiva, la mitología clásica está demostrando que tiene mucho que ofrecer a las nuevas generaciones, y los educadores españoles están sabiendo aprovechar ese potencial con resultados muy alentadores.",
    ],
  },
  {
    slug: "videojuegos-redescubren-la-mitologia",
    category: "Videojuegos",
    categoryColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
    imageEmoji: "🎮",
    imageGradient: "from-purple-500 via-violet-600 to-purple-900",
    date: "2026-01-08",
    dateLabel: "8 de enero de 2026",
    title: "Los videojuegos redescubren la mitología clásica",
    excerpt:
      "Desde God of War hasta Hades, los videojuegos llevan años explorando el rico universo de los mitos griegos y nórdicos. Analizamos cómo la cultura popular está devolviendo la mitología al primer plano.",
    body: [
      "Hay pocas dudas de que los videojuegos se han convertido en uno de los vehículos más eficaces para acercar la mitología clásica a las nuevas generaciones. Títulos como God of War, Hades, Assassin's Creed Odyssey o Immortals Fenyx Rising han demostrado que las historias de dioses y héroes de la Antigüedad tienen el mismo poder de fascinación hoy que hace tres mil años.",
      "El fenómeno empezó con la primera entrega de God of War, que llevó a Kratos —un espartano convertido en dios de la guerra— por un recorrido sangriento y visceral por el panteón griego. Pero fue la reinvención nórdica de la saga la que consiguió algo más difícil: convertir los mitos en el vehículo de una historia profundamente humana sobre la paternidad, la culpa y la redención.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. El caso de Hades, del estudio Supergiant Games, es igualmente notable. Al situar la acción en el inframundo griego y convertir a los dioses del Olimpo en personajes con los que el jugador interactúa constantemente, el juego logró que millones de personas aprendieran mitología sin darse cuenta.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Los expertos en historia antigua celebran esta tendencia y señalan que muchos jóvenes llegan a la universidad con un conocimiento sorprendentemente sólido de la mitología, adquirido en gran parte a través de los videojuegos.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. El futuro parece prometedor: varios estudios están desarrollando proyectos ambiciosos basados en mitología egipcia, mesopotámica y celta, lo que augura que esta fiebre mitológica en los videojuegos no ha hecho más que empezar.",
    ],
  },
  {
    slug: "exposicion-grecia-antigua-museo-prado",
    category: "Cultura",
    categoryColor: "bg-forest-100 text-forest-700 dark:bg-forest-900/40 dark:text-forest-300",
    imageEmoji: "🏺",
    imageGradient: "from-forest-400 via-emerald-600 to-teal-700",
    date: "2025-12-05",
    dateLabel: "5 de diciembre de 2025",
    title: "Nueva exposición sobre la Grecia Antigua llega al Museo del Prado",
    excerpt:
      "El Museo del Prado acoge una gran exposición temporal que recorre la civilización griega a través de más de doscientas piezas originales, muchas de ellas nunca expuestas en España.",
    body: [
      "El Museo Nacional del Prado ha inaugurado una de las exposiciones más esperadas de la temporada: «Grecia. El origen de los dioses», una ambiciosa muestra que recorre más de mil años de civilización griega a través de doscientas veintitrés piezas originales procedentes de los principales museos arqueológicos de Grecia, Italia, Francia y el Reino Unido.",
      "La exposición, organizada cronológicamente y dividida en ocho salas temáticas, arranca en la época micénica —cuna de los personajes de La Iliada y La Odisea— y llega hasta el período helenístico, cuando la cultura griega se extendió por buena parte del mundo conocido. Cada sala está acompañada de materiales audiovisuales que explican el contexto histórico y cultural de las piezas expuestas.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Entre las piezas más destacadas se encuentran varias cerámicas de figuras rojas del siglo V a.C. que ilustran escenas directamente extraídas de los mitos más famosos: el juicio de Paris, los trabajos de Heracles, el viaje de Odiseo por el mar. Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. La muestra ha sido especialmente diseñada para resultar accesible a todos los públicos, con una sección dedicada a los más pequeños en la que pueden participar en talleres interactivos y descubrir la mitología de una manera lúdica y participativa.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. La exposición puede visitarse hasta el próximo 15 de marzo y cuenta con visitas guiadas en español, inglés y francés. Una oportunidad única para acercarse a la civilización que, de una manera u otra, está en la raíz de todo lo que somos.",
    ],
  },
  {
    slug: "podcast-mitologia-para-familias",
    category: "Podcast",
    categoryColor: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    imageEmoji: "🎙️",
    imageGradient: "from-rose-400 via-pink-500 to-fuchsia-600",
    date: "2025-09-22",
    dateLabel: "22 de septiembre de 2025",
    title: "El podcast de mitología para familias supera el millón de escuchas",
    excerpt:
      "«Mitos en familia», el podcast que lleva la mitología griega y nórdica al formato audio para escuchar en casa o en el coche, ha superado el millón de reproducciones en menos de un año.",
    body: [
      "Hay historias que se cuentan mejor en voz alta. Y «Mitos en familia», el podcast creado por la periodista cultural Ana Silvestre, lleva más de un año demostrándolo. El programa, que nació como un proyecto modesto para entretener a los hijos de la propia Silvestre durante los viajes en coche, ha superado el millón de reproducciones y se ha convertido en uno de los podcasts educativos más populares de España.",
      "El formato es sencillo pero efectivo: cada episodio de entre quince y veinte minutos narra un mito griego o nórdico adaptado para que los niños a partir de cinco años puedan entenderlo y disfrutarlo. La narración incluye efectos de sonido, música ambiental y una pizca de humor que hace que los adultos también disfruten escuchándolo.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. El éxito del podcast ha sorprendido incluso a su propia creadora, que no esperaba que la propuesta fuera a calar tan hondo. «Me escriben padres que dicen que sus hijos de seis años saben perfectamente quiénes son las Moiras o qué significa la manzana de la discordia. Eso me parece una maravilla», declara Silvestre.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. El podcast ya cuenta con más de ochenta episodios disponibles de forma gratuita en todas las plataformas de audio y ha sido recomendado por varios colegios como complemento educativo.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Silvestre ha anunciado que en los próximos meses el podcast incorporará una temporada dedicada a la mitología egipcia, una de las más solicitadas por los oyentes. Una buena noticia para todos los que llevamos la historia en el corazón.",
    ],
  },
];

export function getNewsItem(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((item) => item.slug === slug);
}
