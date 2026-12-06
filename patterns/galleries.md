# Galleries

## Purpose

A gallery lets a visitor inspect a set of images closely enough to make a decision: buy the product, book the room, hire the photographer, trust the workmanship. This pattern covers image grids, the lightbox that opens from them, and the difference between a product gallery, where images answer questions about one item, and a portfolio gallery, where images are the work itself.

## Use it when

- The images carry information words cannot: condition, colour, scale, finish, fit, before and after.
- There are at least three images of the same subject or the same body of work, and the visitor benefits from comparing them side by side in a grid.
- Individual images reward a closer look at full size, which is the test for including a lightbox at all.
- On a product page, the gallery is the primary evidence. See `../templates/pages/product-detail.md` for how it sits in that page's 7/5 split.

## Do not use it when

- There is one image. Show it at its proper size with a caption. A grid of one and a lightbox for one are ceremony with no payoff.
- The images are decorative atmosphere. Decorative images belong in the layout as single figures, not in an interactive gallery with controls to learn.
- The images are charts, diagrams, or screenshots with text in them. Those need inline placement at readable size next to the text that explains them, not thumbnails that shrink the text to nothing.
- A video explains the thing better and the gallery would duplicate it frame by frame. Pick one medium for the job.

## Anatomy

1. **Gallery region.** A labelled region: `aria-label` such as "Photos of the workshop" or a visible heading immediately before the grid.
2. **Primary image, product galleries only.** The first and largest image, shown at full column width before any thumbnail is chosen. It is a real image in the page, not a background, and it is the image search engines and link previews should find.
3. **Grid or thumbnail strip.** The full set as thumbnails. Product galleries use a strip of 4 to 6 visible thumbnails under or beside the primary image. Portfolio galleries use a grid of 2 to 4 columns depending on viewport.
4. **Thumbnail button.** Each thumbnail is a `button` or a link containing the image, with alt text that distinguishes it: "Side view", "Clasp detail", not the product name repeated six times.
5. **Caption or counter.** Portfolio items carry a caption: title, date, or one line of context. Product galleries carry a counter where the set is large: "3 of 8".
6. **Lightbox dialog.** A modal layer containing the full size image, its caption, previous and next controls, a close control, and a counter. See Behavior specification.
7. **Zoom control, product galleries only.** An explicit button labelled "Zoom" or a magnifier icon with a text label, where the source image is large enough to reward it.

## Behavior specification

### Grid behaviour

- Every thumbnail is reachable and operable without a pointer. Activating a thumbnail in a product gallery swaps the primary image. Activating one in a portfolio gallery opens the lightbox.
- The selected thumbnail in a product gallery is marked visually with an outline or border change and programmatically with `aria-current="true"` or `aria-pressed="true"` on its button. Exactly one thumbnail is selected at a time.
- Swapping the primary image crossfades in 150 to 200 ms when the new image is already loaded, and swaps instantly with no fade when it is not. A fade over a blank frame looks like a bug.
- Image aspect ratios are fixed per gallery and declared with `aspect-ratio` in CSS or width and height attributes. Mixed ratios in one grid use a defined crop (`object-fit: cover`) chosen per subject, never a default centre crop that cuts off the product.
- Captions never appear only on hover. Touch devices have no hover, and a caption that hides is information withheld. Show captions, or put them in the lightbox and say so nowhere else.

### Lightbox behaviour

- Opens on thumbnail activation in portfolio galleries, and on primary image activation or the zoom control in product galleries.
- The dialog contains: the image at the largest size the viewport allows without cropping, the caption for that image, a counter ("3 of 8"), a close button labelled "Close", and previous and next buttons labelled "Previous image" and "Next image" with arrow icons.
- Previous and next wrap around at the ends: next on the last image goes to the first. State the wrap in the counter behaviour, do not trap the visitor at the end with a disabled button and no explanation.
- Changing image inside the lightbox takes 200 to 300 ms for a fade or slide if the image is loaded, and shows a loading indicator after 300 ms if it is not. Preload the immediate neighbours only.
- Clicking the dimmed backdrop outside the image closes the lightbox. Clicking the image itself does not close it. The backdrop is at least 60 percent black so the image, not the page behind, holds attention.
- Escape closes the lightbox from anywhere inside it. Closing returns the visitor to the thumbnail or primary image that opened it, with focus restored to that exact element.
- The page behind the lightbox does not scroll while it is open. Lock scroll on the body for the duration and restore the scroll position on close.
- Only one lightbox exists at a time. Opening a second gallery item while one is open changes the image in place, it does not stack dialogs.

### Zoom behaviour, product galleries

- Zoom is a job, not a gesture puzzle. On desktop, the zoom control toggles a 2x view that follows the pointer over the image region. On touch, pinch zoom on the lightbox image is left to the browser and the page must not disable it with `user-scalable=no`.
- If the source image is less than 1600 px on its long edge, do not offer zoom. A zoom that only shows blur teaches the visitor the product is low quality.

### Keyboard and focus

