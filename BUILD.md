# BUILD.md

How ODYXS sites are built, tested and deployed. Two real projects set the pattern:
Revision Hub (repo `ODYXS/revision-hub-source`) and Momentum (repo `ODYXS/Momentum`).
Every fact here comes from their README, CLAUDE.md, build scripts and tests. Where the files say nothing, this file says so.

## 1. Stack

Plain HTML, CSS and vanilla JS. Each page is one self-contained HTML file: the CSS and JS are inlined by a Python build script.
No framework, no bundler, no CDN. The only outside request is the Geist font link from Google Fonts.
The one vendored exception is in Revision Hub: Univer 1.0.4 (the Excel tasks), bundled by esbuild into `public/vendor/` and served from the site itself.
Revision Hub also has small serverless functions (`functions/api`); Momentum is fully static.

## 2. Two layouts

| | Revision Hub | Momentum |
|---|---|---|
| Repo | `ODYXS/revision-hub-source` | `ODYXS/Momentum` |
| Build script | `build_site.py` | `build.py` |
| Shared look | `base/base.css`, `base/base.js` (tokens, glass, Night/Day) | `src/kit/design.css`, `design.js`, `flute.js`. Never edited. |
| Page source | one folder per site: `ccs/site/`, `sgc/site/`, `fa/site/`, `bs/site/`, `macro/site/`, `pol/site/`, plus `hub/` | `src/site.css`, `src/site.js` |
| Text | in the numbered JS files; French in `i18n/fr/*.txt` | `content/fr.json`, `ca.json`, `es.json` |
| Images and icons | tab icon `hub/icon.svg`, inlined as a `data:` URL | `assets/` (logo, favicons, team photos) |
| Output | `website/revision-hub/`, **committed** | `dist/`, generated, in `.gitignore`, never edited |
| Runtime version file | none | `.python-version` (`3.13`) |
| Dependencies | `npm install` (Univer, esbuild) | none: Python 3 standard library only |
| Tests | `tests/run_all.py` | `tests/check_site.py` |

Sources: `revision-hub-source/CLAUDE.md` (Layout), `build_site.py` header, `momentum-site/README.md`, `momentum-site/.gitignore`.

### Revision Hub

- Numbered, role-based file names. CCS: `p1_head.html` (HTML and CSS), `p2_data1-5.js` (content), `p3_app.js` (app).
  Business Software: `b1_data.js`, `b2_app.js`. Accounting: `h_head.html`, `f1_data.js` to `f6_full.js`. Macroeconomics: `m1_data.js`, `m2_cases.js`, `m3_app.js`.
- `SITES` in `build_site.py` lists, per page, the head file and the JS files in order. The build concatenates them into one HTML file, and adds the shared blocks.
- The build writes the Cloudflare layout into `website/revision-hub/`: `public/` (pages), `functions/`, `wrangler.toml`.
  It owns those names and clears only them. Never edit this folder by hand.
- Edit the source folders (`base/`, `hub/`, `bs/site/`, `fa/`, `macro/`, `i18n/`), then rebuild.

### Momentum

- `content/<lang>.json` has two keys. `ui` holds the shared strings (nav, menu, footer, contact dialog, company data). `pages.<key>` holds one page.
- `build.py` reads each file in `PUBLISHED`. For every key under `pages` it finds the path in the `URLS` table and the renderer in `RENDERERS`.
  A key with no URL or no renderer stops the build with an error.
- `URLS` maps a page key to one path per language, in `LANGS` order (`fr`, `ca`, `es`). The paths are the old site's, so old links survive.
- A renderer is `render_x(page, c, lang)`. It returns the inside of `<main>` without a title. Inner pages get their one h1 from `page['heading']`.
- Content strings are escaped by `esc()`. `md()` allows one inline mark only: `**bold**`.
- `layout()` inlines `design.css` and `site.css` into one `<style>`, `design.js` in the head, then `site.js` and the flute room at the end of `<body>`.
- It writes each page to `dist/<path>/index.html`, plus `dist/404.html` and `dist/sitemap.xml`. It copies `assets/` and puts `favicon.ico` in `dist/`.
- To add a page: write the renderer, register it in `RENDERERS`, add the key under `pages` in every content file (header docstring of `build.py`).

