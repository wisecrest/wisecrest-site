/* ================= UI strings ================= */
const U = {
  sample: ["Every price and rate shows its source and date. Rates change – always confirm before you buy, borrow or invest.", "हर भाव और दर के साथ उसका स्रोत और तारीख़ दी गई है। दरें बदलती हैं – ख़रीदने, उधार लेने या निवेश से पहले पुष्टि करें।"],
  m_calc: ["Calculate", "कैलकुलेटर"], m_rates: ["Compare rates", "दरें तुलना"], m_learn: ["Learn", "सीखें"], m_help: ["Help me", "मदद"], m_news: ["News", "ख़बरें"],
  alerts: ["🔔 Rate alerts", "🔔 रेट अलर्ट"], home: ["Home", "होम"], search: ["Search", "खोजें"], menu: ["Menu", "मेनू"], rates: ["Rates", "दरें"],
  sph: ["Try “fd 5 lakh”, “emi kitna”, “itr kaise bhare”…", "लिखें “fd 5 lakh”, “emi kitna”, “itr kaise bhare”…"],
  h1: ["Every money question, <em>answered simply.</em>", "पैसे का हर सवाल, <em>आसान जवाब।</em>"],
  sub: ["50+ free calculators, real bank rates and plain-language guides in English and Hindi. No sign-up, no phone number, no sales calls.", "50+ मुफ़्त कैलकुलेटर, असली बैंक दरें और अंग्रेज़ी-हिंदी में आसान गाइड। न साइन-अप, न फ़ोन नंबर, न सेल्स कॉल।"],
  trust: [["✓ We never ask for your phone number", "✓ We don't sell loans or policies", "✓ Every rate shows its source and date"], ["✓ फ़ोन नंबर कभी नहीं माँगते", "✓ लोन या पॉलिसी नहीं बेचते", "✓ हर दर पर स्रोत और तारीख़"]],
  ppl: ["People search:", "लोग खोजते हैं:"], iam: ["I am a…", "मैं हूँ…"], iamlead: ["Pick one and we'll show only what matters to you.", "एक चुनें, हम सिर्फ़ आपके काम की चीज़ें दिखाएँगे।"],
  popular: ["Popular this month", "इस महीने लोकप्रिय"], bestfd: ["Best 2-year FD rates today", "आज की सबसे अच्छी 2-साल FD दरें"], allrates: ["Compare all banks →", "सभी बैंक देखें →"],
  whatchanged: ["What changed", "क्या बदला"], allnews: ["All news →", "सभी ख़बरें →"], dates: ["Dates to remember", "याद रखने वाली तारीख़ें"], learn: ["Learn the basics", "बुनियादी बातें सीखें"],
  nl_h: ["One email a week. Rates that moved, rules that changed.", "हफ़्ते में एक ईमेल। कौन सी दर बदली, कौन सा नियम।"], nl_p: ["Free. Unsubscribe with one click. We never share your email.", "मुफ़्त। एक क्लिक में बंद। ईमेल किसी से साझा नहीं।"],
  nl_btn: ["Subscribe", "सब्सक्राइब"], nl_small: ["By subscribing you agree to our privacy notice. Emails are sent through Kit.", "सब्सक्राइब करके आप हमारी गोपनीयता नीति से सहमत हैं। ईमेल Kit से भेजे जाते हैं।"],
  nl_ok: ["Almost done! Check your inbox and tap the link to confirm.", "बस एक क़दम! अपना इनबॉक्स देखें और पुष्टि के लिए लिंक पर टैप करें।"],
  nl_err: ["Sorry, that didn't work. Please try again in a minute.", "माफ़ करें, नहीं हो पाया। एक मिनट बाद फिर कोशिश करें।"],
  all_tools: ["All calculators", "सभी कैलकुलेटर"], all_tools_lead: ["Every tool is free, works on your phone, and keeps nothing you type.", "हर टूल मुफ़्त है, फ़ोन पर चलता है, और आपका लिखा कुछ सेव नहीं करता."],
  allcats: ["All", "सभी"], how: ["How it's worked out", "हिसाब कैसे होता है"], also: ["People also use", "लोग ये भी इस्तेमाल करते हैं"], readmore: ["Read more", "और पढ़ें"],
  copylink: ["🔗 Copy link", "🔗 लिंक कॉपी"], pdf: ["🖨️ Save as PDF", "🖨️ PDF सेव करें"], copytext: ["📋 Copy text", "📋 टेक्स्ट कॉपी"], copied: ["Copied", "कॉपी हो गया"],
  notadvice: ["For information only, not financial advice. Rules as of ", "केवल जानकारी के लिए, वित्तीय सलाह नहीं। नियम इस तारीख़ तक: "],
  rates_h: ["Compare bank rates", "बैंक दरों की तुलना"], rates_lead: ["Taken from each bank's own website. We don't earn commission from any bank, so the order is simply highest to lowest.", "हर बैंक की अपनी वेबसाइट से। हमें किसी बैंक से कमीशन नहीं मिलता, इसलिए क्रम बस सबसे ज़्यादा से सबसे कम।"],
  fdrates: ["Fixed deposit rates", "फ़िक्स्ड डिपॉज़िट दरें"], gen: ["General", "सामान्य"], senior: ["Senior 60+", "वरिष्ठ 60+"], allb: ["All banks", "सभी बैंक"],
  bank: ["Bank", "बैंक"], rate: ["Rate", "दर"], chg: ["Change", "बदलाव"], checked: ["Checked", "जाँचा"], samplebadge: ["Checked " + AS_OF, "जाँचा " + AS_OF], official: ["Official", "आधिकारिक"],
  dicgc: ["🛡️ Every bank here is covered by DICGC deposit insurance up to ₹5 lakh per person, per bank (principal + interest). Small finance banks pay more but are smaller; keep each within the insured limit.", "🛡️ यहाँ हर बैंक DICGC बीमा में है: प्रति व्यक्ति, प्रति बैंक ₹5 लाख तक (मूलधन + ब्याज)। स्मॉल फ़ाइनेंस बैंक ज़्यादा देते हैं पर छोटे हैं; हर एक में बीमित सीमा के अंदर रखें।"],
  tapbank: ["Tap a bank to see what it really earns you after tax.", "बैंक पर टैप करें, देखें टैक्स के बाद असल में कितना मिलेगा।"],
  sbrates: ["Savings account rates & minimum balance", "बचत खाता दरें और मिनिमम बैलेंस"], hlrates: ["Home loan starting rates", "होम लोन शुरुआती दरें"], small: ["Government small savings (Oct–Dec 2026)", "सरकारी छोटी बचत (अक्टूबर–दिसंबर 2026)"],
  repo_l: ["RBI repo rate", "RBI रेपो रेट"], how_rates: ["How we get these rates", "ये दरें कैसे आती हैं"],
  how_rates_p: ["Every week (and right after each RBI meeting) we read each bank's official interest-rate page. Changes are checked by a person before they go live. If a page can't be read, the old rate stays and is marked as not checked. Spotted a wrong rate? Email info@wisecrest.in.", "हर हफ़्ते (और हर RBI बैठक के तुरंत बाद) हम हर बैंक का आधिकारिक ब्याज-दर पेज पढ़ते हैं। बदलाव लाइव होने से पहले इंसान जाँचता है। पेज न पढ़ा जा सके तो पुरानी दर रहती है और 'जाँची नहीं' दिखती है। ग़लत दर दिखी? info@wisecrest.in पर ईमेल करें।"],
  learn_h: ["Learn", "सीखें"], learn_lead: ["Plain-language guides. No jargon, no product pushing.", "आसान भाषा में गाइड। कठिन शब्द नहीं, कोई प्रोडक्ट नहीं।"],
  schemes_h: ["Government schemes: which ones fit you?", "सरकारी योजनाएँ: आपके लिए कौन सी?"], schemes_lead: ["Answer a few questions. Nothing is saved.", "कुछ सवालों के जवाब दें। कुछ सेव नहीं होता।"],
  elig: ["You may be eligible", "आप पात्र हो सकते हैं"], notelig: ["Probably not for you", "शायद आपके लिए नहीं"], rate_l: ["Rate / benefit", "दर / लाभ"], who_l: ["Who", "कौन"],
  help_h: ["Help me", "मदद"], help_lead: ["Problems with a bank, a form or a fraud? Start here.", "बैंक, फ़ॉर्म या धोखाधड़ी की समस्या? यहाँ से शुरू करें।"],
  emerg: ["Lost money to fraud? Call 1930 now.", "धोखाधड़ी में पैसा गया? अभी 1930 पर कॉल करें।"],
  news_h: ["News & updates", "ख़बरें और अपडेट"], news_lead: ["What changed, in two lines, and what it means for you.", "क्या बदला, दो लाइनों में, और आप पर असर।"],
  gl_h: ["Glossary", "शब्दकोश"], gl_lead: ["Money words, explained in one line.", "पैसे के शब्द, एक लाइन में।"],
  az_h: ["A–Z of everything on Wisecrest", "Wisecrest पर सब कुछ, A–Z"], tools_w: ["Tools", "टूल"], guides_w: ["Guides", "गाइड"],
  alerts_h: ["Rate alerts", "रेट अलर्ट"], alerts_lead: ["Get an email when it matters. Nothing else.", "ज़रूरी होने पर ही ईमेल। और कुछ नहीं।"],
  more_h: ["Everything on Wisecrest", "Wisecrest पर सब कुछ"], days: ["days", "दिन"], today: ["Today", "आज"],
  cookie: ["We use essential storage to remember your language. With your permission, Google ads may use cookies to show and measure ads. Reject is as easy as accept.", "आपकी भाषा याद रखने के लिए ज़रूरी स्टोरेज इस्तेमाल होता है। आपकी अनुमति से Google विज्ञापन कुकीज़ इस्तेमाल कर सकते हैं। मना करना उतना ही आसान है जितना मानना।"],
  accept: ["Accept", "स्वीकार"], reject: ["Reject", "अस्वीकार"], notfound: ["Page not found", "पेज नहीं मिला"], noresult: ["Nothing found. Try other words, e.g. 'tax', 'loan', 'fd'.", "कुछ नहीं मिला। दूसरे शब्द आज़माएँ, जैसे 'tax', 'loan', 'fd'।"],
  recent: ["Recently used", "हाल में इस्तेमाल"], src: ["Sources: ", "स्रोत: "], updated: ["Updated ", "अपडेट "]
};
const u = k => T(U[k]);

