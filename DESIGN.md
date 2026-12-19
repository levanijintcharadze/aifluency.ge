---
name: AI Fluency
description: Calm, sourced Georgian explanations of AI, on soft frosted-glass panels over sky-and-amber light.
colors:
  sky-blue: "#1f5fbf"
  deep-ink: "#0f2a4d"
  amber-dot: "#f2a93b"
  morning-ground: "#f5f8fc"
  slate-muted: "#5a6578"
  paper-white: "#ffffff"
  mist-border: "#dde3ec"
  night-ground: "#0b1a2e"
  night-surface: "#12243b"
  night-text: "#e8eef6"
  night-muted: "#a7b3c4"
  night-sky: "#82b1ff"
  night-border: "#24395a"
typography:
  display:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 5vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.3
  headline:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "1.5em"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  tag:
    fontFamily: "FiraGO, 'Noto Sans Georgian', 'BPG Arial', Sylfaen, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
rounded:
  button: "999px"
  card: "1.25rem"
  overlay: "1.25rem"
  pill: "999px"
spacing:
  base: "1rem"
  card-padding: "1.25rem"
  measure: "70ch"
  container: "64rem"
components:
  button-primary:
    backgroundColor: "{colors.sky-blue}"
    textColor: "{colors.paper-white}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.35rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "var(--frost-fill-clear)"
    textColor: "{colors.deep-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1.35rem"
    height: "2.75rem"
  icon-button:
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
  card:
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  tag:
    textColor: "{colors.deep-ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.6rem"
  nav-link:
    textColor: "{colors.slate-muted}"
    typography: "{typography.body}"
  nav-link-current:
    backgroundColor: "{colors.sky-blue}"
    textColor: "{colors.paper-white}"
---

# Design System: AI Fluency

## Overview

**Creative North Star: "The Clear Window"**

AI Fluency looks out onto a complicated subject through clear glass: calm, honest, nothing hidden. The page is a soft morning ground lit by two diffuse pools of light, sky blue and amber, that drift behind everything. Over that light sits frosted glass: soft, blurred, slightly translucent white panels with a plain light edge. The header capsule, buttons, the theme menu, the glossary letters, the consent banner and cards are all frosted. Long reading text sits on the plain ground, in one Georgian sans, at a comfortable measure.

The system is low-density and quiet. There is one typeface (FiraGO), two weights, one interactive color, and one warm accent that never carries text. Capsule shapes and generous rounding make it soft and approachable for readers who aren't technical. The frosted glass is the signature: quiet and matte, with no shine, coloured rims or refraction.

Both themes are first-class. Dark mode swaps the ground to night blue, lightens the interactive blue, and darkens the glass. It's a full counterpart, not an inverted afterthought.

**Key Characteristics:**
- Frosted-glass panels (header capsule, buttons, menus, banner, cards) over soft, fixed radial blobs of blue and amber.
- One family, FiraGO, in Regular and Bold, self-hosted with a Georgian–Latin subset.
- Long reading text capped at 70ch on the plain ground.
- Blue identifies actions. Amber marks details and highlights.
- Light and dark themes are equally complete; transparency degrades to solid surfaces.

## Colors