- Tab reaches each thumbnail button in grid order, then the zoom control where present. Thumbnails are individual Tab stops in a product strip. In a portfolio grid of more than 12 items, thumbnails remain individual stops: do not invent a roving tabindex for a grid that is also a layout.
- Enter or Space on a thumbnail activates it, following native button behaviour.
- When the lightbox opens, focus moves to the close button. Focus is trapped inside the dialog: Tab cycles through close, previous, next, and any caption link, and Shift plus Tab cycles backwards. Focus never falls behind the backdrop.
- Left Arrow shows the previous image and Right Arrow shows the next image while the lightbox is open. These keys do nothing to the page behind.
- Escape closes and returns focus to the opener, as specified above. If the opener was removed from the page while the lightbox was open, focus returns to the gallery region instead.
- Focus indicator inside the lightbox: at least 2 px outline with at least 3 to 1 contrast against both the image area and the backdrop. Test it over a white photograph and over a black one.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| Grid, default | Thumbnails at fixed aspect ratio, captions visible where defined | All thumbnails operable |
| Thumbnail selected, product | Outline on the selected thumbnail, primary image matches it | `aria-current` or `aria-pressed` set on that thumbnail only |
| Thumbnail hover | Slight scale or border change, maximum 150 ms | Never the only way to reveal a caption or control |
| Image loading | Neutral placeholder block at the final aspect ratio | No layout movement when the image arrives |
| Image failed | Placeholder with alt text shown as text and a broken image indicator suppressed | Grid cell keeps its size, lightbox shows the caption and a "Image unavailable" note |
| Lightbox open | Backdrop over a scroll locked page, image centred | Focus trapped, arrows navigate, Escape closes |
| Lightbox loading next | Previous image stays visible until the next is ready, or a spinner after 300 ms | Controls stay operable, counter updates on arrival |
| Zoom active, product | 2x region view following the pointer | Toggle control shows its active state, Escape or the toggle exits zoom |

## Accessibility requirements

- Alt text describes the image's information, per image. "Oak table, top view, showing grain and a repaired knot near the left edge" is alt text. "IMG_2041" and the product name repeated are not. Purely decorative images get `alt=""`, and a gallery should contain few of those by definition.
- The lightbox uses `role="dialog"` and `aria-modal="true"`, is labelled by its caption or by `aria-label="Image viewer"`, and follows the focus trap and focus return rules above. Build it on the native `dialog` element with `showModal()` where support allows, and match that behaviour in any fallback.
- Image changes in the lightbox are announced politely: an `aria-live="polite"` region updates with "Image 3 of 8: Clasp detail" after the image loads. Do not announce on open, when focus on the close button already tells the visitor where they are.
- Controls are buttons with text labels or `aria-label`, at least 44 by 44 px, including the close and arrow controls overlaid on the image. An X drawn in a corner at 20 px is a miss target on every touch device.
- Text over images, including counters on thumbnails, meets 4.5 to 1 contrast. Put the counter on a solid chip, not directly on a photograph of unknown brightness.
- Reduced motion: under `prefers-reduced-motion`, image swaps and lightbox changes are instant, with no fade, no slide, and no zoom follow animation. The lightbox still opens, traps focus, and navigates identically.
- The gallery works with images at 200 percent zoom and on a 320 px viewport: the grid drops to one or two columns, the lightbox controls stay on screen, and no control is positioned off the image edge where a small screen clips it.

## Performance notes

- Serve responsive sizes with `srcset` and `sizes` matched to the actual display width. A thumbnail slot of 300 px must not download the 2400 px original. The lightbox loads the large size, the grid never does.
- Lazy load below the fold grid images with `loading="lazy"` and `decoding="async"`. Never lazy load the primary product image: it is usually the largest contentful paint element, so give it `fetchpriority="high"` and load it eagerly.
- Preload only the lightbox neighbours, one in each direction, and only after the current image has loaded. Preloading the whole set on page load multiplies bandwidth for a look most visitors never take.
- Reserve space for every image with width and height attributes or `aspect-ratio`. A gallery that reflows as images arrive pushes the page content down and fails the layout shift budget on any page it sits on.
- Prefer AVIF or WebP with a JPEG fallback, and compress to the display size. A portfolio of twenty 6 MB originals is a hosting bill and a loading failure, not a quality statement.
- Do not run a JavaScript layout library to arrange the grid. CSS grid with a fixed aspect ratio does the job with no script, no resize listeners, and no shift.

## Product galleries versus portfolio galleries

The two gallery types share a grid and a lightbox and differ in almost everything else.

### Product gallery

- Job: answer questions about one item. Is the stitching even. What does the back look like. How big is it next to a hand.
- Order is fixed and meaningful: front, side, back, detail, scale, in use. Never shuffle or sort it.
- Every image is of the exact variant selected. Changing a colour option swaps the whole set to that colour, and the selected thumbnail resets to the first image.
- Include one scale image where size matters: the item in a hand, on a body, or beside a stated measurement. A grid of floating product shots on white gives no size information at all.
- Video, where present, is one thumbnail among the images, clearly marked with a play icon and a duration. It never autoplays inside the gallery.

