// Wisecrest admin API — passkey (Face ID) login, one-time setup, recovery code.
// Runs as a Cloudflare Pages Function. Needs:
//   KV binding  ADMIN        (free Workers KV namespace)
//   Secret      SETUP_TOKEN  (only used for the very first iPhone registration)

const SESSION_HOURS = 12;
const enc = new TextEncoder();

// ---------- small helpers ----------
const b64u = {
  enc(buf) {
    const b = new Uint8Array(buf); let s = "";
    for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
  dec(str) {
    str = str.replace(/-/g, "+").replace(/_/g, "/");
    while (str.length % 4) str += "=";
    const s = atob(str), b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  },
};
const rand = (n) => crypto.getRandomValues(new Uint8Array(n));
const sha256 = async (data) => new Uint8Array(await crypto.subtle.digest("SHA-256", typeof data === "string" ? enc.encode(data) : data));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; };
const concat = (...arrs) => { const out = new Uint8Array(arrs.reduce((n, a) => n + a.length, 0)); let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; } return out; };

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex", ...headers },
  });
}

// ---------- minimal CBOR decoder (enough for WebAuthn) ----------
function cborDecode(bytes) {
  let pos = 0;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  function len(info) {
    if (info < 24) return info;
    if (info === 24) return view.getUint8(pos++);
    if (info === 25) { const v = view.getUint16(pos); pos += 2; return v; }
    if (info === 26) { const v = view.getUint32(pos); pos += 4; return v; }
    if (info === 27) { const v = Number(view.getBigUint64(pos)); pos += 8; return v; }
    throw new Error("cbor: bad length");
  }
  function item() {
    const ib = view.getUint8(pos++), major = ib >> 5, info = ib & 31;
    switch (major) {
      case 0: return len(info);
      case 1: return -1 - len(info);
      case 2: { const n = len(info); const v = bytes.slice(pos, pos + n); pos += n; return v; }
      case 3: { const n = len(info); const v = new TextDecoder().decode(bytes.slice(pos, pos + n)); pos += n; return v; }
      case 4: { const n = len(info), a = []; for (let i = 0; i < n; i++) a.push(item()); return a; }
      case 5: { const n = len(info), m = new Map(); for (let i = 0; i < n; i++) { const k = item(); m.set(k, item()); } return m; }
      case 7: if (info === 20) return false; if (info === 21) return true; if (info === 22) return null; throw new Error("cbor: unsupported simple");
      default: throw new Error("cbor: unsupported type");
    }
  }
  const v = item();
  return { value: v, end: pos };
}

// DER ECDSA signature -> raw r||s (64 bytes)
function derToRaw(der) {
  let p = 2;
  if (der[0] !== 0x30) throw new Error("bad sig");
  if (der[1] & 0x80) p = 2 + (der[1] & 0x7f);
  const read = () => {
    if (der[p++] !== 0x02) throw new Error("bad sig");
    const n = der[p++]; let v = der.slice(p, p + n); p += n;
    while (v.length > 32 && v[0] === 0) v = v.slice(1);
    const out = new Uint8Array(32); out.set(v, 32 - v.length); return out;
  };
  return concat(read(), read());
}

function parseAuthData(ad) {
  const rpIdHash = ad.slice(0, 32), flags = ad[32];
  const signCount = new DataView(ad.buffer, ad.byteOffset + 33, 4).getUint32(0);
  const out = { rpIdHash, flags, signCount, up: !!(flags & 1), uv: !!(flags & 4), at: !!(flags & 64) };
  if (out.at) {
    let p = 37 + 16;
    const idLen = (ad[p] << 8) | ad[p + 1]; p += 2;
    out.credId = ad.slice(p, p + idLen); p += idLen;
    out.cose = cborDecode(ad.slice(p)).value;
  }
  return out;
}

