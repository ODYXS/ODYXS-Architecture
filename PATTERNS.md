# Patterns: the Momentum site layer

A second layer on top of the kit (`design.css`, `design.js`, `flute.js`). It was built for the Momentum site and is copied here
unchanged from its commit 58bbe39 (14 November 2026). Files in `patterns/`:

- `site.css` (461 lines) and `site.js` (249 lines): verbatim copies. Do not edit them here, so the line numbers below stay valid.
  To reuse a pattern, lift its line range into the new project, or copy the file and delete the blocks listed under
  "Momentum-only, do not copy".
- `head-transitions.js`: the inline head script for page-to-page transitions, taken from the site's page template and
  un-escaped. Below its 3-line header it is identical to the script in the built Momentum pages (their home path is `'/'`, line 8).

Order on the page: `design.css` then `site.css` in one `<style>` (equal specificity, so the later file wins), then `design.js`,
then `head-transitions.js`, all in `<head>`. `site.js` and the flute mount go at the end of `<body>`.
`design.js` sets `data-mood` on `<html>` while the head is parsed (design.js:7-13). The site has no separate data-mood script.

## Markup contract

```html
<!doctype html>
<html lang="en" class="rh">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>PAGE TITLE</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap">
<style>/* design.css, then patterns/site.css */</style>
<script>/* design.js */</script>
<script>/* patterns/head-transitions.js */</script>
</head>
<body>
<a class="skip" href="#main">SKIP LABEL</a>
<header class="topbar lg">
  <div class="lead">
    <a class="pill back" href="/" aria-label="BACK LABEL"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>   <!-- inner pages only -->
    <a class="brand" href="/" aria-label="HOME LABEL"><img src="/assets/logo.png" alt="" width="1000" height="159" decoding="async"></a>
  </div>
  <nav class="topnav" aria-label="NAV LABEL"><a class="pill" href="/page/" aria-current="page">PAGE</a><a class="pill" href="/other/">OTHER</a></nav>
  <div class="tools">
    <div class="seg mode" role="radiogroup" aria-label="THEME LABEL"><span class="thumb" aria-hidden="true"></span>
      <button type="button" role="radio" aria-checked="false" data-mood="night" aria-label="NIGHT"><svg viewBox="0 0 24 24" aria-hidden="true"><!-- moon --></svg></button>
      <button type="button" role="radio" aria-checked="false" data-mood="day" aria-label="DAY"><svg viewBox="0 0 24 24" aria-hidden="true"><!-- sun --></svg></button></div>
    <button class="pill menu-btn" type="button" aria-label="MENU" data-open="menu-sheet" aria-haspopup="dialog" aria-controls="menu-sheet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span class="menu-t">MENU</span></button>
  </div>
</header>
<main id="main" class="inner">   <!-- home: <main id="main"> with no class -->
<h1 class="blob"><span>PAGE TITLE</span></h1>   <!-- inner pages only; on home the hero holds the h1 -->
<div class="hero glass-card lg">   <!-- home only -->
  <p class="eyebrow"><i aria-hidden="true"></i><span>EYEBROW</span></p>
  <h1 class="display"><b>BOLD</b> <span class="lite"><em>ACCENT</em>LIGHT</span></h1>
  <p class="lede">LEDE</p>
  <a class="pill lg cta" href="#">MAIN ACTION</a>
</div>
<section class="sec" aria-labelledby="sec-1">
  <div class="wrap">
    <p class="sec-label"><span>LABEL</span></p>
    <h2 id="sec-1">SECTION TITLE</h2>
    <div class="row n3">   <!-- n2 to n6 sets the cards per line -->
      <details class="card" data-fold>
        <summary><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><!-- icon --></svg></span><h3>CARD TITLE</h3><span class="num">01</span></summary>
        <div class="fold-body"><p>CARD TEXT</p></div>
      </details>
    </div>
  </div>
</section>
</main>
<div class="float"><button class="pill lg" type="button" data-open="contact-dlg" aria-haspopup="dialog" aria-controls="contact-dlg">CONTACT</button></div>
<footer class="foot lg">
  <div class="wrap">
    <div class="fhead"><img src="/assets/logo.png" alt="BRAND" width="1000" height="159" loading="lazy" decoding="async"><p>TAGLINE</p></div>
    <div class="fgrid"><div class="fcol lg"><h4>COLUMN TITLE</h4><a href="#">LINK</a></div></div>
    <p class="fbot">COPYRIGHT</p>
  </div>
</footer>
<div class="share-ov" id="contact-dlg" hidden>
  <div class="share-box" role="dialog" aria-modal="true" aria-labelledby="cd-title">
    <div class="share-head"><b id="cd-title">DIALOG TITLE</b><button class="share-x" type="button" data-close aria-label="CLOSE">&times;</button></div>
    <p class="cd-intro">INTRO</p>
    <div class="share-btns"><a class="share-btn main" href="#">ACTION</a></div>
  </div>
</div>
<div class="share-ov" id="menu-sheet" hidden>   <!-- the phone menu: same shape, opened by .menu-btn -->
  <div class="share-box" role="dialog" aria-modal="true" aria-labelledby="menu-title">
    <div class="share-head"><b id="menu-title">MENU</b><button class="share-x" type="button" data-close aria-label="CLOSE">&times;</button></div>
    <nav class="sheet-nav" aria-label="NAV LABEL"><a class="share-btn" href="/page/" aria-current="page">PAGE</a></nav>
  </div>
</div>
<script>/* patterns/site.js */</script>
<script>/* flute.js */</script>
<script>
(() => {   // the fluted room is for wide screens only (patterns/site.css:338-343 gives phones a plain room)
  const wide = matchMedia('(min-width: 900px)');
  let room = null;
  const sync = () => {
    if (wide.matches && !room) room = mountFlute({ clear: W => Math.min(1120, W - 32) / 2, accent: 'ACCENT COLOUR' });
    else if (!wide.matches && room) { room.destroy(); room = null; }
  };
  sync();
  wide.addEventListener('change', sync);
})();
</script>
</body>
</html>
```

