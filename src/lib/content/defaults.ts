import seed from "./seed-data.json";
import type { BlockMap } from "./types";

/* ═══════════════════════════════════════════════════════════════════════════
   Contenido inicial: es exactamente el que tenía la web antes de ser editable.
   Lo usan el seed y, como valor de reserva, las lecturas (si falta un bloque o
   un campo, se muestra esto en lugar de fallar).
   ═══════════════════════════════════════════════════════════════════════════ */

export const BLOCK_DEFAULTS: BlockMap = {
  "home.hero": {
    line1: "Miguel",
    line2: "Turullols",
    subtitle:
      "Aventuras, criaturas mitológicas, viajes imposibles, héroes despistados y monstruos enormes… Prepara tu espada y súbete a bordo.",
    cta1: "Conoce al autor",
    cta2: "Ver libros",
    ctaChapter: "Descargar capítulo gratis",
    ctaBuy: "Comprar en Amazon",
  },
  "home.map": {
    author: "El Autor",
    books: "Libros",
    characters: "Personajes",
    news: "Noticias",
    curiosities: "Curiosidades",
    contact: "Contacto",
    scrollHint: "↓ Desplázate para explorar el mapa",
  },
  "home.author": {
    title: "Sobre el autor",
    emoji: "🏛️",
    body: "<p>Periodista, padre y eterno enamorado de la Historia. <strong>Un narrador que acerca las grandes leyendas del mundo a los más pequeños.</strong> Desde las aventuras de Odiseo hasta los misterios de los dioses nórdicos, Miguel Turullols transforma los mitos en historias que atrapan, emocionan y despiertan la curiosidad de los jóvenes lectores.</p>",
    cta: "Ver Autor",
  },
  "home.books": {
    title: "📚 Libros",
    body: "<p>Las historias antiguas vuelven a cobrar vida para nuevas generaciones. Mitos y aventuras de Grecia, Roma y los grandes imperios del pasado, adaptados con todo el cariño del mundo para que los jóvenes lectores de hoy puedan vivirlos por primera vez… y los mayores volver a enamorarse de ellos.</p>",
    cta: "Ver libros",
  },
  "home.characters": {
    title: "🎭 Personajes",
    subtitle: "Los protagonistas del gran viaje de regreso a Ítaca",
    cta: "Ver personajes",
  },
  "home.news": {
    title: "📰 Noticias",
    body: "<p>El mundo de la mitología no descansa. Adaptaciones cinematográficas, novedades editoriales y las últimas noticias del universo mitológico que merecen ser contadas.</p>",
    cta: "Ver noticias",
  },
  "home.curiosities": {
    title: "✨ Curiosidades",
    greekSubtitle: "Maravillas del mundo clásico",
    norseSubtitle: "Secretos del norte que pocos conocen",
    greekLabel: "Curiosidad griega del día",
    norseLabel: "Curiosidad nórdica del día",
  },
  "home.contact": {
    title: "✉️ Contacto",
    downloadTitle: "Capítulo de prueba gratis",
    downloadSubtitle: "Descarga el primer capítulo",
    downloadButton: "Descargar PDF",
    pdfUrl: "/downloads/La Odisea - capítulo de prueba.pdf",
    submitLabel: "Enviar mensaje ✉️",
    successMessage: "¡Mensaje enviado!",
    formNotice:
      "El formulario de contacto abrirá muy pronto. Mientras tanto, las novedades se publican en la sección de noticias.",
  },
  "page.author": {
    title: "Sobre el autor",
    photo: "/images/Sobre el autor.png",
    photoAlt: "Miguel Turullols sonriendo con el Foro Romano y el Coliseo al fondo",
    body: [
      "<p>¡Hola! ¡Uy, qué vergüenza! Vienes a mi casa y yo con las ruinas romanas así de desorganizadas…</p>",
      "<p>Bueno, no pasa nada. Hay confianza, ¿no? Y si no, la desarrollamos ahora mismo. Te cuento, soy <strong>Miguel Turullols</strong>. Soy un ser milenario porque nací en el milenio pasado (1988). Quizá por eso me ha gustado la historia desde siempre.</p>",
      "<p>Sin embargo, soy periodista. ¿Por qué? Pues no lo sé ni yo. Supongo que porque me gusta escribir y comunicar y porque creo que el buen periodismo es contar historias del presente que vienen del ayer.</p>",
      "<p>En todo caso, la pasión por la Historia nunca me abandonó. Me acompañó en todos los lugares en los que he tenido la suerte de vivir, como Madrid, Irlanda, Nueva York o Croacia.</p>",
      "<p>Pero al final, quizá cansada de tanto seguirme, de vuelta en Pamplona me cogió de las manos, me miró a los ojos y me dijo: ¿quieres hacerme el favor de ponerte a escribir novelas infantiles históricas? Y claro, quién soy yo para decirle que no a la Historia. Historia con mayúsculas y con bastante mal genio por lo que parece…</p>",
      "<p>Podría ser que esta última parte no sea del todo cierta. Que esté algo adornada.</p>",
      "<p>La verdad verdadera de por qué escribo también es bonita. Soy padre de tres y, a la mayor, con sólo cuatro añitos, le contaba por las noches algunos episodios de la mitología clásica. ¡Y le encantaban! ¡Y a mí me encantaba que le encantaran!</p>",
      "<p>Y para regocijo de este <em>frikis maximus</em> de la historia, me pedía más historias como la del \"Caballo de madera\".</p>",
      "<p>Así que me puse manos a la obra y comencé a escribirle historias sobre mitología clásica. Ahora también he introducido mitología nórdica a solicitud de mi querida niña mandona.</p>",
      "<p>Y ella misma, entusiasmada por lo que le escribía, me animó a publicar lo que escribía. Que a veces es lo más difícil. Armarse de valor, enfrentar el síndrome del impostor, y compartir con todo el mundo lo que nace del interior de esa cabecita (o cabezón) llena de disparates, ilusión y pasión por la historia.</p>",
    ].join(""),
  },
  "page.books": {
    title: "📚 Libros",
    body: [
      "<h2>¡Bienvenido/a!</h2>",
      "<p>Te voy a contar un secreto. ¿Me lo guardas? Bien, aquí va:</p>",
      "<p>En lo más recóndito del disco duro de mi ordenador, bien escondido al fondo al fondo, detrás de un montón de cachivaches, archivos olvidados y probablemente cookies improcedentes… allí donde todavía nadie puede leerlo, hay escritas varias novelas aguardando a ver la luz. Todas de aventuras mitológicas porque como ya sabrás si has leído mi biografía, hago honor en todo su significado al término <em>friki de la historia</em>.</p>",
      "<p>De momento, me he armado de ilusión y de valor para compartir una que tiene un significado especial para mí: <strong>La Odisea. El gran viaje de Odiseo… y Mareticles.</strong></p>",
      "<p>Como ya te habrás dado cuenta, esta novela es una adaptación infantil de <em>La Odisea</em>, el clásico griego por antonomasia. ¡Eh, eh! ¡Espera! No te asustes todavía, no te vayas. Quédate conmigo un poco más. Que te voy a contar otro secreto.</p>",
      "<h3>¡La Odisea… es divertidísima!</h3>",
      "<p>Vale, quizá no le ayude ser un poema de casi 3.000 años… Pero las aventuras son súper emocionantes, los personajes fascinantes, Odiseo increíble… Y con el cariño añadido de un escritor que lo adapte al público infantil… ¡Le encantará a toda la familia!</p>",
      "<p>Además, esta Odisea es especial. Aquí Odiseo no está sólo. Porque la historia no fue bien narrada desde el principio. Hay un hecho de vital importancia que quedó olvidado para siempre y que yo he rescatado…</p>",
      "<p>Porque consultando a las fuentes clásicas de mi imaginación, resulta que a Odiseo le acompañó durante todo el viaje de regreso a casa una tal <strong>Mareticles</strong>, la mejor amiga de la infancia de Odiseo.</p>",
      "<p>Una amiga que, pocos conocen (pero este libro revela), acompañó al rey de Ítaca durante su larga travesía de regreso a casa. Los dos amigos forman un gran equipo capaz de superar todas las adversidades.</p>",
      "<ul><li><strong>Odiseo</strong> es prudente, bondadoso, inteligente y le apasiona aprender. Tanto es así que cuenta con la protección de la diosa <strong>Atenea</strong>, diosa de la Sabiduría, otra protagonista de esta aventura.</li><li><strong>Mareticles</strong> también es inteligente, además de valiente, graciosa y, a veces, un poco impulsiva.</li></ul>",
      "<p>Ambos forman el tándem ideal para derrotar al cíclope Polifemo, obtener la ayuda de la hechicera Circe, ir al mismísimo Hades a consultar al adivino Tiresias, escapar de los invencibles monstruos Escila y Caribdis, escuchar el hipnótico canto de las sirenas y, por supuesto, recuperar el trono de Ítaca y el amor de Penélope.</p>",
      "<p><strong>¿Estás listo para embarcarte en esta gran aventura junto a Odiseo y Mareticles? ¡Es muy fácil! Clica aquí para comprarlo desde Amazon, ¡y disfruta de un viaje inolvidable rumbo a Ítaca!</strong></p>",
    ].join(""),
    chooseTitle: "Elige tu mitología",
  },
  "page.characters": {
    title: "🎭 Personajes",
    subtitle: "Los protagonistas del gran viaje de regreso a Ítaca",
  },
  "page.news": {
    title: "📰 Noticias",
    subtitle: "Lo último del mundo de la mitología y las aventuras",
  },
  "site.header": {
    logo: "Miguel Turullols",
    navItems: [
      { label: "Autor", href: "/autor" },
      { label: "Libros", href: "/libros" },
      { label: "Personajes", href: "/personajes" },
      { label: "Noticias", href: "/noticias" },
    ],
  },
  "site.footer": {
    title: "Miguel Turullols",
    copyrightHolder: "Miguel Turullols",
    rights: "Todos los derechos reservados.",
    tagline: "Hecho con ❤️ para los jóvenes lectores con ganas de explorar mundos increíbles",
  },
  "site.theme": {
    mapLight: "/maps/greekMap.jpg",
    mapDark: "/maps/nordicMap.jpg",
    boatLight: "/images/greekBoat.png",
    boatDark: "/images/nordicBoat.png",
    markerLight: "/images/greekTempleMarker.png",
    markerDark: "/images/nordicTempleMarker.png",
    badgeLight: "/images/greekThemeBadge.png",
    badgeDark: "/images/nordicThemeBadge.png",
  },
};

