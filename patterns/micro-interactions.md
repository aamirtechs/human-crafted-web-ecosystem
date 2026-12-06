# Micro-interactions

## Purpose

A micro-interaction is the small loop between one action and the feedback that proves it worked: press, toggle, copy, save, type. Without it, the user cannot tell whether the interface heard them, so they click again, toggle twice, or paste to check. This pattern specifies the feedback so every small action in the product answers within one frame of input and settles into a state the user can read at a glance.

## Use it when

- A control changes state in place and the user stays on the same screen: toggles, like and save buttons, follow buttons, mute, pin, archive.
- An action produces a value the user will use elsewhere, such as copy-to-clipboard, share links, and generated codes.
- Input needs a live count or limit signal, such as character counters on posts, bios, and SMS fields.
- A repeated action needs protection against double submission, such as a pay button or a send button.

## Do not use it when

- The action navigates somewhere. Page transitions and route changes belong to [motion](motion.md) and the navigation patterns, not to a button press effect.
- The action is destructive or hard to reverse. That needs the confirmation flow in [confirmation-states](confirmation-states.md), not a cheerful toggle animation.
- The feedback would be the only record of an important result. A copied API key or a payment receipt needs a persistent, findable record, not a two second tooltip.
- The control is used by assistive technology in a way a visual flourish would obscure. If the state is not exposed in the accessibility tree, the micro-interaction does not exist for that user.

## Anatomy

1. **Trigger.** The control itself, in its resting state, with a label or icon that names the action before it happens.
2. **Feedback.** The immediate visual response to input: pressed state, icon swap, check mark, count change. Starts within 16 ms of the pointer or key event.
3. **State change.** The settled appearance that differs from the resting state for as long as the new state holds: filled heart, switch in the on position, "Copied" label.
4. **Confirmation text.** A short text change or tooltip for actions whose result is invisible, such as copy. Maximum four words: "Copied", "Link copied", "Saved to library".
5. **Reversal path.** The same control, pressed again, or an Undo action where the pattern calls for one. See [confirmation-states](confirmation-states.md) for undo windows.

## Behavior specification

### Button press feedback

- Pointer down applies the pressed state immediately: background darkens one step on the role ramp, or the element translates 1 px down. Never wait for pointer up; feedback on release feels broken.
- Press feedback duration is the press itself. On release, the control returns to rest over 120 ms using the exit curve in [motion](motion.md).
- Disabled buttons show no press feedback and do not change the cursor. A button that is busy (request in flight) keeps its width, swaps its label for a spinner plus a verb such as "Saving", and ignores further activation. See [loading-states](loading-states.md).
- Keyboard activation (Enter or Space) produces the same pressed state for the duration of the key press. Space activates on key up, Enter on key down; do not fight the platform convention.

### Toggles

- A toggle switch changes its value on click, not on release or drag, unless the control is a slider.
- Knob travel takes 200 ms with the standard ease-out curve. The track color change happens over the same 200 ms, not after it.
- The state must be readable without color: knob position plus an `aria-checked` value, and where space allows, an On or Off label.
- If the change requires a network request, the toggle moves immediately (optimistic) and follows the failure rules in [loading-states](loading-states.md): on failure it returns to the previous position over 200 ms and an inline message explains, for example "Could not turn on notifications. Check your connection and try again."
- Settings that take effect later (for example, "Digest emails start Monday") say so in text next to the toggle. The switch alone cannot carry that information.

### Copy to clipboard

- Click writes to the clipboard, then swaps the button label or icon to a check with the text "Copied" for 2 seconds. After 2 seconds it reverts over 120 ms.
- If the Clipboard API rejects (permissions, insecure context), fall back to selecting the text in the field so the user can copy manually, and change the hint text to "Press Ctrl+C to copy" (Cmd+C on macOS).
- Never copy silently. An unannounced copy trains users to click three times and paste into the wrong document to check.
- For secrets and one-time codes, the confirmation reads "Copied. It will not be shown again" only when that is literally true.

### Like and save actions

