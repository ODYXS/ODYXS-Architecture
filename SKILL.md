---
name: ODYXS-Architecture
description: The ODYXS design and build signature. Liquid glass, Night and Day moods, Geist only, a fluted glass room, the ODYXS logo method, the Momentum site layer (top bar, title blob, fold cards, overlays, page transitions) and the build and deploy conventions. Use when asked to build, rebuild or copy a site or page "with my design", "in the ODYXS style" or "in the Revision Hub style", when given a link to rebuild in this look, when making a logo the ODYXS way, or when starting a new ODYXS site.
---

# ODYXS-Architecture

The design and build signature of ODYXS. It is the look of https://revision-hub.fr/: liquid glass over a deep Night room or a
pale Day room, one typeface, one scale for everything. This skill turns a link, a page or an idea into that look. It also says
how to draw the logo and how to build, test and deploy the site. The kit was last synced on 13 November 2026 (fluted glass,
slidable Night / Day, equal-cell top bar, glass card). The Momentum site layer was taken from the momentum-site commit 58bbe39
(14 November 2026). Revision Hub's own additions of 10 December 2026 (one shared bar height, edge to edge header with blur fade, quiz foot between the round buttons, Off | On setting row, locked pill, blocked-page card, verified checkmark, endless list carousel, bubble morph, installable app) are in COMPONENTS.md section 7 and HUB.md section 10.

## Files in this skill

| File or folder | What it is | Read it when |
|---|---|---|
| `design.css` | The whole kit stylesheet: tokens, glass, pills, docks, top bar, glass card, Night / Day switch, dialogs | Always |
| `design.js` | The Night / Day choice, the switch (click, arrow keys, slide), the glass lens | Always |
| `flute.js` | `mountFlute()`: the fluted glass room behind the page (WebGL, with a CSS stand-in) | The page has a landing or hero room |
| `demo.html` | Every part of the kit on one page | Before building, to see the look |
| `tokens.css` and `TOKENS.md` | One paste-ready token block (colours for Night and Day, radii, spacing, motion, shadows, gradients, z-index scale) and the breakpoint scale | Starting a project, or setting overrides |
| `COMPONENT-LIBRARY-LIST.md` | The index: every component by the task it fits (action, setting, list, card, form, dialog, quiz, status, bars, floating buttons, installable app), with its markup, size and source file | **First**, whenever the task builds or restyles any UI: pick the component here, then open the file it points to |
| `COMPONENTS.md` | Every component with its states (hover, active, focus, current, disabled) and the form controls | Building or restyling a component or a form |
| `HUB.md` | Revision Hub parts not in the kit: course shell and tabs, carousel, hub-to-course transitions, quiz and flashcard UI, account, motion inventory | Building a course or app style site |
| `patterns/` and `PATTERNS.md` | The site layer from Momentum (`site.css`, `site.js`, `head-transitions.js`) and its catalog with line numbers | A full site: top bar, title blob, fold cards, overlays, page transitions |
| `LOGO.md` and `logo/` | The logo method, the E1 files, glass tile, tab icon, intro video, `render.py`, the Orchestra example | Making a mark, a tab icon or an intro |
| `BUILD.md` | Stack, commands, tests, deploy, languages, code conventions, new-site checklist | Starting, building, testing or deploying a site |
| `README.md` | Install and overview for the GitHub repo | Not needed to build |

## Identity in five rules

1. **Glass over a room.** Glass (`.lg`) floats over a Night or Day room, plain or fluted. Lives in `design.css`, `flute.js`.
2. **Night and Day, both, always.** `<html class="rh" data-mood="night|day">`, set by `design.js`. Every new visual works in both.
3. **One typeface: Geist.** Weights 300 to 700 (`--w-*`). No second face, no monospace. Lives in `design.css`.
4. **One scale of tokens.** Radii, spacing, motion, icons, shadows come from custom properties. No new numbers. `design.css`.
5. **Nothing runs at rest.** Animation plays on a change only, and every motion respects `prefers-reduced-motion`.
   Lives in `design.css`, `patterns/site.css` (reduced-motion block), `BUILD.md` section 7.

