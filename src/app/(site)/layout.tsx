import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/ui";
import { getBlock } from "@/lib/content/queries";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [header, footer, theme] = await Promise.all([
    getBlock("site.header"),
    getBlock("site.footer"),
    getBlock("site.theme"),
  ]);

  return (
    <>
      <Header content={header} badges={{ light: theme.badgeLight, dark: theme.badgeDark }} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer content={footer} />
      <BackToTop />
    </>
  );
}
