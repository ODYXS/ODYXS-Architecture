# Components and their states

Every component of the kit and of the site layer, with the state rules that exist in the CSS, plus form controls and what is still missing from the skill. Nothing here is a guess: each cell cites `file:line`. Where a state has no rule, the cell says "none in the code".

## How to read

- States come from the kit (`design.css`) unless the row says **patterns** (the site layer, `patterns/site.css`) or **base** / **hub** (Revision Hub source: `base/base.css`, `hub/hub.css`, not in the skill).
- Kit hover rules are not gated. The site layer gates most hover rules in `@media (hover:hover)` and resets the pill hover on touch (`patterns/site.css:303-307`).
- **Focus** is global unless a row says otherwise: `:where(.rh) :focus-visible` draws a 2.5px solid `var(--ink)` outline, offset 3px (`design.css:45`). Almost no component has its own focus rule.
- **Disabled**: see "What exists for disabled" below. The kit has no disabled style.
- Reduced motion: the site layer sets `animation:none` and `transition:none` on everything (`patterns/site.css:455-461`). The kit alone has no reduced-motion block.
- Line numbers are for the files as they are today. Re-check them after an edit.

## 1. Pills and top bar

| Component | Selector and markup hook | Default | Hover | Active | Focus | Current / open / other | File:line |
|---|---|---|---|---|---|---|---|
| Pill, plain | `a.pill` or `button.pill`, add `.lg` for the glass rim | Inline-flex, min-height 46px, padding 10px 22px, radius `--r-pill`, weight 600, .96rem, fill `--glass`, a faint sheen off to the right, 18px icons | Lifts 2px and scales 1.03, fill `--glass-hi`, sheen sweeps across, accent glow under it, `::before` rim brightens, an iridescent `::after` rim fades in and spins 6s | Back to 0 lift, scale .97, transition .2s | global | none in the code (no current or open style on a plain pill) | `design.css:70-86` |
| Pill, iridescent | `.pill.irid`, primary navigation actions only | Rim is the `--iris` conic gradient at .95 opacity, spins 9s, plus an overlay at .3 | Overlay rises to .45; the `.pill` hover rules also apply, but the extra `::after` rim is skipped on `.irid` | Same as the plain pill | global | Spin is switched off by `base.css:343` (reduced motion) | `design.css:62-65,79,80`, `base.css:343` |
| Pill, main action | **patterns** `.pill.cta` | Accent-tinted glass (accent 20% over `--glass`), 1.5px accent ring, `--shadow-1` | Tint goes to accent 32%, only with a real hover device | Pill rule: scale .97 (scale .98 on touch) | global | The rainbow rim is turned off for every site pill (`::after{display:none}`) | `patterns/site.css:144-147,303-307` |
| Top bar | **patterns** `header.topbar.lg` | Fixed, top 12px, height 56px, width min(1120px, 100% - 32px), grid: logo, nav, tools (kit: two equal side cells and an auto middle, padding 4px) | none in the code | none in the code | none in the code | Two columns under 900px, three from 900px; frosted fill `--frost` | `design.css:136-138`, `patterns/site.css:30-33,75-80,104` |
| Top bar item | **patterns** `.topbar a.pill`, `.topbar button.pill` | min-height 38px (40px under 900px), padding 6px 14px, .9rem, weight 500; language pills min-width 34px, .8rem | Pill hover. Day: nav pills fill white 85%, pure white on hover | Pill active | global | `.back` is a 38px round pill (40px on phones); `.menu-btn` is hidden from 900px | `patterns/site.css:35,43-47,50-51,79,354-357` |
| Nav pill, current page | **patterns** `.topbar a.pill[aria-current="page"]` | Inset 1.5px ring, accent 75% | Pill hover | Pill active | global | Language pill current: `.langs a.pill[aria-current]` is ink fill with `--room` text | `patterns/site.css:48-49` |
| Hub top item (hub only) | `.about-link`, `.back-main`, `.acct-link` | Flat pill: transparent, sheen gradient, padding 7px 14px, .88rem, weight 600 | Fill accent 22%, sheen sweeps across | none in the code | global | Open view (`data-view` about or account): fill accent 22%. `.back-main[aria-disabled="true"]`: cursor default only | `hub.css:20-25,37` |

## 2. Docks and switches

| Component | Selector and markup hook | Default | Hover | Active | Focus | Current / open / other | File:line |
|---|---|---|---|---|---|---|---|
| Dock | `.dock.lg` (a capsule of arrows, dots or tabs) | Flex row, gap 4px, padding 5px, radius `--r-pill` | none in the code (the kit styles the capsule, not its items) | none in the code | global | `data-fade` values `l`, `r`, `l r` fade the edge that has more to scroll (36px) | `design.css:89-93` |
| Dock bubble | `.dock-bubble` inside a positioned dock | 26px by 6px pill, 4px from the bottom, gradient `--c1` to `--c2` (default accent), glow; ignores the pointer | none in the code | none in the code | none in the code | Sits at left 0 with `will-change:transform`, so a script must set its transform (none in the skill); it carries no state class | `design.css:94-96` |
| Dock tab (base only) | `.tabs.dock .tab` | Transparent, muted text, padding 8px 14px 12px, .92rem, weight 600 | Ink text, ink 6% fill | none in the code | global (scroll-padding keeps it clear of the fade) | `aria-selected="true"`: ink text | `base.css:186-191` |
| Hub arrow and dot (hub only) | `.arrow`, `.dot` inside `.stage>.dock` | Arrow: 40px round, transparent. Dot: 36px by 40px cell, 7px dot at ink 32% | Arrow: ink 7% fill, chevron nudges 2px. Dot: scale 1.3, course colour glow | none in the code | global | Dot `aria-current="true"` is hidden under the bubble (`.ind`) | `hub.css:122-133` |
| Segmented switch | `.seg[role="radiogroup"]` with `.thumb` and two `button[role="radio"]` | 2-column grid, no padding, thumb is 50% wide, ink fill; buttons muted, .88rem, weight 600, padding 7px 14px | none in the code | none in the code on the buttons | global | Checked button: `aria-checked="true"` gives `--room` text. Thumb moves 100% with `.is-day` or `.is-2` | `design.css:99-101,109-112` |
| Night / Day switch | `.seg.mode` | Patterns size: 84px by 44px (80px by 40px under 900px, 76px wide under 480px). Thumb springs .42s | none in the code | `.press`: thumb scales 1.08 across (motion allowed only) | global | `.sliding`: cursor grabbing, no thumb transition (script drags it). Day: thumb and icon placed from `html` mood so nothing slides on load; `html.rh:not(.ready)`: no transition | `design.css:103-105`, `patterns/site.css:45,54-64,356`, `patterns/site.js:5,19-56` |
| Language switch | `.seg.lang` with `.ln-l` and `.ln-s` | Full names; `.ln-s` (EN, FR) hidden | none in the code | none in the code | global | Under 600px the short names replace the long ones | `design.css:107-108` |

