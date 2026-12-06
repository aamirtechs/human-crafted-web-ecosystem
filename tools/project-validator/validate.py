#!/usr/bin/env python3
"""Objective checks for a built project in the Human-Crafted Web Ecosystem.

Usage:

    python3 validate.py <project-dir>

This validator checks a finished or in-progress project folder (HTML pages
plus their local assets). It reports OBJECTIVE failures only: facts a script
can settle without taste. Subjective findings belong to the human checklists
in qa/ and to docs/quality-standards/README.md.

Objective failures (exit code 1 if any are found):

- Broken internal links: an href or src in an HTML file points to a local
  file that does not exist on disk.
- Missing images: an <img> src points to a local file that does not exist.
  (Also covered by the link check; reported separately because a missing
  image is a visible defect, not just a dead reference.)
- Images without an alt attribute. An empty alt (alt="") is accepted: it is
  the correct markup for a decorative image. A missing attribute is not.
- Pages with no <title> or an empty title.
- Pages with no meta description, or an empty one.
- Em dash characters in visible copy. Script and style contents are ignored;
  text nodes and attribute copy that a visitor reads are checked.

Warnings (reported, but they do not change the exit code):

- Image files on disk over 500 KB.
- Pages with more than one <h1>.

Exit code is 1 when any objective failure exists, otherwise 0.
Zero dependencies; Python 3.9+.
"""

from __future__ import annotations

import os
import sys
from html.parser import HTMLParser

EM_DASH = "\u2014"  # the em dash character, as an escape on purpose
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".svg"}
LARGE_IMAGE_BYTES = 500 * 1024

# Attributes whose values are copy a visitor can read.
COPY_ATTRIBUTES = {"alt", "title", "placeholder", "aria-label"}


def is_local_reference(ref: str) -> bool:
    """True when a href or src points at a local file we can check on disk."""
    ref = ref.strip()
    if not ref:
        return False
    lowered = ref.lower()
    if lowered.startswith(("http://", "https://", "//", "data:", "mailto:", "tel:", "javascript:", "#")):
        return False
    return True


def reference_to_path(ref: str) -> str:
    """Strip any fragment or query string from a local reference."""
    return ref.split("#", 1)[0].split("?", 1)[0].strip()


