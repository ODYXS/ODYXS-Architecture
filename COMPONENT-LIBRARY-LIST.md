# Component Library List

The index to read FIRST when a task builds or restyles any UI in the ODYXS / Revision Hub look. Find the need in the left column, take the component, then open the file named on the right for the exact markup, sizes and states. Do not invent a new control when one is listed.

## How to use it

1. Write down what the screen needs (an action, a setting, a list, a form, a status...).
2. Find each need below. Take the component; copy its markup and tokens from the file in the last column.
3. Apply the rules at the end (sizes, radius harmonizer, both moods, phone, reduced motion).
4. If nothing fits, say so, build the smallest new part from the tokens, and add it to this list and to COMPONENTS.md section 7 afterwards.

Where the file is `design.css` or `design.js` it is the kit (never edited). `base/`, `hub/`, `fb/`, `ask/` and the course heads are Revision Hub's source (not in this skill; see COMPONENTS.md and HUB.md for their values).

## Actions

| Need | Component | Markup and size | Where |
|---|---|---|---|
| A normal button or link | Plain pill | `a.pill.lg` or `button.pill.lg`, min-height 46px, radius `--r-pill` | COMPONENTS.md section 1, `design.css` |
| The one main action on a view | Iridescent pill | `.pill.lg.irid` (rim `--iris`). Only the main action gets the rainbow rim | COMPONENTS.md section 1 |
| Main action, calm site | Accent pill | `.pill.cta` (patterns) | PATTERNS.md |
| Action that cannot run here | Locked pill | `button.pill.lg.irid.plan-cta.sw-lock[disabled]`, lock icon + short word | COMPONENTS.md section 7 |
| Full-width action at a card's foot | Plan CTA | `.pill.lg.irid.plan-cta`, height 48px, width 100% | `hub/hub.css`, section 7 |
| Pair of equal pills (legal, links) | `.legal-pills` | COMPONENTS.md section 9 |
| Round icon button | Round glass button | 40px, `--glass`, rim `0 0 0 1px --hair`, icon `--ic-md` (`.rh-full`, `.rv-arrow`) | `base/base.css`, `fb/feedback.css` |
| Dialog buttons | `.share-btn`, `.share-btn.main` | min-height 42px | COMPONENTS.md section 4 |
| Floating help or settings button (corner) | Ask AI bubble, cookie dot | height `--bar-h` 48.6px, circle on phones, capsule with label on desktop | `ask/ask.css`, `base/cookies.css`, section 7 |

## Navigation and bars

| Need | Component | Markup and size | Where |
|---|---|---|---|
| Top bar of a course page | `.top` > `.rh-top.lg` | height `--bar-h`, back pill, brand, actions, Night / Day | HUB.md section 2, `base/base.css` |
| Section tabs | `.tabs.dock.lg` with `.tab` and `.dock-bubble` | height `--bar-h`, scrolls sideways on phones | COMPONENTS.md section 2, HUB.md section 2 |
| Header that content slides under | Header band | `.top` with `::before` band and `::after` blur fade, edge to edge | COMPONENTS.md section 7 |
| Site top bar (marketing site) | `header.topbar.lg` | equal side cells, switch at the exact middle | PATTERNS.md |
| Back to the course list | Back pill in the top bar, `data-hub` | `a.pill.lg.rh-back` | HUB.md section 4 |
| Page foot | `.rh-foot` | added by `RH.shell` under `#app` | HUB.md section 2 |

## Switches and settings

| Need | Component | Markup and size | Where |
|---|---|---|---|
| Two choices, one on | Segmented switch | `.seg[role=radiogroup]` + `.thumb` + two `button[role=radio]` | COMPONENTS.md section 2 |
| Night / Day | `.seg.mode` (wired by `design.js`) | 84 x 44px, slidable | COMPONENTS.md section 2, `design.js` |
| Language | `.seg.lang` | EN / FR | COMPONENTS.md section 2 |
| A setting with a title, a status line and Off / On | Setting row | `.pn-notify` + `.seg.push` | COMPONENTS.md section 7 |
| One choice from a list | Picker | `.rh-pick` wrapping a `select` (`RH.pick`) | COMPONENTS.md section 5 |
| Toggle chip (filters, chapters) | Chip | `.chip[aria-pressed]` | COMPONENTS.md section 3 |
| Checkbox | Native, `accent-color:var(--accent)`, 20px | `.acct-terms input` | COMPONENTS.md section 5 |

