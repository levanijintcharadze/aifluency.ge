---
name: AI Fluency
description: Calm, sourced Georgian explanations of AI, on soft frosted-glass panels over warm wine-and-gold light.
colors:
  wine: "#7e1f3a"
  wine-strong: "#5e1429"
  vine-green: "#2f6b4f"
  gold: "#e3a62f"
  deep-ink: "#2a1418"
  warm-ground: "#fbf5ef"
  warm-muted: "#6e5558"
  paper-white: "#ffffff"
  sand-border: "#ecdfd8"
  night-ground: "#1a1012"
  night-surface: "#2a1a1e"
  night-text: "#f6ebec"
  night-muted: "#c7b0b5"
  night-rose: "#f08fa8"
  night-green: "#7fcca3"
  night-border: "#3e2a2f"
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
    backgroundColor: "{colors.wine}"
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
    textColor: "{colors.deep-ink}"
---

# Design System: AI Fluency

## Overview

**Creative North Star: "The Clear Window"**

AI Fluency looks out onto a complicated subject through clear glass: calm, honest, nothing hidden. The page is a soft morning ground lit by diffuse pools of light, wine, gold and a little vine green, that drift behind everything. Over that light sits frosted glass: soft, blurred, slightly translucent white panels with a plain light edge. The header capsule, buttons, the theme menu, the glossary letters, the consent banner and cards are all frosted. Long reading text sits on the plain ground, in one Georgian sans, at a comfortable measure.

The system is low-density and quiet. There is one typeface (FiraGO), two weights, one interactive color (wine), a vine-green focus ring, and one warm accent that never carries text. Capsule shapes and generous rounding make it soft and approachable for readers who aren't technical. The frosted glass is the signature: quiet and matte, with no shine, coloured rims or refraction.

Both themes are first-class. Dark mode swaps the ground to a deep warm brown, turns links rose, and darkens the glass. It's a full counterpart, not an inverted afterthought.

**Key Characteristics:**
- Frosted-glass panels (header capsule, buttons, menus, banner, cards) over soft, fixed radial blobs of wine, gold and vine green.
- One family, FiraGO, in Regular and Bold, self-hosted with a Georgian–Latin subset.
- Long reading text capped at 70ch on the plain ground.
- Wine is the interactive color (links and buttons, no underlines); vine green is the focus ring; gold is decoration only.
- Light and dark themes are equally complete; transparency degrades to solid surfaces.

## Colors

A deep Georgian wine palette ("საფერავი", Saperavi): wine red with vine green, warmed by a gold spark.

### Primary
- **Wine** (`wine`): links only: every link, the primary button, the current nav item, the active contents entry and the browser theme color. It reads at 9.1:1 on Warm Ground and 9.8:1 with white text. Links are never underlined; on hover a plain link darkens to **Wine Strong** (`wine-strong`). Wine is close to Deep Ink (1.8:1), so links inside running text are bold and never rely on color alone. In dark mode links become **Night Rose** (`night-rose`, 8.2:1 on Night Ground). The primary button fill stays Wine in both themes.

### Secondary
- **Vine Green** (`vine-green`): the keyboard focus ring, the outline button and card tags (5.8:1 on Warm Ground). In dark mode it becomes **Night Green** (`night-green`).

### Tertiary
- **Gold** (`gold`): the label pill, the "soon" tag, the reminder icon and the warm background blob. Detail and background only, never text; Deep Ink on Gold reads at 8.1:1.

### Logo
- The mark uses one colour, set by `--logo-color`: Saperavi Wine in light mode and Night Rose in dark mode. On a solid tile (favicon, app icon, profile picture) it is white on Wine.

### Neutral
- **Deep Ink** (`deep-ink`): body text and every heading in light mode (16.0:1 on Warm Ground). Headings are told apart by size and weight, not color.
- **Warm Muted** (`warm-muted`): secondary text, metadata, footer (6.3:1).
- **Warm Ground** (`warm-ground`): the page background in light mode.
- **Paper White** (`paper-white`): solid surface, used where glass falls back and as text on Wine.
- **Sand Border** (`sand-border`): hairlines and the glass rim when glass falls back to a solid surface.
- **Night Ground / Night Surface / Night Text / Night Muted / Night Border**: the dark-theme counterparts of ground, solid surface, text, secondary text and hairline.

### Named Rules
**The Gold Never Speaks Rule.** Gold is light, not language. It appears as a highlight fill and a background glow, never as text, icons, links or a button fill.

**The Wine Means Link Rule.** Wine marks only what you can follow or press: links, buttons and the current page. Headings, kickers and decoration stay in text or muted colors. Links carry no underline; bold weight marks them inside running text.

## Typography

**Display Font:** FiraGO (with Noto Sans Georgian, BPG Arial, Sylfaen, system-ui)
**Body Font:** FiraGO (same stack)

**Character:** A single humanist sans that handles Mkhedruli and Latin with equal clarity. Hierarchy comes from size and the jump from 400 to 700 weight, never from a second family.

