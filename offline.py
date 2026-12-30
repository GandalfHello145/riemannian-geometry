"""Rebuild the one-file study edition with Python 3 (standard library only)."""
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent


def read(name):
    return (root / name).read_text(encoding="utf-8")


def embed(match):
    css, js = match.groups()
    tag = "style" if css else "script"
    body = read(css or js)
    if f"</{tag}" in body.lower():
        raise ValueError(f"{css or js} contains a closing {tag} tag")
    return f"<{tag}>\n{body}\n</{tag}>"


html = re.sub(
    r'<link rel="stylesheet" href="([\w.-]+)">|<script src="([\w.-]+)"></script>',
    embed,
    read("index.html"),
)
html = html.replace("</body>", "<!--\n" + read("NOTICES.txt").replace("--", "–") + "\n-->\n</body>")
if '<script src=' in html or '<link rel="stylesheet"' in html:
    raise ValueError("An external asset was not bundled")

with ZipFile(root / "offline.zip", "w") as archive:
    member = ZipInfo("Riemannian_Geometry.html", date_time=(2026, 12, 30, 0, 0, 0))
    archive.writestr(member, html.encode("utf-8"), compress_type=ZIP_DEFLATED, compresslevel=9)