/* ================= state ================= */
const store = { get(k, d) { try { const v = localStorage.getItem("wc-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem("wc-" + k, JSON.stringify(v)); } catch (e) { } } };
const $ = s => document.querySelector(s);
const app = $("#app");
function toast(m) { const el = $("#toast"); el.textContent = m; el.style.opacity = 1; clearTimeout(el._t); el._t = setTimeout(() => el.style.opacity = 0, 2200); }
function copy(txt) { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(u("copied")), () => { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast(u("copied")); } catch (e) { } ta.remove(); }); }
const fmtDate = s => new Date(s + "T00:00:00").toLocaleDateString(LANG === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });
const daysTo = s => Math.ceil((new Date(s + "T00:00:00") - new Date(new Date().toDateString())) / 864e5);

/* ================= shell ================= */
function renderShell() {
  $("#sampleBar").textContent = u("sample");
  const route = currentKey().split("?")[0];
  const on = r => route === r || route.startsWith(r) ? "on" : "";
  const mi = (h, l, x) => `<a href="#${h}" class="${on(h) || (x && route.startsWith(x) ? "on" : "")}">${T(l)}</a>`;
  $("#menu").innerHTML = mi("gold", ["Gold", "सोना"]) + mi("silver", ["Silver", "चाँदी"]) + mi("crude", ["Oil", "तेल"]) + mi("rupee", ["₹ / $", "₹ / $"]) + mi("updates", ["Updates", "अपडेट"], "u-") + mi("interest", ["Rates", "दरें"]) + mi("calendar", ["Calendar", "कैलेंडर"]) + mi("calculate", U.m_calc, "t-") + mi("learn", U.m_learn, "g-");
  $("#alertBtn").textContent = u("alerts");
  $("#tabbar").innerHTML = [["home", "📊", U.home], ["gold", "🪙", ["Gold", "सोना"]], ["updates", "📰", ["Updates", "अपडेट"]], ["calculate", "🧮", U.m_calc], ["more", "☰", U.menu]].map(([h, i, k]) => `<a href="#${h}" class="${route === h ? "on" : ""}"><i>${i}</i>${T(k)}</a>`).join("");
  $("#oq").placeholder = u("sph");
  const F = (h, k) => `<a href="#${h}">${T(k)}</a>`;
  $("#foot").innerHTML = `<div class="cols">
    <div><b>Wisecrest</b>${T(["Free, independent money tools for India. We don't sell loans, cards or policies, and we never ask for your phone number.", "भारत के लिए मुफ़्त, स्वतंत्र पैसे के टूल। हम लोन, कार्ड या पॉलिसी नहीं बेचते, और कभी फ़ोन नंबर नहीं माँगते।"])}<a href="https://whatsapp.com/channel/0029VbEzJ7N0lwglBM2moY3C" target="_blank" rel="noopener">${T(["💬 WhatsApp channel", "💬 WhatsApp चैनल"])}</a><a href="https://x.com/Bazaarbhav" target="_blank" rel="noopener">${T(["𝕏 Follow on X", "𝕏 X पर फ़ॉलो करें"])}</a></div>
    <div><b>${T(["Markets", "बाज़ार"])}</b>${F("gold", ["Gold rate today", "आज का सोने का भाव"])}${F("silver", ["Silver rate today", "आज का चाँदी का भाव"])}${F("crude", ["Crude oil", "कच्चा तेल"])}${F("rupee", ["Rupee vs dollar", "रुपया बनाम डॉलर"])}${F("interest", ["Interest rates & RBI", "ब्याज दरें और RBI"])}${F("calendar", ["Money calendar", "पैसे का कैलेंडर"])}</div>
    <div><b>${u("m_calc")}</b>${F("t-regime", TOOL.regime.n)}${F("t-fd", TOOL.fd.n)}${F("t-homeemi", TOOL.homeemi.n)}${F("t-sip", TOOL.sip.n)}${F("calculate", U.all_tools)}</div>
    <div><b>${u("m_learn")}</b>${F("rates", U.m_rates)}${F("schemes", ["Government schemes", "सरकारी योजनाएँ"])}${F("glossary", U.gl_h)}${F("news", U.m_news)}${F("az", ["A–Z index", "A–Z सूची"])}</div>
    <div><b>Wisecrest</b>${F("about", ["About", "हमारे बारे में"])}${F("editorial", ["How we work", "हम कैसे काम करते हैं"])}${F("privacy", ["Privacy", "गोपनीयता"])}${F("terms", ["Terms", "शर्तें"])}${F("disclaimer", ["Disclaimer", "अस्वीकरण"])}${F("contact", ["Contact", "संपर्क"])}<a href="javascript:void 0" onclick="store.set('consent',null);cookieBar()">${T(["Cookie settings", "कुकी सेटिंग"])}</a></div>
  </div><div class="fine">${T(["Information and education only, not financial, tax or investment advice. Wisecrest is not registered with SEBI as an investment adviser. Rates are taken from each bank's own website; always confirm with the bank before investing.", "केवल जानकारी और शिक्षा के लिए, वित्तीय, टैक्स या निवेश सलाह नहीं। Wisecrest SEBI में निवेश सलाहकार के रूप में पंजीकृत नहीं है। दरें हर बैंक की वेबसाइट से; निवेश से पहले बैंक से पुष्टि करें।"])} © 2026 Wisecrest.in</div>`;
}
function renderTicker() {
  const best = sorted(1, "g")[0], bestS = sorted(1, "s")[0], best2 = sorted(2, "g")[0], sbi = BANKS.find(b => b.s === "SBI"), hdfc = BANKS.find(b => b.s === "HDFC");
  const d = daysTo(REPO.next), adv = DATES.find(x => x[2] === "advtax" && daysTo(x[0]) >= 0);
  const P = PULSE, dg = delta(P.gold.v, P.gold.prev.v), ds = delta(P.silver.v, P.silver.prev.v), dc = delta(P.crude.v, P.crude.prev.v, 2), dr = delta(P.rupee.v, P.rupee.prev.v, 2, 1);
  const tkd = d => d ? [d.cls === "up" ? "u" : d.cls === "dn" ? "d" : "", (d.arr === "up" ? "▲" : d.arr === "dn" ? "▼" : "") + d.txt.replace(/ \(.*/, "")] : ["", ""];
  const fxi = CUR.slice(1, 5).map(([c, , m]) => { const v = fxInr(P.fx.eur, c), pv = fxInr(P.fx.prevEur, c); if (v == null) return null; const d = delta(v * m, pv ? pv * m : null, 2, 1); return [c + "/₹", "₹" + (v * m).toFixed(2), ...tkd(d), "#rupee"]; }).filter(Boolean);
  const items = [
    [["Gold 24K", "सोना 24K"], inr(P.gold.v), ...tkd(dg), "#gold"], [["Silver/kg", "चाँदी/किलो"], inr(P.silver.v), ...tkd(ds), "#silver"], ["Brent", "$" + P.crude.v.toFixed(2), ...tkd(dc), "#crude"], ["USD/₹", "₹" + P.rupee.v.toFixed(2), ...tkd(dr), "#rupee"], ...fxi, [["Inflation", "महँगाई"], pct(P.rates.cpi), "d", "▲", "#interest"],
    [U.repo_l, pct(REPO.rate), "u", "▲" + REPO.chg.toFixed(2) + " (" + T(REPO.date) + ")", "#g-repoloan"],
    [["Best 1-yr FD", "सबसे अच्छी 1-साल FD"], pct(best.v), "", best.s, "#rates"],
    [["Best 2-yr FD", "सबसे अच्छी 2-साल FD"], pct(best2.v), "", best2.s, "#rates"],
    [["Best senior 1-yr FD", "सबसे अच्छी वरिष्ठ 1-साल FD"], pct(bestS.v), "", bestS.s, "#rates"],
    [["SBI 1-yr FD", "SBI 1-साल FD"], pct(sbi.r[1]), "", "", "#rates"], [["HDFC 1-yr FD", "HDFC 1-साल FD"], pct(hdfc.r[1]), "", "", "#rates"],
    ["PPF", pct(SMALL.ppf, 1), "", T(["unchanged", "बदलाव नहीं"]), "#t-ppf"], ["SSY", pct(SMALL.ssy, 1), "", "", "#t-ssy"], ["SCSS", pct(SMALL.scss, 1), "", "", "#t-scss"], ["NSC", pct(SMALL.nsc, 1), "", "", "#t-nsc"], ["EPF", pct(SMALL.epf), "", "", "#t-epf"],
    [["Next RBI decision", "अगला RBI फ़ैसला"], T(REPO.nextL), "", d >= 0 ? T([`in ${d} days`, `${d} दिन में`]) : "", "#news"],
    adv ? [["Advance tax due", "एडवांस टैक्स"], fmtDate(adv[0]), "d", T([`in ${daysTo(adv[0])} days`, `${daysTo(adv[0])} दिन में`]), "#t-advtax"] : null
  ].filter(Boolean);
  const html = items.map(([l, v, c, x, h]) => `<a class="tk" href="${h}"><span class="lbl">${T(l)}</span><b>${v}</b>${x ? `<span class="${c}">${x}</span>` : ""}</a>`).join("") + `<span class="tk"><span class="lbl">${u("updated")}${AS_OF}</span></span>`;
  $("#track").innerHTML = html + html;
}

/* ================= search ================= */
let INDEX = [];
function buildIndex() {
  INDEX = [
    ...TOOLS.map(t => ({ id: t.id, ic: t.ic, t: t.n, s: CATS[t.cat].n, h: "#t-" + t.id, k: (t.k + " " + t.n.join(" ") + " " + t.d.join(" ")).toLowerCase(), w: 3 })),
    ...GUIDES.map(g => ({ ic: g.ic, t: g.t, s: ["Guide", "गाइड"], h: "#g-" + g.id, k: (g.t.join(" ") + " " + g.s.join(" ") + " " + g.id).toLowerCase(), w: 2 })),
    ...SCHEMES.map(s => ({ ic: "🏛️", t: s.n, s: ["Scheme", "योजना"], h: s.tool ? "#t-" + s.tool : "#schemes", k: (s.n.join(" ") + " " + s.id).toLowerCase(), w: 1 })),
    ...GLOSSARY.map(g => ({ ic: "📖", t: [g[0], g[0]], s: ["Glossary", "शब्दकोश"], h: "#glossary", k: (g[0] + " " + g[1]).toLowerCase(), w: 1 })),
    ...Object.entries(SEC).map(([k, s]) => ({ ic: s.ic, t: s.n, s: ["Markets", "बाज़ार"], h: "#" + k, k: ({ gold: "gold rate today sona bhav sone ka bhav 24k 22k 18k ibja city price gold price chart", silver: "silver rate today chandi bhav chandi ka rate kg silver price", crude: "crude oil price brent petrol diesel opec tel", rupee: "rupee dollar usd inr exchange rate euro pound dirham dollar rate forex currency", interest: "repo rate rbi policy inflation cpi emi rate hike" })[k] + " " + s.n.join(" "), w: 4 })),
    { ic: "🗓️", t: ["Money calendar", "पैसे का कैलेंडर"], s: ["Page", "पेज"], h: "#calendar", k: "calendar events rbi policy date fed budget date opec advance tax date", w: 3 },
    { ic: "📈", t: U.rates_h, s: ["Page", "पेज"], h: "#rates", k: "fd rates compare bank interest rate savings home loan rate best fd", w: 3 },
    { ic: "🏛️", t: U.schemes_h, s: ["Page", "पेज"], h: "#schemes", k: "government scheme yojana sarkari pm", w: 2 },
    { ic: "🚨", t: U.emerg, s: ["Help", "मदद"], h: "#g-fraud", k: "fraud scam cyber 1930 dhokha money lost upi fraud bank fraud thagi", w: 4 }
  ];
}
function parseAmt(q) {
  const m = q.match(/(\d+(?:[.,]\d+)?)\s*(lakh|lac|lakhs|l|crore|cr|k|thousand|hazar|hazaar)?\b/i); if (!m) return null;
  let n = parseFloat(m[1].replace(",", "")); const s = (m[2] || "").toLowerCase();
  n *= /^(lakh|lac|lakhs|l)$/.test(s) ? 1e5 : /^(crore|cr)$/.test(s) ? 1e7 : /^(k|thousand|hazar|hazaar)$/.test(s) ? 1e3 : 1; return n;
}
const STOP = new Set(["ka", "ki", "ke", "kya", "kaise", "kitna", "kitni", "hai", "me", "mein", "how", "to", "the", "a", "of", "for", "my", "is", "what", "lakh", "lac", "crore", "cr", "k", "and", "on"]);
function doSearch(q) {
  q = q.toLowerCase().trim(); if (!q) return [];
  const terms = q.split(/[\s,]+/).filter(w => w && !STOP.has(w) && !/^\d/.test(w));
  const amt = parseAmt(q), out = [];
  INDEX.forEach(it => { let s = 0; const ws = it.ws || (it.ws = new Set(it.k.split(/[^a-z0-9\u0900-\u097f]+/))); terms.forEach(w => { if (ws.has(w)) s += 3; else if (w.length > 3 && it.k.includes(w)) s += 1; if (it.id === w) s += 4; }); if (/kitna|kitni/.test(q) && /emi|tax|salary/.test(it.k)) s += .5; if (s) out.push({ ...it, sc: s * it.w }); });
  out.sort((a, b) => b.sc - a.sc);
  const res = out.slice(0, 8);
  if (amt && res[0] && res[0].h.startsWith("#t-")) { const id = res[0].h.slice(3), t = TOOL[id], f = t.in.find(i => i.t === "money"); if (f) res[0] = { ...res[0], h: `#t-${id}?${f.id}=${Math.round(amt)}`, s: [words(amt) + " →", words(amt) + " →"] }; }
  return res;
}
function bindSearch(input, box, onPick) {
  let sel = 0;
  const draw = () => { const r = doSearch(input.value); if (!input.value.trim()) { box.style.display = "none"; return; }
    box.innerHTML = r.length ? r.map((x, i) => `<a href="${x.h}" class="${i === sel ? "sel" : ""}"><span>${x.ic} ${T(x.t)}</span><small>${T(x.s)}</small></a>`).join("") : `<a><span>${u("noresult")}</span></a>`; box.style.display = "block"; };
  input.addEventListener("input", () => { sel = 0; draw(); });
  input.addEventListener("keydown", e => { const a = box.querySelectorAll("a[href]"); if (e.key === "ArrowDown") { sel = Math.min(a.length - 1, sel + 1); draw(); e.preventDefault(); } if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } if (e.key === "Enter" && a[sel]) { go(a[sel].getAttribute("href")); onPick && onPick(); } if (e.key === "Escape") onPick && onPick(); });
  box.addEventListener("click", e => { if (e.target.closest("a[href]")) { box.style.display = "none"; onPick && onPick(); } });
}
function openOverlay() { $("#ovl").classList.add("on"); const q = $("#oq"); q.value = ""; $("#ores").style.display = "none"; setTimeout(() => q.focus(), 30); }
function closeOverlay() { $("#ovl").classList.remove("on"); }

/* ================= reusable blocks ================= */
const toolCard = t => `<a class="tool" href="#t-${t.id}"><div class="ic">${t.ic}</div><b>${T(t.n)}</b><span>${T(t.d)}</span></a>`;
const guideCard = g => `<a class="nw" href="#g-${g.id}"><div class="tag">${TOPICS[g.tp].ic} ${T(TOPICS[g.tp].n)}</div><b>${T(g.t)}</b><p>${T(g.s)}</p></a>`;
const newsCard = n => `<a class="nw" href="${n.g ? "#g-" + n.g : "#t-" + n.tool}"><div class="tag">${T(n.tag)}</div><b>${T(n.t)}</b><p>${T(n.p)}</p><div class="dt">${fmtDate(n.d)}</div></a>`;
const crumbs = arr => `<div class="crumbs"><a href="#home">${u("home")}</a>${arr.map(([h, l]) => " › " + (h ? `<a href="${h}">${T(l)}</a>` : T(l))).join("")}</div>`;
async function subscribe(e, f) {
  e.preventDefault();
  const em = f.querySelector('input[type=email]'), b = f.querySelector('button');
  if (!em || !em.value) return false;
  b && (b.disabled = true);
  try {
    // Send straight from the visitor's browser to Kit (Kit quarantines sign-ups sent from servers).
    let d = null;
    try {
      const fd = new FormData(); fd.append("email_address", em.value.trim());
      const r = await fetch("https://app.kit.com/forms/10259591/subscriptions", { method: "POST", body: fd, headers: { accept: "application/json" } });
      d = await r.json();
    } catch (x) { d = null; }
    if (d && d.status === "success") { toast(u("nl_ok")); f.reset(); }
    else if (d && d.status === "quarantined" && d.url) { toast(u("nl_ok")); f.reset(); window.open(d.url, "_blank", "noopener"); }
    else {
      const r = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: em.value.trim() }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { toast(u("nl_ok")); f.reset(); if (j.guard) window.open(j.guard, "_blank", "noopener"); } else toast(u("nl_err"));
    }
  } catch (err) { toast(u("nl_err")); }
  b && (b.disabled = false);
  return false;
}
const nlBlock = () => `<div class="nl"><div><h3>${u("nl_h")}</h3><p>${u("nl_p")}</p><a href="https://whatsapp.com/channel/0029VbEzJ7N0lwglBM2moY3C" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:8px 14px;border-radius:999px;background:#25D366;color:#fff;font-weight:700;text-decoration:none">${T(["💬 Get daily updates on WhatsApp", "💬 WhatsApp पर रोज़ अपडेट पाएँ"])}</a></div><form onsubmit="return subscribe(event,this)"><input type="email" required placeholder="you@email.com" aria-label="Email"><button class="btn" style="background:var(--saffron)">${u("nl_btn")}</button><small>${u("nl_small")} <a href="#privacy" style="text-decoration:underline">${T(["Privacy", "गोपनीयता"])}</a></small></form></div>`;
function datesList(n = 99) { return DATES.filter(d => daysTo(d[0]) >= 0).slice(0, n).map(([d, l, t]) => `<a class="nw" href="#t-${t}" style="display:flex;justify-content:space-between;gap:12px;align-items:center"><span><b style="margin:0">${T(l)}</b><span class="dt" style="display:block">${fmtDate(d)}</span></span><span class="badge ok" style="white-space:nowrap">${daysTo(d) === 0 ? u("today") : daysTo(d) + " " + u("days")}</span></a>`).join(""); }
const sorted = (ten, who, type) => BANKS.filter(b => (!type || type === "all" || b.t === type) && b.r[ten] != null).map(b => ({ ...b, v: who === "s" ? b.sr[ten] : b.r[ten] })).sort((a, b) => b.v - a.v);