## 3. Cards, footer and floating pill

| Component | Selector and markup hook | Default | Hover | Active | Focus | Current / open / other | File:line |
|---|---|---|---|---|---|---|---|
| Glass card | `.glass-card.lg` (hero: `.hero.glass-card.lg`) | Centred column, gap 24px, width min(720px, 100%), padding 24px 16px (32px from 700px), radius `--r-xl`, `--shadow-2` | none in the code | none in the code | none in the code | Patterns drop its live blur (static glass) | `design.css:141-142`, `patterns/site.css:151` |
| Content card | **patterns** `.card` (flat: `.card:not(.lg)`) | Block, padding 20px, radius `--r-lg`; flat card fill `--card` and `--card-shadow` (Day: white 85%) | Lifts 2px; flat card adds `--shadow-2` | `a.card:active`: scale .98, .2s | global (links inside use the underline fade) | Links in a card: underline fades in on hover (`.card a:not(.pill)`) | `patterns/site.css:157-171` |
| Fold card (closed) | **patterns** `details.card` with `summary` and `.fold-body`, `data-fold` | Padding 0; summary: centred column, pointer, chevron (9px corner, muted) at 45deg | Card hover lift | `details.card:not(.lifted):active`: scale .98 | global | Open: `details.card[open]:not(.closing)` turns the chevron to -135deg. Under 600px: compact row, icon, title, number, chevron | `patterns/site.css:161,179-190,381-390` |
| Fold card (opened) | **patterns** `.card.lifted` (script adds it) | Absolute, z-index 20, no transform; fill `--solid` 82%, rim, `--shadow-3` | none in the code (hover transform is off) | none in the code | global | `.settled`: 22px blur, added after the grow. `.row[data-lift]`: the other cards drop to opacity .25 | `patterns/site.css:192-198`, `patterns/site.js:132-178` |
| Fold card (closing) | **patterns** `.card.lifted.closing`, `details.closing` | Panel fill, blur and rim rules stop applying, so the glass fades back to the card look | none in the code | none in the code | global | Chevron turns back. Close button hides at once (130ms). Under 600px the chevron is hidden only while `.lifted:not(.closing)` | `patterns/site.css:185,195-197,205,387`, `patterns/site.js:149-165` |
| Link card | **patterns** `.link-card` (a glass card of the home row) | Flex column, gap 8px, centred; `.arrow` at the bottom right; Day fill white 85% | `.arrow` slides 4px right. A `.link-card` that is also a `.card` gets the card lift | Card rule applies if it is an `a.card` | global | Under 600px: grid row, icon, title, text, arrow | `patterns/site.css:209-214,392-397` |
| Bio fold | **patterns** `.bio` (a `details` inside a member card) | Summary: pointer, inline-flex, chevron 8px | none in the code | none in the code | global | `.bio[open]:not(.closing)` turns the chevron | `patterns/site.css:243-248` |
| Member links | **patterns** `.member .links a` | 40px round, 1px `--hair` ring, ink icon 20px | Accent-fill background, white icon, lift 2px, scale 1.03 (hover devices only) | Scale .97 | global | none in the code | `patterns/site.css:249-254` |
| Chips (legal pills) | **patterns** `.chips .pill` | Wrapped centred row, gap 12px, weight 500, 1px `--hair` ring | Pill hover | Pill active | global | Under 600px: 2-column grid; under 360px: one column | `patterns/site.css:263-264,406-407,417` |
| Chips (hub filter) | `.chip` (also `.opt`, `.dbtn`, `.rh-pick`) | Rim `::after` at 0 opacity | Iridescent rim fades in and spins, unless `:disabled` | none in the code | global | `.chip[aria-pressed="true"]`: accent-fill, white text (macro head, `macro/site/m_head.html:77-78`) | `base.css:253-257` |
| Skeleton | **patterns** `.skel` with `i` lines (`.skel-img`, `.t`, `.w40`, `.w60`, `.w70`) | Column of 10px bars on `--card`, padding 16px, radius `--r-lg`; Day fill white 85% | none in the code | none in the code | none in the code | Shimmer runs twice, then rests (1.8s, `linear 2`). Off on phones and with reduced motion | `patterns/site.css:271-277,351,456` |
| Footer | **patterns** `.foot.lg` | Full width, margin-top 72px, bottom padding clears the floating pill, radius `--r-lg` at the top | none in the code | none in the code | none in the code | Night fill rgba(164,177,253,.11); under 900px radius `--r-xl` | `patterns/site.css:152,280,371` |
| Footer column | **patterns** `.fcol.lg` (with `h4` and links) | Column, padding 16px, radius `--r-lg`; `h4` has accent bars either side | none on the box; links: underline fades in | none in the code | global | Night fill rgba(240,235,215,.19); Day white 85%, no gradient. Three columns from 721px | `patterns/site.css:173-174,285-294,153,286` |
| Float pill | **patterns** `.float .pill.lg` | Fixed bottom centre; fill rgba(255,255,255,.26) with a white ring; 16px live blur | Fill .36 (hover devices only). Day: near white 97%, hover pure white | Pill active | global | On touch the pill hover is reset to rest and a press scales .98 | `patterns/site.css:154,297-307` |

## 4. Close button and dialogs

