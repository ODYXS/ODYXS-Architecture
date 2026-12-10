# HUB: what Revision Hub does that the kit does not

The kit (`design.css`, `design.js`, `flute.js`) and the Momentum layer (`patterns/`) give the look. This file covers the
rest of Revision Hub: the course shell, the hub carousel, the page transitions, the quiz patterns, the account and
progress screens, and the motion in `hub.js` and `base.js`. Every line number points into the Revision Hub source
(`base/base.css`, `base/base.js`, `base/progress.js`, `hub/hub.css`, `hub/hub.js`, `hub/intro.js`, `CLAUDE.md`). Selectors
and numbers are copied from there. Numbers marked "worked" are computed from a formula in the source.

## 1. What is in the kit and what is not

| Revision Hub part | In the skill | Source file |
|---|---|---|
| Tokens, glass `.lg`, pills, `.irid` rim | Yes (`design.css`) | base/base.css:71-145 |
| `.dock`, `.dock-bubble`, `data-fade` CSS | CSS only (the bubble spring and `scrollFades` JS are not) | base/base.css:147-155, base/base.js:191-239 |
| Night / Day switch, slide to change | Yes (`design.js`) | base/base.js:40-78 |
| English / French switch and its morph | No (see BUILD.md section 5 for the idea) | base/base.js:80-189, base/base.css:26-69 |
| Course shell `RH.shell`, tabs, `.rh-foot` | No | base/base.js:304-348, base/base.css:172-249 |
| View rise `.rh-view-in` | No | base/base.css:271-273 |
| Page transitions `RH.go`, `rh-leave`, `rh-arrive` | No (Momentum has its own) | base/base.js:241-293, base/base.css:15-25 |
| Quiz cards, options, verdict, review cards | No | base/base.css:275-338 |
| Hub carousel (WebGL cards, dock, bubble) | No (`flute.js` is the room only) | hub/hub.js:62-483, hub/hub.css:81-158 |
| Hub top bar, corner docks, phone capsule | Partly (`.topbar`) | hub/hub.css:7-79 |
| About card | Yes (`.glass-card`) | hub/hub.css:235-245 |
| Review and Contact, Legal, Pricing views | No | hub/hub.css:176-270 |
| Account card, dashboard | No | hub/hub.css:272-481, base/progress.js |
| Flashcards, MCQ start page, cases | No (they live in each course head) | pol/site/p_head.html, fa/site/h_head.html |

## 2. Course shell

One header, one `main`, one call. A course page is a single file with a hash router.

### Markup contract
```
<header class="top">
  <div class="rh-top lg">
    <a class="pill lg rh-back" href="./">... <span class="rh-t">All courses</span></a>
    <div class="rh-brand"><b>Course name</b><span>Sub line</span></div>
    <span class="rh-acts"> ...share pill... <span class="theme-host" id="themeHost"></span></span>
  </div>
  <nav class="tabs dock lg" role="tablist" id="tabs">
    <button class="tab" role="tab" data-view="home">Overview</button> ...
  </nav>
</header>
<main class="wrap" id="app"></main>
```
Source: pol/site/p_head.html:180-193. The engine then runs (pol/site/p3_app.js:29-40):
- `const shell = RH.shell({ course, color, hero })` once, at start.
- `render()` builds the view node, adds class `view`, appends it to `#app`, then calls `shell.show(view, node)`.
- Tabs are `.tab[data-view]`. A click sets `location.hash`; `hashchange` calls `render()`.

### RH.shell options (base/base.js:311)
- `course`: the id saved as the last course (`rh-hub-v1`, line 317).
- `hub`: set when the page belongs to another hub card (Word and Excel belong to Business Software). Saved instead of `course`, and `All courses` returns to it (lines 309-310, 329).
- `legacyTheme`: the page's old `light` or `dark`, used once to seed the site-wide mood (line 312).
- `color`, `hero`: read by the signature but never used inside lines 311-348. The bubble takes `--accent` from CSS (base.css:154-155). Set `--accent` per course instead.

What the call does (base/base.js:312-338):
- Seeds the mood, mounts English / French then Night / Day into `#themeHost` (313-314).
- Makes the bubble on `#tabs` and the edge fades (315-316).
- Adds `.rh-foot` after `#app` once: disclaimer, copyright, Legal pill (318-325). The text is hard-coded there: replace it in a new project.
- Wires `.rh-back` and `.rh-legal`: a plain click plays the page transition (section 4), a click with a modifier key is a normal link (327-330).
- Keeps the active tab clear of the fades: 40 px pad, re-run when web fonts arrive (332-338).

