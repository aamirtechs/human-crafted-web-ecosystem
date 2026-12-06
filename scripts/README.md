# Scripts

## check_all.py

Zero-dependency Python 3. Run it from the repository root:

```bash
python3 scripts/check_all.py
```

Or point it at a project folder that follows this repository's structure:

```bash
python3 scripts/check_all.py /path/to/project
```

It checks five things:

1. **Em dashes.** Banned in prose by `core/anti-ai-slop.md`. Any occurrence in any text file fails the run.
2. **Banned phrases.** The brochure verbs and filler constructions listed in `core/anti-ai-slop.md`. This check applies to deliverable-facing content (templates, examples, categories, design system). The standards documents name the phrases in order to ban them, so they are exempt.
3. **Placeholder text.** Placeholder filler and stock placeholder names, checked in templates and examples, which must carry real content.
4. **Internal links.** Relative Markdown links must resolve to files that exist.
5. **Structure.** The required root files exist, and every platform module exists and carries a "Last verified" line.

Exit code 0 is a pass, 1 is a fail with each problem listed, 2 is a usage error. The automated checks cover what machines can judge. The judgment calls live in `qa/`, and both halves are required in Phase 12 of the workflow.