| Component | Selector and markup hook | Default | Hover | Active | Focus | Current / open / other | File:line |
|---|---|---|---|---|---|---|---|
| Close button | `.fold-x` (made by script in a lifted card) and `.share-x` (in a dialog head) | `.share-x`: 36px round glass, "×" at 1.3rem. `.fold-x`: same, positioned top 16px right 16px, hidden (opacity 0, `visibility:hidden`) | Fill `--glass-hi`, scale 1.06 (hover devices only) | Scale .97 | global | `.lifted:not(.closing)>.fold-x` shows after 560ms (the open morph). Closing hides it in 130ms. 40px under 900px | `design.css:122`, `patterns/site.css:199-207,359`, `patterns/site.js:112` |
| Dialog overlay | `.share-ov` (`hidden` attribute at rest) | Fixed, full screen, z-index 60, centred, `--room` 55% scrim, 6px blur | none in the code | none in the code | none in the code | `[hidden]`: display none. Patterns: without `.is-open` the scrim is transparent and unblurred | `design.css:114-116`, `patterns/site.css:312-313`, `patterns/site.js:76-90` |
| Dialog box | `.share-box` | Width min(460px, 100%), padding 20px, column gap 12px, radius `--r-xl`, `--solid` 88% with 22px blur | none in the code | none in the code | none in the code | Closed (`.share-ov:not(.is-open)`): moved 18px down, scale .96, hidden, children at opacity 0. Opens and closes from its button (script sets a transform) | `design.css:117-119`, `patterns/site.css:314-317` |
| Dialog button | `.share-btn` (anchor or button) | Inline-flex, min-height 42px, pill radius, glass fill, ring `--hair`, weight 600 | Fill `--glass-hi`, lifts 1px | none in the code | global | `.share-btn[aria-current]`: ink fill, `--room` text. Menu sheet buttons are 48px tall on phones | `design.css:126-128`, `patterns/site.css:318,375` |
| Dialog main button | `.share-btn.main` | Fill `--accent-fill`, white text, soft top highlight | Lifts 1px; the fill stays (`.main` comes after `:hover` at equal weight) | none in the code | global | none in the code | `design.css:128-129` |
| Dialog status line | `.share-msg` | min-height 1.2em, .88rem, weight 600, colour `var(--good, var(--ink))` | none in the code | none in the code | none in the code | Falls back to ink when the site defines no `--good` | `design.css:131` |
| Contact dialog | **patterns** `#contact-dlg` | Clear glass box; each line sits on its own frosted capsule (`--fr`) | Non-main buttons: `--fr` mixed with 12% ink (hover devices only) | none in the code | global | Not open: scrim transparent. Phones: a sheet above the floating pill | `patterns/site.css:323-336,377,414` |

## What exists for disabled

I searched `:disabled`, `[disabled]` and `aria-disabled` in `design.css`, `patterns/site.css`, `base/base.css` and `hub/hub.css`.

- **`design.css` and `patterns/site.css`: no disabled rule.** Pills, dialog buttons, the switch and inputs have no disabled look.
- `base.css:254,257`: the iridescent hover rim of `.opt`, `.dbtn`, `.chip`, `.fx-dot`, `.fx-sw`, `.rh-pick` is skipped when `:disabled`. The element gets no other change.
- `hub.css:25`: `.back-main[aria-disabled="true"]` only sets `cursor:default`.
- `hub.css:269`: `.plan .plan-cta:disabled` has ink at 74%, `cursor:default`, `pointer-events:none`.
- Outside those four files: `fb/feedback.css:10` (`opacity:.45`, `cursor:not-allowed`), `macro/site/m_head.html:161,167` (quiz options: no hover, `cursor:default`).
- Busy state in the account card: `.acct.busy .acct-go` and `.acct.busy .acct-google` drop to opacity .6 and ignore the pointer (`hub.css:320,350`).

If you need a disabled pill, start from the `.plan-cta` rule above (`hub.css:269`). Since 10 December 2026 there is a worked example: the locked "Computer only" pill (section 7 below, `.sw-lock`).

## 5. Forms

**The kit and the patterns have almost no form styling.** The only control is the share dialog's text input (`design.css:125`). There is no textarea, select, label, checkbox or radio rule in `design.css`, `patterns/site.css`, `patterns/site.js`, `PATTERNS.md` or `SKILL.md`. The site layer has no form either (its contact dialog is a list of lines and links, `patterns/site.css:321-336`).

Revision Hub holds the form styles in four places: `hub/hub.css` (account and sign-in), `base/base.css` (picker and quiz feedback), `fb/feedback.css` (review dialog), and each course head (`macro/site/m_head.html`, `bs/site/b_head.html`, `fa/site/h_head.html`, `ccs/site/p1_head.html`, `sgc/site/h_head.html`). `ask/ask.css` has the Ask AI box. There is **no contact form**: Review & Contact uses link pills (`hub.css:197`) and the review dialog.

### Text controls

| Control | Selector | Size | Radius | Padding and font | Fill and edge | Focus | File:line |
|---|---|---|---|---|---|---|---|
| Kit input | `.share-row input` | flex 1, min-width 0 | `--r-md` (14px) | 8px 10px, `--f-mono`, 16px | `--solid`, 1px `--hair` | global ring | `design.css:125` |
| Account input | `.acct-f input` | width 100%, height 48px | `--r-pill` | 0 18px, 16px `--f-body` | room 42% (hover 30%), inset top light, inset 1px `--hair`, no border | 2px ink 75%, offset 2px | `hub.css:297-301` |
| Account label | `.acct-f>span` | row gap `--sp-2` | none | left 16px, `--f-display`, .86rem, 600, ink 84% | none | none | `hub.css:295-296` |
| Account form | `.acct-form` | column, gap `--sp-3` | none | none | none | none | `hub.css:294` |
| Hidden row | `.acct-grow` and `.acct-grow.open` | grid row 0fr to 1fr | none | opacity 0 to 1, margin -12px to 0 | none | `padding:3px` keeps room for the focus ring | `hub.css:303-305` |
| Account checkbox | `.acct-terms input` | 20px by 20px | native | `accent-color:var(--accent)`, pointer | none | 2px ink 75%, offset 2px | `hub.css:325-327` |
| Link button | `.acct-linkbtn` | padding 4px 6px | `--r-xs` | .86rem, 600, underline, muted | none | 2px ink 75%, offset 2px; hover ink | `hub.css:346-348` |
| Account status | `.acct-msg` | centred, .88rem | none | colour `--muted` only | none | none | `hub.css:307-308` |
| Picker (select) | `.rh-pick select` | min-height 44px | `--r-pill` | 10px 50px 10px 18px, weight 600, `appearance:none` | glass fill, ring `--hair`, chevron bubble (accent 16%, 26% on hover) | 2.5px ink, offset 3px | `base.css:260-269` |

The account card has no error or good colour: its message line is muted (`hub.css:307`). Radios: no radio input is styled anywhere. Radio behaviour is `role="radio"` buttons, see the segmented switch (`design.css:99-112`).

### Outside the four checked files

These are plain CSS lines in Revision Hub, copied (some shortened with `...`) with their `file:line`.

