#!/usr/bin/env python3
"""Copy the shop photos the site uses from the old modernauto.ca server into this repo.

Run this BEFORE pointing modernauto.ca at the new site (after the switch, the old
image URLs stop working). Needs Pillow:  pip install pillow

    python3 fetch_photos.py
    python3 build.py

It downloads each photo the pages reference, resizes it to at most 1600 px wide,
saves it as assets/img/shop/NNN.jpg, and build.py then uses the local copies.
"""
import io
import re
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).parent
OUT = ROOT / "assets" / "img" / "shop"
OUT.mkdir(parents=True, exist_ok=True)
URL = "https://www.modernauto.ca/images/ModernAuto2012%20{n:03d}.JPG"

ids = set()
for f in (ROOT / "src").rglob("*.html"):
    ids.update(int(n) for n in re.findall(r"\{\{img:(\d+)\}\}", f.read_text()))

for n in sorted(ids):
    dest = OUT / f"{n:03d}.jpg"
    if dest.exists():
        print("have", dest.name)
        continue
    with urllib.request.urlopen(URL.format(n=n)) as r:
        im = Image.open(io.BytesIO(r.read())).convert("RGB")
    im.thumbnail((1600, 1600))
    im.save(dest, "JPEG", quality=80, optimize=True, progressive=True)
    print("saved", dest.name, f"{dest.stat().st_size // 1024} KB")
