# Search Interface

## Purpose

The search interface is the input, its suggestions, and its
submission behavior. It lets a visitor state a need in their
own words and reach a results page that matches that wording.
The results page itself is specified in
`../templates/pages/search-results.md`.
This file ends where that page begins.

## Use it when

- The site has enough content that browsing fails:
  roughly 50 or more pages, products, or records, or any
  catalog where names are known in advance, such as SKUs,
  course codes, or document titles.
- Visitors arrive with a specific item in mind.
  Known item search is the strongest case for search.
- Search queries can be logged and reviewed, so failed
  queries can drive content and synonym fixes.

## Do not use it when

- The site has fewer than 20 pages and a clear navigation.
  A search box there is decoration that returns thin results.
- Content is not indexed with titles and descriptions that
  match visitor wording. Fix the content or the index first.
- The real task is filtering a known set. Use
  `./filtering-sorting.md` on the listing page instead.
- Legal or safety content must be found by browsing a
  controlled structure. Search may exist alongside it, but
  it must not be the only path to that content.

## Anatomy

In order:

1. **Search trigger (header form).** On desktop, either a
   visible input in the header or a search icon button that
   expands an input. On mobile, an icon button that opens
   the search field in the header or at the top of
   `./mobile-menu.md`. The icon is a magnifier, labelled
   "Search". It is never an unlabeled glyph alone.
2. **Form.** A `form` with `role="search"`, containing the
   label, the input, and the submit button.
   One search form per page region. The header form and a
   large page level form do not both appear on one page
   unless one is the page main content, such as a home page
   search hero.
3. **Label.** A visible label, "Search", or a visually
   hidden label when a visible heading or the context makes
   the job plain and a submit button labelled "Search"
   sits beside the input. Placeholder text is never the label.
4. **Input.** A single text input, `type="search"`, with
   `name="q"` or the project query parameter, and
   `autocomplete="off"` when suggestions are provided by
   the site. Height at least 44 px. Text size at least
   16 px on mobile, so iOS does not auto zoom on focus.
5. **Clear button (optional).** Appears inside the input
   area once text exists. Labelled "Clear search".
   It empties the input and keeps focus in it.
6. **Submit button.** A real button with the text "Search"
   or a magnifier icon plus accessible name "Search".
   It is always present. Search never depends on Enter alone.
7. **Suggestions panel.** Appears below the input when
   suggestions exist. Contains, in order: suggested queries
   or items in a listbox, then, optionally, a separated group
   of 2 to 4 direct item matches with type labels.
   Total visible suggestions: 5 to 8. No more.
8. **Popular or recent searches (optional).** Shown only
   when the input is focused and empty. Recent searches are
   the visitor own, stored locally, capped at 5, each with
   a remove control, plus a "Clear recent searches" control
   when 2 or more exist. Popular searches are site wide
   terms, capped at 5, and labelled as popular, not personal.

## Behavior specification

- The form submits on Enter in the input and on activation
  of the submit button. Submission navigates to the results
  URL with the query in the query string, trimmed of leading
  and trailing spaces. An empty query does not submit.
  If the input is empty and Enter is pressed, focus stays
  and nothing happens. No results page for a blank query.
- Submission preserves the exact query in the results page
  input, so the visitor can edit and resubmit.
- Suggestions appear after the visitor types 2 or more
  characters, debounced by 150 to 250 ms. No request fires
  on the first character for indexes larger than a small
  static list. Cancel in flight requests when a newer
  query supersedes them.
- Suggestions update at most once per debounce window.
  Results from a stale request never overwrite newer ones.
  Match order is stable for a given query string.
- A suggestion click or tap submits that suggestion as
  the query, or navigates directly to the item when the
  suggestion is a direct item match and is labelled as such.
  The two outcomes must look different: query suggestions
  carry a magnifier or clock icon, item matches carry the
  item type and name.
- Hovering a suggestion highlights it visually but does not
  change the input text. Keyboard active descendant
  selection, described below, does update the announced
  value according to the combobox contract in use.
- The suggestions panel closes on Escape, on submission,
  on focus leaving the form entirely, and on outside click.
  It reopens when the visitor types again.
- On scroll, a panel attached to a header input in a sticky
  header stays attached. A panel in page content closes
  when the input scrolls out of the viewport.
- On resize across breakpoints, the panel closes and the
  query text is preserved. Switching from an expanded
  desktop input to a mobile icon does not clear the query
  if the visitor has typed one in this session.
- Route change closes the panel and, for the header form,
  clears the input unless the destination is the results
  page for that query.
- Spelling help belongs on the results page ("Did you mean"
  and zero result handling are specified there), not as a
  silent rewrite. The interface never submits a corrected
  query different from what the visitor typed without
  showing the correction.
- Voice input, if the platform button is added, is a
  supplement. Its result lands as editable text in the
  input. It never auto submits.

### Keyboard and focus

The input is a combobox when suggestions are provided.

- Tab moves to the input, then to the clear button if
  present, then to the submit button, then out of the form.
  Suggestions are not separate Tab stops.
- Typing opens the panel. The input keeps DOM focus.
  Selection is tracked with `aria-activedescendant`
  pointing to the active option `id`, or focus is roved
  in the listbox if the implementation documents that model.
  Pick one model and use it consistently.
- ArrowDown moves the active suggestion down by one and
  wraps from the last to the first only if the list is
  8 items or fewer. With longer visible lists, it stops
  at the last item. ArrowUp moves up by one. From no active
  suggestion, ArrowDown selects the first, ArrowUp selects
  the last.