/* ================= pages ================= */
const PAGES = {};
PAGES.home = () => {
  const pop = ["regime", "fd", "homeemi", "inhand", "sip", "itr", "repo", "ppf"].map(id => toolCard(TOOL[id])).join("");
  const recent = store.get("recent", []).filter(id => TOOL[id]).slice(0, 4);
  const top = sorted(2, "g").slice(0, 5);
  return `<section class="hero"><div class="wrap">
    <h1>${u("h1")}</h1><p class="sub">${u("sub")}</p>
    <div class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="hq" autocomplete="off" placeholder="${u("sph")}" aria-label="${u("search")}"><div class="results" id="hres"></div></div>
    <div class="tries">${u("ppl")} ${["fd 5 lakh", "emi kitna", "old vs new regime", "senior citizen fd", "hra", "itr kaise bhare", "bank fraud"].map(x => `<button>${x}</button>`).join("")}</div>
    <div class="trust">${T(U.trust).map(x => `<span>${x}</span>`).join("")}</div>
  </div></section>
  <div class="wrap">
    ${recent.length ? `<h2 class="st">${u("recent")}</h2><div class="grid">${recent.map(id => toolCard(TOOL[id])).join("")}</div>` : ""}
    <h2 class="st">${u("iam")}</h2><p class="lead">${u("iamlead")}</p>
    <div class="chips">${Object.entries(PERSONAS).map(([k, p]) => `<a class="chip" href="#for-${k}">${p.ic} ${T(p.n)}</a>`).join("")}</div>
    <h2 class="st">${u("popular")}</h2><div class="grid">${pop}</div>
    <div class="two" style="margin-top:38px">
      <div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"><h3>${u("bestfd")}</h3><span class="badge ok">${u("samplebadge")}</span></div>
        <div class="tw"><table class="t"><tbody>${top.map((b, i) => `<tr class="${i ? "" : "top"}" style="cursor:pointer" onclick="go('#t-fd?r=${b.v}&n=2')"><td>${b.n}<span class="type ${b.t}">${T(TYPEL[b.t])}</span></td><td class="rate">${pct(b.v)}</td></tr>`).join("")}</tbody></table></div>
        <p style="margin-top:12px"><a href="#rates" style="color:var(--teal);font-weight:700">${u("allrates")}</a></p></div>
      <div class="card"><h3>${u("dates")}</h3><div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${datesList(4)}</div></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:38px"><h2 class="st" style="margin:0">${u("whatchanged")}</h2><a href="#news" style="color:var(--teal);font-weight:700">${u("allnews")}</a></div>
    <div class="grid">${NEWS.slice(0, 4).map(newsCard).join("")}</div>
    <h2 class="st">${u("learn")}</h2><div class="grid">${["fraud", "dicgc", "cibil", "healthins", "newact", "cardtrap"].map(id => guideCard(GUIDE[id])).join("")}</div>
    ${nlBlock()}
  </div>`;
};
PAGES.home.after = () => { bindSearch($("#hq"), $("#hres")); document.querySelectorAll(".tries button").forEach(b => b.onclick = () => { $("#hq").value = b.textContent; $("#hq").dispatchEvent(new Event("input")); $("#hq").focus(); }); };

