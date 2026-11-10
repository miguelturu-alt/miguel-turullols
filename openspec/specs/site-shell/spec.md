# site-shell Specification

## Purpose

Define the elements shared by every public page: header and navigation, footer, back-to-top button, skip link, global metadata and analytics. Baseline spec documenting existing behavior (`Header.tsx`, `Footer.tsx`, `BackToTop.tsx`, `src/app/layout.tsx`, `src/app/(site)/layout.tsx`).

## Requirements

### Requirement: Sticky header with navigation
The system SHALL show a sticky, blurred header (4 rem high) containing the logo link to `/`, the main navigation links and the theme toggle. Navigation items SHALL be hash links to the home ports.

#### Scenario: Navigating from an inner page
- **WHEN** a visitor on `/libros` presses a header link
- **THEN** the browser goes to the home page at the matching port

### Requirement: Mobile menu
Below the `md` breakpoint the system SHALL replace the inline navigation with a toggle button (`aria-expanded`, `aria-controls`) that opens a collapsing menu. Menu links SHALL be unfocusable while the menu is closed and SHALL close the menu when pressed.

#### Scenario: Selecting a link on mobile
- **WHEN** the visitor opens the menu and presses a link
- **THEN** the menu closes and the page navigates to the target

### Requirement: Footer
The system SHALL show a footer with title, current year, copyright holder, rights text and tagline, plus a discreet "Acceso" link to `/admin` that is not prefetched and is marked `nofollow`.

#### Scenario: Year is current
- **WHEN** the footer renders
- **THEN** the copyright year equals the current year

### Requirement: Back-to-top button
The system SHALL show a floating button after the page has scrolled more than 400 px, scrolling smoothly to the top when pressed. While hidden it SHALL be removed from tab order and from the accessibility tree.

#### Scenario: Near the top
- **WHEN** the page is scrolled 400 px or less
- **THEN** the button is invisible, non-interactive and not focusable

### Requirement: Skip link
The system SHALL provide a "skip to main content" link as the first focusable element, targeting `#main-content`.

#### Scenario: Keyboard user
- **WHEN** a keyboard user presses Tab on page load and then Enter
- **THEN** focus moves to the main content

### Requirement: Global metadata and analytics
The system SHALL set the document language to Spanish, default title, description, keywords, author and Open Graph data, load the Quicksand and Fredoka fonts, and include Vercel Analytics on all pages.

#### Scenario: Shared defaults
- **WHEN** a page does not define its own metadata
- **THEN** it inherits the site-wide title and description
