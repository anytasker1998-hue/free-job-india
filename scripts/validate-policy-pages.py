#!/usr/bin/env python3
"""Static validation for Free Job India policy pages; uses only Python stdlib."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, unquote
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://anytasker1998-hue.github.io/free-job-india/"
PAGES = (
    "about.html", "contact.html", "cookies.html",
    "disclaimer.html", "privacy-policy.html", "terms.html",
)
ERRORS = []

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title_depth = 0
        self.title = []
        self.description = ""
        self.canonical = ""
        self.ids = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "title":
            self.title_depth += 1
        if tag == "meta" and attrs.get("name", "").lower() == "description":
            self.description = attrs.get("content", "").strip()
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.canonical = attrs.get("href", "").strip()
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"].strip())

    def handle_endtag(self, tag):
        if tag == "title" and self.title_depth:
            self.title_depth -= 1

    def handle_data(self, data):
        if self.title_depth:
            self.title.append(data)

def fail(path, message):
    ERRORS.append(f"{path}: {message}")

def check_file_links(source, links):
    page_url = urljoin(BASE, source)
    for href in links:
        target = urljoin(page_url, href)
        parsed = urlparse(target)
        base = urlparse(BASE)
        if parsed.scheme not in ("http", "https") or parsed.netloc != base.netloc:
            continue
        if not parsed.path.startswith(base.path):
            continue
        relative = unquote(parsed.path[len(base.path):])
        target_path = ROOT / relative if relative else ROOT / "index.html"
        if target_path.is_dir():
            target_path = target_path / "index.html"
        if not target_path.is_file():
            fail(source, f"broken local link: {href}")

for name in PAGES:
    path = ROOT / name
    if not path.is_file():
        fail(name, "required policy page is missing")
        continue
    raw = path.read_text(encoding="utf-8")
    parser = PageParser()
    try:
        parser.feed(raw)
        parser.close()
    except Exception as exc:
        fail(name, f"HTML parser error: {exc}")
    if not "".join(parser.title).strip():
        fail(name, "missing page title")
    if len(parser.description) < 50:
        fail(name, "missing or too-short meta description")
    expected = BASE + name
    if parser.canonical != expected:
        fail(name, f"canonical must be {expected}")
    if not re.search(r"[\\u0900-\\u097F]", raw):
        fail(name, "Hindi/Devanagari content not detected")
    if re.search(r"TODO|TBD|REPLACE_ME|\\[OWNER\\]", raw, re.I):
        fail(name, "placeholder text detected")
    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        fail(name, "duplicate HTML id(s): " + ", ".join(duplicates))
    check_file_links(name, parser.links)

index = ROOT / "index.html"
if not index.is_file():
    fail("index.html", "homepage is missing; footer policy links cannot be checked")
else:
    raw = index.read_text(encoding="utf-8")
    parser = PageParser()
    parser.feed(raw)
    for name in PAGES:
        if not re.search(r'href=["\\'](?:https://anytasker1998-hue\\.github\\.io/free-job-india/)?' + re.escape(name) + r'["\\']', raw):
            fail("index.html", f"missing footer link to {name}")
    check_file_links("index.html", parser.links)

if ERRORS:
    print("Policy-page validation FAILED:")
    for error in ERRORS:
        print(" - " + error)
    sys.exit(1)

print(f"Policy-page validation PASS: {len(PAGES)} pages, metadata, Hindi text, IDs, local links and homepage footer links.")
