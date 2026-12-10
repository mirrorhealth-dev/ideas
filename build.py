"""Screenshot each project into <dir>/preview.png and write the landing page index.html.

A project is any folder with README.md (first "# " line = title, next paragraph = description) and index.html.
Run: python3 build.py   (needs Chrome; set CHROME=/path/to/chrome to override)
"""
import glob, html, os, shutil, subprocess

ROOT = os.path.dirname(os.path.abspath(__file__))
MAC_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CHROME = os.environ.get("CHROME") or shutil.which("google-chrome") or shutil.which("chromium") or MAC_CHROME


def parse(md):
    lines = md.splitlines()
    i = next(i for i, l in enumerate(lines) if l.startswith("# "))
    para = []
    for l in lines[i + 1:]:
        if l.strip():
            para.append(l.strip())
        elif para:
            break
    return lines[i][2:].strip(), " ".join(para)


def snapshot(d):
    out = os.path.join(d, "preview.png")
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--hide-scrollbars", "--window-size=1280,800",
                    "--virtual-time-budget=3000", f"--screenshot={out}", "file://" + os.path.join(d, "index.html")],
                   check=True, capture_output=True)
    assert os.path.getsize(out) > 10_000, f"{out} looks blank"


cards = []
for readme in sorted(glob.glob(os.path.join(ROOT, "*", "README.md"))):
    d = os.path.dirname(readme)
    if not os.path.exists(os.path.join(d, "index.html")):
        continue
    name = os.path.basename(d)
    title, desc = parse(open(readme).read())
    snapshot(d)
    cards.append(f'<a class="card" href="{name}/"><img src="{name}/preview.png" loading="lazy" alt="">'
                 f'<h2>{html.escape(title)}</h2><p>{html.escape(desc)}</p></a>')
    print("built", name)

open(os.path.join(ROOT, "index.html"), "w").write(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>mirrorhealth lab</title>
<style>
  body {{ margin: 0; background: #fafafa; color: #1d1d1f; font: 15px/1.45 "Helvetica Neue", Helvetica, Arial, sans-serif; }}
  main {{ max-width: 1200px; margin: 0 auto; padding: 40px 32px; }}
  header {{ letter-spacing: .35em; font-weight: 700; font-size: 18px; border-bottom: 1px solid #e6e6e6; padding-bottom: 14px; margin-bottom: 32px; }}
  .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }}
  .card {{ display: block; background: #fff; border: 1px solid #e3e3e3; border-radius: 14px; overflow: hidden; color: inherit; text-decoration: none; transition: box-shadow .15s, transform .15s; }}
  .card:hover, .card:focus-visible {{ box-shadow: 0 8px 24px rgba(0,0,0,.08); transform: translateY(-2px); }}
  .card img {{ display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-bottom: 1px solid #eee; }}
  .card h2 {{ font: 400 21px/1.25 Georgia, "Times New Roman", serif; margin: 16px 18px 6px; }}
  .card p {{ color: #666; margin: 0 18px 18px; }}
</style>
</head>
<body>
<main>
<header>MIRRORHEALTH LAB</header>
<div class="grid">
{chr(10).join(cards)}
</div>
</main>
</body>
</html>
""")
