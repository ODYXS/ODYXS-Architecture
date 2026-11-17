# Logo method

How the Revision Hub logo is built, and how to make a new project's logo the same way. Every number below comes from a file in `logo/` or from a Revision Hub / Momentum source file named next to it. Where a line is my own advice and not in the code, it says "Recommendation (derived, not in the code)".

The Revision Hub name and its E1 logo belong to Revision Hub (see `SKILL.md`). Another project uses its own name and logo, made with this method.

## a) What the signature is

- A flat, solid glyph in one colour (black or white), drawn in a `100x100` viewBox.
- The initials are built from primitives: a path, a circle, rectangles, rounded rectangles. No font, no stroke on the main mark.
- Cuts are made with an SVG `mask`: a white rectangle plus black "reeds" (thin full-height slots). They echo the fluted glass room behind the page: `flute.js` draws vertical glass reeds, 40 px wide (`SKILL.md`).
- No gradient and no shadow on the main mark. The glass tile (section d) is a separate app-icon variant.

## b) E1 construction (the signature logo)

E1 is a solid R with the H of Hub cut into it. Dated 13 November 2026 in the Revision Hub `CLAUDE.md`. Exact contents of `logo/e1/revision-hub-logo-e1-black.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><mask id="m"><rect width="100" height="100" fill="#fff"/><rect x="33.4" y="0" width="7.6" height="100" fill="#000"/><rect x="55" y="0" width="7" height="100" fill="#000"/><rect x="34" y="32.5" width="28" height="7" fill="#000"/></mask></defs><path transform="translate(1 0)" fill="#000" d="M18 14H52A22 22 0 0 1 60 56.5L80 86H59L41 58H34V86H18Z" mask="url(#m)"/></svg>
```

The R path, `M18 14H52A22 22 0 0 1 60 56.5L80 86H59L41 58H34V86H18Z`, step by step:

| Part | Numbers |
|---|---|
| Stem | `x` 18 to 34 (16 wide), top `y` 14, bottom `y` 86 |
| Top edge | `H52`, from `x` 18 to 52 at `y` 14 |
| Bowl | one arc, radius 22, from (52, 14) to (60, 56.5). It is solid: the R has no hole |
| Leg, outer edge | straight line from (60, 56.5) to (80, 86) |
| Leg foot | `y` 86, `x` 59 to 80 (21 wide) |
| Leg, inner edge | from (59, 86) up to (41, 58), then `H34` is the underside of the bowl at `y` 58 |

The glyph is 62 wide (`x` 18 to 80) and 72 high (`y` 14 to 86).

The mask has one white `100x100` rectangle (everything stays) and three black rectangles (everything under them is removed):

| Cut | Numbers | Role |
|---|---|---|
| Reed 1 | `x` 33.4, width 7.6 (to `x` 41), `y` 0, height 100 | left upright of the H, full height |
| Reed 2 | `x` 55, width 7 (to `x` 62), `y` 0, height 100 | right upright of the H, full height |
| Crossbar | `x` 34, width 28 (to `x` 62), `y` 32.5, height 7 (to `y` 39.5) | bar of the H, joins the two reeds |

- The H is made by the two reeds plus the crossbar. It is negative space: the H is the gap, the R is what is left.
- Reed 2 and the crossbar are both 7 thick. Reed 1 is 7.6, and starts 0.6 left of the stem's inner edge (`x` 34). The files do not say why.
- The crossbar starts inside reed 1 and ends flush with the right edge of reed 2, so it cuts only between the reeds.
- The gap between the reeds is 14 (`x` 41 to 55), twice the reed width.
- `transform="translate(1 0)"` moves the glyph 1 to the right. The R spans `x` 18 to 80, centre 49, so one unit centres it on 50. The mask is in the same coordinate system as the path, so it moves too. Checked on `logo/e1/revision-hub-logo-e1-black-on-white-1024.png`: reed 1 shows at 34.4 to 42 units, the left edge of the stem at 19.
- Built-in margin after the shift: 14 at the top and bottom, 19 left and right.
- The other three E1 files only change the fill (`#fff`) and add a ground rectangle (`#fff` or `#000`) before the mask.

