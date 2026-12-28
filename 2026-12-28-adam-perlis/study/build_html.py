#!/usr/bin/env python3
"""Transform source.html into the static clone index.html."""
import re, os, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'source.html')).read()
h = src

# ---------------------------------------------------------------- head scripts
# 1. drop the ?debug console helper
h = re.sub(r'<script>\s*// \?debug prints.*?</script>', '', h, count=1, flags=re.S)
# 2. drop analytics
h = re.sub(r'<!-- Google Analytics 4.*?--><script>.*?</script>', '', h, count=1, flags=re.S)
# 3. drop agent meta + WebMCP block
h = re.sub(r'<!-- for AI agents.*?--><meta name="agent:instructions"[^>]*>', '', h, count=1, flags=re.S)
h = re.sub(r'<meta name="agent:endpoint"[^>]*>', '', h, count=1, flags=re.S)
h = re.sub(r'<meta name="agent:method"[^>]*>', '', h, count=1, flags=re.S)
h = re.sub(r'<meta name="agent:documentation"[^>]*>', '', h, count=1, flags=re.S)
h = re.sub(r'<script>\s*\(function \(\) \{\s*if \(!document\.modelContext.*?</script>', '', h, count=1, flags=re.S)
# 4. drop module scripts (replaced by js/main.js)
h = re.sub(r'<script type="module" src="/_astro/[^"]+"></script>', '', h)
h = re.sub(r'<script type="module">document\.addEventListener\(`terminal-run`.*?</script>', '', h, count=1, flags=re.S)
# 5. drop manifest link
h = re.sub(r'<link rel="manifest"[^>]*>', '', h, count=1)

# --------------------------------------------------- gating script: need GSAP first
gating = re.search(r'(<script>\s*// Before first paint.*?</script>)', h, re.S).group(1)
new_gating = gating
# only enable motion/intro when GSAP actually loaded
new_gating = new_gating.replace(
    "var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;",
    "var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;\n\t\t\t\tvar gsapOk = !!(window.gsap && window.ScrollTrigger);")
new_gating = new_gating.replace(
    "d.classList.add('js');\n\t\t\t\tif (!reduce) d.classList.add('motion');",
    "d.classList.add('js');\n\t\t\t\tif (!reduce && gsapOk) d.classList.add('motion');")
new_gating = new_gating.replace(
    "d.classList.add(!reduce && home ? 'intro-on' : 'intro-skip');",
    "d.classList.add(!reduce && gsapOk && home ? 'intro-on' : 'intro-skip');")
h = h.replace(gating, new_gating, 1)

# --------------------------------------------------- GSAP before the gating script
gsap_tags = ('<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>'
             '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>')
h = h.replace('<script>\n\t\t\t// Before first paint', gsap_tags + '<script>\n\t\t\t// Before first paint', 1)
if gsap_tags not in h:
    # fallback: insert after viewport meta
    h = h.replace('<meta name="viewport" content="width=device-width, initial-scale=1">',
                  '<meta name="viewport" content="width=device-width, initial-scale=1">' + gsap_tags, 1)

# --------------------------------------------------- stylesheet links
h = h.replace('<link rel="stylesheet" href="/_astro/Layout.Di5x6eXa.css">',
              '<link rel="stylesheet" href="css/tailwind.css">\n<link rel="stylesheet" href="css/main.css">')

# --------------------------------------------------- asset path rewriting
def astro(m):
    return 'assets/astro/' + m.group(1)

h = re.sub(r'/_astro/([^"/]+\.(?:js|css))', lambda m: 'css/' + m.group(1) if m.group(1).endswith('.css') else m.group(0), h)
h = re.sub(r'(?:src|href)="/_astro/([^"]+)"', lambda m: ('src="assets/astro/%s"' % m.group(1)) if m.group(0).startswith('src') else ('href="assets/astro/%s"' % m.group(1)), h)
# JSON-encoded astro paths (data-items, data-liquid-metal)
h = h.replace('/_astro/', 'assets/astro/')
# other roots
for root in ('clients', 'videos', 'brand', 'audio'):
    h = h.replace('"/%s/' % root, '"assets/%s/' % root)
    h = h.replace('/%s/' % root, 'assets/%s/' % root) if False else h
