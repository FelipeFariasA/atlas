---
name: Atlas de Farmacología
description: A pharmacology course for midwifery students, laid out as five plates of an anatomical atlas.
colors:
  shell-matrona: "#9e2a24"
  shell-matrona-dark: "#5a1a17"
  accent-venous: "#1f4f86"
  accent-venous-dark: "#8fb8e8"
  accent-ink-dark: "#a9c8ee"
  on-accent: "#ffffff"
  on-accent-dark: "#0d1420"
  shell-subtitle: "#f6d5d1"
  ink-arterial: "#b8322a"
  ink-arterial-dark: "#ef7d72"
  ink-nerve: "#8f6208"
  ink-nerve-dark: "#e3ad45"
  ink-venous: "#2b5c8f"
  ink-venous-dark: "#86b0e0"
  ink-muscle: "#b4475f"
  ink-muscle-dark: "#ec93a8"
  ink-plum: "#6d2a5c"
  ink-plum-dark: "#cf94c2"
  plate-white: "#ffffff"
  plate-night: "#10141c"
  card-night: "#161b25"
  soft-wash: "#f1f4f8"
  soft-wash-dark: "#1b2230"
  ink: "#18202c"
  ink-dark: "#e9edf3"
  mute: "#566173"
  mute-dark: "#a3adbb"
  hairline: "#dfe3ea"
  hairline-dark: "#2a3240"
  ok: "#2e7d5b"
  ok-ink: "#22694b"
  ok-ink-dark: "#7dd3ac"
  warn: "#c98a12"
  warn-ink: "#8a5c00"
  warn-ink-dark: "#f0c35a"
  bad: "#b8322a"
  bad-ink: "#a3271f"
  bad-ink-dark: "#ff9a8f"
