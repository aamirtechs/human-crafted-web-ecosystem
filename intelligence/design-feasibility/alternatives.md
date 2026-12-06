# Alternatives that preserve visual intent

When the [feasibility check](README.md) returns Feasible with adaptation or Not feasible on a designed element, the project needs a substitute. The failure mode this document exists to prevent is the quiet downgrade: the developer, mid-build, replaces the impossible element with whatever the platform makes easy, and the design loses the one property that made the element worth having, without anyone deciding that loss. An alternative chosen by this method is a design decision. A downgrade is an accident.

## The method

Four steps, in order, for every substitution.

### 1. Name the intent in one sentence

State what the visitor should perceive or feel, without naming the mechanism. "The bakery has been here for decades and is in no hurry" is an intent. "Parallax hero" is not; it is a mechanism wearing an intent's clothes. If the sentence cannot be written, the element had no intent, and the correct substitute is deletion, recorded as such.

### 2. Identify the property that carries the intent

Most visual intent is carried by a short list of properties: **scale** (one thing much larger than the rest), **contrast** (a sharp difference in weight, color, or density), **rhythm** (a repeated interval the eye can follow), **motion** (change over time, and its speed), and **density** (how much is present per viewport). Name the one or two properties doing the work in the original element. This step is the whole method: mechanisms are platform-specific, but properties are portable. Any platform that can produce the property can carry the intent.

### 3. Find another mechanism on this platform that produces the same property

Search the platform's native means first: its layout controls, its type settings, its image treatments, its built-in animation presets, its section patterns. The substitute will look different from the original; that is expected and acceptable. What it must not be is weaker in the carrier property. If the original carried intent through scale, a substitute with modest scale is not a substitute, whatever else it does well. Check the candidate against the [compatibility matrix](../../platforms/compatibility-matrix/README.md) capabilities for the platform, and test it in the editor or a staging build before committing the record.

### 4. Record the substitution, including the loss

The substitution goes into the project's decision record (format in [core/design-decisions.md](../../core/design-decisions.md)) with four fields: the original element, the intent, the substitute mechanism, and what is honestly lost. The loss is written in plain terms, not minimized. If the loss is large enough that the intent no longer lands, the substitution is rejected and the element returns to creative direction; an alternative that preserves the schedule but not the intent has preserved nothing.

## Worked substitution 1: parallax hero on a builder platform

**Situation.** The direction calls for a scroll-driven parallax hero: foreground type and background photography moving at different rates as the visitor scrolls. The chosen builder platform offers no scroll scripting and no way to attach scroll position to element position.

**Intent.** The visitor should feel the place has depth and that the visit unfolds gradually, rather than arriving all at once.

**Carrier property.** Motion, specifically differential motion: two layers moving at two speeds is what produces the depth. The depth is the intent; the scroll linkage is only how the original produced it.

**Substitute.** A fixed-attachment background photograph (the platform's native background setting) behind a foreground panel that scrolls over it in the normal document flow. The photograph holds still while the content moves across it, which produces the same two-speed relationship with the mechanism inverted: instead of both layers moving at scripted rates, one layer is fixed by the platform and the page supplies the other speed for free. A slow Ken Burns drift on the photograph, if the platform's image animation presets offer one, can be added, but the substitution stands without it.

**Honestly lost.** The graded middle ground. True parallax lets the designer tune the ratio between layers and ease it; the fixed background offers exactly one ratio, set by the scroll itself, and no easing. The effect is also weaker on mobile browsers that ignore fixed attachment, where the hero degrades to a static photograph behind a panel: still composed, but the depth cue is gone for the majority of visitors if the audience is mobile-first. That degradation was the deciding fact recorded in the decision record, and the composition was adjusted so the hero works as a still image first and gains depth on desktop, rather than depending on depth to work at all.

## Worked substitution 2: oversized custom typeface on a font-library platform

**Situation.** The direction specifies a licensed display face, bought for the project, set at very large sizes as the site's main signature. The platform permits fonts only from its built-in library; custom font upload is not available on the client's plan.

**Intent.** The visitor should register the firm's name and headlines as a physical presence, closer to signage than to text.

**Carrier property.** Scale, supported by letterform character. Size does most of the work; the specific face contributes distinctiveness, but a headline at 120 px in a strong library grotesque has more presence than the custom face at 48 px ever would.

**Substitute.** Select from the platform library the face with the closest construction (not the closest name): same skeleton, similar contrast, similar default spacing, verified by setting the firm's name in both and comparing the silhouettes. Then recover the lost distinctiveness through the variables the platform does control: push display sizes to the top of the type scale, tighten tracking at display sizes, set headlines in the case treatment the direction specifies, and give the display face exclusive territory (it appears at display sizes only, never for body or labels), so its association with scale stays absolute.

**Honestly lost.** True uniqueness of letterform. A library face is available to every other customer of the platform, including competitors, so the typeface alone can no longer serve as the identity marker the direction intended; the identity has to be carried by the combination of scale, restriction, and treatment, which is copyable in principle though rarely copied in full. The record also notes the exit: if the brand later needs the letterform itself to be ownable, the remedy is a plan upgrade or a platform change, and that is a business decision, not something design can engineer around.

## Worked substitution 3: magazine layout on a single-column editor

**Situation.** The direction calls for a multi-column magazine article layout: a wide measure for the opening, pull elements in a side column, and images breaking the column grid. The platform's content editor produces a single column of stacked blocks; there is no column structure for article content.

**Intent.** The visitor should feel they are reading a publication with an editorial hand in it, not a feed of posts.

**Carrier property.** Rhythm, with contrast in measure. What makes the magazine layout read as edited is the recurring pattern of variation: text runs, then an interruption (image, pull quote, rule, number) at intervals the reader learns to expect, and the visible difference between the narrow text measure and the wider elements that break it.

**Substitute.** Build the rhythm inside the single column. Set the body text to a deliberately narrow measure using the editor's width controls, and alternate block types on a planned cadence: a fixed number of text blocks, then one wide element (full-width image, oversized pull quote, or a numbered section marker) that spans beyond the text measure. The contrast between the narrow column and the wide interruptions reproduces the magazine's core signal, edited variation, using only stacking and width, the two things the editor does control. Section markers and rules are images or styled text blocks, prepared as a small kit so the firm's editor can reproduce the cadence without design help.

**Honestly lost.** Simultaneity. In a true multi-column layout the pull quote sits beside the passage it quotes, and the reader's eye moves between them; in the stacked substitute the interruption comes after the passage, in sequence, so it punctuates rather than comments. Long articles also grow longer on the page, since nothing runs in parallel. The record notes both, and notes the compensating gain honestly as well: the stacked version is the stronger mobile layout of the two, and on this project the audience reads long articles mainly on phones, which is why the substitution was accepted rather than escalated into a platform change.
