# scrollmap-navigation Specification

## Purpose

Define the ScrollMap, the home page's main navigation: an illustrated map with six ports, a traveling boat and one detail card per port. Scroll gestures are hijacked into discrete port-to-port hops while a card is open. Baseline spec documenting existing behavior (`src/components/ScrollMap.tsx`).

## Requirements

### Requirement: Fixed port sequence
The system SHALL present six ports in this fixed order: author (`sobre-el-autor`), books (`libros`), characters (`personajes`), news (`noticias`), curiosities (`curiosidades`), contact (`contacto`). Each port SHALL have a scroll anchor whose `id` is the port id, so that hash links from the header and hero reach it.

#### Scenario: Hash link to a port
- **WHEN** a visitor follows a link such as `/#libros`
- **THEN** the page scrolls to the books anchor and the map rests on the books port

### Requirement: Active port follows scroll position
The system SHALL treat the anchor closest to the header line as the active port, and SHALL treat the map as "before the first port" when the first anchor is more than half a section below that line.

#### Scenario: Scrolling above the first port
- **WHEN** the page is scrolled so the first anchor is more than half a section below the header
- **THEN** no port is active, the boat sits at the start of the path and no card is shown

### Requirement: Boat travel along the path
The system SHALL animate a boat along an SVG path with exponential easing toward the active port, SHALL draw the path progressively up to the boat, and SHALL flip the boat to face its direction of travel. Boat and marker sizes SHALL be larger below 768 px of viewport width.

#### Scenario: Boat reaches a port
- **WHEN** the boat is within a small tolerance of the active port's position along the path
- **THEN** the port is considered "arrived" and its marker shows the glow effect

### Requirement: Sequenced hop (fade-out, travel, fade-in)
When a hop starts, the system SHALL first fade out the current card, SHALL send the boat only after that fade completes (immediately if no card was visible), and SHALL fade in the destination card only once the boat has docked. No card SHALL be visible while the boat travels. Hops SHALL be locked while one is in flight, with a safety release after 2.6 s so the map never stays locked.

#### Scenario: Hop between two ports
- **WHEN** the visitor navigates from the books port to the characters port
- **THEN** the books card fades out, then the boat travels, then the characters card fades in

#### Scenario: Navigation during a hop
- **WHEN** another navigation is requested while a hop is in flight
- **THEN** the request is ignored

### Requirement: Scroll hijack with inner-scroll priority
While a port's card is open, the system SHALL convert wheel and touch gestures into a hop to the adjacent port only after the card's own vertical scroll has reached its top (for upward gestures) or bottom (for downward gestures). A wheel hop SHALL require accumulated delta of at least 60; a touch hop SHALL require a swipe of at least 50 px. Gestures during a hop SHALL be swallowed.

#### Scenario: Card content still scrollable
- **WHEN** the visitor scrolls down on a card that has more content below
- **THEN** the card scrolls and no hop occurs

#### Scenario: Card scrolled to its bottom
- **WHEN** the visitor keeps scrolling down at the bottom of a card and a next port exists
- **THEN** the accumulated delta commits a hop to the next port

#### Scenario: Gesture at either end of the map
- **WHEN** the visitor scrolls past the first port upwards or the last port downwards
- **THEN** the gesture is not hijacked and the page scrolls normally

#### Scenario: No card open
- **WHEN** no card is displayed or the card was closed
- **THEN** wheel and touch gestures scroll the page freely

### Requirement: Closing and reopening a card
The system SHALL offer a close button on every open card that frees the page and map underneath, and SHALL then show a "view detail" button to reopen the card of the active port. Changing the active port SHALL reopen its card automatically.

#### Scenario: Close then reopen
- **WHEN** the visitor closes a card and then presses the "view detail" button
- **THEN** the card of the active port is displayed again

### Requirement: Alternative navigation controls
The system SHALL let visitors reach any port by clicking or pressing Enter/Space on its map marker, by clicking a progress dot, by the previous/next port buttons (shown while a card is open) and the up/down cues, and by the arrow keys. Arrow keys SHALL be ignored while an `input`, `textarea`, `select` or content-editable element has focus.

#### Scenario: Keyboard navigation
- **WHEN** a port is active and the visitor presses ArrowDown or ArrowRight
- **THEN** the map hops to the next port, unless it is already the last one

#### Scenario: Typing in a form
- **WHEN** focus is inside the contact form and the visitor presses an arrow key
- **THEN** the map does not navigate

### Requirement: Map visuals and accessibility
The system SHALL render day and night map backgrounds with a parallax offset tied to scroll progress, cross-fading with the theme, and SHALL show theme-specific port markers and boat. Port markers SHALL be keyboard-focusable buttons labelled "Navegar hasta <port>"; each card SHALL be a labelled region. Scroll-snap SHALL be enabled on the document only while the map is mounted.

#### Scenario: Theme change on the map
- **WHEN** the theme switches between light and dark
- **THEN** the map background, markers and boat swap to the matching theme assets