Ice White (#F5F8FC) is the light canvas, Deep Navy (#0F2A4D) carries the text, and Royal Blue (#1F5FBF) anchors the identity. Use Golden Amber (#F2A93B) sparingly for details. Soft Blue (#82B1FF) keeps links legible in dark mode.

### Primary
- **Sky Blue** (`sky-blue`): every link, the primary button, the focus ring, the logo tile and the browser theme color. It reads at 6.1:1 on white. In dark mode the interactive role passes to **Night Sky** (`night-sky`) so links stay legible on night blue; the primary button fill stays Sky Blue in both themes.

### Tertiary
- **Amber Dot** (`amber-dot`): the dot on the logo's „ა“ and the warm background glow, quote rules and tinted tag backgrounds. Detail and background only. At 2.0:1 on white it can never be text or an icon on a light surface.

### Neutral
- **Deep Ink** (`deep-ink`): headings and body text in light mode (14.4:1 on white).
- **Slate Muted** (`slate-muted`): secondary text, metadata, footer, inactive nav links (5.5:1).
- **Morning Ground** (`morning-ground`): the page background in light mode.
- **Paper White** (`paper-white`): solid surface, used where glass falls back and as text on Sky Blue.
- **Mist Border** (`mist-border`): hairlines for the footer rule, tags, card edges and table rows, and the glass rim when glass falls back to a solid surface.
- **Night Ground / Night Surface / Night Text / Night Muted / Night Border**: the dark-theme counterparts of ground, solid surface, text, secondary text and hairline.

### Named Rules
**Amber accents.** Keep amber on backgrounds and details. Use the theme text color for tag labels and Deep Ink over solid amber.

**Blue surfaces.** The logo and page introductions share the brand blue. Use white labels on blue controls and reserve blue text for links and other actions.

## Typography

**Display Font:** FiraGO (with Noto Sans Georgian, BPG Arial, Sylfaen, system-ui)
**Body Font:** FiraGO (same stack)

**Character:** A single humanist sans that handles Mkhedruli and Latin with equal clarity. Hierarchy comes from size and the jump from 400 to 700 weight, never from a second family.

### Hierarchy
- **Display** (700, `clamp(1.6rem, 5vw, 2.4rem)`, 1.3): the page's single h1.
- **Headline** (700, browser h2 default ≈1.5em, 1.3): section titles inside pages and articles.
- **Title** (700, 1.15rem, 1.3): card headings and glossary terms.
- **Body** (400, 1.0625rem, 1.7): all reading text, capped at 70ch. The generous leading accommodates Georgian ascenders and descenders.
- **Label** (400, 0.95rem): metadata (updated dates), footer and table text, in Slate Muted.
- **Tag** (400, 0.85rem): pillar chips.

### Named Rules
**The Two Weights Rule.** Only 400 and 700 are loaded. Don't specify 500, 600 or italics; the browser would synthesize them.

**The Bold Is Enough Rule.** Georgian has no case, so emphasis never uses uppercase or letter-spacing. Use weight or Slate Muted for contrast.

## Layout

A single centered column: the container is 64rem wide with 1rem side padding, and reading content inside it is capped at a 70ch measure. Main content has 2rem top and 3rem bottom padding. Card grids auto-fit columns of at least 16rem with 1rem gaps, so they collapse to one column on phones without breakpoints. The header breakpoint is 60rem: below it, the nav collapses behind a menu button and the header bar grows downward with one row per link. Spacing stays on a loose 1rem rhythm; nothing is dense.

## Elevation & Depth

Depth comes from one material, frosted glass. Every frosted surface has the same recipe, in `--frost-*` custom properties:

- **Fill:** a translucent white (night blue in dark mode) in one of three strengths. *Regular* (`--frost-fill`, white at 55%) for the header capsule. *Thick* (`--frost-fill-thick`, 82%) for overlays that sit over reading text: the theme menu and consent banner. *Clear* (`--frost-fill-clear`, 45%) for controls on the ground: secondary buttons and glossary letters.
- **Backdrop:** a strong, matte blur with almost no colour boost: `blur(20px) saturate(140%)` for regular and thick, `blur(12px) saturate(130%)` for clear. No brightness lift.
- **Edge:** one plain 1px light line (`--frost-border`, white at 80%), drawn as an inset ring so it never changes a control's size, plus a faint top highlight (`--frost-highlight`). No gradient rim, no sheen, no refraction.
- **Shadow:** soft and diffuse, so the panel floats without a hard edge.

Behind the glass, three fixed radial blobs (two Sky Blue, one Amber) give the blur something to catch. A blurred fade behind the header strip dissolves content before it reaches the top of the viewport. Cards are frosted panels too (`--panel-bg`, white at 62%, `blur(16px)`), dense enough that their text reads the same as on the ground.

### Shadow Vocabulary
- **Frost** (`--frost-shadow`: `0 10px 30px rgb(15 42 77 / 0.08), 0 1px 2px rgb(15 42 77 / 0.06)`): the header capsule.
- **Frost small** (`--frost-shadow-small`): clear controls, the current-page highlight, the open theme trigger.
- **Overlay** (`--frost-shadow-overlay`: `0 18px 50px rgb(15 42 77 / 0.18), …`): the theme menu and consent banner, the highest layer.
- **Panel** (`--panel-shadow`, lifting to `--panel-shadow-hover` with a 2px rise): cards. Only cards in a `.cards` grid, which are links, lift on hover.
- Dark theme swaps the ink tint for black and the white fill for night blue.

### Named Rules
**The Matte Glass Rule.** Glass here is frosted, never liquid: one flat translucent fill, a strong blur, a plain light edge. No sheen, gradient rims, lens highlights or displacement effects. Don't stack glass on glass: controls inside the header capsule are plain glyphs.

**The Clear Fallback Rule.** Every frosted surface must fall back to a solid surface under `prefers-reduced-transparency: reduce` or without `backdrop-filter` support. The fallback works through the tokens: the fills become `--color-surface`, the blur goes away, and the edge becomes a plain Mist Border hairline. Under reduced transparency the blobs are hidden too. Text contrast must be identical either way.

## Shapes

Soft and friendly. Cards and overlays use a large 1.25rem radius, buttons a gentler 0.75rem, and icon buttons and tags are full pills. The logo is a rounded square (radius 25% of its side) holding a white „ა“ and an amber dot. Borders are 1px hairlines; only buttons use a 2px border. No sharp corners anywhere.

## Components

### Page introductions

Use `PageIntro` once per page for its single heading. The panel is Royal Blue in light mode and Deep Navy in dark mode. Headings and links are white, with Ice White for copy and metadata. The home and section variants show the Georgian letter and amber dot from 52rem upward. Reading pages use a compact title with an amber dot and keep the breadcrumb and print controls outside the panel. Print uses plain text on white.

Amber rules identify lesson overviews, guide summaries and key points. A pale blue surface highlights table headings, checked items and glossary groups. The current glossary letter uses white on Royal Blue.

### Buttons
Soft and approachable: bold label, comfortable 2.75rem touch height.
- **Shape:** capsule (999px), 0.5rem × 1.35rem padding, no border.
- **Primary:** a flat Sky Blue fill with a faint top highlight and a soft Sky Blue shadow below. No sheen. White bold text stays above 5:1.
- **Secondary:** clear frosted glass with the light edge and ink text.
- **Hover:** brightness 1.06. **Press:** scale 0.97 (0.15s). **Focus:** the global 3px Sky Blue outline at 2px offset.
- **Link button:** text-styled button (underlined, accent color) for in-text actions like reopening cookie settings.

### Icon Buttons
Circular 2.75rem targets in the header bar with a 1px Mist Border outline and no fill, so there is no glass on glass. Hover turns the outline and icon Sky Blue. An open theme trigger keeps the Sky Blue outline on a faint tint (`--frost-hover`). 1.1rem icons (Font Awesome Free, GitHub from Simple Icons) inherit text color. Used for GitHub, the theme toggle (sun, moon, half circle) and the mobile menu (bars ↔ ×).

### Chips (Tags)
- **Style:** 0.85rem text in the theme foreground, with amber mixed into the surface at 16% for the fill and 50% for the 1px border.
- **Use:** the article's pillar (საფუძვლები, უსაფრთხოება, …). Not interactive.

### Cards / Containers
- **Corner Style:** 1.25rem.
- **Background:** frosted glass: `--panel-bg` (white at 62%, night blue in dark mode) with `blur(16px)`. Solid surface under reduced transparency.
- **Shadow Strategy:** Panel at rest. Linked cards lift 2px and show an accent edge on hover or keyboard focus. Summary and overview cards stay still.
- **Border:** 1px light frosted edge (`--frost-border`); Mist Border in the solid fallback.
- **Internal Padding:** 1.25rem; heading at Title size with no top margin.

### Navigation
- **Header:** a full-width frosted-glass bar (regular strength) that stays fixed at the top while the page scrolls, like dotnetdevs.io. Content scrolling under it blurs through. It has a 1px bottom line (`--header-line`) and gains the Frost shadow once the page is scrolled (`.is-scrolled`). Inside the 64rem container: the logo (36px mark plus bold 1.2rem "AI Fluency", which links home) on the left, the nav and round icon buttons on the right. There is no separate home link.
- **Links:** 2.75rem-tall bold tabs with a 0.75rem radius, Slate Muted, no underline. Hover shows a faint tint and goes to ink. The current page (`aria-current="page"`) uses white on Royal Blue in both themes, matching the selected theme option.
- **Mobile (<60rem):** the menu button opens the bar downward with one row per link. It closes on Escape, on link click, or when the viewport widens. Without JavaScript the nav simply stays visible.

### Consent Banner
A floating frosted-glass panel (thick strength, 1.5rem radius) at the bottom of the viewport (max 38rem, 1rem from the edges), on the Overlay shadow, with a Title-size heading, a short paragraph and a primary/secondary capsule pair.

### Glossary List
Terms are grouped by their first Georgian letter. A row of round clear frosted letter buttons (2.75rem, pill, with the light edge) jumps to each group. Each group opens with the letter as a heading over a hairline. Within a group, a definition list: a bold term, its English equivalent in parentheses at regular weight in Slate Muted, then the definition. An optional note follows in smaller muted text.

### Article Breadcrumb
Above the article title: a "სტატიები" link, a muted slash, and the pillar as a tag chip. The meta line under the title carries the updated date and, when sources exist, a link down to them with their count.

### On This Page
On pages with two or more sections (articles, about, privacy), a contents list sits in a 12rem column to the right of the reading column. It is shown only at 64rem and wider; narrower screens get no contents list and no sidebar. Entries are 0.9rem Slate Muted on a 1px border spine; the section being read turns Sky Blue and bold, with a 2px Sky Blue segment on the spine. It is plain, not glass, so reading text never sits beside a floating surface.

## Do's and Don'ts

### Do:
- **Do** use the CSS custom properties (`--color-*`, `--frost-*`, `--panel-*`, `--radius`, `--space`, `--measure`) rather than literal values, so both themes and the solid fallback follow automatically.
- **Do** keep reading text on the plain ground at a 70ch measure, line-height 1.7.
- **Do** give every frosted surface a solid fallback for reduced transparency and for browsers without backdrop-filter.
- **Do** keep touch targets at least 2.75rem and keep the global 3px focus outline visible.
- **Do** self-host every font and icon as SVG or WOFF; no CDNs.
- **Do** check every new color pairing in both light and dark themes.

### Don't:
- **Don't** use Amber for text, icons, links or button fills.
- **Don't** use liquid-glass effects (sheen, gradient rims, refraction) or stack glass on glass (controls inside the capsule are plain glyphs).
- **Don't** introduce a second typeface or weights other than 400 and 700.
- **Don't** use uppercase or letter-spacing for emphasis.
- **Don't** add motion beyond short state transitions; all animation and transitions are disabled under `prefers-reduced-motion`.
