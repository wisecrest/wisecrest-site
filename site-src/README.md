# Website source (wisecrest.in)

Edit files in `src/` (and `static/`), never the built HTML in the repo root.

Build (run inside `site-src/`):
1. `python3 build.py` – joins `src/` into `dist/` (JS/CSS in `dist/assets/app.<hash>.*`).
2. `python3 prerender.py ..` – opens every page in headless Chrome, saves full HTML, `sitemap-pages.xml` and `kb.json` (the Ask Wisecrest chat's knowledge of the site).
3. `sh publish.sh ..` – copies `dist/` and `static/` into the repo root.

The GitHub Action `.github/workflows/rebuild-site.yml` runs these 3 steps automatically after each "Money Pulse daily update" run, whenever `site-src/` or `chat.js` changes on main, and on demand (Actions → Rebuild website → Run workflow).
