# verberantcore.com

Placeholder website for Verberant Core LLC, following `docs/design-brief-v3.md`. Plain HTML, CSS and one small script, hosted on GitHub Pages.

## How it's built

- One scene: the stone photograph (portrait on every screen; the fountain is at the very bottom) with the four-ring animation upper right.
- Three text panels over it: Home, About, How we help. They slide sideways; the photo and ring stay put.
- **All content lives in `index.html`.** After editing it, run `tools/make-pages.sh`, which copies it to `about/index.html` and `how-we-help/index.html` so each panel has a real address.
- `assets/css/site.css`: every color, size, space and motion value is a CSS custom property at the top. The ring's colors, band width, offset and timing (`--vc-ring-*`) can be tuned live in the browser's dev tools.
- `assets/js/panels.js`: panel switching (links, arrow keys, swipe, Back button). Without JavaScript the panels simply stack.
- `?nav=scroll` on any address shows the vertical-scrolling alternative for comparison.

## Preview locally

`python3 -m http.server 8411`, then open http://localhost:8411.

## Docs

- `docs/design-brief-v3.md`: current website brief
- `docs/design-brief-v2.md`: type, proportion, photography and guardrails still in force
- `docs/image-credits.md`: source and license for every image