The code reads these hooks (each one is a contract; a missing one breaks the pattern silently):

- `[data-open="<id>"]` opens `.share-ov#<id>`; the overlay starts `hidden` and holds a `[data-close]` (site.js:2, 79, 93-96).
  `#contact-dlg` and `#menu-sheet` are also named in site.css:323-331 and 373-377.
- `details[data-fold]` is `<details>`, then `<summary>`, then the body as its next sibling. Its parent is the `.row` (site.js:102, 111).
  The close button takes its `aria-label` from the first `.share-x` on the page (site.js:106).
- `.seg.mode` holds a `.thumb` (site.js:25). The kit tokens `--ease` and `--dur-3` must exist on `<html>` (site.js:104, 231).
- `.topbar`, `.blob > span`, `main :is(.hero, .card, .skel)` and `.float .pill` are what the head script names
  (patterns/head-transitions.js:19-23, 30).
- Classes the scripts add: `ready` (site.js:5), `shaped` (site.js:225), `no-intro` (head-transitions.js:8, 44), `mood-swap`,
  `lifted`, `settled`, `closing`, `press`, `sliding`.

## Catalog

Paths in the Where column are all under `patterns/`. The kit's own line numbers are written `design.css:N`.

| Pattern | What it does | Where | Key numbers |
|---|---|---|---|
| Frame and top bar | Fixed glass capsule: back arrow and logo, nav pills, languages, Night/Day, Menu. Equal side cells keep the middle centred. Main clears it. | `patterns/site.css:20-27`, `patterns/site.css:29-80` | Bar top 12, height 56, width min(1120, 100% - 32) (30). Main padding-top 104, inner 112 (21-22). Two columns, three from 900 px (31, 76). Back arrow 38 px (35), intro slide .4s (35-36). Under 480 px: 65-74. |
| Title blob | Inner pages: the h1 is a glass drop hanging from the bar. Capsule plus two concave necks, with the bar's glass recipe. The bar drops its bottom rim. | `patterns/site.css:82-95` | Top 68 (87), neck 18 px (87), font 1.25rem (88), capsule padding 9px 22px 11px, radius 0 0 22px 22px (89), rim `--bw-rim` (89). |
| Shell | Bar, necks and capsule drawn as ONE glass shape from an SVG path (glass, shadow, rim drawn once). The pieces keep only text and layout (`html.shaped`). Between pages the capsule morphs from the previous title's rect (or grows out of the bar from home). | `patterns/site.css:97-107`, `patterns/site.js:196-249` | Blur 26 px, saturate 1.6 (css:104). Neck 18, corner 22 (js:201). Rim stroke 2.4, clipped to 1.2 (js:205). Redrawn by a ResizeObserver on blob and bar (js:247-248). Morph runs over `--dur-3` with `--ease` (js:231, 236). A title wider than the bar's straight edge is narrowed (js:211). No JS: pieces keep their own glass (css:97-98). |
| Hero glass card | One centred glass card under the bar: eyebrow, display headline, lede. Built on the kit's `.glass-card`, `.eyebrow`, `.display`, `.lede` (design.css:141-152). | `patterns/site.css:109-113`, `patterns/site.css:121`, `patterns/site.css:361-363` | Width min(1040, 100% - 32) (110). Headline clamp(2rem, 7vw, 2.7rem) (111), one line from 821 px (121). Lede max 640 px (112). Phone padding `--sp-5`, gap `--sp-4` (361). |
| Section label | Small caps label with a hairline running on both sides to the page edges, then a centred h2. | `patterns/site.css:125-130` | `width:100vw; margin-left:calc(50% - 50vw)` breaks out of `.wrap` (127). Lines 1 px, opacity .5 (129). Label .82rem, tracking .06em (128). Section padding 48, phone `--sp-6` (126, 345). |
| Card rows | `.row` with `.n2` to `.n6`: n cards on one line, fewer equal columns below, one under 600 px. `align-items:start` so an opened card does not stretch its neighbours. `.even` rows stretch. | `patterns/site.css:132-141` | 600 px: two columns (138). 800 px: n3, n5, n6 get three (139). 1100 px: n columns, except n6 (141). Gap `--sp-4` (135), phone `--sp-3` (349). |
| cta pill | The main action without a rainbow rim: accent-tinted glass with an accent outline. | `patterns/site.css:143-147` | Rim off (144). Fill 20% accent in glass, outline 1.5 px at 75% (145). Hover 32% (147). Same outline marks the current nav pill (48). |
| Static glass and speed | Cards in the flow have no live blur (they sit over a smooth fixed room); the fill and edge light stay. Live blur only on glass that floats over moving content. Nothing runs at rest. | `patterns/site.css:1-4`, `patterns/site.css:149-154`, `patterns/site.css:197` | Bar blur 26 (104), floating pill 16 (154), open panel 22 after it has grown (197), contact dialog box 16 (326). Siblings of an open card fade by opacity only (192). Measured at 1280 Day on home: scroll p95 99.9 ms before, 16.8 ms after; frames over 32 ms 36 before, 0 after (Momentum `tests/perf-before.txt`, `tests/perf-after.txt`). |
| Fold card morph | A closed card is a summary (icon, title, number, chevron). Click: it lifts out of its slot (a placeholder keeps the row), morphs FLIP style into a glass panel over its row, the row grows, what is below moves down. Close morphs back. | `patterns/site.css:178-207`, `patterns/site.js:100-194` | `MS = 560` (js:104). One panel at a time, so one per row (js:101, 180-184). Siblings recede to opacity .25 (css:192). Panel takes the full row width, under 600 px the card's own width (js:133-134, 105). Close button 36 px (css:203), fades in after 560 ms (css:207). Click outside, Escape and a width change close it (js:187-193). Reduced motion: no morph (js:118). |
| Overlay from its button | A dialog or sheet grows out of the button that opened it and shrinks back into it (translate plus scale from the button's rect). | `patterns/site.css:309-320`, `patterns/site.js:60-98` | `MS = 480` (js:62), the box is hidden after it (js:86-90). Scrim fades by colour, never by opacity (css:310-313). Closed box: translateY(18px) scale(.96), hidden in the last 60 ms (css:315). Focus goes to the close button, then back to the opener (js:79, 91). Menu sheet hangs under the bar (css:373-375). Clear-glass dialog with frosted capsules: css:321-331. |
| Night/Day in one transition | The mood swaps inside one view transition (a compositor cross-fade) instead of every element easing its colours. | `patterns/site.js:7-17`, `patterns/site.css:451-452` | `.mood-swap` switches per-element transitions off, except the thumb (css:452). Reduced motion or same mood: the kit's plain `setMood` (js:13). Surfaces with unregistered colours ease by `--dur-3` outside a swap (css:17-18). |
| Switch feel | Press squeezes the thumb toward the other side. Drag moves it with resistance. Release springs it to the nearer side. The thumb is placed from `data-mood` in CSS, so it does not slide on load. | `patterns/site.css:52-64`, `patterns/site.js:19-58` | Press `scale:1.08 1` (css:62). `RESIST = 0.45` (js:23). Drag starts after 4 px (js:47). Commits past half its travel (js:31). Spring `.42s var(--soft-spring)` (css:60). `.ready` after two frames (js:5, css:56). |
| Page transitions | Cross-document view transitions. The root cross-fades with no movement, so the bar and shell stay live. The title drops in and out, the logo slides to its place, the back arrow slides in or out. Browsers without them just navigate. | `patterns/site.css:419-436`, `patterns/head-transitions.js:4-10`, `patterns/head-transitions.js:26-45`, `patterns/site.js:227-245` | Opt-in `@view-transition{navigation:auto}` (css:424). Group time `--dur-3` (css:429). Title in and out: translateY(-14px) scale(.9) (css:445-446). The logo (426) and the back arrow (427) have their own names: the logo group slides to its place, the arrow slides 12 px in or out (css:38, 435-436, 447). The previous title's rect waits in `sessionStorage` for up to 5 s (head-transitions.js:31, 41). Without a transition a CSS intro plays, only when arriving from home: logo slides by `--back-w`, 46 px, 42 under 480 (css:34-39, 67; head-transitions.js:4-10). |
| Box skeletons | The glass boxes on screen are named `box-1` to `box-8` in page order, so box i of the old page reshapes into box i of the new one as an empty skeleton with one sheen. Old text fades out first, new text fades in once the shapes settle. The contact pill is named `float` so no box covers it. | `patterns/site.css:437-449`, `patterns/head-transitions.js:11-25`, `patterns/head-transitions.js:46-53` | At most 8 boxes (head-transitions.js:20). Old content fades out in the first 25% of `--dur-3`, new content fades in over the last 35% (css:441-442). An old box with no match ends in 40% of the time (head-transitions.js:51). Only boxes wholly under the bar and title are named (head-transitions.js:19-20). Tokens `--vt-skel`, `--vt-sheen` (css:7, 10). |
| Skeleton shimmer | Placeholder bars with a moving highlight that plays twice, then rests. | `patterns/site.css:266-277` | `animation:shimmer 1.8s linear 2` (273). Gradient 100deg, 300% wide (273). Off under 900 px (351). |
| Footer and floating pill | Footer: full-width glass flush with the bottom, cleared by padding so the pill never covers it. Pill: brighter glass than the bar so it reads over any page; near-opaque white in Day. Short pages still put the footer at the bottom. | `patterns/site.css:279-301`, `patterns/site.css:14-16` | Footer margin-top 72, padding-bottom 88 px plus the safe area (280). Three columns from 721 px (292). Column titles flanked by 2 px accent lines (287-288). Pill bottom `max(16px, safe area + 8px)`, z-index 30 (297). Night fill .26, Day .97 (298, 300). |
| Phone rules | Under 900 px: plain room with a soft accent glow, no fluted glass, one rhythm, nothing moves. Under 600 px: fold, link and team cards become compact rows. | `patterns/site.css:338-378`, `patterns/site.css:379-417` | Glow: top ellipse 110% 38% at 15% accent, bottom 110% 30% at 10% (341-342). Gaps `--sp-3`, gutters 16, section padding `--sp-6`, radii 20 and 28 (338-340, 345, 349-350). `.skel i{animation:none}` (351). Controls 40 px tall (354-358). Under 360 px: one column of chips (417). Flute mounts from 900 px only (markup contract script). |
| Touch and hover | Hover rules sit inside `@media (hover:hover)`. On touch the kit's pill hover (lift, sheen, glow) would stick after a tap, so a hovered pill looks at rest and a press shrinks it. | `patterns/site.css:302-307`, `patterns/site.css:344`, `patterns/site.css:161-165` | Press `scale(.98)` (161, 306). Tap highlight off (344). `hover:hover` guards at 51, 147, 162, 174, 194, 201, 213, 218, 252, 301, 330; `hover:none` at 303. |
| Reduced motion | Animations and transitions off. View transitions only fade. No box names. No morph. | `patterns/site.css:454-461`, `patterns/site.css:12`, `patterns/site.css:59` | Fade `--dur-2` (458-460). Smooth scroll and switch feel only under `no-preference` (12, 59). Also js:13, 22, 105, 230 and head-transitions.js:18. |

## How a project overrides the kit

Change tokens only. Never edit `design.css`, `design.js` or `flute.js`: they stay byte-identical across projects, so a kit
update drops in. Put the overrides first in the site stylesheet, after the kit. Momentum, the worked example
(`patterns/site.css:7-11`):

```css
html.rh{--rh-accent:#42d728;--accent-fill:color-mix(in oklab,var(--accent) 55%,#000);--vt-skel:rgba(164,177,253,.11);--vt-sheen:rgba(255,255,255,.1)}   /* page-to-page skeleton: a card's glass, one sheen */
html.rh[data-mood="day"]{--rh-accent:#1f8a35;--rh-room:#ffffff;--rh-ink:#333333;--rh-muted:#5a5f6b;--card:#f5f6f8;
  --rh-glass:rgba(0,0,0,.035);--rh-glass-hi:rgba(0,0,0,.06);--rh-edge:#ffffff;--frost:rgba(255,255,255,.72);
  --vt-skel:rgba(255,255,255,.85);--vt-sheen:color-mix(in oklab,var(--accent) 12%,transparent)}
html.rh[data-mood="night"]{--frost:rgba(22,26,40,.72)}   /* frosted bar and title: text scrolling under them is an unreadable soft blur */
```

- The kit tokens overridden here: `--rh-accent`, `--accent-fill` (kit 72%, here 55%), and for Day `--rh-room`, `--rh-ink`,
  `--rh-muted`, `--card`, `--rh-glass`, `--rh-glass-hi`, `--rh-edge`.
- `--frost`, `--vt-skel` and `--vt-sheen` are site-layer tokens: the kit does not have them, so a new project sets all three for
  Night and for Day. `--frost` is the bar and title glass fill (site.css:104).
- White text on `--accent-fill` must keep 4.5:1 (site.css:6). The flute takes its accent in JS (`mountFlute({ accent })`), separately.
- Without overrides the project gets the ODYXS signature: accent `#0f9d6b` (design.css:31), Night room `#0a0d1a` (design.css:37),
  Day room `#e6e9f1` with ink `#10152a` (design.css:40).

## Momentum-only, do not copy

Content and values that belong to the Momentum site. Do not present them as reusable.

- Milestones (figures in the hero and the about box): `patterns/site.css:114-123`, `patterns/site.css:364-369`.
- Member and team cards, bio, photo and links: `patterns/site.css:235-260`, `patterns/site.css:398-404`.
- News skeleton cards (the article-shaped layout; only the shimmer is reusable): `patterns/site.css:267-276`, `patterns/site.css:408-413`.
- Legal prose, policy chips and the back link: `patterns/site.css:225-233`, `patterns/site.css:262-264`, `patterns/site.css:405-407`. The about box: `patterns/site.css:219-224`.
- Contact dialog texts, address list and rows (`.cd-intro`, `.cd-list`): `patterns/site.css:332-336`. The glass recipe around them (css:321-331) is reusable.
- The green palette: accent `#42d728`, Day `#1f8a35`. Three values are hard-coded and should be tokens in a new project:
  `#42d728` in `.ico` (site.css:175), the Night room colour in `.about-box` (site.css:219), and the blue-grey Night card fills
  `rgba(164,177,253,.11)` (site.css:7, 152). Also the flute accent in the page template, and the logo.

## Contradictions between Revision Hub and Momentum, and the default chosen

| Topic | Revision Hub (the ODYXS signature) | Momentum | Default chosen |
|---|---|---|---|
| Accent | `#0f9d6b` (design.css:31) | `#42d728`, Day `#1f8a35` (site.css:7-8) | Signature. A project overrides the token. |
| Day room and ink | Room `#e6e9f1`, ink `#10152a` (design.css:40) | Room `#ffffff`, ink `#333333` (site.css:8) | Signature. A project overrides the tokens. |
| Main action | Iridescent rim on `.irid` (design.css:62) | No rainbow rim; `.cta` is accent-tinted glass with an accent outline (site.css:144-147) | Iridescent rim on the main action. The `.cta` pill is a per-project override. |
| Glass blur | Live blur on every `.lg`, 16 px (design.css:55) | Static glass for cards in the flow; live blur only on the bar, floating pill, open panels and dialogs (site.css:151-154) | Live blur on floating glass. Static glass for cards in the flow is a per-project override, taken when many cards cost frames. |
