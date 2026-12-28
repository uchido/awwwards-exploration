#!/usr/bin/env python3
"""Download all assets referenced by source.html / Layout.css into assets/."""
import re, html, os, subprocess, sys, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://adamperlis.com'
UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/126.0 Safari/537.36')

src = open(os.path.join(ROOT, 'source.html')).read()
css = open(os.path.join(ROOT, 'study', 'Layout.css')).read()

urls = set()

# plain src/href paths
for m in re.finditer(r'(?:src|href|poster)="(/[^"]+?)"', src):
    u = m.group(1)
    if re.search(r'\.(png|jpe?g|webp|svg|mp4|mp3|ico|woff2?|avif|gif)(\?|$)', u, re.I):
        urls.add(u)
# quoted paths anywhere (data-liquid-metal, data-items JSON, data-panels, etc.)
unesc = html.unescape(src)
for m in re.finditer(r'["\'](/[^"\']*?\.(?:png|jpe?g|webp|svg|mp4|mp3|woff2)(?:\?[^"\']*)?)["\']', unesc, re.I):
    urls.add(m.group(1))
# srcset entries
for m in re.finditer(r'srcset="([^"]+)"', html.unescape(src)):
    for part in m.group(1).split(','):
        p = part.strip().split(' ')[0]
        if p.startswith('/'):
            urls.add(p)
# fonts from css
for m in re.finditer(r'url\((/?_astro/[^)]+\.woff2)\)', css):
    urls.add('/' + m.group(1).lstrip('/'))

urls = sorted(urls)

# skip the 4k video (too big) - use the 1080p one instead
skip = {'/videos/apps-film-4k.mp4?v=3', '/videos/apps-film-4k.mp4'}

def dest_for(u):
    clean = u.split('?')[0]
    if clean.startswith('/_astro/'):
        return os.path.join('assets', 'astro', os.path.basename(clean))
    return os.path.join('assets', clean.lstrip('/'))

results = {}
for u in urls:
    if u in skip:
        results[u] = 'skipped'
        continue
    d = dest_for(u)
    path = os.path.join(ROOT, d)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        results[u] = 'exists'
        continue
    ok = False
    for attempt in range(2):
        r = subprocess.run(['curl', '-sS', '-L', '--max-time', '180', '-A', UA,
                            '-o', path, '-w', '%{http_code}', BASE + u],
                           capture_output=True, text=True)
        code = r.stdout.strip()
        if code == '200' and os.path.getsize(path) > 0:
            ok = True
            break
        if os.path.exists(path) and os.path.getsize(path) == 0:
            os.remove(path)
    results[u] = 'ok %d' % os.path.getsize(path) if ok else 'FAIL'

fails = [k for k, v in results.items() if v == 'FAIL']
ok = [k for k, v in results.items() if v.startswith('ok')]
print('downloaded', len(ok), 'failed', len(fails))
for f in fails:
    print('FAIL', f)
json.dump(results, open(os.path.join(ROOT, 'study', 'asset-results.json'), 'w'), indent=1)