### Portfolio gallery

- Job: show the range and quality of finished work. The set is the argument, so curation is the work: 12 strong pieces beat 60 mixed ones.
- Grouping by project, client type, or year is allowed where the set passes about 24 items. Grouping is a filter or a heading structure, not a second gallery hidden behind tabs.
- Each item's caption carries the facts a buyer checks: what it was, for whom, when. A caption of only a project codename tells the next client nothing.
- Clicking an item may open the lightbox or go to a case study page. Pick one per gallery and be consistent across every item in it. A grid where some items zoom and others navigate is a guessing game.

## Filtering and ordering, portfolio galleries only

- Filters appear above the grid as buttons or links with counts: "Kitchens (14)". Activating one filters in place, keeps focus on the filter, and announces the new result count in a polite live region: "14 kitchens shown".
- Filtering never removes the All option, and the active filter is marked with `aria-pressed` or `aria-current` and a visual treatment that is not colour alone.
- Filtering animates nothing longer than a 150 ms fade. Items do not fly around the grid.
- Product galleries are never filtered. A visitor looking at one product's eight photos needs all eight, in order.

## Image treatment rules

- One crop logic per gallery, stated in the project decision log: for example, 4 to 3 for rooms, 1 to 1 for products, originals uncropped for artwork.
- Colour treatment is consistent across a set. Mixing a photographer's warm grade with a phone snapshot's flat colour in one grid makes the work look inconsistent even when it is not.
- Never upscale an image beyond its native resolution to fill a slot. Choose a smaller slot, or reshoot, or leave the item out.
- Watermarks, where a photographer requires them, sit in one consistent corner at low opacity and never cross the subject. A watermark through the middle of every image tells the visitor the gallery expects theft more than it wants a sale.

## Touch and small screen behaviour

- Thumbnails remain buttons on touch. Swipe gestures may move through the lightbox, and a swipe threshold of about 60 px separates a deliberate image change from a pinch or a vertical scroll attempt.
- Pinch zoom inside the lightbox is the visitor's, provided by the browser or the operating system. The lightbox must not intercept two finger gestures to run its own zoom model.
- A double tap zoom, if implemented, is an addition to the zoom control, never a replacement. Undiscoverable gestures cannot be the only route to a feature.
- On a 320 px viewport the grid is one or two columns, captions wrap under their images instead of overlaying them, and the lightbox controls sit in a fixed bar below the image rather than overlaid on its corners, where thumbs cover them.
- The lightbox image on a small screen fits the width and leaves the control bar and caption visible without scrolling. An image that fills the screen and pushes its own close button off it has trapped the visitor in the pattern that exists to free them.

## Empty, single, and mixed sets

- An empty gallery is not rendered. No grid, no heading, no "No images" panel on a product page. The absence is handled at the page level, and the product information carries the page alone.
- A set of two images shows both at full width in sequence or side by side. Two items do not need a thumbnail strip, a counter, or a lightbox with a next button that toggles.
- Mixed media sets (photographs, one video, one diagram) label each thumbnail with its type where the type is not obvious: a duration on video, the word "Diagram" in the alt text and caption. A visitor should never open a thumbnail expecting a photograph and get an autoplaying video.
- Sets above about 40 items paginate or group. A single grid of 120 thumbnails is a loading problem and a scanning problem at the same time.

## Decision checklist before building

Answer these in the project notes before any gallery code is written:

- How many images, of what, and what question does each one answer?
- Product or portfolio rules, and which one governs where a set looks like both?
- Fixed aspect ratio for the set, and the crop logic, stated in one line.
- Largest source size available, and does it justify a zoom control under the 1600 px rule?
- Lightbox or case study pages for portfolio items, one choice for the whole set.
- Who supplies alt text, and when: at upload, not as a cleanup task after launch.

A gallery that cannot answer the first question is a folder of images, not a pattern, and it goes back to content work before it goes to development.

## The anti-pattern

The sloppy version is a masonry wall of uncropped, unsized originals that shove the page around as they load, captions that appear only on hover, and a lightbox with a 16 px close cross in the corner, no keyboard support, no focus trap, and a backdrop click target that also covers the image so one stray click loses the visitor's place. Half the images are stock photographs of other people's products, the alt text is the file name, and the zoom magnifies a 900 px image into visible blur.

It fails on evidence grounds. A gallery exists so the visitor can check the thing closely. Every shortcut in that version removes checkable detail: the crop hides the edges, the blur hides the finish, the missing caption hides the context, and the broken keyboard behaviour hides the whole set from anyone not using a mouse. Fixed ratios, honest sizes, visible captions, and a dialog that behaves like a dialog are the pattern. The rest is a wall of thumbnails pretending to be one.

Related: `./carousels.md` for when a set of images should move instead of sit in a grid, `./scroll-interactions.md` for reveal behaviour inside long portfolio pages, `../templates/pages/product-detail.md` for the product gallery in context.
