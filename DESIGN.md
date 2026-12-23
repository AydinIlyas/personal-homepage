---
name: Ilyas Aydin
description: A calm open sky above large, flat, rounded panels.
colors:
  ground: "#f5f8fa"
  ink: "#0f1c26"
  muted: "#465763"
  line: "rgb(15 28 38 / 0.16)"
  panel: "#ffffff"
  button: "#ffffff"
  deep: "#0f1c26"
  on-deep: "#f2f7f8"
  cobalt: "#1f45b8"
  on-cobalt: "#ffffff"
  pale: "#c5e2f8"
  mint: "#c9eedd"
  warm: "#ffe2c4"
  night-ground: "#0a141a"
  night-ink: "#eef5f8"
  night-muted: "#a9bcc7"
  night-line: "rgb(238 245 248 / 0.18)"
  night-panel: "#14232c"
  night-button: "#2c4554"
  night-deep: "#1b3442"
  night-on-deep: "#eef5f8"
  night-cobalt: "#2850c8"
  night-on-cobalt: "#ffffff"
  night-pale: "#1d4059"
  night-mint: "#1b443c"
  night-warm: "#4b3a28"
typography:
  display:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "min(14.3vw, 14.75rem)"
    fontWeight: 750
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  project-title:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 4.5rem)"
    fontWeight: 750
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 3vw, 4rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.035em"
  subheading:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
  button-label:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
rounded:
  panel: "clamp(1.5rem, 2.6vw, 2.25rem)"
  menu: "1.5rem"
  image: "1.25rem"
  pill: "99px"
spacing:
  page-margin: "clamp(1rem, 2.8vw, 2.5rem)"
  panel-gap: "clamp(0.75rem, 1.25vw, 1.125rem)"
  panel-padding: "clamp(1.5rem, 3vw, 2.75rem)"
components:
  button:
    backgroundColor: "{colors.button}"
    textColor: "{colors.ink}"
    typography: "{typography.button-label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.75rem"
    height: "3.5rem"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.button-label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.75rem"
    height: "3.5rem"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  panel-deep:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.on-deep}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  panel-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  panel-pale:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  panel-mint:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  panel-warm:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-padding}"
  tech-chip:
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.9375rem"
  menu-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0.625rem 1.125rem"
---

# Design System: Ilyas Aydin

## Overview

**Creative North Star: "Open Sky"**

The page opens under a slow, soft light in blue, mint and warm peach. A very large name stands in front of it. Below, the content sits in large rounded panels, each in one flat colour. At the end the sky returns behind the contact section, so the page closes the way it opened.

Everything moves calmly and comes to rest. Nothing bounces. Night is the same sky after sunset, not a separate design: every colour has a day and a night value, and the switch blends between them.

The owner rejected an orange panel and illustrated patterns. The page must not look like a template, a resume or a terminal.

**Key Characteristics:**

- Soft light at the top and bottom, flat colour in between
- One font family, very large and bold
- Large rounded panels, pill-shaped buttons
- Complete day and night palettes
- Motion that settles and then stays still

## Colors

Cool, pale neutrals with one strong blue and three soft tints taken from the sky. The tokens live in `src/styles/global.css`. The CSS variables have the same names in both themes; the `night-` names in the frontmatter are the values under `[data-theme='dark']`.

### Primary

- **Cobalt** (`--cobalt`): the panel of the first, most important project. Also the skip link, text selection and native form accents.

### Secondary

- **Pale Sky** (`--pale`): the panels of the other projects.
- **Mint** (`--mint`): the Education panel.
- **Warm Light** (`--warm`): the Languages panel. A pale peach by day, a dark brown by night.

### Neutral

- **Ground** (`--ground`): the page background, and the header background after scrolling.
- **Ink** (`--ink`): text, the primary button and the mobile menu button.
- **Panel** (`--panel`): the default panel (Profile, Skills, Certificates) and the open mobile menu.
- **Deep** (`--deep`, text `--on-deep`): the Experience panel. The same as ink by day; a lighter blue-grey by night, so that it stands out from the ground.
- **Button** (`--button`): the secondary button. White by day; by night lighter than every panel, so that it is visible on the sky.
- **Line** (`--line`): 1px dividers on default panels.
- **Muted** (`--muted`): the scrollbar only. Secondary text uses the `.soft` class instead.

### The sky

Four radial gradients over a base colour. `--sky-day` and `--sky-night` hold them; `--sky` is the active one. The hero shader has its own copy as RGB numbers from 0 to 1.