/* ─────────────────────────── Colecciones ─────────────────────────── */

export const DEFAULT_MYTHOLOGIES = [
  {
    slug: "mitologia-griega",
    name: "Mitología Griega",
    emoji: "🏛️",
    status: "available" as const,
    badge: "🏛️ Mitología Griega",
    pageTitle: "Libros de Mitología Griega",
    pageSubtitle: "Selecciona un libro para conocer todos los detalles.",
    sortOrder: 0,
  },
  {
    slug: "mitologia-nordica",
    name: "Mitología Nórdica",
    emoji: "⚡",
    status: "coming_soon" as const,
    badge: "⚡ Mitología Nórdica",
    pageTitle: "Libros de Mitología Nórdica",
    pageSubtitle: "Selecciona un libro para conocer todos los detalles.",
    sortOrder: 1,
  },
  {
    slug: "mitologia-egipcia",
    name: "Mitología Egipcia",
    emoji: "𓂀",
    status: "coming_soon" as const,
    badge: "𓂀 Mitología Egipcia",
    pageTitle: "Libros de Mitología Egipcia",
    pageSubtitle: "Selecciona un libro para conocer todos los detalles.",
    sortOrder: 2,
  },
];

export const DEFAULT_BOOKS = [
  {
    mythologySlug: "mitologia-griega",
    title: "La Odisea y Mareticles",
    author: "Miguel Turullols",
    coverUrl: "https://m.media-amazon.com/images/I/61fQ3lGudaL._SL1499_.jpg",
    coverAlt: "Portada del libro La Odisea y Mareticles",
    badge: "🏛️ Mitología Griega",
    descriptionHtml: [
      "<p>Una aventura épica, divertida y llena de mitología… pensada para enganchar a los jóvenes lectores desde la primera página.</p>",
      "<p>¿Y si los niños pudieran descubrir <em>La Odisea</em> de una forma emocionante, accesible… y con bastante más humor del que Odiseo esperaba?</p>",
      "<p>Una adaptación para lectores de 8 a 12 años que transforma este gran clásico en una historia dinámica, cercana y llena de acción, respetando los episodios más importantes de la obra original, pero añadiendo ritmo, humor y un nuevo personaje inolvidable: <strong>Mareticles</strong>.</p>",
      "<p>Mareticles es una amiga de la infancia de Odiseo y una auténtica guerrera: valiente, ingeniosa y con un carácter imposible de domar.</p>",
      "<p><strong>Juntos vivirán todas las grandes aventuras de la Odisea:</strong></p>",
      "<ul><li>El enfrentamiento con el temible cíclope Polifemo (poco amigo de las visitas).</li><li>El peligro de las seductoras sirenas (mejor no escucharlas demasiado).</li><li>Los hechizos de la misteriosa Circe (que tiene sus propias ideas sobre la hospitalidad).</li><li>La extraña convivencia con la ninfa Calipso (que está un poco chiflada).</li><li>La rebelión de los nobles de su reino, la isla de Ítaca.</li></ul>",
      "<p>Los dioses del Olimpo estarán muy presentes, especialmente Atenea, que intentará guiar a los protagonistas… siempre que los demás dioses se lo permitan.</p>",
      "<p><strong>Una historia perfecta para:</strong></p>",
      "<ul><li>Descubrir la mitología griega de forma divertida.</li><li>Iniciarse en los grandes clásicos.</li><li>Fomentar el gusto por la lectura.</li><li>Disfrutar de aventuras llenas de acción y humor.</li></ul>",
      "<p>Ideal para niños y niñas de 8 a 12 años. Una adaptación fiel, fresca y actual que convierte <em>La Odisea</em> en una experiencia inolvidable para los lectores más jóvenes.</p>",
    ].join(""),
    amazonUrl: "https://www.amazon.es/dp/B0H2SBPTKS?ref=ppx_yo2ov_dt_b_fed_asin_title",
    chapterPdfUrl: "/downloads/La Odisea - capítulo de prueba.pdf",
    chapterPdfFilename: "La Odisea - capítulo de prueba.pdf",
    published: true,
    sortOrder: 0,
  },
];

export interface SeedCharacter {
  name: string;
  role: string;
  emoji: string;
  traits: string[];
  description: string;
  featuredOnHome: boolean;
}
export interface SeedNews {
  slug: string;
  title: string;
  category: string;
  color: string;
  date: string;
  excerpt: string;
  bodyHtml: string;
  emoji: string;
}
export interface SeedCuriosity {
  emoji: string;
  title: string;
  fact: string;
}

export const DEFAULT_CHARACTERS: SeedCharacter[] = seed.characters;
export const DEFAULT_NEWS: SeedNews[] = seed.news;
export const DEFAULT_CURIOSITIES: { greek: SeedCuriosity[]; norse: SeedCuriosity[] } = seed.curiosities;
