# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, all confirmed by the owner:
- **Children readers (8-12):** explore the interactive map, characters and curiosities.
- **Parents:** look for mythology books for their children and decide whether to buy (Amazon link) or download the free sample chapter.
- **Teachers and librarians:** look for classroom or library material and may invite the author to events.
- **Press and event organizers:** look for author information, news and contact.

## Product Purpose

Website of Miguel Turullols, author of mythology books for children. It presents his books, the author, the mythologies and characters he adapts, curiosities and news. Success is selling books and making the author known.

## Positioning

Rigorous mythology for children: faithful adaptations of the original myths for young readers (for example, a faithful, fresh adaptation of *La Odisea* for ages 8-12 that keeps the key episodes and adds a new character, Mareticles). The site itself is navigated as a voyage on an interactive map.

## Operating Context

- All content (text and images) is edited from the site itself by a single superadmin (Neon Postgres + Vercel Blob); the owner is not a developer.
- The site belongs to the author; the owner's approval is needed for paid decisions such as the custom domain.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, Tailwind 3, framer-motion.
- Home is an interactive ScrollMap with 6 fixed sections/ports; content is editable, structure is not.
- Public pages: home, /autor, /libros, /personajes, /noticias.
- Sample chapter download (*La Odisea*) is live; the contact/chapter forms (Resend + hCaptcha) are built but gated behind a flag until a custom domain exists.
- Undecided: custom domain.

## Brand Commitments

- Language: Spanish.
- Author name: Miguel Turullols.

## Evidence on Hand

- Real book content and cover for *La Odisea* with an Amazon purchase link.
- Sample chapter PDF at `public/downloads/La Odisea - capítulo de prueba.pdf`.
- No testimonials, sales figures or press quotes are on hand; do not fabricate them.

## Product Principles

- Fidelity to the original myths comes first; the playful tone serves the story, not the reverse.
- One site, several audiences: children can explore freely, adults can find what they need (buy, download, contact) without effort.
- The author's work is the hero; the interface carries the voyage but does not compete with the books.
- The owner must be able to maintain everything without a developer.