## 3. Commands

Revision Hub (`revision-hub-source/CLAUDE.md`, `package.json`):

```
npm install                                   # once: Univer and esbuild
pip install playwright                        # once: browser tests
python -m playwright install chromium         # once
python build_site.py                          # build -> website/revision-hub/
node dev/devserver.mjs                        # local site on http://localhost:8766
python tests/run_all.py                       # all checks, about 7 minutes
python tests/run_all.py full_cases            # only suites whose file name contains "full_cases"
python tests/run_all.py -j1                   # one suite at a time (RH_JOBS=n sets how many run side by side)
node tests/fullcase_data_test.js              # after editing cases: must print ALL OK
```

- `package.json` scripts: `build` is `python build_site.py`, `dev` is `node dev/devserver.mjs`, `test` is `python tests/run_all.py`.
- Needs Python 3.10+ and Node.js 22.13+ on PATH. On Windows use `python` or `py`.
- Always build first: the tests run against `website/revision-hub/`.
- `run_all.py` ends with `ALL GREEN  (<seconds> s, <n> at a time)`, or `<n> suite(s) failing` and exit code 1.
- Browser suites are `tests/*_test.py` (Playwright). Pure logic suites are `tests/*_test.js` (node).
  A new suite goes into `SUITES` or `NODE_SUITES` in `run_all.py`.

Momentum (`momentum-site/README.md`, `tests/`):

```
python build.py              # rewrites dist/
python tests/check_site.py   # builds, then checks every page; ends with ALL GREEN
```

- `check_site.py` prints one `PASS` or `FAIL` line per check, then `ALL GREEN`, or `<n> FAILED` and exit code 1. Standard library only.
- Per page it checks: `html lang`, title, meta description, hreflang links, canonical URL, exactly one h1, no em dash, topbar and footer and contact dialog and kit inlined,
  favicon links resolve, the page is in the sitemap, internal links resolve.
  Once: the build exits 0, all content files share the same keys, `404.html` and `sitemap.xml` exist.
- Browser checks, run after a build: `python build.py && python tests/check_chrome.py` (ends with `ALL GREEN`).
  They need Playwright, Pillow and Chromium, and serve `dist/` themselves.
  `python tests/perf.py [--only 1280|390] [--shots before|after] [--diff]` prints the speed table (section 7).
- Test file shape: a header docstring with the `Usage:` line, a local `ok(cond, msg)` that prints `PASS` or `FAIL`, an `ALL GREEN` last line.

## 4. Deploy

Both sites go from the GitHub account `ODYXS` to Cloudflare Pages: Workers & Pages, Create, Pages, Connect to Git.

| | Revision Hub | Momentum |
|---|---|---|
| Repo | `ODYXS/revision-hub-source` | `ODYXS/Momentum` |
| Production branch | `main` (no preview branches) | `main` |
| Framework preset | None | None |
| Build command | empty (the output is committed) | `python3 build.py` |
| Output directory | `public` | `dist` |
| Root directory | `website/revision-hub` | empty |
| Runtime version file | none | `.python-version` = `3.13` |
| Other | build watch path `website/revision-hub/*` | none |

Sources: `revision-hub-source/CLAUDE.md` (Deploying), `momentum-site/README.md` (Deploy).

### Revision Hub release

1. `python build_site.py`
2. `python tests/run_all.py`, wait for `ALL GREEN`.
3. Commit the source and `website/revision-hub/` together.
4. Push to `main`. A push that changes `website/revision-hub/` is a production deploy: ask before pushing. Other branches never deploy.

- The Pages project name is `CF_PROJECT` in `build_site.py` and `name` in `wrangler.toml`.
  `wrangler.toml` is the source of truth for the project's settings; the dashboard shows them read-only.
- Secrets live in the Cloudflare dashboard, never in files.
- Cloudflare's drag-and-drop upload does not run Functions: deploy only through the repo.

### Momentum