- Home and End, while the panel is open and an option is
  active, move to the first and last suggestions.
  Otherwise they keep their normal text editing behavior
  in the input.
- Enter with an active suggestion submits that suggestion.
  Enter with no active suggestion submits the typed query.
- Escape with the panel open closes the panel, clears the
  active suggestion, and keeps focus and text in the input.
  A second Escape clears the input text if the project
  enables that behavior, and the clear is announced by the
  input becoming empty, not by a live message.
- Focus treatment: the input shows a clear `:focus-visible`
  or focus ring on focus by any method, 2 px outline with
  2 px offset or an equivalent border change plus shadow
  token. The active suggestion shows a full row background
  distinct from hover alone when both apply.

## States

| State | Appearance and behavior |
| --- | --- |
| Default, empty | Input empty, no clear button, no panel. Submit button enabled. A disabled submit button for an empty field is not used, because it gives no reason. |
| Focused, empty | Focus ring on input. Recent or popular group may appear. No suggestion request fires. |
| Typing | Text present, clear button visible. Panel may show a pending state after 300 ms if no suggestions have arrived. |
| Suggestions open | Panel visible, 5 to 8 options. Input has `aria-expanded="true"`. Active option, if any, is highlighted. |
| Suggestions closed | Panel hidden. Input has `aria-expanded="false"`. |
| No suggestions | Panel shows one non interactive line, for example "No suggestions. Press Enter to search." It does not show an empty box. The visitor can still submit the query. |
| Loading suggestions | After 300 ms with no response, show a subtle pending indicator in the panel or input end. No spinner that blocks typing. Typing stays fully responsive. |
| Error fetching suggestions | Panel closes or shows one line, "Suggestions unavailable. Press Enter to search." The form still submits normally. Suggestion failure never blocks search. |
| Recent searches shown | List labelled "Recent searches". Each row submits that query on activation. Each row has a remove button of at least 32 by 32 px, 44 px on coarse pointers where space allows. |
| Disabled | Whole form disabled only when search is genuinely offline. The input carries `disabled`, the button carries `disabled`, and a short text reason sits next to the form. This state should be rare and temporary. |

## Accessibility requirements

- The form uses `role="search"` on the `form` element or
  on a wrapping element that contains only the search form.
- Combobox contract: the input carries `role="combobox"`,
  `aria-expanded`, `aria-controls` for the listbox `id`,
  `aria-autocomplete="list"`, and `aria-activedescendant`
  when that model is used. The panel list uses
  `role="listbox"` and each suggestion uses `role="option"`
  with `aria-selected` matching the active state.
  If the implementation cannot meet this contract, ship a
  plain input with no suggestions rather than partial ARIA.
- A result count announcement belongs to the results page.
  Inside this interface, a polite `aria-live` region may
  announce the number of suggestions only when that helps
  the chosen combobox implementation, for example
  "5 suggestions available". It must not announce on every
  keystroke. Debounce announcements with the same 150 to
  250 ms window and suppress repeats of the same count.
- Labels: the input always has a programmatic label.
  The submit and clear buttons always have accessible names.
  Icon only buttons use `aria-label`.
- Touch targets: input and submit are at least 44 px tall.
  Suggestion rows are at least 40 px tall, 44 px on coarse
  pointers. Remove buttons for recent searches meet the
  size stated in States.
- Contrast: placeholder text is not relied on for meaning
  and still meets 4.5 to 1 if it is shown. Suggestion text,
  type labels, and the active row meet WCAG AA against
  their backgrounds.
- Reduced motion: suggestions appear without sliding or
  scaling under `prefers-reduced-motion: reduce`.
  Any fade is limited to 120 ms and removed entirely
  in reduced motion mode.
- The interface works without JavaScript for submission:
  the form performs a normal GET to the results URL.
  Suggestions are an enhancement, not a requirement.

## Performance notes

- Debounce and cache. Cache suggestion responses per exact
  query string for the session. A backspace and retype of
  the same 3 characters costs no second request.
- Keep suggestion payloads small: label, type, and target
  URL or query only. No images in query suggestions.
  Direct item matches may carry one thumbnail at most
  10 KB, with fixed dimensions so rows do not shift.
- The panel causes no layout shift in the page. It is an
  overlay. Opening it must not push content down, except
  in the mobile menu where it sits in flow by design.
- One request in flight at a time for suggestions.
  Abort the previous request on a new query.
- Do not load a search library on every page for a header
  form alone. The header form script, excluding any shared
  framework, should stay under 8 KB compressed.
  Heavier instant search experiences load only on pages
  that use them.
- Recent searches use local storage with a 5 item cap and
  no server sync. Never send recent search history to
  analytics tied to an identity without a stated policy.

## The anti-pattern

The common failure is a magnifier icon that opens a full
screen search overlay with a giant input, no submit button,
and suggestions that appear after 600 ms, reorder as slower
responses land, and vanish when the visitor tries to scroll
to them on a phone. Enter does nothing because the form is
a div. Escape does nothing. Zero suggestions shows a blank
white panel.

It fails because it copies the look of a search product
launch page and drops the form contract underneath it.
Visitors who search by known name need speed and a keyboard
path, not a takeover screen. Slow, unstable suggestions are
worse than none: they train visitors to ignore the panel
and doubt the results page behind it. The fix is a real
form, a visible submit path, a 150 to 250 ms debounce, a
stable short list, and graceful behavior when suggestions
have nothing to say.