| Light | Position | Day (CSS) | Night (CSS) | Name in the shader |
| --- | --- | --- | --- | --- |
| Base | everywhere | `#dcedf7` | `#0c1a26` | first `vec3 c` |
| Blue | top right | `#7cbcf2` | `#1f5f93` | `high` |
| Light blue | top left | `#a9d8fa` | `#143a5e` | `left` |
| Warm | lower middle | `#ffdcb8` | `#5f4632` | `warm` |
| Mint | lower left | `#bfeedb` | `#134a44` | `green` |

The shader's warm light is slightly pinker (night: also lighter) than the CSS on purpose, because it turns grey when mixed under blue. Its day blue is slightly deeper than the CSS value.

### Named Rules

**The Two Copies Rule.** The sky colours exist in `src/styles/global.css` and again in `src/scripts/sky.ts`, because a shader cannot read CSS. Change both together, for day and for night. The two `theme-color` tags in `src/layouts/Layout.astro` also repeat sky colours (light blue by day, base by night).

**The Flat Panel Rule.** A panel has one flat colour. Gradients belong only to the sky behind the hero and the contact section.

**The Day and Night Rule.** A new colour needs a value in both palettes and readable text on it in both. Full-strength text on the panels has a contrast of at least 6.8:1 today.

## Typography

**Font:** Hanken Grotesk Variable, with `ui-sans-serif, system-ui, sans-serif` as fallback. It is self-hosted through `@fontsource-variable/hanken-grotesk` and imported in `src/layouts/Layout.astro`.

One family does everything. Size and weight make the difference, not a second font.

### Hierarchy

- **Display**: the name in the hero and the Contact heading. On phones (below 700px) the name is on two lines at `min(33vw, 16svh, 9rem)` with line-height 0.84.
- **Project title**: the name of a project. The first project is larger (`clamp(3.25rem, 6vw, 5.25rem)`).
- **Heading** (`.heading`): one per section.
- **Subheading** (`.subheading`): job titles, degrees, skill groups, languages.
- **Lead text**: the most important sentence of a panel is larger than the rest. The first job highlight is `clamp(1.5rem, 2.6vw, 2.375rem)` at weight 700 (1.35rem below 390px, so long German words fit); the first project's summary is `clamp(1.25rem, 2vw, 1.75rem)` at weight 550.
- **Body** (`.body`): normal text. Longer notes stop at 60ch, project summaries at 38em (first project: 27em).
- **Soft text** (`.soft`): 80% of the panel's own text colour, so it works on every panel.

Headings use balanced line breaks. Dates use figures of equal width. Below 360px the text may hyphenate, because long German words do not fit otherwise.

### Named Rules

**The Approved Name Rule.** The hero name goes up to 14.75rem. That is larger than the usual limit for display text, and the owner approved it. Do not reduce it because a checker reports it.

**The Heading Alone Rule.** A section starts directly with its heading. There is no small label above it.

## Layout

One centred column, at most 1520px wide (`.wrap`), with 16px side margins on phones and up to 40px on desktop. The header and the hero content are up to 1632px wide including their own padding.

Panels sit close together with one shared gap (12px to 18px). The Projects heading stands on the ground without a panel and has much more space above it.

| Width | What changes |
| --- | --- |
| 700px | Hero goes from one column to name left, portrait right. Lead project details get two columns. |
| 800px | Skills and Languages use 4 + 8 columns. |
| 1000px | Profile + Experience and Education + Certificates share a row (5 + 7). Projects use 8 + 4, and 6 + 6 from the third project on. The full navigation replaces the menu. |

- From 1000px width and 700px height, the Profile panel stays in view (sticky, 5.5rem from the top) while Experience scrolls past.
- On phones the portrait and the name also scale with the screen height, so that the buttons stay in the first screen. Below 760px height the portrait and the buttons get smaller.
- The hero reaches up behind the 4.5rem header, and its light continues 7rem below the hero and fades out there.

## Elevation & Depth

Panels are flat and have no shadow. Depth comes from colour: ground, panel, sky.

### Shadow Vocabulary

- **Portrait** (`0 30px 60px -20px rgb(10 20 26 / 0.45)`): lifts the photo off the light.
- **Open menu** (`0 24px 60px -20px rgb(10 20 26 / 0.45)`): separates the mobile menu from the page.

**The Two Shadows Rule.** Only things that really float in front of the page have a shadow: the portrait and the open menu.

## Shapes

Large, soft corners. Panels and the portrait share one radius (24px to 36px). A project image inside a panel has a smaller one (20px). Buttons, chips and the menu button are full pills.