```
fb/feedback.css:25   .fb-form{display:flex;flex-direction:column;gap:var(--sp-3)}
fb/feedback.css:26   .fb-lab{font-size:.85rem;font-weight:700;color:var(--muted,#666);display:flex;flex-direction:column;gap:var(--sp-1)}
fb/feedback.css:31   .fb-form textarea,.fb-form input[type=text],.fb-form select{width:100%;border:1px solid var(--fb-line);border-radius:var(--r-sm);padding:9px 11px;font:inherit;font-size:16px;background:var(--paper,#fafafa);color:var(--ink,#111);resize:vertical}
fb/feedback.css:32   .fb-form textarea{min-height:84px}
fb/feedback.css:36   .fb-err{font-size:.86rem;color:var(--bad,#c33);font-weight:700;margin:0}
fb/feedback.css:37   .fb-ok{font-size:.95rem;color:var(--good,#1f7a43);font-weight:700;margin:0}
fb/feedback.css:62   under html.rh the dialog sets --fb-line to var(--hair)
fb/feedback.css:77   html.rh .fb-form textarea,html.rh .fb-form input[type=text],html.rh .fb-form select{background:var(--solid);border-color:var(--hair);color:var(--ink)}
ask/ask.css:44-46    .ask-form textarea{...border-radius:var(--r-md);padding:9px 11px;font-size:16px;max-height:120px} and :focus{outline:2px solid var(--ask-acc);outline-offset:0}
macro/site/m_head.html:198-199  .cq-in input{height:44px;border:0;border-radius:var(--r-md);padding:0 14px;font:600 1rem var(--f-mono);background:var(--sheet);box-shadow:inset 0 0 0 1px var(--rule-strong)}  focus: outline 2px solid var(--accent), offset 1px
fa/site/h_head.html:59-60       select,input[type=text]{background:var(--sheet);border:1px solid var(--rule-strong);border-radius:var(--r-md);padding:8px 10px}  focus: border-color var(--ink)
fa/site/h_head.html:151-152,426 row good: border-color var(--good) + background var(--good-soft); row wrong: border-color var(--bad) + background var(--bad-soft)
fa/site/h_head.html:231         .switch input{width:20px;height:20px;accent-color:var(--good)}
```

The review textarea has the 84px minimum height and the 16px font (16px stops iOS from zooming on focus; the kit input, the account input and this one all use it). The review inputs have no focus rule of their own: they take the global ring (`base.css:104`).

### Quiz option buttons

| State | Selector | Look | File:line |
|---|---|---|---|
| Default | `.opt` (defined in each course head, not in the kit) | Flex row, gap 12px, radius `--r-md`, padding 12px 14px (macro: 11px 14px), fill `--card` (macro: `--sheet` with a 1px `--rule` ring), pointer | `bs/site/b_head.html:91-92`, `macro/site/m_head.html:160` |
| Hover | `.opt:hover` | Fill `--glass-hi`. Macro: `.opt:hover:not(:disabled)` | `bs/site/b_head.html:93`, `macro/site/m_head.html:161` |
| Hover rim | `.opt:not(:disabled):hover::after` | Iridescent rim fades in and spins, 1.2px | `base.css:253-257` |
| Selected | `.opt[aria-pressed="true"]` | 2px `--accent` ring, fill `--accent-soft` | `bs/site/b_head.html:95`, `macro/site/m_head.html:163` |
| Right | `.opt.right` | 2px `--good` border, fill `--good-soft`, padding 10px 13px | `base.css:288-289` |
| Wrong | `.opt.wrong` | 2px `--bad` border, fill `--bad-soft` | `base.css:288,290` |
| Dim | `.opt.dim` | Opacity .5 | `base.css:291` |
| In a quiz card | `.qcard .opt.right`, `.qcard .opt.wrong` | Solid `--good` or `--bad` fill, text `--sheet`; `.tag-ok` and `.tag-no` label it | `base.css:293-299` |
| Disabled | `.opt:disabled` | `cursor:default` only (macro) | `macro/site/m_head.html:167` |

### Good and bad colours

The kit has **no** `--good` or `--bad` token (only the fallback in `design.css:131`). Each course head defines them per mood, for example `bs/site/b_head.html:10,15`:

| Mood | `--good` | `--good-soft` | `--bad` | `--bad-soft` |
|---|---|---|---|---|
| Night | #5ad394 | rgba(90,211,148,.14) | #ff8a80 | rgba(255,138,128,.14) |
| Day | #0e6a37 | rgba(14,106,55,.1) | #b42318 | rgba(180,35,24,.09) |

`macro/site/m_head.html:10,15` uses the same values. Feedback blocks on top of them: `.qcard.ok` and `.qcard.no` (`base.css:286-287`), `.verdict.ok` and `.verdict.no` (`base.css:301-302`), `.ansbox.ok` and `.ansbox.no` (`base.css:332-333`).

### Ready-to-use text input and textarea

Glass fill and size from the account input (`hub.css:296-301`). The textarea height, radius and padding come from the review form (`fb/feedback.css:31-32`), because `hub.css` has no textarea. The error state uses `--bad` and `--bad-soft` (the field-row pattern of `fa/site/h_head.html:152`): the site must define them as in the table above. No class name here is a kit class; rename the field class to suit.

```css
.field{display:flex;flex-direction:column;gap:var(--sp-2)}
.field>span{padding-left:16px;font:600 .86rem var(--f-display);color:color-mix(in oklab, var(--ink) 84%, transparent)}
.field :is(input,textarea){width:100%;border:0;font:16px var(--f-body);color:var(--ink);
  background:color-mix(in oklab, var(--room) 42%, transparent);
  box-shadow:inset 0 1px 0 color-mix(in oklab, var(--edge) 60%, transparent), inset 0 0 0 1px var(--hair);
  transition:background-color var(--dur-2) var(--ease)}
.field input{height:48px;padding:0 18px;border-radius:var(--r-pill)}
.field textarea{min-height:84px;padding:9px 11px;border-radius:var(--r-sm);resize:vertical}
.field :is(input,textarea):hover{background-color:color-mix(in oklab, var(--room) 30%, transparent)}
.field :is(input,textarea):focus-visible{outline:2px solid color-mix(in oklab, var(--ink) 75%, transparent);outline-offset:2px}
.field.err :is(input,textarea){background-color:var(--bad-soft);box-shadow:inset 0 0 0 1px var(--bad)}
```