### Tabs dock and bubble
- The dock is `.tabs.dock` (base.css:184-194): scrolls sideways, no scrollbar, `scroll-padding-inline` 40 px, its rim a shadow ring so it does not scroll away.
- A tab is a pill with the label raised: padding `8px 14px 12px`, muted ink, ink when `aria-selected="true"` (186-189). The extra bottom padding leaves room for the bubble.
- Where the dock overflows, `scrollFades` sets `data-fade` to `l`, `r` or `l r`; CSS masks a 36 px edge (base.js:231-239, base.css:150-152).
- The bubble (`.dock-bubble`) is a 26 by 6 px jelly, 4 px from the bottom, gradient `--c1` to `--c2` plus a glow (base.css:153-155). `--c2` is the colour 45% toward white (base.js:193-197).
- It moves by a spring, not a CSS transition: stiffness `K = 420`, damping `C = 2*sqrt(K)*0.6`, stepped in 1/240 s slices (base.js:203-216).
- It stretches with speed: `scaleX = 1 + min(speed/380, 0.9)`, `scaleY = 1 - min(speed/2600, 0.22)` (207-208). It stops when within 0.05 px and under 1 px/s (214). Under reduced motion, on the first call and on a resize it jumps (217-224).
- Phones: icons only under 560 px; under 400 px the controls tighten; on a short screen (height 500 px or less) the top bar and the tabs share one row (base.css:197-221).

### View rise
- `shell.show` adds `.rh-view-in` to the new node only when the tab changed and a view was shown before (base.js:344). The first render and a re-render inside a view play nothing, so a running quiz never moves. Reduced motion switches it off (base.css:342).
- `rh-view-in`: from `opacity 0` and `translateY(10px)`, `var(--dur-2)` (.4 s), `var(--ease)` (`cubic-bezier(.22,1,.36,1)`) (base.css:272-273, 80, 85).

## 3. Hub landing

### Carousel (hub/hub.js)
- Four courses in `COURSES` (`id`, `course`, `color`, `href`) (lines 7-14). An `href` starting with `#` opens a hub view instead of a page. A course without `href` shows its own label and the Enter button is hidden (405).
- The hub opens on the course last entered (`rh-hub-v1`), else Financial Accounting (40-43).
- Each card is painted on a canvas atlas (tint, name, a drawn glass button), one atlas per mood, and shown by a WebGL shader: the middle card faces you, its neighbours bend into the screen corners (lines 1-3, 92-152). A real button sits on the middle card for focus and hover (hub.css:92-103).
- Position is a float `offset` that chases an integer `target` through a critically damped spring: `K = 46`, `C = 2*sqrt(K)` (hub.js:970, 977-980). The ring wraps (`wrap`, `mod`, 392-393). While moving, the Enter button fades out (`.stage.moving`, hub.css:100).
- Input:
  - Arrows (40 px buttons) call `step(-1)` or `step(1)` and loop round (437-439). A dot calls `goTo(i)` and does not loop (436). Keys: ArrowLeft and ArrowRight, only when the stage itself has focus (440-444).
  - Wheel: a delta of 40 or more is one step with a 240 ms lock; a smaller delta moves `d/360` and snaps after 130 ms (446-454).
  - Drag: starts after 7 px and only if more horizontal than vertical; `target = start - dx/(pitch*1.05)`; on release it rounds with `0.35` of the release speed (457-477). A drag never counts as a click (478-483). A click on a side card (past half a card plus half a gap from the middle) steps toward it (480-482).
- The dock is arrows plus one `.dot` per course (36 by 40 px) and the `.ind` bubble (hub.css:121-137). The bubble is the same spring as the tabs bubble (`IK = 420`, hub.js:418). Between the last and first course it sweeps back across the dock (415-423). Its colour is the mix of the two neighbour course colours (428-432). The middle course's own dot hides under it (hub.css:133). A polite live region says "Course n of N" (409).
- Without WebGL, `goFlat()` shows flat glass cards in a scroll-snap row (`.hub-flat`, `.flat-card`, hub.css:145-158). The scroll settles after 90 ms and picks the card nearest the middle (hub.js:381-387).