// ---------- KV-backed state ----------
async function hmacKey(env) {
  let k = await env.ADMIN.get("hmac");
  if (!k) { k = b64u.enc(rand(32)); await env.ADMIN.put("hmac", k); }
  return crypto.subtle.importKey("raw", b64u.dec(k), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function makeSession(env) {
  const exp = Date.now() + SESSION_HOURS * 3600e3;
  const payload = `${exp}.${b64u.enc(rand(12))}`;
  const sig = b64u.enc(await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(payload)));
  return `${payload}.${sig}`;
}
async function checkSession(request, env) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)wcs=([^;]+)/);
  if (!m) return false;
  const parts = m[1].split(".");
  if (parts.length !== 3 || Number(parts[0]) < Date.now()) return false;
  try {
    return await crypto.subtle.verify("HMAC", await hmacKey(env), b64u.dec(parts[2]), enc.encode(`${parts[0]}.${parts[1]}`));
  } catch { return false; }
}
const cookie = (v, maxAge) => `wcs=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

async function newChallenge(env, kind) {
  const c = b64u.enc(rand(32));
  await env.ADMIN.put(`chal:${c}`, kind, { expirationTtl: 300 });
  return c;
}
async function useChallenge(env, c, kind) {
  if (!c) return false;
  const v = await env.ADMIN.get(`chal:${c}`);
  if (v !== kind) return false;
  await env.ADMIN.delete(`chal:${c}`);
  return true;
}

// Too many wrong attempts -> lock for an hour
async function tooMany(env, key, limit) {
  const n = Number((await env.ADMIN.get(`fail:${key}`)) || 0);
  return n >= limit;
}
async function addFail(env, key) {
  const n = Number((await env.ADMIN.get(`fail:${key}`)) || 0) + 1;
  await env.ADMIN.put(`fail:${key}`, String(n), { expirationTtl: 3600 });
}

function recoveryCode() {
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; const r = rand(16); let s = "";
  for (let i = 0; i < 16; i++) { s += abc[r[i] % abc.length]; if (i % 4 === 3 && i < 15) s += "-"; }
  return s;
}

// ---------- WebAuthn verification ----------
function checkClientData(cdBytes, type, challenge, origin) {
  const cd = JSON.parse(new TextDecoder().decode(cdBytes));
  if (cd.type !== type) throw new Error("wrong type");
  if (cd.challenge !== challenge) throw new Error("wrong challenge");
  if (cd.origin !== origin) throw new Error("wrong origin");
  return cd;
}

async function verifyRegistration(body, rpId, origin) {
  const cdBytes = b64u.dec(body.clientDataJSON);
  checkClientData(cdBytes, "webauthn.create", body.challenge, origin);
  const att = cborDecode(b64u.dec(body.attestationObject)).value;
  const ad = parseAuthData(att.get("authData"));
  if (!same(ad.rpIdHash, await sha256(rpId))) throw new Error("wrong site");
  if (!ad.up || !ad.uv) throw new Error("Face ID not confirmed");
  if (!ad.at || !ad.cose) throw new Error("no key");
  const k = ad.cose;
  if (k.get(1) !== 2 || k.get(3) !== -7 || k.get(-1) !== 1) throw new Error("unsupported key type");
  const jwk = { kty: "EC", crv: "P-256", x: b64u.enc(k.get(-2)), y: b64u.enc(k.get(-3)), ext: true };
  await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  return { id: b64u.enc(ad.credId), jwk, signCount: ad.signCount };
}

async function verifyLogin(body, cred, rpId, origin) {
  if (body.id !== cred.id) throw new Error("unknown passkey");
  const cdBytes = b64u.dec(body.clientDataJSON);
  checkClientData(cdBytes, "webauthn.get", body.challenge, origin);
  const adBytes = b64u.dec(body.authenticatorData);
  const ad = parseAuthData(adBytes);
  if (!same(ad.rpIdHash, await sha256(rpId))) throw new Error("wrong site");
  if (!ad.up || !ad.uv) throw new Error("Face ID not confirmed");
  const key = await crypto.subtle.importKey("jwk", cred.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  const signed = concat(adBytes, await sha256(cdBytes));
  const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, derToRaw(b64u.dec(body.signature)), signed);
  if (!ok) throw new Error("signature check failed");
  if (ad.signCount !== 0 && ad.signCount <= (cred.signCount || 0)) throw new Error("passkey counter problem");
  return ad.signCount;
}

// ---------- post queue ----------
async function loadQueue(env, url) {
  let posts = [];
  try {
    const r = await env.ASSETS.fetch(new URL("/_q/queue.json", url));
    if (r.ok) posts = (await r.json()).posts || [];
  } catch {}
  const state = JSON.parse((await env.ADMIN.get("post-state")) || "{}");
  return posts.map((p) => ({ ...p, ...(state[p.id] || {}) }));
}

// ---------- publishing approved posts to the website ----------
// A post goes on wisecrest.in only when it is marked posted AND has a website version AND "show on website" is on.
// ---------- daily rates check: approved gold / silver / city rates go live ----------
// KV "rates-live" is what wisecrest.in shows (via /api/pub/rates); "rates-prev" lets Undo put back the old one.
const num = (x, lo, hi) => (typeof x === "number" && isFinite(x) && x >= lo && x <= hi ? Math.round(x * 100) / 100 : null);
const day = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(String(d || "")) ? String(d) : null);
const txt = (t, n) => String(t ?? "").slice(0, n);
function cleanRates(r) {
  const out = {};
  const metal = (m, lo, hi) => {
    if (!m || !day(m.d) || !num(m.v, lo, hi)) return null;
    const o = { d: day(m.d), v: num(m.v, lo, hi) };
    if (m.prev && day(m.prev.d) && num(m.prev.v, lo, hi)) o.prev = { d: day(m.prev.d), v: num(m.prev.v, lo, hi) };
    if (m.pur && typeof m.pur === "object") { o.pur = {}; for (const k of ["995", "916", "750", "585"]) if (num(m.pur[k], lo * 0.4, hi)) o.pur[k] = num(m.pur[k], lo * 0.4, hi); }
    if (Array.isArray(m.src)) o.src = m.src.slice(0, 2).map((t) => txt(t, 200));
    if (m.session) o.session = txt(m.session, 10);
    return o;
  };
  const g = metal(r.gold, 30000, 600000); if (g) out.gold = g;
  const sv = metal(r.silver, 30000, 2000000); if (sv) out.silver = sv;
  const c = r.cities;
  if (c && day(c.d) && Array.isArray(c.rows)) {
    const rows = c.rows.slice(0, 12).map((x) => [txt(x[0], 30), txt(x[1], 30), num(x[2], 30000, 600000), num(x[3], 30000, 600000), num(x[4], 30000, 2000000)]).filter((x) => x[0] && x[2]);
    if (rows.length) out.cities = { d: day(c.d), src: txt(c.src, 120), rows };
  }
  return out;
}
async function syncRates(env, item, live) {
  const cur = JSON.parse((await env.ADMIN.get("rates-live")) || "null");
  if (live) {
    if (cur && cur.id === item.id) return true;
    const r = cleanRates(item.rates || {});
    if (!r.gold && !r.silver && !r.cities) return false;
    if (cur) await env.ADMIN.put("rates-prev", JSON.stringify(cur));
    await env.ADMIN.put("rates-live", JSON.stringify({ id: item.id, approvedAt: new Date().toISOString(), ...r }));
    return true;
  }
  if (cur && cur.id === item.id) {
    const prev = await env.ADMIN.get("rates-prev");
    if (prev) await env.ADMIN.put("rates-live", prev); else await env.ADMIN.delete("rates-live");
  }
  return false;
}

async function syncWebsite(env, url, id) {
  const item = (await loadQueue(env, url)).find((p) => p.id === id);
  if (item && item.rates) return syncRates(env, item, (item.status || "pending") === "posted");
  let index = JSON.parse((await env.ADMIN.get("pub-index")) || "[]").filter((i) => i.id !== id);
  const live = item && item.web && (item.status || "pending") === "posted" && item.showOnWeb !== false;
  if (live) {
    const w = item.web;
    const pub = {
      id, kind: w.kind || "news", topic: w.topic || "neo", title: w.title, summary: w.summary || "",
      body: w.body || "", sources: w.sources || [], samjho: w.samjho || null, events: w.events || null,
      date: w.date || (item.statusAt || new Date().toISOString()).slice(0, 10),
      image: item.image || null, publishedAt: item.statusAt || new Date().toISOString(),
    };
    await env.ADMIN.put("pub:" + id, JSON.stringify(pub));
    index.unshift({ id, kind: pub.kind, topic: pub.topic, title: pub.title, summary: pub.summary, date: pub.date, image: !!pub.image, samjho: pub.samjho, publishedAt: pub.publishedAt });
    index.sort((a, b) => (b.date + b.publishedAt).localeCompare(a.date + a.publishedAt));
  } else {
    await env.ADMIN.delete("pub:" + id);
  }
  await env.ADMIN.put("pub-index", JSON.stringify(index.slice(0, 500)));
  return !!live;
}

// ---------- Web Push (notifications to the iPhone Home Screen app) ----------
// Pushes carry no content: the phone wakes up and shows "N new posts ready".
async function vapidKeys(env) {
  let raw = await env.ADMIN.get("vapid");
  if (!raw) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const priv = await crypto.subtle.exportKey("jwk", kp.privateKey);
    const pub = b64u.enc(await crypto.subtle.exportKey("raw", kp.publicKey));
    raw = JSON.stringify({ priv, pub });
    await env.ADMIN.put("vapid", raw);
  }
  return JSON.parse(raw);
}
async function vapidHeader(env, endpoint) {
  const { priv, pub } = await vapidKeys(env);
  const key = await crypto.subtle.importKey("jwk", priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const head = b64u.enc(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u.enc(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://wisecrest.in" })));
  const sig = b64u.enc(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(head + "." + claims)));
  return "vapid t=" + head + "." + claims + "." + sig + ", k=" + pub;
}
async function pushAll(env) {
  const subs = JSON.parse((await env.ADMIN.get("push-subs")) || "[]");
  const keep = [];
  let sent = 0;
  for (const s of subs) {
    try {
      const r = await fetch(s.endpoint, {
        method: "POST",
        headers: { TTL: "86400", Urgency: "high", Authorization: await vapidHeader(env, s.endpoint), "Content-Length": "0" },
      });
      if (r.status === 404 || r.status === 410) continue; // phone unsubscribed: forget it
      if (r.ok) sent++;
      s.last = r.status;
    } catch (e) { s.last = "error"; }
    keep.push(s);
  }
  await env.ADMIN.put("push-subs", JSON.stringify(keep));
  return { sent, total: keep.length };
}
async function pendingCount(env, url) {
  return (await loadQueue(env, url)).filter((p) => (p.status || "pending") === "pending").length;
}

// ---------- helper login (one person, password only) ----------
// One helper can log in with a long password Claude generated. Only its SHA-256 is stored here.
// A helper session can see posts and mark them done (X / community / WhatsApp). It cannot edit text,
// change website settings, approve rates, or reach any other admin function.
// 10 wrong passwords lock helper login for an hour.
const HELPER_PW_HASH = "49b73a54d52126e1492c71490647035909de6e66937e46933a57e800b69177b3";
const HELPER_HOURS = 24 * 30;
const helperCookie = (v, maxAge) => `wch=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
async function makeHelperSession(env) {
  const exp = Date.now() + HELPER_HOURS * 3600e3;
  const payload = `helper.${exp}.${b64u.enc(rand(12))}`;
  const sig = b64u.enc(await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(payload)));
  return `${payload}.${sig}`;
}
async function isHelper(request, env) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)wch=([^;]+)/);
  if (!m) return false;
  const p = m[1].split(".");
  if (p.length !== 4 || p[0] !== "helper" || Number(p[1]) < Date.now()) return false;
  if ((await env.ADMIN.get("helper-off")) === "1") return false;
  try { return await crypto.subtle.verify("HMAC", await hmacKey(env), b64u.dec(p[3]), enc.encode(`${p[0]}.${p[1]}.${p[2]}`)); }
  catch { return false; }
}