```html
<label class="field"><span>Name</span><input type="text" autocomplete="name"></label>
<label class="field"><span>Message</span><textarea></textarea></label>
```

Not covered (no rule exists to copy): disabled, read-only, placeholder colour for the glass inputs (only `fa/site/h_head.html:201` styles a placeholder), select outside `.rh-pick`.

## 6. Not in the skill yet

Found in the Revision Hub CSS, absent from the skill's files (names only).

**`base/base.css`**
- Course shell: `.top`, `.rh-top`, `.rh-brand`, `.rh-acts`, `.theme-host` (173-183); dock tabs `.tabs .tab` (184-194, listed above for states only).
- Page foot `.rh-foot` (245-249); picker `.rh-pick`, `.rh-chev` (259-269); view rise `.rh-view-in` (272).
- Page and language transitions: `rh-arrive`, `rh-leave`, `rh-lang-out`, `rh-lang-in`, `rh-vt-*` (15-69).
- Quiz feedback: `.pill-ok`, `.pill-no`, `.pill-skip` (278-283), `.qcard` (284-295), `.tag-ok`, `.tag-no` (296-299), `.verdict`, `.vicon`, `.vhead` (300-309), `.anim-pop`, `.anim-shake` (310-313), `.split` (314), `.agrid`, `.acell` (316-319), `.rv2`, `.rvhead`, `.ansbox` (320-336).

**`hub/hub.css`**
- Docks and bars: `.topdock` (9-19), `.langdock`, `.maindock` (26-29), `.hubbar` (60-78).
- The room: `.stage`, `.title` (82-88), `.hit` and `.enter-btn` (92-119), hub `.arrow`, `.dot`, `.track`, `.ind` (121-143), `.hub-flat`, `.flat-card` (146-158), `.more` views (177-185).
- Review & Contact: `.hub-notes`, `.contact`, `.who-made`, `.links`, `.hub-share`, `.hubmsg` (188-207).
- Legal: `.legal-toc`, `.legal`, `.legal-card`, `.legal-dl` (212-233).
- About: `.about-card`, `.about-head`, `.about-text` (236-245; these repeat `.glass-card`, `.eyebrow`, `.display`, `.lede` of the kit).
- Pricing and software: `.price-head`, `.plans`, `.plan`, `.plan-price`, `.plan-tax`, `.plan-cta` (248-270), `.sw-word`, `.sw-excel` (485-486).
- Account: `.acct`, `.acct-head`, the form classes in section 5, `.acct-google`, `.acct-or`, `.acct-note`, `.swap`, `.egg` (273-350).
- Dashboard: `.dash`, `.dash-head`, `.dash-tile`, `.dash-card`, `.dash-bar`, `.dash-course`, `.dash-table`, `.dash-sync`, `.dash-tip` and the chart classes (354-470).

**`fb/feedback.css` (whole file; class names here and below are written without the dot)**: `fb-btn`, `fb-ov`, `fb-dlg`, `fb-x`, `fb-form`, `fb-star-in`, `fb-hub`, `fb-sum`, `fb-rev`, `fb-lane`, `fb-drift`.

**`ask/ask.css`**: the Ask AI chat panel (`ask-form` and its siblings). I only read its textarea lines, not the rest.

**Course heads** (`bs/site/b_head.html`, `macro/site/m_head.html`, `fa/site/h_head.html`, `ccs/site/p1_head.html`, `sgc/site/h_head.html`): the per-mood tokens `--sheet`, `--rule`, `--rule-strong`, `--good`, `--bad` (and their `-soft` tints), `btn`, `.opt`, `.chip` (as `aria-pressed` toggle), `mcq-ch`, `mcq-len`, `formulas`, `example`, `ltable`, `data`. I did not read the remaining rules of these files.

## 7. Added 10 December 2026 (Revision Hub)

Parts built after the kit was synced. They live in Revision Hub's own files (`base/base.css`, `hub/hub.css`, `fb/feedback.css`, `bs/site/b_head.html`, `hub_template.html`), not in `design.css`. Selectors and values are copied from the source. Line numbers are left out because those files change often: search for the selector. Every size comes from the kit tokens (`--sp-*`, `--r-*`, `--ic-*`, `--dur-*`) and the shared bar height `--bar-h` (48.6px, `base/base.css`).