## Cards and lists

| Need | Component | Markup and size | Where |
|---|---|---|---|
| Centred intro card | Glass card | `.glass-card.lg` with `.eyebrow`, `.display`, `.lede`, a pill | COMPONENTS.md section 3, `design.css` |
| Content block | Content card | `.card` (radius `--r-lg`, padding 20px) | COMPONENTS.md section 3 |
| Pricing or plan card | `.plan` | list + `.plan-cta` at the foot | `hub/hub.css` |
| Expand in place | Fold card | `details.card` | COMPONENTS.md section 3, PATTERNS.md |
| A long list of cards, one at a time | Endless carousel | `.rv-wrap` / `.rv-view` / `.rv-track` / `.rv-dock` | COMPONENTS.md section 7 |
| Course chapters, sessions | Chapter carousel | same movement; arrows, drag, wheel, keys | HUB.md section 3 (macro and pol heads) |
| A review | Review card | `.fb-rev` with stars, name, `.fb-tick`, tag, date | `fb/feedback.css`, COMPONENTS.md section 7 |
| Loading placeholder | Skeleton | `.skel` | COMPONENTS.md section 3 |
| Dashboard numbers | Tiles, column chart, bars | `.dash-*` | HUB.md section 6 |
| Admin-only controls | `.dash-admin` row, `.fb-adm` buttons | COMPONENTS.md section 9 |
| Version history | Patch-notes tree | `.pn-card` with `.pn.big`, `.pn.small` in `li.pn-g` | COMPONENTS.md section 9 |
| Fold the older items | Fold toggle | `.pn-toggle` + `.pn-fold` (grid rows 0fr to 1fr) | COMPONENTS.md section 9 |

## Forms

| Need | Component | Where |
|---|---|---|
| Text input, textarea, label, error | `.field` (ready-made) | COMPONENTS.md section 5 |
| Sign in card | `.acct` | HUB.md section 6 |
| Star rating | `.fb-star-in` radiogroup of star buttons | `fb/feedback.js` |
| Messages | `.fb-err` (bad), `.fb-ok` (good), `.share-msg`, `.acct-msg` | COMPONENTS.md sections 4 and 5 |

## Dialogs and overlays

| Need | Component | Where |
|---|---|---|
| Dialog that grows from its button | `.share-ov` + `.share-box` | COMPONENTS.md section 4 |
| Review dialog | `.fb-ov` + `.fb-dlg` | `fb/feedback.css` |
| Cookie choice | `.cc.lg` (bar, panel, dot, one surface that morphs) | `base/cookies.css`, `base/cookies.js` |
| Chat panel | Ask AI panel | `ask/ask.css` |
| Notification opt-in | Pop-up merged with Review & Contact | HUB.md section 10 |
| Menu sheet on phones | `.share-box` as a sheet | PATTERNS.md |
| Permission request pop-up | `.push-ask` with `.push-b` buttons | COMPONENTS.md section 9 |

## Quiz and study

| Need | Component | Where |
|---|---|---|
| Question card with right / wrong | `.qcard`, `.opt`, `.verdict` | COMPONENTS.md section 5 (Quiz option buttons), HUB.md section 5 |
| Progress bar + count + Submit | Quiz foot `.mq-foot` | COMPONENTS.md section 7 |
| Result badges | `.pill-ok`, `.pill-no`, `.pill-skip` | `base/base.css` |
| Score screen | Score ring + domains | HUB.md section 5 |
| Learn chapters | Chapter slides | HUB.md section 3 |

## Scrolling

| Need | Component | Where |
|---|---|---|
| Page scrollbar in the glass look | `.rh-sb-track` / `.rh-sb-thumb` (`base.js` builds it) | COMPONENTS.md section 9 |
| Fade at the edges of a scroller | `data-fade` on a dock, or a 6% mask on a carousel view | COMPONENTS.md sections 2 and 7 |

## Status, blocking and install