// ---------- router ----------
export async function onRequest({ request, env, params }) {
  if (!env.ADMIN) return json({ error: "Admin storage (KV binding ADMIN) is not set up yet." }, 500);
  const url = new URL(request.url);
  const rpId = url.hostname, origin = url.origin;
  const path = (params.path || []).join("/");
  const method = request.method;

  // Only accept requests made by our own admin page.
  if (method === "POST") {
    const o = request.headers.get("origin");
    if (o && o !== origin) return json({ error: "bad origin" }, 403);
  }
  const body = method === "POST" ? await request.json().catch(() => ({})) : {};
  const credRaw = await env.ADMIN.get("cred");
  const cred = credRaw ? JSON.parse(credRaw) : null;

  try {
    // --- status ---
    if (path === "status" && method === "GET") {
      return json({ registered: !!cred, loggedIn: await checkSession(request, env), helper: await isHelper(request, env) });
    }

    // --- registration (first time, or after recovery) ---
    if (path === "register/options" && method === "POST") {
      let allowed = false;
      if (!cred && env.SETUP_TOKEN && body.setup && body.setup === env.SETUP_TOKEN) allowed = true;
      if (body.ticket && (await env.ADMIN.get(`ticket:${body.ticket}`))) allowed = true;
      if (!allowed) {
        await addFail(env, "setup");
        return json({ error: cred ? "This admin already has an iPhone registered. Use your recovery code to move to a new phone." : "Setup link is not valid." }, 403);
      }
      if (await tooMany(env, "setup", 10)) return json({ error: "Too many tries. Wait an hour." }, 429);
      const challenge = await newChallenge(env, "reg");
      return json({
        challenge,
        rp: { id: rpId, name: "Wisecrest Admin" },
        user: { id: b64u.enc(enc.encode("pradeep")), name: "Pradeep", displayName: "Pradeep (Wisecrest admin)" },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
        authenticatorSelection: { authenticatorAttachment: "platform", residentKey: "required", userVerification: "required" },
        attestation: "none",
        timeout: 120000,
      });
    }
    if (path === "register/verify" && method === "POST") {
      let allowed = false, ticket = null;
      if (!cred && env.SETUP_TOKEN && body.setup === env.SETUP_TOKEN) allowed = true;
      if (body.ticket && (await env.ADMIN.get(`ticket:${body.ticket}`))) { allowed = true; ticket = body.ticket; }
      if (!allowed) return json({ error: "Setup link is not valid." }, 403);
      if (!(await useChallenge(env, body.challenge, "reg"))) return json({ error: "Setup timed out. Try again." }, 400);
      const c = await verifyRegistration(body, rpId, origin);
      c.created = new Date().toISOString();
      c.device = (request.headers.get("user-agent") || "").slice(0, 160);
      await env.ADMIN.put("cred", JSON.stringify(c));
      if (ticket) await env.ADMIN.delete(`ticket:${ticket}`);
      const code = recoveryCode();
      await env.ADMIN.put("recovery", b64u.enc(await sha256(code)));
      const s = await makeSession(env);
      return json({ ok: true, recoveryCode: code }, 200, { "set-cookie": cookie(s, SESSION_HOURS * 3600) });
    }

    // --- login with Face ID ---
    if (path === "login/options" && method === "POST") {
      if (!cred) return json({ error: "No iPhone registered yet." }, 400);
      if (await tooMany(env, "login", 20)) return json({ error: "Too many tries. Wait an hour." }, 429);
      const challenge = await newChallenge(env, "auth");
      return json({ challenge, rpId, allowCredentials: [{ type: "public-key", id: cred.id, transports: ["internal", "hybrid"] }], userVerification: "required", timeout: 60000 });
    }
    if (path === "login/verify" && method === "POST") {
      if (!cred) return json({ error: "No iPhone registered yet." }, 400);
      if (!(await useChallenge(env, body.challenge, "auth"))) return json({ error: "Login timed out. Try again." }, 400);
      try {
        const count = await verifyLogin(body, cred, rpId, origin);
        cred.signCount = count; cred.lastLogin = new Date().toISOString();
        await env.ADMIN.put("cred", JSON.stringify(cred));
      } catch (e) {
        await addFail(env, "login");
        return json({ error: "Login failed: " + e.message }, 403);
      }
      const s = await makeSession(env);
      return json({ ok: true }, 200, { "set-cookie": cookie(s, SESSION_HOURS * 3600) });
    }

    // --- recovery code (lost or new iPhone) ---
    if (path === "recover" && method === "POST") {
      if (await tooMany(env, "recover", 5)) return json({ error: "Too many wrong codes. Wait an hour." }, 429);
      const stored = await env.ADMIN.get("recovery");
      const given = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/(.{4})(?=.)/g, "$1-");
      if (!stored || !same(b64u.dec(stored), await sha256(given))) {
        await addFail(env, "recover");
        return json({ error: "That recovery code is not right." }, 403);
      }
      await env.ADMIN.delete("recovery");
      await env.ADMIN.delete("cred");
      const t = b64u.enc(rand(24));
      await env.ADMIN.put(`ticket:${t}`, "1", { expirationTtl: 900 });
      return json({ ok: true, ticket: t });
    }

    // --- notifications: public parts (they reveal nothing about the posts) ---
    if (path === "push/key" && method === "GET") {
      return json({ key: (await vapidKeys(env)).pub });
    }
    if (path === "push/summary" && method === "GET") {
      return json({ pending: await pendingCount(env, url) });
    }
    // Called by GitHub after new drafts are published. Only sends when the draft list really changed.
    if (path === "notify" && method === "POST") {
      const r = await env.ASSETS.fetch(new URL("/_q/queue.json", url));
      if (!r.ok) return json({ status: "no-queue" });
      const hash = b64u.enc(await sha256(new Uint8Array(await r.arrayBuffer())));
      if (hash === (await env.ADMIN.get("q-hash"))) return json({ status: "same" });
      const last = Number((await env.ADMIN.get("notify-at")) || 0);
      if (Date.now() - last < 60e3) return json({ status: "too-soon" });
      await env.ADMIN.put("q-hash", hash);
      await env.ADMIN.put("notify-at", String(Date.now()));
      const n = await pendingCount(env, url);
      if (!n) return json({ status: "nothing-pending" });
      return json({ status: "sent", pending: n, ...(await pushAll(env)) });
    }

    if (path === "helper/login" && method === "POST") {
      if (await tooMany(env, "helper", 10)) return json({ error: "Too many wrong tries. Try again in an hour." }, 429);
      if ((await env.ADMIN.get("helper-off")) === "1") return json({ error: "Helper login is switched off." }, 403);
      const pw = String(body.password || "").trim();
      const ok = pw.length >= 20 && same(await sha256(pw), Uint8Array.from(HELPER_PW_HASH.match(/../g).map((h) => parseInt(h, 16))));
      if (!ok) { await addFail(env, "helper"); return json({ error: "Wrong password." }, 401); }
      return json({ ok: true }, 200, { "set-cookie": helperCookie(await makeHelperSession(env), HELPER_HOURS * 3600) });
    }
    if (path === "helper/logout" && method === "POST") {
      return json({ ok: true }, 200, { "set-cookie": helperCookie("x", 0) });
    }
    if (path === "logout" && method === "POST") {
      return json({ ok: true }, 200, { "set-cookie": cookie("x", 0) });
    }

    // --- helper link: see posts + mark done only ---
    if (!(await checkSession(request, env)) ) {
      if (!(await isHelper(request, env))) return json({ error: "Please log in." }, 401);
      if (path === "posts" && method === "GET") {
        return json({ helper: true, posts: (await loadQueue(env, url)).filter((p) => !p.rates) });
      }
      if (path === "posts/update" && method === "POST") {
        const id = String(body.id || "");
        const item = (await loadQueue(env, url)).find((p) => p.id === id);
        if (!item || item.rates) return json({ error: "not allowed" }, 403);
        const state = JSON.parse((await env.ADMIN.get("post-state")) || "{}");
        const cur = state[id] || {};
        if (["pending", "posted", "skipped"].includes(body.status)) { cur.status = body.status; cur.statusAt = new Date().toISOString(); cur.by = "helper"; }
        if (body.done && typeof body.done === "object") {
          cur.done = cur.done || {};
          for (const [k, v] of Object.entries(body.done)) if (/^(wa|c|c[0-4])$/.test(k) && ["pending", "posted", "skipped"].includes(v)) cur.done[k] = v;
        }
        state[id] = cur;
        await env.ADMIN.put("post-state", JSON.stringify(state));
        const onWebsite = body.status !== undefined ? await syncWebsite(env, url, id) : undefined;
        return json({ ok: true, onWebsite });
      }
      return json({ error: "Helper login can only view posts and mark them done." }, 403);
    }

    if (path === "posts" && method === "GET") {
      return json({ posts: await loadQueue(env, url) });
    }
    if (path === "posts/update" && method === "POST") {
      const id = String(body.id || "");
      if (!id) return json({ error: "missing id" }, 400);
      const state = JSON.parse((await env.ADMIN.get("post-state")) || "{}");
      const cur = state[id] || {};
      if (Array.isArray(body.parts)) cur.parts = body.parts.slice(0, 25).map((t) => String(t).slice(0, 4000));
      if (["pending", "posted", "skipped"].includes(body.status)) { cur.status = body.status; cur.statusAt = new Date().toISOString(); }
      if (typeof body.showOnWeb === "boolean") cur.showOnWeb = body.showOnWeb;
      // Per-platform marks: wa = WhatsApp channel, c = all communities skipped, c0..c4 = each community post.
      if (body.done && typeof body.done === "object") {
        cur.done = cur.done || {};
        for (const [k, v] of Object.entries(body.done)) if (/^(wa|c|c[0-4])$/.test(k) && ["pending", "posted", "skipped"].includes(v)) cur.done[k] = v;
      }
      state[id] = cur;
      await env.ADMIN.put("post-state", JSON.stringify(state));
      const onWebsite = (body.status !== undefined || body.showOnWeb !== undefined) ? await syncWebsite(env, url, id) : undefined;
      return json({ ok: true, onWebsite });
    }
    // --- notifications: logged-in parts ---
    if (path === "push/subscribe" && method === "POST") {
      const s = body.subscription;
      if (!s || typeof s.endpoint !== "string" || !/^https:\/\//.test(s.endpoint)) return json({ error: "bad subscription" }, 400);
      const subs = JSON.parse((await env.ADMIN.get("push-subs")) || "[]").filter((x) => x.endpoint !== s.endpoint);
      subs.push({ endpoint: s.endpoint, at: new Date().toISOString() });
      await env.ADMIN.put("push-subs", JSON.stringify(subs.slice(-5)));
      return json({ ok: true });
    }
    if (path === "push/test" && method === "POST") {
      return json({ ok: true, ...(await pushAll(env)) });
    }
    if (path === "device" && method === "GET") {
      return json({ created: cred && cred.created, lastLogin: cred && cred.lastLogin, device: cred && cred.device, hasRecovery: !!(await env.ADMIN.get("recovery")) });
    }

    return json({ error: "not found" }, 404);
  } catch (e) {
    return json({ error: e.message || "error" }, 400);
  }
}
