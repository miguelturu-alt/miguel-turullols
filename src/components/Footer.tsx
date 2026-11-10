import type { BlockMap } from "@/lib/content/types";
import { EditButton } from "@/components/admin/EditButton";

export function Footer({ content }: { content: BlockMap["site.footer"] }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative py-12 px-4
        bg-parchment-100 dark:bg-night-900
        border-t border-parchment-200 dark:border-night-700
        transition-colors duration-300"
      role="contentinfo"
    >
      <EditButton title="Pie de página" sections={[{ label: "Pie", kind: "block", key: "site.footer" }]} className="absolute top-3 right-3" />
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-display text-xl font-bold text-myth-600 dark:text-night-300 mb-2">
          {content.title}
        </p>
        <p className="text-sm text-parchment-700 dark:text-night-300">
          © {currentYear} {content.copyrightHolder}. {content.rights}
        </p>
        <p className="mt-2 text-xs text-parchment-700 dark:text-night-400">{content.tagline}</p>
      </div>
    </footer>
  );
}