| Component | Selector and markup hook | Default | Hover | Active | Focus | Current / other | Source |
|---|---|---|---|---|---|---|---|
| Setting row with Off / On switch | `.pn-notify` holding `.pn-notify-t` (a `b` title and a `span` status line) and `.seg.push.lg[role="radiogroup"]` with a `.thumb` and two `button[role="radio"]` (Off, On) | Row: full width, flex, space-between, gap `--sp-4`, padding `--sp-3` `--sp-4`, radius `--r-lg`, fill `--glass`, rim `inset 0 1px 0 var(--edge), 0 0 0 1px var(--hair)`. Switch: 112px wide, fill `--hair`, no blur. Title .95rem weight 600, status .82rem muted | none in the code | none in the code | global | The thumb gets `.is-2` when On. Checked button text is `--room`. `.busy` on the switch: opacity .6 and no pointer while the change runs. Under 420px the row becomes a centred column | `hub/hub.css` (`.pn-notify`, `.seg.push`), `hub/hub.js` (the push block) |
| Verified checkmark | `svg.fb-tick` placed right after the name inside `.fb-rev-top` | 18px (`--ic-md`) round, padding 3px, fill `--accent-fill`, white stroke 3.2 with round caps and joins, margin-left -4px | none in the code | none in the code | none in the code | `title` and `aria-label` "Posted on a verified account". Shown to everyone; the name beside it only to logged-in visitors | `fb/feedback.css` (`.fb-tick`), `fb/feedback.js` (`tick`) |
| Endless carousel (list of cards) | `.rv-wrap` > `.rv-view` (`container-type:inline-size`, `tabindex=0`) > `.rv-track` of cards, then `.rv-dock` | A ring of 7 cards (the open one in the middle, 3 each side) drawn again after every slide. `--cw` = (100cqw - 2 gaps) / 3, gap 12px; 78cqw under 700px so the neighbours peek in. Side cards opacity .55, scale .94; `.rv-mid` full. The view fades 6% at both ends with a mask | Arrow: `--glass-hi` fill | none in the code | View: 2.5px ink ring, offset 2px. Arrows the same | Slide: `.rv-track.rv-slide` .4s `cubic-bezier(.32,.72,0,1)` on `translateX` from `--drag`. Input: arrows (40px round glass buttons, counter "1 / n" between), drag or swipe (7px before it starts, a flick adds a step), horizontal wheel (one step per 220ms), arrow keys. Fewer than 3 items: `.rv-plain`, a normal column. Reduced motion: no transition | `fb/feedback.css` (`.rv-*`), `fb/feedback.js` (`carousel`) |
| One bar height | `--bar-h:48.6px` on `html.rh` | The top bar `.rh-top`, the tabs dock `.tabs.dock`, the quiz foot `.mq-foot` and the round buttons `.ask-fab` and `.cc-dot` are all this high, all `--r-pill`. Phones: the two round buttons are `--bar-h` wide too (a circle). The hub keeps its own sizes (`:not(:has(#down))`) | per component | per component | global | The dock keeps its own width (content, scrolls sideways on phones); only height and radius match. Tab padding 8px 14px 14px leaves the bubble room under the text | `base/base.css` (block "phones (asked 10 December 2026)") |
| Quiz foot between the round buttons | `.mq-foot` (count + progress line + Submit) | Sticky, bottom `max(16px, safe area)`, so it sits on the round buttons' row. Height `--bar-h`, padding 0 5px 0 16px, radius `--r-pill`, no wrap. Margin each side: `calc(126px + var(--sp-2))` on desktop (Ask AI's 16 + its 110 label width), `calc(var(--bar-h) + var(--sp-2))` under 600px. Its button is `--bar-h - 10px` high | Button: its own | Button: its own | global | `.count` hides overflow and `.mq-bar` has `min-width:0`, so at 360px the progress line shrinks to nothing before the "0 / 20 answered" text is cut | `base/base.css` (`html.rh .mq-foot`), site heads (`.mq-foot`) |
| Header band, edge to edge, with blur fade | `.top` (sticky, z-index 20) with two pseudo-elements | `.top` itself `background:none`. `::before`: z-index -1, full height, `left:50%; transform:translateX(-50%); width:min(100vw, calc(100% + 64px))`, fill `--room`. `::after`: 26px high just below (`top:100%`), same width, a gradient from `--room` to transparent plus `backdrop-filter:blur(7px)`, masked `linear-gradient(#000 15%, transparent)` | none | none | none | Why this way: a `box-shadow` band left a hairline where it met the box; `100vw` alone scrolls the page sideways on desktop (scrollbar width), so the width is capped by `100% + 64px`. `overflow-x:clip` on `html` did not stop it | `base/base.css` (`html.rh .top::before`, `::after`) |
| Locked pill ("Computer only") | `button.pill.lg.irid.plan-cta.sw-lock[disabled]` with an inline lock svg and a short word | Same size as the action it replaces (`.plan-cta`: full width, 48px). Lock: `--ic-md`, stroke 2, round caps (a rect 5,11 14x9 rx 2.5, a path `M8 11V8a4 4 0 0 1 8 0v3`). Disabled look from `.plan .plan-cta:disabled`: ink 74%, `cursor:default`, no pointer events | none (no pointer) | none | none (not focusable) | Shown only where the action cannot run (`@media (max-width:700px), (pointer:coarse) and (max-height:500px)`); the real button is `display:none` there. The `aria-label` holds the full sentence ("Computer only. Open this on a laptop or desktop.") | `hub/hub.css` (`.sw-lock`), `hub_template.html` |
| Page blocked on this device | `section.wrap.phone-block` placed before `#app` | Hidden by default. In the same media query as the locked pill: a centred card, max-width 440px, radius `--r-xl`, fill `--card`, `--card-shadow`, padding `--sp-6` `--sp-5`; `h1` 1.5rem, muted paragraph, then `a.pill.lg.irid[data-hub]` back to the course list. `#app` and `#tabs` are hidden with `!important` | Pill: its own | Pill: its own | global | The top bar, the page foot and the cookie consent stay. The block goes before `#app` because the shell adds the foot straight under `#app` | `bs/site/b_head.html` (`.phone-block`) |

## 8. Corner radius harmonizer (nested shapes)

A shape inside another shape must look like it was cut from the same piece: the gap between the two edges is the same all the way round, including the corners. Two numbers decide it, and both are computed, never eyeballed.

**The rule.** `inner radius = outer radius - gap`, where gap is the padding (or inset) between the outer edge and the inner shape. Never below 0. Outer pills (`--r-pill`) are the special case: the inner control must be a pill too, and its height is `outer height - 2 x gap`.

| Case | Outer | Gap | Inner |
|---|---|---|---|
| Capsule bar with pills or buttons (top bar, tabs dock, quiz foot, switch) | height `--bar-h` (48.6px), `--r-pill` | `--bar-pad: 5px` on every side | height `calc(var(--bar-h) - 2 * var(--bar-pad))` = 38.6px, `--r-pill`. Equal gap above, below and at the ends |
| Segmented switch | capsule, `--r-pill` | thumb inset equal to the gap | thumb `--r-pill`, same height as the buttons |
| Card inside a card | `--r-xl` (28px) | padding 20px | `max(0px, calc(28px - 20px))` = 8px, in practice `--r-sm` (10px) is the nearest token |
| Row or field inside a card | `--r-lg` (20px) | `--sp-3` (12px) | `calc(20px - 12px)` = 8px, nearest token `--r-sm` (10px); use the exact calc when the gap is visible |
| Button inside a dialog or glass card | `--r-xl` | `--sp-4` (16px) | `calc(28px - 16px)` = 12px, nearest token `--r-md` (14px) |

Tokens give the nearest step; where the gap shows (a ring, a rim, a filled thumb) use the exact calc, because a 2px mismatch is visible as a thick corner and a thin side.

**CSS pattern.** Each container publishes its radius and gap in variables with different names per level (a variable cannot refer to itself); its children take the computed value:

```css
.nest{--r-out:var(--r-xl);--pad:var(--sp-4);padding:var(--pad);border-radius:var(--r-out)}
.nest>.in{border-radius:max(0px, calc(var(--r-out) - var(--pad)))}
/* a second level: publish the first inner radius under a new name */
.nest>.in{--r-out2:max(0px, calc(var(--r-out) - var(--pad)));--pad2:var(--sp-3);padding:var(--pad2)}
.nest>.in>.in2{border-radius:max(0px, calc(var(--r-out2) - var(--pad2)))}

/* capsule bars: control height follows the bar */
html.rh{--bar-h:48.6px;--bar-pad:5px}
.bar{height:var(--bar-h);padding:0 var(--bar-pad);border-radius:var(--r-pill)}
.bar>.pill,.bar>button{height:calc(var(--bar-h) - 2 * var(--bar-pad));min-height:0;padding-block:0;border-radius:var(--r-pill)}
```

