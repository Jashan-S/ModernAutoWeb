#!/usr/bin/env python3
"""Tiny static-site builder.

Edit pages in src/pages/*.html and the shared pieces in src/partials/.
Then run:  python3 build.py
It writes the finished pages to the repo root (which is what GitHub Pages serves).

Each page starts with a front-matter block:
  ---
  title: Page title
  description: Meta description
  path: /services.html
  nav: services
  ---
"""
from pathlib import Path
import re

ROOT = Path(__file__).parent
SRC = ROOT / "src"
SITE_URL = "https://www.modernauto.ca"

# Shop photos. {{img:33}} in a page becomes the URL for photo 33.
# If assets/img/shop/033.jpg exists (run fetch_photos.py), the local copy is used;
# otherwise the photo is loaded from the old site's server.
REMOTE_IMG = "https://www.modernauto.ca/images/ModernAuto2012%20{n:03d}.JPG"


def img_url(m):
    n = int(m.group(1))
    local = ROOT / "assets" / "img" / "shop" / f"{n:03d}.jpg"
    return f"assets/img/shop/{n:03d}.jpg" if local.exists() else REMOTE_IMG.format(n=n)

partials = {p.stem: p.read_text() for p in (SRC / "partials").glob("*.html")}
layout = partials.pop("layout")

NAV = [
    ("services", "services.html", "Services"),
    ("collision", "collision.html", "Collision"),
    ("fleet", "fleet.html", "Fleet &amp; inspections"),
    ("about", "about.html", "About"),
    ("contact", "contact.html", "Contact"),
]


def nav_html(active):
    items = []
    for key, href, label in NAV:
        cur = ' aria-current="page"' if key == active else ""
        items.append(f'<li><a href="{href}"{cur}>{label}</a></li>')
    return "\n          ".join(items)


pages = sorted((SRC / "pages").glob("*.html"))
urls = []
for page in pages:
    raw = page.read_text()
    m = re.match(r"---\n(.*?)\n---\n", raw, re.S)
    meta = dict(line.split(": ", 1) for line in m.group(1).splitlines())
    body = raw[m.end():]
    html = layout.replace("{{content}}", body)
    for name, content in partials.items():
        html = html.replace("{{" + name + "}}", content)
    html = re.sub(r"\{\{img:(\d+)\}\}", img_url, html)
    html = (
        html.replace("{{nav}}", nav_html(meta.get("nav", "")))
        .replace("{{title}}", meta["title"])
        .replace("{{description}}", meta["description"])
        .replace("{{canonical}}", SITE_URL + meta["path"].replace("/index.html", "/"))
    )
    (ROOT / page.name).write_text(html)
    if page.name != "404.html":
        urls.append(SITE_URL + meta["path"].replace("/index.html", "/"))
    print("built", page.name)

(ROOT / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls)
    + "</urlset>\n"
)
print("built sitemap.xml")
