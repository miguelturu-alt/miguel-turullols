import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { listForAdmin, mythologyOptions } from "@/lib/content/admin-queries";
import { COLLECTION_MAP, type CollectionName } from "@/lib/content/fields";

// Dirección del panel (en español) → colección.
const ROUTES: Record<string, CollectionName> = {
  noticias: "news",
  libros: "books",
  mitologias: "mythologies",
  personajes: "characters",
  curiosidades: "curiosities",
};

export default async function CollectionPage({ params }: { params: Promise<{ coleccion: string }> }) {
  const { coleccion } = await params;
  const name = ROUTES[coleccion];
  if (!name) notFound();

  const def = COLLECTION_MAP[name];
  const [items, mythologies] = await Promise.all([
    listForAdmin(name),
    name === "books" ? mythologyOptions() : Promise.resolve([]),
  ]);

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h1 className="font-display text-3xl font-bold text-myth-700 dark:text-night-300">{def.label}</h1>
        <Link href={def.path} className="text-sm text-myth-600 dark:text-night-400 hover:underline">
          Ver en la web
        </Link>
      </div>
      <CollectionManager collection={name} items={items} externalOptions={{ mythologies }} />
    </div>
  );
}
