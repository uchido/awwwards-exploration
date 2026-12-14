import os, time, urllib.request, sys, json

UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': '*/*', 'Accept-Language': 'en-US,en;q=0.9'}

BASE = 'https://fineacts.co/'
items = []
datasrcs = [l.strip() for l in open('ref/datasrcs.txt') if l.strip()]
for u in datasrcs:
    name = u.split('/')[-1]
    items.append((u, 'assets/img/' + name))

extra = [
    ('wp-content/themes/fine-acts/static/fonts/GT-Walsheim-Regular.woff2', 'assets/fonts/GT-Walsheim-Regular.woff2'),
    ('wp-content/themes/fine-acts/static/fonts/GT-Walsheim-Black.woff2', 'assets/fonts/GT-Walsheim-Black.woff2'),
    ('wp-content/themes/fine-acts/static/fonts/GT-Walsheim-Regular-Oblique.woff2', 'assets/fonts/GT-Walsheim-Regular-Oblique.woff2'),
    ('wp-content/themes/fine-acts/static/fonts/GT-Walsheim-Black-Oblique.woff2', 'assets/fonts/GT-Walsheim-Black-Oblique.woff2'),
    ('wp-content/themes/fine-acts/static/images/backgounds/orange-sunburst.jpg', 'assets/img/orange-sunburst.jpg'),
    ('wp-content/themes/fine-acts/static/images/backgounds/orange-bricks.jpg', 'assets/img/orange-bricks.jpg'),
    ('wp-content/themes/fine-acts/static/lottie/logo-animation.json', 'assets/lottie/logo-animation.json'),
    ('wp-content/themes/fine-acts/static/ui/favicon/favicon.svg', 'assets/favicon/favicon.svg'),
    ('wp-content/themes/fine-acts/static/ui/favicon/favicon-96x96.png', 'assets/favicon/favicon-96x96.png'),
    ('wp-content/themes/fine-acts/static/ui/favicon/apple-touch-icon.png', 'assets/favicon/apple-touch-icon.png'),
    ('wp-content/themes/fine-acts/static/dist/style.a7627daaebab68988c19.css?ver=1', 'ref/live.css'),
    ('wp-content/themes/fine-acts/static/dist/bundle.74fd7418701ede48aadc.js?ver=1', 'ref/bundle.js'),
]
for p, t in extra:
    items.append((BASE + p, t))

def fetch(url, path, tries=4):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=45) as r:
                data = r.read()
            if len(data) < 100 and not url.endswith('.svg'):
                raise IOError('too small: %d' % len(data))
            open(path, 'wb').write(data)
            return len(data)
        except Exception as e:
            wait = 4 * (i + 1)
            print('   retry %d after %ss: %s' % (i + 1, wait, e), flush=True)
            time.sleep(wait)
    return None

ok = fail = 0
for url, path in items:
    if os.path.exists(path) and os.path.getsize(path) > 100:
        print('skip', path, flush=True)
        ok += 1
        continue
    n = fetch(url, path)
    if n is None:
        fail += 1
        print('FAIL', url, flush=True)
    else:
        ok += 1
        print('OK  %7d %s' % (n, path), flush=True)
    time.sleep(2.5)
print('done ok=%d fail=%d' % (ok, fail))