### Counts per width (hub.js:62-79, worked)
- `narrow = W < 700`, `short = H < 540 && W > H`, `phone = narrow && !short` (63).
- Card width `Wb` (65): phone `min(W - 2*max(20, min(W*0.06, 28)), 380)`; short landscape `min(W*0.64, 290)`; otherwise `max(300, min(W*0.25, 400))`. Worked: 360 wide gives 316.8 px, 390 gives 343.2 px, 1280 gives 320 px.
- Gap (66): phone `(W - Wb)/2 + 32`; narrow `10`; otherwise `max(22, W*0.02)`.
- On a phone one card is in view and the others wait 32 px past the screen edges (66 comment, 60-61). Card padding `bp` is `max(16, min(Wb*0.0625, 24))` (77). Radius is `min(28, Wb*0.1)`.
- The Enter button width is `Wb - 2*bp`, published as `--btn-w` (87). The top bar and Review and Contact take that width.
- Course sites carry a second carousel, the Learn chapters: three cards in view, one at 66% with neighbours peeking and a 14% edge mask at 640 px and under (pol/site/p_head.html:73-79). It slides in `.4 s` with `--ease` (78). Input is arrows, drag, sideways wheel and arrow keys (pol/site/p3_app.js:107-142).

### Top bar (hub.css:7-79, hub.js:942-967)
- Three fixed docks: `.maindock` top-left (Back to Main), `.topdock` top-centre, `.langdock` top-right (English / French). The corner docks sit on `room 62%` so they read over the bright side cards (26-29).
- `.topdock` is a grid `minmax(0,1fr) auto auto auto minmax(0,1fr)`: Account and About take equal cells, Night / Day sits at the exact middle, `.sep` hairlines between (43-44, hub_template.html:25-32). About's icon follows its word (31).
- Its width is `--btn-w`. `fitBar` adds `.tight` (Night / Day icons only) then `.tighter` (Account and About icons only) until nothing overflows; if it never fits, it keeps its own width (hub.js:949-961, hub.css:13-16).
- Back to Main takes the width of the language dock (hub.js:942-946). Under 900 px, English / French become EN / FR and Back to Main says Main (hub.css:51-58).
- Under 700 px `.hubbar` merges the three into one capsule as wide as the Enter button, with 32 px controls (30 px under 375 px) and hairlines between (66-79).

### About card
- Markup: a `.more` section holding a Back pill and `.about-card.lg` with `.about-head` (`.eyebrow` with an accent dot, `h2`, `.about-text`), then an `.irid` pill (hub_template.html:165-177).
- CSS: centred column, width `min(720px,100%)`, gap `--sp-5`, radius `--r-xl`, padding 24 and 16 px, 32 px from 700 px (hub.css:236-237).
- Eyebrow: .78rem, 500, tracking .3em, uppercase, 8 px accent dot (239-240). Headline: `clamp(2.1rem,8vw,4rem)`, tracking -.04em, `max-width 11em`, balanced; `b` is 700, `.lite` is 300, `em` takes the accent (241-244).

## 4. Page transitions between hub and courses

Entry points all go through `RH.go(href, opts)` (base/base.js:249-255). Plain navigation under reduced motion.

### The handoff
- sessionStorage key `rh-enter-v1`, written by `handoff` (base.js:246-247). Fields: `course`, `to` (`course` by default, or `hub`), `lang`, `vt`, `scroll`, `t` (a timestamp). `go` also writes `rh-hub-v1` when `opts.course` is set (250).
- The next page reads it once and removes it at once (257). It plays nothing if the entry is missing, motion is reduced, the page is not `rh`, or it is 5000 ms old or more (258). An older one is a leftover.

### Hub to course (Enter course)
1. Click: `pop()` plays the button squash, ring and droplets (hub.js:538-543, 518-537).
2. `leave(k)`: stage `inert`, `html.rh-leaving`, room melt of 900 ms, then `RH.go(href, { course, delay: 700 })` (546-550). Delay is 0 under reduced motion.
3. `rh-leaving` lifts and blurs the hub controls: opacity 0, `blur(6px)`, title up 42 px, card up 18 px, dock down 26 px, down button down 40 px, staggered 0, .04, .08, .12 s, each .4 s (hub.css:162-171).
4. After the delay, `location.href` changes. The flat cards use a 500 ms delay (hub.js:373). Enter Training in the Word / Excel view lifts that view with `rh-view-out` and waits 700 ms (593-597, hub.css:488-489).
5. The course page finds the handoff and adds `rh-arrive` while the head is parsed, so the first paint already moves (base.js:269-289). It removes `rh-arrive` after 1700 ms (289).
6. `rh-arrive` (base.css:18-23): keyframes `rh-rise` from `opacity 0`, `translate 0 26px`, `scale .97`. The header takes .9 s, the blocks of the first view 1 s with delays .12, .19, .26 and .33 s (the fourth and later), the foot 1 s with .4 s. All use `var(--spring)`. The targets are `.top`, `#app>.view>*` and `.rh-foot`.

