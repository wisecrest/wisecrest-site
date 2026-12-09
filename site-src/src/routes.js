/* ================= clean URLs (SEO) =================
   Pages keep their short internal keys ("gold", "t-fd", "g-upi", "for-sal", "u-<id>").
   The browser and Google see real paths ("/gold-rate-today", "/calculators/fd-calculator"). */
const ROUTE_FIXED = {
  home: "/", gold: "/gold-rate-today", silver: "/silver-rate-today", crude: "/crude-oil-price", rupee: "/rupee-dollar-rate",
  interest: "/interest-rates-rbi", calendar: "/money-calendar", updates: "/updates", calculate: "/calculators", learn: "/learn",
  rates: "/fd-rates", schemes: "/government-schemes", help: "/help", news: "/news", glossary: "/glossary", az: "/a-z",
  alerts: "/alerts", more: "/more", about: "/about", editorial: "/how-we-work", privacy: "/privacy", terms: "/terms",
  disclaimer: "/disclaimer", contact: "/contact", subscribed: "/subscribed", search: "/search"
};
const ROUTE_TOOL = {
  regime: "old-vs-new-tax-regime-calculator", incometax: "income-tax-calculator", inhand: "in-hand-salary-calculator", hra: "hra-exemption-calculator",
  tds: "tds-on-fd-interest-calculator", capgain: "capital-gains-tax-calculator", advtax: "advance-tax-calculator", gratuity: "gratuity-calculator",
  leave: "leave-encashment-calculator", itr: "which-itr-form", f15: "form-15g-or-15h", fd: "fd-calculator", splitter: "dicgc-fd-splitter",
  rd: "rd-calculator", ppf: "ppf-calculator", ssy: "sukanya-samriddhi-calculator", scss: "scss-calculator", mis: "post-office-mis-calculator",
  nsc: "nsc-calculator", kvp: "kvp-calculator", epf: "epf-calculator", nps: "nps-calculator", sip: "sip-calculator", stepup: "step-up-sip-calculator",
  lumpsum: "lumpsum-calculator", swp: "swp-calculator", goal: "goal-planner", child: "child-education-planner", retire: "retirement-calculator",
  inflation: "inflation-calculator", homeemi: "home-loan-emi-calculator", repo: "repo-rate-emi-calculator", prepay: "home-loan-prepayment-calculator",
  transfer: "balance-transfer-calculator", eligibility: "home-loan-eligibility-calculator", carloan: "car-loan-emi-calculator",
  personal: "personal-loan-emi-calculator", eduloan: "education-loan-emi-calculator", goldloan: "gold-loan-calculator", rentbuy: "rent-vs-buy-calculator",
  mindue: "credit-card-minimum-due-calculator", ccinterest: "credit-card-interest-calculator", rewards: "credit-card-rewards-calculator",
  term: "term-insurance-calculator", health: "health-insurance-room-rent-calculator", gst: "gst-calculator", presumptive: "presumptive-tax-calculator",
  breakeven: "break-even-calculator", minbal: "minimum-balance-penalty-calculator", savings: "savings-account-interest-calculator",
  budget: "monthly-budget-planner", emergency: "emergency-fund-calculator", hike: "salary-hike-calculator", gold: "gold-jewellery-price-calculator",
  lakh: "lakh-crore-converter", complaint: "rbi-ombudsman-complaint-letter"
};
const ROUTE_GUIDE = {
  dicgc: "is-my-money-safe-if-bank-fails", minbalance: "minimum-balance-charges-rules", upi: "upi-safety-rules", fraud: "lost-money-to-fraud",
  ombudsman: "rbi-ombudsman-complaint", cibil: "cibil-score-explained", repoloan: "repo-rate-hike-home-loan", cardtrap: "credit-card-minimum-due-trap",
  healthins: "health-insurance-terms", terminsurance: "term-insurance-explained", mf: "mutual-funds-sip-basics", fdvsppf: "fd-vs-ppf-vs-debt-fund",
  npsrules: "new-nps-exit-rules", newact: "new-income-tax-act-2025", ais: "form-16-26as-ais", f15guide: "form-15g-15h-guide", hra8: "hra-50-percent-cities", fed: "us-fed-rate-decision-december-2026-india"
};
const ROUTE_PERSONA = { sal: "salaried", sen: "senior-citizens", biz: "small-business", first: "first-job", home: "home-buyers", women: "women", farmer: "farmers" };
const _inv = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const R_FIX = _inv(ROUTE_FIXED), R_TOOL = _inv(ROUTE_TOOL), R_GUIDE = _inv(ROUTE_GUIDE), R_PER = _inv(ROUTE_PERSONA);

