#!/usr/bin/env python3
"""assets/img/og.jpg — the 1200x630 card that Slack/KakaoTalk/X show for a shared link.

The name is baked into the image, so re-run this whenever data/profile.js changes:
    python3 scripts/make_og.py
Pipeline: SVG -> headless Chrome screenshot -> JPEG (PyMuPDF).
"""
import base64, json, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
W, H = 1200, 630
SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif"

def profile():
    """Read the few fields we need straight out of data/profile.js."""
    js = (ROOT / "data/profile.js").read_text()
    def field(k):
        m = re.search(rf'\n\s*{k}:\s*"((?:[^"\\]|\\.)*)"', js)
        return json.loads(f'"{m.group(1)}"') if m else ""
    return {k: field(k) for k in ("name", "title", "affiliation", "labs", "hero")}

def build(p):
    img = base64.b64encode((ROOT / "assets/img/portrait-cutout.png").read_bytes()).decode()
    first, _, last = p["name"].rpartition(" ")
    sub = f'{p["title"]} · {p["affiliation"]} · {p["labs"]}'
    # wrap the subtitle near the middle, on a space
    cut = sub.rfind(" ", 0, 56)
    sub1, sub2 = sub[:cut], sub[cut+1:]
    cx, cy, r = 235, 318, 150
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
  <radialGradient id="bg1" cx="16%" cy="26%" r="46%">
    <stop offset="0%" stop-color="#7a3fe0" stop-opacity=".42"/>
    <stop offset="100%" stop-color="#7a3fe0" stop-opacity="0"/></radialGradient>
  <radialGradient id="bg2" cx="92%" cy="6%" r="46%">
    <stop offset="0%" stop-color="#ff6a2b" stop-opacity=".30"/>
    <stop offset="100%" stop-color="#ff6a2b" stop-opacity="0"/></radialGradient>
  <radialGradient id="disc" cx="50%" cy="38%" r="62%">
    <stop offset="0%" stop-color="#6b46c9"/><stop offset="100%" stop-color="#2a1b52"/></radialGradient>
  <linearGradient id="nm" gradientUnits="userSpaceOnUse" x1="735" y1="0" x2="885" y2="0">
    <stop offset="0%" stop-color="#b98cff"/><stop offset="100%" stop-color="#ff9a5c"/></linearGradient>
  <clipPath id="pc"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>
</defs>
<rect width="{W}" height="{H}" fill="#06060a"/>
<rect width="{W}" height="{H}" fill="url(#bg1)"/>
<rect width="{W}" height="{H}" fill="url(#bg2)"/>
<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#disc)"/>
<image href="data:image/png;base64,{img}" x="{cx-r}" y="{cy-r}" width="{2*r}" height="{2*r}"
       clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/>
<text x="440" y="258" font-family="{SANS}" font-size="64" font-weight="700"
      fill="#ffffff" letter-spacing="-1.5">{first} <tspan fill="url(#nm)">{last}</tspan></text>
<text x="442" y="326" font-family="{SANS}" font-size="30" fill="#cfcfd8">{sub1}</text>
<text x="442" y="368" font-family="{SANS}" font-size="30" fill="#cfcfd8">{sub2}</text>
<text x="442" y="430" font-family="{SANS}" font-size="27" fill="#93939f">{p["hero"]}</text>
</svg>'''

def main():
    svg = build(profile()).replace("&", "&amp;").replace("&amp;#", "&#").replace("&amp;lt;", "&lt;")
    svg = svg.replace('xmlns="http://www.w3.org/2000/svg"', 'xmlns="http://www.w3.org/2000/svg"')
    with tempfile.TemporaryDirectory() as td:
        td = pathlib.Path(td)
        (td / "og.html").write_text(
            "<!doctype html><meta charset='utf-8'><style>html,body{margin:0}</style>" + svg)
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        f"--screenshot={td/'og.png'}", f"--window-size={W},{H}",
                        f"file://{td/'og.html'}"], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        import fitz
        pix = fitz.Pixmap(str(td / "og.png"))
        if pix.alpha:
            pix = fitz.Pixmap(pix, 0)
        out = ROOT / "assets/img/og.jpg"
        out.write_bytes(pix.tobytes("jpg", jpg_quality=90))
        print("wrote", out.relative_to(ROOT), out.stat().st_size, "bytes")

if __name__ == "__main__":
    sys.exit(main())
