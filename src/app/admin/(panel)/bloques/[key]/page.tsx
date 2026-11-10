import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockForm } from "@/components/admin/BlockForm";
import { getBlockForAdmin } from "@/lib/content/admin-queries";
import { BLOCK_MAP } from "@/lib/content/fields";
import type { BlockKey } from "@/lib/content/types";

export default async function BlockPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const def = BLOCK_MAP[key];
  if (!def) notFound();

  const data = await getBlockForAdmin(key as BlockKey);

  return (
    <div className="max-w-3xl">
      <Link href="/admin/bloques" className="text-sm text-myth-600 dark:text-night-400 hover:underline">
        ← Textos e imágenes
      </Link>
      <h1 className="font-display text-3xl font-bold text-myth-700 dark:text-night-300 mt-3 mb-6">{def.label}</h1>
      <div className="p-6 rounded-2xl bg-white dark:bg-night-900 ring-1 ring-parchment-200 dark:ring-night-700">
        <BlockForm blockKey={key} initial={data as Record<string, unknown>} />
      </div>
    </div>
  );
}
