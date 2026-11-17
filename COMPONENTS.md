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

If you need a disabled pill, there is nothing to copy. A defensible start is the `.plan-cta` rule above (`hub.css:269`).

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
