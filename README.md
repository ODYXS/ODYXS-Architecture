# ODYXS-Architecture

The ODYXS design and build signature, packaged as a skill for Claude. It holds the look of https://revision-hub.fr/ (liquid
glass over a Night or Day room, Geist only, a fluted glass room), a site layer taken from the Momentum site (top bar, title
blob, fold cards, overlays, page transitions), the logo method, and the build, test and deploy conventions. Claude reads
`SKILL.md` and uses the other files when a task needs them.

## Install

```bash
git clone https://github.com/ODYXS/ODYXS-Architecture.git ~/.claude/skills/ODYXS-Architecture
```

On Windows, `~` is your user folder.

## Use

- Ask Claude to build or rebuild a site or page "in the ODYXS style", "with my design" or "in the Revision Hub style".
- Or give it a link. It reads the site, keeps the structure and content, and rebuilds it in this look.
- Open `demo.html` in a browser to see every part of the kit before you build.
- To start a new project, paste the "Apply-it prompt" from `SKILL.md`.

## What is inside

```
ODYXS-Architecture/
  SKILL.md           the instructions Claude reads: identity rules, workflow, system, do and don't
  README.md          this file
  LICENSE            MIT
  design.css         the kit stylesheet: tokens, glass, pills, top bar, glass card, Night / Day switch, dialogs
  design.js          Night / Day choice, the switch, the glass lens
  flute.js           the fluted glass room behind the page (WebGL, with a CSS stand-in)
  demo.html          every part of the kit on one page
  tokens.css         paste-ready token block: colours, radii, spacing, motion, shadows, z-index scale
  TOKENS.md          how to use it, plus the breakpoint and z-index scales
  COMPONENTS.md      every component with its states, and the form controls
  HUB.md             Revision Hub course shell, carousel, transitions, quiz UI, motion inventory
  PATTERNS.md        the Momentum site layer: markup contract, catalog with line numbers, overrides
  patterns/
    site.css         site styles (top bar, title blob, cards, overlays, transitions)
    site.js          site behaviour (fold cards, overlays, Night / Day swap, shell)
    head-transitions.js   inline head script for page-to-page transitions
  LOGO.md            the logo method: E1 construction, variants, recipe, where the logo shows up
  logo/
    e1/              the Revision Hub logo, 4 SVG and 4 PNG
    e3/              an unused alternate, 4 SVG
    glass/           the glass tile variants (app icon)
    mark/            the stroke R
    intro/           the intro video, with its script and style
    examples/orchestra/   a worked example of the method
    tab-icon.svg     the browser tab icon
    render.py        makes the 1024 px PNGs from SVG files
  BUILD.md           stack, commands, tests, deploy, languages, code conventions, new-site checklist
```

## Rights

- The Revision Hub name and its E1 logo belong to Revision Hub. A new project makes its own mark with `LOGO.md`.
- Client logos are not included.
- The patterns layer was written for a client site. Its client-specific blocks are listed in `PATTERNS.md`, under
  "Momentum-only, do not copy".

## Licence

MIT. Copyright ODYXS. See `LICENSE`.
