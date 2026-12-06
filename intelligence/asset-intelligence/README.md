# Asset intelligence

Design decisions get the attention, but visitors judge a site by its pictures first. A precise layout filled with interchangeable stock photography reads as generic no matter how good the grid is. This module governs how visual assets are chosen, prepared, licensed, and recorded for every project: photography, illustration, icons, fonts, and the files themselves.

Every asset used on a site is entered in the project's asset register, using [the asset register template](asset-register-template.md). If an asset is not in the register, it does not ship. The register is what makes licensing, attribution, and replacement possible six months later when nobody remembers where an image came from.

## Photography selection

Photographs of the actual business are the first choice, always: the real shop, the real staff, the real products, shot in the real light. When the business cannot supply photography, stock is chosen against the specificity tests below. An image that fails the tests is rejected even if it is beautiful.

### The specificity tests

1. **The ownership test.** Could this photo belong to any business in the category without looking wrong? A smiling team in a glass office belongs to every consultancy and therefore to none. Fail. A photo passes when something in it is particular: a specific machine, a worn counter, a product with a maker's mark, hands doing the actual work.
2. **The crop test.** Crop the photo to its center third. If the business is still identifiable from what remains, the detail is real. If the crop is just blurred background and a shoulder, the photo was atmosphere, not information. Fail for product and process slots; atmosphere is allowed only in one background slot per site, chosen deliberately.
3. **The competitor test.** Search the same stock library with the obvious category keywords. If the chosen photo, or one from the same shoot, appears in the first results page, competitors are using it too. Pick from deeper in the results or change the search to the specific detail ("sourdough scoring", not "bread").
4. **The light test.** All photography on one site shares a light character: natural window light, hard flash, warm tungsten, flat studio. Mixing light characters across pages reads as assembled, not art directed. When mixing is unavoidable, a consistent treatment (the same duotone, grain, or color grade) is applied to unify them, and the treatment is recorded in the register.

### Working rules

- People in photographs should be doing the work, not posing with the product. A baker's hands in flour outlast a model holding a loaf.
- Faces of real staff and customers need their agreement before use; record the agreement in the register's source column.
- One hero photograph per page, chosen for that page's subject. A site-wide favorite photo reused on four pages is a repetition failure, the visual version of a repeated phrase.
- Reject images with visible stock watermarks, obviously staged handshakes, and any photo whose product does not match what the business sells (wrong model of machine, wrong style of furniture).

## Illustration selection

Illustration earns its place when photography cannot show the thing: a process inside a machine, a service with no physical form, a map of coverage. Decorative illustration added because a section felt empty is removed; the section gets restructured instead.

Rules:

- One illustration style per site: one line weight family, one corner treatment, one color rule (full palette or single accent). Mixing a flat geometric spot illustration with a hand-drawn sketch on the same site fails review.
- Illustrations are drawn or commissioned for the project's subjects. A generic library illustration of a rocket, a lightbulb, or a person at a laptop is the illustration equivalent of a filler headline and is rejected on sight.
- Every illustration has an alt text decision: descriptive if it carries information, empty alt if it is purely decorative and sits beside text that already says the same thing.

## Icon libraries

Icons are a typeface for small symbols. The rules match typography rules: one family, used consistently, never mixed for variety.