/* "t-fd?r=7" -> "/calculators/fd-calculator?r=7" */
function keyToPath(key) {
  key = String(key || "home").replace(/^#/, "") || "home";
  const [k, q] = key.split("?"); const qs = q ? "?" + q : "";
  let p;
  if (ROUTE_FIXED[k]) p = ROUTE_FIXED[k];
  else if (k.startsWith("t-")) p = "/calculators/" + (ROUTE_TOOL[k.slice(2)] || k.slice(2));
  else if (k.startsWith("g-")) p = "/learn/" + (ROUTE_GUIDE[k.slice(2)] || k.slice(2));
  else if (k.startsWith("for-")) p = "/for/" + (ROUTE_PERSONA[k.slice(4)] || k.slice(4));
  else if (k.startsWith("u-")) p = "/updates/" + encodeURIComponent(k.slice(2));
  else if (k.startsWith("city-")) p = "/gold-rate-today/" + k.slice(5);
  else p = "/" + k;
  return p + qs;
}
/* "/calculators/fd-calculator" -> "t-fd" */
function pathToKey(pathname) {
  let p = decodeURIComponent(pathname || "/").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/";
  if (R_FIX[p]) return R_FIX[p];
  const c = p.match(/^\/gold-rate-today\/([a-z-]+)$/); if (c) return "city-" + c[1];
  const m = p.match(/^\/(calculators|learn|for|updates)\/(.+)$/);
  if (m) {
    const [, sec, s] = m;
    if (sec === "calculators") return "t-" + (R_TOOL[s] || s);
    if (sec === "learn") return "g-" + (R_GUIDE[s] || s);
    if (sec === "for") return "for-" + (R_PER[s] || s);
    return "u-" + s;
  }
  return "404:" + p;
}
/* current page key incl. query, e.g. "t-fd?r=7" */
function currentKey() { const q = location.search.slice(1); return pathToKey(location.pathname) + (q ? "?" + q : ""); }
function go(href, replace) {
  const path = href.startsWith("#") ? keyToPath(href) : href;
  if (path === location.pathname + location.search) { route(); return; }
  history[replace ? "replaceState" : "pushState"](null, "", path); route();
}
/* turn every "#key" link into its real path so links are crawlable */
function linkify(root) {
  (root || document).querySelectorAll('a[href^="#"]').forEach(a => { const h = a.getAttribute("href"); if (h.length > 1) a.setAttribute("href", keyToPath(h)); });
}
/* old shared links like wisecrest.in/#t-fd keep working */
(function legacyHash() {
  const h = location.hash.slice(1);
  if (h && /^[a-z]/i.test(h) && location.pathname === "/") history.replaceState(null, "", keyToPath(h));
})();

/* ================= per-page title, description, canonical, social cards ================= */
const SITE = "https://wisecrest.in";
const META = {
  home: ["Gold Rate Today, Silver, Crude Oil, Rupee & RBI Rates | Wisecrest", "Gold and silver rate today, crude oil, rupee vs dollar and RBI rates – what changed, why, and what it means for you. Plus 50+ free Indian money calculators."],
  gold: ["Gold Rate Today in India: Price, Trend & News | Wisecrest", "Gold rate today in India with the latest price move, the trend, the news behind it and what it means for jewellery buyers, gold loans and savers."],
  silver: ["Silver Rate Today in India: Price, Trend & News | Wisecrest", "Silver rate today in India – the latest price, the trend, the news moving it and what it means for buyers and investors. Plain English, no tips."],
  crude: ["Crude Oil Price Today (Brent) & India Impact | Wisecrest", "Brent crude oil price today, the latest move and why it matters for petrol, diesel, inflation and the rupee in India."],
  rupee: ["Rupee vs Dollar Today (USD to INR) | Wisecrest", "Rupee vs dollar rate today, plus the euro, pound and dirham – what moved the rupee and what it means for imports, travel and money sent home."],
  interest: ["RBI Repo Rate & Interest Rates Today | Wisecrest", "Current RBI repo rate, inflation and bond yields, and what each change means for your home loan EMI, FD rates and savings."],
  calendar: ["Money Calendar India: Tax Dates, RBI Policy & Deadlines | Wisecrest", "Upcoming money dates in India – advance tax, ITR, RBI policy meetings, GST and other deadlines in one simple calendar."],
  updates: ["Money News India in Plain English | Wisecrest Updates", "Short, plain-English updates on gold, silver, oil, the rupee, RBI and government money rules – what happened and what it means for you."],
  calculate: ["Free Indian Finance Calculators: Tax, EMI, FD, SIP, PPF | Wisecrest", "50+ free money calculators for India – income tax (old vs new regime), home loan EMI, FD, SIP, PPF, gratuity, HRA and more. No sign-up."],
  learn: ["Learn Money in Plain English: Guides & Money Samjho | Wisecrest", "Simple guides to banking, tax, loans, insurance and investing in India, plus Money Samjho – one money idea explained like you're new to it."],
  rates: ["FD Interest Rates Today: Bank & Post Office | Wisecrest", "Compare FD interest rates of major Indian banks, small savings scheme rates (PPF, SSY, SCSS) and savings account rates in one place."],
  schemes: ["Government Schemes in India: Who Can Apply | Wisecrest", "Simple guide to Indian government money schemes – savings, pension, insurance and farmer schemes – with who qualifies and how to apply."],
  glossary: ["Money Words Explained: Indian Finance Glossary | Wisecrest", "Plain-English meanings of Indian money words – repo rate, CIBIL, TDS, NAV, XIRR and more."],
  az: ["A–Z of Calculators and Guides | Wisecrest", "Every Wisecrest calculator and guide in one alphabetical list."],
  editorial: ["How We Work: Sources & Editorial Policy | Wisecrest", "How the Wisecrest editorial team checks facts, which official sources we use, and how we correct mistakes."]
};
function setMeta(key) {
  const k = key.split("?")[0]; let title, desc;
  if (META[k]) [title, desc] = META[k];
  else if (k.startsWith("t-") && typeof TOOL !== "undefined" && TOOL[k.slice(2)]) { const t = TOOL[k.slice(2)]; title = T(t.n).replace(/^./, c => c.toUpperCase()) + (/calculator|planner|converter/i.test(t.n[0]) ? "" : " calculator") + " – Free, India | Wisecrest"; desc = "Free " + T(t.n).replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()) + " for India: " + T(t.d).replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()).replace(/\.?$/, ".") + " Instant answer, no sign-up, in English and Hindi."; }
  else if (k.startsWith("g-") && typeof GUIDE !== "undefined" && GUIDE[k.slice(2)]) { const g = GUIDE[k.slice(2)]; title = T(g.t) + " | Wisecrest"; const s0 = T(g.s).trim(), p1 = [...app.querySelectorAll(".prose p:not(.meta), .prose li")].map(e => e.textContent.trim()).find(x => x.length > 40 && x !== s0); desc = s0.replace(/\.?$/, ". ") + (p1 || ""); }
  else if (k.startsWith("city-") && typeof CITY !== "undefined" && CITY[k.slice(5)]) { const c = CITY[k.slice(5)], r = (PULSE.cities.rows || []).find(x => x[0] === c[0]); title = `Gold Rate Today in ${c[0]}: 22K & 24K Price | Wisecrest`; desc = r ? `Gold rate in ${c[0]} on ${fmtDate(PULSE.cities.d)}: 24K ${inr(r[2])} and 22K ${inr(r[3])} per 10 grams${r[4] ? `, silver ${inr(r[4])} per kg` : ""}. Plus what you pay with GST and making charges.` : ""; }
  else if (k.startsWith("for-") && typeof PERSONAS !== "undefined" && PERSONAS[k.slice(4)]) { const p = PERSONAS[k.slice(4)]; title = `${T(p.n)}: Money Tools & Guides for India | Wisecrest`; desc = T(p.d); }
  if (!title) { const h = app.querySelector("h1"); title = (h ? h.textContent.trim() : "Wisecrest") + " | Wisecrest"; }
  if (!desc) { const l = app.querySelector(".lead, .prose p, p"); desc = l ? l.textContent.trim() : META.home[1]; }
  desc = desc.replace(/\s+/g, " "); if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, "") + "…";
  const bad = k.startsWith("404:") || ["search", "subscribed"].includes(k) || !!app.querySelector(".nf");
  const url = SITE + (bad ? location.pathname : keyToPath(k));
  document.title = title;
  const set = (sel, attr, name, val) => { let m = document.head.querySelector(sel); if (!m) { m = document.createElement(sel.startsWith("link") ? "link" : "meta"); m.setAttribute(attr, name); document.head.appendChild(m); } m.setAttribute(sel.startsWith("link") ? "href" : "content", val); };
  set('meta[name="description"]', "name", "description", desc);
  if (bad) { const c = document.head.querySelector('link[rel="canonical"]'); c && c.remove(); } else set('link[rel="canonical"]', "rel", "canonical", url);
  set('meta[property="og:title"]', "property", "og:title", title);
  set('meta[property="og:description"]', "property", "og:description", desc);
  set('meta[property="og:url"]', "property", "og:url", url);
  set('meta[name="robots"]', "name", "robots", bad ? "noindex, follow" : "index, follow, max-image-preview:large");
  if (!bad) setLD(key, title, desc, url); else { const s = document.getElementById("ld-page"); s && s.remove(); }
}

