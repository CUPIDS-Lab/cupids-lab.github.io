---
name: CUPIDS Lab
description: "Defending the data democracy depends on."
colors:
  cu-gold: "#cfb87c"
  on-gold: "#1a1407"
  mark-magenta: "#d63384"
  night: "#0e0f12"
  night-alt: "#121317"
  panel: "#16181d"
  panel-raised: "#1b1e24"
  footer-night: "#0a0b0d"
  redaction: "#16140f"
  bone: "#e8e6e0"
  ink-soft: "#cdd2d8"
  ink-muted: "#b6bcc4"
  ink-dim: "#8a8f98"
  ink-faint: "#80868f"
  hairline: "#23262d"
  hairline-2: "#2c3038"
  hairline-3: "#3a3e46"
  field-edge: "#60666f"
  status-preserved: "#6fcf97"
  status-at-risk: "#e0a14e"
  status-removed: "#e45a4a"
  folder-red: "#ed4e5b"
  folder-orange: "#f0883e"
  folder-yellow: "#f7c948"
  folder-green: "#6fcf97"
  folder-blue: "#4a9fe6"
  folder-purple: "#9b6dd6"
  folder-brown: "#9c6b4a"
  folder-white: "#e8e6e0"
  folder-pink: "#f06fa0"
typography:
  display:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "68px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  display-child:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "54px"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.22
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  lead:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.85
  body-mono:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.14em"
  wordmark:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "21px"
    fontWeight: 600
    letterSpacing: "0.01em"
rounded:
  redaction: "2px"
  control: "6px"
  field: "7px"
  chip: "8px"
  table: "10px"
  card: "12px"
  panel: "14px"
  pill: "20px"
spacing:
  grid-gap: "18px"
  gutter-mobile: "20px"
  card: "28px"
  gutter: "32px"
  split-gap: "44px"
  band: "56px"
  container: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.cu-gold}"
    textColor: "{colors.on-gold}"
    typography: "{typography.body-mono}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.body-mono}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  button-nav:
    backgroundColor: "{colors.cu-gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.control}"
    padding: "8px 15px"
  hero-lead:
    backgroundColor: "{colors.cu-gold}"
    textColor: "{colors.night}"
    typography: "{typography.lead}"
    padding: "0.12em 0.3em"
  redaction-word:
    backgroundColor: "{colors.redaction}"
    textColor: "{colors.bone}"
    typography: "{typography.display}"
    rounded: "{rounded.redaction}"
    padding: "0.04em 0.18em 0.1em"
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.panel}"
    padding: "32px"
  field:
    backgroundColor: "{colors.night}"
    textColor: "{colors.bone}"
    typography: "{typography.body-mono}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-mono}"
    rounded: "{rounded.chip}"
    padding: "9px 16px"
  pill-active:
    backgroundColor: "{colors.cu-gold}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  nav-link:
    textColor: "{colors.ink-dim}"
    typography: "{typography.body-mono}"
  nav-link-active:
    textColor: "{colors.cu-gold}"
    typography: "{typography.body-mono}"
---

# Design System: CUPIDS Lab

## Overview

**Creative North Star: "The Declassified Terminal"**

The site reads like a public record being declassified on a terminal screen. A near-black canvas, IBM Plex Mono for every label, path, and line of UI copy, and heavy Public Sans for the claims that need to land. Headlines arrive inside redaction boxes that wipe open as the page loads; the lead is run through CU gold like a highlighter on a released document. Behind the hero, a network of color file folders links up and is opened, one by one, by the gold arrow of the mark. The terminal is the setting, not the subject: it signals evidence, method, and plain record-keeping, and every element on it stays civic and readable.

Density is moderate and editorial: generous bands, one idea per band, hairline rules between them, and a fixed 1180px column. Components are utilitarian and nearly invisible, flat panels and ruled lists, so type, data, and the folder-with-arrow motif carry the identity. Gold is the institution's color and is used generously wherever the page needs to say "this matters" or "act here". The matchmaker playfulness lives in the motif (the arrow and the spreading network), never in the layout or the controls.

