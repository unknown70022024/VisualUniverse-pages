#!/usr/bin/env python3
"""把多文件的站点打包成一个自包含的 HTML（图片 base64 内联）。
用法: python3 build_standalone.py
输出: standalone/index.html
"""
import base64, mimetypes, pathlib, re, shutil

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "standalone"
OUT.mkdir(exist_ok=True)

html = (ROOT / "index.html").read_text(encoding="utf-8")

css = (ROOT / "assets/style.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="assets/style.css">',
                    "<style>\n" + css + "\n</style>")

js = (ROOT / "assets/script.js").read_text(encoding="utf-8")
html = html.replace('<script src="assets/script.js"></script>',
                    "<script>\n" + js + "\n</script>")

def inline(match):
    src = match.group(1)
    p = ROOT / src
    if not p.exists():
        return match.group(0)
    mime = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
    if p.suffix.lower() == ".webp":
        mime = "image/webp"
    data = base64.b64encode(p.read_bytes()).decode("ascii")
    return 'src="data:%s;base64,%s"' % (mime, data)

html = re.sub(r'src="(images/[^"]+)"', inline, html)

(OUT / "index.html").write_text(html, encoding="utf-8")
print("standalone/index.html", round(len(html.encode()) / 1024 / 1024, 2), "MB")
