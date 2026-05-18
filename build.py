#!/usr/bin/env python3
"""
build.py — Threecolts Brand Guidelines
Assembles self-contained HTML files from source, inlining CSS, JS and the logo SVG.
Run from the src/ directory: python3 build.py
Output goes to ../  (the guidelines root folder)
"""

import os
import re

SRC_DIR  = os.path.dirname(os.path.abspath(__file__))
OUT_DIR  = os.path.dirname(SRC_DIR)
LOGO_PATH = os.path.join(SRC_DIR, 'logo.svg')
CSS_PATH  = os.path.join(SRC_DIR, 'shared.css')
JS_PATH   = os.path.join(SRC_DIR, 'shared.js')

with open(LOGO_PATH)  as f: LOGO_SVG = f.read().strip()
with open(CSS_PATH)   as f: SHARED_CSS = f.read()
with open(JS_PATH)    as f: SHARED_JS = f.read()

INLINE_CSS_BLOCK = f'<style>\n{SHARED_CSS}\n</style>'
INLINE_JS_BLOCK  = f'<script>\n{SHARED_JS}\n</script>'

# Nav logo placeholder that source files use — replaced with real SVG on build.
# Source files already provide the surrounding <a class="nav-logo">…</a> wrapper
# and the "Brand Guidelines" sub-label, so we only inject the SVG itself here
# (otherwise we'd produce a duplicated/nested anchor tag).
NAV_LOGO_PLACEHOLDER = '<!-- NAV_LOGO -->'
NAV_LOGO_HTML = LOGO_SVG

def build_file(src_filename):
    src_path = os.path.join(SRC_DIR, src_filename)
    out_path = os.path.join(OUT_DIR, src_filename)

    if not os.path.exists(src_path):
        print(f'  skip {src_filename} (not found in src/)')
        return

    with open(src_path) as f:
        html = f.read()

    # Inline shared CSS (replace link tag or existing style block marker)
    html = re.sub(
        r'<link rel="stylesheet" href="shared\.css">',
        INLINE_CSS_BLOCK,
        html
    )

    # Inline shared JS (replace script src tag or marker)
    html = re.sub(
        r'<script src="shared\.js"></script>',
        INLINE_JS_BLOCK,
        html
    )

    # Swap nav logo placeholder for real SVG
    html = html.replace(NAV_LOGO_PLACEHOLDER, NAV_LOGO_HTML)

    with open(out_path, 'w') as f:
        f.write(html)

    print(f'  built {src_filename} → {out_path}')

PAGES = [
    'index.html',
    'brand-overview.html',
    'logo-system.html',
    'colour-system.html',
    'typography.html',
    'marketing-templates.html',
    'platform-ui.html',
]

print('Building Threecolts Brand Guidelines...')
for page in PAGES:
    build_file(page)
print('Done.')