### Course to hub (All courses)
1. A plain click on `.rh-back` (or `.rh-legal`) calls `go(href, { course, to: 'hub' })` (base.js:327-330). No `delay` is given, so `go` adds `html.rh-leave` and waits 420 ms (253-254).
2. `rh-leave` (base.css:24-25): `.top`, `#app`, `.rh-foot` and `.ask-fab` go to opacity 0, `pointer-events none`; opacity .38 s, translate .5 s, `--ease`. `.top` rises 36 px; `#app` and `.rh-foot` rise 18 px with a .04 s delay.
3. The hub arrives with `rh-returning` (base.js:288): the room is melted (`dis = 1`), the controls are away, `.stage>*` have no transition (hub.css:173; hub.js:562-564).
4. After two animation frames it removes `rh-returning`. With no view in the hash, the room melts back over 1200 ms starting 250 ms later (hub.js:564-568). The controls ease in one after another using `--back` delays: title .7 s, card .78 s, dock .86 s, button .92 s (hub.css:162-164). On a view link such as `#legal`, the view rises instead (hub.js:566-567).
5. The intro video uses the same waiting state: it adds `rh-returning` and `intro-on`, and the hub settles on `rh-intro-end` (intro.js:21, hub.js:571).

### Other guards
- Back through the history: `pageshow` with `persisted` removes `rh-leave` and `rh-lang-out` (base.js:293). The hub sets `rh-instant` for two frames so nothing animates (hub.js:552-558, hub.css:173-174).
- The English / French change is separate: a view transition across the reload where supported, else a blur frost (base.js:80-189, base.css:26-69). Section 7 lists its timings. Hub and course moves use no cross-document view transition (CLAUDE.md:169).

## 5. Quiz, MCQ, flashcard and case UI

Structure and states only. The shared parts are in base.css; each course head adds the rest on the same tokens. A page defines its own `--sheet`, `--rule`, `--rule-strong`, `--good`, `--good-soft`, `--bad`, `--bad-soft`, `--accent-soft` for Night and Day (pol/site/p_head.html:7-17).

### Question card and answer states (base/base.css:275-338)
- `.qcard`: 2 px transparent border, radius `--r-lg`, 18 px padding, `--card` glass. States `.ok` and `.no` set a tinted fill and a coloured border (284-287).
- `.opt` states: `.right` and `.wrong` (2 px border, tinted fill), `.dim` (opacity .5); inside a `.qcard` they turn solid good or bad with the sheet colour for text. A `.tag-ok` or `.tag-no` chip sits at the right (288-299).
- `.verdict` (`.ok` or `.no`): round `.vicon` 42 px, `.vhead` 1.35rem coloured, `.vex` explanation (300-309).
- `.anim-pop` on a right answer (.4 s, scale .97 to 1.015 to 1), `.anim-shake` on a wrong one (.4 s, 6 px) (310-313).
- Score split: `.split` 12 px bar with `i.ok` and `i.no` (314-315). Answer grid `.agrid` of `.acell` (`ok`, `no`, `skip`), 40 px minimum column, 38 px tall (316-319).
- Review card `.rv2`: `ok` and `no` tint plus border; `skip` is a dashed border. `.flash` rings the card in the accent for 1.1 s when the grid jumps to it (320-324).
- Status chips: `.pill-ok`, `.pill-no`, `.pill-skip` (278-283); `.st-ok`, `.st-no`, `.st-skip` (329-330). Under 480 px the card and verdict padding shrink (338).

### MCQ page (pol/site/p_head.html:117-177)
- Start page `.mcq-start`: two columns on a tinted glass card (single column under 820 px). Left, title and lede. Right, `.mcq-set`: chapters as `.mcq-ch` toggle cards (a 24 px round `.tick`, name, count; `aria-pressed` gives a 2 px accent ring), and a three-option length control `.mcq-len` (`aria-checked`, selected is `--accent-fill`), then a 52 px start button.
- Run page: every question on one page. Each `.mq` card has `.mq-top` (number badge `.mq-n`, chapter), `.mq-q`, `.opts` of `.opt` rows with a round `.key2` letter. `.mq` gets `done`, `ok` or `no`, shown as a 3 px left bar. `.opt[aria-pressed="true"]` is the accent ring before submit; `.right` and `.wrong` after.
- Sticky foot `.mq-foot` (bottom 12 px): a `.count` box with a `.mq-bar` progress track (width transitions .2 s) and the submit button. `.confirm` is a red-tinted inline question before leaving.
- Score page: a conic-gradient ring `.score .ring` driven by `--p`, a bar per chapter in `.doms` (`.dom`, `.bar`), and the reasons list.

