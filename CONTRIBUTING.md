# Contributing

This repository is a working system, not a link dump. Contributions are welcome when they raise the quality of what a practitioner can ship with it.

## What belongs here

- Platform facts that changed, with a link to the official documentation that proves the change and an updated "last verified" date in the module.
- New font pairings, token sets, or component specifications that you have used in a real project and can show working.
- New page templates or patterns with complete, responsive, realistic implementations. Placeholders do not count.
- Category playbook improvements grounded in shipped work.
- QA checks that catch real defects, automated where practical.

## What does not belong here

- Generic advice that could be pasted into any design blog.
- Platform requirements stated from memory. If a module says a file or setting is required, it cites the official source.
- Templates that are screenshots or empty shells.
- Anything with em dashes in prose. This repository bans them in its own writing, and the automated check enforces it.

## Process

1. Open an issue describing the change and why it improves shipped output.
2. Make the change in a branch. Keep each pull request to one topic.
3. Run `python3 scripts/check_all.py` and make sure it passes.
4. In the pull request, state what you verified and link your sources for any platform claim.

## Style rules for writing in this repository

- Write like a senior practitioner talking to a peer. Short sentences. Specific nouns. No marketing filler.
- Separate facts into three classes where it matters: mandatory, recommended, optional. Platform modules depend on this distinction.
- Every claim about a platform links to official documentation.
- Use sentence case for headings.
