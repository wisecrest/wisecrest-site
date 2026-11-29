// Newsletter sign-up: passes the email to Pradeep's Kit form (double opt-in: Kit emails a confirm link).
// Nothing is stored on our side.
const KIT_FORM = "10259591";
const ok = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("origin") || "";
  if (origin && !/^https:\/\/(www\.)?wisecrest\.in$|^https:\/\/([a-z0-9-]+\.)?wisecrest\.pages\.dev$/.test(origin)) return ok({ ok: false }, 403);
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ok({ ok: false, error: "bad email" }, 400);

  // simple limit: 10 sign-ups per hour from one connection
  if (env.ADMIN) {
    const ip = request.headers.get("cf-connecting-ip") || "x";
    const k = "sub-rate:" + ip, n = Number((await env.ADMIN.get(k)) || 0);
    if (n >= 10) return ok({ ok: false, error: "slow down" }, 429);
    await env.ADMIN.put(k, String(n + 1), { expirationTtl: 3600 });
  }

  const r = await fetch(`https://app.kit.com/forms/${KIT_FORM}/subscriptions`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body: new URLSearchParams({ email_address: email }).toString(),
  });
  // Kit may hold server-sent sign-ups ("quarantined") until a person passes its check: hand that link to the browser.
  const j = await r.json().catch(() => ({}));
  return ok({ ok: r.ok, guard: j.status === "quarantined" && /^https:\/\/app\.kit\.com\//.test(j.url || "") ? j.url : undefined }, r.ok ? 200 : 502);
}
