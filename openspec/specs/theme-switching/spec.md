# theme-switching Specification

## Purpose

Define the light (Greek) / dark (Nordic) theme: how it is toggled, persisted and animated. Baseline spec documenting existing behavior (`ThemeContext.tsx`, `ThemeToggle.tsx`, `globals.css`).

## Requirements

### Requirement: Theme toggle
The system SHALL provide a toggle in the header, on desktop and mobile, that switches between the light theme (Greek) and the dark theme (Nordic) by toggling the `dark` class on the document root. The toggle SHALL show the theme badge image of the current theme and an accessible label naming the theme it will switch to.

#### Scenario: Switching to dark
- **WHEN** the visitor presses the toggle in light mode
- **THEN** the document root gets the `dark` class and the toggle label becomes "Cambiar a modo claro"

### Requirement: Theme persistence
The system SHALL store the chosen theme in `localStorage` under the key `theme` and SHALL restore it on the next visit, defaulting to light when nothing is stored. The system MUST NOT follow the operating system preference.

#### Scenario: Returning visitor
- **WHEN** a visitor who chose dark returns to the site
- **THEN** the dark theme is applied on load

### Requirement: Animated theme change
Where the View Transitions API is available, the system SHALL reveal the new theme with a 600 ms clip-path animation: dark reveals downward, light reveals upward. Otherwise the system SHALL switch theme instantly.

#### Scenario: Browser without View Transitions
- **WHEN** the visitor toggles the theme in a browser lacking `startViewTransition`
- **THEN** the theme changes immediately with no animation
