# Maintaining this repository

This repository is a tool that practitioners build real client work on. Its platform facts go stale, its standards get tested by real projects, and its examples age. This document is the process that keeps it trustworthy: who changes what, on what schedule, and how changes are recorded.

## Platform re-verification

Platform modules are the repository's most perishable content. A wrong required-file list or a retired API costs a project real time, so modules are re-verified against official documentation on a fixed schedule, not when someone happens to notice.

**Schedule.**

- Every platform module is re-verified at least once every six months from its last-verified date.
- Modules for platforms with a history of frequent breaking changes (site builders and hosted commerce platforms) are re-verified quarterly.
- A module is also re-verified immediately when: a practitioner reports a discrepancy (see below), the platform announces a major version or a deprecation, or a project built from the module hits a platform fact that was wrong.

**Process, per module.**

1. Open every official documentation link in the module. Confirm each link still resolves and still says what the module claims it says.
2. Walk the module's claims in order: supported technologies, project structure, required files, configuration, styling and component conventions, commerce behavior, SEO and accessibility provisions, performance notes, security notes, build and deployment steps, restrictions, and marketplace or submission requirements.
3. For each claim, mark it confirmed, changed, or removed. Changed claims are updated in the module with the new fact and the new source link. Removed platform features are deleted from the module, not left as history; the changelog carries the history.
4. Update the module's last-verified date to the date the check was completed, and add a changelog entry summarizing what changed, in the form "Shopify module re-verified 2027-03-15: checkout extensibility requirements updated, two deprecated template tags removed."
5. Run `python3 scripts/check_all.py` against the repository itself after the update. A module edit that breaks internal references or introduces a banned phrase fails like any other content.

**Discrepancy reports.** Any user who finds a module contradicting official documentation should report it with the module, the claim, and the official page that contradicts it. Reports are handled ahead of the schedule: verify against the official source, correct the module, bump the last-verified date for that section, and note the correction in the changelog. `docs/faq.md` tells practitioners to follow the official documentation in the meantime, so a reported error never blocks a project.

## Updating a module when official documentation changes

Between scheduled verifications, platform announcements (deprecations, new requirements, changed marketplace rules) are handled as they arrive:

1. Confirm the change in the official documentation or the platform's official changelog. Forum posts and third-party blogs are leads, not sources.
2. Note the effective date. A requirement that takes effect in three months is recorded with its date, so projects starting now can plan; a requirement already in force is corrected immediately.
3. Edit the module: mandatory requirements first, then recommendations. Keep the module's distinction between mandatory, recommended, and optional intact; an update that blurs it creates the exact confusion the modules exist to prevent.
4. If the change alters the required-files list, update the data `scripts/check_all.py` consumes in the same commit, so the automated QA never enforces a retired requirement or misses a new one.
5. Changelog entry, and a version bump per the rules below.

## Versioning

The repository follows semantic versioning, as stated in the root `README.md`:

- **Major (X.0.0):** changes to `core/` standards (philosophy, anti-slop standard, workflow phases), removal of a platform module or category, or any change that would make an in-flight project following the old version non-compliant with the new one. Major changes require a changelog entry that explains the reasoning and the migration effect on in-flight projects, not just the diff.
- **Minor (x.Y.0):** new platform modules, new category playbooks, new templates or patterns, new example projects, and additions to the design system that do not change existing tokens' meanings.
- **Patch (x.y.Z):** corrections to platform facts, clarified wording, fixed links, typo fixes, and re-verification date updates where no claim changed.

Version tags are applied to the repository at each release. Projects record in their decision log which repository version they were built against; a major release never retroactively invalidates a delivered project's QA record.

## Changelog discipline

`CHANGELOG.md` is the repository's memory. Rules:

- Every change that a practitioner would want to know about gets an entry, dated, under the version it ships in. Platform corrections, new modules, standard changes, and removed content all qualify. Pure typo fixes in prose may be batched.
- Entries say what changed and why, in plain language. "Updated Shopify module" is not an entry. "Shopify module: required-files list updated after the platform retired the `theme.css` convention; projects on the old list will fail store review" is an entry.
- Removed content is recorded as removed, with the reason. Nothing disappears silently; a practitioner mid-project must be able to learn what happened to the thing they were following.
- Entries are never rewritten after release. A correction to a changelog entry is a new entry.

## Refreshing the example projects

Examples teach by being complete and current. They rot in two ways: platform drift (the build ages against its platform) and design drift (the example stops representing the standard as the standard sharpens).

- Each example is rebuilt or re-verified against its platform module at least once a year: scaffold still valid, required files still correct, build still clean.
- Each example's QA record is re-run when the QA checklists change materially. If the example now fails a new check, fix the example or, if the check is wrong, fix the check through the normal process; an example that fails its own gate quietly is the worst state this repository can be in.
- An example whose design no longer demonstrates the current standard is refreshed or replaced, and the changelog says so. Examples are not retired for fashion; they are retired when they stop teaching the standard.
- New examples are added when a platform or direction lacks a demonstration, per the extension process in `docs/architecture.md`. Three strong examples beat ten thin ones.

## Keeping the rest current

- **Design system:** token changes are proposed with a project story attached (what real project needed it, what broke without it). Tokens are not added on speculation. Changes to existing token meanings are major-version events for affected projects and are recorded like core changes.
- **Categories and templates:** playbooks are reviewed when a project in that category surfaces a gap; the fix goes into the playbook in the same week the project taught it, while the lesson is specific. Template content is refreshed when its realistic content stops being realistic (prices, dates, technology references).
- **Scripts:** `scripts/check_all.py` changes follow the same rule as the standards it enforces: a change that makes a previously failing pattern pass is a standards change, reviewed like one, and recorded in the changelog with its reasoning.
- **Docs:** this directory is reviewed at every major version. A FAQ answer that no longer matches `core/` is a bug with the same priority as a wrong platform fact.

## Roles

One maintainer owns the schedule and the changelog; module re-verifications can be delegated, but the last-verified date is only updated by whoever actually walked the claims against the official sources. Contributions from practitioners follow `CONTRIBUTING.md`; maintainers apply this document to contributions exactly as to their own changes.