typography:
  display:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(30px, 4.2vw, 46px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(28px, 3.6vw, 42px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(22px, 2.4vw, 28px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  prompt:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(20px, 2.4vw, 25px)"
    fontWeight: 600
    lineHeight: 1.3
  numeral:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(48px, 7vw, 76px)"
    fontWeight: 700
    lineHeight: 1
  callout-number:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "15px"
    fontWeight: 700
    fontFeature: "tnum"
  plate-caption:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "15px"
    fontWeight: 500
    letterSpacing: "0.02em"
    fontVariation: "small-caps"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    fontFeature: "tnum"
  section:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "clamp(28px, 3.4vw, 40px)"
    fontWeight: 700
    lineHeight: 1.08
  entry-title:
    fontFamily: "Literata, Literata fb, Georgia, serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.08
  body-sm:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  micro:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
rounded:
  control: "8px"
  callout: "10px"
  box: "12px"
  pill: "999px"
spacing:
  hair: "2px"
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "44px"
  plate-gutter: "64px"
  page-bottom: "64px"
components:
  shell-band:
    backgroundColor: "{colors.shell-matrona}"
    textColor: "{colors.on-accent}"
    typography: "{typography.display}"
    padding: "clamp(14px, 2vw, 24px) 0"
  nav-link:
    textColor: "{colors.mute}"
    padding: "13px 14px"
    height: "44px"
  nav-link-active:
    textColor: "{colors.accent-venous}"
  button:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.accent-venous}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.accent-venous}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
    height: "44px"
  chip-unit:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
    height: "44px"
  plate-callout:
    textColor: "{colors.ink}"
    rounded: "{rounded.callout}"
    padding: "12px"
  search-field:
    backgroundColor: "{colors.plate-white}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    height: "44px"
  quiz-option:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "13px 16px"
    height: "48px"
  flip-card:
    backgroundColor: "{colors.plate-white}"
    rounded: "{rounded.box}"
    padding: "34px 26px 26px"
  flip-card-back:
    backgroundColor: "{colors.soft-wash}"
  pregnancy-box:
    rounded: "{rounded.box}"
    padding: "16px 20px"
  level-pill:
    rounded: "{rounded.pill}"
    padding: "2px 9px"
---

# Design System: Atlas de Farmacología

## Overview

**Creative North Star: "La Lámina"**

The course is an anatomical atlas. Its home is five plates on a white ground, one for each unit of the course. Each plate has an engraved figure in its unit's ink, and hairline leader lines run from points on the figure to numbered callouts. Each callout is a class. A student finds her class the way she would find a structure in an atlas: she follows the line from the figure to the label. When she comes back after a quiz, the callouts she has mastered show a filled terminal dot, the score in green and a tick. This world replaces the earlier plum header and pill-blister home. It is not a seeded catalog world.

The mood is serious, exact and calm, with warmth from the inks and the serif rather than from decoration. Density is moderate. Plates breathe, with a 64px gutter between figure and callouts, while study views like the table, the exercises and the workshops stay close to lists. Structure comes from hairlines, numbered circles and figures, not from boxes. The system turns down the card-grid course dashboard.

**Key Characteristics:**
- White plate ground with a deep red shell band, the color of the midwifery profession in Chile. The two have equal standing in light and dark.
- Five anatomical unit inks that are inherited per unit through one variable, so the figure, leaders, numerals and chips of a unit all share its ink.
- Inline SVG figures drawn as line engravings: a 2.4px outline, a 10% tint fill and 40° diagonal hatching for shadow.
- Hairline leaders (1px, 75% opacity) that end in open dots, which fill when a class is mastered.
- Literata for anything that is named or numbered. Source Sans 3 for reading and controls.

## Colors

A deep red shell (the midwives' color) and a white plate carry five anatomical inks. Each ink keeps to its own unit, and green, amber and red are kept for state alone. Every color is a `light-dark()` pair. The frontmatter lists the light value under the bare key and the dark value under the `-dark` key.

### Primary
- **Matrona Shell** (shell-matrona / shell-matrona-dark): The header band only, in the red that identifies midwives (matronas) in Chile. It is darker than Arterial Red so it never reads as a state color. It carries the title in white (7.5:1 light, 13:1 dark), with the subtitle in **Shell Subtitle** (shell-subtitle, 5.5:1 light, 9.6:1 dark).
- **Venous Accent** (accent-venous / accent-venous-dark, with accent-ink-dark for text in dark mode): The interactive voice. It fills primary buttons and selected tabs, colors active nav text, in-text links, the pager, exercise numerals and the result numeral, and draws the 3px focus ring and the text caret.

### Secondary: the unit inks
Each plate and class sets one variable, and every unit-colored element reads from it.
- **Arterial Red** (ink-arterial): Lámina I, Bases de la farmacología. It also draws the active-nav underline at every route.
- **Nerve Ochre** (ink-nerve): Lámina II, Dolor y sistema nervioso.
- **Venous Blue** (ink-venous): Lámina III, Fármacos por sistemas.
- **Muscle Rose** (ink-muscle): Lámina IV, Infecciones, inmunidad y cáncer.
- **Plum** (ink-plum): Lámina V, Salud de la mujer y vacunas.

### Tertiary: state
- **Mastery Green** (ok, text in ok-ink): Mastered scores, correct options, "Compatible" level pills and the tick badge.
- **Caution Amber** (warn, text in warn-ink): The pregnancy and lactation box and "Precaución" pills. A box tints to 8% of the amber over the card, with a border mixed 45% toward it.
- **Contraindication Red** (bad, text in bad-ink): Wrong options and "Contraindicado" pills.

### Neutral
- **Plate White / Plate Night** (plate-white, plate-night; cards on card-night): Page and card ground. In light mode the card is the same white as the page, so cards separate by hairline alone.
- **Atlas Ink** (ink / ink-dark): Body text and the table header rule.
- **Graphite Mute** (mute / mute-dark): Leads, captions, "Sin quiz", inactive nav and the footer.
- **Hairline** (hairline / hairline-dark): Every divider, control border and plate separator.
- **Soft Wash** (soft-wash / soft-wash-dark): The back of a flip card and quiz explanations.

### Named Rules
**The One Ink Per Unit Rule.** A unit's elements take its ink and no other. Set the unit variable on the plate, class or chip and let the leaders, numerals, figure, bullets and selected chip inherit it. Never give a unit's numerals a color by hand.

**The State Is Not Decoration Rule.** Green, amber and red mean correct, caution and contraindicated. They never style a section, a figure or a heading.

## Typography

**Display Font:** Literata (with a size-adjusted Georgia fallback, then serif)
**Body Font:** Source Sans 3 (with system-ui)

Both fonts are embedded as woff2 from @fontsource under the OFL: Literata at 500 and 700, Source Sans 3 at 400, 600 and 700.

**Character:** Literata is a bookish serif, the voice of the atlas's captions and plate numbers. Source Sans 3 is a plain humanist sans for long reading on a phone. Together they read as a textbook, not as an app.

### Hierarchy
- **Display** (700, clamp(30px, 4.2vw, 46px), 1.08): The app title in the shell band, and nothing else.
- **Headline** (700, clamp(28px, 3.6vw, 42px), 1.08): Class titles. Section titles use clamp(28px, 3.4vw, 40px).
- **Title** (700, clamp(22px, 2.4vw, 28px)): The home heading above the plates. Workshop titles drop to 19px.
- **Prompt** (600, clamp(20px, 2.4vw, 25px), 1.3): Flip-card fronts. Quiz prompts use clamp(19px, 2.2vw, 23px).
- **Numeral** (700, clamp(48px, 7vw, 76px), 1): The quiz result score.
- **Callout number** (700, 15px, tabular): Class numbers on plates, in unit ink.
- **Plate caption** (500, 15px, small caps, 0.02em): "Lámina I · Bases…" under each figure. The plate number is bold in unit ink.
- **Body** (400, 17px, 1.55): All reading text. Leads are 18px in mute, capped at 68ch.
- **Label** (600, 14–15px, tabular): Scores, quiz counters, table headers. Buttons, tabs and nav also use 600.

### Named Rules
**The Serif Names Things Rule.** Literata sets titles, numerals, plate captions and the numbered circles in key-point lists. Source Sans 3 sets everything you read or press. Headings are balanced and tracked to -0.02em.

**The Sixteen Floor Rule.** Reading text never goes below 16px. Only metadata such as scores, captions, card corner labels and footers goes down to 13–15px.

## Layout

The page has one centered column, at most 1240px wide, with side padding of max(4vw, 16px). Main content starts clamp(22px, 3vw, 44px) below the nav and ends 64px above the footer. The shell band scrolls away, while the nav bar under it stays stuck to the top on the page ground with a hairline below it.

**Plates.** Plates stack with gaps of clamp(20px, 3vw, 36px) and are separated by a hairline top border; the first plate has none. Each plate is a two-column grid: the figure takes minmax(220px, 360px) and the callouts take the rest, with a 64px gutter between them. Leader lines are drawn into an absolutely positioned SVG over the plate. They are measured from the live layout and redrawn on resize and once fonts load. At 760px and below a plate goes to one column. The figure shrinks to 170px and sits centered above its callouts, and the leaders become a vertical spine on the left with short horizontal ticks to each number.

**Class header.** The title and meta line sit on the left, and the unit's plate figure sits on the right at 120px (72px on phones), so you always know which plate you are on.

**Lists over grids.** The exercises and workshops flow in auto-fit columns (minimum 420px and 380px) with 44px column gaps, as ruled entries: a top hairline and the numeral hung in a 2.6em left column. Tables collapse to stacked records at 600px and below.

**Rhythm.** Spacing steps are 2, 6, 8, 16, 24 and 44px, with 64px reserved for the plate gutter and the bottom of the page. Rows of controls use an 8px gap.

## Elevation & Depth

The system is flat. Depth comes from figure hatching and hairlines, not from lifting surfaces. The only shadow belongs to the flip card, a soft ambient drop that makes it read as a physical card on the plate. Nothing else casts a shadow, and nothing gets a shadow on hover.

### Shadow Vocabulary
- **Card rest** (`box-shadow: 0 12px 28px -20px color-mix(in oklab, var(--ink) 60%, transparent)`): Flip cards only.

### Named Rules
**The Engraved Depth Rule.** A figure gets its form from hatching: 40° lines at 4.5px spacing and 1.1px stroke, plus a counter-hatch at -50° with 0.8px stroke for the deepest shadow. Never use gradients or drop shadows.

## Shapes

Corners are soft: 8px on controls and fields, 10px on callout hover areas and 12px on boxes, options, cards and the pregnancy box. Pills (999px) are kept for the level badges in the pregnancy table. Circles mean a numbered or anchored point: key-point numbers in 1.5px rings, leader end dots and figure anchor dots, unit chip dots, and the tick badge. Ruled entries such as exercises and workshops drop the radius entirely: they are lines, not containers.

**The Circle Means a Point Rule.** A circle marks a numbered or anchored location: a callout terminal, an anchor on a figure, a key-point number, a unit dot. Don't use circles as ornament or as avatars.

## Components

### Buttons
Quiet, outlined and firm.
- **Shape:** Gently rounded (8px), at least 44px tall, 8px 16px padding, weight 600.
- **Default:** Card ground with a 1px hairline border.
- **Primary:** Filled with Venous Accent and on-accent text.
- **Hover / Focus:** The border shifts to Venous Accent over 0.2s, and focus shows a 3px accent outline at 2px offset. Disabled buttons drop to 45% opacity.

### Tabs and Chips
- **Tabs** (Resumen / Tarjetas / Quiz / Embarazo) share the button shape. The selected tab fills with Venous Accent.
- **Unit chips** begin with an 8px ring in unit ink. When pressed, the ring fills and the chip tints to 12% of the unit ink with a unit-ink border, and the text stays in ink. Plain chips such as the count chips fill with accent when pressed.

### Plate (signature)
The home screen's unit. A figure with a small-caps caption sits on the left, and an ordered list of callouts sits on the right. Each callout is a full-row link: the number in unit ink, the class title at weight 600, and the score at the right. The score reads "Sin quiz", a mute percentage, or a green percentage with a 16px tick badge at 80% or more. On hover the row tints to 9% of the unit ink. The leaders start at a 2.5px filled anchor dot on the figure, angle to the row, run flat, and end in a 3.5px dot that is open (page ground) or filled with unit ink once the class is mastered. On first paint the leaders draw in over 0.9s with cubic-bezier(.2,.8,.2,1). They don't animate when the user prefers reduced motion or on later redraws.

### Plate Figures
These are inline SVGs on a 200×200 viewBox, one per unit: a molecule with a capsule, a neuron with a myelinated axon, a heart, a bacterium, and a uterus with ovaries. Each is drawn in the line-engraving grammar: a 2.4px round-capped outline, a fill tinted to 10% of the unit ink, 1–1.6px inner contour lines, and hatched shadow. Each figure defines anchor points that the leaders attach to, spread across the figure's height. Figures are decorative (`aria-hidden`) and reappear small in the class header.

### Cards / Containers
- **Flip card:** 12px corners, no border, card ground (Soft Wash on the back), the only shadow in the system, 34px 26px 26px padding, and a minimum height of 250px. A small mute counter sits top left and the know/review state top right. Pressing it scales it to 0.99.
- **Pregnancy box:** Tinted amber over the card, 12px corners, 16px 20px padding, with a Literata heading in warn ink. It appears on every class summary and Embarazo tab.
- **Ruled entry** (exercises, workshops): No box. A top hairline, 18px vertical padding, and a 18px Literata numeral in accent in the hanging column.

### Inputs / Fields
- **Search:** 8px corners, 1px hairline border, card ground, 16px text, 44px tall, at most 340px wide.
- **Dose answer:** 10px corners, page ground, 9em wide, 44px tall, with decimal input mode. Feedback appears in bold green or red.
- **Focus:** The global 3px Venous Accent outline. The caret is accent.

### Quiz
Options are full-width rows with 12px corners, a 1.5px hairline border and a minimum height of 48px. A correct option turns the border green over a 14% green tint, and a wrong one turns it red over a 12% red tint. A 6px progress rail in hairline fills with accent. The explanation sits in a Soft Wash box with 12px corners.

### Navigation
A sticky bar on the page ground below the shell band. Links are weight 600 with 13px 14px padding. Inactive links are mute, and the active link turns accent with a 3px Arterial Red underline. On phones the links wrap onto two lines at 15px instead of scrolling sideways.

### Level Pills
Pills with 13px text at weight 700 and 2px 9px padding, in a 16–22% tint of the state color behind state-ink text.

## Do's and Don'ts

### Do:
- **Do** set the unit ink once with the `--u` variable on the containing plate, class view or chip, and let every child inherit it.
- **Do** draw new figures as engravings: 2.4px outlines, a 10% ink tint, 40° hatching at 4.5px, all on a 200×200 viewBox with defined leader anchors.
- **Do** separate things with 1px hairlines and numbered circles before reaching for a box.
- **Do** keep every touch target at least 44px (48px for quiz options) and reading text at 16px or more.
- **Do** define every color as a `light-dark()` pair and check both themes.
- **Do** measure leader lines from the live layout and redraw them on resize, and switch to the left spine at 760px and below.

### Don't:
- **Don't** lay classes out as a grid of cards. A class is a labelled callout on a plate.
- **Don't** bring back the plum header or the pill-blister home of the earlier look.
- **Don't** add drop shadows, gradients or lift-on-hover to surfaces. The flip card's shadow is the only one.
- **Don't** use one unit's ink on another unit's elements, or use state colors as decoration.
- **Don't** use game devices such as streaks, badges, confetti or XP bars. Mastery is shown as a filled dot, a green score and a tick.
- **Don't** set reading text or controls in Literata, or titles in Source Sans 3.
