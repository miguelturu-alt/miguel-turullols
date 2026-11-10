# content-pages Specification

## Purpose

Define the public inner pages: author, characters and news (list and detail). Baseline spec documenting existing behavior of `autor/page.tsx`, `personajes/page.tsx`, `noticias/page.tsx` and `noticias/[slug]/page.tsx`. Books are covered by `books-catalog`.

## Requirements

### Requirement: Back navigation
Every inner page SHALL offer a link back to its parent (the home port or the section index).

#### Scenario: Back from the news list
- **WHEN** the visitor presses the back link on `/noticias`
- **THEN** the browser navigates to `/#noticias`

### Requirement: Author page
`/autor` SHALL show the author's name, photo and rich-text biography.

#### Scenario: Author page renders
- **WHEN** a visitor opens `/autor`
- **THEN** the page shows the heading, photo and biography

### Requirement: Characters page
`/personajes` SHALL list all characters with emoji, name, role and trait tags, regardless of the home-page featured flag.

#### Scenario: Character without traits
- **WHEN** a character has no traits
- **THEN** its card renders without the trait list

### Requirement: News list
`/noticias` SHALL list the news items with image (when present), title, excerpt and date formatted in Spanish, each linking to `/noticias/<slug>`.

#### Scenario: Item without image
- **WHEN** a news item has no image
- **THEN** the card renders without an image

### Requirement: News detail
`/noticias/[slug]` SHALL show the news item in full, statically generated for every published item, with the item's title and excerpt as page title and description. A slug with no published item SHALL return 404.

#### Scenario: Unpublished or unknown item
- **WHEN** a visitor requests the slug of an unpublished or non-existent news item
- **THEN** the site responds with 404
