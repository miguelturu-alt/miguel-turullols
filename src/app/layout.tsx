import type { Metadata } from "next";
import { Quicksand, Fredoka } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/ui";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Miguel Turullols — Aventuras de Mitología para Jóvenes Lectores",
  description:
    "Historias llenas de aventuras, criaturas mitológicas, viajes imposibles y héroes despistados. La Odisea y Mareticles, adaptación infantil del clásico griego por Miguel Turullols.",
  keywords: [
    "La Odisea y Mareticles",
    "mitología griega para niños",
    "libros infantiles aventuras",
    "Miguel Turullols",
    "Odiseo niños",
    "adaptación infantil Odisea",
  ],
  authors: [{ name: "Miguel Turullols" }],
  openGraph: {
    title: "Miguel Turullols — Aventuras de Mitología para Jóvenes Lectores",
    description:
      "Historias llenas de aventuras, criaturas mitológicas y héroes despistados. ¡La aventura acaba de empezar!",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${quicksand.variable} ${fredoka.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Saltar al contenido principal
          </a>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <BackToTop />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
