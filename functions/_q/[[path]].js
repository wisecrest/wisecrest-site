// Draft posts and their images live in /_q/. They are only shown to a logged-in admin.
const enc = new TextEncoder();
function b64dec(str) {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  const s = atob(str), b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b;
}
async function loggedIn(request, env) {
  if (!env.ADMIN) return false;
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)wcs=([^;]+)/);
  if (!m) return false;
  const p = m[1].split(".");
  if (p.length !== 3 || Number(p[0]) < Date.now()) return false;
  const k = await env.ADMIN.get("hmac");
  if (!k) return false;
  try {
    const key = await crypto.subtle.importKey("raw", b64dec(k), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    return await crypto.subtle.verify("HMAC", key, b64dec(p[2]), enc.encode(`${p[0]}.${p[1]}`));
  } catch { return false; }
}
// The helper (password login) may load post images only.
async function helperIn(request, env) {
  if (!env.ADMIN) return false;
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)wch=([^;]+)/);
  if (!m) return false;
  const p = m[1].split(".");
  if (p.length !== 4 || p[0] !== "helper" || Number(p[1]) < Date.now()) return false;
  if ((await env.ADMIN.get("helper-off")) === "1") return false;
  const k = await env.ADMIN.get("hmac");
  if (!k) return false;
  try {
    const key = await crypto.subtle.importKey("raw", b64dec(k), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    return await crypto.subtle.verify("HMAC", key, b64dec(p[3]), enc.encode(`${p[0]}.${p[1]}.${p[2]}`));
  } catch { return false; }
}
export async function onRequest({ request, env }) {
  const isImg = /^\/_q\/img\/[^/]+\.(png|jpe?g|webp)$/i.test(new URL(request.url).pathname);
  if (!(await loggedIn(request, env)) && !(isImg && (await helperIn(request, env))))
    return new Response("Not found", { status: 404, headers: { "x-robots-tag": "noindex" } });
  const r = await env.ASSETS.fetch(request);
  const h = new Headers(r.headers);
  h.set("cache-control", "private, no-store");
  h.set("x-robots-tag", "noindex");
  return new Response(r.body, { status: r.status, headers: h });
}