### Hierarchy
- **Display** (700, `clamp(1.6rem, 5vw, 2.4rem)`, 1.3): the page's single h1.
- **Headline** (700, browser h2 default ≈1.5em, 1.3): section titles inside pages and articles.
- **Title** (700, 1.15rem, 1.3): card headings and glossary terms.
- **Body** (400, 1.0625rem, 1.7): all reading text, capped at 70ch. The generous leading accommodates Georgian ascenders and descenders.
- **Label** (400, 0.95rem): metadata (updated dates), footer and table text, in Warm Muted.
- **Tag** (400, 0.85rem): pillar chips.

### Named Rules
**The Two Weights Rule.** Only 400 and 700 are loaded. Don't specify 500, 600 or italics; the browser would synthesize them.

**The Bold Is Enough Rule.** Georgian has no case, so emphasis never uses uppercase or letter-spacing. Use weight or Warm Muted for contrast.

## Layout

A single centered column: the container is 64rem wide with 1rem side padding, and reading content inside it is capped at a 70ch measure. Main content has 2rem top and 3rem bottom padding. Card grids auto-fit columns of at least 16rem with 1rem gaps, so they collapse to one column on phones without breakpoints. The header breakpoint is 60rem: below it, the nav collapses behind a menu button and the header bar grows downward with one row per link. Spacing stays on a loose 1rem rhythm; nothing is dense.

## Elevation & Depth

Depth comes from one material, frosted glass. Every frosted surface has the same recipe, in `--frost-*` custom properties:

- **Fill:** a translucent white (deep warm brown in dark mode) in one of three strengths. *Regular* (`--frost-fill`, white at 55%) for the header capsule. *Thick* (`--frost-fill-thick`, 82%) for overlays that sit over reading text: the theme menu and consent banner. *Clear* (`--frost-fill-clear`, 45%) for controls on the ground: secondary buttons and glossary letters.
- **Backdrop:** a strong, matte blur with almost no colour boost: `blur(20px) saturate(140%)` for regular and thick, `blur(12px) saturate(130%)` for clear. No brightness lift.
- **Edge:** one plain 1px light line (`--frost-border`, white at 80%), drawn as an inset ring so it never changes a control's size, plus a faint top highlight (`--frost-highlight`). No gradient rim, no sheen, no refraction.
- **Shadow:** soft and diffuse, so the panel floats without a hard edge.

Behind the glass, three fixed radial blobs (Wine, Gold and a faint Vine Green) give the blur something to catch. A blurred fade behind the header strip dissolves content before it reaches the top of the viewport. Cards are frosted panels too (`--panel-bg`, white at 62%, `blur(16px)`), dense enough that their text reads the same as on the ground.

### Shadow Vocabulary
- **Frost** (`--frost-shadow`: `0 10px 30px rgb(15 42 77 / 0.08), 0 1px 2px rgb(15 42 77 / 0.06)`): the header capsule.
- **Frost small** (`--frost-shadow-small`): clear controls, the current-page highlight, the open theme trigger.
- **Overlay** (`--frost-shadow-overlay`: `0 18px 50px rgb(15 42 77 / 0.18), …`): the theme menu and consent banner, the highest layer.
- **Panel** (`--panel-shadow`, lifting to `--panel-shadow-hover` with a 2px rise): cards. Only cards in a `.cards` grid, which are links, lift on hover.
- Dark theme swaps the ink tint for black and the white fill for deep warm brown.

### Named Rules
**The Matte Glass Rule.** Glass here is frosted, never liquid: one flat translucent fill, a strong blur, a plain light edge. No sheen, gradient rims, lens highlights or displacement effects. Don't stack glass on glass: controls inside the header capsule are plain glyphs.

**The Clear Fallback Rule.** Every frosted surface must fall back to a solid surface under `prefers-reduced-transparency: reduce` or without `backdrop-filter` support. The fallback works through the tokens: the fills become `--color-surface`, the blur goes away, and the edge becomes a plain Sand Border hairline. Under reduced transparency the blobs are hidden too. Text contrast must be identical either way.

## Shapes

Soft and friendly. Cards and overlays use a large 1.25rem radius, buttons a gentler 0.75rem, and icon buttons and tags are full pills. The logo is four rounded tiles, one for each skill of the 4D framework, with a four-point spark cut out of the space between them. Borders are 1px hairlines; only buttons use a 2px border. No sharp corners anywhere.

## Components

### Buttons
Soft and approachable: bold label, comfortable 2.75rem touch height.
- **Shape:** capsule (999px), 0.5rem × 1.35rem padding, no border.
- **Primary:** a flat Wine fill with a faint top highlight and a soft Wine shadow below. No sheen. White bold text stays above 5:1.
- **Secondary:** clear frosted glass with the light edge and ink text.
- **Hover:** brightness 1.06. **Press:** scale 0.97 (0.15s). **Focus:** the global 3px Vine Green outline at 2px offset.
- **Link button:** text-styled button (underlined, accent color) for in-text actions like reopening cookie settings.

