# Tabs

## Purpose

Tabs divide one subject into named views that share the same space: description, specifications, and reviews for one product, or the pricing for monthly and annual billing. The visitor chooses which view to see, the choice is labelled in the open, and exactly one view is visible at a time. Tabs work because the views are peers: equal in importance, each complete on its own, and none of them a step toward another.

## Use it when

- One subject has two to five distinct views, each substantial enough to deserve its own panel, and a visitor typically needs one view at a time.
- The views are mutually exclusive in practice: reading the specifications or reading the reviews, not both side by side.
- The labels are short, concrete nouns or noun phrases that fit on one line: "Specifications", "Delivery", "Reviews (128)".
- The comparison between views happens by switching, and the visitor controls the switching. Nothing in a tab panel needs to be visible at the same time as another panel.
- The full set of labels fits the available width at the smallest supported viewport, wrapping to a second row of tabs at worst. If it does not fit, see "Do not use it when".

## Do not use it when

- The content is a sequence or a process: step one, then step two. Steps need a stepper or plain numbered sections, because tabs imply any order and no progress.
- The visitor needs to compare panels side by side, or read them in order as one document. Use stacked sections with headings, or an accordion (`./accordions.md`) where each part can stay open next to the others.
- Any panel holds content the visitor must not miss: safety information, total price, terms that change the deal. Hidden behind a tab is hidden, and a label is not a guarantee of a click.
- There is one view. One panel with one tab is a heading wearing a costume.
- There are more than about seven views, or the labels are long sentences. The tab strip becomes a table of contents that scrolls, which is a sign the page wants sections and a sticky sub navigation instead. See `./scroll-interactions.md`.
- The views are questions and answers. That is an accordion's job: `./accordions.md` covers the decision from the other side.
- On a narrow mobile layout, the tab strip would need horizontal scrolling to fit. Prefer an accordion there, or switch the component at that breakpoint deliberately and record the choice.

## Tabs versus accordion

The short version, stated here and in `./accordions.md`:

- Choose tabs when the panels are peers under one subject, the visitor picks one and is done with the others for now, and the labels fit on one line at every viewport.
- Choose an accordion when the sections are a list read top to bottom, when more than one section may need to be open at once for comparison, when the headings are long, or when the viewport is narrow.
- Never nest one inside the other to solve a content volume problem. If a tab panel needs accordions to fit, the subject has too many views, and the page structure above both patterns is the thing to fix.

## Anatomy

1. **Tab list.** A container with `role="tablist"`, holding all tabs in order, with an `aria-label` where the page has more than one tab set: `aria-label="Product information"`.
2. **Tab.** A button like element with `role="tab"`, one per view. Contains the label, and optionally a count or a status marker that is also present in text: "Reviews (128)", not a bare badge dot.
3. **Selected indicator.** The visual mark of the selected tab: an underline, a filled background, or a border that joins the tab to its panel. It must be distinguishable without colour alone, by position, weight, or the joining border.
4. **Tab panel.** One container per tab, with `role="tabpanel"`, holding that view's content. Exactly one is visible.
5. **Panel label connection.** Each panel carries `aria-labelledby` pointing to its tab, and each tab carries `aria-controls` pointing to its panel. The pairing is explicit in both directions.

## Behavior specification

### Activation mode

- Default to **automatic activation**: moving focus to a tab with the arrow keys selects it and shows its panel immediately. Automatic activation is right when panels load instantly from content already on the page, which is the normal case for this pattern.
- Use **manual activation** only when showing a panel is expensive or slow: it fetches data, renders a heavy chart, or takes more than about 200 ms to appear. In manual mode, arrow keys move focus only, and Enter or Space selects the focused tab. Announce the mode nowhere in the visible UI: the behaviour difference is felt, and the keyboard rules below cover both.
- Pick one mode per tab set, implement it consistently, and do not switch modes by viewport or by panel.
- Clicking or tapping a tab always selects it immediately, in both modes.
- Panel change has no animation longer than a 150 ms fade, and no animation at all under `prefers-reduced-motion`. The content is the event, not the transition.

### Selection and state rules

- Exactly one tab is selected at all times. A tab set with nothing selected, or a panel showing that belongs to no tab, is a broken state and must be impossible in the implementation, not just unlikely.
- On first load, the first tab is selected, unless a valid deep link or a remembered choice applies. If the URL carries a fragment naming a panel, select that panel's tab on load and scroll it into view following the rules in `./scroll-interactions.md`.
- Remembering the last selected tab across visits is allowed only for reference content, never for anything transactional. A returning visitor to a checkout summary must see the default view, not a tab they opened last week.
- Changing tabs never discards visitor work. If a panel contains a form, switching away and back preserves its values. See `./forms-validation.md` for the preservation rule in full.
- Panels are present in the document and hidden with the `hidden` attribute or equivalent when inactive. Do not destroy and rebuild panel content on every switch: it loses scroll position inside the panel, form values, and any state the visitor created.

### Keyboard and focus

This is the WAI ARIA tabs pattern, implemented exactly:

