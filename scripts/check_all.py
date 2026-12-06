#!/usr/bin/env python3
"""Automated quality checks for the Human-Crafted Web Ecosystem.

Run from the repository root:

    python3 scripts/check_all.py [target-dir]

Checks performed on Markdown and text files under the target:

1. Em dash characters in prose (banned by core/anti-ai-slop.md).
   Applies to every file, no exceptions.
2. Banned filler phrases (brochure verbs and AI copy markers).
   Applies to deliverable-facing content (templates/, examples/,
   categories/, design-system/). The standards documents in core/
   and qa/ name these phrases in order to ban them, so they are
   exempt from this check.
3. Placeholder text: lorem ipsum and stock placeholder names.
   Applies to templates/ and examples/, which must carry real
   content. Standards documents that name the placeholders in
   order to ban them are exempt.
4. Internal relative Markdown links that do not resolve to a file.
5. Repository structure: required root files, one module per
   platform (each carrying a "Last verified" line), and the
   required record set for every example project (brief, reference
   analysis, decisions, design decision record, art direction,
   tokens, QA record).

Scope note: this script is the automated level of the validation
levels table in core/anti-ai-slop.md. It verifies what a machine
can count. Visual originality, brand identity, and content
naturalness are human checks in qa/, and a PASS here must never be
read as a design verdict.

Exit code 0 means every check passed. Exit code 1 lists the failures.
Zero dependencies; Python 3.9+.
"""

from __future__ import annotations

import os
import re
import sys

EM_DASH = "—"

BANNED_PHRASES = [
    "elevate your",
    "empower",
    "leverage",
    "unlock the",
    "seamless",
    "cutting-edge",
    "cutting edge",
    "revolutionize",
    "revolutionise",
    "in today's fast-paced world",
    "in todays fast-paced world",
    "welcome to our website",
    "quality you can trust",
    "solutions for your needs",
]

PLACEHOLDERS = [
    "lorem ipsum",
    "john doe",
    "jane doe",
    "your company name",
    "coming soon page",
]

REQUIRED_ROOT_FILES = [
    "README.md",
    "LICENSE",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "core/design-philosophy.md",
    "core/anti-ai-slop.md",
    "core/reference-intake.md",
    "core/reference-analysis.md",
    "core/workflow.md",
    "core/design-decisions.md",
    "core/design-originality.md",
    "core/creative-direction.md",
    "core/project-memory.md",
    "qa/anti-slop-checklist.md",
    "qa/scoring-rubric.md",
    "intelligence/README.md",
    "commerce/README.md",
    "commerce/conversion-evidence.md",
    "packaging/README.md",
    "tools/README.md",
    "docs/maintenance.md",
]

EXAMPLE_PROJECTS = [
    "forno-vivo-restaurant",
    "ledgerline-saas",
    "maison-arlet-fashion",
]

EXAMPLE_REQUIRED_FILES = [
    "brief.md",
    "reference-analysis.md",
    "decisions.md",
    "design-decisions.md",
    "art-direction.md",
    "tokens.css",
    "qa-record.md",
]

PLATFORMS = [
    "wordpress",
    "shopify",
    "webflow",
    "framer",
    "wix",
    "squarespace",
    "nextjs",
    "astro",
    "nuxt",
    "vanilla",
]

TEXT_EXTENSIONS = {".md", ".txt", ".html", ".css", ".js", ".liquid", ".json"}

LINK_RE = re.compile(r"\[[^\]]*\]\(([^)]+)\)")


def iter_text_files(root: str):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in {".git", "node_modules"}]
        for name in filenames:
            if os.path.splitext(name)[1].lower() in TEXT_EXTENSIONS:
                yield os.path.join(dirpath, name)


def check_file(path: str, root: str, failures: list[str]) -> None:
    rel = os.path.relpath(path, root)
    try:
        with open(path, encoding="utf-8") as handle:
            text = handle.read()
    except (UnicodeDecodeError, OSError) as exc:
        failures.append(f"{rel}: unreadable ({exc})")
        return

    if EM_DASH in text:
        count = text.count(EM_DASH)
        failures.append(f"{rel}: contains {count} em dash character(s), banned in prose")

    lowered = text.lower()
    parts = rel.split(os.sep)
    top = parts[0] if parts else ""
    if top in {"templates", "examples", "categories", "design-system"}:
        for phrase in BANNED_PHRASES:
            if phrase in lowered:
                failures.append(f"{rel}: banned phrase present: {phrase!r}")
    if top in {"templates", "examples"}:
        for marker in PLACEHOLDERS:
            if marker in lowered:
                failures.append(f"{rel}: placeholder text present: {marker!r}")

    if path.endswith(".md"):
        for target in LINK_RE.findall(text):
            target = target.strip()
            if not target or target.startswith(("http://", "https://", "#", "mailto:")):
                continue
            target_path = target.split("#", 1)[0]
            if not target_path:
                continue
            resolved = os.path.normpath(os.path.join(os.path.dirname(path), target_path))
            if not os.path.exists(resolved):
                failures.append(f"{rel}: broken relative link: {target}")


def check_structure(root: str, failures: list[str]) -> None:
    for rel in REQUIRED_ROOT_FILES:
        if not os.path.isfile(os.path.join(root, rel)):
            failures.append(f"structure: missing required file {rel}")
    for platform in PLATFORMS:
        module = os.path.join(root, "platforms", platform, "README.md")
        if not os.path.isfile(module):
            failures.append(f"structure: missing platform module platforms/{platform}/README.md")
            continue
        with open(module, encoding="utf-8") as handle:
            if "Last verified" not in handle.read():
                failures.append(f"structure: platforms/{platform}/README.md lacks a Last verified line")
    for project in EXAMPLE_PROJECTS:
        for name in EXAMPLE_REQUIRED_FILES:
            rel = f"examples/{project}/{name}"
            if not os.path.isfile(os.path.join(root, rel)):
                failures.append(f"structure: missing example file {rel}")


def main(argv: list[str]) -> int:
    root = os.path.abspath(argv[1]) if len(argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if not os.path.isdir(root):
        print(f"target is not a directory: {root}")
        return 2

    failures: list[str] = []
    files = list(iter_text_files(root))
    for path in files:
        check_file(path, root, failures)
    check_structure(root, failures)

    print(f"Checked {len(files)} text files under {root}")
    if failures:
        print(f"FAIL: {len(failures)} problem(s)")
        for failure in failures:
            print(f"  - {failure}")
        return 1
    print("PASS: all automated checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