## c) E3, the unused alternate

`logo/e3/` has the same R path and the same two reeds. Only the crossbar differs: it starts at `x` 0 and is 100 wide, so it cuts the full width of the glyph, through the stem and the bowl's right side too. The R falls into more pieces and the H reads less well. E3 is not used anywhere. SVG only, no PNG.

## d) Glass tile (app and tab icon variant)

`logo/glass/glass-tile.svg` is `revision-hub-logo.svg` from the Revision Hub `docs/logo/`. Its own header comment says it was the hub's browser tab icon; today the tab uses E1 (section g). Built in a `64x64` viewBox:

- **Tile:** clipped to a rounded square, `rx` 14.
- **Room ("night room"):** a vertical linear gradient `#141c36` to `#0a0d1a`, plus three radial glows:
  - pink to violet at (56, 6), radius 34: `#ffb3e1` at .5 opacity, `#cdb4ff` at .16 (stop .55), 0 at the edge;
  - green at (10, 64), radius 40: `#19c48a` at .72, `#0f9d6b` at .22 (stop .5), 0 at the edge;
  - cyan at (4, 10), radius 22: `#9fe8ff` at .28, 0 at the edge.
- **Sheen:** a diagonal white gradient, 0 to .1 (stop .46) to 0.
- **The R:** a stroke path, `M23 45V19h9a7 7 0 0 1 0 14h-9m8 0 10 12`, round caps and joins. The same path is `logo/mark/revision-hub-logo-mark-black.svg` (black, stroke 7, no fill).
- **Layers of the R, bottom to top:**
  - glow: stroke 9, `#8fe3ff` at .4, blur `stdDeviation` 2.6, moved down 2.2;
  - drop shadow: stroke 7, `#000` at .5, blur 1.3, moved down 1.8;
  - rim: stroke 7, gradient `#fff` to `#fff` at .5 to `#e6f7ff` at .95;
  - frost: inside a mask of the R at stroke 5.4, the room is drawn again, blurred (`stdDeviation` 3), saturated (`saturate` 1.9), scaled 1.18 (`translate(32 32) scale(1.18) translate(-32 -33)`), then a white "body" gradient at .84 to .58 to .42 opacity is laid on it;
  - highlights: stroke 5.4, `#fff` at .95 on the top-left edge (the R minus a copy moved by (1, 1.2)), and `#c9f3ff` at .75 on the bottom-right edge (minus a copy moved by (-.9, -1.1)).
- **Rim of the tile:** a rect at (.6, .6), 62.8 square, `rx` 13.4, stroke 1.2, a white diagonal gradient from .9 to .12 to .5 to .1 to .6 opacity.
- `revision-hub-logo-glass-ink.svg`: the same build in greys: `#141414` to `#000` room, white glows at .34 and .22, R strokes 10 (glow), 7.6 (shadow), 7 (rim) and 5 (dark body and glass).
- `revision-hub-logo-glass-bw.svg`: the colour tile wrapped in a filter: `saturate` 0, then each channel `slope` 1.55, `intercept` -.16.

## e) Recipe for a new project's logo

1. Pick the initials: one or two letters from the project's name.
2. Draw them as solid shapes from primitives (path, circle, rect, rounded rect) in a `100x100` box. One colour, no strokes. Leave counters (holes) out of the shapes.
3. Join the shapes into one glyph. Put them in one `<g>` or one path.
4. Move the glyph with one `transform="translate(x y)"` until it is centred in the box. E1 uses `translate(1 0)`.
5. Choose what the cuts say. E1 cuts the H of Hub. Cuts are 6.8 to 7.6 units thick in E1 and `old` (Orchestra). Make the main cuts full height (`y` 0, height 100) so they read as reeds. Add counters as mask shapes.
6. Build the mask: `<mask id="m">` with a white `100x100` rect and the cuts as black rects or circles. Put `mask="url(#m)"` on the glyph. The mask follows the glyph's `transform`.
7. Write the four variants (section f): black, white, and each on its ground. Only the fill and the ground rectangle change.
8. Render the PNGs with `logo/render.py`, look at the result at 1024 and at 32 px, and put the versions side by side (like `logo/examples/orchestra/compare.png`) before you choose.

