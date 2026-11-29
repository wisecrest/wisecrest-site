// Sitemap of every approved update, built from the live list in KV.
export async function onRequestGet({ env }) {
  let items = [];
  try { items = env.ADMIN ? JSON.parse((await env.ADMIN.get("pub-index")) || "[]") : []; } catch (e) {}
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
  const urls = items.map((i) => `<url><loc>https://wisecrest.in/updates/${esc(encodeURIComponent(i.id))}</loc>${i.date ? `<lastmod>${esc(String(i.date).slice(0, 10))}</lastmod>` : ""}</url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=900" } });
}
