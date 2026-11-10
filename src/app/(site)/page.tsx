import { Hero } from "@/components/Hero";
import { ScrollMap } from "@/components/ScrollMap";
import { getBlock, getCharacters, getCuriosities } from "@/lib/content/queries";

export default async function Home() {
  const [hero, map, theme, author, books, characters, news, curiosities, contact, allCharacters, curiosityItems] =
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
    ]);

  return (
    <>
      <Hero content={hero} />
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
        }}
      />
    </>
  );
}