### Worked example: Orchestra "Ob"

The O and the b are one glyph made of a circle, rectangles and a rounded rectangle, with the counters cut by the mask. Three versions exist in `logo/examples/orchestra/`, each as a black and a white-on-black SVG:

- `old`: one solid shape, a left half-disc (radius 36) plus two 26 by 18 elliptical bumps, `translate(5 0)`. A reed at `x` 45 (7.4 wide) splits the O from the B, and a crossbar at `y` 46.6 (6.8 high) splits the two bumps. It is the same family as E1.
- `v-merged`: a ring (circle radius 26, counter radius 16.5) with a lowercase b whose stem (`x` 55.5, 9 wide) touches the ring, a small triangle joining stem and ring, a rounded bowl (radius 12) with a rounded counter, `translate(0 2)`.
- `v-reed`: a ring (radius 24, counter radius 15) and a b whose stem (`x` 62.5, 8.5 wide) starts 2.5 units after the ring's edge, so a reed-thin gap separates O and b. Bowl radius 12, `translate(-2 2)`.

Which version is final is not recorded in the files. `compare.png` shows two versions side by side without labels; from the geometry the left one is `v-merged` (stem touches the ring) and the right one is `v-reed` (a gap). Ask the owner before you pick one.

## f) File matrix and naming

Pattern: `<name>-logo-<mark-id>-<black|white>[-on-<white|black>][-1024].<svg|png>`

| Variant | File name ends with | Ground |
|---|---|---|
| Black | `-black.svg`, `-black-1024.png` | transparent |
| White | `-white.svg`, `-white-1024.png` | transparent |
| Black on white | `-black-on-white.svg`, `-black-on-white-1024.png` | white rect |
| White on black | `-white-on-black.svg`, `-white-on-black-1024.png` | black rect |

Example: `revision-hub-logo-e1-white-on-black-1024.png`. Here `name` is `revision-hub` and `mark-id` is `e1`. Orchestra uses `orchestra-board-logo-black.svg`: no mark id, the version is the folder name.

What is in this kit:

| Path | Content |
|---|---|
| `logo/e1/` | 4 SVG and 4 `-1024.png` (the signature) |
| `logo/e3/` | 4 SVG, no PNG (alternate) |
| `logo/glass/` | `glass-tile.svg` (renamed copy of `revision-hub-logo.svg`), `revision-hub-logo-glass-ink.svg`, `revision-hub-logo-glass-bw.svg` |
| `logo/mark/` | `revision-hub-logo-mark-black.svg` (the stroke R) |
| `logo/tab-icon.svg` | copy of the hub's `hub/icon.svg` |
| `logo/intro/` | `intro.js`, `intro.css`, `revision-hub-intro.mp4` (267 KB) |
| `logo/examples/orchestra/` | `old`, `v-merged`, `v-reed` (black and white-on-black SVG each), `compare.png` |
| `logo/render.py` | PNG maker |

`render.py` (Playwright, Chromium): `python logo/render.py <folder>`. For every `*.svg` in the folder it opens the SVG in a 1024 by 1024 page with a transparent background, sets the SVG's `width` and `height` to 1024, and saves `<name>-1024.png` next to it. The `-on-` files keep their ground because it is drawn inside the SVG. Setup: `pip install playwright`, then `python -m playwright install chromium`. The script was written for the Orchestra folders; the E1 PNGs have the same names and size (1024 by 1024, checked).

## g) Where the logo shows up

**Revision Hub tab icon** (`logo/tab-icon.svg`, from `hub/icon.svg`)
- It is E1 with `viewBox="13 13 74 74"`: a crop of the 100 box, 6 units of air left and right, 1 above and below.
- A `<style>` block sets `path{fill:#000}`, and inside `@media (prefers-color-scheme:dark)` `path{fill:#fff}`: black on a light tab bar, white on a dark one.
- The build inlines it into `index.html` as a `data:` URL (header comment of the file).

