# home-page Specification

## Purpose

Define the structure of the home page: a hero followed by the ScrollMap and the content of each of its six cards. Baseline spec documenting existing behavior (`src/app/(site)/page.tsx`, `Hero.tsx`, `ScrollMapCards.tsx`).

## Requirements

### Requirement: Hero section
The home page SHALL start with a full-screen hero (`id="inicio"`) showing title, subtitle and two call-to-action links that jump to `#sobre-el-autor` and `#libros`. A scroll indicator SHALL fade out once the visitor starts scrolling.

#### Scenario: Primary call to action
- **WHEN** the visitor presses the first call to action
- **THEN** the page navigates to the author port of the ScrollMap

### Requirement: Map port cards
The home page SHALL render, inside the ScrollMap, one card per port: author, books, characters, news, curiosities and contact. The author, books, characters and news cards SHALL link to `/autor`, `/libros`, `/personajes` and `/noticias`.

#### Scenario: Card links to its full page
- **WHEN** the visitor presses the "more" link on the characters card
- **THEN** the browser navigates to `/personajes`

### Requirement: Featured characters and curiosities
The characters card SHALL show only characters flagged as featured on the home page. The curiosities card SHALL list the curiosities, each with its theme (Greek or Nordic), emoji, title and fact.

#### Scenario: Character not featured
- **WHEN** a character is not flagged as featured
- **THEN** it does not appear on the home characters card but still appears on `/personajes`

### Requirement: Chapter download from the books card
The books card SHALL offer a link to download the sample chapter PDF.

#### Scenario: Download link
- **WHEN** the visitor presses the download link on the books card
- **THEN** the sample chapter PDF is downloaded

### Requirement: Contact card
The contact card SHALL present the contact form and the author's contact details (email address, location).

#### Scenario: Reaching contact
- **WHEN** the visitor navigates to the contact port
- **THEN** the contact card with the form is displayed
