# QA record: Forno Vivo

Completed per Phase 12 of the workflow: the automated scan, then the five tests from `core/anti-ai-slop.md` by hand, then the checklists in summary.

## Automated checks

A scan of this example folder for the repository's automated rules (em dash characters, banned brochure phrases, placeholder text) returns zero hits. The two HTML pages were opened from disk and exercised: dateline renders the real date, the day band marks the current stretch, the hours table bolds the current day, the form rejects an empty submission and a short phone number, and a valid submission is replaced by the confirmation panel.

## The five tests

1. **Squint test. Pass.** At arm's length the homepage is a masthead, a ruled list with one photograph, a shaded band, one dark photograph, then text. One dominant element per viewport throughout. The bake list, not a headline, owns the first screen, which is the design's intent.
2. **Swap test. Pass.** Replacing the name with a competitor's breaks the page immediately: the bake list is written in the Riccis' voice ("we are not adding a thirteenth"), the facts column is this oven's biography, and the dateline mechanic only makes sense for a business whose stock is baked daily. A pizza chain logo on this page would look like a printing error.
3. **Source test. Pass.** Hero structure traced to the Tartine worksheet (product index as hero) and redirected by the synthesis gap (a standing catalog becomes a daily list). The single photographic section is traced to Via Carota. Palette and type are traced to brand facts in the decision log: flour, ink, oven brick; a book serif against a newspaper grotesque.
4. **Read-aloud test. Pass, after one rewrite.** The first draft of the story section opened with a sentence about passion for authentic Italian cuisine. Read aloud, it sounded like every restaurant site in America. It was replaced with the oven builder's name and the six weeks he spent in the shop. All remaining copy was read aloud against the brief's voice standard; the two approved sentences from the intake appear in spirit throughout.
5. **Removal test. Pass, with two removals made.** An early draft had a small wheat glyph repeated in section headers. Removed: it carried no information. A scroll animation on the tonight panel was also removed; the photograph does the work. What remains decorative is the double rule under the masthead, which stays because it is the paper metaphor's signature, not decoration.

## Checklist summaries

- **Visual.** Hierarchy holds at 360px, 768px, and desktop widths. The tonight panel moves below the photograph on small screens rather than covering it. Radius is zero everywhere except form inputs at 2px. Red appears exactly three ways: dateline stamp, reserve button, sold-out mark.
- **Content.** No filler headlines: every heading contains a fact, a time, a count, or a name. Prices are real prices from the brief. The one statistic-like claim (roughly 220 loaves on a Saturday) is the owners' own figure and is hedged as theirs. Copy rhythm varies; menu descriptions run from four words to three sentences.
- **Technical.** Semantic landmarks throughout (header, nav with aria-label, main, footer), one h1-equivalent wordmark per page with the page heading as h2, skip-free keyboard path verified by tabbing, focus rings visible on paper and on the dark footer, alt text describes the actual photographs, contrast of brick red on flour white checked for the small stamp text (darkened variant used, `--fv-accent-ink`), print stylesheet produces the two-column paper menu the dining room uses.
- **Performance.** Two font families, two weights of Fraunces and three of Libre Franklin, `font-display: swap` via the Google Fonts stylesheet. Images lazy-load below the first. Total JavaScript is one 3.7 KB file with no dependencies.

## Known limitations, recorded honestly

- Photography is served from a stock CDN for this example build. The production note in the decision log stands: the launch site must use the owners' own photographs, treated with one warm grade, or the swap test result changes.
- The preorder form confirms in the browser only. The production version posts to the bakery's email and the confirmation copy already tells the customer a phone call completes the order, so the promise the page makes is the promise the business keeps.