It must never look like a hacker or cyberpunk aesthetic, corporate SaaS, the stock university web template, or an alarm siren. Urgency comes from sourced facts set plainly, not from styling.

**Key Characteristics:**
- Near-black stepped surfaces, 1px hairlines, no decorative gradients.
- Two-family type system: Public Sans 700–900 for claims, IBM Plex Mono for everything operational.
- CU gold as the voice of emphasis and action; the color folders as the voice of variety.
- Redaction and highlighter treatments as the signature typographic gestures.
- The folder-with-arrow mark, from `_data/brand.yml`, as the single motif.

## Colors

A night-terminal neutral ramp carrying one institutional gold, a magenta-pink mark, a nine-hue color-folder palette for variety, and three status colors that mean something.

### Primary
- **CU Gold** (`cu-gold`): the university color and the site's voice of emphasis. Primary buttons and the nav call to action, the active nav item, links and "more" arrows, the hero-lead highlighter, active filter pills, the left rule on key rows and bullets, focus borders, and text selection. Use it generously for anything that marks importance or action, including larger fills such as the hero lead and filled controls.
- **On-Gold** (`on-gold`): the near-black ink for text set on gold (about 9.4:1). Text on a gold fill is always this or `night`, never a grey.

### Secondary
- **Mark Magenta** (`mark-magenta`): the open file folder in the mark (a gradient to a lighter pink lives in the seed art). It belongs to the mark and the folder art; it is not a UI color.

### Tertiary
- **The Color Folders** (`folder-red` through `folder-pink`, nine hues): the decorative palette, each rendered as a recolored file folder in `assets/brand/folders/` and in the hero network. They also color card tags by family, from the fixed list in `_data/tags.yml` (blue for something to read, purple for something to use, pink for reporting, white for a service or partnership), as long as text set in them meets contrast and they never stand in for a status meaning. Red, green, and brown folders are not used for tags.

### Neutral
- **Night** (`night`): the page canvas and the inner background of fields.
- **Night Alt** (`night-alt`): alternating bands, one step up from the canvas.
- **Panel** (`panel`) and **Panel Raised** (`panel-raised`): cards, form cards, the secure-contact panel, table headers; Panel Raised is the second stripe in placeholder hatching.
- **Footer Night** (`footer-night`): the footer, one step below the canvas.
- **Redaction** (`redaction`): a warm near-black used only for redaction boxes, behind hero headline words and the ledger's blacked-out text.
- **Bone** (`bone`): primary text and headings; also the white folder.
- **Ink Soft / Muted / Dim / Faint** (`ink-soft`, `ink-muted`, `ink-dim`, `ink-faint`): a four-step text ramp for, in order, list and table text, body copy on panels, secondary labels and inactive nav, and meta, placeholders, and footnotes.
- **Hairlines** (`hairline`, `hairline-2`, `hairline-3`): band dividers and card borders; chip borders; hover borders and ghost-button outlines. Hairlines are decorative and may sit below 3:1.
- **Field Edge** (`field-edge`): the border of every form control, at least 3:1 against the canvas and panels so a field is findable without its placeholder.

### Status
- **Preserved** (`status-preserved`), **At Risk** (`status-at-risk`), **Removed** (`status-removed`): archive and ledger status, and form success and error text. Nothing else uses them: tags and section labels never do.

### Named Rules
**The Gold Speaks Rule.** Gold means "this matters" or "act here". It is used freely for that, and only for that: never as a neutral background, a border colour on everything, or decoration without a meaning.

**The Status Means Status Rule.** When green, amber, or red appear on the same view as archive or ledger status, they mean preserved, at risk, or removed. Folder hues may decorate; they never impersonate a status.

**The Ink Rule.** Text on gold is `on-gold` or `night`. Text on the dark canvas is drawn from the bone-to-faint ramp, and anything a visitor must read meets WCAG 2.2 AA (4.5:1 for small text).

## Typography

