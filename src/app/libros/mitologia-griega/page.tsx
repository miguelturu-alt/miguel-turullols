import Link from "next/link";
import type { Metadata } from "next";
import { Badge, BookGrid, type BookData } from "@/components/ui";
import { ChapterDownloadButton } from "@/components/ChapterDownloadButton";

export const metadata: Metadata = {
  title: "Mitología Griega — Libros | Miguel Turullols",
  description:
    "Libros de mitología griega para jóvenes lectores de Miguel Turullols. La Odisea y Mareticles: una adaptación infantil del clásico griego.",
};

const description = (
  <div className="space-y-3">
    <p>
      Una aventura épica, divertida y llena de mitología… pensada para enganchar a los jóvenes
      lectores desde la primera página.
    </p>
    <p>
      ¿Y si los niños pudieran descubrir <em>La Odisea</em> de una forma emocionante, accesible… y
      con bastante más humor del que Odiseo esperaba?
    </p>
    <p>
      Una adaptación para lectores de 8 a 12 años que transforma este gran clásico en una historia
      dinámica, cercana y llena de acción, respetando los episodios más importantes de la obra
      original, pero añadiendo ritmo, humor y un nuevo personaje inolvidable:{" "}
      <strong>Mareticles</strong>.
    </p>
    <p>
      Mareticles es una amiga de la infancia de Odiseo y una auténtica guerrera: valiente, ingeniosa
      y con un carácter imposible de domar.
    </p>
    <p className="font-semibold text-myth-700 dark:text-night-300">
      Juntos vivirán todas las grandes aventuras de la Odisea:
    </p>
    <ul className="list-disc list-inside space-y-1 pl-1">
      <li>El enfrentamiento con el temible cíclope Polifemo (poco amigo de las visitas).</li>
      <li>El peligro de las seductoras sirenas (mejor no escucharlas demasiado).</li>
      <li>Los hechizos de la misteriosa Circe (que tiene sus propias ideas sobre la hospitalidad).</li>
      <li>La extraña convivencia con la ninfa Calipso (que está un poco chiflada).</li>
      <li>La rebelión de los nobles de su reino, la isla de Ítaca.</li>
    </ul>
    <p>
      Los dioses del Olimpo estarán muy presentes, especialmente Atenea, que intentará guiar a los
      protagonistas… siempre que los demás dioses se lo permitan.
    </p>
    <p className="font-semibold text-myth-700 dark:text-night-300">Una historia perfecta para:</p>
    <ul className="list-disc list-inside space-y-1 pl-1">
      <li>Descubrir la mitología griega de forma divertida.</li>
      <li>Iniciarse en los grandes clásicos.</li>
      <li>Fomentar el gusto por la lectura.</li>
      <li>Disfrutar de aventuras llenas de acción y humor.</li>
    </ul>
    <p>
      Ideal para niños y niñas de 8 a 12 años. Una adaptación fiel, fresca y actual que convierte{" "}
      <em>La Odisea</em> en una experiencia inolvidable para los lectores más jóvenes.
    </p>
  </div>
);

const BOOKS: BookData[] = [
  {
    id: "odisea-mareticles",
    title: "La Odisea y Mareticles",
    author: "Miguel Turullols",
    imageSrc: "https://m.media-amazon.com/images/I/61fQ3lGudaL._SL1499_.jpg",
    imageAlt: "Portada del libro La Odisea y Mareticles",
    badge: "🏛️ Mitología Griega",
    amazonUrl: "https://www.amazon.es/dp/B0H2SBPTKS?ref=ppx_yo2ov_dt_b_fed_asin_title",
    downloadButton: <ChapterDownloadButton />,
    description,
  },
];

export default function MitologiaGriegaPage() {
  return (
    <div
      className="min-h-screen bg-parchment-50 dark:bg-night-950 pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Back link */}
        <Link
          href="/libros"
          className="inline-flex items-center gap-2 text-sm font-medium
            text-myth-600 dark:text-night-400
            hover:text-myth-800 dark:hover:text-night-200
            transition-colors mb-12"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Volver a Libros
        </Link>

        {/* Heading */}
        <div className="mb-12">
          <Badge className="mb-4">🏛️ Mitología Griega</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-myth-700 dark:text-night-300">
            Libros de Mitología Griega
          </h1>
          <p className="mt-3 text-parchment-700 dark:text-night-400 text-base">
            Selecciona un libro para conocer todos los detalles.
          </p>
        </div>

        {/* Book grid */}
        <BookGrid books={BOOKS} />
      </div>
    </div>
  );
}