- **One library per project.** Choose one icon library for the whole site (for example Lucide, Phosphor, or the platform's own set) and record the choice in the register. Icons from a second library appear only when the first has no equivalent symbol, and the substitution is drawn or adjusted to match.
- **Stroke consistency.** Within a library, use one weight: the same stroke width and the same style variant (outline or filled) across the site. An outline phone beside a filled star is a visible error at small sizes.
- **Size discipline.** Icons render at token sizes only (16, 20, 24 px in most systems). An icon stretched to 48 px as section decoration is confetti; see the anti-slop standard's rule that an icon that carries no information gets removed.
- **Meaning test.** An icon is used where it speeds recognition: contact methods, file types, status indicators. A section heading does not need an icon, and adding one to every heading is a failure mode named in [the anti-AI-slop standard](../../core/anti-ai-slop.md).

## SVG optimization procedure

Icons, logos, and illustrations delivered as SVG are optimized before they enter the project. The procedure, in order:

1. Export from the source tool with the artboard tight to the artwork. Remove editor metadata, comments, and unused defs at export where the tool allows it.
2. Run the file through an optimizer (SVGO with the project's configuration, or the platform's built-in equivalent). The configuration keeps viewBox, removes width and height attributes so CSS controls size, and does not merge paths in logos or illustrations where path separation carries meaning (separate color regions).
3. Check the result visually against the original at 16 px and at 200 px. Optimization that changes rendering at either size is reverted and the settings adjusted.
4. Set color deliberately: icons use `currentColor` so they inherit text color; logos and illustrations keep their specified fills. An icon file with a hard-coded black fill fails review because it breaks in dark sections.
5. Name the file by the naming convention below and enter it in the register with its source (drawn in-house, library name, or commissioned).

## Cropping and the aspect ratio system

Aspect ratios are assigned to layout slots, not chosen per image. The design system defines the slots; photography is cropped to the slot; the slot never stretches to fit a photo that arrived in the wrong shape.

Standard slot set (projects may adjust the numbers, but the set stays small):

| Slot | Ratio | Typical use |
| --- | --- | --- |
| Hero | 16:7 or 3:2 | Page lead image, wide but not cinematic |
| Card | 4:3 | Product and article cards in grids |
| Portrait card | 3:4 | People, tall products |
| Square | 1:1 | Avatars, logos, small product thumbs |
| Banner strip | 21:9 | One wide divider image per site at most |
| Thumbnail | 3:2 at small size | Lists, search results, related items |

Cropping rules:

- Crop to the subject, keeping the detail that passed the specificity tests. A crop that removes the maker's hands to center a product has removed the point of the photo.
- Keep a safe margin around faces and product edges: nothing important within 5 percent of any edge, because responsive crops trim further.
- Record the crop in the register when an image is used at two ratios from one source file, so both crops can be regenerated if the source is replaced.
- Never upscale a small image to fill a large slot. A soft hero image fails review; choose a different photo or a smaller slot.

## Responsive image practice

- Every content image ships with `srcset` and `sizes` matched to its slot: the browser gets a file near the size it will display, not the 3000 px original. As a working set, generate widths at 480, 768, 1080, 1440, and 1920 px, and include only the widths the slot can actually reach.
- The `sizes` attribute describes the slot's real rendered width at each breakpoint (for example, full width on mobile, half the content column on desktop). A `sizes` value copied from another site is a defect; it must be written from this layout.
- Art direction is used when the crop itself must change between breakpoints: a wide hero whose subject sits at the left edge gets a dedicated mobile crop via the `picture` element, not a squeezed version of the desktop file. Use art direction sparingly; each variant is another file to keep licensed, optimized, and registered.
- The hero image is never lazy loaded. Images below the first viewport are lazy loaded. Width and height attributes (or an aspect ratio style) are always present so the layout does not shift while images load.

## WebP and AVIF conversion policy

- **Formats.** Serve AVIF first, WebP as the fallback, and the original JPEG or PNG as the final fallback, wired through the `picture` element or the platform's image pipeline where it does this automatically (Shopify and most Next.js and Astro image components do; a hand-built site writes the markup).
- **Quality settings.** Photographs: AVIF quality 55 to 65, WebP quality 75 to 82. Screenshots and images with text or sharp edges: WebP lossless or quality 90, because lossy artifacts around text are immediately visible. Logos and icons stay SVG; raster conversion of a logo fails review.
- **When not to convert.** If the platform's pipeline already generates modern formats, do not hand-convert and double the file count. If an image is used once at a small size and the original is already under 30 KB, conversion effort goes elsewhere.
- **Verification.** After conversion, compare the converted file against the original at 100 percent zoom on the subject's face, product label, or finest detail. Banding in skies and gradients is the common AVIF failure at low quality; raise quality for that image and note the exception in the register.

## Font licensing

Fonts are licensed assets, and a font file copied from another project is the most common licensing accident in small web work.

- **Where licenses are recorded.** The asset register carries one row per font family, with the license type, the source (foundry, Google Fonts, Adobe Fonts, bundled with a purchase), and where the license text or receipt lives.
- **Common license types in plain terms.**
  - *Open font licenses (OFL, Apache).* Free to use, embed, and modify, including commercially. Keep the license file with the project.
  - *Free for personal use.* Not licensed for a business website. A font marked personal use only fails review for any client or commercial project, however it was obtained.
  - *Desktop license.* Covers print and documents on a stated number of computers. It does not cover embedding the font in a website; web use needs the webfont license.
  - *Webfont license.* Covers serving the font files from the site, often priced by pageviews or by domain. Record the domain and the traffic tier purchased.
  - *Platform bundled.* Fonts from Shopify's font library, Squarespace's library, or a theme's bundled set are licensed through the platform while the site stays on it. Record the platform as the source; if the site migrates, the fonts must be re-licensed or replaced.
- **Self-hosting.** Where the license allows, self-host the font files in the project's font formats (woff2) rather than hotlinking a foundry's servers. Subset to the character sets the site uses; a full multilingual font file for an English-only site is wasted weight.

## Image attribution records

Some licenses require visible credit (many Creative Commons variants, most editorial stock). The rule: if the license requires attribution, the attribution appears where the license says, usually in a credits section in the footer or on an about page, and the register records the exact attribution text so it is never paraphrased into non-compliance.

- The register's attribution text column holds the credit word for word as the license or source page specifies it.
- Attribution is checked at launch against the register: every row marked "attribution required: yes" has its text live on the site. A missing credit is a launch blocker, not a tidy-up item.
- Photographers who supplied images directly (staff, commissioned shoots) are credited by agreement, and the agreement is what the register records.

## Asset naming conventions

File names are lowercase, hyphenated, descriptive of content and slot, with no spaces, no camera defaults, and no final-final versioning. The pattern:

`subject-detail-slot-width.ext`

Examples:

- `sourdough-loaves-rack-hero-1920.avif`
- `sourdough-loaves-rack-card-768.webp`
- `owner-portrait-counter-square-480.jpg`
- `delivery-route-map-illustration.svg`
- `icon-phone.svg`, `icon-clock.svg` for icons (library prefix not needed; the register records the library)
- `font-inter-regular.woff2` for font files

Rejected names: `IMG_4021.jpg` (says nothing), `hero-image-final-v2.png` (versioning belongs in the register and the repository history), `photo1.webp` (will be meaningless in a month), `Untitled design (3).svg` (tool default).

One name per asset across the project. If the same file is used on three pages, it keeps one name and the register lists all three pages; renaming per page creates duplicates that drift apart.
