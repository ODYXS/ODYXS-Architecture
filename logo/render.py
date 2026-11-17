import sys, pathlib
from playwright.sync_api import sync_playwright
d = pathlib.Path(sys.argv[1])
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1024, 'height': 1024})
    for svg in sorted(d.glob('*.svg')):
        pg.set_content(f'<html><body style="margin:0;background:transparent">{svg.read_text()}</body></html>'.replace('<svg ', '<svg width="1024" height="1024" ', 1))
        pg.screenshot(path=str(svg.with_name(svg.stem + '-1024.png')), omit_background=True)
    b.close()
