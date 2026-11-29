# Prerender every page of the site into plain HTML files so Google (and people on slow phones)
# get the full page straight away. Run after build.py:
#   python3 prerender.py <path-to-site-repo>
# Writes into dist/: index.html, 404.html, gold-rate-today.html, calculators/<slug>.html, ...
# plus sitemap-pages.xml.
import sys, json, pathlib, threading, datetime, http.server, socketserver
from playwright.sync_api import sync_playwright

DIST = pathlib.Path('dist').resolve()
REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '..').resolve()
SHELL = (DIST / 'index.html').read_text()
PORT = 0  # any free port

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def send(self, body, ctype, code=200):
        b = body if isinstance(body, bytes) else body.encode()
        self.send_response(code); self.send_header('content-type', ctype); self.send_header('content-length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        p = self.path.split('?')[0]
        if p.startswith('/assets/'): return self.send((DIST / p[1:]).read_bytes(), 'text/css' if p.endswith('.css') else 'application/javascript')
        if p == '/data/pulse.json': return self.send((REPO / 'data/pulse.json').read_bytes(), 'application/json')
        if p.startswith('/api/pub/'): return self.send('{"items":[]}', 'application/json')
        if p.startswith('/api/') or p.endswith(('.js', '.png', '.svg', '.ico')): return self.send('', 'text/plain', 404)
        return self.send(SHELL, 'text/html')

socketserver.ThreadingTCPServer.allow_reuse_address = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), H); srv.daemon_threads = True
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{srv.server_address[1]}'

CLEAN = """() => {
  ['#cookie', 'canvas#fx', '#aurora', '.sweep'].forEach(s => document.querySelectorAll(s).forEach(e => e.remove()));
  const app = document.getElementById('app'); app.classList.remove('flow');
  document.querySelectorAll('[style*="view-transition-name"]').forEach(e => e.style.viewTransitionName = '');
  const t = document.getElementById('toast'); t.removeAttribute('style'); t.textContent = '';
  document.getElementById('ores').innerHTML = '';
  document.querySelectorAll('.pubslot').forEach(s => { s.innerHTML = '<div class="pub-skel"></div>'; });
  return '<!DOCTYPE html>\\n' + document.documentElement.outerHTML;
}"""

KB = []
# Page text for the Ask Wisecrest chat: split each page into sections under its h2 headings
KBJS = """(path) => {
  const app = document.getElementById('app').cloneNode(true);
  app.querySelectorAll('svg, canvas, script, style, .crumbs, .pubslot, .reel-wrap, button, select, input, textarea').forEach(e => e.remove());
  const title = document.title.replace(/ \\| Wisecrest.*$/, '').replace(/ – Free, India$/, '');
  const out = []; let head = title, buf = [];
  const flush = () => { const t = buf.join('\\n').replace(/[ \\t]+/g, ' ').replace(/\\n{2,}/g, '\\n').trim(); if (t.length > 40) out.push({ u: path, t: title, h: head, x: t }); buf = []; };
  const walk = el => { for (const c of el.children) { if (/^H2$/.test(c.tagName)) { flush(); head = c.innerText.trim(); } else if (c.querySelector && c.querySelector('h2')) walk(c); else buf.push(c.innerText || ''); } };
  document.body.appendChild(app); app.style.cssText = 'position:absolute;left:-99999px;width:1200px'; walk(app); flush(); app.remove();
  // keep sections to ~1800 characters
  const res = [];
  for (const c of out) { if (c.x.length <= 1800) { res.push(c); continue; } const parts = c.x.split('\\n'); let cur = ''; for (const l of parts) { if ((cur + l).length > 1800 && cur) { res.push({ ...c, x: cur }); cur = ''; } cur += l + '\\n'; } if (cur.trim()) res.push({ ...c, x: cur.trim() }); }
  return res;
}"""

def out_file(path):
    if path == '/': return DIST / 'index.html'
    return DIST / (path.lstrip('/') + '.html')

with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = br.new_context(viewport={'width': 1280, 'height': 900}, locale='en-IN', reduced_motion='reduce')
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(BASE) else r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_timeout(800)
    keys = pg.evaluate("""() => [...Object.keys(ROUTE_FIXED).filter(k => k !== 'search' && (PAGES[k] || LEGAL[k])),
        ...TOOLS.map(t => 't-' + t.id), ...GUIDES.map(g => 'g-' + g.id), ...Object.keys(PERSONAS).map(k => 'for-' + k), ...Object.keys(CITY).map(k => 'city-' + k)]""")
    paths = {k: pg.evaluate('k => keyToPath(k)', k) for k in keys}
    done = []
    for k, path in list(paths.items()) + [('404', '/this-page-does-not-exist')]:
        pg.goto(BASE + path); pg.wait_for_load_state('networkidle'); pg.wait_for_timeout(250)
        if k not in ('404', 'subscribed', 'alerts', 'more'):
            KB.extend(pg.evaluate(KBJS, path))
        html = pg.evaluate(CLEAN)
        f = DIST / '404.html' if k == '404' else out_file(path)
        f.parent.mkdir(parents=True, exist_ok=True); f.write_text(html); done.append((k, path, len(html)))
    br.close()
srv.shutdown()

today = datetime.date.today().isoformat()
skip = {'subscribed', 'alerts', 'more'}
pri = lambda k: '1.0' if k == 'home' else '0.9' if k in ('gold', 'silver', 'crude', 'rupee', 'interest', 'calculate', 'updates') else '0.8' if k.startswith(('t-', 'g-', 'city-')) else '0.5' if k in ('about', 'privacy', 'terms', 'disclaimer', 'contact', 'editorial') else '0.7'
urls = ''.join(f'<url><loc>https://wisecrest.in{p}</loc><lastmod>{today}</lastmod><priority>{pri(k)}</priority></url>\n' for k, p in paths.items() if k not in skip)
(DIST / 'sitemap-pages.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')
(DIST / 'kb.json').write_text(json.dumps(KB, ensure_ascii=False, separators=(',', ':')))
print('kb sections', len(KB), 'chars', sum(len(c['x']) for c in KB))
print(len(done), 'pages;', 'errors:', errs[:5])
