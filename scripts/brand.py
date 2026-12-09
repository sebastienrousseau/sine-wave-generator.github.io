#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0 OR MIT
"""Write the site's brand into the front matter of every page.

The waveform theme's layouts read each page's own front matter and
nothing else (ssg 0.0.77 gives layouts no globals and no nested front
matter), so the brand keys in _data/brand.json are set, flat, on every
page under _posts/: the shared keys, then the page's own overrides,
with `default_layout` for a page that has none. Keys listed in `drop`
(read only by the old layouts) are removed. Running it twice changes
nothing.

Usage: brand.py [--check]   (--check: fail if any page is out of date)
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

POSTS = Path("_posts")
DATA = json.loads(Path("_data/brand.json").read_text(encoding="utf-8"))


def quote(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def split(text: str) -> tuple[list[str], str]:
    """Front-matter lines and the body of one page."""
    if not text.startswith("---\n"):
        raise ValueError("no front matter")
    end = text.index("\n---\n", 4)
    return text[4:end].split("\n"), text[end + 5 :]


def wanted(rel: str) -> dict[str, str]:
    keys = {"layout": DATA["default_layout"], **DATA["all"]}
    keys.update(DATA["pages"].get(rel, {}))
    return keys


def rewrite(rel: str, text: str) -> str:
    lines, body = split(text)
    keys = wanted(rel)
    out = []
    for line in lines:
        name = line.partition(":")[0].strip()
        if name in DATA["drop"]:
            continue
        if name in keys:
            out.append(f"{name}: {quote(keys.pop(name))}")
        else:
            out.append(line)
    out.extend(f"{name}: {quote(value)}" for name, value in keys.items())
    return "---\n" + "\n".join(out) + "\n---\n" + body


def main(argv: list[str]) -> int:
    check = "--check" in argv[1:]
    stale = []
    for page in sorted(POSTS.rglob("*.md")):
        rel = page.relative_to(POSTS).as_posix()
        text = page.read_text(encoding="utf-8")
        new = rewrite(rel, text)
        if new == text:
            continue
        stale.append(rel)
        if not check:
            page.write_text(new, encoding="utf-8")
    if check and stale:
        print(
            "brand: out of date, run python3 scripts/brand.py: " + ", ".join(stale),
            file=sys.stderr,
        )
        return 1
    print(f"brand: {len(stale)} page(s) {'stale' if check else 'updated'}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