let calcFilter = "all";
PAGES.calculate = () => {
  const cats = Object.keys(CATS);
  return `<div class="wrap page">${crumbs([[null, U.m_calc]])}<h1 class="pt">${u("all_tools")}</h1><p class="lead">${u("all_tools_lead")}</p>
  <div class="chips" id="catchips"><button class="chip ${calcFilter === "all" ? "on" : ""}" data-c="all">✨ ${u("allcats")} (${TOOLS.length})</button>${cats.map(c => `<button class="chip ${calcFilter === c ? "on" : ""}" data-c="${c}">${CATS[c].ic} ${T(CATS[c].n)}</button>`).join("")}</div>
  ${cats.filter(c => calcFilter === "all" || calcFilter === c).map(c => `<div class="catblock"><h2>${CATS[c].ic} ${T(CATS[c].n)} <small>· ${T(CATS[c].d)}</small></h2><div class="grid">${TOOLS.filter(t => t.cat === c).map(toolCard).join("")}</div></div>`).join("")}</div>`;
};
PAGES.calculate.after = () => document.querySelectorAll("#catchips .chip").forEach(b => b.onclick = () => { calcFilter = b.dataset.c; route(); });

/* ---------- tool page ---------- */
function toolPage(id, qs) {
  const t = TOOL[id]; if (!t) return notFound();
  const vals = {}; t.in.forEach(i => { vals[i.id] = qs.has(i.id) ? (i.t === "sel" || i.t === "txt" || i.t === "area" ? qs.get(i.id) : +qs.get(i.id)) : i.v; });
  const field = i => {
    const v = vals[i.id];
    let ctl;
    if (i.t === "sel") ctl = `<select id="f_${i.id}">${i.o.map(([val, l]) => `<option value="${val}" ${String(val) === String(v) ? "selected" : ""}>${T(l)}</option>`).join("")}</select>`;
    else if (i.t === "txt") ctl = `<input id="f_${i.id}" type="text" value="${String(v).replace(/"/g, "&quot;")}" autocomplete="off">`;
    else if (i.t === "area") ctl = `<textarea id="f_${i.id}" rows="3">${v}</textarea>`;
    else ctl = `<input id="f_${i.id}" type="number" inputmode="decimal" step="any" value="${v}">`;
    return `<div class="field"><label for="f_${i.id}"><span>${T(i.l)}</span>${i.t === "money" ? `<output id="w_${i.id}" class="meta"></output>` : ""}</label>${ctl}${i.h ? `<div class="hint">${T(i.h)}</div>` : ""}</div>`;
  };
  const rel = (t.rel || []).filter(r => TOOL[r]).map(r => toolCard(TOOL[r])).join("");
  const gs = GUIDES.filter(g => g.tools.includes(id)).slice(0, 3);
  return `<div class="wrap page">${crumbs([["#calculate", U.m_calc], ["#calculate", CATS[t.cat].n], [null, t.n]])}
    <h1 class="pt">${t.ic} ${T(t.n)}</h1><p class="lead">${T(t.d)}</p>
    <div class="tp"><div class="card" id="form">${t.in.map(field).join("")}</div><div class="res" id="res"></div></div>
    <div class="card howbox"><h3>${u("how")}</h3><p style="margin-top:8px">${T(t.how)}</p><p class="meta" style="margin-top:10px">${u("notadvice")}${AS_OF}.</p><p class="meta byline">✍️ ${T(["By the Wisecrest editorial team · checked against official sources", "Wisecrest संपादकीय टीम · आधिकारिक स्रोतों से जाँचा गया"])} · <a href="#editorial">${T(["How we work", "हम कैसे काम करते हैं"])}</a></p></div>
    ${toolExtra(id)}
    ${gs.length ? `<h2 class="st">${u("readmore")}</h2><div class="grid">${gs.map(guideCard).join("")}</div>` : ""}
    ${rel ? `<div class="rel"><h2 class="st">${u("also")}</h2><div class="grid">${rel}</div></div>` : ""}
  </div>`;
}
function toolAfter(id) {
  const t = TOOL[id]; if (!t) return;
  const rec = store.get("recent", []).filter(x => x !== id); rec.unshift(id); store.set("recent", rec.slice(0, 8));
  const read = () => { const v = {}; t.in.forEach(i => { const el = $("#f_" + i.id); v[i.id] = (i.t === "sel") ? (isNaN(+el.value) || el.value === "" ? el.value : +el.value) : (i.t === "txt" || i.t === "area") ? el.value.trim() : (parseFloat(el.value) || 0); if (i.t === "money") $("#w_" + i.id).textContent = v[i.id] ? words(v[i.id]) : ""; }); return v; };
  const draw = () => {
    const v = read(); let r; try { r = t.run(v); } catch (e) { r = { bl: ["Check your inputs", "इनपुट जाँचें"], big: "—" }; console.error(e); }
    const tot = r.bar ? r.bar.reduce((s, b) => s + Math.max(0, b[1]), 0) : 0;
    $("#res").innerHTML = `<div class="bl">${T(r.bl)}</div><div class="big">${r.big}</div>${r.bw ? `<div class="bw">${r.bw}</div>` : ""}
      ${r.rows ? `<div class="rows">${r.rows.map(([l, val]) => `<div>${T(l)}<b>${val}</b></div>`).join("")}</div>` : ""}
      ${r.bar && tot ? `<div class="bar">${r.bar.map(b => `<i style="width:${Math.max(0, b[1]) / tot * 100}%;background:${b[2]}"></i>`).join("")}</div><div class="legend">${r.bar.map(b => `<span style="--c:${b[2]}">${T(b[0])}</span>`).join("")}</div>` : ""}
      ${r.table ? `<div class="tw"><table><thead><tr>${r.table.head.map(h => `<th>${T(h)}</th>`).join("")}</tr></thead><tbody>${r.table.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
      ${r.pre ? `<pre id="pre">${r.pre.replace(/</g, "&lt;")}</pre>` : ""}
      ${r.verdict ? `<div class="verdict">${r.verdict}</div>` : ""}
      <div class="acts">${r.copy ? `<button id="cpTxt">${u("copytext")}</button>` : ""}<button id="cpLink">${u("copylink")}</button><button onclick="window.print()">${u("pdf")}</button></div>`;
    if (r.copy) $("#cpTxt").onclick = () => copy(r.pre);
    $("#cpLink").onclick = () => { const q = t.in.filter(i => i.t !== "txt" && i.t !== "area").map(i => i.id + "=" + encodeURIComponent(v[i.id])).join("&"); copy(location.origin + keyToPath("t-" + id) + "?" + q); };
  };
  $("#form").addEventListener("input", draw); $("#form").addEventListener("change", draw); draw();
}

/* ---------- rates ---------- */
let rt = { ten: 1, who: "g", type: "all" };
PAGES.rates = () => {
  const rows = sorted(rt.ten, rt.who, rt.type);
  const seg = (k, opts) => `<div class="seg" data-k="${k}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(rt[k]) === String(v) ? "on" : ""}">${T(l)}</button>`).join("")}</div>`;
  const sb = BANKS.filter(b => b.sb != null);
  const smallRows = [["PPF", SMALL.ppf, ["15 years, tax-free", "15 साल, टैक्स-फ़्री"], "ppf"], ["Sukanya Samriddhi", SMALL.ssy, ["Girl child, tax-free", "बेटी, टैक्स-फ़्री"], "ssy"], ["SCSS", SMALL.scss, ["60+, quarterly payout", "60+, तिमाही भुगतान"], "scss"], ["NSC", SMALL.nsc, ["5 years", "5 साल"], "nsc"], ["Kisan Vikas Patra", SMALL.kvp, ["Doubles in 115 months", "115 महीने में दोगुना"], "kvp"], ["PO Monthly Income", SMALL.mis, ["Monthly payout, 5 years", "मासिक भुगतान, 5 साल"], "mis"], ["PO Time Deposit 1/2/3/5 yr", SMALL.td1 + " / " + SMALL.td2 + " / " + SMALL.td3 + " / " + SMALL.td5, ["Like a bank FD", "बैंक FD जैसा"], "fd"], ["PO RD (5 yr)", SMALL.rd, ["Monthly saving", "मासिक बचत"], "rd"], ["PO Savings", SMALL.sb, ["", ""], "savings"], ["EPF", SMALL.epf, ["FY 2025-26 declared rate", "FY 2025-26 घोषित दर"], "epf"]];
  return `<div class="wrap page">${crumbs([[null, U.m_rates]])}<h1 class="pt">${u("rates_h")}</h1><p class="lead">${u("rates_lead")}</p>
  ${repoBox(false)}
  <div class="two" style="margin-top:22px">
   <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><h3>${u("fdrates")}</h3><span class="badge ok">${u("samplebadge")}</span></div>
    <div class="ctrls">${seg("ten", [[1, ["1 yr", "1 साल"]], [2, ["2 yr", "2 साल"]], [3, ["3 yr", "3 साल"]], [5, ["5 yr", "5 साल"]]])}${seg("who", [["g", U.gen], ["s", U.senior]])}${seg("type", [["all", U.allb], ["sfb", TYPEL.sfb], ["psb", TYPEL.psb], ["pvt", TYPEL.pvt]])}</div>
    <div class="tw"><table class="t"><thead><tr><th>${u("bank")}</th><th class="n">${u("rate")}</th></tr></thead><tbody>${rows.map((b, i) => `<tr class="${i ? "" : "top"}" style="cursor:pointer" onclick="go('#t-fd?r=${b.v.toFixed(2)}&n=${rt.ten}')"><td>${b.n}<span class="type ${b.t}">${T(TYPEL[b.t])}</span><div class="meta">${T(["Rates from ", "दरें "])}${b.d} · ${b.src}${b.sp ? " · ⭐ " + T(b.sp) : ""}</div></td><td class="rate">${pct(b.v)}</td></tr>`).join("")}</tbody></table></div>
    <p class="meta" style="margin-top:8px">${T(["Rate for a deposit of exactly the chosen term, below ₹3 crore. Kotak, Canara, Union Bank, Suryoday, Jana and Unity SFB will be added once their full tables are verified.", "चुनी गई अवधि की जमा पर दर, ₹3 करोड़ से कम। कोटक, केनरा, यूनियन बैंक, सूर्योदय, जना और यूनिटी SFB पूरी तालिका जाँचने के बाद जुड़ेंगे।"])}</p>
    <p class="meta" style="margin-top:10px">${u("tapbank")}</p><div class="callout">${u("dicgc")}</div></div>
   <div><div class="card"><h3>${u("small")}</h3><div class="meta">${T(["Set by the Ministry of Finance every quarter", "वित्त मंत्रालय हर तिमाही तय करता है"])}</div><span class="badge ok" style="margin-top:8px">${u("official")}</span>
    <div class="tw"><table class="t"><tbody>${smallRows.map(([n, r, d, tl]) => `<tr style="cursor:pointer" onclick="go('#t-${tl}')"><td><b style="font-weight:700">${n}</b><div class="meta">${T(d)}</div></td><td class="rate">${typeof r === "number" ? pct(r, r % 1 && (r * 10) % 1 ? 2 : 1) : r + "%"}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="card" style="margin-top:16px"><h3>${u("how_rates")}</h3><p style="margin-top:8px;font-size:14.5px">${u("how_rates_p")}</p></div></div>
  </div>
  <div class="two" style="margin-top:22px">
   <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>${T(["Savings account rates", "बचत खाता दरें"])}</h3><span class="badge ok">${u("samplebadge")}</span></div><div class="tw"><table class="t"><thead><tr><th>${u("bank")}</th><th class="n">${u("rate")}</th></tr></thead><tbody>${sb.map(b => `<tr><td>${b.n}</td><td class="n"><b>${pct(b.sb)}</b></td></tr>`).join("")}</tbody></table></div><p class="meta" style="margin-top:8px">${T(["For regular balances. Most big banks now pay 2.50%: an FD or sweep-in FD earns far more on spare money.", "सामान्य बैलेंस पर। ज़्यादातर बड़े बैंक अब 2.50% देते हैं: अतिरिक्त पैसे पर FD या स्वीप-इन FD कहीं ज़्यादा देती है।"])}</p><p style="margin-top:10px"><a href="#t-minbal" style="color:var(--teal);font-weight:700">${T(["Are you paying minimum-balance fines? →", "क्या आप मिनिमम बैलेंस जुर्माना भर रहे हैं? →"])}</a></p></div>
   <div class="card"><h3>${T(["Home loan rates", "होम लोन दरें"])}</h3><p style="margin-top:8px;font-size:14.5px">${T(["Most home loans are linked to RBI's repo rate, so your rate rises or falls with it. After the October 2026 hike, check what your bank has charged you since.", "ज़्यादातर होम लोन RBI रेपो रेट से जुड़े हैं, इसलिए आपकी दर भी उसके साथ बदलती है। अक्टूबर 2026 की बढ़ोतरी के बाद देखें कि बैंक ने क्या लगाया।"])}</p><p style="margin-top:12px"><a class="btn" href="#t-repo">${T(["See your EMI change", "अपनी EMI का बदलाव देखें"])}</a></p><p class="meta" style="margin-top:12px">${T(["A bank-by-bank home loan table comes once each bank's starting rates are verified.", "बैंक-वार होम लोन तालिका हर बैंक की शुरुआती दरें जाँचने के बाद आएगी।"])}</p></div>
  </div>
  <div class="grid" style="margin-top:22px">${["splitter", "fd", "tds", "f15"].map(id => toolCard(TOOL[id])).join("")}</div></div>`;
};
PAGES.rates.after = () => document.querySelectorAll(".seg[data-k] button").forEach(b => b.onclick = () => { const k = b.parentElement.dataset.k; rt[k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; route(true); });

/* ---------- learn ---------- */
PAGES.learn = () => `<div class="wrap page">${crumbs([[null, U.m_learn]])}<h1 class="pt">${u("learn_h")}</h1><p class="lead">${u("learn_lead")}</p>
  <div class="catblock samjho"><h2>📘 Money Samjho <small>${T(["one money topic a day, in plain words", "रोज़ एक पैसे का विषय, आसान भाषा में"])}</small></h2>${pubSlot("kind=samjho&limit=30", ["The first Money Samjho explainers arrive soon.", "पहले मनी समझो जल्द आ रहे हैं।"])}</div>
  ${Object.entries(TOPICS).map(([k, tp]) => { const gs = GUIDES.filter(g => g.tp === k); return gs.length ? `<div class="catblock"><h2>${tp.ic} ${T(tp.n)}</h2><div class="grid">${gs.map(guideCard).join("")}</div></div>` : ""; }).join("")}
  <div class="catblock"><h2>🏛️ ${T(["Government schemes", "सरकारी योजनाएँ"])}</h2><div class="grid"><a class="nw" href="#schemes"><b>${u("schemes_h")}</b><p>${u("schemes_lead")}</p></a><a class="nw" href="#glossary"><b>${u("gl_h")}</b><p>${u("gl_lead")}</p></a></div></div></div>`;
function guidePage(id) {
  const g = GUIDE[id]; if (!g) return notFound();
  const more = GUIDES.filter(x => x.tp === g.tp && x.id !== id).slice(0, 3);
  return `<div class="wrap page">${crumbs([["#learn", U.m_learn], ["#learn", TOPICS[g.tp].n], [null, g.t]])}<article class="prose"><h1 class="pt">${g.ic} ${T(g.t)}</h1><p class="lead">${T(g.s)}</p><p class="meta" style="margin-top:6px">${u("updated")}${g.upd ? T(g.upd) : AS_OF}</p><p class="meta byline">✍️ ${T(["By the Wisecrest editorial team · checked against official sources", "Wisecrest संपादकीय टीम · आधिकारिक स्रोतों से जाँचा गया"])} · <a href="#editorial">${T(["How we work", "हम कैसे काम करते हैं"])}</a></p>${T(g.b)}
  <div class="src">${u("src")}${g.src}. ${u("notadvice")}${g.upd ? T(g.upd) : AS_OF}.</div></article>
  ${g.tools.length ? `<h2 class="st">${T(["Work it out", "हिसाब लगाएँ"])}</h2><div class="grid">${g.tools.map(t => toolCard(TOOL[t])).join("")}</div>` : ""}
  ${more.length ? `<h2 class="st">${u("readmore")}</h2><div class="grid">${more.map(guideCard).join("")}</div>` : ""}</div>`;
}

/* ---------- schemes ---------- */
let sa = { age: 35, girl: false, taxpayer: true, biz: false, artisan: false, farmer: false };
PAGES.schemes = () => {
  const ck = (k, l) => `<label class="chip ${sa[k] ? "on" : ""}" style="cursor:pointer"><input type="checkbox" data-k="${k}" ${sa[k] ? "checked" : ""} style="display:none">${T(l)}</label>`;
  const el = SCHEMES.filter(s => s.f(sa)), no = SCHEMES.filter(s => !s.f(sa));
  const card = (s, ok) => `<div class="card" style="${ok ? "" : "opacity:.55"}"><div style="display:flex;justify-content:space-between;gap:10px"><h3 style="font-size:16px">${T(s.n)}</h3><span class="badge ${ok ? "ok" : ""}">${typeof s.r === "string" ? s.r : T(s.r)}</span></div><p class="meta" style="margin-top:4px">${u("who_l")}: ${T(s.who)}</p><p style="font-size:14px;margin-top:8px">${T(s.d)}</p>${s.tool ? `<p style="margin-top:8px"><a href="#t-${s.tool}" style="color:var(--teal);font-weight:700">${T(["Calculate →", "हिसाब लगाएँ →"])}</a></p>` : ""}</div>`;
  return `<div class="wrap page">${crumbs([["#learn", U.m_learn], [null, U.schemes_h]])}<h1 class="pt">${u("schemes_h")}</h1><p class="lead">${u("schemes_lead")}</p>
  <div class="card" style="margin-top:18px"><div class="field" style="max-width:220px"><label for="sage">${T(["Your age", "आपकी उम्र"])}</label><input id="sage" type="number" value="${sa.age}"></div>
  <div class="chips" id="sopts">${ck("girl", ["👧 I have a daughter under 10", "👧 10 साल से छोटी बेटी है"])}${ck("taxpayer", ["🧾 I pay income tax", "🧾 मैं आयकर भरता/भरती हूँ"])}${ck("biz", ["🏪 I run a small business", "🏪 छोटा व्यापार है"])}${ck("artisan", ["🛠️ I'm an artisan / craftsperson", "🛠️ मैं कारीगर हूँ"])}${ck("farmer", ["🌾 I'm a farmer with land", "🌾 मैं भूमिधारक किसान हूँ"])}</div></div>
  <h2 class="st">✅ ${u("elig")} (${el.length})</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${el.map(s => card(s, true)).join("")}</div>
  ${no.length ? `<h2 class="st">${u("notelig")}</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${no.map(s => card(s, false)).join("")}</div>` : ""}
  <p class="meta" style="margin-top:20px">${T(["Eligibility shown is a quick guide; each scheme has detailed conditions. Apply at a bank or post office.", "पात्रता सिर्फ़ त्वरित मार्गदर्शन है; हर योजना की विस्तृत शर्तें हैं। बैंक या डाकघर में आवेदन करें।"])}</p></div>`;
};
PAGES.schemes.after = () => { $("#sage").onchange = e => { sa.age = +e.target.value || 0; route(true); }; document.querySelectorAll("#sopts input").forEach(c => c.onchange = () => { sa[c.dataset.k] = c.checked; route(true); }); };

/* ---------- help ---------- */
PAGES.help = () => `<div class="wrap page">${crumbs([[null, U.m_help]])}<h1 class="pt">${u("help_h")}</h1><p class="lead">${u("help_lead")}</p>
  <a href="#g-fraud" class="callout warn" style="display:block;font-size:17px;font-weight:700">🚨 ${u("emerg")} →</a>
  <div class="grid">${TOOLS.filter(t => t.cat === "help").map(toolCard).join("")}${toolCard(TOOL.minbal)}${toolCard(TOOL.health)}</div>
  <h2 class="st">${T(["Guides", "गाइड"])}</h2><div class="grid">${GUIDES.filter(g => g.tp === "safe").concat([GUIDE.minbalance, GUIDE.f15guide, GUIDE.ais]).map(guideCard).join("")}</div>
  <h2 class="st">${u("dates")}</h2><div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;max-width:760px">${datesList()}</div></div>`;

/* ---------- news ---------- */
PAGES.news = () => `<div class="wrap page">${crumbs([[null, U.m_news]])}<h1 class="pt">${u("news_h")}</h1><p class="lead">${u("news_lead")}</p>
  <div class="two" style="margin-top:20px"><div style="display:flex;flex-direction:column;gap:12px">${NEWS.map(newsCard).join("")}</div>
  <div class="card" style="position:sticky;top:84px"><h3>${u("dates")}</h3><div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${datesList()}</div></div></div>${nlBlock()}</div>`;

/* ---------- personas ---------- */
const PTOOLS = k => PERSONAS[k].tools ? PERSONAS[k].tools.map(id => TOOL[id]) : TOOLS.filter(t => t.p.includes(k));
function personaPage(k) {
  const p = PERSONAS[k]; if (!p) return notFound();
  return `<div class="wrap page">${crumbs([[null, p.n]])}<h1 class="pt">${p.ic} ${T(["For you: ", "आपके लिए: "])}${T(p.n)}</h1><p class="lead">${T(p.d)}</p>
  <div class="chips">${Object.entries(PERSONAS).map(([kk, pp]) => `<a class="chip ${kk === k ? "on" : ""}" href="#for-${kk}">${pp.ic} ${T(pp.n)}</a>`).join("")}</div>
  <h2 class="st">${T(["Your tools", "आपके टूल"])}</h2><div class="grid">${PTOOLS(k).map(toolCard).join("")}</div>
  <h2 class="st">${T(["Worth reading", "पढ़ने लायक"])}</h2><div class="grid">${p.g.map(id => guideCard(GUIDE[id])).join("")}</div>
  ${["sen", "farmer", "women", "biz"].includes(k) ? `<p style="margin-top:20px"><a class="btn ghost" href="#schemes">🏛️ ${u("schemes_h")}</a></p>` : ""}</div>`;
}

/* ---------- glossary, A–Z, alerts, more ---------- */
PAGES.glossary = () => `<div class="wrap page">${crumbs([["#learn", U.m_learn], [null, U.gl_h]])}<h1 class="pt">${u("gl_h")}</h1><p class="lead">${u("gl_lead")}</p><dl class="gl prose">${GLOSSARY.map(g => `<dt>${g[0]}</dt><dd>${LANG === "hi" ? g[2] : g[1]}</dd>`).join("")}</dl></div>`;
PAGES.az = () => { const items = [...TOOLS.map(t => [T(t.n), "#t-" + t.id]), ...GUIDES.map(g => [T(g.t), "#g-" + g.id])].sort((a, b) => a[0].localeCompare(b[0], LANG === "hi" ? "hi" : "en"));
  return `<div class="wrap page">${crumbs([[null, U.az_h]])}<h1 class="pt">${u("az_h")}</h1><div class="az">${items.map(([l, h]) => `<a href="${h}">${l}</a>`).join("")}</div></div>`; };
PAGES.alerts = () => `<div class="wrap page">${crumbs([[null, U.alerts_h]])}<h1 class="pt">🔔 ${u("alerts_h")}</h1><p class="lead">${u("alerts_lead")}</p>
  <div class="card" style="margin-top:20px;max-width:640px"><form onsubmit="return subscribe(event,this)">
  ${[["fd8", ["A 1-year FD goes above a rate I choose", "1-साल FD मेरी चुनी दर से ऊपर जाए"]], ["repo", ["RBI changes the repo rate", "RBI रेपो रेट बदले"]], ["small", ["Small-savings rates change (PPF, SSY, SCSS)", "छोटी बचत दरें बदलें (PPF, SSY, SCSS)"]], ["tax", ["Tax deadlines (a week before)", "टैक्स की तारीख़ें (एक हफ़्ता पहले)"]], ["week", ["The weekly email", "साप्ताहिक ईमेल"]]].map(([k, l], i) => `<label style="display:flex;gap:10px;align-items:center;margin-top:${i ? 12 : 0}px;font-weight:600"><input type="checkbox" ${i > 0 ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--teal)"> ${T(l)}</label>`).join("")}
  <div class="field" style="margin-top:16px"><label>${T(["Alert me when a 1-year FD is above (%)", "जब 1-साल FD इससे ऊपर हो (%)"])}</label><input type="number" step="0.05" value="8"></div>
  <div class="field"><label>Email</label><input type="email" required placeholder="you@email.com"></div>
  <button class="btn" style="margin-top:16px">${u("nl_btn")}</button><p class="meta" style="margin-top:10px">${u("nl_small")}</p></form></div></div>`;
PAGES.more = () => `<div class="wrap page"><h1 class="pt">${u("more_h")}</h1><div class="grid">${[["gold", "🪙", ["Gold", "सोना"]], ["silver", "🥈", ["Silver", "चाँदी"]], ["crude", "🛢️", ["Crude oil", "कच्चा तेल"]], ["rupee", "💱", ["Rupee vs dollar", "रुपया बनाम डॉलर"]], ["updates", "📰", ["Updates", "अपडेट"]], ["interest", "🏦", ["Interest rates & RBI", "ब्याज दरें और RBI"]], ["calendar", "🗓️", ["Money calendar", "पैसे का कैलेंडर"]], ["calculate", "🧮", U.m_calc], ["rates", "📈", U.m_rates], ["learn", "📚", U.m_learn], ["help", "🤝", U.m_help], ["news", "📰", U.m_news], ["schemes", "🏛️", ["Government schemes", "सरकारी योजनाएँ"]], ["alerts", "🔔", U.alerts_h], ["glossary", "📖", U.gl_h], ["az", "🔤", ["A–Z index", "A–Z सूची"]], ["about", "ℹ️", ["About", "हमारे बारे में"]], ["privacy", "🔒", ["Privacy", "गोपनीयता"]], ["contact", "✉️", ["Contact", "संपर्क"]]].map(([h, i, l]) => `<a class="tool" href="#${h}"><div class="ic">${i}</div><b>${T(l)}</b></a>`).join("")}</div>
  <h2 class="st">${u("iam")}</h2><div class="chips">${Object.entries(PERSONAS).map(([k, p]) => `<a class="chip" href="#for-${k}">${p.ic} ${T(p.n)}</a>`).join("")}</div></div>`;

/* ---------- legal & about (English with Hindi summary) ---------- */
const LEGAL = {
 about: [["About Wisecrest", "हमारे बारे में"], `<p>Wisecrest is a free, independent website that helps people in India make sense of their money: tax, savings, loans, bank charges and their rights as customers.</p><p><b>What makes us different:</b> we don't sell loans, credit cards or insurance, we don't pass your details to anyone, and we never ask for your phone number. The site is free and carries no ads right now. If ads are ever added, they will never decide what a calculator shows or the order of a rate table.</p><p><b>Who writes it:</b> the Wisecrest editorial team, a small independent team with backgrounds in finance and accounting. Every page names its sources and the date it was last checked, and a person reviews rate changes and new rules before they go live. Read <a href="#editorial" style="color:var(--teal);font-weight:700">how we work</a>.</p><p>Every calculator runs in your browser. What you type is not sent to us.</p>`, ["Wisecrest मुफ़्त और स्वतंत्र वेबसाइट है। हम लोन, कार्ड या बीमा नहीं बेचते, आपकी जानकारी किसी को नहीं देते और कभी फ़ोन नंबर नहीं माँगते। आय सिर्फ़ विज्ञापन से, जो कभी तय नहीं करते कि कैलकुलेटर क्या दिखाए।"]],
 editorial: [["How we work", "हम कैसे काम करते हैं"], `<ul><li><b>Sources first.</b> Every rule and rate comes from an official source: RBI, the Income Tax Department, the Ministry of Finance, PFRDA, IRDAI, SEBI, or the bank's own website. Sources are named on each page.</li><li><b>Dated.</b> Every guide and rate shows when it was last checked.</li><li><b>Human-checked.</b> Rate changes and new rules are checked by a person before they go live.</li><li><b>No recommendations of specific shares, funds or policies.</b> We explain how things work and show data neutrally.</li><li><b>Corrections.</b> Spot a mistake? Email info@wisecrest.in. We fix confirmed errors quickly and note the date.</li></ul>`, ["हर नियम और दर आधिकारिक स्रोत से, तारीख़ के साथ, इंसान द्वारा जाँची हुई। हम किसी ख़ास शेयर, फ़ंड या पॉलिसी की सिफ़ारिश नहीं करते। ग़लती दिखे तो info@wisecrest.in पर लिखें।"]],
 privacy: [["Privacy notice", "गोपनीयता नीति"], `<p><i>Last updated ${AS_OF}.</i> This notice explains what personal data Wisecrest handles, in line with India's Digital Personal Data Protection Act 2023 and Rules 2025.</p><h3>What we don't collect</h3><p>No accounts, no phone numbers. Calculator inputs stay in your browser and are never sent to us (the only exception is a question you choose to type into the Ask Wisecrest chat, see below).</p><h3>What we do collect</h3><ul><li><b>Newsletter and alerts:</b> your email address and which alerts you chose, only if you subscribe. Stored by our email provider Kit (ConvertKit LLC) as our processor. Unsubscribe any time with one click; we then delete your address.</li><li><b>Ask Wisecrest chat:</b> if you use the chat, the question you type is sent to our server and then to Google Gemini (or, if Gemini is busy, Cloudflare Workers AI) to pick the right calculator or guide from Wisecrest's own pages. Before sending, your browser removes anything that looks like a PAN, Aadhaar, phone, email, card or account number. We do not store questions or answers. We use Google's free Gemini service, and Google may keep and use questions sent to it to improve its products (see Google's Gemini API terms), so please don't type personal details into the chat.</li><li><b>Analytics:</b> privacy-friendly, cookie-free page counts (Cloudflare Web Analytics). No individual profiles.</li><li><b>Advertising:</b> Google AdSense may use cookies to show and measure ads, only with your consent where required. You can change your choice any time via "Cookie settings" in the footer.</li><li><b>Your device:</b> we store your language choice and recently used tools in your browser's local storage. Clearing your browser removes them.</li></ul><h3>Your rights</h3><p>You can ask to access, correct or erase your data, or withdraw consent, by emailing info@wisecrest.in. We reply within 30 days. If you're not satisfied, you may complain to the Data Protection Board of India.</p><h3>Contact</h3><p>info@wisecrest.in</p>`, ["हम फ़ोन नंबर या खाते नहीं लेते; कैलकुलेटर में लिखा आपके ब्राउज़र में रहता है; Ask Wisecrest चैट में लिखा सवाल जवाब के लिए Cloudflare Workers AI को भेजा जाता है, सेव नहीं होता। सब्सक्राइब करने पर ही ईमेल रखते हैं (Kit के ज़रिए), एक क्लिक में हटा सकते हैं। अपने डेटा के अधिकारों के लिए info@wisecrest.in पर लिखें।"]],
 terms: [["Terms of use", "उपयोग की शर्तें"], `<ul><li>Wisecrest is provided free, for information and education.</li><li>We work hard to keep everything accurate, but rules and rates change. Always confirm with the bank, insurer or official source before acting.</li><li>Calculator results are estimates based on the inputs and assumptions shown.</li><li>We aren't liable for decisions made using the site.</li><li>Content is © Wisecrest. You may link to any page and quote short extracts with credit.</li><li>These terms are governed by the laws of India.</li></ul>`, ["Wisecrest मुफ़्त है, जानकारी और शिक्षा के लिए। नियम और दरें बदलती हैं; कोई भी क़दम उठाने से पहले बैंक या आधिकारिक स्रोत से पुष्टि करें।"]],
 disclaimer: [["Disclaimer", "अस्वीकरण"], `<p>Wisecrest provides general information and calculators only. It is <b>not</b> financial, tax, legal or investment advice, and Wisecrest is not registered with SEBI as an investment adviser or research analyst, with IRDAI as an insurance intermediary, or with RBI.</p><p>Bank rates are taken from each bank's own website and may change without notice; the bank's own rate on the day you invest applies. Past returns don't guarantee future returns. Consider speaking to a SEBI-registered adviser or a chartered accountant for personal advice.</p>`, ["यह सामान्य जानकारी है, वित्तीय, टैक्स, क़ानूनी या निवेश सलाह नहीं। Wisecrest SEBI, IRDAI या RBI में पंजीकृत नहीं है। निवेश के दिन बैंक की अपनी दर लागू होगी।"]],
 contact: [["Contact", "संपर्क"], `<p>Email <b>info@wisecrest.in</b> for corrections, feedback or data requests. We read everything and usually reply within a few days.</p><p>We can't give personal financial advice or look at your bank account. For a problem with a bank, use our <a href="#t-complaint" style="color:var(--teal);font-weight:700">complaint letter tool</a>.</p>`, ["सुधार, सुझाव या डेटा अनुरोध के लिए info@wisecrest.in पर लिखें। हम निजी वित्तीय सलाह नहीं दे सकते।"]]
};
function legalPage(k) { const [t, b, h] = LEGAL[k]; return `<div class="wrap page">${crumbs([[null, t]])}<article class="prose"><h1 class="pt">${T(t)}</h1>${LANG === "hi" ? `<div class="callout">${h[0]}</div><p class="meta" style="margin-top:10px">पूरा पाठ अंग्रेज़ी में:</p>` : ""}${b}</article></div>`; }
function notFound() { return `<div class="wrap page nf"><h1 class="pt">${u("notfound")}</h1><p class="lead"><a href="#home" style="color:var(--teal)">← ${u("home")}</a></p></div>`; }

Object.assign(PAGES, PULSE_PAGES, UPD_PAGES);

/* ================= router ================= */
function route(keepScroll) {
  const [path, query] = currentKey().split("?"); const qs = new URLSearchParams(query || "");
  if (path === "search") { history.replaceState(null, "", "/"); route(); openOverlay(); return; }
  closeOverlay(); renderShell();
  let html, after;
  if (path.startsWith("t-")) { html = toolPage(path.slice(2), qs); after = () => toolAfter(path.slice(2)); }
  else if (path.startsWith("g-")) html = guidePage(path.slice(2));
  else if (path.startsWith("for-")) html = personaPage(path.slice(4));
  else if (path.startsWith("city-")) { html = cityPage(path.slice(5)); after = () => { bindCharts && bindCharts(); revealAll && revealAll(); }; }
  else if (path.startsWith("u-")) { html = updatePage(path.slice(2)); after = updateAfter; }
  else if (LEGAL[path]) html = legalPage(path);
  else if (PAGES[path]) { html = PAGES[path](); after = PAGES[path].after; }
  else html = notFound();
  const prev = LAST_PATH; LAST_PATH = path;
  const swap = () => {
    app.innerHTML = html; setTheme(path); after && after(); fillPubSlots();
    linkify(document); setMeta(path);
    if (!keepScroll) window.scrollTo(0, 0);
    flowIn(path, prev);
  };
  smoothSwap(swap, path, prev, keepScroll);
}
/* ---------- smooth flow between sections ---------- */
let LAST_PATH = null, LAST_TAP = null;
const MKT = ["gold", "silver", "crude", "rupee", "interest"];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
document.addEventListener("pointerdown", e => { LAST_TAP = [e.clientX, e.clientY]; }, true);
function heroEl(k) { return app.querySelector(".qgrid > *"); }
function smoothSwap(swap, path, prev, keepScroll) {
  if (!document.startViewTransition || calm() || prev === null || prev === path || keepScroll) { swap(); return; }
  // the tile you tap grows into the page's main price card (and back again)
  if (prev === "home" && MKT.includes(path)) { const t = app.querySelector(".tile.t-" + path); if (t) t.style.viewTransitionName = "mkt-hero"; }
  if (MKT.includes(prev) && path === "home") { const h = heroEl(prev); if (h) h.style.viewTransitionName = "mkt-hero"; }
  sweep(path);
  const vt = document.startViewTransition(() => {
    swap();
    if (prev === "home" && MKT.includes(path)) { const h = heroEl(path); if (h) h.style.viewTransitionName = "mkt-hero"; }
    if (MKT.includes(prev) && path === "home") { const t = app.querySelector(".tile.t-" + prev); if (t) t.style.viewTransitionName = "mkt-hero"; }
  });
  vt.finished.finally(() => app.querySelectorAll("[style*='view-transition-name']").forEach(e => e.style.viewTransitionName = ""));
}
function sweep(path) {
  const t = THEME_OF[path] || "neo";
  if (calm() || document.body.dataset.theme === t) return;
  const d = document.createElement("div"); d.className = "sweep sw-" + t;
  const [x, y] = LAST_TAP || [innerWidth / 2, 120];
  d.style.setProperty("--x", x + "px"); d.style.setProperty("--y", y + "px");
  document.body.appendChild(d); setTimeout(() => d.remove(), 1300);
}
function flowIn() {
  if (calm()) return;
  app.classList.remove("flow"); void app.offsetWidth; app.classList.add("flow");
  clearTimeout(flowIn.t); flowIn.t = setTimeout(() => app.classList.remove("flow"), 1400);
}
function setLang(l) { LANG = l; document.body.classList.toggle("hi", l === "hi"); document.documentElement.lang = l; document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === l)); store.set("lang", l); buildIndex(); renderTicker(); route(true); cookieBar(); }

