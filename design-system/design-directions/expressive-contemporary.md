# Expressive contemporary

**Character:** A poster wall and a product launch at once: saturated color, oversized type, real energy, and a strict system underneath holding it together.

## Typography tendencies

- One strong grotesque with a wide weight and width range leads. Pairing 4 (Archivo + IBM Plex Mono) in [`../font-pairings.md`](../font-pairings.md) is the workhorse; a variable display face proposed by the project works if it has the range to carry a whole site alone.
- Headlines are set very large and tight: display size or beyond it, negative tracking at the `display` letter-spacing token, leading at or below 1.0 where the face allows. Type is treated as image, cropped by the viewport edge when the composition calls for it.
- The mono face grounds the energy: labels, specs, prices, and dates in mono keep the loud pages legible and give the eye a quiet register to rest in.
- Mixed case is the default. All-caps headlines are one device among several, not the house style; a page where everything shouts has no dynamics.

## Color tendencies

- A saturated palette drawn from the brand in token generation: two strong colors are allowed to sit next to each other and argue, in flat fields and hard color blocking.
- Backgrounds take color seriously: full sections in a brand color with text set directly on it are a signature, provided contrast passes the same checks as any other pairing. White is one color among the set, not the default ground.
- Gradients only where the brand itself uses them, in its product, packaging, or print. A gradient invented for the website is a trend, not an identity.
- The accent ration still applies to interface signals: the loud palette is the design, but the current nav item, the primary action, and the price still need a consistent signal that is not just "the brightest thing here".

## Layout signature

- Oversized headlines that break the grid edge or run to the viewport edge, used as the primary composition on landing pages.
- One deliberate disruption per page at most: a rotated label, a cropped image, an element overlapping a section boundary. The disruption is the signature; two per page is noise, and the same disruption on every page is a template.
- Dense, energetic sections alternate with one quiet section per page. The quiet section is structural, not a rest the designer takes: it is where the offer, the price, or the proof sits, set plainly so it can be believed.
- Rows of names, dates, or clients set like listings (a schedule, a roster, a tour poster) are a welcome composition where the content genuinely is a list.

## Imagery treatment

- Bold product photography on flat color grounds, cutouts where the product shape earns it, collage where the brand's world is genuinely collaged.
- Illustration with one consistent hand across the whole site, commissioned or drawn to a brief. A mixed bag of illustration styles reads as stock even when each piece is good.
- Refused outright: generic 3D blob renders, glassy abstract shapes, and gradient mesh backgrounds standing in for photography of the actual product.
- People, where they appear, are the actual community or team where possible. Energy faked with stock photography of strangers celebrating is the fastest way this direction dies.

## Component character

- Radius posture is a signature decision: full pills or fully sharp, chosen once and held across buttons, chips, and cards. Mixing the two postures page by page is the most common way this direction falls apart.
- Buttons are large, with touch targets above the minimum, labels in the project's own voice. The primary action is the loudest component on its page.
- Cards are color blocks where type does the work: a name, a date, a price, set big. Photographic cards are the exception, not the pattern.
- Badges and sticker-like elements are permitted as a system (one shape, one rotation habit, one job, such as marking new items) and refused as scattered decoration.
- Shadows, where used, are hard and offset or absent. Soft floating shadows belong to quieter directions.

## Motion character

- The most movement of any direction, and the most disciplined about it: durations from the tokens (200 ms default, 320 ms for large surfaces), elements arriving with a purpose such as revealing the next step or confirming an action.
- Every animation still defines its `prefers-reduced-motion` behavior in the same breath, per the motion rules in [`../README.md`](../README.md). Energy is not an exemption.
- Motion is refused on reading pages. An article that jiggles is an article unread.

## Best-fit categories

- [SaaS](../../categories/saas.md) and [technology](../../categories/technology.md) products with a confident voice, [landing pages](../../categories/landing-page.md), [ecommerce](../../categories/ecommerce.md) for youth, streetwear, and music-adjacent brands, [personal brands](../../categories/personal-brand.md) built on personality, and [membership and community](../../categories/membership-community.md) sites that run events.

## Failure mode

Trend salad: glass panels, gradient blobs, a marquee, huge type, stickers, and a cursor effect on one page, each trick copied from a different award site, with no system underneath. It dates within a year and, worse, it is interchangeable: swap the logo and the site belongs to any startup in any field. The discipline that saves this direction is subtraction: one disruption per page, one illustration hand, one radius posture, a palette from the brand rather than from the trend. The second failure is noise drowning the offer: if a visitor cannot find the price or the signup within the energy, the energy is working against the business.

## Pairing notes

- **Contrasts with** [architectural minimalism](architectural-minimalism.md): volume against silence. Projects pick a side based on what the brand sounds like in a room.
- **Combines with** [Swiss typography](swiss-typography.md): energy on a grid. Swiss layout discipline keeps expressive color and scale from becoming noise; the standard combination for information-dense products aimed at young buyers.
- **Combines with** [brutalist](brutalist.md) in small doses: brutalist directness in structure, expressive color confidence on top. Motion follows the stricter of the two, which is brutalist.
