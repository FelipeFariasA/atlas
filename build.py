#!/usr/bin/env python3
"""Arma dist/index.html (archivo único y autocontenido) desde src/."""
from pathlib import Path
R = Path(__file__).parent
S = R / "src"
html = (S / "shell.html").read_text(encoding="utf-8")
for key, f in [("{{FONTS}}", "fonts.css"), ("{{BASE}}", "base.css"), ("{{DATA}}", "data.js"), ("{{CORE}}", "core.js")]:
    assert key in html, f"falta {key} en shell.html"
    html = html.replace(key, (S / f).read_text(encoding="utf-8"))
out = R / "dist" / "index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"OK {out} ({len(html)//1024} KB)")
