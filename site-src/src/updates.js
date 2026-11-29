/* ================= Updates: posts Pradeep approved in BB Admin ================= */
const TOPIC_NAME = { gold: ["Gold", "सोना"], silver: ["Silver", "चाँदी"], crude: ["Oil", "तेल"], rupee: ["Rupee", "रुपया"], rates: ["Rates & RBI", "दरें और RBI"], govt: ["Govt", "सरकार"], tax: ["Tax", "टैक्स"], market: ["Markets", "बाज़ार"], neo: ["Money", "पैसा"] };
const TOPIC_THEME = { gold: "gold", silver: "silver", crude: "crude", rupee: "rupee", rates: "blue", govt: "govt", tax: "violet", market: "neo", neo: "neo" };
const KIND_NAME = { news: ["News", "ख़बर"], market: ["Market close", "मार्केट क्लोज़"], weekly: ["Weekly wrap", "साप्ताहिक"], samjho: ["Money Samjho", "मनी समझो"], calendar: ["This week", "इस हफ़्ते"] };
const escH = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pubDate = d => { try { return fmtDate(String(d).slice(0, 10)); } catch (e) { return d; } };
const PUBC = {};
async function pubFetch(q) {
  const k = "list?" + q; if (PUBC[k] && Date.now() - PUBC[k].t < 60e3) return PUBC[k].v;
  try { const r = await fetch("/api/pub/" + k); const v = r.ok ? (await r.json()).items || [] : []; PUBC[k] = { t: Date.now(), v }; return v; } catch (e) { return []; }
}
// Small markdown: "## heading", "- bullet", "| table |", **bold**, blank line = new paragraph
function mdLite(src) {
  const inl = t => escH(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const out = []; let list = null, table = null;
  const flush = () => { if (list) { out.push("<ul>" + list.map(l => "<li>" + inl(l) + "</li>").join("") + "</ul>"); list = null; } if (table) { const rows = table.filter(r => !/^\s*\|?\s*-{2,}/.test(r)).map(r => r.replace(/^\s*\||\|\s*$/g, "").split("|").map(c => c.trim())); out.push('<div class="tw"><table class="t"><thead><tr>' + rows[0].map(c => "<th>" + inl(c) + "</th>").join("") + "</tr></thead><tbody>" + rows.slice(1).map(r => "<tr>" + r.map((c, i) => `<td${i ? ' class="n"' : ""}>` + inl(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>"); table = null; } };
  for (const line of String(src || "").split("\n")) {
    if (/^\s*\|/.test(line)) { if (list) flush(); (table = table || []).push(line); continue; }
    if (/^\s*[-•]\s+/.test(line)) { if (table) flush(); (list = list || []).push(line.replace(/^\s*[-•]\s+/, "")); continue; }
    flush();
    if (/^###\s+/.test(line)) out.push("<h3>" + inl(line.slice(4)) + "</h3>");
    else if (/^##\s+/.test(line)) out.push("<h2>" + inl(line.replace(/^##\s+/, "")) + "</h2>");
    else if (line.trim()) out.push("<p>" + inl(line) + "</p>");
  }
  flush(); return out.join("");
}
function pubCard(i, big) {
  const tp = i.topic || "neo", n = i.samjho && i.samjho.n;
  return `<a class="pcard2 ${big ? "big" : ""} tp-${escH(tp)}" href="#u-${escH(i.id)}">
    ${i.image ? `<img loading="lazy" src="/api/pub/img/${encodeURIComponent(i.id)}" alt="">` : ""}
    <div class="pc-b"><div class="pc-m"><span class="tagc ${escH(tp)}">${n ? "Money Samjho #" + n : T(KIND_NAME[i.kind] && i.kind !== "news" ? KIND_NAME[i.kind] : TOPIC_NAME[tp] || TOPIC_NAME.neo)}</span><time>${pubDate(i.date)}</time></div>
    <b>${escH(i.title)}</b>${i.summary ? `<p>${escH(i.summary)}</p>` : ""}</div></a>`;
}
// A slot is a placeholder filled after the page renders: <div data-pub="kind=news&limit=6" data-empty="...">
const pubSlot = (q, empty, cls) => `<div class="pubslot ${cls || ""}" data-pub="${escH(q)}" data-empty="${escH(T(empty || ["New updates will appear here.", "नए अपडेट यहाँ दिखेंगे।"]))}"><div class="pub-skel"></div></div>`;
async function fillPubSlots() {
  for (const el of document.querySelectorAll(".pubslot[data-pub]")) {
    const q = el.dataset.pub; el.removeAttribute("data-pub");
    const items = await pubFetch(q);
    if (!items.length) { el.innerHTML = `<p class="meta pub-empty">${escH(el.dataset.empty)}</p>`; continue; }
    el.innerHTML = `<div class="pgrid">${items.map((it, ix) => pubCard(it, el.classList.contains("lead1") && ix === 0)).join("")}</div>`;
  }
}

let updFilter = "";
const UPD_PAGES = {};
UPD_PAGES.updates = () => {
  const chips = [["", ["All", "सभी"]], ["kind=news&topic=gold", TOPIC_NAME.gold], ["kind=news&topic=silver", TOPIC_NAME.silver], ["kind=news&topic=crude", TOPIC_NAME.crude], ["kind=news&topic=rupee", TOPIC_NAME.rupee], ["kind=news&topic=rates", TOPIC_NAME.rates], ["kind=news&topic=govt,tax", ["Govt & tax", "सरकार और टैक्स"]], ["kind=market,weekly", ["Market close", "मार्केट क्लोज़"]], ["kind=samjho", KIND_NAME.samjho]];
  return `<section class="phero"><div class="wrap">${crumbs([[null, ["Updates", "अपडेट"]]])}
    <h1 class="pt"><span class="pic">📰</span> ${T(["Updates", "अपडेट"])} <span class="live"><i></i>${T(["Checked through the day", "दिन भर जाँचा गया"])}</span></h1>
    <p class="lead">${T(["What changed in India's money today – RBI, banks, government, gold, oil and the rupee – and what it means for you. Every update names its source.", "आज भारत के पैसे में क्या बदला – RBI, बैंक, सरकार, सोना, तेल और रुपया – और आपके लिए इसका मतलब। हर अपडेट में स्रोत लिखा है।"])}</p>
    <div class="chips" id="updchips">${chips.map(([q, l]) => `<button class="chip ${q === updFilter ? "on" : ""}" data-q="${q}">${T(l)}</button>`).join("")}</div>
  </div></section>
  <div class="wrap page" style="padding-top:20px">${pubSlot((updFilter ? updFilter + "&" : "") + "limit=60", ["No updates here yet. New ones are added through the day.", "यहाँ अभी कोई अपडेट नहीं। दिन भर नए जुड़ते हैं।"], "lead1")}</div>`;
};
UPD_PAGES.updates.after = () => document.querySelectorAll("#updchips .chip").forEach(b => b.onclick = () => { updFilter = b.dataset.q; route(true); });

function updatePage(id) {
  return `<div class="wrap page"><div id="upd" data-id="${escH(id)}"><div class="pub-skel tall"></div></div></div>`;
}
async function updateAfter() {
  const el = $("#upd"); if (!el) return; const id = el.dataset.id;
  let it = null; try { const r = await fetch("/api/pub/item/" + encodeURIComponent(id)); if (r.ok) it = await r.json(); } catch (e) {}
  if (!it || it.error) { el.classList.add("nf"); el.innerHTML = `<h1 class="pt">${T(["Update not found", "अपडेट नहीं मिला"])}</h1><p class="lead"><a href="#updates" style="color:var(--acc)">← ${T(["All updates", "सभी अपडेट"])}</a></p>`; setMeta("u-" + id); return; }
  const th = TOPIC_THEME[it.topic] || "neo"; if (document.body.dataset.theme !== th) { document.body.dataset.theme = th; FX.theme(th); }
  const isS = it.kind === "samjho", n = it.samjho && it.samjho.n;
  const back = isS ? [["#learn", U.m_learn], [null, ["Money Samjho #" + n, "मनी समझो #" + n]]] : [["#updates", ["Updates", "अपडेट"]], [null, TOPIC_NAME[it.topic] || TOPIC_NAME.neo]];
  const ev = it.events && it.events.length ? `<div class="evs">${it.events.map(e => `<div class="ev"><time>${pubDate(e[0])}</time><b>${escH(e[1])}</b>${e[2] ? `<p>${escH(e[2])}</p>` : ""}</div>`).join("")}</div>` : "";
  el.innerHTML = `${crumbs(back)}<article class="prose upd">
    <div class="pc-m"><span class="tagc ${escH(it.topic)}">${n ? "Money Samjho #" + n : T(KIND_NAME[it.kind] && it.kind !== "news" ? KIND_NAME[it.kind] : TOPIC_NAME[it.topic] || TOPIC_NAME.neo)}</span><time>${pubDate(it.date)}</time></div>
    <h1 class="pt">${escH(it.title)}</h1>${it.summary ? `<p class="lead">${escH(it.summary)}</p>` : ""}
    ${it.image ? `<img class="upd-img" src="/api/pub/img/${encodeURIComponent(it.id)}" alt="">` : ""}
    ${mdLite(it.body)}${ev}
    ${it.sources && it.sources.length ? `<div class="srcs"><b>${T(["Sources", "स्रोत"])}</b><ul>${it.sources.map(s => `<li>${s.url ? `<a href="${escH(s.url)}" target="_blank" rel="noopener nofollow">${escH(s.name || s.url)}</a>` : escH(s.name)}</li>`).join("")}</ul></div>` : ""}
    <p class="meta">${T(["Information only, not financial advice. Always check with your bank or the official source before acting.", "सिर्फ़ जानकारी, वित्तीय सलाह नहीं। कोई क़दम उठाने से पहले अपने बैंक या आधिकारिक स्रोत से पुष्टि करें।"])}</p>
  </article>
  <h2 class="st">${isS ? "📘 " + T(["More Money Samjho", "और मनी समझो"]) : "📰 " + T(["More updates", "और अपडेट"])}</h2>${pubSlot(isS ? "kind=samjho&limit=7" : "limit=7")}`;
  setMeta("u-" + id);
  el.querySelectorAll(".pubslot").forEach(s => { s.dataset.pub = s.dataset.pub; });
  await fillPubSlots();
  el.querySelectorAll(`.pcard2[href="#u-${CSS.escape(id)}"], .pcard2[href="${CSS.escape(keyToPath("u-" + id))}"]`).forEach(a => a.remove());
}

UPD_PAGES.subscribed = () => `<div class="wrap page"><div class="card glass" style="max-width:620px;margin:30px auto;text-align:center;padding:34px 22px"><div style="font-size:52px">🎉</div><h1 class="pt">${T(["You're subscribed!", "आपकी सदस्यता पक्की हो गई!"])}</h1><p class="lead">${T(["Thanks for confirming. You'll get our email when rates move or rules change. Unsubscribe any time with one click.", "पुष्टि के लिए धन्यवाद। दरें बदलने या नियम बदलने पर आपको हमारा ईमेल मिलेगा। एक क्लिक में कभी भी सदस्यता छोड़ सकते हैं।"])}</p><p style="margin-top:18px"><a class="btn" href="#updates">${T(["See today's updates", "आज के अपडेट देखें"])} →</a></p></div></div>`;