- The tab list is **one Tab stop**. Tab moves into the list and lands on the selected tab. Tab again leaves the list and goes to the panel or the next focusable element after it. Shift plus Tab reverses this.
- Left Arrow and Right Arrow move focus between tabs, wrapping from last to first and first to last. In automatic mode they also select. In manual mode they move focus only.
- Up Arrow and Down Arrow do the same as Left and Right in a horizontal tab list, and are the primary keys in a vertical tab list, where Left and Right are not used for tab movement.
- Home moves focus to the first tab. End moves focus to the last tab. In manual mode, Home and End move focus without selecting.
- Enter and Space select the focused tab. In automatic mode they are harmless duplicates, since the tab is already selected. In manual mode they are the selection keys.
- `aria-selected="true"` sits on the selected tab only. Roving tabindex: the selected tab has `tabindex="0"`, every other tab has `tabindex="-1"`. In manual mode, the tab with `tabindex="0"` is the focused tab when focus is in the list, and the implementation keeps roving tabindex and `aria-selected` in sync as separate facts.
- Focus indicator on tabs: at least 2 px outline, at least 3 to 1 contrast, visible on the selected and unselected tab styles alike. The selected indicator and the focus indicator must be visibly different things: a focused selected tab shows both.
- After selecting a tab by keyboard, focus stays on the tab. It never jumps into the panel. The visitor presses Tab when they are ready to read the panel.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| Selected | Indicator shown, tab joined to or aligned with its panel | `aria-selected="true"`, `tabindex="0"`, panel visible |
| Unselected | Default tab styling, no indicator | `aria-selected="false"`, `tabindex="-1"`, panel hidden |
| Focused, unselected, manual mode | Focus outline on an unselected tab | Panel not yet shown, Enter or Space selects |
| Hover | Background or text change within 150 ms | No selection change on hover, ever |
| Disabled tab | Reduced opacity, not focusable, `aria-disabled="true"` or `disabled` | Used rarely and only with the reason available nearby: a view that becomes available after a step says so in text next to the tab list |
| Panel loading, manual mode | Panel area shows a loading note after 200 ms | Tab is already shown selected, focus stays on the tab |
| Panel empty | Panel shows a plain statement of the fact: "No reviews yet." | Never a blank white box under a selected tab |

## Accessibility requirements

- Roles and attributes are the pattern, not an enhancement: `tablist`, `tab`, and `tabpanel`, with `aria-selected`, `aria-controls`, and `aria-labelledby` wired in both directions as described in Anatomy. A row of buttons that show and hide divs without these roles announces as a row of buttons, and the visitor gets no map of the structure.
- Orientation: set `aria-orientation="vertical"` on a vertical tab list. Horizontal is the default and needs no attribute.
- Panel content follows normal document rules: headings inside panels continue the page's heading order, links and controls inside the visible panel are in the Tab order, and controls inside hidden panels are not reachable by keyboard or announced by screen readers. Hidden means hidden from everyone equally.
- Touch targets: each tab is at least 44 px tall with at least 8 px of separation or a continuous strip where adjacent tabs share an edge and the full strip is at least 44 px tall. Labels do not shrink below the body text size to fit the strip.
- Contrast: tab labels meet 4.5 to 1 in selected and unselected states. An unselected tab in light grey at 2.8 to 1 is a common failure and a real one: the visitor cannot read the views they have not picked yet.
- Reduced motion: panel changes are instant, with no fade and no sliding indicator animation. A sliding underline under `prefers-reduced-motion` is switched to an instant indicator change.
- The tab set works at 200 percent zoom. If the strip wraps to two rows at high zoom, the indicator logic still shows exactly one selected tab and the panels still follow.

## Performance notes

- Ship all panel content with the page for tab sets of ordinary size. Tabs that fetch each panel on first click add 200 ms or more of latency to a click that should feel instant, and they complicate the loading state for no gain.
- The exception is genuinely heavy panels, such as a reviews panel with hundreds of entries. Lazy load that panel on first selection, cache it, and show the loading state defined above. Lazy loading every panel by default is the anti-pattern creeping in through the network tab.
- Keep panel switching under 16 ms of script work. Toggling the `hidden` attribute and two attributes per tab is all the standard implementation does. A framework re-render of the whole panel on each switch is measurable waste.
- Images inside hidden panels load lazily and never block the visible panel. Give panel images fixed dimensions so a hidden panel's images loading later do not shift the visible layout.
- Do not run one tab script instance per tab set with separate listeners on every tab. One delegated listener per tab list covers the keys and clicks.

## Label writing

- Labels are nouns that name the view's contents, in the visitor's vocabulary: "Delivery and returns", not "Logistics". Test: a visitor who has never opened the tab should be able to predict three things inside it.
- Keep labels to one to three words where the content allows it, and never let a label wrap to two lines inside the strip. A wrapped label is a signal the view is an accordion section instead.
- Counts belong in the label where they inform the choice: "Reviews (128)", "Questions (6)". A count of zero is also information: "Reviews (0)" with an empty panel statement beats hiding the tab and leaving the visitor to wonder whether reviews exist.
- Do not label tabs with marketing phrases. "Why you will love it" predicts nothing and reads as a sales panel, which visitors learn to skip, including when the panel later holds something they needed.
- Order tabs by expected need, most wanted first: description, specifications, delivery, reviews is a product order. Alphabetical order is for reference sets where need is uniform.