## Workflow when given a link

1. **Read the site.** With the browser tools: open the link, take the page text and structure (`get_page_text`, `read_page`), and
   screenshots at 1280 and 390 px wide. List the pages or sections, the navigation, every component (hero, cards, forms, tables,
   tabs, dialogs), the interactions and the content. Look at every page the user names, or the main ones if none.
2. **Map, do not trace.** Keep the structure, the information, the features and the behaviour. Drop the source's colours, fonts,
   radii, shadows and layout habits: those come from this design. Match each part to one below (a nav bar is a glass dock,
   buttons are pills, a card is glass or content glass, a switch is the segmented control, a modal is the dialog).
3. **Pick components from the list.** Open `COMPONENT-LIBRARY-LIST.md`, match each need of the page to a listed component, and open the file it names for the markup and sizes. Then check nested shapes with the corner radius harmonizer (COMPONENTS.md section 8).
4. **Choose layers.** A simple page takes the kit only. A full site with a top bar, a title blob, fold cards, overlays and
   page transitions takes the kit plus `patterns/`: read `PATTERNS.md`, then lift only the blocks the page needs.
5. **Build** plain HTML, CSS and vanilla JS, no framework, no CDN. The only outside request is Google Fonts for Geist
   (`family=Geist:wght@300..700`). Copy `design.css` and `design.js` in and inline them (and the site layer if chosen), one self-contained
   page, then the page's own CSS written on the tokens. Make the project's own logo with `LOGO.md`. Build and test as `BUILD.md` says.
6. **Check** at 360, 390 and 1280 px, in Night and in Day: no sideways scroll, readable text, visible focus, nothing clipped.
7. **Say what was copied and what was changed.** Mention anything you could not reproduce.

## Rights

A copy of someone else's site is for the user's own site, or with the owner's permission, or for a private mockup.
Reproduce the structure and function, but write your own wording or placeholders and use the user's own images and logo; never
carry over another party's logo, brand name, artwork or long text unless the user says it is theirs. If it is not clear whose
site it is, ask once.

## The system (all of it is in `design.css`; use the tokens, never new numbers)

