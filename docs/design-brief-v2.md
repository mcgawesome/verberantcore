# Verberant Core — design brief v2 (decisions)

Dec 1, 2026 · David McGaw

Living version: https://claude.ai/artifact/Bq5WEgM98xHJjd8uUX5GeP

## How to use this brief

This brief records David's design decisions of December 2026: the braid lockup, Alan Sans with Newsreader, a five-color palette, black-and-white photography, and a golden-ratio proportion system. It replaces the visual sections of the [initial design brief](https://claude.ai/artifact/EFFuj25hPSDXP4rMSepc7h), which remains the reference for the name's story and the brand's deeper rationale.

- **Decided:** lockup, logotype font, text font, palette, photography style, proportion unit.
- **Proposed here:** color roles, background modes, type scale, spacing, and how the animation behaves on the web. These turn the decisions into a working system and can be changed.
- **Open:** listed near the end.

**For Claude Code:** treat *Decided* items as fixed. Treat *Proposed* items as defaults you may adjust only to solve a real problem, and say when you do. Don't invent copy beyond what is given here. Mark gaps as [NEEDS INFO].

## Brand essence in brief

Verberant Core helps mission-driven organizations, especially nonprofits and Christian ministries, sound true at their core and carry that into service. It brings current AI expertise, used wisely, sustainably, ethically and biblically.

