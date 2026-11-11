---
name: Miguel Turullols
description: A warm, adventurous children's-mythology site where day is Ancient Greece and night is Scandinavia, navigated as a voyage across an illustrated map.
colors:
  parchment-cream: "#FFFDF7"
  parchment-soft: "#FFF9E6"
  parchment-gold: "#FFC933"
  parchment-ink: "#5C4200"
  myth-terracotta: "#A83E15"
  myth-terracotta-deep: "#83300F"
  myth-ember: "#E06030"
  myth-peach: "#FFE0CC"
  azure-aegean: "#3D6AFF"
  azure-aegean-deep: "#1A4FFF"
  azure-ink: "#0039E6"
  night-void: "#0B0618"
  night-deep: "#140D2E"
  night-indigo: "#1E1145"
  night-violet: "#7C3AED"
  night-lavender: "#A78BFA"
  night-mist: "#C4B5FD"
  forest-green: "#10B981"
  sky-day: "#87CEEB"
  text-day: "rgb(45 30 15)"
  text-night: "rgb(235 230 255)"
typography:
  display:
    fontFamily: "Fredoka, Quicksand, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Fredoka, Quicksand, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Fredoka, Quicksand, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Quicksand, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Quicksand, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "12px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
components:
  button-primary:
    backgroundColor: "{colors.azure-aegean-deep}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.azure-ink}"
  button-primary-night:
    backgroundColor: "{colors.night-violet}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-map-cta:
    backgroundColor: "{colors.myth-terracotta-deep}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  badge:
    backgroundColor: "{colors.myth-peach}"
    textColor: "{colors.myth-terracotta}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
---

# Design System: Miguel Turullols

## Overview

**Creative North Star: "One Map, Two Worlds"**

The site is a voyage. By day the map is Ancient Greece: Aegean blues, sun-warmed parchment and terracotta. By night it becomes Scandinavia: deep indigo skies, violet and lavender, with the same map, the same boat and the same ports. The theme switch is not a color inversion but a change of mythology. Each world has its own boat, port marker and theme badge illustration, and the visitor is the crew.

The mood is warm, playful and adventurous, with an epic undertone that stays kind. It speaks to children first and to the adults who buy and recommend the books. Rounded forms, friendly type and drifting clouds and twinkling stars carry the playfulness; the myth-world weight comes from the illustrated map art, the parchment and night palettes, and the content itself. The interface stays modest so the books and the voyage lead. Components are meant to feel illustrated and handmade, borrowing character from the painted map assets rather than from flat, generic UI.

**Key Characteristics:**
- Two complete themes tied to two mythologies (Greek day, Nordic night), switched with a view-transition.
- A navigation model built around an illustrated map, a boat and ports rather than a page list.
- Soft, rounded, friendly geometry throughout; large radii and gentle elevation.
- Content is user-edited, so rich text and images must hold up in both themes.

## Colors

Two palettes share one role structure. Day is warm and sunlit; night is cool, indigo and violet. Both are driven by CSS variables (`--color-bg`, `--color-text`, `--color-accent`, `--color-surface`, `--color-border`) switched by the `.dark` class.