## URL and sharing behaviour

- Where a panel is linkable content in its own right, give it an id and support the fragment on load, as specified under Selection and state rules.
- Updating the URL on every tab click is optional. If done, use `history.replaceState` or a hash change that does not add a history entry per click. A visitor who opened four tabs has not taken four navigation steps, and the Back button should not treat it that way.
- A copied link opened by another visitor should land on the same tab where the fragment is supported. Test this: it is the whole point of linkable panels.
- Search engines index one URL. Content that must be found by search belongs in the default panel or outside the tab set entirely, stated plainly so nobody buries the page's main content in tab two and wonders about rankings.

## Responsive behaviour

- At widths where the strip still fits, nothing changes. Tabs are one of the few patterns that should look structurally identical on desktop and mobile when the labels are short.
- At widths where the strip does not fit, the options in order of preference are: shorten labels with the content owner's approval, allow a two row strip, or convert the component to an accordion (`./accordions.md`) at that breakpoint.
- Horizontal scrolling of the tab strip is the last resort and is usually a failure signal. If used, the strip shows a cut off tab as the affordance, keeps the selected tab fully visible at all times, and the conversion to accordion is recorded as a known compromise.
- Converting at a breakpoint means two components with identical content and state kept in sync, or one component that renders both ways. It never means the mobile version quietly drops a panel.

## Nested and multiple tab sets

- One tab set per subject. Two subjects on one page get two labelled tab sets, each with its own `aria-label`, visually separated by their subject headings.
- Never place a tab set inside another tab set's panel. Two levels of hidden content mean the visitor must remember two choices to reconstruct a view, and deep linking becomes ambiguous.
- A tab panel that is itself long uses headings, lists, or an accordion for its internal structure, and that choice is made for the content, not to save space the tab already saved.

## Content rules for panels

- Each panel is complete on its own. A panel that opens with "As described above" and depends on text in another panel fails, because the visitor may never open that panel, and a screen reader visitor hears the panels in document order, not in the order the author imagined.
- Panels are written at comparable depth. A full description beside a specifications panel containing two rows tells the visitor the specifications were an afterthought, and they will go and check them on a competitor's site instead.
- Headings inside a panel start one level below the page's section heading and do not repeat the tab label as their first heading. The label already said it.
- Long panels get internal structure: subheadings, lists, a table for specifications. A 900 word wall inside a tab panel is not made readable by the tab around it.
- Tables inside panels follow the page's table rules and remain usable at mobile width, by stacking or by a contained horizontal scroll region that is keyboard reachable. A table clipped by the panel edge is data loss.

## Error and status content in tabs

- A tab whose panel contains a form error after submit is marked in text, for example "Delivery (1 problem)", and the error summary in `./forms-validation.md` links through the tab switch to the field. Switching to that tab programmatically on submit is allowed and expected in a form context, and it is the one case where a tab changes without the visitor choosing it.
- Status that changes over time, such as stock or availability inside a panel, is not hidden behind an unselected tab at the moment it matters. Put the deciding fact next to the action it affects, outside the tab set.
- Badge dots and colour only markers on tabs are banned for status. If a tab needs attention, its label says why in words.

## Decision checklist before building

- Are the views peers under one subject, in the visitor's words?
- Do all labels fit on one line at 320 px width, without scrolling the strip?
- Does any panel hold content the visitor must not miss? If yes, it leaves the tab set.
- Automatic or manual activation, and what makes manual necessary if chosen?
- Are panels linkable by fragment, and has the copied link case been tested?
- What happens to each panel's content with no script? All panels stacked and readable is the acceptable fallback.

Two or more failed answers point to an accordion or to open sections, and that is a good outcome of the checklist, not a failed one.

## The anti-pattern

The sloppy version is a row of pill buttons in light grey, built from divs with click handlers, no roles, no arrow key support, and every button in the Tab order, so a keyboard visitor tabs through six tabs and six panels worth of links in a mixed order they cannot map. The first click shows a spinner while the panel fetches content that was small enough to ship with the page. The selected state is a slightly darker grey that fails contrast, the unselected labels fail it worse, and on mobile the strip scrolls sideways with the third label half cut off, which everyone involved read as a design choice instead of a sign that the page wanted an accordion.

It fails because tabs are a contract: labelled views, one visible, chosen by the visitor, navigable as a single unit. Break the keyboard contract and the pattern is unusable for a large class of visitors. Break the label fit and the visitor cannot see the choices. Break the peer rule by hiding the delivery terms in tab three and the pattern has done active harm. The roles, the roving tabindex, and the activation mode are not ceremony. They are the mechanism that makes the contract real.

Related: `./accordions.md` for the tabs versus accordion decision from the other side, `./forms-validation.md` for forms inside panels, `../templates/pages/product-detail.md` for tabs in a product page layout.
