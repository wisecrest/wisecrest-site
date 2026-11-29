// /updates/<id>: serve the Updates page with the article already inside, so Google sees
// the full text, the right title and a share image. Missing posts get a real 404.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function md(src) {
  const inl = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const out = []; let list = null;
  const flush = () => { if (list) { out.push("<ul>" + list.map((l) => "<li>" + inl(l) + "</li>").join("") + "</ul>"); list = null; } };
  for (const line of String(src || "").split("\n")) {
    if (/^\s*\|/.test(line)) { flush(); const cells = line.replace(/^\s*\||\|\s*$/g, "").split("|"); if (!/^\s*-{2,}/.test(cells[0])) out.push("<p>" + cells.map(inl).join(" · ") + "</p>"); continue; }
    if (/^\s*[-•]\s+/.test(line)) { (list = list || []).push(line.replace(/^\s*[-•]\s+/, "")); continue; }
    flush();
    if (/^###\s+/.test(line)) out.push("<h3>" + inl(line.slice(4)) + "</h3>");
    else if (/^##\s+/.test(line)) out.push("<h2>" + inl(line.replace(/^##\s+/, "")) + "</h2>");
    else if (line.trim()) out.push("<p>" + inl(line) + "</p>");
  }
  flush(); return out.join("");
}
class SetAttr { constructor(a, v) { this.a = a; this.v = v; } element(e) { e.setAttribute(this.a, this.v); } }
class SetText { constructor(v) { this.v = v; } element(e) { e.setInnerContent(this.v); } }

export async function onRequestGet({ request, env, params }) {
  const url = new URL(request.url);
  const id = String(params.id || "");
  const page = await env.ASSETS.fetch(new URL("/updates", url));
  if (!env.ADMIN || !/^[\w.-]{1,120}$/.test(id)) return page;
  const raw = await env.ADMIN.get("pub:" + id);
  if (!raw) {
    const nf = await env.ASSETS.fetch(new URL("/404.html", url));
    return new Response(nf.body, { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
  }
  const it = JSON.parse(raw);
  const canon = "https://wisecrest.in/updates/" + encodeURIComponent(id);
  const title = (it.title || "Update") + " | Wisecrest";
  const desc = String(it.summary || it.title || "").replace(/\s+/g, " ").slice(0, 160);
  const img = it.image ? "https://wisecrest.in/api/pub/img/" + encodeURIComponent(id) : "https://wisecrest.in/og.png";
  const ld = { "@context": "https://schema.org", "@type": "NewsArticle", headline: it.title, description: desc, datePublished: it.date, dateModified: it.date,
    image: [img], mainEntityOfPage: canon, author: { "@type": "Organization", name: "Wisecrest editorial team", url: "https://wisecrest.in/how-we-work" },
    publisher: { "@type": "Organization", name: "Wisecrest", logo: { "@type": "ImageObject", url: "https://wisecrest.in/icon-512.png" } } };
  const article = `<div class="wrap page"><div id="upd" data-id="${esc(id)}"><article class="prose upd"><h1 class="pt">${esc(it.title)}</h1>${it.summary ? `<p class="lead">${esc(it.summary)}</p>` : ""}${md(it.body)}</article></div></div>`;
  const res = new HTMLRewriter()
    .on("title", new SetText(esc(title)))
    .on('meta[name="description"]', new SetAttr("content", desc))
    .on('link[rel="canonical"]', new SetAttr("href", canon))
    .on('meta[property="og:title"]', new SetAttr("content", title))
    .on('meta[property="og:description"]', new SetAttr("content", desc))
    .on('meta[property="og:url"]', new SetAttr("content", canon))
    .on('meta[property="og:image"]', new SetAttr("content", img))
    .on('meta[property="og:type"]', new SetAttr("content", "article"))
    .on("head", { element(e) { e.append(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`, { html: true }); } })
    .on("main#app", { element(e) { e.setInnerContent(article, { html: true }); } })
    .transform(page);
  return new Response(res.body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" } });
}
