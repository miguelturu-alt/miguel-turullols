import Link from "next/link";
import { EditButton } from "@/components/admin/EditButton";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge, BookGrid, type BookData } from "@/components/ui";
import { ChapterDownloadButton } from "@/components/ChapterDownloadButton";
import { RichText } from "@/components/RichText";
import { getBooks, getMythologies, getMythologyBySlug } from "@/lib/content/queries";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const mythologies = await getMythologies();
  return mythologies.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mythology = await getMythologyBySlug(slug);
  if (!mythology) return {};
  return {
    title: `${mythology.name} — Libros | Miguel Turullols`,
    description: mythology.pageSubtitle || `Libros de ${mythology.name} de Miguel Turullols.`,
  };
}

export default async function MitologiaPage({ params }: Props) {
  const { slug } = await params;
  const mythology = await getMythologyBySlug(slug);
  if (!mythology) notFound();

  const rows = await getBooks(mythology.id);
  const books: BookData[] = rows.map((b) => ({
    id: String(b.id),
    title: b.title,
    author: b.author,
    imageSrc: b.coverUrl,
    imageAlt: b.coverAlt || `Portada del libro ${b.title}`,
    badge: b.badge,
    amazonUrl: b.amazonUrl || undefined,
    downloadButton: b.chapterPdfUrl ? (
      <ChapterDownloadButton
        pdfUrl={b.chapterPdfUrl}
        filename={b.chapterPdfFilename || `${b.title}.pdf`}
      />
    ) : undefined,
    description: <RichText html={b.descriptionHtml} />,
  }));

  return (
    <div
      className="relative min-h-screen bg-parchment-50 dark:bg-night-950 pt-6 md:pt-28 pb-32 px-4
        transition-colors duration-300"
    >
      <EditButton
        title="Esta mitología y sus libros"
        sections={[{ label: "Mitología", kind: "item", collection: "mythologies", id: mythology.id }, { label: "Libros", kind: "collection", name: "books" }]}
        className="absolute top-4 md:top-24 right-4"
      />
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
          {mythology.badge && <Badge className="mb-4">{mythology.badge}</Badge>}
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-myth-700 dark:text-night-300">
            {mythology.pageTitle || mythology.name}
          </h1>
          {mythology.pageSubtitle && (
            <p className="mt-3 text-parchment-700 dark:text-night-400 text-base">
              {mythology.pageSubtitle}
            </p>
          )}
        </div>

        {/* Book grid */}
        {books.length > 0 ? (
          <BookGrid books={books} />
        ) : (
          <p className="text-parchment-700 dark:text-night-300">Pronto habrá libros en esta sección.</p>
        )}
      </div>
    </div>
  );
}