/* ================= structured data (JSON-LD) for each page ================= */
const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Wisecrest", url: SITE + "/", logo: SITE + "/icon-512.png" };
const TEAM = { "@type": "Organization", name: "Wisecrest editorial team", url: SITE + "/how-we-work" };
const isoDate = s => { const d = new Date(s); return isNaN(d) ? undefined : d.toISOString().slice(0, 10); };
function setLD(key, title, desc, url) {
  const k = key.split("?")[0], g = [];
  const cr = [...app.querySelectorAll(".crumbs a, .crumbs")].length ? app.querySelector(".crumbs") : null;
  if (cr) {
    const items = [...cr.querySelectorAll("a")].map(a => [a.textContent.trim(), new URL(a.getAttribute("href"), SITE).href]);
    const last = cr.textContent.split("›").pop().trim();
    items.push([last, url]);
    g.push({ "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) });
  }
  if (k.startsWith("t-") && typeof TOOL !== "undefined" && TOOL[k.slice(2)])
    g.push({ "@type": "WebApplication", name: T(TOOL[k.slice(2)].n), description: desc, url, applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: ["en-IN", "hi-IN"], offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, publisher: { "@id": ORG["@id"] } });
  else if (k.startsWith("g-")) g.push({ "@type": "Article", headline: title.replace(/ \| Wisecrest$/, ""), description: desc, url, mainEntityOfPage: url, dateModified: isoDate(AS_OF), author: TEAM, publisher: { "@id": ORG["@id"] }, image: SITE + "/og.png" });
  else g.push({ "@type": "WebPage", name: title, description: desc, url, isPartOf: { "@id": SITE + "/#site" }, publisher: { "@id": ORG["@id"] } });
  const faq = [...app.querySelectorAll(".faq details")];
  if (faq.length) g.push({ "@type": "FAQPage", mainEntity: faq.map(d => ({ "@type": "Question", name: d.querySelector("summary").textContent.trim(), acceptedAnswer: { "@type": "Answer", text: d.querySelector("p").textContent.trim() } })) });
  let s = document.getElementById("ld-page");
  if (!s) { s = document.createElement("script"); s.type = "application/ld+json"; s.id = "ld-page"; document.head.appendChild(s); }
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": g });
}