- First press fills the icon and increments the count in the same frame. Count changes do not animate digit by digit; the number simply updates.
- The icon fill transitions over 120 to 200 ms. A small scale pulse (1 to 1.15 to 1) is permitted on touch devices only, and only when it is the primary feedback; remove it under reduced motion.
- Second press reverses the action with the same timing. No confirmation dialog for unliking or unsaving; these are low-stakes and reversible by design.
- Counts above three digits use the locale format with an abbreviation the product defines once (1.2k), applied everywhere, not per component.

### Character counters

- The counter is present from the first character when a hard limit exists, formatted as "183 / 280". Before typing starts, show the limit in the field hint instead ("Up to 280 characters").
- At 90 percent of the limit, the counter changes to the warning color and the remaining count replaces the total: "14 left".
- At the limit, typing stops for hard limits, or the counter shows the overage in the error color for soft limits: "12 over". Pick one model per product and use it everywhere.
- Count characters the way the receiving system counts them. For SMS, count segments and say "2 messages" when the text spills into a second segment, because that is what the user pays for.
- Screen readers get the counter state at thresholds only (90 percent, limit reached), not on every keystroke. See the accessibility section.

### Keyboard and focus

- Focus never moves during a micro-interaction. The user stays on the control they activated.
- Every control in this pattern is reachable by Tab and operable with Enter or Space. Toggles also accept the arrow keys when they are part of a radio-style group, and the group follows the radio keyboard model.
- The focus ring stays visible during and after the feedback animation. Animating the ring away, or covering it with a pulse effect, is a defect.
- State changes are announced through the control's own accessible name and state (`aria-pressed`, `aria-checked`, `role="switch"`), not through a separate live region, except for copy confirmation, which uses a polite live region because the button label reverts after 2 seconds.

### Rapid and repeated input

- Controls tolerate fast repeated activation without corrupting state. A toggle clicked five times in a second ends in the state matching the final click, and the knob animates to that position once, not through every intermediate stop.
- Debounce applies to the network request, never to the visual feedback. The interface answers every click immediately and sends at most one request per 300 ms burst, carrying the final state.
- Buttons that start an action (send, pay, publish) lock on first activation until the request settles. Buttons that set a state (toggle, like, follow) never lock; they keep accepting input and reconcile.

### Haptics and sound

- On mobile, a short haptic (10 ms, light) may accompany destructive or high-value confirmations where the platform supports it, such as a completed payment. It never accompanies routine toggles or likes; vibration for every tap becomes noise within a minute.
- Sound is off by default in every product in this system. If a product has a sound identity, it is opt-in in settings, under 70 dB at device volume, and never the only carrier of feedback.
- Haptics and sound are additions to visual feedback, never replacements. A user in a silent room with vibration off gets the complete interaction.

### Worked examples

| Action | Feedback | Timing | Announcement |
| --- | --- | --- | --- |
| Copy install command | Label becomes check plus "Copied", reverts after 2 s | Swap instant, revert fade 120 ms | Polite live region: "Copied" |
| Follow a person | Button fills, text becomes "Following" | Fill 200 ms | Name changes to "Following. Unfollow" |
| Mute a thread | Icon gains slash, row stays in place | Icon swap 120 ms | `aria-pressed` flips, no toast |
| Bio character count | "183 / 280", then "14 left" at 90 percent | Updates per keystroke, text node only | Announced at thresholds only |
| Star a repository | Star fills, count increments by one | Fill 120 to 200 ms | `aria-pressed` flips |

### When two micro-interactions collide

- A control inside a row (a like button inside a clickable card) acts on its own target only. The card's navigation does not fire. Stop propagation deliberately; do not rely on layout luck.
- A busy state on a parent (a form saving) does not freeze unrelated controls on the same screen. Lock scope is the control and its dependents, nothing wider.

## States

