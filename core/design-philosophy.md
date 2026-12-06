# Design philosophy

This document governs every design decision made with this repository. When a rule here conflicts with a habit, the rule wins.

## The core belief

A website looks human-made when every visible choice can be explained. Why this typeface. Why this much space. Why the button sits there and not two pixels left. AI-generated design fails because its choices have no reasons, only averages. Our job is to make decisions and be able to defend them.

## Principles

### 1. Identity before layout

Decide what the site is before deciding what it looks like. A bakery in Naples and a freight company in Ohio can both use a hero, a grid, and a footer, but they must never feel like the same site wearing different logos. Identity comes from the brand facts collected in `reference-intake.md`: audience, temperament, price position, geography, history. Write the identity down in one sentence before opening any design tool. Example: "A third-generation bakery that treats bread like a daily newspaper: fresh, local, unpretentious, printed in ink black and flour white."

### 2. References are evidence, not templates

Study real sites the client admires. Extract their type scale, their spacing rhythm, their restraint or their exuberance. Then design something original that would sit comfortably next to them. Copying a reference produces a tribute act. Ignoring references produces generic work. The analysis worksheet in `reference-analysis.md` exists to keep you in the productive middle.

### 3. Typography carries the design

Most pages are text. Choose type like it matters, because it does:

- Pair typefaces with a reason: contrast of era, of construction, of voice. Serif display with a neutral grotesque. A condensed workhorse with an elegant italic. Never two similar sans faces pretending to be a pairing.
- Set a real scale with a ratio and stick to it. Sizes improvised per section are the fastest way to look machine-made.
- Control measure (line length), leading, and tracking per role. Body text between 45 and 75 characters per line. Headlines tight, captions loose.
- Load fonts deliberately. Two families, limited weights, `font-display: swap`, subset where the platform allows.

### 4. Color is a position, not a decoration

- Build the palette from the brand's world: its materials, its place, its products, its photography. A roastery gets coffee, paper, and steel tones because that is its physical reality.
- Every palette needs a working neutral ramp, one primary, one accent used sparingly, and semantic colors for states. If the accent appears everywhere, it accents nothing.
- Gradients are allowed when they mean something (heat, depth, dawn) and banned as a default background treatment.
- Check contrast for text at WCAG AA at minimum. Beauty that cannot be read is a defect.

### 5. Space is composition

Whitespace is not emptiness to fill or a luxury signal by itself. Space groups, separates, and paces. Use a spacing scale, keep a vertical rhythm, and let one element per viewport be the loudest. Crowding everything and emptying everything are both failures of hierarchy.

### 6. One idea per section

Each section answers one question in the visitor's head. What is this. Why should I care. What does it cost. Can I trust you. What do I do next. If a section answers three questions, split it. If it answers none, cut it.

### 7. Photography and imagery with provenance

Use images that belong to the business: its rooms, its products, its people, its process. Generic stock photography of smiling teams in glass offices is an AI-slop marker even when a human picks it. When stock is unavoidable, choose images with specific, imperfect, real detail and treat them consistently (same crop logic, same color treatment) across the site.

### 8. Motion with a job

Animation explains state changes, directs attention, or confirms an action. It never decorates. One well-timed 200 ms ease on a menu beats a page full of floating elements. Respect `prefers-reduced-motion` everywhere, no exceptions.

### 9. Copy is design

Headings state facts and promises in the brand's voice. "We bake at 5 AM so the first loaf is warm at 7" is design. "Welcome to our bakery, where quality meets passion" is filler wearing a headline's clothes. Write copy with the same care as layout, and run it through the content checks in `qa/content-checklist.md`.

### 10. Restraint is a skill, not a style

Minimalism is one direction among many. This philosophy does not require quiet design. It requires that bold, colorful, editorial, or experimental choices be traceable to the references and the brand. A maximalist site with a system beats a minimal site with none.

## Decision record

Every project keeps a short decision log (the examples in `examples/` show the format): identity sentence, references used, what was borrowed and what was rejected, type pairing and why, palette source, layout signatures. If a choice cannot be written down, it was not a choice. It was a default.