- Cloudflare builds `dist/` itself: its build image has Python 3.13 and reads `.python-version`.
- The README assumes the `python3` command. Confirm it in the log of the first deploy.
- 404: Pages serves `dist/404.html` for any unknown URL. `build.py` writes it with `noindex` and the same icons, kit and flute room as the pages.
- Sitemap: `dist/sitemap.xml` lists every published page (`SITE` + its path). Only languages in `PUBLISHED` appear.

## 5. Languages

### Revision Hub

- The UI is written in English. Every English text also gets its French line. A switch (English / French) saves `ui-lang` and reloads in that language.
- French lives in `i18n/fr/*.txt`: one `english||français` pair per line, merged in file name order by the build into `public/i18n/fr.json`.
  `i18n/i18n.js` swaps the page text for the dictionary's.
- `tests/french_ui_test.py` opens every hub, Accounting, Word, Excel and Macroeconomics screen in French and lists any English left. It runs only while `I18N_ON = True` in `build_site.py`.
- Code never reads a translated text back. Compare values (`data-o` on options, `select.value`), not `textContent`.
- CSS `content:` text needs its own `html[lang="fr"]` rule. Text drawn outside the DOM uses `window.uiT(english)`. `[data-noi18n]` keeps an element in English.

### Momentum

- Only French is published: `PUBLISHED = ('fr',)` in `build.py`. `content/ca.json` and `content/es.json` stay in the repo, not built, not linked.
- To bring them back, set `PUBLISHED = ('fr', 'ca', 'es')`. Pages, sitemap, hreflang links and the language switcher come back with it.
- All content files carry the same keys. `check_site.py` fails otherwise. Only the legal prose (`sections`, `body`) may differ in length.
- Pages use `<html lang="fr" class="rh">`.

## 6. Code conventions

Order of authority: project CLAUDE.md, then the surrounding code, then this list.

JavaScript
- [ ] `const` and `let` only. Arrow functions. Single quotes. 2-space indent. Semicolons.
- [ ] Page code sits in an IIFE: `(() => { ... })()`. Shared state goes on `window.RH`, no ad-hoc globals.
- [ ] Short helpers at the top: `const $ = id => document.getElementById(id);`
- [ ] camelCase for variables and functions, UPPER_CASE for constants (`COURSES`, `PAD`).
- [ ] Saved keys are never renamed: `rh-hub-v1`, `bs-word-v1`, `macro-lab-v1`, `rh-history-v1`. Add new fields with defaults. A rename wipes users' progress.
- [ ] Files are split by role and numbered (`p1_head`, `p2_data`, `p3_app`). New files follow the same scheme.

CSS
- [ ] Design tokens are custom properties (`--rh-room`, `--rh-ink`, `--accent`, radii `--r-*`, spacing `--sp-*`, motion `--dur-*`). No hard-coded colour when a token exists. No new numbers.
- [ ] Base rules sit under `:where(.rh)`, so a page's own CSS wins at equal specificity.
- [ ] Night and Day are `html.rh[data-mood]`. Every visual works in both. The kit saves the choice in `localStorage` under `site-mood`.
- [ ] One typeface: Geist, weights 300 to 700. Figures use tabular numerals, not a monospace face.
- [ ] `src/kit/` is copied, never edited. A site's look goes in its own `site.css`.

Python
- [ ] Module docstring first: what the file does and `Usage: python build.py`.
- [ ] Settings as UPPER_CASE constants at the top (`SITE`, `LANGS`, `PUBLISHED`). `snake_case` functions. `pathlib` over `os.path`.
- [ ] Standard library only for the build. Imports alphabetical.
- [ ] `sys.stdout.reconfigure(encoding='utf-8', errors='replace')` in scripts that print.
- [ ] A comment says why, in one line. Output files are never edited by hand.

Text
- [ ] Short plain UI copy. Real `<button>` elements, aria labels, visible focus.
- [ ] No em dash in text a visitor reads: `check_site.py` fails a page that has one.

## 7. Speed and quality

Rules from the `src/site.css` header comment (Momentum):
- Live backdrop blur only on glass that floats over moving content: the bar shell, the floating pill, an open panel, dialogs.
- Cards in the flow are static glass.
- Nothing runs at rest.
- Phone first. Night and Day both work. The fluted glass room is for screens 900 px and wider; phones get the plain room.

