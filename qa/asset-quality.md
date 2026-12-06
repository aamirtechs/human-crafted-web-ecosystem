# Asset quality standard

Assets are where a well-designed site most often turns generic: the layout is original and the photographs could belong to anyone. This document is the QA standard for images, illustration, icons, and fonts. Selection and treatment are governed by [../intelligence/asset-intelligence/README.md](../intelligence/asset-intelligence/README.md); every project works to an art direction document written before gathering begins (template: [../templates/project/art-direction-template.md](../templates/project/art-direction-template.md)).

## Conformance to the art direction

- Every shipped image is checked against the project's art direction document: subject matter, lighting, style, composition, color treatment, aspect ratio, and crop. An image that is good in itself and wrong for the document is rejected; the document is the standard, not taste in the moment.
- The contact-sheet review is mandatory before shipping: every image on one sheet, at small size, checked for shared light, shared grade, and coherent subject logic. One image that visibly belongs to another project fails the sheet.

## Authenticity

- The specificity test: could this image belong to any business in the category? If yes, it needs a reason to be here, recorded, or it is replaced. Category clichés named in the art direction document are banned outright for that project.
- Images of the actual business (its people, place, product, process) outrank stock wherever they exist. Stock is chosen for specific real detail and treated consistently, never for mood alone.
- No image may imply a fact that is not true: a premises photo that is not the premises, a product shot of a different product, a team photo of models. That is a fabricated claim and grades Critical.

## Provenance, licensing, attribution

- Every image, illustration, icon set, and font has a register entry: source, license, attribution required, and where it is used (format: [../intelligence/asset-intelligence/asset-register-template.md](../intelligence/asset-intelligence/asset-register-template.md)).
- An asset whose license cannot be verified does not ship. This is an evidence test failure and grades Critical.
- Required attribution appears where the license requires it, in the form the license specifies. Verified license with missing attribution is Major.
- Client-supplied assets are verified with the client in writing before use.

## Technical state

- Formats and sizes follow the asset intelligence policy (WebP and AVIF where supported, quality bands, responsive sets). The conversion tooling is [../tools/asset-optimizer/](../tools/asset-optimizer/README.md).
- Every meaningful image has a descriptive alternative text; decorative images are marked decorative. Missing alt on a meaningful image is Major.
- Fonts are loaded in the weights actually used, with licenses recorded, and a fallback stack that does not embarrass the design while loading.

## Grading

Grades follow [scoring-rubric.md](scoring-rubric.md). Authenticity and licensing failures are the asset findings most likely to be Critical; treatment and consistency failures are usually Major; naming and register untidiness is Minor, and still recorded.
