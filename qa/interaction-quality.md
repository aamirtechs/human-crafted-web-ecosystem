# Interaction quality standard

Every interaction on a site in this system must earn its place the way every visual element does. This document is the standard behind the interaction test in [core/anti-ai-slop.md](../core/anti-ai-slop.md). Behavior patterns themselves live in the repo's `patterns/` library; motion tokens are governed by [../design-system/token-generation/generation-rules.md](../design-system/token-generation/generation-rules.md).

## The interaction test

For every interaction and animation, six questions. Any "no" is a finding.

1. **Purpose.** Does it serve a user purpose: feedback, orientation, continuity, or explanation? An interaction whose honest answer is "it looked empty without it" is decoration, and the removal test applies.
2. **Brand fit.** Is its character the brand's character? A slow, weighted ease for a law firm; a quick snap for a tool. Motion copied from a trend inherits the trend's brand, not this one.
3. **Reduced motion.** Does it respect `prefers-reduced-motion`, with the reduced version designed (content visible, state changes instant or gently faded), not merely switched off into a broken layout?
4. **Touch.** Does it work on touch: no hover-only affordances, no precision gestures for essential actions, targets sized per [responsive-quality.md](responsive-quality.md)?
5. **Feedback.** Does the user learn what happened: pressed states, loading states for anything over roughly a second, success and error states that are distinguishable without color alone?
6. **Delay.** Does it avoid unnecessary delay: no animation gating content the user asked for, no entrance choreography on repeat visits, no spinner theater for instant operations?

## Standing requirements

- **Keyboard.** Every interactive element is reachable and operable by keyboard, with a visible focus state, in an order that matches the visual order. An essential interaction that fails this is Critical.
- **Loading states.** Skeletons and spinners match the layout they precede. A loading state that shifts the page when content lands is a defect against the performance standard as well.
- **Error behavior.** Interactive failures (a failed submission, a dead filter) announce themselves in place, in words, near the control that caused them.
- **Scroll behavior.** Scroll-driven effects must never hide content from a user who does not scroll the expected way, and must degrade to a fully readable static page with JavaScript disabled or motion reduced.

## Grading

Findings grade under [scoring-rubric.md](scoring-rubric.md): purposeless animation is Minor per instance and Major when it is the page's main event; a blocked essential interaction is Critical. The scripted interaction pass in [visual-regression/](visual-regression/README.md) supplies the objective evidence; brand fit and purpose are human judgments recorded with the reviewer's name.
