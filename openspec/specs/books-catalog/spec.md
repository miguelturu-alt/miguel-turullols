# books-catalog Specification

## Purpose

Define the public book browsing flow: the mythology selector at `/libros`, the book grid per mythology at `/libros/[slug]` and the book detail modal. Baseline spec documenting existing behavior (`libros/page.tsx`, `libros/[slug]/page.tsx`, `ui/BookGrid.tsx`, `ui/BookCard.tsx`, `ui/BookModal.tsx`).

## Requirements

### Requirement: Mythology selector
`/libros` SHALL show an introduction and one button per mythology. A mythology marked available SHALL link to `/libros/<slug>`; any other SHALL render as a disabled "Próximamente" button.

#### Scenario: Available mythology
- **WHEN** the visitor presses the Greek mythology button
- **THEN** the browser navigates to `/libros/mitologia-griega`

#### Scenario: Upcoming mythology
- **WHEN** a mythology is not available
- **THEN** its button is disabled, marked `aria-disabled` and labelled "Próximamente"

### Requirement: Mythology page
`/libros/[slug]` SHALL show the mythology's title, subtitle and badge, and a grid of its books (2, 3 or 4 columns by breakpoint). When the mythology has no books it SHALL show a "coming soon" message. A slug that matches no mythology SHALL return 404. Pages SHALL be statically generated for every mythology and set a per-mythology title and description.

#### Scenario: Unknown slug
- **WHEN** a visitor requests `/libros/does-not-exist`
- **THEN** the site responds with 404

#### Scenario: Mythology without books
- **WHEN** the mythology has no books
- **THEN** the page shows "Pronto habrá libros en esta sección."

### Requirement: Book detail modal
Pressing a book cover SHALL open a modal with the cover, title, author, badge and description, a "Comprar en Amazon" button when the book has a purchase URL, and the chapter download button when the book has a sample PDF. The modal SHALL be a centered dialog with a spring animation on desktop and a draggable bottom sheet on mobile (below 640 px) that closes on a sufficient downward drag. It SHALL lock body scroll, move focus into the panel and close on Escape or the close button.

#### Scenario: Open and close
- **WHEN** the visitor opens a book and presses Escape
- **THEN** the modal closes and body scrolling is restored

#### Scenario: Book without purchase URL
- **WHEN** a book has no purchase URL
- **THEN** the modal shows no purchase button

### Requirement: Cover lightbox
The modal SHALL let the visitor enlarge the cover in a lightbox. Escape SHALL close the lightbox first and only then the modal.

#### Scenario: Escape with lightbox open
- **WHEN** the lightbox is open and the visitor presses Escape
- **THEN** only the lightbox closes and the modal stays open
