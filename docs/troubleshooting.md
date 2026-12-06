# Troubleshooting

Failure situations that recur across projects, with the fix that resolves each and the phase to reopen when the fix does not hold. Work top-down: find your symptom, apply the fix, and if the same symptom returns on the next project, the cause is upstream and the last line of each entry names where.

## Reference sites are unreachable

**Symptom.** A reference URL is down, paywalled, region-blocked, or the site has been redesigned since the client saw it.

**Fix.** Try the site's current version first and note the date you viewed it on the worksheet; an analysis of today's version is still evidence. If the site is gone, use a web archive snapshot and record the snapshot date. If neither works, replace the reference with another site the client reacts to in the same way, and record the substitution in the decision log. Never write an analysis from memory or from a screenshot you half-remember. An analysis of a site you did not actually inspect is worse than one fewer reference, because later decisions will cite it as evidence.

**Upstream cause if it recurs.** Phase 2 collected URLs without opening them. Open every reference the day it is collected.

## The client rejects the visual direction

**Symptom.** Phase 4's direction statement, or the first designed page, gets a flat no.

**Fix.** Do not defend, and do not immediately design a second direction. Ask which specific element fails: the type, the palette, the density, the imagery, or the feeling. Then check the rejection against the Phase 3 synthesis. Two cases follow. If the rejected element traces to the references the client chose, show them that thread; clients often reject their own evidence when they see it built, and the conversation about what they actually want happens then, with the worksheet open. If the element was your addition with no source, it was a source-test failure you caught early; drop it and rebuild the direction from the synthesis. Record the outcome in the decision log either way.

**Upstream cause if it recurs.** Phase 3 synthesis was thin, or likes were recorded as adjectives ("clean", "modern") instead of specifics. Redo the analysis with the client reacting to concrete elements.

## A platform requirement conflicts with a design decision

**Symptom.** Mid-build, the platform cannot do what the design specifies: a layout the builder forbids, a font the platform will not load, a checkout behavior the platform fixes.

**Fix.** Confirm the limitation in the platform's official documentation, not in a forum post; modules in `platforms/` link the authoritative pages. Then decide by size. If the limitation affects one component, adapt the component to the platform's real capability and log the change. If it affects a layout signature or the direction itself, stop and reopen Phase 6 with the client, presenting the specific limitation, the design cost, and the alternative platforms. Building workarounds on undocumented behavior is borrowing trouble: the platform's next update collects.

**Upstream cause if it recurs.** Phase 6 chose the platform before its module was read. The module's restrictions section exists to be read before scaffolding, not during the build.

## Real content lengths break the layouts

**Symptom.** Pages look right with the content you designed around and break with the client's real content: the longest product name wraps into three lines, a German compound word overflows its card, a menu has fourteen items where the design assumed six, an address runs to four lines.

**Fix.** This is a build defect, not a content problem; never ask the client to shorten real names to fit. Fix the layout to absorb the real range: flexible containers, wrapping rules, min and max sizes tested against the longest and shortest real items in the content set. Then add the extremes to your test set for the rest of the project: longest title, shortest title, most items, fewest items, longest word. Check every page type against them at all three widths in the Phase 9 pass.

**Upstream cause if it recurs.** Phase 8 was built against placeholder or average-length content. The workflow requires real content at real lengths from the start for exactly this reason; templates in `templates/` carry realistic content so the failure shows up in the template, not in front of the client.

## Fonts do not load, or load wrong

**Symptom.** Pages render in a fallback face, flash unstyled text, shift layout when the font arrives, or show the wrong weight.

**Fix.** Check in this order. (1) The font files or font service link are actually in the project where the platform expects them; platform modules state the loading mechanism each platform supports. (2) The family name and weights in the CSS match the names the font files declare; a mismatch fails silently to the fallback. (3) `font-display: swap` is set, per `core/design-philosophy.md`, and the fallback stack is close in proportion to the real face so the swap does not move the layout. (4) The weights in use are the weights loaded; a browser synthesizing a bold from a regular is a design defect, not a rendering quirk. If a font service is down or blocked in the client's region, self-host where the license and platform allow.

**Upstream cause if it recurs.** Phase 5 chose a pairing without checking how the Phase 6 platform loads fonts. Font loading is a token decision and a platform fact at once; verify both together.

## The automated QA checks fail

**Symptom.** `python3 scripts/check_all.py` reports failures in Phase 12.

**Fix by failure type.**

- **Banned phrase or em dash found.** Fix the copy, not the checker. The flagged text is in delivered content or in a template; rewrite the sentence to say the plain thing. If the hit is a false positive (a banned word inside a quoted client testimonial, for example), the record notes it and the reviewer judges it under `qa/content-checklist.md`; the script's job is to make you look, and it did.
- **Placeholder text found.** Replace it with real content. If the project genuinely lacks the content (the client has not supplied their history for the About page), the page is not finished; escalate to the client with a specific request and a deadline, rather than inventing plausible text. Invented text that survives to launch is the fake specificity failure.
- **Missing required files.** The platform module's required list is the source. Create the files where the module specifies, with real content or real configuration. An empty file created to satisfy the check will fail `qa/technical-checklist.md` on the scaffold-default items.
- **Broken internal references.** The named target does not exist at the path given. Either the file moved (update the reference) or the file was never created (create it or remove the reference). Check which before editing.

**Standing rule.** Editing `check_all.py` to make a failure disappear is itself a QA failure and is recorded as one. If you believe the checker is wrong, say so in the QA record, fix the checker through the maintenance process in `docs/maintenance.md`, and let the record show both the failure and the resolution.

## The build passes everything and the site still looks generic

**Symptom.** Technical checks green, script green, and the swap test fails: a competitor's logo drops in without friction.

**Fix.** This is an identity failure, and it is fixed in the design, not in QA. Return to the Phase 3 synthesis and the decision log. The usual causes, in order: the layout signatures were never actually distinctive (three grids and a hero is not a signature); the palette came from category habit rather than the brand's world; the imagery is stock with no provenance. Fix the cheapest identity lever first (usually imagery and the hero structure), re-run the swap test, and only then re-run the rest. If two fix rounds do not move it, the direction itself is wrong and Phase 4 reopens.

**Upstream cause if it recurs.** The analysis produced a borrow list of surface features (colors, a font) instead of structural ones (composition, rhythm, density). Redo the synthesis looking at structure.

## Images look fine in the build and wrong on the live site

**Symptom.** Photos are blurry, cropped differently, or noticeably recompressed after deployment.

**Fix.** Check what the platform does to uploads: many platforms resize and recompress, and the module's asset management section states the behavior and the recommended upload sizes. Upload at the platform's recommended dimensions rather than the display dimensions, and verify the treatment on the live URL, not the preview. If the platform's compression is destructive for photography-led work, that is a platform constraint to log and, for a portfolio-grade site, a Phase 6 conversation.