Rows inside a panel are separated by 1px lines. On coloured panels the line is mixed from the text colour (24% on the Experience panel). Panels have no border.

The portrait is cropped to 10:13 around the face.

## Components

### Buttons

Calm pills. The primary button is ink with ground-coloured text; the secondary button uses `--button`. Use one primary button per view.

- **Size:** at least 3.5rem high; 3rem on short phones.
- **Hover:** moves up 3px over 0.5s.
- **Active:** shrinks to 97%.
- **Focus:** see The Visible Focus Rule below.

**The Visible Focus Rule.** The focus ring is a 3px outline with 3px distance. It uses `--focus`, or the element's text colour if `--focus` is not set. A pill with light text on a dark fill must set `--focus: var(--ink)`, because the ring is drawn outside the pill and would disappear in the pill's own text colour. The primary button, the menu button and the skip link do this.

### Panels

The `.panel` class plus one background class: `bg-panel`, `bg-deep text-on-deep`, `bg-cobalt text-on-cobalt`, `bg-pale`, `bg-mint` or `bg-warm`. Add `data-settle` for the entry motion.

### Project panel

A panel with a very large title, context and period, summary, features, own role and technologies. The first project is cobalt and wider; the others are pale sky. Image and link are optional, and the panel must look complete without them.

### Technology chips

Small pills at the bottom of a project panel, filled with 13% of the text colour. They are plain text, not links, and have no hover state. Skills are plain text rows, not chips.

### Links

Underlined text. The underline gets thicker on hover (0.06em to 0.13em). The email address in Contact is a link of this kind at a very large size.

### Navigation

A sticky bar, transparent over the hero light. After 24px of scrolling it gets the ground colour as a solid background. Links are underlined on hover; the current language is underlined and bolder. Below 1000px the section links move into a menu that also opens without JavaScript. Below 600px the languages are shortened to EN and DE.

### Theme switch

A half-filled circle in a 44px round button. It turns by 180 degrees when the theme changes.

### Hero light

A small WebGL shader (`src/scripts/sky.ts`) behind the name. The light drifts slowly, gives way near the pointer and comes back to rest. It rises once on load, like a sunrise. It is drawn at a third of the size, at most 30 times per second, and pauses when it is not visible. If WebGL is missing, the CSS sky shows instead. The contact section always uses the still CSS sky.

### Motion

| Motion | Values | Where |
| --- | --- | --- |
| Panel entry | from 80px lower and 95.5% size, 1.1s, `power3.out`, once, when the panel's top reaches 96% of the screen height | `[data-settle]` in `src/scripts/reveal.ts` |
| Hero entry | name and portrait from blurred and transparent to sharp, 1.3s and 1.5s, `--ease-settle` | `src/components/Hero.astro` |
| Hero scroll | name moves up 36px, portrait 84px, tied to the scroll position | `[data-drift]` in `src/scripts/reveal.ts` |
| Theme change | backgrounds 0.9s, text 0.5s; the shader blends by itself | `global.css`, `sky.ts` |

`--ease-settle` is `cubic-bezier(0.16, 1, 0.3, 1)`.

**The Settle Once Rule.** Panels settle into place once and never fade. Their text is readable at every moment, also if the script fails. The panel entry is not tied to the scroll position, so a panel never stops half-way.

**The Sunset Rule.** The theme change is a slow blend everywhere. CSS cannot blend gradients, so the contact section stacks the day sky and the night sky and blends their opacity.

**The Still End State Rule.** With reduced motion, everything shows its final state at once: panels and hero in place, no drift, one still picture of the light per theme.

## Do's and Don'ts

### Do:

- **Do** change the sky colours in `global.css` and `sky.ts` together, for day and night.
- **Do** build new sections from `.panel`, `.heading`, `.subheading` and `.body`.
- **Do** give every new colour a day and a night value.
- **Do** set `--focus: var(--ink)` on dark pills with light text.
- **Do** use `data-settle` for a new panel, and check the page with reduced motion.
- **Do** use `.soft` for secondary text, so that it fits the panel colour.
- **Do** check new text in German on narrow phones (below 360px).

### Don't:

- **Don't** add an orange panel. The owner rejected it. The pale Warm Light panel is fine.
- **Don't** add illustrated patterns or put gradients on panels.
- **Don't** put a small label above a heading.
- **Don't** show skills as bars, percentages or ratings.
- **Don't** reduce the size of the hero name; the owner approved it.
- **Don't** fade panels in, replay their motion or add bouncing.
- **Don't** give panels a shadow or a border.
- **Don't** set a background on `<body>`. It would hide the light behind the contact section.