# handle unquoted occurrences inside JSON (already quoted) and src/poster attrs
h = re.sub(r'(?<!["\w])/(clients|videos|brand|audio)/', r'assets/\1/', h)
h = h.replace('href="/favicon.ico?v=buddy"', 'href="assets/favicon.ico"')
h = h.replace('href="/favicon-32.png?v=buddy"', 'href="assets/favicon-32.png"')
h = h.replace('href="/apple-touch-icon.png?v=buddy"', 'href="assets/apple-touch-icon.png"')

# strip srcset (single source only)
h = re.sub(r'\s+srcset="[^"]*"', '', h)
# simplify multi-source film video to a single source
h = re.sub(r'<source src="assets/videos/apps-film-4k[^>]*>\s*<source src="assets/videos/apps-film-720[^>]*>\s*',
           '', h)

# --------------------------------------------------- internal links
internal = {
    '/contact/?kind=investing': '#lets-talk',
    '/contact/': '#lets-talk',
    '/work/': '#apps',
    '/resources/': '#explore',
    '/playground/': '#explore',
    '/services/': '#explore',
    '/about/': '#explore',
    '/how-i-built-this/': '#explore',
    '/privacy/': '#',
    '/how-i-built-gaia/': '#',
    '/my-process/': '#',
    '/': '#',
}
def repl_href(m):
    path = m.group(1)
    if path in internal:
        return 'href="%s"' % internal[path]
    if path.startswith('/work/'):          # case-study links inside the clone
        return 'href="#apps"'
    if path.startswith('/contact'):
        return 'href="#lets-talk"'
    return m.group(0)
h = re.sub(r'href="(/[^"#?]*?/?(?:\?kind=[a-z]+)?)"', repl_href, h)

# --------------------------------------------------- strip astro scoped attrs
h = re.sub(r'\s+data-astro-cid-[a-z0-9]+(?:="[^"]*")?', '', h)
# scoped style block selectors lose their cid attributes too
h = h.replace('[data-astro-cid-gdg52kir][data-logo-dial]', '[data-logo-dial]')
h = h.replace('[data-astro-cid-q3ht4r7m][data-train-track]', '[data-train-track]')
h = h.replace('[data-astro-cid-q3ht4r7m][data-train-track]>li[aria-hidden]', '[data-train-track]>li[aria-hidden]')
h = h.replace('[data-astro-cid-q3ht4r7m][data-train-track]>li[data-astro-cid-q3ht4r7m][aria-hidden]', '[data-train-track]>li[aria-hidden]')

# --------------------------------------------------- strip cache-busting queries on local assets
h = re.sub(r'(assets/[^"&]*?)\?v=\d+', r'\1', h)

# --------------------------------------------------- footer replay button
h = h.replace('<button type="button" class="font-mono text-[0.75rem] text-ink/70 hover:text-ink" data-replay>',
              '<button type="button" class="font-mono text-[0.75rem] text-ink/70 hover:text-ink" data-replay aria-label="Replay the intro">')

# --------------------------------------------------- main script
h = h.replace('</body>', '<script src="js/main.js"></script>\n</body>')

# tidy: collapse the leftover empty line where the index module script was after </html>
h = re.sub(r'</html>\s*<script type="module" src="[^"]*"></script>', '</html>', h)

open(os.path.join(ROOT, 'index.html'), 'w').write(h)
print('wrote index.html', len(h))
# sanity: any remaining absolute refs?
leftovers = sorted(set(re.findall(r'(?:src|href)="(/[^"]*)"', h)))
print('leftover absolute:', leftovers)