### Flashcards (fa/site/h_head.html:180-194, fa/site/f2_engine.js:205-251)
- Layout: `.flash-area` centred, max 720 px. Top line `Card n of N` and a thin `.bar`; then `.card3d`, then `.grade`.
- Flip: `.card3d` has `perspective: 1400px`; `.inner` turns `rotateY(180deg)` when `.flipped`, in `var(--dur-2)`; `.face.back` is pre-rotated and carries an accent inset ring (181-186). It is a `role="button"` with `tabindex 0`.
- Hints inside the faces: `click or Space to flip`, then `1 Again, 2 Hard, 3 Got it`. Keys: Space or Enter flips; 1, 2, 3 grade only after the flip (f2_engine.js:226-245).
- `.grade` is three equal buttons, disabled until flipped. `.again` red ring, `.hard` amber ring, `.good` green ring (190-191).
- A row of `.boxes` counts New, Learning, Known, Mastered (192, f2_engine.js:215). A finished round shows a centred sheet with a New round button (220-223). Order: weakest cards first; "Again" re-queues the card four places on (f2_engine.js:211, 240).

### Case page (fa/site/h_head.html:371-381, 460-462)
- `.fx-dots`: five columns of square `.fx-dot` buttons. States: `.ok` solid good, `.part` amber, `.going` dashed accent border (371-374).
- `.fx-bar`: a flex row with a title and `.fx-clock` (`.over` turns it amber) (376-380). On phones, `.fx-switch` is a sticky blurred strip of two `.fx-sw` pills (`aria-pressed` selected is solid ink on room colour) so a split view becomes two panes (381, 460-462).

### Finish events (CLAUDE.md:171-175, base/progress.js:139-145)
- On finish: `window.trackEvent(id, 'Finished: ' + id)`, then `RH.progress.record({ course, mode, score, max })`.
- `record` ignores a call without `course`, `mode`, a positive `max` or a finite `score` (progress.js:141). Modes: `mcq`, `exam`, `case`, `quiz`, `test`, `explain`. A new mode is added in three places: `MODES` in `acct/progress.mjs`, and `MODE_NAME` and `SERIES` in hub.js (CLAUDE.md:173, hub.js:705-706).

## 6. Account, progress dashboard, reviews and contact

Layout only. The login service and storage are not described here.

### Views on the hub (hub/hub.css:176-185, hub/hub.js:485-511)
- Each view is a `.more` section: `position fixed; inset 0`, scrolls inside, `inert` while closed, `visibility` switched after .85 s so it fades before it hides. It holds `.more-in`, a centred column with `gap: --sp-5`, side padding 16 px.
- The first child is an `.irid` Back pill. Each other child has `data-anim`; `hub.js` numbers them: `--i` from the top for entering, `--k` from the bottom for leaving (508-511).
- Hash opens a view: `#reviews`, `#about`, `#account`, `#software`, `#legal` (576). Escape and the browser Back button close it (578-603).
- Opening a view melts the room (`#gl` scales to 1.13, hub.css:85-86) and focus goes to the view's Back pill after 900 ms; closing returns focus to the opener after 1400 ms (hub.js:505).

### Review and Contact (hub_template.html:51-76, hub.css:186-207)
- Order: Back pill, reviews slot (`data-reviews-slot`), three short notes in a row (one column under 700 px), the contact card, the legal foot.
- Contact: glass card, `min(760px,100%)`, radius `--r-xl`, centred. A "who made it" block, three pills of equal width in a grid (a stack under 600 px), a Share pill with a polite status line, then the update date (192-203). The legal foot is the disclaimer, the copyright and a small Legal pill (205-207).
- Reviews block (fb/feedback.css:41-59): a summary (average figure and stars at left, one bar per star at right, one column under 600 px), a card grid `auto-fill, minmax(300px)`, a dialog `.fb-ov` with `.fb-dlg` for writing one. While loading it shows the line `Loading reviews` in place of the list (fb/feedback.js:127). It is an older flat sheet style; restyle it with glass when reused.

### Legal (hub.css:209-233)
- A row of anchor pills (two columns, three from 460 px, one flex line from 800 px), then `.legal-card` sheets of 24 by 26 px padding on `room 84%` with an 18 px blur, so long text reads on an even surface. A definition list `.legal-dl` goes to one column under 600 px.