/* ================= cookie consent ================= */
function cookieBar() {
  let el = $("#cookie"); const c = store.get("consent", null);
  if (c !== null) { el && el.remove(); return; }
  if (!el) { el = document.createElement("div"); el.id = "cookie"; el.className = "cookie"; el.setAttribute("data-nosnippet", ""); document.body.appendChild(el); }
  el.innerHTML = `<div>🍪 ${u("cookie")} <a href="#privacy" style="color:var(--teal);font-weight:700">${T(["Privacy", "गोपनीयता"])}</a></div><div class="row"><button class="btn ghost" data-c="0">${u("reject")}</button><button class="btn ghost" data-c="1">${u("accept")}</button></div>`;
  el.querySelectorAll("button").forEach(b => b.onclick = () => { store.set("consent", b.dataset.c === "1"); el.remove(); window.dispatchEvent(new CustomEvent("wc-consent", { detail: b.dataset.c === "1" })); });
}

/* ================= init ================= */
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
$("#openSearch").onclick = openOverlay;
$("#ovl").addEventListener("click", e => { if (e.target.id === "ovl") closeOverlay(); });
bindSearch($("#oq"), $("#ores"), closeOverlay);
document.addEventListener("keydown", e => { if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openOverlay(); } if (e.key === "Escape") closeOverlay(); });
document.addEventListener("click", e => { const a = e.target.closest("a[data-search]"); if (a) { e.preventDefault(); openOverlay(); } if (!e.target.closest(".search")) { const r = $("#hres"); if (r) r.style.display = "none"; } });
window.addEventListener("popstate", () => route());
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h && /^[a-z]/i.test(h)) go("#" + h, true); });
// internal links change the page without a reload
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]"); if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.search !== undefined) return;
  const h = a.getAttribute("href");
  if (h.startsWith("#") && h.length > 1) { e.preventDefault(); go(h); return; }
  if (h.startsWith("/") && !h.startsWith("//") && !/^\/(api|admin|data|_q|assets)\//.test(h) && !/\.[a-z0-9]{2,5}$/i.test(h.split("?")[0])) { e.preventDefault(); go(h); }
});
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && (n.matches('a[href^="#"]') ? linkify(n.parentNode) : linkify(n))))).observe(document.body, { childList: true, subtree: true });
FX.init();
setLang(store.get("lang", "en"));
loadPulse(); setInterval(loadPulse, 10 * 60 * 1000);