**Display Font:** Public Sans (with system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Public Sans for long-form reading (Arrow issues, director bio, feature copy)
**Label/Mono Font:** IBM Plex Mono (with ui-monospace, SFMono-Regular, Menlo, monospace)

**Character:** A US-government-born grotesque, at heavy weights, for the claims, paired with IBM's monospace for the record: labels, paths, UI copy, and data. The pairing says "public document, technically literate". Both families are self-hosted woff2 in `assets/fonts/`.

### Hierarchy
- **Display** (900, 68px home / 54px child pages, line-height 1.0, tracking -0.03em): the hero headline only, set word by word in redaction boxes. Steps down to 48/40px under 900px wide and 38/33px under 640px.
- **Statement** (700, 34px, line-height 1.25, tracking -0.02em, balanced): the mission line. 26px on phones.
- **Headline** (800, 24–38px, tracking -0.01em to -0.02em): section headings (30px), feature heading (38px), CTA, form, and step headings (22–28px).
- **Title** (700, 20–21px, line-height 1.22): card titles; 16px for the "What to include" subhead on email cards.
- **Body** (400, 17px, line-height 1.75, max 36em, about 70–75 characters): Arrow articles and long reading; 15.5–16px for bios and feature copy.
- **Lead** (Mono 400, 15px, line-height 1.85, full content width): the hero lead, set in the gold highlighter. Leads are one sentence, so the wide measure stays short.
- **Body Mono** (Mono 400, 13–14px, line-height 1.6–1.7): card bodies, page prose, CTA and form copy, table rows, nav links, buttons.
- **Label** (Mono 400, 12px, tracking 0.1–0.14em, uppercase): card tags and secure-contact group subheads. Card meta is 12px without tracking; nothing on the site is set below 12px. Form labels sit above their field in sentence case (12.5px, ink-muted), with "(optional)" in ink-dim.
- **Wordmark** (Mono 600, 21px, tracking 0.01em): `cupids-lab`, lowercase with a hyphen, beside the mark.

### Named Rules
**The Two Voices Rule.** Public Sans makes claims; IBM Plex Mono keeps the record. Headings, the mission, and long reading are sans; labels, paths, data, controls, and UI copy are mono. Don't set a headline in mono or a label in sans.

**The Path Rule.** Navigation reads as file paths (`/about`, `/projects`) in lowercase mono, and the wordmark is `cupids-lab`. Keep that convention for new navigation.

## Layout

A single centered column, max 1180px wide, with 32px side gutters (20px under 640px). Pages are stacks of full-width bands separated by 1px hairlines; bands alternate between the canvas and `night-alt` or `panel` to separate topics without boxes. Band padding is 56px vertical (46px tight, 52px on child pages). Within a band, content uses 1-, 2-, 3-, or 4-column card grids with an 18px gap, or asymmetric two-column splits (1.4:1 feature, 0.8:1.6 director, 0.9:1.1 help desk) with a 44–48px gap. Articles cap their measure at 36em (about 70–75 characters); the mission line spans the full band, the hero lead and section intros (`.prose`) span the full content column because they are one or two sentences.

Responsive behavior has two breakpoints. At 900px, 3- and 4-column grids drop to 2 and every split stacks. At 640px, everything goes to one column, gutters shrink to 20px, person cards shrink their photo to 80px, and the nav collapses behind a mono "menu" toggle into a full-width dropdown. The sticky nav reserves 80px of scroll margin for anchor jumps.

## Elevation & Depth

Flat by default. There are no box-shadows today: depth comes from stepped near-black surfaces (footer below canvas below band-alt below panel below panel-raised) and 1px hairlines. The one translucent layer is the sticky nav, the canvas at 86% opacity with a 10px backdrop blur (97% in the open mobile menu). A soft shadow is acceptable later for genuine overlays (menus, dialogs, popovers) that must float above content; it is never used to make cards or buttons look raised at rest.

### Named Rules
**The Flat-At-Rest Rule.** Surfaces at rest are flat and separated by tone and hairlines. Elevation, if it ever appears, belongs to transient overlays only.

## Shapes

Gently rounded rectangles throughout, with the radius growing with the size of the container: 2px for redaction boxes and the highlighter, 6px for buttons and the nav toggle, 7px for fields, 8px for chips, 10px for tables and secure lists, 12px for cards, placeholders, and headshots, 14px for form and secure panels, and 20px full pills for filters. Borders are 1px hairlines; the only heavier strokes are the 2px gold left rule on bullets and key secure rows and the 3px gold rule on blockquotes. Placeholders use a 135° diagonal hatch of panel and panel-raised stripes (12px). The folder silhouette from the mark is the recurring shape in the artwork; it is not used as a UI container.

## Components

Utilitarian and nearly invisible: the controls are flat, ruled, and quiet so the type, the gold, and the motif do the work.

### Buttons
- **Shape:** slightly rounded (6px), no border on filled buttons.
- **Primary:** CU Gold fill with on-gold mono text, weight 600, 13px, 12px × 20px (hero), 13px × 20px (form submit), 8px × 15px (nav).
- **Hover / Focus:** hover brightens the fill by 8%; active presses down 1px. Keyboard focus shows a 2px CU Gold outline with a 2px offset, the same ring used on every link, button, card, and summary; disabled buttons drop to 70% opacity with a progress cursor.
- **Ghost:** transparent with a `hairline-3` border and bone text, same sizes; used for secondary hero actions.

### Chips
- **Style:** transparent, `hairline-2` border, ink-soft mono text at 13px, 8px radius, 9px × 16px. Focus areas on Resources are linked chips (one per help request type) that turn gold on hover.
- **Filter pills:** 20px pill, hairline border; the active pill is gold-filled with night text, weight 600. Status pills tint their text green, amber, or red.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Panel on the canvas.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline; linked cards shift to `hairline-3` and lift 2px on hover.
- **Internal Padding:** 28px (30px for padded cards). Contents: optional mono tag (12px, colored by its family in `_data/tags.yml`), a Public Sans title, a mono body in ink-muted, and mono meta in ink-faint.
- **Cover photo (optional):** runs edge to edge across the card's top, cropped to a 3:1 strip (2:1 in 3- and 4-column grids), with the card's top corners and a hairline below it. Photos keep their natural color, dimmed to 82% brightness so they sit on the dark panel without glare, and brighten to 92% when a linked card is hovered. The home featured block uses the same treatment at 4:3 with the 12px radius and a hairline border. Photos are decorative (`alt=""`); the card's text carries the meaning.

### Inputs / Fields
- **Style:** night background inside panels (panel background on the canvas), `field-edge` border, 7px radius, bone mono text at 13px (16px on phones, so iOS doesn't zoom), ink-faint placeholder.
- **Labels:** every field has a visible label above it; the placeholder is only an example, never the label. A form note states "All fields are required unless marked optional."
- **Focus:** border turns gold, plus the 2px gold focus ring for keyboard users.
- **Error / Success:** a field turns its border red only after the visitor has interacted with it (`:user-invalid`). The one remaining form (Arrow subscribe) is an email handoff, so its success line never claims the message was sent: it says the email app should open, gives the address, and offers a ghost "Copy address" button.

### Email Request
Requests are email, not forms. Each Get Involved child page ends with this card under its article, matching the article column; Get Involved itself ends with a general one. A panel (form-card) with a Public Sans h2, an optional mono lead, the address in gold mono with a ghost "Copy address" button, and a mono "What to include" checklist with bold lead-ins. A caution line in ink-dim points sensitive material to the secure channels on Policies.

### Navigation
- **Style:** sticky, translucent night bar with a hairline bottom border; mark plus `cupids-lab` wordmark on the left; lowercase path links in 13px mono on the right, then the gold "Get Involved" button.
- **States:** links are ink-dim, bone on hover, and gold when active.
- **Mobile:** under 640px the links collapse behind a bordered mono toggle into a full-width stacked list with hairline separators, the call to action last and centered.

### Redaction Headline (signature)
Each word of the hero headline sits in its own `redaction` box (2px radius, tight word spacing). On load, a redaction bar over each word collapses right to left over 1s (`cubic-bezier(0.62, 0.04, 0.34, 1)`, 150ms delay). The resting state is plain revealed text, so it degrades safely; reduced-motion skips the wipe.

### Highlighter Lead (signature)
The hero lead is mono text on a CU Gold background that hugs each line (`box-decoration-break: clone`), as if run through a highlighter. Links inside stay night and underlined.

### Folder Network (signature)
The hero canvas draws a fixed number of color folders linked by thin edges; every half second, one gold arrow "infection" may spread to a neighbor, opening that folder into the mark, and the network resets once most folders are open. Folder size and edge width scale with the hero width, never the count. A ForceAtlas2-style anti-collision keeps folders from overlapping. The canvas is hidden entirely under reduced motion.

### Redaction Ledger
The "What's disappearing" ledger on About sets dataset names in 18px mono with redacted spans (transparent text on a redaction box) and status words in the status colors. Figures belong in the prose with their source, not in big-number tiles.

### File Index
Ruled rows instead of boxed cards, used for "What we build" on Resources: a two-column grid (one column on phones) of hairline-separated links, each a Public Sans title and a one-line mono description. On hover the title gains a gold underline. Use it when the list is a set of records or destinations rather than things to compare.

### Person Card
Roster members other than the director: a half-width card with a 112px square headshot (12px radius, hairline border; 80px under 640px) beside the Public Sans name, a mono role line in ink-dim, and a one-sentence mono `blurb` about what the person does with the lab. Without a photo, the folder-with-arrow mark sits in the same square, never a hatched placeholder.

### Secure Contact Panel
A 14px panel holding ruled lists of channel rows (label, value, note) in mono; rows for key channels carry a 2px gold left rule. It lives on the Policies page, apart from the ordinary email cards.

## Do's and Don'ts

### Do:
- **Do** take every color, radius, and font from the tokens in `assets/css/style.css` and `_data/brand.yml`; add a token there before using a new value.
- **Do** use CU Gold for every primary action, active state, link, and highlight, and set any text on gold in `on-gold` or `night`.
- **Do** set headings and claims in Public Sans 700–900 and labels, paths, data, and controls in IBM Plex Mono.
- **Do** separate topics with full-width bands and 1px hairlines inside the 1180px column.
- **Do** keep the folder-with-arrow mark and its artwork generated from `_data/brand.yml` and the seed SVG.
- **Do** keep the single gold focus ring (2px outline, 2px offset) on every interactive element, and meet WCAG 2.2 AA contrast, including 3:1 for field borders and other UI boundaries.
- **Do** cap reading measure near 70–75 characters (`36em` for sans article body); section intros (`.prose`) and the hero lead span the full content column because they are one or two sentences.
- **Do** ship a static, reduced-motion-safe resting state for any animation, as the redaction headline and the hidden hero canvas do.

### Don't:
- **Don't** drift toward a hacker or cyberpunk look: no green-on-black terminal text, glitch effects, scanlines, neon glows, or "Matrix" rain.
- **Don't** borrow corporate SaaS styling: no gradient blobs, glassmorphism cards, stock illustration, or decorative 3D.
- **Don't** fall back on the stock university web template; the identity is the lab's own while staying CU through the gold.
- **Don't** style urgency as alarm: no red banners, flashing, or siren treatments. Let sourced numbers and plain statements carry it.
- **Don't** put a small label above a heading (an eyebrow over the page title, or a kicker such as "OUR MISSION" or "DIRECTOR"): the heading carries itself, and the gold `/path` in the nav already says where you are. Fold any real information (a role, an issue number) into the meta line.
- **Don't** number cards (01, 02, 03) unless the order is a real sequence the reader needs, and don't present figures as big-number/small-label tiles.
- **Don't** add box-shadows to cards, buttons, or bands at rest.
- **Don't** use green, amber, or red decoratively next to status information, or use a grey for text on a gold fill.
- **Don't** load fonts, icons, or scripts from a third party; every asset is self-hosted.