- **Typeface:** Geist only. Hierarchy from weight (300 light, 400 regular, 500 medium, 600 semibold, 700 bold, `--w-*`), size,
  letter spacing (headings about -0.02 to -0.03em, small caps labels +0.06em) and line height (body 1.55, headings 1.05 to 1.2).
  Figures use tabular numerals. No second face, no monospace. Body 16 px; titles large and tight (the hub's is 79 px).
- **Rooms:** Night `--rh-room #0a0d1a`, ink `#f1f3fb`, muted `#a3abc6`. Day room `#e6e9f1`, ink `#10152a`, muted `#4f5873`.
  Both always work (`<html class="rh" data-mood="night|day">`, `design.js` sets it). One accent, `--accent #0f9d6b` (green), or the
  colour of the section; filled buttons use `--accent-fill` with white text. The iridescent rim colours (`--iris`) mark only the
  main action. Semantic colours (good, bad) stay separate from the accent.
- **Radii:** `--r-xs 6`, `--r-sm 10`, `--r-md 14`, `--r-lg 20`, `--r-xl 28`, `--r-pill 999`. Controls and bars are pills; cards
- **Corner radius harmonizer:** inner radius = outer radius - the gap between them (never below 0); a control inside a pill bar is `bar height - 2 x gap` high and a pill itself, so the ring is even on all four sides. Values, CSS and a console check: COMPONENTS.md section 8.
  20 to 28. Nested shapes are concentric (inner radius = outer radius - padding).
- **Borders:** `--bw 1px` hairline, `--bw-strong 2px`, `--bw-rim 1.2px` for the glass rim. Focus ring: 2.5 px, `--ink`, offset 3.
- **Spacing:** `--sp-1..6` = 4, 8, 12, 16, 24, 32 px, used for gaps. Card padding 20 px, air over a card's button 16 px.
- **Motion:** `--dur-1..4` = .2, .4, .7, 1.1 s. Easings: `--ease` (settle), `--spring`, `--soft-spring`, `--glide`. Hover lifts a
  pill 2 px and scales 1.03; press scales .97. Views rise 10 px. A page at rest runs no animation. Respect
  `prefers-reduced-motion`.
- **Icons:** `--ic-sm 14`, `--ic-md 18`, `--ic-lg 20`, stroked (stroke 1.9 to 2, round caps and joins), inheriting the ink.
- **Shadows:** `--shadow-1..3`, soft, tinted by the room (`--sh`).
- **Glass (`.lg`):** about 70% frost and 30% refraction. A 16 px blur with saturation 1.6 keeps text readable (12 px under the
  lens, `.refract`, added by `design.js` on Chromium: a faint turbulence, scale 9). The edge catches light three ways: a bright
  line along the top, a softer reflection along the bottom, a glow just inside the rim, plus the `::before` rim. Text on glass
  stays `--ink` and meets 4.5:1.
- **Fluted glass room (`flute.js`):** the background of the hub since 13 November. `mountFlute({ around, accent, clear, reed,
  strength, animate })` puts one fixed canvas behind the page: a clear middle with a soft accent glow, then vertical glass
  reeds on both sides (40 px, each a small lens over the accent light, which is strongest at the screen's edges; fine bright
  hairlines where two meet, a little grain). Under 700 px, given `around` (the main card), the reeds become rings that follow
  its rounded outline. It draws only when something changes (resize, Night / Day, the card moving); `animate: true` adds a
  slow light wave, never under reduced motion. Glass cards over it should be a little more opaque than usual. Use it for a
  landing or hero room; behind a long scrolling page keep the reeds in the margins outside the content column, e.g.
  `mountFlute({ clear: W => Math.min(1120, W - 32) / 2 })`. Without WebGL a static striped stand-in takes its place.
- **Parts:** `.pill` (glass button; add `.irid` for the main action), `.dock` (a glass capsule of arrows, dots or tabs),
  `.topbar` (`class="topbar lg"`: a centred capsule whose two side items take equal cells, so the middle one, usually the
  Night / Day switch, sits at the exact middle; `.sep` is its hairline; on the hub it is as wide as the card's main button and
  drops words to icons where they do not fit), `.seg[role=radiogroup]` with a `.thumb` (the language switch, and with `.mode`
  the Night / Day switch: `design.js` wires every `.seg.mode` itself, click, arrow keys, or slide the thumb sideways and the
  mood follows it across the middle; `mountMood(host)` builds one), `.glass-card` (`class="glass-card lg"`: the hub's About
  card, a centred column holding `.eyebrow` (small caps label after an accent dot), `.display` (the big headline: `<b>` bold,
  `.lite` light, `<em>` the accent word) and `.lede` (the muted paragraph), then a `.pill.irid`), `.share-ov` / `.share-box`
  (the dialog: nearly opaque glass over a blurred room).
- **Not part of the kit:** the Revision Hub name and its E1 logo (the R with the H cut into it) belong to Revision Hub. A new
  project uses its own name and makes its OWN mark with the method in `LOGO.md`.
- **Layout rules:** a switch or bar that must sit in the middle is centred mathematically: equal cells either side of it (grid
  `1fr auto 1fr`), so the sides weigh the same. Cards have one padding on top, sides and bottom. Short plain UI copy, real
  `<button>`s and links, aria labels, a first-class phone layout (a side gutter of at least 16 px, no horizontal scroll at 360).

## Two layers

- **Layer 1, the kit:** `design.css`, `design.js`, `flute.js`. Never edited. Byte-identical across projects, so an update drops in.
- **Layer 2, the site layer:** `patterns/`, copied from Momentum and not edited here. Lift only what the page needs; `PATTERNS.md`
  gives the line ranges, the markup contract and the blocks that are Momentum-only.
- **Rule:** a project overrides tokens only (accent, Day room), first in its own site stylesheet, after the kit. It never edits
  the kit files. The site layer adds three tokens of its own: `--frost`, `--vt-skel`, `--vt-sheen`; a new project sets all three
  for Night and Day. White text on `--accent-fill` keeps 4.5:1.

Where Revision Hub and Momentum differ, the default is the Revision Hub signature (from `PATTERNS.md`, "Contradictions"):

| Topic | Revision Hub (default) | Momentum | Default chosen |
|---|---|---|---|
| Accent | `#0f9d6b` | `#42d728`, Day `#1f8a35` | Signature. A project overrides the token. |
| Day room and ink | Room `#e6e9f1`, ink `#10152a` | Room `#ffffff`, ink `#333333` | Signature. A project overrides the tokens. |
| Main action | Iridescent rim on `.irid` | No rim; `.cta` is accent-tinted glass with an accent outline | `.irid`. The `.cta` pill is a per-project override. |
| Glass blur | Live blur on every `.lg`, 16 px | Static glass for cards in the flow; live blur only on the bar, floating pill, open panels, dialogs | Live blur on floating glass. Static cards are an override when many cards cost frames. |

## Signature features (and where each lives)

- **Night / Day remembered, follows the system, slidable switch.** Saved in `localStorage` under `site-mood`; with nothing saved
  it follows `prefers-color-scheme`. `design.js` (the `.seg.mode` wiring), `design.css` (the switch). Switch feel (press
  squeezes the thumb, drag resists, release springs): `patterns/site.js:19-58`.
- **Glass lens on Chromium.** `design.js` adds `.refract`; other browsers get frost and edge light only. `design.css`.
- **Fluted glass room.** `flute.js`, `mountFlute()`. Phone fallback: under 700 px the reeds become rings around `around`; the
  site layer mounts the room from 900 px only and gives phones a plain room (`patterns/site.css:338-343`).
- **Fold card morph.** A card lifts out of its slot and morphs into a glass panel over its row. `patterns/site.css:178-207`,
  `patterns/site.js:100-194`.
- **Overlays that grow out of their button.** Dialogs and the menu sheet grow from the opener and shrink back into it.
  `patterns/site.css:309-320`, `patterns/site.js:60-98`.
- **Night / Day swap in one view transition.** A compositor cross-fade, not every element easing. `patterns/site.js:7-17`,
  `patterns/site.css:451-452`.
- **Page-to-page view transitions with box skeletons.** The title blob drops in, the logo slides, glass boxes reshape as empty
  skeletons. `patterns/head-transitions.js`, `patterns/site.css:419-449`.
- **Intro video.** `logo/intro/` (`intro.js`, `intro.css`, `revision-hub-intro.mp4`). Plays once per tab, skippable; details in
  `LOGO.md` section g.
- **English / French switch.** `BUILD.md` section 5 (Revision Hub: saved `ui-lang`, one `english||français` pair per line).
- **Not found in the code:** a custom cursor, sound or easter eggs. `design.css`, `design.js`, `flute.js`, `patterns/` and
  `logo/intro/` were searched. There is only `cursor:pointer` and `cursor:grabbing`, and the intro video is muted. Do not add them.

## Logo

E1 is a solid R with the H of Hub cut into it by an SVG mask (two full-height "reeds" and a crossbar), one colour, in a
`100x100` box, no gradient. Four variants: black, white, black on white, white on black (`logo/e1/`, SVG and 1024 px PNG). The
browser tab icon is `logo/tab-icon.svg`: E1 cropped to `viewBox="13 13 74 74"`, black on a light tab bar, white on a dark one.
E1 stays with Revision Hub; a new project draws its own mark with the recipe in `LOGO.md` section e. Client logos are placed per
`LOGO.md` section g and are never copied into the kit.

## Build and deploy

Plain HTML, CSS and vanilla JS. Each page is one self-contained HTML file, inlined by a Python build script (standard library
only). Sites go from the GitHub account `ODYXS` to Cloudflare Pages. Commands, tests, deploy settings, languages and the
new-site checklist are in `BUILD.md` (section 8 is the checklist).

## Do

- Use the tokens (`--sp-*`, `--r-*`, `--dur-*`, `--w-*`), never a new number or a colour that already has a token.
- Use Geist only, weights 300 to 700, with tabular numerals for figures.
- Build Night and Day together and check both.
- Load nothing from a CDN. The Geist link from Google Fonts is the only outside request.
- Ship one self-contained HTML file per page, CSS and JS inlined.
- Check 360, 390 and 1280 px: no sideways scroll, visible focus, text at 4.5:1.
- Override tokens in the site stylesheet and lift from `patterns/` only what the page needs.
- Make a new logo with `LOGO.md` and name the project with its own name.

## Don't

- Do not edit the kit files (`design.css`, `design.js`, `flute.js`) or build output (`dist/`, `website/revision-hub/`).
- Do not reuse E1 or the Revision Hub name for another project.
- Do not put a gradient, shadow, glow or outline on the solid mark.
- Do not put the rainbow rim on every control. The rim (`.irid`) is for the main action.
- Do not run animation at rest or skip `prefers-reduced-motion`. Do not add a framework, a bundler or a second typeface.
- Do not copy another party's logo, brand name, artwork or long text unless the user says it is theirs.
- Do not copy a Momentum-only block (milestones, team cards, legal prose, the green palette) as if it were reusable.

## Apply-it prompt

Paste this into a new project so an AI rebuilds the style:

```text
Build this project in the ODYXS style.
1. Read ~/.claude/skills/ODYXS-Architecture/SKILL.md first. Follow the file it names for each step.
2. Copy design.css, design.js and flute.js from that folder into the project. Never edit them.
3. Apply the five identity rules: glass over a room, Night and Day both, Geist only, tokens only, nothing runs at rest.
4. Start from the Starting page in SKILL.md. For a full site (top bar, title blob, fold cards, overlays, page transitions),
   lift the blocks you need from patterns/ and follow PATTERNS.md.
5. Set this project's own accent and Day room as token overrides in its site stylesheet. Do not touch the kit.
6. Make a new logo for this project with the method in LOGO.md. Do not reuse E1. Do not copy any client logo.
7. Write plain HTML, CSS and vanilla JS, one self-contained HTML file per page. No CDN except the Geist font link.
8. Build, test and deploy as BUILD.md says: a Python build script and a check script that ends with ALL GREEN.
9. Check 360, 390 and 1280 px in Night and in Day: no sideways scroll, visible focus, text at 4.5:1.
10. At the end say what you copied, what you changed and what you could not reproduce.
Project: <name, content, languages, accent colour>
```

## Starting page

```html
<!doctype html>
<html lang="en" class="rh">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>…</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap">
<style>/* paste design.css, then the page's own CSS on the tokens */</style>
<script>/* paste design.js */</script>
</head>
<body>
  <nav class="topbar lg" aria-label="Site">
    <a class="pill" href="#">Home</a>
    <div class="seg mode" role="radiogroup" aria-label="Theme"><span class="thumb" aria-hidden="true"></span>
      <button type="button" role="radio" data-mood="night">Night</button><button type="button" role="radio" data-mood="day">Day</button></div>
    <a class="pill" href="#about">About</a>
  </nav>
  <main>
    <section class="glass-card lg" id="card">
      <p class="eyebrow"><i aria-hidden="true"></i><span>Who we are</span></p>
      <h1 class="display"><b>Bold words,</b> <span class="lite">light <em>accent.</em></span></h1>
      <p class="lede">One short paragraph.</p>
      <a class="pill lg irid" href="#">Main action</a>
    </section>
  </main>
  <script>/* paste flute.js */ mountFlute({ around: document.getElementById('card') });</script>
</body>
</html>
```
