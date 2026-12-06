# Project validator

Checks a built project folder and reports objective failures: defects a script can settle by looking at files on disk and markup in pages. No taste, no scoring, no opinions about design. If the validator flags something, it is broken in a way a visitor or a search engine can hit.

```bash
python3 validate.py <project-dir>
```

Python 3 only, no dependencies. Output is grouped by file, failures first, then warnings, then a summary line. Exit code is 1 when any objective failure exists, and 0 otherwise, so the script can gate a delivery script or a Phase 12 checklist step.

## Objective failures

Each of these fails the run:

- **Broken internal links.** An `href` or `src` in an HTML file points to a local file that does not exist on disk. External URLs, anchors, and `mailto:` or `tel:` links are not checked. A reference to an existing directory counts as present, since the platform serves its index file.
- **Images referenced but missing on disk.** An `img` source that resolves to nothing. Reported separately from other broken links because a missing image is a visible hole in the page, not just a dead reference.
- **Images without an alt attribute.** The attribute must be present. An empty `alt=""` passes: it is the correct markup for a decorative image, and the validator does not second-guess that call. A missing attribute fails.
- **Missing or empty title.** Every page needs a `title` element with text in it.
- **Missing or empty meta description.** Every page needs a meta description with actual content.
- **Em dash characters in visible copy.** Text nodes and the attribute copy a visitor reads (alt text, labels, placeholders) are scanned. Script and style contents are ignored. The repository bans the character in delivered copy; see `core/anti-ai-slop.md`.

## Warnings

Reported, but they do not change the exit code:

- **Image files over 500 KB** anywhere in the project folder. A warning, not a failure, because a hero photograph can earn its size. The number still goes in the QA record, and [intelligence/asset-intelligence](../../intelligence/asset-intelligence/README.md) plus the [asset-optimizer](../asset-optimizer/README.md) are how it usually comes down.
- **More than one h1 on a page.** Sometimes defensible in a component-built page, always worth a human look. Heading structure judgment belongs to `qa/technical-checklist.md`.

## What it deliberately does not check

- Whether the design is any good. That is the five tests and the human checklists in `qa/`.
- Whether external links work. That needs the network and a policy about redirects and bot blocking; it is a manual Phase 12 step.
- Contrast, keyboard paths, and focus order. Those need a rendered page and belong to [qa/accessibility](../../qa/accessibility/README.md) with axe-core and manual testing.
- Performance scores. See [qa/performance](../../qa/performance/README.md) and Lighthouse in [docs/integrations](../../docs/integrations/README.md).

## Relationship to scripts/check_all.py

The repository root has a similar sounding script, and the split is scope:

| Script | Validates | Run it when |
| --- | --- | --- |
| `scripts/check_all.py` (repository root) | This repository: its Markdown, its banned phrase and placeholder rules, its internal links, and its required structure | Editing the ecosystem itself, and as the automated step named in Phase 12 of `core/workflow.md` |
| `tools/project-validator/validate.py` (this tool) | A project built with the system: its HTML pages and local assets, wherever the project folder lives | Phase 11 and Phase 12 of any project, before the human checklists |

A project run uses both: `check_all.py` conventions govern the copy standards the validator enforces (the em dash rule comes from the same standard), and the validator covers the built output that `check_all.py` was never aimed at.
