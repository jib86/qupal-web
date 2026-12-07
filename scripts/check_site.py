#!/usr/bin/env python3
"""Static checks for the QuPAL website.

Runs without third-party dependencies, so it works the same locally and in CI:

    python3 scripts/check_site.py

Checks:
  * every local file referenced from index.html (src, href) exists;
  * every element with data-en also has data-es (and vice versa), including
    the data-aria-en / data-aria-es pairs used for accessible labels;
  * every <img> has an alt attribute;
  * team photos are square JPEGs of 240x240 px.
"""

from __future__ import annotations

import struct
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"
TEAM_DIR = ROOT / "assets" / "img" / "team"
TEAM_PHOTO_SIZE = (240, 240)

EXTERNAL_SCHEMES = {"http", "https", "mailto", "tel", "data"}
I18N_PAIRS = (("data-en", "data-es"), ("data-aria-en", "data-aria-es"))


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.errors: list[str] = []
        self.references: list[tuple[int, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        line = self.getpos()[0]
        attributes = dict(attrs)

        for name in ("src", "href"):
            value = attributes.get(name)
            if value:
                self.references.append((line, value))

        for first, second in I18N_PAIRS:
            if (first in attributes) != (second in attributes):
                missing = second if first in attributes else first
                self.errors.append(f"index.html:{line}: <{tag}> lacks {missing}")

        if tag == "img" and "alt" not in attributes:
            self.errors.append(f"index.html:{line}: <img> without alt")


def is_local(reference: str) -> bool:
    if reference.startswith("#"):
        return False
    parsed = urlparse(reference)
    return parsed.scheme not in EXTERNAL_SCHEMES and not parsed.netloc


def jpeg_size(path: Path) -> tuple[int, int] | None:
    data = path.read_bytes()
    if data[:2] != b"\xff\xd8":
        return None
    position = 2
    while position + 9 < len(data):
        if data[position] != 0xFF:
            position += 1
            continue
        marker = data[position + 1]
        if marker in (0xC0, 0xC1, 0xC2):
            height, width = struct.unpack(">HH", data[position + 5 : position + 9])
            return width, height
        segment_length = struct.unpack(">H", data[position + 2 : position + 4])[0]
        position += 2 + segment_length
    return None


def main() -> int:
    parser = SiteParser()
    parser.feed(INDEX.read_text(encoding="utf-8"))
    errors = list(parser.errors)

    for line, reference in parser.references:
        if not is_local(reference):
            continue
        target = ROOT / urlparse(reference).path.lstrip("/")
        if not target.exists():
            errors.append(f"index.html:{line}: missing file {reference}")

    for photo in sorted(TEAM_DIR.glob("*")):
        if photo.name.startswith("."):
            continue
        if photo.suffix.lower() != ".jpg":
            errors.append(f"{photo.relative_to(ROOT)}: team photos must be .jpg")
            continue
        size = jpeg_size(photo)
        if size != TEAM_PHOTO_SIZE:
            errors.append(
                f"{photo.relative_to(ROOT)}: is {size}, expected {TEAM_PHOTO_SIZE}"
            )

    if errors:
        print("Site check failed:")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"Site check passed ({len(parser.references)} references checked).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