- **Name:** from Dorothy L. Sayers' *Gaudy Night* sonnet, “as tension at the verberant core / Of music sleeps.” *Verberare* means to strike; it is the root of *reverberate*.
- **Core idea:** tuning, not transformation. Help an organization hear its own deep music (in C. S. Lewis' sense) and bring its people, practices and tools into tune with it.
- **Arc:** listen, tune, sound, reverberate.
- **Personality:** warm, deeply listening, rooted, technically current, quietly confident, ethically serious. Not churchy, not techy, not mystical.

**How the new identity carries this.** The braid is many strands, many voices and gifts, woven into one ring around an open center. In the animation, the strands repeatedly fall into unison as a single line, then open out again into a braid. That is the brand idea in motion: one calling, many expressions, held together under tension.

## Brand lockup

The primary lockup is a braided ring above a two-line wordmark, all on a white ground. The file is `Branding/Verberant logo lockup.png` (1214 × 1030 px).

- **Mark:** a circular braid of three strands, sky blue, ember red and leaf green, woven over and under one another around an open center.
- **Wordmark:** “Verberant” over “Core”, set in Alan Sans bold, upper and lower case, right-aligned so that “Core” sits under “rant”.
- **Arrangement:** the mark sits top right, its right edge aligned with the end of “Verberant”.
- **Wordmark color:** a neutral graphite, sampled at #666666.

**Lockup variants to produce**

| Variant | Use |
| --- | --- |
| Primary stacked (current file) | Website header on large screens, document covers, title slides |
| Horizontal: mark left, one-line wordmark right | Narrow headers, email signature, letterhead |
| Mark alone | Favicon, social avatar, slide corners, section starts |
| Reversed for navy ground | Dark mode and dramatic hero; graphite becomes off-white |
| One color (navy or graphite) | Forms, embossing, single-color print |

**Production notes**

- The website needs vector (SVG) versions of the mark and wordmark. The current PNG has a baked-in white background. [NEEDS INFO: is there a vector source file?]
- The lockup's strands are lighter tints of three palette colors and are woven over and under. The animation uses five full-strength strands that overlap without weaving. See open questions.

## Typography

Use Alan Sans for the logotype and short, functional words, and Newsreader for reading. The pairing is a warm, rounded grotesque with a literate serif: present-day clarity carrying a long tradition.

| Role | Typeface | Weight and style | Notes |
| --- | --- | --- | --- |
| Logotype (decided) | [Alan Sans](https://fonts.google.com/specimen/Alan+Sans) | Bold (700), roman, upper and lower case | Never italic, never all caps |
| Navigation, labels, buttons, eyebrows | Alan Sans | Medium (500) to semibold (600) | Short strings only |
| Display headings, page titles | Newsreader | Regular to medium; optical sizing on | Sentence case |
| Body text, long headings, captions | [Newsreader](https://fonts.google.com/specimen/Newsreader) | Regular (400); italic for emphasis and quotations | 18 px base on the web; 11–12 pt in documents |
| Pull quotes and Scripture | Newsreader | Italic | Generous space around |

Alan Sans was designed by Raphaël Ronot as the corporate typeface of the French health insurer Alan. It is open-source under the SIL Open Font License, with a [weight range of 300–900 and no italic](https://www.serbyte.net/fonts/alan-sans), which suits a roman-only logotype. Both faces are on Google Fonts, so they also work in Google Docs and Slides.

**Type scale (proposed).** Sizes step by Fibonacci numbers, which approximate the golden ratio and tie the type to the proportion system:

| Token | Size (px) | Typical use |
| --- | --- | --- |
| display | 89 | Hero statement (large screens only) |
| h1 | 55 | Page title |
| h2 | 34 | Section heading |
| h3 | 21 | Subheading, lead paragraph |
| body | 18 | Running text |
| small | 13 | Captions, footer, labels |

Line height: 1.5 for body and 1.1–1.2 for display. Keep the measure to 60–72 characters.

## Color

The five strand colors are the brand's voice, and they belong mostly to the braid. Pages stay quiet: neutral grounds, dark text, black-and-white photographs. That way, when color appears, it means *Verberant Core*.

**Brand colors (decided)**

| Name | Hex | Role |
| --- | --- | --- |
| Navy | #1D4678 | Anchor: headings, links, buttons, dark grounds; the one strand color that works as text |
| Sky | #5199F0 | Strand; accents and illustration; links on dark grounds |
| Ember | #C54831 | Strand; rare emphasis, such as a single highlight word or the active state |
| Mustard | #DDB43C | Strand; accent rules, small marks, highlights on navy |
| Leaf | #BDD93F | Strand; accent on dark grounds only |

**Neutrals (proposed)**

| Name | Hex | Role |
| --- | --- | --- |
| Felt | #F6F1E7 | Warm off-white ground for documents, slides and print. It echoes the felt-coaster source of the palette. |
| White | #FFFFFF | Website ground, matching the current animation files |
| Ink | #1F2328 | Body text on light grounds |
| Graphite | #666666 | Wordmark; secondary text |
| Midnight | #0F2440 | Deeper ground for the dramatic dark mode |

**Contrast (WCAG ratio, computed from the hex values).** A ratio of 4.5 or more passes for body text, and 3 or more passes for large text and graphics ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).

| Color | on White | on Felt | on Navy | on Midnight |
| --- | --- | --- | --- | --- |
| Ink | 15.8 | 14.0 | — | — |
| Navy | 9.6 | 8.5 | — | 1.6 |
| Graphite | 5.7 | 5.1 | 1.7 | 2.7 |
| Ember | 4.8 | 4.3 | 2.0 | 3.2 |
| Sky | 2.9 | 2.6 | 3.3 | 5.3 |
| Mustard | 2.0 | 1.8 | 4.9 | 7.9 |
| Leaf | 1.6 | 1.4 | 6.0 | 9.8 |
| White or Felt | — | — | 9.6 | 13.7–15.7 |

What this means:

- On light grounds, only Ink, Navy, Graphite and Ember are safe for text, and Ember on Felt only at large sizes. Sky, Mustard and Leaf are for strands, rules and shapes, never text.
- On dark grounds the palette flips: Leaf, Mustard and Sky become legible, while Ember and Navy fade. **The navy strand disappears on a navy ground.** The dark-mode braid needs its navy strand redrawn in Felt or white.

**Three background modes**

| Mode | Ground | Best for | Status |
| --- | --- | --- | --- |
| Daylight | White | Website, screens | Recommended for the first site, because the animation files already sit on white |
| Felt | #F6F1E7 | Documents, proposals, slides, print | Default for everything except the website |
| Night | Midnight #0F2440 (or Navy) | A dramatic “coming soon” hero, title slides, section dividers | Use once a dark-ground version of the braid exists |

Suggested CSS custom properties:

```css
:root {
  --vc-navy: #1D4678;
  --vc-sky: #5199F0;
  --vc-ember: #C54831;
  --vc-mustard: #DDB43C;
  --vc-leaf: #BDD93F;
  --vc-felt: #F6F1E7;
  --vc-white: #FFFFFF;
  --vc-ink: #1F2328;
  --vc-graphite: #666666;
  --vc-midnight: #0F2440;
}
```

## Proportion system

One golden rectangle, with sides in the ratio φ : 1 (about 1.618 : 1), is the unit of design. Image frames are made from 1, 2, 3 or 4 units, side by side or stacked, which gives a family of unusual but related shapes. Spacing and type sizes follow the same ratio through Fibonacci numbers.

**Image frames**

```
Side by side (wider)                 Turned or stacked (taller)
[1]           1.618 : 1              1 turned    0.618 : 1
[1|1]         3.236 : 1              2 stacked   0.809 : 1
[1|1|1]       4.854 : 1              3 stacked   0.539 : 1
[1|1|1|1]     6.472 : 1              4 stacked   0.405 : 1
2 × 2 block = the unit again at double scale (1.618 : 1)
```

| Frame | Units | Width : height | CSS aspect-ratio | Good for |
| --- | --- | --- | --- | --- |
| Unit | 1 | 1.618 : 1 | `1.618 / 1` | Standard image, card |
| Unit, turned | 1 | 0.618 : 1 | `1 / 1.618` | Portrait, sidebar image |
| Pair, side by side | 2 | 3.236 : 1 | `3.236 / 1` | Wide band, section opener |
| Pair, stacked | 2 | 0.809 : 1 | `1.618 / 2` | Tall portrait, close crop of hands or a face |
| Triple, side by side | 3 | 4.854 : 1 | `4.854 / 1` | Cinematic strip across the page |
| Triple, stacked | 3 | 0.539 : 1 | `1.618 / 3` | Tall column beside text |
| Quad, side by side | 4 | 6.472 : 1 | `6.472 / 1` | Thin ribbon or horizon line; use sparingly |
| Quad, stacked | 4 | 0.405 : 1 | `1.618 / 4` | Very tall pillar |
| Quad, 2 × 2 | 4 | 1.618 : 1 | `1.618 / 1` | Hero image: the unit at double scale |

The unit boundaries are construction lines only and never appear on the page. The extreme frames (quad side by side, quad stacked) are powerful because they are rare. Use no more than one per page.

**Spacing (proposed).** Use the Fibonacci steps 8, 13, 21, 34, 55, 89 and 144 px for gaps, padding and section spacing. These are the same numbers as the type scale, so text, space and image all share one rhythm.

**Layout grid (proposed).** On the web, use a 12-column grid with a maximum content width of about 1180 px. Split major layouts roughly 62 / 38, the golden section, rather than 50 / 50. For example, text in the larger part and the image or braid in the smaller part, or the reverse.

## Photography

Photographs are black and white, high in contrast and cropped hard. The world is shown in black and white so that the braid's color, when it appears, is unmistakably the brand. This replaces the natural-color direction in the initial brief.

**Treatment**

- True monochrome: deep blacks, clean whites, with visible grain allowed. No sepia, no duotone, no color tint.
- Contrast set high enough that shapes read at a glance, but faces keep their humanity. Never crush eyes or expressions to black.
- Always fitted to one of the golden-ratio frames above. Never a stock 3 : 2 or 16 : 9 crop by default.

**Cropping**

- Crop dramatically: off-center subjects, edges cutting through objects, large areas of shadow or sky.
- Let the frame do the work. A pair of hands filling a tall stacked frame says more than a whole room in a standard one.
- Leave quiet zones of near-black or near-white where a heading or the braid can sit.

**Subjects** (carried over from the initial brief)

- Real people at real work: hands on a keyboard, a choir rehearsing, volunteers stocking a pantry, a whiteboard after a good session.
- Instruments and materials: strings, wood grain, bells, felt, paper.
- Places of gathering and stillness: a nave in shadow, a doorway, a long table.
- Avoid: posed stock teams, screens glowing at the camera, robots, and anything that looks like an AI-generated image.

**Color and image together.** Never place colored type over a photograph. If the braid appears near or over a photograph, the photograph must be quiet in that zone.

**Sourcing.** For the first website, use public-domain or properly licensed photographs, or David's own. Record the source and license of every image in the site repository. [NEEDS INFO: image set]

## Motion

The braid animation is the brand's signature element and can be the center of the first website. In it, five strands in the five brand colors drift apart into a braid and back into unison, over and over. It is the brand idea made visible.

**The two files** (in `Branding/`)

| File | Behavior | Size |
| --- | --- | --- |
| `verberant-braid-loop.gif` | The ring holds still while the strands converge and separate | 720 × 720 px, 6.3 MB |
| `verberant-braid-loop-turning.gif` | The same motion, with the whole ring slowly turning | 720 × 720 px, 6.9 MB |

Both files have 280 frames at 50 ms each, a 14-second loop that repeats forever. The strands fall into unison at the start of the loop and come close again at the midpoint. Both sit on a solid white background with no transparency.

**Recommendation:** use the turning version as the website hero, where a slow, living motion invites attention. Use the still-ring version where the braid sits beside text and should not compete.

**Motion principles**

- Slow and continuous, like breathing or a held chord. No bounces, snaps or attention-grabbing loops.
- One animated element per page.
- Respect the `prefers-reduced-motion` setting: show a still frame, ideally a moment of full braid, to anyone who has asked for less motion.

**Web delivery notes for Claude Code**

- At 6–7 MB, the GIFs are too heavy for a hero image. Convert them to MP4 (H.264) and WebM video (`autoplay muted loop playsinline`), with a static poster image. This should cut the weight to a small fraction.
- Because the background is baked in, set the page ground to pure white (#FFFFFF) behind the animation, or the white square will show.
- A later improvement would be to rebuild the animation as SVG or canvas, from the source parameters if they exist. That would give transparency, crisp edges at any size, recolorable strands for the Night mode, and a tiny file. [NEEDS INFO: how were the GIFs made, and is the source available?]

## First website

The first site should be a single, quiet page at verberantcore.com. The turning braid is its center, and it says only as much as David is ready to say. It is a calling card, not a catalog.

**Page structure (top to bottom)**

1. **Header.** A horizontal lockup at small size, top left. One link only: Contact.
2. **Hero.** The turning braid, large and centered on white, with generous space around it. Under it, the wordmark or a single line in Newsreader. [NEEDS INFO: hero line] Nothing else above the fold.
3. **What we do.** Two or three short sentences on helping mission-driven organizations use AI wisely, sustainably, ethically and biblically. [NEEDS INFO: final copy]
4. **How we work.** Listen, tune, sound, reverberate: four short items in a row, each topped with a single small strand-colored rule.
5. **Image band.** One black-and-white photograph in a 2- or 3-unit wide frame.
6. **The name.** A short paragraph on the Sayers sonnet and the struck note, with the quoted line in Newsreader italic. [NEEDS INFO: whether to tell this publicly]
7. **Contact.** An email link. [NEEDS INFO: contact address] No forms in version 1.
8. **Footer.** © Verberant Core LLC, small and in Graphite.

**Build notes for Claude Code**

- Plain static HTML and CSS, with no framework and no build step. Use JavaScript only for the reduced-motion fallback, if CSS alone can't do it.
- Host on [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) with the [custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) verberantcore.com and HTTPS enforced.
- Load Alan Sans and Newsreader from Google Fonts, or self-host them; Alan Sans is also available as a [Fontsource package](https://fontsource.org/fonts/alan-sans). Use `font-display: swap`.
- Define every color, size and space in this brief as a CSS custom property (`--vc-navy`, `--vc-space-21` and so on), so the Felt and Night modes can be swapped in later.
- Make the layout responsive. On phones, the braid fills the width, and multi-unit image frames fall back to the single unit or a 2-stacked frame.
- Meet [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/): semantic landmarks, alt text on every image, visible focus states in Navy, and the contrast rules in the Color section.
- Add basic metadata: a page title, description, Open Graph image (the lockup on white), and a favicon from the mark alone.
- Put this brief in the repository as `docs/design-brief.md`, with the brand files in `assets/brand/`.

## Guardrails

- **Color discipline.** The five strand colors appear together only in the braid. Elsewhere use one accent at a time, on a neutral ground.
- **No colored photographs, no tints.** Black and white only.
- **Never italicize, outline, stretch, recolor or add effects to the logotype.** No drop shadows, glows or gradients anywhere.
- **Protect the braid.** Give the mark clear space of at least the height of the “C” in Core on all sides. Never place it over a busy photograph, and never crop it.
- **Avoid three misreadings,** carried over from the initial brief:
    - *Mystical:* the ring must not drift toward a mandala, spirograph, zodiac wheel or “sacred geometry”. Keep the strands clean and the setting plain.
    - *Churchy:* no crosses, doves, stained glass or blackletter type.
    - *Techy:* no neural-network graphics, glowing effects, dark-mode futurism or sparkle icons.
- **No hype copy.** The voice guidance in the initial brief still applies: plain, specific and kind.

## Open questions

- [ ] **Three strands or five?** The lockup braids three lighter strands with over-under weaving. The animation uses five full-strength strands that overlap. Should the lockup move to the five palette colors, or is the three-strand mark the static form and the five-strand braid the “full chord” in motion? Either can work if it is deliberate.
- [ ] **Wordmark color.** Keep the neutral Graphite (#666666), or set the wordmark in Navy so it belongs to the palette?
- [ ] **Vector files.** Is there an SVG or other vector source for the mark and the wordmark? The website and print templates need one.
- [ ] **Animation source.** How were the GIFs made? With the source, the braid could be rebuilt as a small, transparent, recolorable animation.
- [ ] **Website ground.** This brief recommends white for version 1 (Daylight), Felt for documents, and Night later. Does that match your instinct, or do you want the dramatic navy from the start?
- [ ] **Copy.** Hero line, “What we do”, contact address, and whether to tell the name's story publicly.
- [ ] **Photographs.** Which images, and from what source?
- [ ] **Faith register.** How explicitly should the Christian commitment appear on the first site?

## Sources

| Claim | Source |
| --- | --- |
| Lockup composition, the #666666 wordmark color, file dimensions, GIF frame count, timing, background and strand behavior | Measured directly from the files in `Branding/` on Dec 1, 2026 |
| Contrast ratios | Computed with the WCAG relative-luminance formula from the hex values above |
| Alan Sans: designer, origin, OFL license, 300–900 weights, on Google Fonts since 2025 | [Serbyte font profile](https://www.serbyte.net/fonts/alan-sans); [Alan's typeface site](https://typeface.alan.com) |
| Alan Sans npm package | [Fontsource](https://fontsource.org/fonts/alan-sans) |
| Contrast thresholds | [WCAG 2.2, Understanding contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| GitHub Pages and custom domains | [GitHub Docs](https://docs.github.com/en/pages) [UNVERIFIED: not opened for this draft] |
| Sonnet line and the name's story | [Initial design brief](https://claude.ai/artifact/EFFuj25hPSDXP4rMSepc7h), References section |