| Need | Component | Where |
|---|---|---|
| "Posted from an account" proof | Verified checkmark `.fb-tick` | COMPONENTS.md section 7 |
| Action not available on this device | Locked pill + blocked-page card `.phone-block` | COMPONENTS.md section 7 |
| Phone gate | one media query: `(max-width:700px), (pointer:coarse) and (max-height:500px)` | HUB.md section 10 |
| Installable app | manifest + 4 icons + service worker | HUB.md section 10 |
| Bubble that turns into another bubble | Morph with WAAPI | HUB.md section 10 |
| Disabled state | `.plan .plan-cta:disabled` as the model | COMPONENTS.md "What exists for disabled" |

## More by task (full sweep)

| Need | Component | Where |
|---|---|---|
| Cookie or consent choice | `.cc` bar / panel / dot | COMPONENTS.md section 10 |
| Chat assistant | `.ask-fab`, `.ask-panel`, `.ask-msg` | COMPONENTS.md section 10 |
| Chapters or steps, round without end | Chapter slider `.chapslide` | COMPONENTS.md section 10 |
| Timed test | Exam screens `.exam-*` | COMPONENTS.md section 10 |
| Calculator | `.kcalc` | COMPONENTS.md section 10 |
| Case worksheet with a live sheet and score | `.fx-*` | COMPONENTS.md section 10 |
| Replica of a desktop app inside the page | `.emu-host` with Word or Univer | COMPONENTS.md section 10, HUB.md |
| Charts and activity strip | `.dash-*` SVG | COMPONENTS.md section 10 |
| Icon and word that swap in a button | `.bm-*` | COMPONENTS.md section 10 |
| Card that shows different text per mode | `.on-*` classes | COMPONENTS.md section 10 |

## External libraries to browse (inspiration and source)

The user adds links here. Use them to find a part the list does not have, then rebuild it in the ODYXS look (tokens, Geist, glass, both moods). Never load them from a CDN or add their framework: copy the idea, or inline an SVG after checking its licence, and say what was taken.

| Site | What it is | Use it for | Watch out |
|---|---|---|---|
| https://ruixen.com/ | Marketing UI for shadcn (React, Tailwind v3 or v4, Radix or Base UI): 240+ free sections and components (hero, pricing, footer, navbar, FAQ accordion, comment thread, breadcrumb dropdown, banner countdown, badge morph, rising glow) plus Pro templates. Free generators for glassmorphism, CSS gradients, Tailwind shadows | Layout ideas for landing sections and small components; the glassmorphism generator to compare glass values | React and Tailwind: do not install. Rebuild in plain HTML, CSS and JS on the kit tokens. Pro parts are paid |
| https://www.runeicons.com/ | Open-source icon set, one glyph in five styles (outline, duotone, fill, pixel, glass), 24px grid, 2px stroke, copy as SVG or JSX, editable in the browser | Icons for new controls. Outline matches the site's stroked icons (`--ic-*`, stroke 1.9 to 2, round caps and joins) | Check the licence before copying. Inline the SVG, recolour with `currentColor`, no icon font, no CDN. Use one style only |

To add more later: one row per site, same four columns.

## Rules that apply to every pick

1. **Heights.** Bars and the corner round buttons share `--bar-h` (48.6px) and `--r-pill`. A control inside a bar is `--bar-h - 2 x --bar-pad` high.
2. **Corner radius harmonizer.** A shape inside a shape: inner radius = outer radius - gap (never below 0); inner pills inside a pill bar get equal gaps on all four sides. Run the console check in COMPONENTS.md section 8 after building.
3. **Tokens only.** Radii `--r-*`, spacing `--sp-*`, motion `--dur-*`, icons `--ic-*`, shadows `--shadow-*`. No new numbers.
4. **Both moods.** Check Night and Day.
5. **Phones.** Check 360, 390 and 1280px. No sideways scroll. Round buttons (Ask AI, cookies) never sit on top of content or bars: bars end before them.
6. **Focus and labels.** Real `button` or `a`, an `aria-label` on icon-only controls, the global 2.5px ink focus ring.
7. **Motion.** Plays on a change only, with a reduced-motion fallback.
8. **State is real.** A switch or badge shows what is true (permission, login, subscription), not what was last clicked.