### Account card (hub_template.html:246-277, hub.css:272-350)
- `.acct`: 400 px glass card in the course-card gradient style, with a two-option `.seg.acct-mode` (Log in, Register).
- The card has modes: `login`, `register`, `forgot`, `reset`, `confirm`, kept in `data-mode` (hub.js:630, 636-643).
- Fields are rows `.acct-grow`: a one-row grid that animates `grid-template-rows` from `0fr` to `1fr` and fades its content. A row closed to the mode is `inert` (hub.js:640, hub.css:303-305). Inputs are 48 px pills at 16 px type.
- Headline and button words are `.swap` stacks: every mode's text sits in the same grid cell and only the active one is visible, so the card does not change size. Old text leaves blurred 3 px, new text arrives .12 s later (hub.css:285-290).
- A status line `.acct-msg` with `role="status"`. `say()` clears then re-sets it on the next frame so a repeated message is announced again (hub.js:635).
- The Google button is white with a grey rim, following Google's branding rules (hub.css:309-317, CLAUDE.md:311). Keep it as is. `#account[data-auth]` shows the card when `out`, the dashboard when `in` (hub.css:343-344).

### Dashboard (hub_template.html:278-301, hub.css:352-481)
- Own palette on `.dash`: `--dash-bg`, `--dash-ink`, `--dash-muted`, `--dash-grid`, series `--s1..s3`, `--up`, `--down`. A Night override follows (354-356). Charts sit on frosted cards at 90% of `--dash-bg`.
- Order, top to bottom:
  1. Header glass: 56 px initials avatar, "Your progress", the name line, a Log out pill at the right.
  2. Four tiles in a row (two by two under 700 px): icon, big figure with units set small, label, a foot line. The last tile carries a 30-day strip of 15-column squares in three shades (hub.js:737-746, hub.css:368-380).
  3. A card with a 14-day column chart (SVG, built in hub.js:748-764), then horizontal bars per course (766-774).
  4. "Results over time": one card per course (grid `auto-fit minmax(min(100%,400px))`) with a badge, record, a latest score with an up or down delta chip, a line chart, and a `details` table (hub.js:778-825).
  5. A sync chip with a dot (green saved, amber local only) (hub.css:450-454).
  6. Two quiet text buttons: delete progress and delete account; each asks first, inline, with Cancel focused (hub.js:896-904).
- Charts are hand-built SVG, no library. Hover and focus show one tooltip `.dash-tip` (hub.js:715-723).
- A chart series keeps its colour per test type on every course (`SERIES`, hub.js:706). A hidden key sequence on the dashboard opens a small dialog (hub.js:862-893); leave it out of a new project.

### Loaders and progress feedback
- There is no spinner. Feedback is text and state: `Working` in the status line, `.busy` on the card (opacity .6, no pointer events) (hub.js:660, hub.css:320, 350).
- The hub waits up to 2.5 s for fonts before painting the cards, then repaints when they arrive (hub.js:1031-1035).
- The reviews strip and list show a short loading line (fb/feedback.js:90, 127). After a language frost the page holds it until drawn, at most 1.5 s (base.js:259-268).
- MCQ and flashcards show a progress bar (`.mq-bar i`, `.bar i`); the account shows the sync chip.

## 7. Motion inventory

All motion respects reduced motion: base.css:340-346, hub.css:491-495, `RH.reduced` (base.js:6), hub.js:976-983.

