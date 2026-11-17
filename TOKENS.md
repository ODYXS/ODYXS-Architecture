# TOKENS

`tokens.css` is every design token of the kit in one block, ready to paste. The values are copied from `design.css` and `patterns/site.css`. Nothing in it is new except two scales that only name values the CSS already uses: z-index and breakpoints.

## How to use it

1. Paste `tokens.css` first in your page CSS, before `design.css` rules and before your own rules.
2. Override per project after it, on the same selectors. Example: a project accent goes on `html.rh`, a Day room on `html.rh[data-mood="day"]`. `patterns/site.css:7-10` does this for the Momentum green, white room and grey ink.
3. Never edit the kit files to change a value. Change it in your own override.
4. It can replace the token part of `design.css:4-42` (the `@property` rules, the `html.rh` block and the two mood blocks) with the same behaviour. It keeps the same selectors: `html.rh`, `html.rh[data-mood="night"]`, `html.rh[data-mood="day"]`.

Groups, in file order: fonts and weights, radii, borders, spacing, durations, easings, icon sizes, shadows (`--sh` is set per mood), gradients, colours for Night and Day, site-layer tokens (`--frost`, `--vt-skel`, `--vt-sheen`), z-index scale, breakpoint list.

Gradient tokens are stop lists, like `--iris`. Write the angle outside: `conic-gradient(from var(--hue), var(--rim-stops))`. If the angle were inside the token, it would be fixed on `html` and the rim could not turn.

## Breakpoints

Custom properties cannot be used inside `@media`. The scale is a list in the comments of `tokens.css`: copy the number. Phone first: `min-width` steps up, `max-width` only for phone fixes.

### Layout steps

| Width | What changes there | File:line |
|---|---|---|
| 480 and below | Narrow phone: bar gets tighter (smaller switch, Menu is an icon), share dialog row stacks | `patterns/site.css:65`, `design.css:132` |
| 599 and below | Compact phone layout: fold, link and team cards become rows, chips in two columns, news skeletons as rows | `patterns/site.css:379` |
| 600 | Card rows go to two columns. The EN / FR switch shows its short names up to 600 | `patterns/site.css:138`, `design.css:108` |
| 700 | Glass card gets more padding, four milestones on one line, an opened team card goes to two columns | `design.css:142`, `patterns/site.css:123`, `patterns/site.css:255` |
| 800 | Card rows with 3, 5 or 6 cards go to three columns | `patterns/site.css:139` |
| 821 | Hero title stays on one line, `.grid.two` goes to two columns | `patterns/site.css:121`, `patterns/site.css:140` |
| 899 and below | The phone layer: plain room with accent glow, tighter rhythm, 40px bar items, sheets for menu and contact | `patterns/site.css:340` |
| 900 | Desktop top bar: three equal cells, nav and language pills show, Menu hides | `patterns/site.css:75` |
| 1100 | Card rows show their full count (`--n`) on one line | `patterns/site.css:141` |

The step from phone to desktop is 899 / 900. 800 to 900 is the middle zone: three card columns arrive at 800, the hero title at 821, the desktop bar at 900.

### One-off fix-ups

These patch one component. Do not copy them as steps.

| Width | What changes there | File:line |
|---|---|---|
| 359 and below | Policy chips go to one column | `patterns/site.css:417` |
| 420 and below | Milestones get less padding and a smaller label | `patterns/site.css:122` |
| 721 | Footer goes to three columns | `patterns/site.css:292` |
| 721 to 860 | Footer address may wrap | `patterns/site.css:293` |
| 861 to 1000 | Footer address gets a smaller font | `patterns/site.css:294` |

## Other media queries

| Query | Use | File:line |
|---|---|---|
| `(hover:hover)` | Every hover effect (lift, underline, arrow slide, button fill). Touch devices never get them. | `patterns/site.css:51`, `147`, `162`, `174`, `194`, `201`, `213`, `218`, `252`, `301`, `330` |
| `(hover:none)` | Resets the kit pill hover so it does not stick after a tap, and shrinks the pill on press | `patterns/site.css:303` |
| `(prefers-reduced-motion:no-preference)` | Smooth scroll, and the springy Night / Day switch thumb | `patterns/site.css:12`, `59` |
| `(prefers-reduced-motion:reduce)` | Turns off all animation and transition, and shortens page-change fades to `--dur-2` | `patterns/site.css:455` |

Wrap any new hover effect in `(hover:hover)` and any new motion so that it stops under `reduce`.

## z-index scale

Use `var(--z-name)`. A page stacks only these nine values. 1 to 3 order the layers inside one glass piece (each `.lg` makes its own stack with `isolation:isolate`). 20 and up stack whole pieces.

| Token | Value | Role | File:line |
|---|---|---|---|
| `--z-under` | -1 | Behind the page: the phone accent glow | `patterns/site.css:341` |
| `--z-low` | 1 | Just above the fill: dock bubble, iridescent glow, team links, the float box in a page change | `design.css:94`, `design.css:63`, `patterns/site.css:403`, `patterns/site.css:440` |
| `--z-rim` | 2 | The glass rim | `design.css:57`, `design.css:80` |
| `--z-content` | 3 | Text and icons on the glass: pill content, switch buttons, bar separator, fold close button | `design.css:75`, `design.css:109`, `design.css:138`, `patterns/site.css:203` |
| `--z-lifted` | 20 | An opened card over its row | `patterns/site.css:193` |
| `--z-shell` | 29 | The glass shape drawn by JS, one under the bar | `patterns/site.css:100` |
| `--z-bar` | 30 | Top bar, title blob, floating contact pill | `patterns/site.css:30`, `87`, `297` |
| `--z-dialog` | 60 | Dialogs and the phone menu sheet | `design.css:114` |
| `--z-skip` | 70 | Skip link | `patterns/site.css:26` |

The kit CSS still writes these numbers by hand. The tokens name them for new code. If you change one, change the others in order.

## When to add a token

- Add one when a value is used in three or more places, or must change per project or per mood.
- Add it only if the value already exists in the CSS. Do not invent a new number to fill a gap.
- A one-off (a single width, a single colour for one component) stays where it is, with a comment. The one-off breakpoints above are the model.
- Put a per-mood value in the Night and Day blocks, not in `html.rh`.
- Name it by role (`--z-bar`), not by value (`--z-30`).