class PageAudit(HTMLParser):
    """Collects the facts validate.py needs from one HTML file."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[tuple[str, str, int]] = []  # (tag, ref, line)
        self.images: list[dict] = []  # {src, has_alt, line}
        self.title_parts: list[str] = []
        self.has_meta_description = False
        self.meta_description_empty = False
        self.h1_count = 0
        self.em_dash_lines: list[int] = []
        self._in_title = False
        self._hidden_depth = 0  # inside script or style

    def handle_starttag(self, tag: str, attrs: list) -> None:
        line = self.getpos()[0]
        attr = dict(attrs)

        if tag in ("script", "style"):
            self._hidden_depth += 1
        if tag == "title":
            self._in_title = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "meta":
            name = (attr.get("name") or "").lower()
            if name == "description":
                self.has_meta_description = True
                content = attr.get("content")
                if content is None or not content.strip():
                    self.meta_description_empty = True

        for key in ("href", "src"):
            value = attr.get(key)
            if value:
                self.references.append((tag, value, line))

        if tag == "img":
            self.images.append(
                {
                    "src": attr.get("src") or "",
                    "has_alt": "alt" in attr,
                    "line": line,
                }
            )

        # Em dashes in attribute copy a visitor reads (alt text, labels).
        for key in COPY_ATTRIBUTES:
            value = attr.get(key)
            if value and EM_DASH in value:
                self.em_dash_lines.append(line)

    def handle_startendtag(self, tag: str, attrs: list) -> None:
        # Self-closing tags (img, meta, link) carry the same facts.
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style") and self._hidden_depth > 0:
            self._hidden_depth -= 1
        if tag == "title":
            self._in_title = False

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title_parts.append(data)
        if self._hidden_depth == 0 and EM_DASH in data:
            self.em_dash_lines.append(self.getpos()[0])


def iter_html_files(root: str):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in {".git", "node_modules"}]
        for name in sorted(filenames):
            if name.lower().endswith((".html", ".htm")):
                yield os.path.join(dirpath, name)


def iter_image_files(root: str):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in {".git", "node_modules"}]
        for name in sorted(filenames):
            if os.path.splitext(name)[1].lower() in IMAGE_EXTENSIONS:
                yield os.path.join(dirpath, name)


def resolve_reference(project_root: str, page_path: str, ref: str) -> str:
    """Resolve a local reference to an absolute path on disk."""
    clean = reference_to_path(ref)
    if clean.startswith("/"):
        # Root-relative reference: resolve against the project root.
        return os.path.normpath(os.path.join(project_root, clean.lstrip("/")))
    return os.path.normpath(os.path.join(os.path.dirname(page_path), clean))


def audit_page(project_root: str, page_path: str) -> tuple[list[str], list[str]]:
    """Return (failures, warnings) for one HTML file."""
    failures: list[str] = []
    warnings: list[str] = []

    try:
        with open(page_path, encoding="utf-8", errors="replace") as handle:
            text = handle.read()
    except OSError as exc:
        return [f"unreadable file ({exc})"], warnings

    audit = PageAudit()
    audit.feed(text)
    audit.close()

    # Broken internal links and missing images.
    missing_images_reported: set[str] = set()
    for tag, ref, line in audit.references:
        if not is_local_reference(ref):
            continue
        clean = reference_to_path(ref)
        if not clean:
            continue
        target = resolve_reference(project_root, page_path, ref)
        # A reference to a directory counts as present when the directory
        # exists; the platform serves its index file.
        if os.path.isdir(target):
            continue
        if not os.path.exists(target):
            if tag == "img":
                missing_images_reported.add(ref)
                failures.append(f"line {line}: image file missing on disk: {ref}")
            else:
                failures.append(f"line {line}: broken internal link ({tag}): {ref}")

    # Images without an alt attribute.
    for image in audit.images:
        if not image["has_alt"]:
            failures.append(
                f"line {image['line']}: img without alt attribute: {image['src'] or '(no src)'}"
            )

    # Title and meta description.
    title = "".join(audit.title_parts).strip()
    if not title:
        failures.append("missing or empty <title>")
    if not audit.has_meta_description:
        failures.append("missing meta description")
    elif audit.meta_description_empty:
        failures.append("empty meta description")

    # Em dashes in visible copy. One failure per file, with line numbers.
    if audit.em_dash_lines:
        lines = ", ".join(str(n) for n in sorted(set(audit.em_dash_lines)))
        failures.append(f"em dash character in visible copy (line(s): {lines})")

    # Warnings.
    if audit.h1_count > 1:
        warnings.append(f"{audit.h1_count} <h1> elements on one page (expected one)")

    return failures, warnings


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print("Usage: python3 validate.py <project-dir>")
        return 2

    root = os.path.abspath(argv[1])
    if not os.path.isdir(root):
        print(f"project directory not found: {root}")
        return 2

    pages = list(iter_html_files(root))
    print(f"Validating {len(pages)} HTML page(s) under {root}\n")

    total_failures = 0
    total_warnings = 0
    files_with_findings: set[str] = set()
    file_warnings: dict[str, list[str]] = {}

    # Large images are file-level warnings, grouped under their own file.
    for image_path in iter_image_files(root):
        try:
            size = os.path.getsize(image_path)
        except OSError:
            continue
        if size > LARGE_IMAGE_BYTES:
            rel = os.path.relpath(image_path, root)
            kb = size // 1024
            file_warnings.setdefault(rel, []).append(
                f"image file is {kb} KB (warning threshold is 500 KB)"
            )

    for page_path in pages:
        rel = os.path.relpath(page_path, root)
        failures, warnings = audit_page(root, page_path)
        for warning in warnings:
            file_warnings.setdefault(rel, []).append(warning)
        if failures:
            files_with_findings.add(rel)
            total_failures += len(failures)
            print(f"{rel}")
            for failure in failures:
                print(f"  FAIL: {failure}")
            print()

    for rel in sorted(file_warnings):
        warnings = file_warnings[rel]
        total_warnings += len(warnings)
        if rel not in files_with_findings:
            print(f"{rel}")
        for warning in warnings:
            print(f"  WARN: {warning}")
        print()

    print(f"Summary: {total_failures} objective failure(s), {total_warnings} warning(s) "
          f"across {len(pages)} page(s).")
    if total_failures:
        print("Result: FAIL. Fix the objective failures above before delivery.")
        return 1
    print("Result: PASS on objective checks. Warnings and the human checklists in qa/ still apply.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