| State | Appearance | Entered when |
| --- | --- | --- |
| Resting | Default control styling | Page load, or previous state ends |
| Hover | One step darker or underlined, pointer devices only | Pointer enters |
| Focused | Visible focus ring, resting colors | Tab or programmatic focus |
| Pressed | Darkened or translated 1 px | Pointer down or key down |
| Active (on) | Filled icon, switch right, accent or filled treatment | Action completes |
| Busy | Spinner plus verb label, activation ignored | Request in flight over 300 ms |
| Confirmed | Check plus short text, for example "Copied" | Clipboard write resolves |
| Failed | Returns to prior state, inline message appears | Request rejects |

### Timing summary

Every number in this pattern, in one place for implementers:

| Interaction | Feedback starts | Settles in | Notes |
| --- | --- | --- | --- |
| Button press | Under 16 ms | 120 ms on release | Feedback on pointer down, not up |
| Toggle switch | Under 16 ms | 200 ms | Knob and track move together |
| Copy confirmation | On clipboard resolve | Label reverts after 2 s | Fallback selects the text |
| Like or save | Same frame | 120 to 200 ms | Count updates instantly, no digit animation |
| Character counter | Per keystroke | Instant | Threshold states at 90 percent and at limit |
| Busy button | 300 ms after activation | When the request settles | Earlier than 300 ms, show nothing |

### Copy for micro-interactions

- Confirmation words name the result, not the effort: "Saved", "Copied", "Muted", "Following". Not "Done!", not "Success".
- Toggle labels name the feature, and where the state is not obvious from position alone, the state too: "Email notifications: On".
- Counter text uses plain numerals and the unit the limit is measured in: characters, items, files. Never percentages alone; "82 percent full" forces arithmetic the counter exists to spare the user.
- Tooltips on icon buttons repeat the accessible name exactly. A button named "Save article" with a tooltip reading "Bookmark" is two controls pretending to be one.

## Accessibility requirements

- Use native state attributes: `aria-pressed` for toggle buttons, `role="switch"` with `aria-checked` for switches, `aria-expanded` where the control opens something. A `div` with a click handler and a colored dot is not a toggle.
- Copy confirmation and counter threshold messages use `aria-live="polite"`. Nothing in this pattern uses `role="alert"`; none of these events interrupt.
- Icon-only controls have an accessible name that includes the state or the action result: "Save article" becomes "Saved. Remove from library" when active, so the name does not lie after the state changes.
- Pressed and active states must not rely on color alone. Pair color with position, fill, an icon change, or text.
- All feedback survives `prefers-reduced-motion`: state changes become instant, pulses and knob travel are removed, the end state is identical. The contract is defined in [motion](motion.md).
- Touch targets are at least 44 by 44 px even when the visible icon is 20 px. Pad the hit area, not the glyph.

### Testing micro-interactions

- Test with the network throttled and the request forced to fail. The optimistic rollback path is the least exercised and the most embarrassing when it breaks in front of a user.
- Test every control with the keyboard alone and with a screen reader: the state change must be perceivable in both, not only visible.
- Test rapid repeated activation: ten fast clicks on a toggle, double activation of a send button, paste events into a counted field. State must end consistent with the final input.
- Test at 200 percent zoom and with enlarged text. Counters and confirmation labels that overflow their containers at large text sizes are defects in this pattern, not in the user's settings.

## Performance notes

- Feedback must render within one frame of input. Do the visual change first and the network request second; never gate the pressed state on a response.
- Animate `transform` and `opacity` only. Animating width, height, or margins on a toggle or counter causes layout work on every frame and shifts nearby text.
- Character counters update a text node, nothing else. Re-rendering the whole form per keystroke drops characters on slow devices.
- Debounce nothing in this pattern. Feedback that waits 100 ms to batch updates feels like lag, because it is lag.

## The anti-pattern

The slop version is the button that does a little bounce, fires a burst of particles or a confetti heart, and shows a toast saying "Awesome! Action completed successfully!" for a save the user performs forty times a day. It fails three ways. The celebration is decoration, so it violates the rule that motion has a job. The toast steals attention for information the filled icon already carried. And after the third time, the user stops seeing any of it, including the one occasion when the save actually failed and the feedback mattered. Feedback should be proportional: a 120 ms state change for a one-click action, silence for routine success, and words only when the result is invisible or wrong.