| Name | Trigger | Duration | Easing | File:line |
|---|---|---|---|---|
| View rise | tab change | .4 s | `--ease` | base.css:272-273 |
| Tabs and hub-dots bubble | active tab or carousel move | spring, K 420 | spring, 1/240 s steps | base.js:203-216, hub.js:418-433 |
| Night / Day thumb | click or slide | .7 s | `--ease` | base.css:159 |
| Room colours | mood change | .7 s (accent .8 s) | `--ease` | base.css:94 |
| Canvas mood fade | mood change | 700 ms | cubic in-out | hub.js:984-988, 54 |
| Pill hover | hover | .7 s lift, 1.1 s sheen | `--soft-spring`, `--ease` | base.css:133-136 |
| Rim turn | `.irid` always, others on hover | 9 s, 6 s, infinite | linear | base.css:121, 143 |
| Arrive cascade | `rh-arrive` | .9 s header, 1 s blocks | `--spring` | base.css:18-23 |
| Leave course page | `rh-leave` | .38 s fade, .5 s lift, 420 ms wait | `--ease` | base.css:24-25, base.js:254 |
| Hub controls lift | `rh-leaving` or view open | .4 s, stagger to .12 s | `--ease` | hub.css:162-171 |
| Room melt | view open, Enter, back | open 1000 ms, Enter 900 ms, back 1200 ms after 250 ms | cubic in-out | hub.js:498, 548, 568 |
| Controls return | leave a view | .7 s fade, 1.1 s lift, delay .7 to .92 s | `--ease` | hub.css:162-164 |
| View in and out | hash opens or closes a view | in: .7 s fade, 1.1 s rise, delay .5 s + 70 ms each; out: .4 s, 35 ms each | `--spring`, `--ease` | hub.css:182-185 |
| Enter pop | click Enter | .7 s | linear keyframes | hub.css:105-115 |
| Ring | click Enter | 750 ms | `cubic-bezier(.22,1,.36,1)` | hub.js:524-525 |
| Droplets (12) | click Enter | 620 to 880 ms | `cubic-bezier(.2,.85,.3,1)` | hub.js:526-535 |
| Room splash | click Enter | shader ring, fades by `exp(-t*2.2)` | shader | hub.js:222-227 |
| Carousel slide | arrows, keys, drag | spring, K 46 | critically damped | hub.js:970-980 |
| Dot and arrow hover | hover | .4 s, scale 1.3, 2 px nudge | `--spring` | hub.css:125-131 |
| Log in / Register thumb | click | .7 s | `cubic-bezier(.45,0,.15,1)` | hub.css:280-281 |
| Account text swap | mode change | .2 s out, .4 s in, .12 s wait | `--ease` | hub.css:285-290 |
| Account row open | mode change | .7 s | `--glide` | hub.css:303-305 |
| Dashboard intro | dashboard opens | columns .7 s, bars .7 s, line 1.1 s, dots .4 s, then 1.8 s clear | `--ease`, `--glide`, `--soft-spring` | hub.css:460-470, hub.js:852 |
| Pop and shake | right, wrong | .4 s | `--ease`, ease-in-out | base.css:310-313 |
| Flashcard flip | click, Space | .4 s | CSS default | fa/site/h_head.html:182 |
| Language morph | switch language | 1 s, 340 ms thumb lead, 2.5 s cap | `cubic-bezier(.45,0,.2,1)` | base.css:49-69, base.js:173 |
| Language frost | switch, no morph | .65 s out, 1.1 s in | `cubic-bezier(.45,0,.3,1)`, `cubic-bezier(.25,.1,.25,1)` | base.css:39-40 |
| Intro video | first visit per tab | 2.4 s, melt out 1.1 s, 3 s start limit, 7 s cap | `cubic-bezier(.22,1,.36,1)` | intro.css:2-4, intro.js:36-37 |
| Updates to Ask AI bubble morph | enter a course | 620 ms box, 360 ms face (160 ms delay) | `cubic-bezier(.32,.72,0,1)`, `ease-out` | hub/hub.js (`nbToAsk`) |
| Carousel slide (list cards) | arrows, drag, wheel, keys | .4 s | `cubic-bezier(.32,.72,0,1)` | fb/feedback.css (`.rv-track.rv-slide`) |

## 8. Saved-progress keys

Never rename any key. Students lose their progress. Add new fields with defaults (CLAUDE.md:133).

- Per course (localStorage, one state object each): `ccs-revision-desk-v1`, `sgc-loop-lab-v1`, `it4u-ledger-lab-v1`, `bs-word-v1`, `bs-excel-v1`, `macro-lab-v1`, `pol-lab-v1` (CLAUDE.md:131-132, 87-89).
- Site: `rh-theme-v1` (`night` or `day`; none follows the system), `rh-hub-v1` (`{ last: id }`, where the hub opens), `rh-history-v1` (results and time for the dashboard), `fb-v1` (review state), `ask-ai-v1` (daily AI count), `ui-lang` (`en` or `fr`) (CLAUDE.md:134-136, base.js:87).
- Login: `rh-auth-v1` (the session), `rh-pkce-v1` (the one-use verifier while Google answers). Treat both as private: never print or copy them (progress.js:18).
- sessionStorage: `rh-enter-v1` (page transitions), `rh-preview-v1` (the Pricing preview), `rh-intro-v1` (intro already shown), `rh-vt-text` (language morph) (hub.js:34, intro.js:8, base.js:130).
- History shape (progress.js:137-154): `dev`, `att`, `time`. An attempt is `{ id, c, m, s, x, t, lv?, d? }`; `att` keeps the last 1000; `time` is `{ 'YYYY-MM-DD': { course: seconds } }`, pruned after 400 days. Time counts in steps of at most 30 s while the page is visible and was used in the last 2 minutes (progress.js:146-157). A course's old mood choice seeds the new key once and is left as it was (base.js:17-30).

## 9. What to copy and what is EDHEC-specific

