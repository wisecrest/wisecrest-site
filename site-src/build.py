# Builds the site into dist/:
#   dist/assets/app.<hash>.css + app.<hash>.js   (cached forever, name changes when content changes)
#   dist/index.html                               (empty shell; prerender.py fills every page)
import pathlib, hashlib, shutil
s = pathlib.Path('src'); d = pathlib.Path('dist')
shutil.rmtree(d, ignore_errors=True); (d / 'assets').mkdir(parents=True)
css = (s / 'style.css').read_text()
js = '\n'.join((s / f).read_text() for f in ['core.js', 'tools.js', 'content.js', 'pulse.js', 'updates.js', 'seo.js', 'routes.js', 'app.js'])
h = lambda t: hashlib.sha1(t.encode()).hexdigest()[:10]
cn, jn = f'app.{h(css)}.css', f'app.{h(js)}.js'
(d / 'assets' / cn).write_text(css); (d / 'assets' / jn).write_text(js)
html = (s / 'shell.html').read_text().replace('/*CSSURL*/', '/assets/' + cn).replace('/*JSURL*/', '/assets/' + jn)
chat = next((c for c in [pathlib.Path('../chat.js'), pathlib.Path('../wisecrest-site/chat.js')] if c.exists()), pathlib.Path('../chat.js'))
html = html.replace('/*CHATV*/', h(chat.read_text()) if chat.exists() else '1')
(d / 'index.html').write_text(html)
print(cn, jn, len(css), len(js))