Measured by `tests/perf.py` in real Chromium, on three pages (home, about, services), Day and Night.
Sizes: 1280x800, and 390x844 with 4x CPU throttling. It records:
- idle: running animations, infinite animations, compositor frames in 3 s, main-thread CPU %.
- scroll top to bottom in 2 s: median and p95 frame time, frames over 32 ms.
- fold: open then close a card: median, p95, max, frames over 50 ms.
- mood: Night / Day toggle there and back: median, p95, max.

Result, `tests/perf-before.txt` against `tests/perf-after.txt` (a frame at 60 fps is 16.7 ms). The files give the numbers, not the change that caused them.

| Measure | Before | After |
|---|---|---|
| Idle (all 12 rows) | 0 animations, 0 infinite, 1 frame, 0.0% CPU | the same |
| Scroll median at 1280 | 33.3 to 83.3 ms | 16.7 ms |
| Scroll frames over 32 ms | 24 to 48 per run | 0 to 2 per run |
| Fold frames over 50 ms at 1280 | 8 to 19 | 0 to 1 |
| Mood toggle, worst frame | 66.7 to 183.3 ms | 66.8 to 133.3 ms |

The mood toggle gained the least: its worst frame stays above 66 ms.

Quality checklist, every page:
- [ ] Check widths 360, 390 and 1280 px, in Night and in Day.
- [ ] No sideways scroll. `check_chrome.py` asserts `scrollWidth <= width` at 360 and 390 on every sitemap page.
- [ ] Visible focus ring: the kit has `:where(.rh) :focus-visible{outline:2.5px solid var(--ink);outline-offset:3px}`.
- [ ] Text contrast 4.5:1. Filled buttons use `--accent-fill` (the accent mixed with black), so white text keeps 4.5:1.
- [ ] Reduced motion: wrap motion in `prefers-reduced-motion: no-preference`, or stop it under `reduce`. `site.css` has a `reduce` block and the scripts check `matchMedia`.
- [ ] No page runs an infinite animation at rest (checked at 1280 and 390).
- [ ] Meta viewport present. One h1 per page.

## 8. Start a new ODYXS site

1. Create a repo under the `ODYXS` GitHub account. Add a `.gitignore` like Momentum's: `dist/`, `tests/shots/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `Thumbs.db`.
2. Make the folders `content/`, `src/kit/`, `assets/`, `tests/`.
3. Copy `design.css`, `design.js` and `flute.js` from the skill root into `src/kit/`. Never edit them there.
4. Write `src/site.css` and `src/site.js` for the site. Set its accent under `html.rh` and `html.rh[data-mood="day"]`, as Momentum does. Start the CSS with a header comment (order of sections, speed rules).
   Take a block from `patterns/` only if the page needs it (see PATTERNS.md).
5. Write `content/fr.json` with `ui` and `pages`. Add other languages later, with the same keys.
6. Write `build.py` on the Momentum model: header docstring, settings (`ROOT`, `DIST`, `SITE`, `LANGS`, `PUBLISHED`), the `URLS` table, `layout()`, the renderers, `page_404()`, `build()`.
   Each page: `<html lang="fr" class="rh">`, meta viewport, canonical URL, the Geist link, one h1. Standard library only.
7. Add the logo and the tab icon as LOGO.md says. Momentum links `/assets/favicon.ico`, `/assets/favicon-96.png` and `/assets/apple-touch-icon.png`, and copies `favicon.ico` to `dist/`.
8. Copy `tests/check_site.py` from the Momentum repo. It imports `build` and reads `LANGS`, `PUBLISHED`, `URLS`, `SITE` and `url()`, so keep those names.
   It also expects the three icon links and the kit markers `@property --rh-room` and `mountFlute(`: change them if the site differs.
   Run `python build.py`, then `python tests/check_site.py`, until it ends with `ALL GREEN`.
9. Add `.python-version` with `3.13`.
10. Cloudflare Pages: Connect to Git, pick `ODYXS/<repo>`, production branch `main`, framework preset None, build command `python3 build.py`, output directory `dist`, root directory empty.
    Confirm `python3` in the log of the first deploy.
11. Before the first push: check 360, 390 and 1280 px in Night and Day, no sideways scroll, focus ring, reduced motion.
