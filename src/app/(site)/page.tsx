import { Hero } from "@/components/Hero";
import { ScrollMap } from "@/components/ScrollMap";
import { getBlock, getBooks, getCharacters, getCuriosities, getMythologies } from "@/lib/content/queries";

export default async function Home() {
  const [hero, map, theme, author, books, characters, news, curiosities, contact, allCharacters, curiosityItems, allBooks] =
    await Promise.all([
      getBlock("home.hero"),
      getBlock("home.map"),
      getBlock("site.theme"),
      getBlock("home.author"),
      getBlock("home.books"),
      getBlock("home.characters"),
      getBlock("home.news"),
      getBlock("home.curiosities"),
      getBlock("home.contact"),
      getCharacters(),
      getCuriosities(),
      getMythologies().then(async (ms) => (await Promise.all(ms.map((m) => getBooks(m.id)))).flat()),
    ]);

  // Libro destacado en la portada: el primero publicado que tenga portada.
  const featured = allBooks.find((b) => b.coverUrl);
  const heroBook = featured
    ? { title: featured.title, coverUrl: featured.coverUrl, coverAlt: featured.coverAlt, amazonUrl: featured.amazonUrl }
    : null;

  return (
    <>
      <Hero content={hero} book={heroBook} chapterUrl={contact.pdfUrl} />
      <ScrollMap
        content={{
          map,
          theme,
          author,
          books,
          characters,
          featuredCharacters: allCharacters
            .filter((c) => c.featuredOnHome)
            .map(({ id, name, role, emoji, traits }) => ({ id, name, role, emoji, traits })),
          news,
          curiosities,
          curiosityItems: curiosityItems.map(({ id, theme, emoji, title, fact }) => ({ id, theme, emoji, title, fact })),
          contact,
          chapterCta: hero.ctaChapter,
        }}
      />
    </>
  );
}
