# Verberant Core — design brief v3 (website)

Dec 10, 2026 · David McGaw

Living version: https://claude.ai/artifact/YREe13t49tPuihKBjLqHYu

## What changed from v2

Version 3 changes the website’s look and structure. It keeps v2’s typefaces, proportion system, photography rules and guardrails. The site moves from a quiet white page to a dark, textured hero with a large moving ring. A new translucent lockup is in play, and color is open again.

| Area | v2 (Dec 1) | v3 (Dec 10) |
| --- | --- | --- |
| Website ground | White (Daylight mode) | A dark, moody stone photograph, full bleed |
| Hero layout | Braid centered, a line of text beneath | Logotype left of center, a narrow text column to the right, ring upper right |
| Motion | Turning braid GIF, centered, on white | A larger ring of thin strands, upper right, over the photograph |
| Lockup | Three woven strands; wordmark in Graphite #666666 | Candidate: five or more translucent overlapping rings; wordmark in a darker charcoal |
| Palette | Five colors decided | Reopened: not yet locked |
| Site structure | One page | A home panel plus About and What we offer |

**Unchanged:** Alan Sans for the logotype, Newsreader for reading, the golden-rectangle unit and Fibonacci spacing, black-and-white photography, accessibility rules, and the voice guidance in the [initial design brief](https://claude.ai/artifact/EFFuj25hPSDXP4rMSepc7h). The v2 brief (`Branding/verberant-core-design-brief-v2.md`) stays the reference for those.

**For Claude Code:** treat *Decided* items as fixed and *Proposed* items as adjustable defaults; say when you change one. Don’t invent copy. Mark gaps as [NEEDS INFO].

## Site concept and structure

The site is three panels over one fixed scene. The stone photograph and the moving ring stay in place, and only the text panel changes. It is still a calling card, not a catalog: each panel says only what David is ready to say.

**Layers, back to front (decided in concept)**

1. **Background:** the stone photograph, full width and kept portrait. The view opens on the wall; the fountain at the bottom is an easter egg for anyone who goes looking.
2. **Motion:** the ring element, upper right, fixed.
3. **Content:** the logotype and the text column for the current panel.
4. **Navigation:** a small, quiet link set naming the three panels.

**Panels**

| Panel | Address (proposed) | Content | Copy status |
| --- | --- | --- | --- |
| Home | / | Logotype; a bold tag phrase; two short paragraphs on what Verberant Core is and does | [NEEDS INFO] |
| About | /about | David’s bio and the origin story of the name | [NEEDS INFO]; whether to tell the Sayers story publicly is still open |
| What we offer | /offer | The basic pitch for AI with Confidence | [NEEDS INFO]; source material is the AI with Confidence brief in the project folder |

Contact is not yet a panel. Version 1 can carry an email link in the navigation or footer. [NEEDS INFO: contact address]

## Hero layout

David’s Dec 10 sketch (`Branding/Website hero sketch 2026-12-10.png`) sets the home panel. The text column starts at the golden section, about 62% across, which matches v2’s 62 / 38 split. Positions below are measured from the sketch, a 924 × 1494 px portrait frame.

| Element | Position in the sketch | Treatment |
| --- | --- | --- |
| Ring (motion) | Centered about 75% across, 14% down; about 24% of the frame’s width | Thin strands in brand colors, outline only, over a quiet part of the wall |
| Logotype | Starts about 28% across; baseline about 25% down, just under the ring | “Verberant Core” on one line, white, Alan Sans bold |
| Text column | Left edge about 62% across; starts about 32% down; about 26% of the width | A bold tag phrase of one or two lines, then plain paragraphs, white, left aligned, ragged right |
| Lower part of the frame | Bottom 45% | Photograph only: the fountain and rocks, no text |

**Proposed rules for the build**

- The logotype here is the wordmark alone on one line, not the stacked lockup. The ring is a separate, larger element, not the logo’s mark. (David, Dec 10)
- Text is white or Felt (#F6F1E7) on the dark photograph. A soft dark gradient behind the column keeps it legible where the stone brightens.
- The tag phrase is the only bold text in the column. Paragraphs stay short, about 25 to 40 characters a line at this width.
- Hang every text element on the grid’s columns; no centered text anywhere. That is the Swiss structure the sketch asks for.

**The photograph stays portrait on every screen (decided, David, Dec 10).** It is 1530 × 2720 px, 9 : 16. On a wide screen it spans the width, so the first view shows only the upper wall, where the ring and text sit. The fountain at the bottom is deliberately out of sight: an easter egg, revealed only by going all the way down. Don’t crop or swap the image to bring the fountain into the first view. [NEEDS INFO: how the fountain is reached, e.g. scrolling past the last panel]

## Mark, lockup and motion element

The website ring already exists in code (David, Dec 10), so the site uses that, not the GIFs. The GIFs have a white background baked in and cannot sit over the photograph. [NEEDS INFO: location of the ring code folder]

**New lockup candidate (Dec 10)** — `Branding/Verberant lockup translucent 2026-12-10.png`

- **Mark:** five or more broad, translucent rings, each offset slightly from a common center, so their overlaps blend into new colors. The ring sits top right, overlapping the end of “Verberant”.
- **Colors, sampled from the image:** magenta (about #D848F0), violet-blue (about #4830F0), blue (about #4860F0), lime (about #C0D860), yellow to amber (about #F0C060 to #F0F060), with a cyan edge (about #78F0F0). These are brighter and more saturated than v2’s five decided colors.
- **Wordmark:** “Verberant” over “Core”, Alan Sans bold, right aligned, in a charcoal sampled at about #3D3D3D, on a light gray ground of about #F5F5F5.
- **Unlike v2’s lockup,** the strands overlap with transparency rather than weaving over and under.

**Website motion element (proposed)**

- A larger ring made of thin strands, outline only, as in the sketch. The sketch shows three or four strands in blue, green, red and amber tones.
- Motion follows v2’s principle: slow and continuous, like a held chord. The strands drift apart into a braid and back into unison, with the whole ring turning slowly. Keep the 14-second loop as a starting point.
- Use `prefers-reduced-motion` to show a still ring, ideally at a moment of full braid.
- One animated element per page, and it stays put while the panels change.

**For Claude Code:** use David’s existing ring code as the motion element. Keep its look and timing; adapt only what the page needs (position, size per screen, reduced motion, colors on the dark ground). If its colors, stroke width, size or loop length are not already variables, expose them as CSS custom properties so David can tune them in the browser.

## Color on dark

Color is not locked. Whatever set wins, the dark stone changes which colors work: navy and the deep blues nearly vanish, while lime, yellow, mustard and sky stand out. The stone photograph averages a luminance of about 23%, close to #343434, and about #2C2C2C where the ring sits.

**Contrast against the stone (WCAG ratio, computed from the hex values).** For text, 4.5 or more passes at body size and 3 or more at large sizes. For the ring’s strands, 3 or more keeps a thin line clearly visible.

| Color | Set | Hex | On stone average | On ring zone |
| --- | --- | --- | --- | --- |
| White | Neutral | #FFFFFF | 12.4 | 14.0 |
| Felt | Neutral | #F6F1E7 | 11.1 | 12.4 |
| Leaf | v2 | #BDD93F | 7.8 | 8.8 |
| Lime | New lockup | about #C0D860 | 7.8 | 8.8 |
| Yellow | New lockup | about #F0C060 | 7.4 | 8.3 |
| Mustard | v2 | #DDB43C | 6.3 | 7.1 |
| Sky | v2 | #5199F0 | 4.2 | 4.8 |
| Magenta | New lockup | about #D848F0 | 3.6 | 4.1 |
| Ember | v2 | #C54831 | 2.6 | 2.9 |
| Blue | New lockup | about #4860F0 | 2.5 | 2.8 |
| Graphite | v2 | #666666 | 2.2 | 2.4 |
| Violet-blue | New lockup | about #4830F0 | 1.8 | 2.0 |
| Navy | v2 | #1D4678 | 1.3 | 1.5 |

**Proposed rules**

- Text on the photograph is White or Felt only.
- Ring strands use colors at 3 or above, or are lightened for the dark ground. Ember, the blues and Navy need a lighter tint to hold up; v2 already noted that the navy strand disappears on dark.
- The charcoal wordmark of the new lockup becomes white or Felt in the reversed, dark-ground version.
- Keep color in the ring only. Navigation, rules and links stay neutral, with at most one accent for the active panel.

[NEEDS INFO: which strand set to carry forward, v2’s five, the new lockup’s, or a blend]

## Typography and grid

The sketch sets its text column in a sans, not v2’s Newsreader serif. That suits the Swiss, structured look David wants, so v3 proposes Alan Sans for the website’s short text and keeps Newsreader for long reading.

| Role | Typeface | Status |
| --- | --- | --- |
| Logotype | Alan Sans bold, roman, upper and lower case | Decided (v2) |
| Tag phrase | Alan Sans bold | Proposed (from the sketch) |
| Panel text on the website | Alan Sans regular | Proposed (from the sketch); Newsreader is the alternative |
| Navigation and labels | Alan Sans medium | Proposed (v2) |
| Long reading, documents, quotations | Newsreader | Decided (v2) |

Alan Sans has no italic, so emphasis in panel text uses weight, not italic.

**Grid (proposed)**

- Keep v2’s 12-column grid, Fibonacci spacing (8, 13, 21, 34, 55, 89, 144 px) and type scale.
- The text column starts at the golden section, about 62% across on large screens, as in the sketch.
- Everything is left aligned and hangs from column edges; the logotype, tag phrase and paragraphs share one baseline rhythm.
- On phones, the column moves under the logotype and spans most of the width. The ring stays upper right, smaller.

## Moving between panels

Panels slide sideways over the fixed photograph and ring, but visible links do the main work. Swipe suits phones; on desktop, sideways movement is hard to discover and awkward with a trackpad.

**Proposed behavior**

- A small link set (Home, About, What we offer) sits in a fixed spot and marks the current panel.
- Each panel has its own address (/, /about, /offer), so links can be shared and the browser’s back button works. All three can live in one HTML file with the address updated by script.
- Movement between panels: the text slides sideways and fades, about 400 to 600 ms, eased. The photograph and ring do not move.
- Inputs: the links, a swipe on touch screens, and the left and right arrow keys.
- With `prefers-reduced-motion`, panels change with a simple fade or none.
- Without JavaScript, the three panels show as ordinary sections, one under another.

**Alternative to test:** ordinary vertical scrolling, with the photograph and ring fixed behind. It is the simplest and most familiar option. Mock up both before deciding. [NEEDS INFO: decision after the mock-up]

## Assets and build notes

The build is Claude Code’s job: a static site on GitHub Pages at verberantcore.com, as in v2. Design exploration of color and the desktop composition can happen first in Claude Design.

**Assets in `Branding/`**

| File | What it is | Note for the web |
| --- | --- | --- |
| `Stone_background.jpeg` | The stone wall and fountain; 1530 × 2720 px, 850 KB | Kept portrait on all screens; the fountain at the bottom stays out of the first view. Mostly gray but not pure monochrome: mean saturation about 15%, with blue in the rocks |
| `Website hero sketch 2026-12-10.png` | David’s home-panel sketch; 924 × 1494 px | Layout reference only |
| `Verberant lockup translucent 2026-12-10.png` | New lockup candidate on light gray; 1092 × 916 px | Needs a vector version and a reversed version for dark grounds |
| `Verberant logo lockup.png` | v2 lockup, three woven strands | Superseded if the new candidate is chosen |
| `verberant-braid-loop.gif`, `verberant-braid-loop-turning.gif` | v2 motion, on white | Not usable over the photograph; reference for timing only |

**Build notes for Claude Code**

- Plain HTML, CSS and a small script; no framework, no build step.
- Serve the photograph as responsive WebP or AVIF with a JPEG fallback, sized for phones and large screens. Preload the first image.
- Use David’s existing ring code (see Mark, lockup and motion element). No GIF or video on the page.
- Define every color, size, space and motion value as a CSS custom property.
- Meet WCAG 2.2 AA: White or Felt text only on the photograph, visible focus states, real links for navigation, alt text for the photograph.
- Keep v2’s metadata, favicon and repository notes, with this brief added as `docs/design-brief-v3.md`.

**Guardrail checks against v2**

- v2 asks for true black-and-white photographs. Either desaturate the stone image fully, or record a deliberate exception for its cool cast.
- v2 says never to place the braid over a busy photograph. The sketch places the ring over the quietest part of the wall (luminance varies little there), which satisfies the rule; keep it there.
- v2 warns against “dark-mode futurism”. A dark photograph of stone and water reads as natural rather than techy, but avoid glows on the ring.
- [NEEDS INFO: source and license of the stone photograph]

## Open questions

- [ ] **Palette.** Carry forward v2’s five colors, the new lockup’s brighter set, or a blend? On the dark ground, the blues and navy need lightening either way.
- [ ] **Lockup.** Does the translucent ring replace v2’s woven braid as the primary mark? If so, how many rings, and which colors?
- [ ] **Ring on the site.** Thin outlines as in the sketch, or broad translucent bands like the new lockup?
- [ ] **Panel text typeface.** Alan Sans, as in the sketch, or Newsreader as v2 specified?
- [ ] **Desktop composition.** Settled: portrait everywhere. Still open: how the fountain is reached on each screen size.
- [ ] **Navigation model.** Sideways panels or vertical scrolling, after a mock-up of each.
- [ ] **Photograph.** Source and license; full monochrome or a cool cast?
- [ ] **Vector files.** SVG of the new mark and the wordmark, and a reversed version for dark grounds.
- [ ] **Copy.** Home tag phrase and paragraphs, the About bio and origin story, the What we offer pitch, and a contact address.
- [ ] **Faith register.** Still open from v2: how explicit to be on the first site.

## Source map

| Claim | Source |
| --- | --- |
| Dark textured background, motion upper right, Swiss typography, About and What we offer panels, swipe idea, colors not locked | David’s message, Dec 10, 2026 |
| Hero positions, sans text column, ring as a separate element from the logo | David’s sketch, `Website hero sketch 2026-12-10.png`, measured Dec 10; the ring note is David’s, Dec 10 |
| New lockup colors, wordmark and ground colors | Sampled from `Verberant lockup translucent 2026-12-10.png`, Dec 10 (approximate) |
| Stone photograph size, luminance and saturation | Measured from `Stone_background.jpeg`, Dec 10 |
| Contrast ratios | Computed with the WCAG relative-luminance formula from the hex values above; thresholds from [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Unchanged decisions, guardrails, GIF details, grid and spacing | Design brief v2, `Branding/verberant-core-design-brief-v2.md`, Dec 1, 2026 |