**Intro video** (`logo/intro/`)
- `intro.js` plays `intro/revision-hub-intro.mp4` (2.4 s, the E1 mark, per its header comment) over the page, then the overlay melts away. The header calls it "a demo, not live (asked on 10 November 2026)".
- It plays once per tab: `sessionStorage` key `rh-intro-v1`. It runs on the bare address only. It does not run on a link with a hash (`#legal` and so on), when `rh-enter-v1` is set (coming back from a course, or a language change), with `prefers-reduced-motion: reduce`, with Save-Data, or when `navigator.webdriver` is true (tests). `?intro` in the address forces it.
- A tap on the overlay, Escape, Enter, Space or the "Skip intro" button ends it. If the video has not started in 3 s the page opens; a hard stop comes at 7 s. The video is muted, `playsInline`, `aria-hidden`.
- `intro.css`: the overlay is fixed, full screen, ground `#f5f5f9` (the video's own pale ground). It melts away in `var(--dur-4, 1.1s)` with `cubic-bezier(.22,1,.36,1)` on three properties: opacity to 0, `blur(18px)`, `scale(1.04)`. It is removed 900 ms after it starts to go. With reduced motion there is no transition. On upright phones (`max-aspect-ratio:1/1`) the video is 210vw wide.
- The Skip button: bottom right, at least 16 px from the edges, pill shape, padding 8 px 16 px, font 600 .88rem, colour `#10152a`.
- `intro.js` also adds the class `rh-returning` and fires `rh-intro-end`; Revision Hub's `hub.js` and CSS handle both and are not in this kit. A new project handles them or deletes those lines. The build adds `?v=<hash of the video>` to the video address.

**Momentum: a client logo, not an ODYXS logo**
- The green wordmark in the Momentum site belongs to the client, Momentum Asset Management SA. It is not copied into this kit. A client logo is placed like this (`momentum-site/src/site.css`, `momentum-site/build.py`):
- Top bar: `<a class="brand" aria-label="...">` around `<img src="/assets/logo.png" alt="" width="1000" height="159">`. The link has the label, so the image alt is empty.
- Top bar, image height: 26 px by default, 30 px from 900 px wide, 22 px at 480 px wide or less when a back arrow comes before it. `display:block`, `width:auto`, `max-width:100%`, `object-fit:contain`, `object-position:left`.
- Footer (`.fhead`): same image with the brand name as alt, then the tagline, `loading="lazy"`, height 28 px, `width:auto`.
- `.brand img{view-transition-name:brand}`: the name sits on the picture and not on the link, because the link's padding changes between pages and the logo's ratio never does.
- Favicon files in `assets/`: `favicon.ico`, `favicon-96.png`, `apple-touch-icon.png`, `icon-512.png`. `build.py` links the first three and copies `favicon.ico` to the site root. It does not reference `icon-512.png`.

## h) Clear space and minimum size

Recommendation (derived, not in the code):
- **Clear space:** the 100 box already holds 14 units of air at the top and bottom and 19 at the sides (section b). Use the whole box and add nothing, or, if you crop to the glyph, keep at least 14 units, which is two reed widths. Scale it with the logo.
- **Minimum size:** the cuts are 7 units of 100. At 32 px wide the cuts are 2.2 px, the smallest I would use. Under that, use `tab-icon.svg`: its 74 unit crop makes the cuts 1.5 px at 16 px, which is what the hub's browser tab shows.
- The only small PNG that exists is `revision-hub-logo-32.png`, the glass tile at 32 px, in the Revision Hub repo (`docs/logo/`), not in this kit. It still reads as an R.

## i) Misuse list

- Do not recolour. Black or white only; the colour goes on the ground, not on the mark.
- No gradient, shadow, glow or outline on the solid mark. Those belong to the glass tile only.
- Never fill the cuts. The reeds and the crossbar must stay empty, so the ground shows through.
- Do not stretch or skew. Scale with the box ratio kept (`1:1`).
- Do not reuse E1 for another project. It belongs to Revision Hub (`SKILL.md`). Make a new glyph with section e.
- Keep it off mid-tone grounds (Recommendation, derived: both variants are drawn for pure black and pure white; no file covers a mid-grey). On photos, use a plain black or white panel behind it.
- Do not use a client's logo as an ODYXS logo, and do not copy it into this kit.