Copy into a new project (rename the project, not the structure):
- The shell: `RH.shell`, `bubble`, `scrollFades`, the header markup, `.rh-foot` (with new text and a new legal link).
- The transition set: `RH.go`, the handoff key (give it the project's own name), `rh-leave`, `rh-arrive`, `rh-returning`, and the five-second rule.
- `rh-view-in`, the quiz feedback block (`qcard`, `opt`, `verdict`, `split`, `agrid`, `rv2`), `RH.pick`.
- The `data-anim` view system and the `swap` and `acct-grow` patterns if the project has forms.
- The dashboard idea: tiles, one column chart, bars, per-course cards, hand-built SVG, one tooltip.
- The MCQ start page, run page and score ring; the flashcard flip and the three grades.
- All reduced-motion blocks, and the page tokens a course defines per mood (`--sheet`, `--rule`, `--good`, `--bad`, soft tints).

Specific to EDHEC, do not copy:
- Course names, colours and the four `COURSES` entries; every question, flashcard, case and its numbers; `rh-hub-v1` and the course state keys.
- Back to Main, Nexus Hub, the About text, the footer disclaimer, the Legal text, the terms date, contact links and share text.
- The Google button content, the login flow and its error messages, the account-sharing wording.
- The Pricing view (closed to visitors), Business Software's Word / Excel view, Ask AI, the intro video with the E1 logo, the hidden key sequence and its nine-language lines.
- The hub's WebGL corridor is optional: it is large. A new project can take the flat card row (`.hub-flat`) and the dock without it.

## 10. Added 10 December 2026

Source files: `hub/hub.js`, `hub/hub.css`, `fb/feedback.js`, `fb/feedback.css`, `base/base.css`, `hub/manifest.webmanifest`. Components with their states are in COMPONENTS.md section 7; this section holds the behaviour and the reasons.

### Bubble to bubble morph (Updates to Ask AI)
The hub's round Updates bubble (`#notifyBubble`, class `nb`) turns into the course pages' Ask AI bubble (`.ask-fab`) when a course is entered, so the Ask AI bubble that appears on the course page is exactly where it ended.
- `nbToAsk()` runs in the Enter-course handlers, before `RH.go(...)` (which waits 700 ms). It does nothing under reduced motion, and runs once (`toAsk` flag).
- It measures the bubble (`getBoundingClientRect`), adds `nb-ask` (the Ask AI look: bottom-left corner `max(16px, safe area)`, min-height 48px, padding 12px 20px 12px 16px, radius 25px; 13px padding under 600px), swaps the icon for the Ask AI icon and its label, measures again, then animates with the Web Animations API from the first box to the second: `left, top, width, height, borderRadius`, 620 ms, `cubic-bezier(.32,.72,0,1)`.
- The new children fade in from `opacity:0; filter:blur(6px)` to sharp, 360 ms, 160 ms delay, `ease-out`, `fill:'backwards'`.
- Rule: the two bubbles' size, corner and radius stay in step. If you change `.ask-fab`, change `.nb-ask` too.

### Settings that need the browser's permission (notifications)
- Ask the permission inside the click handler, before any `await` (a browser may drop a request made after an async step). The pop-up's Yes button and the Off | On switch both call the same `turnOn()`.
- The switch shows the real state (permission plus a live subscription), not the last click; the status line under the title says the same in words. A denied permission says so and leaves the switch Off.
- Same switch kit as Night / Day and the language switch (`.seg` with a `.thumb`), so no new control was invented.

### Reviews tied to accounts
- No name field in the form. A logged-in poster's review carries the account name and `verified`; a logged-out review has neither. The checkmark (`.fb-tick`) is public, the name only for logged-in visitors; names typed before this rule stay hidden.
- Totals count a hub-wide review once (a `Set` of the keys `all` and the course).

### Installable app
- `hub/manifest.webmanifest`: `id` and `start_url` and `scope` all `/`, `display:standalone`, `background_color` and `theme_color` `#0a0d1a`, name and short name "Revision Hub".
- Icons (`hub/icons/`, from the E1 white-on-black logo): `icon-192.png`, `icon-512.png` (purpose any), `maskable-512.png` (the mark inside the central 70% on solid black), and `apple-touch-icon.png` (180px). Every page links `<link rel="manifest">` and `<link rel="apple-touch-icon">`.
- With the service worker (`/sw.js`) Chrome offers "Install app" and builds a real app in the drawer. A shortcut only appears when the manifest or the worker is missing.

### Features that cannot run on a phone
Gate with CSS only, with one media query: `(max-width:700px), (pointer:coarse) and (max-height:500px)`. The hub swaps the action for a locked pill; the page itself shows a blocked-page card above `#app`. No script, so a window resized across the line updates by itself.