### Primary
- **Aegean Azure** (#3D6AFF, hover #1A4FFF, text #0039E6): the day-theme action color. Primary buttons, the logo and the hero title.
- **Myth Terracotta** (#A83E15, deep #83300F, ember #E06030): the day-theme accent for the map. Card headings, map CTAs, rich-text links, badges and the scrollbar thumb (ember).
- **Night Violet** (#7C3AED, lavender #A78BFA, mist #C4B5FD): the night-theme counterpart. Buttons, headings, links and focus.

### Secondary
- **Parchment Gold** (#FFC933, with ink #5C4200): warm highlights and dark-on-light body copy on cream surfaces.
- **Forest Green** (#10B981): news-category accent and occasional positive tone.

### Neutral
- **Parchment Cream** (#FFFDF7) and **Parchment Soft** (#FFF9E6): day page and alternate backgrounds.
- **Night Void** (#0B0618), **Night Deep** (#140D2E), **Night Indigo** (#1E1145): night page, alternate and surface backgrounds.
- **Day Ink** (rgb 45 30 15) and **Night Mist Text** (rgb 235 230 255): body text per theme.
- **Sky Day** (#87CEEB): the hero sky gradient top in the day theme.

News categories also use a fixed palette (amber, blue, purple, forest, rose) for badges and image gradients.

### Named Rules
**The Two-Mythologies Rule.** Every color decision is made twice: a Greek-day value and a Nordic-night value. Never ship a surface that only works in one theme.
**The Accent-Per-World Rule.** Azure is the day action color, terracotta is the day map accent, violet is the night action color. Do not mix Azure into the night theme or violet into the day theme.

## Typography

**Display Font:** Fredoka (with Quicksand, system-ui fallback)
**Body Font:** Quicksand (with system-ui, sans-serif)

**Character:** Fredoka is rounded and bouncy, made for headings that feel like a storybook cover; Quicksand is a soft geometric sans that stays easy for children and adults to read at length. Together they signal "children's book" without becoming childish for parents.

### Hierarchy
- **Display** (700, clamp 2.25rem to 6rem, 1.1): hero title only, with a soft drop shadow.
- **Headline** (700, 1.5rem to 1.875rem, 1.25): map card and page section titles, in terracotta (day) or lavender (night).
- **Title** (600, 1.25rem, 1.3): book titles, rich-text subheadings.
- **Body** (400, 18px desktop and 16px mobile, 1.7): reading text; keep lines to roughly 65 to 75 characters.
- **Label** (600, 0.75rem to 0.875rem): buttons, badges, navigation items.

### Named Rules
**The Storybook Headline Rule.** Headings are always Fredoka; running text is always Quicksand. No third family.

## Layout

A centered container up to `max-w-6xl` with 16/24/32px gutters at the three breakpoints. The home page is a single scroll-hijacked journey: a hero followed by six map ports, each about one viewport tall with soft `proximity` snap, and the footer. Inner pages (`/autor`, `/libros`, `/personajes`, `/noticias`) use the same container and a normal scroll. Body text drops from 18px to 16px under 768px, and map markers, labels and the boat scale up under 768px for tap targets. A sticky 64px header with a blurred translucent background stays on top.

## Elevation & Depth

Hybrid. Surfaces rest flat or with a small shadow (`shadow-sm` to `shadow-md`) and rise on interaction (`hover:shadow-lg` / `shadow-xl`, with a small lift of 2px to 6px). Map cards sit on a light veil (10px backdrop blur plus a 50–55% tint) so the illustrated map stays visible, softly out of focus, behind the text. Depth in the hero is atmospheric: drifting clouds by day, twinkling stars by night.

### Shadow Vocabulary
- **Resting** (`shadow-sm`): primary buttons.
- **Raised** (`shadow-md` / `shadow-lg`): CTAs, round map controls, book covers.
- **Hover lift** (`shadow-xl`, with `-translate-y-0.5` or `-translate-y-1.5`): cards and CTAs on hover.
- **Map veil** (`backdrop-filter: blur(10px) saturate(1.15)` + parchment-cream at 50% by day, night-deep at 55% by night): the layer behind each port's card. The blur and tint are the open/close transition: they ramp in on docking (about 520ms) and out before the boat departs (300ms), with the text entering about 140ms after the veil. No ancestor of the veil may have opacity below 1, or the browser drops the blur during the fade.

### Named Rules
**The Glass-Over-Map Rule.** Panels over the map are translucent and blurred; never an opaque slab that hides the voyage. Keep body text at AA against the darkest point of the blurred map (currently about 6.4:1 by day).

## Shapes

Generous, friendly rounding. Buttons and inputs use 12px (`rounded-xl`), cards and book covers 16px (`rounded-2xl`), and calls to action and badges are full pills (9999px). Round map controls are circles. The focus ring is a 3px accent outline with a 2px offset. Borders are thin and warm (parchment, day) or violet-tinted (night). Illustrated map assets and character emoji supply the non-geometric shapes.

## Components

### Buttons
- **Shape:** soft rounded rectangle (12px) with 12px/24px padding at medium size; map CTAs are pills.
- **Primary:** Deep Aegean Azure (#1A4FFF, 5.9:1 with white) by day; Night Violet (#7C3AED) by night. Hover darkens one step and deepens the shadow; press scales to 0.98. Azure #3D6AFF is too light for white text (4.46:1).
- **Secondary:** 2px azure outline (night: lavender) with a faint tint on hover.
- **Map CTA:** pill in Deep Terracotta by day, indigo/violet by night, with a trailing arrow.
- **Disabled:** parchment tint, reduced opacity, `cursor-not-allowed`.

### Badges
- **Style:** full pill, peach background with terracotta text by day; dark terracotta tint with lavender text by night. Used for categories and tags.

### Cards / Containers
- **Book card:** 16px-rounded cover with a faint ring, `shadow-md` that grows to `shadow-xl` on hover, a gentle upward lift and a subtle dark gradient on hover, with a Fredoka title below.
- **Map card:** text over the map veil with generous padding (24 to 40px), a Fredoka headline, a hairline divider with an emoji, rich text and one CTA.
- **Background and border:** warm white or deep indigo surface, thin theme-colored border.

### Navigation
- **Header:** sticky, translucent cream or night-void with blur and a hairline bottom border; logo in Fredoka; menu items are 8px/16px rounded links that tint on hover; a hamburger on mobile.
- **Theme toggle:** a 48px circular button that swaps a Greek and a Nordic badge illustration.
- **Map controls:** round prev/next arrow buttons, clickable progress dots, clickable ports, and a "Ver detalle" pill that reopens a closed card.

### Map and Boat (signature)
The illustrated Greek or Nordic map with an SVG route, a boat that glides along it, and port markers with labels. The boat is seen sailing, never teleporting; a card fades out before the boat departs and fades in on arrival.

## Do's and Don'ts

### Do:
- **Do** design every surface for both worlds: Greek day and Nordic night.
- **Do** keep headings in Fredoka and running text in Quicksand.
- **Do** use large radii (12px, 16px, or pill) and soft shadows that lift on hover.
- **Do** keep panels over the map translucent and blurred so the map stays visible.
- **Do** keep focus visible (3px accent outline, 2px offset) and respect AA contrast on both palettes.
- **Do** let the owner-edited content (rich text, images) look right without per-item styling.

### Don't:
- **Don't** use a purple/violet accent in the day theme or azure as an action color at night.
- **Don't** add a third typeface or a hard, sharp-cornered style that breaks the storybook softness.
- **Don't** hide the boat's journey behind opaque content or make the boat jump between ports.
- **Don't** rely on color alone to separate news categories; keep the text label.