**Check it (paste in the page's console).** It lists every capsule that has a child whose gap is not equal on all four sides, so a visible thick-and-thin ring shows up as numbers:

```js
[...document.querySelectorAll('.rh-top,.tabs.dock,.mq-foot,.seg,.dock')].flatMap(o=>{const R=o.getBoundingClientRect();return [...o.children].filter(i=>i.offsetParent).map(i=>{const r=i.getBoundingClientRect();return {bar:o.className.split(' ')[0],child:i.className.split(' ')[0],top:+(r.top-R.top).toFixed(1),bottom:+(R.bottom-r.bottom).toFixed(1),radiusOut:getComputedStyle(o).borderRadius,radiusIn:getComputedStyle(i).borderRadius}})})
```

Fix what it shows: top and bottom gap must be equal and equal to the end gap; the inner radius must be the pill (or the calc above).

**Known spots in Revision Hub to keep in step.** Top bar `.rh-top` (height `--bar-h`, side padding 5px, its pills `min-height:40px` leave a 4.3px gap above and below against 5px at the ends: use 38.6px to be exact); tabs dock (`padding:0 4px`, tabs 41px tall); quiz foot (`padding:0 5px 0 16px`, button `--bar-h - 10px` = 38.6px: exact); Night / Day and language switches (`.seg` thumb inset).

## 9. More parts added in December 2026 (second sweep)

Found by diffing the classes of recent commits against this skill. Source: `base/base.css`, `hub/hub.css`, `fb/feedback.css`. Search the selector for the exact line.

| Component | Selector and markup hook | Look and rules | Notes |
|---|---|---|---|
| Glass scrollbar | `.rh-sb-track` (fixed, top 0, right 0, bottom 0, 16px wide, z-index 50) with `.rh-sb-thumb` (absolute, right 3px, 6px wide, min-height 44px, `--r-pill`) | Thumb is ink at low opacity; on track hover or while dragging (`.rh-sb-drag`) it widens to 10px and goes ink 44%. `.rh-sb-glide` on the track animates the thumb (transform, height, width, colour, `--dur-3`, `--ease`) for a programmatic scroll only. `[hidden]` when the page does not scroll | Built by `base.js` (native bar hidden). `touch-action:none` on the track; a drag moves the page, a click on the track pages it |
| Notification pop-up | `.push-ask.lg` (fixed, centred, width min(340px, 100vw - 32px), radius 28px, `--shadow-2`, z-index 61) holding `.push-face` (centred column: `.push-ic` 44px round accent-tinted icon, a `b` title 1.1rem, a muted `p`) and `.push-ask-row` | Two equal buttons `.push-b` (42px, `--r-pill`, glass with rim); `.push-b.primary` is `--accent-fill` with white text; `:disabled` opacity .6. Phones: padding, icon (38px) and buttons (40px) shrink | Sits above the Review & Contact row, never over the Ask AI or cookie buttons. The Yes button asks the browser permission from its own click |
| Patch-notes card | `.pn-card.lg` (column, gap `--sp-4`, width min(720px, 100%), radius `--r-xl`, `--shadow-2`) with `h1.pn-h` (clamp 1.9 to 2.8rem, weight 600, tracking -.04em) and `ol.pn-list` | Tree: `li.pn-g` per big update. `.pn.big` row: `.pn-v` version pill (accent 14% fill, accent text, .8rem), `.pn-tag` ("Big update", .68rem caps, tracking .12em), a `time` pushed right (.78rem muted, tabular). `ol.pn-kids` (margin-left 26px) holds `.pn.small` lines on elbow connectors: a 2px `--ln` trunk that runs on past each elbow | Newest groups open, older ones fold |
| Fold toggle | `.pn-toggle` (full width pill, min-height 40px, glass, weight 600 .9rem) with `.pn-chev` (28px round, accent 16%) | `aria-expanded` rotates the chevron 180deg (`--dur-2`). The folded block is `.pn-fold` (grid rows `0fr` to `1fr` plus opacity, `--dur-3`, `--glide`) around `.pn-fold-in` (`overflow:hidden; min-height:0`): height animates without measuring | Focus ring 2px accent, offset 2px |
| Legal pill pair | `.legal-pills` (2 equal columns, gap `--sp-2`) with `.pill` children | Same width for both (9.8rem, wide enough for the longer name), `white-space:nowrap`, centred label | The pair sits at the foot of Review & Contact (Legal information, Patch notes) |
| Admin tile row | `.dash-admin` (a `.dash-tiles` grid, `[hidden]` must win over its `display:grid`) and `.dash-admin-note` | The note is one tile of the row: same glass, centred, .92rem muted | Only the admin account sees it |
| Admin review controls | `.fb-adm` (flex, wrap, gap `--sp-2`) holding small `.fb-btn` (30px high, padding 4px 12px, .8rem); `.fb-adm-del` and `.fb-hid` use `--bad` | Delete asks a second press to confirm. A hidden review is dimmed (`.is-hidden`, opacity .35; .6 when it is the middle card) with a "Hidden" tag | Public list never shows these |

## 10. Full sweep: families that were missing (all dates)

Found by checking every class of `base/`, `hub/`, `fb/`, `ask/` and the four course heads against these docs. Grouped by family; the names in the first column are the roots, search them in the source for every state. Values are the base look; the exact lines are in the files named.

| Family | Roots | What it is and its rules | Source |
|---|---|---|---|
| Cookie consent | `.cc` with `data-view` `bar` / `panel` / `dot`, `.cc-bar`, `.cc-panel`, `.cc-b` (`.ghost`, `.primary`), `.cc-sw`, `.cc-actions`, `.cc-save` | One glass surface that morphs between three shapes: bar (radius `--r-xl`, grid text + actions, padding `--sp-4`), panel (radius `--r-xl`, heading 1.15rem, note, switch rows, two buttons then a full-width Save), dot (radius 25px, the Ask AI bubble's twin). Buttons 40px, pill, glass; primary is `--accent-fill`; ghost transparent. Switch `.cc-sw`: 48 x 28px, `--r-pill`, track `--hair`, thumb slides (same idea as `.seg`). Focus 2.5px ink. The morph animates width, height and radius (spring when growing, glide when shrinking) and the new face rises from a 10px / 6px blur | `base/cookies.css`, `base/cookies.js` |
| Ask AI | `.ask-fab`, `.ask-panel`, `.ask-msg` (`.user`, `.bot`, `.err`), `.ask-chips`, `.ask-send`, `.ask-dots`, `.ask-lock`, `.ask-formula`, `.ask-tw` | Round or capsule button, bottom-left corner `max(16px, safe area)`, z-index 45; panel same corner, width min(420px, 100vw - 32px), z-index 65. Messages: radius `--r-md`, max 92% wide; user bubble accent fill, square bottom-right corner; bot bubble paper fill with a rim, square bottom-left; error bubble `--bad-soft` with a retry pill. Typing dots, suggestion chips, a lock state while an exam runs, formulas drawn as stacked fractions | `ask/ask.css`, `ask/ask_client.js` |
| Chapter slider | `.chapslide`, `.chapview`, `.chapnav`, `.chapbtn`, `.chapdock`, `.chaparrow`, `.chapprev`, `.chapnext` | The Learn chapters round without end, the open one in the middle. Three cards in view (`--cw` = (100% - 2 gaps) / 3, gap `--sp-3`), one on phones with neighbours peeking in. `.chapnav` is translated by `--shift` and `--drag`; `.sliding` adds a `--dur-2` ease. Card: radius `--r-md`, padding 12px 14px. Dock of two arrows (40 x 34px, pill) with the chapter count. Input: arrows, drag, swipe, sideways scroll, arrow keys. The twin of the review carousel in section 7 | `macro/site/m_head.html`, `pol/site/p_head.html`, `fa/site/h_head.html` |
| Exam screens | `.exam-top`, `.exam-clock`, `.exam-part`, `.exam-q`, `.exam-field`, `.exam-in`, `.exam-hint` (+ `-btn`, `-wrap`), `.exam-stat(s)`, `.exam-rules`, `.exam-intro`, `.exam-past`, `.exam-ideas`, `.exam-words` | Timed paper: a clock chip (radius `--r-md`, `--sheet` fill, rim), the part title, questions with an input, a method hint box on `--sheet` (`[hidden]` at rest), and a result block of stat tiles (value 1.5rem weight 600 in the accent, label .82rem muted). Ask AI is locked during the paper | course heads |
| Word / Excel task shell | `.tq-head`, `.tq-q`, `.tq-text`, `.tq-foot`, `.tq-fb`, `.tq-kind`, `.qclock`, `.quit`, `.zone-pick`, `.emu-host`, `.emu-note`, `.rv-head`, `.rv-q`, `.rv-why` | Question header row (number, difficulty, a Quit pill pushed right; its confirm row is a `--bad-soft` box with a rim), the exam clock pill (`--accent-soft` fill, accent text, tabular), the emulator host that holds the replica Word or Univer sheet, and the review rows (question, your answer, why) | `bs/site/b_head.html`, `bs/site/wd.css`, `bs/site/xl.css` |
| Calculator | `.kcalc`, `.kc-screen`, `.kc-in`, `.kc-keys`, `.kc-k`, `.kc-hist`, `.kc-legend`, `.kc-res`, `.kc-x` | A glass calculator inside a card (`--card`, radius `--r-lg`, padding 12px). Screen on `--sheet` with a rim that turns accent on focus-within; keys in a 5-column grid, 44px, radius `--r-md`, glass with rim, press moves 1px | `fa/site/h_head.html` |
| Full-case sheets | `.fx-tile`, `.fx-lvl` (`l1` to `l4`), `.fx-status`, `.fx-card` (`.on`), `.fx-sheet`, `.fx-score`, `.fx-row`, `.fx-good`, `.fx-bad`, `.fx-final`, `.fxcb*` (the account picker) | Case tile (`--card`, radius `--r-lg`, padding 18px) with a level tag (.74rem caps, accent, DR or CR tints by level). Working card with a 5px left bar in the state colour (grey, accent when active, good, bad). The statements sheet is sticky and scrolls inside itself (`overscroll-behavior:contain`). The score bar is sticky under the header on `--room` with a rule under it | `fa/site/h_head.html` |
| Dashboard charts | `.dash-tile`, `.dash-strip`, `.dash-col`, `.dash-line` (`s1` to `s3`), `.dash-bars`, `.dash-track`, `.dash-badge`, `.dash-legend`, `.dash-tip`, `.dash-delta`, `.dash-courses`, `.dash-empty` | Tiles radius `--r-xl`, padding 16px. Activity strip: 15 columns of squares, 4 levels of the course colour. Columns and lines are hand-built SVG on series tokens `--s1..--s3`, 2px round line. Bars: 10px high pill track over a grid tint. Course badge 40px, radius `--r-md`, white initials. One shared tooltip | `hub/hub.css` |
| Theme switch icon swap | `.bm-i`, `.bm-w`, `.bm-s`, `.bm-l`, `.bm-b` | The Back to Main / Back button icon and word swap (icon and word cross-fade and spring, `--dur-2`/`--dur-3`, same width so nothing moves) | `hub/hub.css` |
| Language morph layers | `.rh-vt-*`, `.rh-lang-*`, `.rh-veil`, `.rh-unveil` | The English / French view transition and the frost fallback, see HUB.md section 7 | `base/base.css` |
| Account text states | `.on-login`, `.on-register`, `.on-forgot`, `.on-reset`, `.on-in`, `.on-out`, `.on-confirm`, `.acct-alt`, `.acct-gnote`, `.acct-legal` | The account card swaps text blocks by a mode class on the card: only the active `.on-*` shows; the thumb of Log in / Register slides .7s. Notes under Google's button | `hub/hub.css` |
| Hidden AI notice | `.ai-note` | Clipped to 1px, `aria-hidden`, English only, for automated copiers; never visible | `hub/hub.css`, `hub_template.html` |
| Secret dialog | `.egg`, `.egg-list`, `.egg-lang` | The ten-key secret opens the review dialog with a line in nine languages, right to left for Arabic | `hub/hub.css` |
| Review rows | `.fb-strip`, `.fb-stars`, `.fb-avg`, `.fb-bars`, `.fb-bar`, `.fb-track`, `.fb-list`, `.fb-row`, `.fb-tag`, `.fb-empty`, `.fb-dlg-head`, `.fb-star-txt` | Hub reviews: average and star bars (track pill, fill accent), the list of cards, a course tag, an empty state, and the dialog header | `fb/feedback.css` |
