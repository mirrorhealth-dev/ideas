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
<title>MirrorHealth Lab · interactive maps on AI, clinical trials and digital twins</title>
<meta name="description" content="Interactive explorations by MirrorHealth on AI in healthcare, clinical trial automation and clinical digital twins. MirrorHealth builds health data spaces and in-silico evidence on OMOP-CDM.">
<meta name="keywords" content="MirrorHealth, AI in healthcare, clinical trials, digital twins, in-silico trials, synthetic data, health data spaces, OMOP-CDM, EHDS, market map">
<meta name="author" content="MirrorHealth">
<link rel="canonical" href="https://lab.mirrorhealth.es/">
<link rel="icon" type="image/png" href="favicon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MirrorHealth Lab">
<meta property="og:title" content="MirrorHealth Lab">
<meta property="og:description" content="Interactive explorations on AI in healthcare, clinical trials and digital twins, by MirrorHealth.">
<meta property="og:url" content="https://lab.mirrorhealth.es/">
<meta name="twitter:card" content="summary">
<style>
  body {{ margin: 0; background: #fafafa; color: #1d1d1f; font: 15px/1.45 "Helvetica Neue", Helvetica, Arial, sans-serif; }}
  main {{ max-width: 1200px; margin: 0 auto; padding: 40px 32px; }}
  header {{ display: flex; justify-content: space-between; align-items: center; gap: 16px; border-bottom: 1px solid #e6e6e6; padding-bottom: 16px; }}
  header img {{ display: block; height: 30px; width: auto; }}
  header .tag {{ letter-spacing: .3em; font-size: 13px; font-weight: 700; color: #777; margin-left: 14px; }}
  header nav a {{ color: #1d1d1f; font-size: 14px; text-decoration: none; }}
  header nav a:hover, header nav a:focus-visible {{ text-decoration: underline; text-underline-offset: 3px; }}
  .home {{ display: flex; align-items: center; color: inherit; text-decoration: none; }}
  .intro {{ max-width: 760px; margin: 44px 0 40px; }}
  .intro h1 {{ font: 400 clamp(30px, 4vw, 48px)/1.1 Georgia, "Times New Roman", serif; margin: 0 0 18px; }}
  .intro p {{ color: #444; font-size: 17px; margin: 0 0 14px; }}
  .topics {{ display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 20px 0 0; }}
  .topics li {{ font-size: 13px; color: #555; background: #fff; border: 1px solid #e3e3e3; border-radius: 999px; padding: 5px 12px; }}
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
<header>
  <a class="home" href="https://mirrorhealth.es"><img src="logo.svg" alt="MirrorHealth" width="177" height="30"><span class="tag">LAB</span></a>
  <nav><a href="https://mirrorhealth.es">mirrorhealth.es →</a></nav>
</header>
<section class="intro">
  <h1>Charting the health data ecosystem</h1>
  <p>MirrorHealth builds health data space infrastructure. We standardize clinical records to OMOP-CDM inside hospital firewalls and turn them into real-world and in-silico evidence, from synthetic control arms to clinical digital twins, without patient data leaving its source.</p>
  <p>The Lab is where we map the ecosystem around that work. Each project is an interactive chart or market map built from public sources, linking to the companies and papers behind it.</p>
  <ul class="topics"><li>Clinical trials</li><li>European Health Data Space (EHDS)</li><li>Health AI</li><li>Digital twins</li><li>Synthetic data</li><li>OMOP-CDM</li></ul>
</section>
<div class="grid">
{chr(10).join(cards)}
</div>
</main>
</body>
</html>
""")
