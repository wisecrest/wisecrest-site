// Public, read-only feed of posts Pradeep approved in BB Admin.
//   GET /api/pub/list?topic=gold&kind=news&limit=20
//   GET /api/pub/item/<id>
//   GET /api/pub/img/<id>   (image of an approved post)
//   GET /api/pub/rates      (gold / silver / city rates approved in BB Admin)
function json(data, status = 200, maxAge = 60) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": `public, max-age=${maxAge}` },
  });
}
export async function onRequestGet({ request, env, params }) {
  if (!env.ADMIN) return json({ items: [] });
  const url = new URL(request.url);
  const [what, id] = params.path || [];
  if (what === "list") {
    let items = JSON.parse((await env.ADMIN.get("pub-index")) || "[]");
    const topic = url.searchParams.get("topic"), kind = url.searchParams.get("kind");
    if (topic) items = items.filter((i) => topic.split(",").includes(i.topic));
    if (kind) items = items.filter((i) => kind.split(",").includes(i.kind));
    const limit = Math.min(Number(url.searchParams.get("limit")) || 30, 200);
    return json({ items: items.slice(0, limit) });
  }
  if (what === "rates") {
    // gold / silver / city rates Pradeep approved in BB Admin (daily rates check)
    const raw = await env.ADMIN.get("rates-live");
    return json(raw ? JSON.parse(raw) : {}, 200, 60);
  }
  if (what === "item" && id) {
    const raw = await env.ADMIN.get("pub:" + id);
    return raw ? json(JSON.parse(raw)) : json({ error: "not found" }, 404, 30);
  }
  if (what === "img" && id) {
    const raw = await env.ADMIN.get("pub:" + id);
    const item = raw && JSON.parse(raw);
    if (!item || !item.image || !/^\/_q\/img\/[\w.-]+\.(png|jpg|jpeg|webp)$/.test(item.image)) return new Response("Not found", { status: 404 });
    const r = await env.ASSETS.fetch(new URL(item.image, url));
    if (!r.ok) return new Response("Not found", { status: 404 });
    return new Response(r.body, { headers: { "content-type": r.headers.get("content-type") || "image/png", "cache-control": "public, max-age=86400" } });
  }
  return json({ error: "not found" }, 404);
}