### Icon Buttons
Circular 2.75rem targets in the header bar with a 1px Sand Border outline and no fill, so there is no glass on glass. Hover turns the outline and icon Wine. An open theme trigger keeps the Vine Green outline on a faint tint (`--frost-hover`). 1.1rem icons (Font Awesome Free, GitHub from Simple Icons) inherit text color. Used for GitHub, the theme toggle (sun, moon, half circle) and the mobile menu (bars ↔ ×).

### Text Size
A round icon button showing a small and a large „ა“, next to the theme trigger. It opens a small solid panel (Paper White, or Night Surface in dark mode) with a decrease button, the current percentage, an increase button and a reset. Steps are 90, 100, 115, 130 and 150%. It changes the root font size, so every size in rem follows; write new sizes in rem. The header collapses to its menu by container width in rem, so larger text collapses it sooner. On phones the logo and header buttons keep their size, so the bar stays on one row, and the GitHub link stays in the footer.

### Share Image
Every page has its own 1200×630 image, built from one template: Warm Ground, the logo mark very large behind the text as a faint Wine watermark (7%) cropped by the right edge, a Gold pill with the section name in Deep Ink, the title in bold Deep Ink, the description in Warm Muted when there is room, and one small logo with the site address at the bottom. The small logo is the only solid mark.

### Chips (Tags)
- **Style:** pill outline, 1px Sand Border border, 0.85rem text, no fill.
- **Use:** the article's pillar (საფუძვლები, უსაფრთხოება, …). Not interactive.

### Cards / Containers
- **Corner Style:** 1.25rem.
- **Background:** frosted glass: `--panel-bg` (white at 62%, deep warm brown in dark mode) with `blur(16px)`. Solid surface under reduced transparency.
- **Shadow Strategy:** Panel at rest. Only link cards in a `.cards` grid lift to Panel hover with a 2px rise (0.2s ease). Summary and overview cards stay still.
- **Border:** 1px light frosted edge (`--frost-border`); Sand Border in the solid fallback.
- **Internal Padding:** 1.25rem; heading at Title size with no top margin.

### Navigation
- **Header:** a full-width frosted-glass bar (regular strength) that stays fixed at the top while the page scrolls, like dotnetdevs.io. Content scrolling under it blurs through. It has a 1px bottom line (`--header-line`) and gains the Frost shadow once the page is scrolled (`.is-scrolled`). Inside the 64rem container: the logo (36px mark plus bold 1.2rem "AI Fluency", which links home) on the left, the nav and round icon buttons on the right. There is no separate home link.
- **Links:** 2.75rem-tall bold tabs with a 0.75rem radius, Warm Muted, no underline. Hover shows a faint tint and goes to ink. The current page (`aria-current="page"`) is Wine on a light Wine tint.
- **Mobile (<60rem):** the menu button opens the bar downward with one row per link. It closes on Escape, on link click, or when the viewport widens. Without JavaScript the nav simply stays visible.

### Consent Banner
A floating frosted-glass panel (thick strength, 1.5rem radius) at the bottom of the viewport (max 38rem, 1rem from the edges), on the Overlay shadow, with a Title-size heading, a short paragraph and a primary/secondary capsule pair.

### Glossary List
Terms are grouped by their first Georgian letter. A row of round clear frosted letter buttons (2.75rem, pill, with the light edge) jumps to each group. Each group opens with the letter as a heading over a hairline. Within a group, a definition list: a bold term, its English equivalent in parentheses at regular weight in Warm Muted, then the definition. An optional note follows in smaller muted text.

### Article Breadcrumb
Above the article title: a "სტატიები" link, a muted slash, and the pillar as a tag chip. The meta line under the title carries the updated date and, when sources exist, a link down to them with their count.

### On This Page
On pages with two or more sections (articles, about, privacy), a contents list sits in a 12rem column to the right of the reading column. It is shown only at 64rem and wider; narrower screens get no contents list and no sidebar. Entries are 0.9rem Warm Muted on a 1px border spine; the section being read turns Wine and bold, with a 2px Wine segment on the spine. It is plain, not glass, so reading text never sits beside a floating surface.

## Do's and Don'ts

### Do:
- **Do** use the CSS custom properties (`--color-*`, `--frost-*`, `--panel-*`, `--radius`, `--space`, `--measure`) rather than literal values, so both themes and the solid fallback follow automatically.
- **Do** keep reading text on the plain ground at a 70ch measure, line-height 1.7.
- **Do** give every frosted surface a solid fallback for reduced transparency and for browsers without backdrop-filter.
- **Do** keep touch targets at least 2.75rem and keep the global 3px focus outline visible.
- **Do** self-host every font and icon as SVG or WOFF; no CDNs.
- **Do** check every new color pairing in both light and dark themes.

### Don't:
- **Don't** use Gold for text, icons, links or button fills.
- **Don't** use liquid-glass effects (sheen, gradient rims, refraction) or stack glass on glass (controls inside the capsule are plain glyphs).
- **Don't** introduce a second typeface or weights other than 400 and 700.
- **Don't** use uppercase or letter-spacing for emphasis.
- **Don't** add motion beyond short state transitions; all animation and transitions are disabled under `prefers-reduced-motion`.
