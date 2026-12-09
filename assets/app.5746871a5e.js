/* ================= core helpers ================= */
let LANG = "en";
const T = x => x == null ? "" : (typeof x === "string" || typeof x === "number") ? String(x) : (LANG === "hi" ? (x[1] ?? x[0]) : x[0]);
const inr = (n, d = 0) => (n < 0 ? "−₹" : "₹") + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n, d = 2) => (+n).toFixed(d) + "%";
const num = (n, d = 0) => (+n).toLocaleString("en-IN", { maximumFractionDigits: d });
function words(n) {
  n = Math.round(Math.abs(n)); const hi = LANG === "hi"; const s = n < 0 ? "−" : "";
  const f = x => +x.toFixed(2);
  if (n >= 1e7) return s + "₹" + f(n / 1e7) + (hi ? " करोड़" : " crore");
  if (n >= 1e5) return s + "₹" + f(n / 1e5) + (hi ? " लाख" : " lakh");
  if (n >= 1e3) return s + "₹" + f(n / 1e3) + (hi ? " हज़ार" : " thousand");
  return s + "₹" + n;
}
const yrs = n => LANG === "hi" ? n + " साल" : n + (n == 1 ? " year" : " years");
const mos = n => LANG === "hi" ? n + " महीने" : n + (n == 1 ? " month" : " months");
function ymo(m) { m = Math.round(m); const y = Math.floor(m / 12), r = m % 12; const hi = LANG === "hi";
  return (y ? (hi ? y + " साल " : y + (y == 1 ? " year " : " years ")) : "") + (r ? (hi ? r + " महीने" : r + (r == 1 ? " month" : " months")) : "").trim(); }
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/* ================= finance maths ================= */
const emi = (P, annual, months) => { const r = annual / 1200; if (!r) return P / months; return P * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1); };
const fv = (P, annual, yrs, m = 1) => P * Math.pow(1 + annual / 100 / m, m * yrs);
const sipFV = (M, annual, months) => { const r = annual / 1200; if (!r) return M * months; return M * ((Math.pow(1 + r, months) - 1) / r) * (1 + r); };
const sipNeed = (target, annual, months) => { const r = annual / 1200; if (!r) return target / months; return target / (((Math.pow(1 + r, months) - 1) / r) * (1 + r)); };
function tenureFor(P, annual, E) { const r = annual / 1200; if (E <= P * r) return Infinity; return -Math.log(1 - r * P / E) / Math.log(1 + r); }
function outstanding(P, annual, months, paid) { const r = annual / 1200, E = emi(P, annual, months); return P * Math.pow(1 + r, paid) - E * ((Math.pow(1 + r, paid) - 1) / r); }

/* ================= Indian income tax (Tax Year 2026-27) =================
   New regime slabs unchanged: 0-4L nil … 24L+ 30%; rebate makes tax nil up to ₹12L taxable (with marginal relief).
   Old regime: 2.5L / 3L (60-79) / 5L (80+) exemption, 5-20-30, rebate up to ₹5L taxable.
   Surcharge 10/15/25/37% (new regime capped at 25%). Health & education cess 4%.          */
const NEW_SLABS = [[400000, 0], [800000, .05], [1200000, .10], [1600000, .15], [2000000, .20], [2400000, .25], [Infinity, .30]];
function slabTax(ti, slabs) { let tax = 0, prev = 0; for (const [lim, r] of slabs) { if (ti > prev) tax += (Math.min(ti, lim) - prev) * r; prev = lim; } return tax; }
function surcharge(ti, tax, regime) {
  let r = 0; if (ti > 5e7) r = regime === "new" ? .25 : .37; else if (ti > 2e7) r = .25; else if (ti > 1e7) r = .15; else if (ti > 5e6) r = .10;
  return tax * r;
}
function newRegimeTax(ti) {
  ti = Math.max(0, ti); let base = slabTax(ti, NEW_SLABS), rebate = 0;
  if (ti <= 1200000) { rebate = base; } else { const relief = Math.max(0, base - (ti - 1200000)); rebate = relief; }
  const afterRebate = base - rebate; const sc = surcharge(ti, afterRebate, "new"); const cess = (afterRebate + sc) * .04;
  return { base, rebate, sc, cess, total: afterRebate + sc + cess };
}
function oldRegimeTax(ti, age = "u60") {
  ti = Math.max(0, ti); const ex = age === "80" ? 500000 : age === "60" ? 300000 : 250000;
  const slabs = [[ex, 0], [500000, .05], [1000000, .20], [Infinity, .30]].filter((s, i) => i === 0 || s[0] > ex);
  let base = slabTax(ti, slabs), rebate = ti <= 500000 ? base : 0;
  const after = base - rebate; const sc = surcharge(ti, after, "old"); const cess = (after + sc) * .04;
  return { base, rebate, sc, cess, total: after + sc + cess };
}
function slabRate(ti) { // marginal new-regime slab rate for display
  for (const [lim, r] of NEW_SLABS) if (ti <= lim) return r; return .3;
}
const STD_NEW = 75000, STD_OLD = 50000;

/* ================= rates data ================= */
const AS_OF = "19 Nov 2026";
const SMALL = { // Govt small savings, Oct–Dec 2026 (Q3 FY 2026-27) – unchanged
  ppf: 7.1, ssy: 8.2, scss: 8.2, nsc: 7.7, kvp: 7.5, mis: 7.4, sb: 4.0, rd: 6.7, td1: 6.9, td2: 7.0, td3: 7.1, td5: 7.5, epf: 8.25
};
const REPO = { rate: 6.00, chg: +0.50, date: ["4 Dec 2026", "4 दिसंबर 2026"], next: "2027-02-05", at: "2027-02-05T10:00", nextL: ["3–5 Feb 2027", "3–5 फ़रवरी 2027"] };
/* Bank FD rates for deposits below ₹3 crore, read from each bank's own website on 19 Nov 2026.
   r = general, sr = senior citizen, for a deposit of exactly 1, 2, 3 and 5 years (the bank's bucket that contains that term).
   null = not published clearly on the page we checked, so not shown. */
const BANKS = [
  { n: "State Bank of India", s: "SBI", t: "psb", r: { 1: 6.25, 2: 6.40, 3: 6.30, 5: 6.05 }, sr: { 1: 6.75, 2: 6.90, 3: 6.80, 5: 7.05 }, d: "15 Dec 2025", sp: ["Amrit Vrishti 444 days: 6.45%", "अमृत वृष्टि 444 दिन: 6.45%"], sb: 2.50, src: "sbi.bank.in" },
  { n: "Punjab National Bank", s: "PNB", t: "psb", r: { 1: 6.25, 2: 6.30, 3: 6.30, 5: 6.35 }, sr: { 1: 6.75, 2: 6.80, 3: 6.80, 5: 6.85 }, d: "1 Jun 2026", sp: ["444 days: 6.60% (senior 7.10%)", "444 दिन: 6.60% (वरिष्ठ 7.10%)"], sb: 2.50, src: "pnb.bank.in" },
  { n: "Bank of Baroda", s: "BoB", t: "psb", r: { 1: 6.25, 2: 6.25, 3: 6.25, 5: 6.30 }, sr: { 1: 6.75, 2: 6.75, 3: 6.75, 5: 6.90 }, d: "12 Nov 2026", sp: null, sb: 2.50, src: "bankofbaroda.bank.in" },
  { n: "HDFC Bank", s: "HDFC", t: "pvt", r: { 1: 6.25, 2: 6.50, 3: 6.55, 5: null }, sr: { 1: 6.75, 2: 7.00, 3: 7.05, 5: null }, d: "4 Nov 2026", sp: null, sb: null, src: "hdfc.bank.in" },
  { n: "ICICI Bank", s: "ICICI", t: "pvt", r: { 1: 6.25, 2: 6.30, 3: 6.45, 5: 6.50 }, sr: { 1: 6.75, 2: 6.80, 3: 6.95, 5: 7.10 }, d: "19 Nov 2026", sp: null, sb: 2.50, src: "icici.bank.in" },
  { n: "Axis Bank", s: "Axis", t: "pvt", r: { 1: 6.25, 2: 6.60, 3: 6.60, 5: 6.60 }, sr: { 1: 6.75, 2: 7.10, 3: 7.10, 5: 7.35 }, d: "18 Nov 2026", sp: null, sb: 2.50, src: "axis.bank.in" },
  { n: "IDFC FIRST Bank", s: "IDFC FIRST", t: "pvt", r: { 1: 6.50, 2: 7.25, 3: 7.10, 5: 6.75 }, sr: { 1: 6.75, 2: 7.50, 3: 7.35, 5: 7.00 }, d: "Nov 2026", sp: null, sb: null, src: "idfcfirst.bank.in" },
  { n: "AU Small Finance Bank", s: "AU SFB", t: "sfb", r: { 1: 6.35, 2: 7.00, 3: 7.40, 5: 6.75 }, sr: { 1: 6.85, 2: 7.50, 3: 7.90, 5: 7.25 }, d: "Oct 2026", sp: ["30–36 months: 7.40% (senior 7.90%)", "30–36 महीने: 7.40% (वरिष्ठ 7.90%)"], sb: null, src: "au.bank.in" },
  { n: "Utkarsh Small Finance Bank", s: "Utkarsh SFB", t: "sfb", r: { 1: 6.00, 2: 7.50, 3: 7.25, 5: 7.00 }, sr: { 1: 6.40, 2: 7.90, 3: 7.65, 5: 7.40 }, d: "1 Nov 2026", sp: ["666 days: 8.10% (senior 8.50%)", "666 दिन: 8.10% (वरिष्ठ 8.50%)"], sb: null, src: "utkarsh.bank.in" }
];
const TYPEL = { sfb: ["Small finance", "स्मॉल फ़ाइनेंस"], psb: ["Public sector", "सरकारी"], pvt: ["Private", "प्राइवेट"] };
const METROS = ["Delhi", "Mumbai", "Kolkata", "Chennai", "Bengaluru", "Hyderabad", "Pune", "Ahmedabad"];

/* ================= tool catalogue =================
   in types: money | pct | num | sel | txt | area
   run(v) returns { bl, big, bw, rows:[[label,value]], verdict, bar:[[label,amount,colour]], table:{head,rows}, pre }   */
const CATS = {
  tax: { ic: "🧾", n: ["Tax", "टैक्स"], d: ["Income tax, HRA, TDS, capital gains", "आयकर, HRA, TDS, कैपिटल गेन"] },
  save: { ic: "🌱", n: ["Save & invest", "बचत और निवेश"], d: ["FD, PPF, SIP, NPS, schemes", "FD, PPF, SIP, NPS, योजनाएँ"] },
  loan: { ic: "🏠", n: ["Loans", "लोन"], d: ["EMI, prepayment, eligibility", "EMI, प्रीपेमेंट, पात्रता"] },
  card: { ic: "💳", n: ["Credit cards", "क्रेडिट कार्ड"], d: ["Interest, minimum due, rewards", "ब्याज, मिनिमम ड्यू, रिवॉर्ड"] },
  ins: { ic: "🛡️", n: ["Insurance", "बीमा"], d: ["Cover needed, claim maths", "कितना कवर, क्लेम का हिसाब"] },
  biz: { ic: "🏪", n: ["Business", "व्यापार"], d: ["GST, presumptive tax, break-even", "GST, अनुमानित टैक्स, ब्रेक-ईवन"] },
  day: { ic: "🧮", n: ["Everyday money", "रोज़ का हिसाब"], d: ["Budget, bank charges, gold", "बजट, बैंक चार्ज, सोना"] },
  help: { ic: "🤝", n: ["Help me", "मदद"], d: ["Complaints, forms, which ITR", "शिकायत, फ़ॉर्म, कौन सा ITR"] }
};
const YN = [["yes", ["Yes", "हाँ"]], ["no", ["No", "नहीं"]]];
const AGE = [["u60", ["Below 60", "60 से कम"]], ["60", ["60 to 79", "60 से 79"]], ["80", ["80 or above", "80 या ज़्यादा"]]];
const SLABS = [[0, "0%"], [5, "5%"], [10, "10%"], [15, "15%"], [20, "20%"], [25, "25%"], [30, "30%"]];
const L = (e, h) => [e, h];

const TOOLS = [
/* ---------------- TAX ---------------- */
{ id: "regime", cat: "tax", ic: "⚖️", n: L("Old vs new tax regime", "पुरानी बनाम नई टैक्स व्यवस्था"), d: L("See which one saves you more", "देखें किसमें ज़्यादा बचत"),
  k: "old new regime tax slab compare which better purani nayi vyavastha", p: ["sal", "first", "sen"], rel: ["inhand", "hra", "itr"],
  in: [
    { id: "sal", t: "money", l: L("Gross salary (yearly)", "कुल सैलरी (सालाना)"), v: 1500000 },
    { id: "oth", t: "money", l: L("Other income (interest, rent etc.)", "दूसरी आय (ब्याज, किराया आदि)"), v: 50000 },
    { id: "age", t: "sel", l: L("Your age", "आपकी उम्र"), o: AGE, v: "u60" },
    { id: "hra", t: "money", l: L("HRA exemption (old regime only)", "HRA छूट (सिर्फ़ पुरानी व्यवस्था)"), v: 120000, h: L("Use the HRA calculator if unsure", "पता न हो तो HRA कैलकुलेटर देखें") },
    { id: "c80", t: "money", l: L("80C investments (PPF, ELSS, EPF, LIC…)", "80C निवेश (PPF, ELSS, EPF, LIC…)"), v: 150000 },
    { id: "d80", t: "money", l: L("Health insurance premium (80D)", "हेल्थ इंश्योरेंस प्रीमियम (80D)"), v: 25000 },
    { id: "hl", t: "money", l: L("Home loan interest (self-occupied)", "होम लोन ब्याज (अपना घर)"), v: 0 },
    { id: "nps", t: "money", l: L("Own NPS contribution (extra ₹50k)", "अपना NPS योगदान (अतिरिक्त ₹50 हज़ार)"), v: 0 },
    { id: "enps", t: "money", l: L("Employer's NPS contribution", "नियोक्ता का NPS योगदान"), v: 0 },
    { id: "pt", t: "money", l: L("Professional tax paid", "प्रोफ़ेशनल टैक्स"), v: 2400 }
  ],
  run(v) {
    const sd = n => Math.min(v.sal, n);
    const newTI = Math.max(0, v.sal - sd(STD_NEW) - v.enps + v.oth);
    const oldDed = sd(STD_OLD) + v.pt + v.hra + v.enps + Math.min(v.c80, 150000) + Math.min(v.d80, 100000) + Math.min(v.hl, 200000) + Math.min(v.nps, 50000);
    const oldTI = Math.max(0, v.sal + v.oth - oldDed);
    const n = newRegimeTax(newTI).total, o = oldRegimeTax(oldTI, v.age).total, best = n <= o ? "new" : "old", diff = Math.abs(n - o);
    // break-even deductions for old regime
    let lo = 0, hi = v.sal + v.oth; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (oldRegimeTax(Math.max(0, v.sal + v.oth - m), v.age).total > n) lo = m; else hi = m; }
    return {
      bl: L("Better for you", "आपके लिए बेहतर"), big: best === "new" ? T(["New regime", "नई व्यवस्था"]) : T(["Old regime", "पुरानी व्यवस्था"]),
      bw: diff < 1 ? T(["Both cost the same", "दोनों बराबर"]) : T([`Saves you ${inr(diff)} a year (${inr(diff / 12)} a month)`, `सालाना ${inr(diff)} बचत (${inr(diff / 12)} महीना)`]),
      rows: [[L("Tax: new regime", "टैक्स: नई व्यवस्था"), inr(n)], [L("Tax: old regime", "टैक्स: पुरानी व्यवस्था"), inr(o)],
        [L("Taxable income (new)", "टैक्स योग्य आय (नई)"), inr(newTI)], [L("Taxable income (old)", "टैक्स योग्य आय (पुरानी)"), inr(oldTI)]],
      verdict: lo >= (v.sal + v.oth) * .98 ? T(["At this income the old regime can't beat the new one, whatever you claim.", "इस आय पर पुरानी व्यवस्था नई से बेहतर नहीं हो सकती, चाहे जितनी छूट लें।"]) : T([`The old regime only wins if your total deductions are above about ${inr(Math.ceil(lo / 1000) * 1000)}. Yours are ${inr(oldDed)}.`, `पुरानी व्यवस्था तभी फ़ायदेमंद है जब कुल छूट लगभग ${inr(Math.ceil(lo / 1000) * 1000)} से ज़्यादा हो। आपकी छूट ${inr(oldDed)} है।`]),
      bar: [[L("New", "नई"), n, "#ffb547"], [L("Old", "पुरानी"), o, "#ff7b7b"]]
    };
  },
  how: L("New regime: salary minus ₹75,000 standard deduction (and employer NPS). Income up to ₹12 lakh taxable pays no tax thanks to the rebate, with marginal relief just above it. Old regime: ₹50,000 standard deduction plus HRA, 80C (max ₹1.5 lakh), 80D, home loan interest (max ₹2 lakh) and NPS (max ₹50,000). Slabs, rebate, surcharge and 4% cess applied for Tax Year 2026-27.",
    "नई व्यवस्था: सैलरी से ₹75,000 स्टैंडर्ड डिडक्शन (और नियोक्ता NPS) घटाएँ। ₹12 लाख तक टैक्स योग्य आय पर रिबेट से टैक्स शून्य, उसके ठीक ऊपर मार्जिनल रिलीफ़। पुरानी व्यवस्था: ₹50,000 स्टैंडर्ड डिडक्शन + HRA, 80C (अधिकतम ₹1.5 लाख), 80D, होम लोन ब्याज (अधिकतम ₹2 लाख), NPS (अधिकतम ₹50,000)। टैक्स ईयर 2026-27 के स्लैब, रिबेट, सरचार्ज और 4% सेस लगाए गए हैं।") },

{ id: "incometax", cat: "tax", ic: "🧾", n: L("Income tax calculator", "आयकर कैलकुलेटर"), d: L("Your tax for Tax Year 2026-27", "टैक्स ईयर 2026-27 का टैक्स"),
  k: "income tax calculator 2026 slab kitna tax", p: ["sal", "biz", "sen", "first"], rel: ["regime", "advtax", "itr"],
  in: [
    { id: "inc", t: "money", l: L("Total income (yearly)", "कुल आय (सालाना)"), v: 1800000 },
    { id: "sal", t: "sel", l: L("Is most of it salary or pension?", "क्या ज़्यादातर सैलरी/पेंशन है?"), o: YN, v: "yes" },
    { id: "age", t: "sel", l: L("Your age", "आपकी उम्र"), o: AGE, v: "u60" },
    { id: "ded", t: "money", l: L("Deductions you'd claim in old regime", "पुरानी व्यवस्था में छूट"), v: 150000, h: L("80C, 80D, HRA, home loan etc. Not needed for the new regime.", "80C, 80D, HRA, होम लोन आदि। नई व्यवस्था में ज़रूरी नहीं।") }
  ],
  run(v) {
    const sdN = v.sal === "yes" ? Math.min(v.inc, STD_NEW) : 0, sdO = v.sal === "yes" ? Math.min(v.inc, STD_OLD) : 0;
    const nTI = Math.max(0, v.inc - sdN), oTI = Math.max(0, v.inc - sdO - v.ded);
    const N = newRegimeTax(nTI), O = oldRegimeTax(oTI, v.age);
    return { bl: L("Tax under new regime (default)", "नई व्यवस्था में टैक्स (डिफ़ॉल्ट)"), big: inr(N.total), bw: T([`${inr(N.total / 12)} a month · effective rate ${pct(v.inc ? N.total / v.inc * 100 : 0, 1)}`, `${inr(N.total / 12)} महीना · प्रभावी दर ${pct(v.inc ? N.total / v.inc * 100 : 0, 1)}`]),
      rows: [[L("Tax before rebate", "रिबेट से पहले टैक्स"), inr(N.base)], [L("Rebate / marginal relief", "रिबेट / मार्जिनल रिलीफ़"), "−" + inr(N.rebate)],
        [L("Surcharge + 4% cess", "सरचार्ज + 4% सेस"), inr(N.sc + N.cess)], [L("Old regime would be", "पुरानी व्यवस्था में"), inr(O.total)]],
      verdict: N.total <= O.total ? T(["✅ New regime is cheaper for you.", "✅ आपके लिए नई व्यवस्था सस्ती है।"]) : T([`💡 Old regime saves ${inr(O.total < N.total ? N.total - O.total : 0)}. You must choose it when filing.`, `💡 पुरानी व्यवस्था ${inr(N.total - O.total)} बचाती है। फ़ाइलिंग के समय इसे चुनना होगा।`]) };
  },
  how: L("New regime slabs for Tax Year 2026-27: up to ₹4 lakh nil, ₹4–8 lakh 5%, ₹8–12 lakh 10%, ₹12–16 lakh 15%, ₹16–20 lakh 20%, ₹20–24 lakh 25%, above ₹24 lakh 30%. A rebate makes tax nil if taxable income is up to ₹12 lakh. Salaried people also get a ₹75,000 standard deduction, so up to ₹12.75 lakh salary is tax-free.",
    "टैक्स ईयर 2026-27 के नई व्यवस्था स्लैब: ₹4 लाख तक शून्य, ₹4–8 लाख 5%, ₹8–12 लाख 10%, ₹12–16 लाख 15%, ₹16–20 लाख 20%, ₹20–24 लाख 25%, ₹24 लाख से ऊपर 30%। ₹12 लाख तक टैक्स योग्य आय पर रिबेट से टैक्स शून्य। नौकरीपेशा को ₹75,000 स्टैंडर्ड डिडक्शन भी, यानी ₹12.75 लाख तक सैलरी टैक्स-फ़्री।") },

{ id: "inhand", cat: "tax", ic: "💰", n: L("In-hand salary (CTC to take-home)", "इन-हैंड सैलरी (CTC से)"), d: L("What actually reaches your bank", "असल में बैंक में कितना आएगा"),
  k: "in hand salary ctc take home monthly salary kitni", p: ["sal", "first"], rel: ["regime", "hike", "epf"],
  in: [
    { id: "ctc", t: "money", l: L("CTC (yearly)", "CTC (सालाना)"), v: 1200000 },
    { id: "bp", t: "pct", l: L("Basic pay as % of CTC", "CTC में बेसिक %"), v: 50, h: L("New labour codes push basic to at least 50% of pay", "नए लेबर कोड में बेसिक कम से कम 50%") },
    { id: "pfc", t: "sel", l: L("PF calculated on", "PF किस पर"), o: [["full", ["Full basic", "पूरा बेसिक"]], ["cap", ["Capped at ₹15,000/month", "₹15,000/महीना सीमा"]], ["none", ["No PF", "PF नहीं"]]], v: "full" },
    { id: "gr", t: "sel", l: L("Gratuity included in CTC?", "क्या CTC में ग्रेच्युटी शामिल है?"), o: YN, v: "yes" },
    { id: "pt", t: "money", l: L("Professional tax (yearly)", "प्रोफ़ेशनल टैक्स (सालाना)"), v: 2400 }
  ],
  run(v) {
    const basic = v.ctc * v.bp / 100, pfBase = v.pfc === "none" ? 0 : v.pfc === "cap" ? Math.min(basic, 180000) : basic;
    const empPF = pfBase * .12, grat = v.gr === "yes" ? basic * .0481 : 0, gross = v.ctc - empPF - grat, eePF = pfBase * .12;
    const tax = newRegimeTax(gross - Math.min(gross, STD_NEW)).total, net = gross - eePF - v.pt - tax;
    return { bl: L("In-hand every month", "हर महीने हाथ में"), big: inr(net / 12), bw: words(net) + T([" a year", " सालाना"]),
      rows: [[L("Gross salary", "ग्रॉस सैलरी"), inr(gross)], [L("Your PF (12%)", "आपका PF (12%)"), inr(eePF)], [L("Income tax (new regime)", "आयकर (नई व्यवस्था)"), inr(tax)], [L("Professional tax", "प्रोफ़ेशनल टैक्स"), inr(v.pt)]],
      bar: [[L("Take-home", "हाथ में"), net, "#ffffff"], [L("PF (yours + employer)", "PF (आपका + नियोक्ता)"), eePF + empPF, "#ffb547"], [L("Tax", "टैक्स"), tax + v.pt, "#ff7b7b"], [L("Gratuity", "ग्रेच्युटी"), grat, "#9fd8ff"]],
      verdict: T([`PF isn't lost: ${inr(eePF + empPF)} a year goes into your EPF account and earns ${SMALL.epf}%.`, `PF बर्बाद नहीं होता: सालाना ${inr(eePF + empPF)} आपके EPF खाते में जाता है और ${SMALL.epf}% कमाता है।`]) };
  },
  how: L("Employer PF (12% of basic) and gratuity (4.81% of basic) are part of CTC but not paid monthly. From gross salary we take your own 12% PF, professional tax and income tax under the new regime (₹75,000 standard deduction).",
    "नियोक्ता PF (बेसिक का 12%) और ग्रेच्युटी (बेसिक का 4.81%) CTC में होते हैं पर हर महीने नहीं मिलते। ग्रॉस सैलरी से आपका 12% PF, प्रोफ़ेशनल टैक्स और नई व्यवस्था का आयकर (₹75,000 स्टैंडर्ड डिडक्शन) घटाया गया है।") },

{ id: "hra", cat: "tax", ic: "🏘️", n: L("HRA exemption", "HRA छूट"), d: L("Tax-free part of your rent allowance", "किराया भत्ते का टैक्स-फ़्री हिस्सा"),
  k: "hra house rent allowance exemption rent receipt kiraya", p: ["sal", "first"], rel: ["regime", "rentbuy", "inhand"],
  in: [
    { id: "b", t: "money", l: L("Basic + DA (monthly)", "बेसिक + DA (मासिक)"), v: 50000 },
    { id: "h", t: "money", l: L("HRA received (monthly)", "मिलने वाला HRA (मासिक)"), v: 20000 },
    { id: "r", t: "money", l: L("Rent you pay (monthly)", "आपका किराया (मासिक)"), v: 22000 },
    { id: "c", t: "sel", l: L("City", "शहर"), o: [["m", ["Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune, Ahmedabad", "दिल्ली, मुंबई, कोलकाता, चेन्नई, बेंगलुरु, हैदराबाद, पुणे, अहमदाबाद"]], ["o", ["Any other city", "कोई और शहर"]]], v: "m" }
  ],
  run(v) {
    const a = v.h * 12, b = Math.max(0, (v.r - .1 * v.b) * 12), c = (v.c === "m" ? .5 : .4) * v.b * 12, ex = Math.min(a, b, c);
    const which = ex === a ? L("HRA received", "मिला HRA") : ex === b ? L("Rent minus 10% of salary", "किराया − 10% सैलरी") : L(v.c === "m" ? "50% of salary" : "40% of salary", v.c === "m" ? "सैलरी का 50%" : "सैलरी का 40%");
    return { bl: L("Tax-free HRA (yearly)", "टैक्स-फ़्री HRA (सालाना)"), big: inr(ex), bw: T([`Taxable HRA: ${inr(a - ex)} · limited by "${T(which)}"`, `टैक्स योग्य HRA: ${inr(a - ex)} · सीमा: "${T(which)}"`]),
      rows: [[L("HRA received", "मिला HRA"), inr(a)], [L("Rent − 10% of salary", "किराया − 10% सैलरी"), inr(b)], [L(v.c === "m" ? "50% of salary" : "40% of salary", v.c === "m" ? "सैलरी का 50%" : "सैलरी का 40%"), inr(c)], [L("Exempt (lowest of three)", "छूट (तीनों में सबसे कम)"), inr(ex)]],
      verdict: T(["Only in the old regime. The new regime gives no HRA exemption. If rent is above ₹1 lakh a year, your employer needs the landlord's PAN.", "सिर्फ़ पुरानी व्यवस्था में। नई व्यवस्था में HRA छूट नहीं। सालाना किराया ₹1 लाख से ज़्यादा हो तो मकान मालिक का PAN देना होगा।"]) };
  },
  how: L("Exemption is the lowest of: actual HRA, rent paid minus 10% of basic + DA, and 50% of basic + DA in the 8 cities listed (Bengaluru, Hyderabad, Pune and Ahmedabad were added from 1 April 2026) or 40% elsewhere.",
    "छूट इन तीनों में सबसे कम होती है: असल HRA, किराया − बेसिक+DA का 10%, और 8 शहरों में बेसिक+DA का 50% (1 अप्रैल 2026 से बेंगलुरु, हैदराबाद, पुणे, अहमदाबाद जुड़े) या बाकी जगह 40%।") },

{ id: "tds", cat: "tax", ic: "🏦", n: L("TDS on FD interest", "FD ब्याज पर TDS"), d: L("Will the bank cut tax? How much?", "क्या बैंक टैक्स काटेगा? कितना?"),
  k: "tds fd interest bank tax cut 15g 15h", p: ["sen", "sal"], rel: ["f15", "fd", "scss"],
  in: [
    { id: "i", t: "money", l: L("FD interest from this bank (yearly)", "इस बैंक से FD ब्याज (सालाना)"), v: 75000 },
    { id: "s", t: "sel", l: L("Are you 60 or older?", "क्या आप 60 या ज़्यादा उम्र के हैं?"), o: YN, v: "no" },
    { id: "pan", t: "sel", l: L("PAN given to bank?", "बैंक को PAN दिया?"), o: YN, v: "yes" },
    { id: "f", t: "sel", l: L("Submitted Form 15G/15H?", "फ़ॉर्म 15G/15H जमा किया?"), o: YN, v: "no" }
  ],
  run(v) {
    const lim = v.s === "yes" ? 100000 : 50000, rate = v.pan === "yes" ? .10 : .20, applies = v.i > lim && v.f === "no", tds = applies ? v.i * rate : 0;
    return { bl: L("TDS the bank will deduct", "बैंक कितना TDS काटेगा"), big: inr(tds), bw: applies ? T([`${rate * 100}% of your interest`, `ब्याज का ${rate * 100}%`]) : T(["No TDS", "कोई TDS नहीं"]),
      rows: [[L("Threshold for you", "आपकी सीमा"), inr(lim)], [L("Your interest", "आपका ब्याज"), inr(v.i)], [L("TDS rate", "TDS दर"), applies ? rate * 100 + "%" : "—"], [L("You receive", "आपको मिलेगा"), inr(v.i - tds)]],
      verdict: T(["TDS is not your final tax. All FD interest is added to your income. If your tax is lower than the TDS, claim a refund in your ITR. If higher, pay the difference.", "TDS आपका अंतिम टैक्स नहीं। पूरा FD ब्याज आपकी आय में जुड़ता है। टैक्स TDS से कम हो तो ITR में रिफ़ंड लें, ज़्यादा हो तो बाकी भरें।"]) };
  },
  how: L("Banks deduct 10% TDS when interest from one bank in a year crosses ₹50,000 (₹1 lakh for senior citizens). Without PAN it is 20%. Form 15G (below 60) or 15H (60+) stops TDS if your total tax is nil.",
    "एक बैंक से साल में ब्याज ₹50,000 (वरिष्ठ नागरिक ₹1 लाख) से ज़्यादा हो तो 10% TDS कटता है। PAN न हो तो 20%। कुल टैक्स शून्य हो तो फ़ॉर्म 15G (60 से कम) या 15H (60+) से TDS रुकता है।") },

{ id: "capgain", cat: "tax", ic: "📈", n: L("Capital gains tax", "कैपिटल गेन टैक्स"), d: L("Shares, mutual funds, property, gold", "शेयर, म्यूचुअल फ़ंड, प्रॉपर्टी, सोना"),
  k: "capital gains ltcg stcg shares mutual fund property gold tax", p: ["sal", "biz"], rel: ["incometax", "advtax", "lumpsum"],
  in: [
    { id: "a", t: "sel", l: L("What did you sell?", "आपने क्या बेचा?"), o: [["eq", ["Listed shares / equity mutual funds", "लिस्टेड शेयर / इक्विटी म्यूचुअल फ़ंड"]], ["debt", ["Debt mutual fund (bought after 1 Apr 2023)", "डेट म्यूचुअल फ़ंड (1 अप्रैल 2023 के बाद ख़रीदा)"]], ["prop", ["Property / land", "प्रॉपर्टी / ज़मीन"]], ["gold", ["Gold, unlisted shares, other", "सोना, अनलिस्टेड शेयर, अन्य"]]], v: "eq" },
    { id: "m", t: "num", l: L("How long did you hold it? (months)", "कितने महीने रखा?"), v: 18 },
    { id: "g", t: "money", l: L("Profit (sale price − purchase cost)", "मुनाफ़ा (बिक्री − ख़रीद)"), v: 300000 },
    { id: "u", t: "money", l: L("Equity long-term gains already this year", "इस साल पहले के इक्विटी लॉन्ग-टर्म गेन"), v: 0 },
    { id: "sl", t: "sel", l: L("Your income tax slab", "आपका टैक्स स्लैब"), o: SLABS, v: 20 }
  ],
  run(v) {
    let lt, rate, ex = 0, label;
    if (v.a === "eq") { lt = v.m > 12; rate = lt ? .125 : .20; if (lt) ex = Math.max(0, 125000 - v.u); }
    else if (v.a === "debt") { lt = false; rate = v.sl / 100; }
    else { lt = v.m > 24; rate = lt ? .125 : v.sl / 100; }
    const taxable = Math.max(0, v.g - ex), tax = taxable * rate * 1.04;
    label = v.a === "debt" ? T(["Taxed at your slab (no long-term benefit)", "आपके स्लैब पर (लॉन्ग-टर्म लाभ नहीं)"]) : lt ? T(["Long-term", "लॉन्ग-टर्म"]) : T(["Short-term", "शॉर्ट-टर्म"]);
    return { bl: L("Tax on this gain", "इस मुनाफ़े पर टैक्स"), big: inr(tax), bw: label + " · " + pct(rate * 100, 1) + T([" + 4% cess", " + 4% सेस"]),
      rows: [[L("Profit", "मुनाफ़ा"), inr(v.g)], [L("Tax-free allowance used", "टैक्स-फ़्री सीमा"), inr(Math.min(ex, v.g))], [L("Taxable gain", "टैक्स योग्य मुनाफ़ा"), inr(taxable)], [L("You keep", "आपके पास"), inr(v.g - tax)]],
      verdict: v.a === "eq" && !lt && v.m >= 9 ? T([`⏳ Holding ${13 - v.m} more month(s) would make this long-term: 12.5% instead of 20%, plus ₹1.25 lakh tax-free.`, `⏳ ${13 - v.m} महीने और रखते तो लॉन्ग-टर्म होता: 20% की जगह 12.5% और ₹1.25 लाख टैक्स-फ़्री।`]) :
        v.a === "prop" && lt ? T(["Property bought before 23 July 2024: you may choose 20% with indexation instead, if lower. Reinvesting in a house (Sec 54) or bonds (54EC) can save the tax.", "23 जुलाई 2024 से पहले ख़रीदी प्रॉपर्टी: कम हो तो इंडेक्सेशन के साथ 20% चुन सकते हैं। घर (54) या बॉन्ड (54EC) में दोबारा निवेश से टैक्स बच सकता है।"]) : "" };
  },
  how: L("Listed equity: held over 12 months is long-term, taxed 12.5% above ₹1.25 lakh a year; otherwise 20%. Debt funds bought after 1 April 2023: always your slab rate. Property, gold and others: over 24 months is long-term at 12.5% (no indexation); otherwise slab rate. 4% cess added. Surcharge not included.",
    "लिस्टेड इक्विटी: 12 महीने से ज़्यादा = लॉन्ग-टर्म, सालाना ₹1.25 लाख से ऊपर 12.5%; वरना 20%। 1 अप्रैल 2023 के बाद ख़रीदे डेट फ़ंड: हमेशा स्लैब दर। प्रॉपर्टी, सोना आदि: 24 महीने से ज़्यादा = लॉन्ग-टर्म 12.5% (बिना इंडेक्सेशन); वरना स्लैब दर। 4% सेस जोड़ा गया। सरचार्ज शामिल नहीं।") },

{ id: "advtax", cat: "tax", ic: "📅", n: L("Advance tax", "एडवांस टैक्स"), d: L("Instalments and due dates", "किस्तें और तारीख़ें"),
  k: "advance tax installment due date 15 june september december march", p: ["biz", "sen"], rel: ["incometax", "capgain", "presumptive"],
  in: [
    { id: "t", t: "money", l: L("Total tax for the year", "साल का कुल टैक्स"), v: 120000 },
    { id: "d", t: "money", l: L("TDS already deducted", "पहले से कटा TDS"), v: 30000 },
    { id: "p", t: "sel", l: L("Using presumptive scheme (44AD/44ADA)?", "क्या अनुमानित योजना (44AD/44ADA) है?"), o: YN, v: "no" }
  ],
  run(v) {
    const due = Math.max(0, v.t - v.d), need = due >= 10000;
    const sched = v.p === "yes" ? [["15 Mar 2027", 1]] : [["15 Jun 2026", .15], ["15 Sep 2026", .45], ["15 Dec 2026", .75], ["15 Mar 2027", 1]];
    let prev = 0; const rows = sched.map(([d, f]) => { const amt = due * f - prev; prev = due * f; return [d, Math.round(f * 100) + "%", inr(amt)]; });
    return { bl: L("Advance tax to pay", "भरना है एडवांस टैक्स"), big: need ? inr(due) : inr(0), bw: need ? T(["Pay in instalments by these dates", "इन तारीख़ों तक किस्तों में"]) : T(["Not needed: below ₹10,000 after TDS", "ज़रूरी नहीं: TDS के बाद ₹10,000 से कम"]),
      table: need ? { head: [L("Due by", "तारीख़"), L("Cumulative", "कुल"), L("Pay", "भरें")], rows } : null,
      verdict: T(["Senior citizens (60+) with no business income don't need to pay advance tax. Late payment attracts 1% a month interest.", "60+ वरिष्ठ नागरिक जिनकी व्यापार आय नहीं है, उन्हें एडवांस टैक्स नहीं भरना। देर होने पर 1% मासिक ब्याज।"]) };
  },
  how: L("If tax due after TDS is ₹10,000 or more, pay 15% by 15 June, 45% by 15 September, 75% by 15 December and 100% by 15 March. Presumptive-scheme taxpayers can pay everything by 15 March.",
    "TDS के बाद टैक्स ₹10,000 या ज़्यादा हो तो 15 जून तक 15%, 15 सितंबर तक 45%, 15 दिसंबर तक 75% और 15 मार्च तक 100% भरें। अनुमानित योजना वाले 15 मार्च तक पूरा भर सकते हैं।") },

{ id: "gratuity", cat: "tax", ic: "🎁", n: L("Gratuity", "ग्रेच्युटी"), d: L("What you get when you leave", "नौकरी छोड़ने पर कितना"),
  k: "gratuity calculation leaving job 5 years", p: ["sal"], rel: ["leave", "epf", "inhand"],
  in: [
    { id: "b", t: "money", l: L("Last basic + DA (monthly)", "आख़िरी बेसिक + DA (मासिक)"), v: 60000 },
    { id: "y", t: "num", l: L("Years worked", "कितने साल काम किया"), v: 8 },
    { id: "m", t: "num", l: L("Extra months", "अतिरिक्त महीने"), v: 7 },
    { id: "c", t: "sel", l: L("Employer covered by Gratuity Act?", "क्या नियोक्ता ग्रेच्युटी एक्ट में है?"), o: YN, v: "yes" }
  ],
  run(v) {
    const yrsC = v.c === "yes" ? v.y + (v.m >= 6 ? 1 : 0) : v.y, g = v.c === "yes" ? 15 / 26 * v.b * yrsC : 15 / 30 * v.b * yrsC, ex = Math.min(g, 2000000);
    return { bl: L("Gratuity", "ग्रेच्युटी"), big: inr(g), bw: words(g),
      rows: [[L("Years counted", "गिने गए साल"), yrsC], [L("Formula", "फ़ॉर्मूला"), v.c === "yes" ? "15/26 × salary × years" : "15/30 × salary × years"], [L("Tax-free", "टैक्स-फ़्री"), inr(ex)], [L("Taxable", "टैक्स योग्य"), inr(g - ex)]],
      verdict: T(["Usually needs 5 years of service (fixed-term staff under the new labour codes: 1 year). Tax-free up to ₹20 lakh in total for private employees.", "आम तौर पर 5 साल की सेवा ज़रूरी (नए लेबर कोड में फ़िक्स्ड-टर्म कर्मचारी: 1 साल)। प्राइवेट कर्मचारियों के लिए कुल ₹20 लाख तक टैक्स-फ़्री।"]) };
  },
  how: L("Covered employers: 15 days' salary for every year (6+ months rounds up), using 26 working days a month. Not covered: 15/30 of average salary per completed year.",
    "एक्ट में शामिल नियोक्ता: हर साल के 15 दिन का वेतन (6+ महीने = पूरा साल), महीने के 26 कार्य दिवस मानकर। शामिल नहीं: पूरे साल पर औसत वेतन का 15/30।") },

{ id: "leave", cat: "tax", ic: "🌴", n: L("Leave encashment", "लीव एनकैशमेंट"), d: L("Value of unused leave", "बची छुट्टियों का पैसा"),
  k: "leave encashment earned leave money", p: ["sal"], rel: ["gratuity", "inhand"],
  in: [{ id: "b", t: "money", l: L("Basic + DA (monthly)", "बेसिक + DA (मासिक)"), v: 60000 }, { id: "d", t: "num", l: L("Leave days to encash", "कितने दिन की छुट्टी"), v: 90 }],
  run(v) { const a = v.b / 30 * v.d; return { bl: L("Leave encashment", "लीव एनकैशमेंट"), big: inr(a), bw: words(a),
    rows: [[L("Per day", "प्रतिदिन"), inr(v.b / 30)], [L("Days", "दिन"), v.d]], verdict: T(["On retirement or resignation, private employees get up to ₹25 lakh tax-free (other limits also apply). Encashment while still in the job is fully taxable.", "रिटायरमेंट या इस्तीफ़े पर प्राइवेट कर्मचारियों को ₹25 लाख तक टैक्स-फ़्री (अन्य सीमाएँ भी)। नौकरी में रहते एनकैशमेंट पूरा टैक्स योग्य है।"]) }; },
  how: L("Monthly basic + DA ÷ 30 × days. Many employers use 26 or 30 days; check your HR policy.", "मासिक बेसिक + DA ÷ 30 × दिन। कई नियोक्ता 26 या 30 दिन मानते हैं; अपनी HR नीति देखें।") },

{ id: "itr", cat: "help", ic: "🗂️", n: L("Which ITR form?", "कौन सा ITR फ़ॉर्म?"), d: L("Answer 5 questions, get your form and due date", "5 सवाल, आपका फ़ॉर्म और तारीख़"),
  k: "itr form which itr kaise bhare return filing itr1 itr2 itr3 itr4 sahaj sugam", p: ["sal", "biz", "sen", "first"], rel: ["incometax", "regime", "tds"],
  in: [
    { id: "biz", t: "sel", l: L("Do you have business or freelance income?", "क्या व्यापार या फ़्रीलांस आय है?"), o: [["no", ["No", "नहीं"]], ["pres", ["Yes, using presumptive scheme (44AD/44ADA)", "हाँ, अनुमानित योजना (44AD/44ADA)"]], ["reg", ["Yes, with regular books", "हाँ, पूरा हिसाब-किताब"]]], v: "no" },
    { id: "cg", t: "sel", l: L("Sold shares, funds or property?", "शेयर, फ़ंड या प्रॉपर्टी बेची?"), o: [["no", ["No", "नहीं"]], ["small", ["Only listed equity LTCG up to ₹1.25 lakh", "सिर्फ़ ₹1.25 लाख तक इक्विटी LTCG"]], ["yes", ["Yes, more than that", "हाँ, उससे ज़्यादा"]]], v: "no" },
    { id: "inc", t: "sel", l: L("Total income above ₹50 lakh?", "कुल आय ₹50 लाख से ज़्यादा?"), o: YN, v: "no" },
    { id: "hp", t: "sel", l: L("More than two houses?", "दो से ज़्यादा मकान?"), o: YN, v: "no" },
    { id: "fa", t: "sel", l: L("Foreign income/assets, or a company director, or unlisted shares?", "विदेशी आय/संपत्ति, कंपनी डायरेक्टर या अनलिस्टेड शेयर?"), o: YN, v: "no" }
  ],
  run(v) {
    const complex = v.inc === "yes" || v.hp === "yes" || v.fa === "yes" || v.cg === "yes";
    let f, due;
    if (v.biz === "reg") { f = "ITR-3"; due = "31 Aug"; }
    else if (v.biz === "pres") { f = complex ? "ITR-3" : "ITR-4 (Sugam)"; due = "31 Aug"; }
    else { f = complex ? "ITR-2" : "ITR-1 (Sahaj)"; due = "31 Jul"; }
    return { bl: L("Your form", "आपका फ़ॉर्म"), big: f, bw: T([`Due date: ${due} (if no tax audit)`, `अंतिम तारीख़: ${due === "31 Jul" ? "31 जुलाई" : "31 अगस्त"} (ऑडिट न हो तो)`]),
      rows: [[L("Belated return by", "देर से रिटर्न"), T(["31 December", "31 दिसंबर"])], [L("Revised return by", "संशोधित रिटर्न"), T(["31 March", "31 मार्च"])], [L("Audit cases", "ऑडिट मामले"), T(["31 October", "31 अक्टूबर"])], [L("Late fee", "लेट फ़ीस"), T(["₹1,000 (income ≤ ₹5L) or ₹5,000", "₹1,000 (आय ≤ ₹5 लाख) या ₹5,000"])]],
      verdict: T(["Before filing: download AIS and Form 26AS from the e-filing portal and check every interest, dividend and TDS entry matches.", "फ़ाइल करने से पहले: ई-फ़ाइलिंग पोर्टल से AIS और फ़ॉर्म 26AS डाउनलोड करें और हर ब्याज, डिविडेंड और TDS मिलाएँ।"]) };
  },
  how: L("For income earned in FY 2025-26 (filed in 2026). ITR-1/ITR-2 are due 31 July; ITR-3/ITR-4 without audit 31 August (from Budget 2026). New forms under the Income-tax Act 2025 come for Tax Year 2026-27, filed in 2027.",
    "वित्त वर्ष 2025-26 की आय (2026 में फ़ाइल) के लिए। ITR-1/ITR-2: 31 जुलाई; बिना ऑडिट ITR-3/ITR-4: 31 अगस्त (बजट 2026 से)। आयकर अधिनियम 2025 के नए फ़ॉर्म टैक्स ईयर 2026-27 के लिए 2027 में आएँगे।") },

{ id: "f15", cat: "help", ic: "📄", n: L("Form 15G or 15H?", "फ़ॉर्म 15G या 15H?"), d: L("Stop TDS on interest, if you're eligible", "पात्र हों तो ब्याज पर TDS रोकें"),
  k: "15g 15h form tds stop senior citizen", p: ["sen", "first"], rel: ["tds", "scss", "fd"],
  in: [
    { id: "age", t: "num", l: L("Your age", "आपकी उम्र"), v: 64 },
    { id: "inc", t: "money", l: L("Total estimated income this year (incl. interest)", "इस साल अनुमानित कुल आय (ब्याज सहित)"), v: 900000 },
    { id: "i", t: "money", l: L("Of which, interest", "इसमें ब्याज"), v: 400000 }
  ],
  run(v) {
    const sen = v.age >= 60, tax = newRegimeTax(v.inc).total, ok = tax === 0, form = sen ? "15H" : "15G", extra = !sen && v.i > 400000 && false;
    const g = !sen && v.inc > 400000;
    return { bl: L("You can submit", "आप जमा कर सकते हैं"), big: ok && !g ? "Form " + form : T(["Not eligible", "पात्र नहीं"]),
      bw: ok && !g ? T(["Your estimated tax is nil, so you can ask the bank not to deduct TDS.", "आपका अनुमानित टैक्स शून्य है, इसलिए बैंक से TDS न काटने को कह सकते हैं।"]) : T(["Your total income is taxable, so a false declaration would be an offence. Let TDS be deducted and settle in your ITR.", "आपकी कुल आय टैक्स योग्य है; ग़लत घोषणा अपराध है। TDS कटने दें और ITR में हिसाब करें।"]),
      rows: [[L("Estimated tax (new regime)", "अनुमानित टैक्स (नई व्यवस्था)"), inr(tax)], [L("Form for your age", "आपकी उम्र का फ़ॉर्म"), form]],
      verdict: T(["Submit at the start of each financial year (April) to every bank where you hold FDs. Most banks accept it online through net banking.", "हर वित्त वर्ष की शुरुआत (अप्रैल) में हर उस बैंक में जमा करें जहाँ FD है। ज़्यादातर बैंक नेट बैंकिंग से ऑनलाइन लेते हैं।"]) };
  },
  how: L("Form 15H (60+): allowed if the tax on your estimated total income is nil after rebate. Form 15G (below 60): tax must be nil and total income should not exceed the basic exemption limit. Checked here with the new regime.",
    "फ़ॉर्म 15H (60+): अनुमानित कुल आय पर रिबेट के बाद टैक्स शून्य हो। फ़ॉर्म 15G (60 से कम): टैक्स शून्य हो और कुल आय मूल छूट सीमा से ज़्यादा न हो। यहाँ नई व्यवस्था से जाँचा गया।") },

/* ---------------- SAVE & INVEST ---------------- */
{ id: "fd", cat: "save", ic: "🏦", n: L("FD calculator (real return)", "FD कैलकुलेटर (असली रिटर्न)"), d: L("Maturity, tax and return after inflation", "मैच्योरिटी, टैक्स, महँगाई के बाद रिटर्न"),
  k: "fd fixed deposit calculator interest maturity byaj real return", p: ["sen", "sal", "first"], rel: ["tds", "rd", "splitter"], go: "rates",
  in: [
    { id: "P", t: "money", l: L("Amount", "रकम"), v: 500000 },
    { id: "r", t: "pct", l: L("Interest rate (% a year)", "ब्याज दर (% सालाना)"), v: 7.25 },
    { id: "n", t: "num", l: L("Years", "साल"), v: 3 },
    { id: "sl", t: "sel", l: L("Your tax slab", "आपका टैक्स स्लैब"), o: SLABS, v: 20 },
    { id: "inf", t: "pct", l: L("Inflation assumed", "मान ली गई महँगाई"), v: 4 }
  ],
  run(v) {
    const M = fv(v.P, v.r, v.n, 4), I = M - v.P, tax = I * v.sl / 100 * (v.sl ? 1.04 : 1), keep = M - tax;
    const post = Math.pow(keep / v.P, 1 / v.n) - 1, real = (1 + post) / (1 + v.inf / 100) - 1;
    return { bl: L("You get back (after tax)", "टैक्स के बाद वापस"), big: inr(keep), bw: words(keep),
      rows: [[L("Interest earned", "कमाया ब्याज"), inr(I)], [L("Tax on interest", "ब्याज पर टैक्स"), inr(tax)], [L("Return after tax", "टैक्स के बाद रिटर्न"), pct(post * 100) + T([" a year", " सालाना"])], [L("After inflation", "महँगाई के बाद"), pct(real * 100) + T([" a year", " सालाना"])]],
      bar: [[L("Your money", "आपका पैसा"), v.P, "#ffffff"], [L("Interest you keep", "आपका ब्याज"), I - tax, "#ffb547"], [L("Tax", "टैक्स"), tax, "#ff7b7b"]],
      verdict: real < .005 ? T([`⚠️ After tax and inflation your money barely grows: ${pct(v.r)} becomes ${pct(real * 100)}.`, `⚠️ टैक्स और महँगाई के बाद पैसा लगभग नहीं बढ़ता: ${pct(v.r)} असल में ${pct(real * 100)}।`]) :
        real < .02 ? T([`👍 A little ahead of inflation. Tax takes ${inr(tax)} of your ${inr(I)} interest.`, `👍 महँगाई से थोड़ा आगे। टैक्स ने ${inr(I)} ब्याज में से ${inr(tax)} लिया।`]) : T([`✅ Comfortably ahead of inflation: ${pct(real * 100)} real growth a year.`, `✅ महँगाई से अच्छा आगे: सालाना ${pct(real * 100)} असली बढ़त।`]) };
  },
  how: L("Interest compounds quarterly, as most Indian banks do. FD interest is added to your income and taxed at your slab rate (plus 4% cess), whether or not TDS was cut. Real return = after-tax growth adjusted for inflation.",
    "ज़्यादातर भारतीय बैंकों की तरह ब्याज तिमाही चक्रवृद्धि। FD ब्याज आपकी आय में जुड़कर स्लैब दर (+4% सेस) से टैक्स होता है, TDS कटे या न कटे। असली रिटर्न = टैक्स के बाद बढ़त, महँगाई घटाकर।") },

{ id: "splitter", cat: "save", ic: "🛡️", n: L("DICGC-safe FD splitter", "DICGC-सुरक्षित FD बँटवारा"), d: L("Keep every rupee insured across banks", "हर रुपया बीमित रखें"),
  k: "dicgc insurance 5 lakh split fd safe bank fail", p: ["sen", "sal"], rel: ["fd", "scss", "tds"],
  in: [
    { id: "P", t: "money", l: L("Total amount to invest", "कुल निवेश रकम"), v: 2000000 },
    { id: "r", t: "pct", l: L("Typical FD rate", "आम FD दर"), v: 7.5 },
    { id: "n", t: "num", l: L("Years", "साल"), v: 3 }
  ],
  run(v) {
    const grow = fv(1, v.r, v.n, 4), per = Math.floor(500000 / grow / 1000) * 1000, k = Math.max(1, Math.ceil(v.P / per));
    const ten = v.n >= 5 ? 5 : v.n >= 3 ? 3 : v.n >= 2 ? 2 : 1, banks = BANKS.filter(b => b.r[ten] != null).sort((a, b) => b.r[ten] - a.r[ten]);
    let left = v.P; const rows = [];
    for (let i = 0; i < k; i++) { const put = Math.min(per, left); left -= put; const b = banks[i % banks.length]; rows.push([b.s + " · " + pct(b.r[ten]), inr(put), inr(fv(put, v.r, v.n, 4))]); }
    return { bl: L("Split across", "इतने बैंकों में बाँटें"), big: k + T([k > 1 ? " banks" : " bank", " बैंक"]), bw: T([`Up to ${inr(per)} per bank keeps the maturity value within ₹5 lakh`, `हर बैंक में ${inr(per)} तक रखें ताकि मैच्योरिटी ₹5 लाख के अंदर रहे`]),
      table: { head: [L("Bank · rate", "बैंक · दर"), L("Put in", "जमा"), L("Maturity", "मैच्योरिटी")], rows },
      verdict: T(["DICGC insures up to ₹5 lakh per person per bank, principal and interest together. Different branches of the same bank count as one bank. Joint accounts are insured separately.", "DICGC प्रति व्यक्ति प्रति बैंक ₹5 लाख तक (मूलधन + ब्याज) बीमा देता है। एक ही बैंक की अलग शाखाएँ एक बैंक मानी जाती हैं। जॉइंट खाते अलग से बीमित।"]) };
  },
  how: L("We work out the most you can deposit in one bank so that principal plus interest at maturity stays within ₹5 lakh, then spread the rest across banks in order of their current rate for that term.",
    "हम निकालते हैं कि एक बैंक में अधिकतम कितना रखें कि मैच्योरिटी पर मूलधन + ब्याज ₹5 लाख के अंदर रहे, फिर बाकी रकम उस अवधि की मौजूदा दर के क्रम में बैंकों में बाँटते हैं।") },

{ id: "rd", cat: "save", ic: "🪙", n: L("RD calculator", "RD कैलकुलेटर"), d: L("Monthly savings with a bank or post office", "बैंक या डाकघर में मासिक बचत"),
  k: "rd recurring deposit monthly", p: ["first", "sal"], rel: ["fd", "sip", "goal"],
  in: [{ id: "M", t: "money", l: L("Monthly deposit", "मासिक जमा"), v: 5000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: SMALL.rd, h: L(`Post office 5-year RD: ${SMALL.rd}%`, `डाकघर 5-साल RD: ${SMALL.rd}%`) }, { id: "m", t: "num", l: L("Months", "महीने"), v: 60 }],
  run(v) { let M = 0; for (let k = 1; k <= v.m; k++) M += v.M * Math.pow(1 + v.r / 400, (v.m - k + 1) / 3); const dep = v.M * v.m;
    return { bl: L("Maturity value", "मैच्योरिटी रकम"), big: inr(M), bw: words(M), rows: [[L("You deposit", "आप जमा करेंगे"), inr(dep)], [L("Interest", "ब्याज"), inr(M - dep)]],
      bar: [[L("Deposits", "जमा"), dep, "#ffffff"], [L("Interest", "ब्याज"), M - dep, "#ffb547"]], verdict: T(["RD interest is taxable like FD interest.", "RD ब्याज भी FD ब्याज की तरह टैक्स योग्य है।"]) }; },
  how: L("Each instalment earns interest compounded quarterly for the months it stays deposited.", "हर किस्त जितने महीने जमा रहती है, उतने समय तिमाही चक्रवृद्धि ब्याज कमाती है।") },

{ id: "ppf", cat: "save", ic: "🌱", n: L("PPF calculator", "PPF कैलकुलेटर"), d: L(`15 years at ${SMALL.ppf}%, tax-free`, `${SMALL.ppf}% पर 15 साल, टैक्स-फ़्री`),
  k: "ppf public provident fund 15 years tax free", p: ["sal", "first", "biz"], rel: ["ssy", "nps", "fd"],
  in: [{ id: "D", t: "money", l: L("Yearly deposit (max ₹1.5 lakh)", "सालाना जमा (अधिकतम ₹1.5 लाख)"), v: 150000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: SMALL.ppf }, { id: "n", t: "sel", l: L("Duration", "अवधि"), o: [[15, ["15 years", "15 साल"]], [20, ["20 years (one extension)", "20 साल (एक एक्सटेंशन)"]], [25, ["25 years", "25 साल"]]], v: 15 }],
  run(v) { const D = Math.min(v.D, 150000); let B = 0; for (let y = 1; y <= v.n; y++) B = (B + D) * (1 + v.r / 100); const dep = D * v.n;
    return { bl: L("Maturity (tax-free)", "मैच्योरिटी (टैक्स-फ़्री)"), big: inr(B), bw: words(B), rows: [[L("Total deposited", "कुल जमा"), inr(dep)], [L("Interest earned", "ब्याज"), inr(B - dep)]],
      bar: [[L("Deposits", "जमा"), dep, "#ffffff"], [L("Interest", "ब्याज"), B - dep, "#ffb547"]],
      verdict: T(["Deposit before 5 April each year to earn interest for the full year. Deposits qualify for 80C only in the old regime; interest and maturity are tax-free in both.", "पूरे साल का ब्याज पाने के लिए हर साल 5 अप्रैल से पहले जमा करें। 80C छूट सिर्फ़ पुरानी व्यवस्था में; ब्याज और मैच्योरिटी दोनों में टैक्स-फ़्री।"]) }; },
  how: L("Interest is compounded yearly; we assume each year's deposit is made by 5 April. Rate is set by the government every quarter.", "ब्याज सालाना चक्रवृद्धि; मान लिया कि हर साल 5 अप्रैल तक जमा। दर सरकार हर तिमाही तय करती है।") },

{ id: "ssy", cat: "save", ic: "👧", n: L("Sukanya Samriddhi (SSY)", "सुकन्या समृद्धि (SSY)"), d: L(`For a daughter under 10, at ${SMALL.ssy}%`, `10 साल से छोटी बेटी के लिए, ${SMALL.ssy}%`),
  k: "ssy sukanya samriddhi daughter girl child beti", p: ["sal", "first"], rel: ["child", "ppf", "goal"],
  in: [{ id: "D", t: "money", l: L("Yearly deposit (₹250 to ₹1.5 lakh)", "सालाना जमा (₹250 से ₹1.5 लाख)"), v: 100000 }, { id: "a", t: "num", l: L("Daughter's age now", "बेटी की अभी उम्र"), v: 3 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: SMALL.ssy }],
  run(v) { if (v.a > 10) return { bl: L("Not eligible", "पात्र नहीं"), big: "—", bw: T(["SSY can be opened only before the girl turns 10.", "SSY सिर्फ़ 10 साल की उम्र से पहले खुल सकता है।"]) };
    const D = clamp(v.D, 250, 150000); let B = 0; for (let y = 1; y <= 21; y++) { if (y <= 15) B += D; B *= 1 + v.r / 100; }
    return { bl: L("Maturity when she is " + (v.a + 21), "मैच्योरिटी (उम्र " + (v.a + 21) + ")"), big: inr(B), bw: words(B),
      rows: [[L("You deposit (15 years)", "आप जमा करेंगे (15 साल)"), inr(D * 15)], [L("Interest (tax-free)", "ब्याज (टैक्स-फ़्री)"), inr(B - D * 15)], [L("Maturity year", "मैच्योरिटी वर्ष"), new Date().getFullYear() + 21], [L("50% can be withdrawn at", "50% निकासी"), T(["age 18, for education", "18 साल पर, पढ़ाई के लिए"])]],
      bar: [[L("Deposits", "जमा"), D * 15, "#ffffff"], [L("Interest", "ब्याज"), B - D * 15, "#ffb547"]] }; },
  how: L("Deposits for 15 years from opening; the account matures 21 years after opening. Interest compounds yearly at the current rate (assumed unchanged).", "खुलने से 15 साल तक जमा; खुलने के 21 साल बाद मैच्योरिटी। मौजूदा दर पर सालाना चक्रवृद्धि (दर स्थिर मानी)।") },

{ id: "scss", cat: "save", ic: "👴", n: L("Senior Citizens Savings Scheme", "वरिष्ठ नागरिक बचत योजना (SCSS)"), d: L(`Quarterly income at ${SMALL.scss}%`, `${SMALL.scss}% पर तिमाही आय`),
  k: "scss senior citizen savings scheme quarterly interest retired", p: ["sen"], rel: ["mis", "tds", "f15"],
  in: [{ id: "P", t: "money", l: L("Amount (max ₹30 lakh)", "रकम (अधिकतम ₹30 लाख)"), v: 1500000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: SMALL.scss }],
  run(v) { const P = Math.min(v.P, 3000000), q = P * v.r / 400;
    return { bl: L("Every quarter", "हर तिमाही"), big: inr(q), bw: T([`≈ ${inr(q / 3)} a month · ${inr(q * 4)} a year`, `≈ ${inr(q / 3)} महीना · ${inr(q * 4)} सालाना`]),
      rows: [[L("Invested", "निवेश"), inr(P)], [L("Interest over 5 years", "5 साल का ब्याज"), inr(q * 20)], [L("Paid on", "भुगतान"), T(["1 Apr, 1 Jul, 1 Oct, 1 Jan", "1 अप्रैल, 1 जुलाई, 1 अक्टूबर, 1 जनवरी"])], [L("TDS above", "TDS सीमा"), inr(100000) + T(["/yr", "/साल"])]],
      verdict: v.P > 3000000 ? T(["Capped at ₹30 lakh per person. A spouse aged 60+ can open their own account.", "प्रति व्यक्ति ₹30 लाख सीमा। 60+ जीवनसाथी अपना अलग खाता खोल सकते हैं।"]) : T(["Rate is locked for 5 years when you invest. Interest is taxable.", "निवेश के समय दर 5 साल के लिए तय। ब्याज टैक्स योग्य है।"]) }; },
  how: L("Simple interest paid every quarter; principal returned after 5 years (extendable by 3 years). For 60+ (55+ for some retirees).", "हर तिमाही साधारण ब्याज; 5 साल बाद मूलधन वापस (3 साल बढ़ा सकते हैं)। 60+ के लिए (कुछ सेवानिवृत्तों के लिए 55+)।") },

{ id: "mis", cat: "save", ic: "📮", n: L("Post Office Monthly Income Scheme", "डाकघर मासिक आय योजना (MIS)"), d: L(`Monthly income at ${SMALL.mis}%`, `${SMALL.mis}% पर मासिक आय`),
  k: "post office mis monthly income scheme", p: ["sen"], rel: ["scss", "fd", "swp"],
  in: [{ id: "P", t: "money", l: L("Amount (₹9 lakh single, ₹15 lakh joint)", "रकम (₹9 लाख एकल, ₹15 लाख जॉइंट)"), v: 900000 }, { id: "j", t: "sel", l: L("Account type", "खाता प्रकार"), o: [["s", ["Single", "एकल"]], ["j", ["Joint", "जॉइंट"]]], v: "s" }],
  run(v) { const P = Math.min(v.P, v.j === "j" ? 1500000 : 900000), m = P * SMALL.mis / 1200;
    return { bl: L("Every month", "हर महीने"), big: inr(m), bw: T([`${inr(m * 12)} a year for 5 years`, `5 साल तक ${inr(m * 12)} सालाना`]), rows: [[L("Invested", "निवेश"), inr(P)], [L("Rate", "दर"), pct(SMALL.mis, 1)]],
      verdict: T(["Interest is taxable; no TDS by the post office, so include it in your ITR.", "ब्याज टैक्स योग्य; डाकघर TDS नहीं काटता, इसलिए ITR में दिखाएँ।"]) }; },
  how: L("Simple interest paid monthly for 5 years, then principal returned.", "5 साल तक मासिक साधारण ब्याज, फिर मूलधन वापस।") },

{ id: "nsc", cat: "save", ic: "📜", n: L("NSC calculator", "NSC कैलकुलेटर"), d: L(`5 years at ${SMALL.nsc}%`, `${SMALL.nsc}% पर 5 साल`),
  k: "nsc national savings certificate post office", p: ["sal"], rel: ["kvp", "ppf", "fd"],
  in: [{ id: "P", t: "money", l: L("Amount", "रकम"), v: 100000 }],
  run(v) { const M = fv(v.P, SMALL.nsc, 5); return { bl: L("Maturity after 5 years", "5 साल बाद मैच्योरिटी"), big: inr(M), bw: words(M), rows: [[L("Interest", "ब्याज"), inr(M - v.P)], [L("Rate", "दर"), pct(SMALL.nsc, 1)]],
    verdict: T(["Counts for 80C in the old regime. Interest is taxable at maturity (in the old regime, yearly interest except the last year is reinvested and also counts for 80C).", "पुरानी व्यवस्था में 80C में गिना जाता है। ब्याज टैक्स योग्य है।"]) }; },
  how: L("Compounded yearly, paid at maturity.", "सालाना चक्रवृद्धि, मैच्योरिटी पर भुगतान।") },

{ id: "kvp", cat: "save", ic: "✌️", n: L("Kisan Vikas Patra", "किसान विकास पत्र"), d: L("Doubles your money in 115 months", "115 महीने में पैसा दोगुना"),
  k: "kvp kisan vikas patra double money", p: ["sen", "sal"], rel: ["nsc", "fd"],
  in: [{ id: "P", t: "money", l: L("Amount", "रकम"), v: 200000 }],
  run(v) { return { bl: L("You get after 115 months", "115 महीने बाद"), big: inr(v.P * 2), bw: T(["9 years 7 months · " + pct(SMALL.kvp, 1) + " compounded", "9 साल 7 महीने · " + pct(SMALL.kvp, 1) + " चक्रवृद्धि"]), rows: [[L("Invested", "निवेश"), inr(v.P)], [L("Gain", "लाभ"), inr(v.P)]],
    verdict: T(["Interest is taxable. No 80C benefit.", "ब्याज टैक्स योग्य। 80C लाभ नहीं।"]) }; },
  how: L(`At ${SMALL.kvp}% compounded yearly, money doubles in 115 months.`, `${SMALL.kvp}% सालाना चक्रवृद्धि पर पैसा 115 महीने में दोगुना।`) },

{ id: "epf", cat: "save", ic: "🏛️", n: L("EPF calculator", "EPF कैलकुलेटर"), d: L(`Your PF at retirement, at ${SMALL.epf}%`, `${SMALL.epf}% पर रिटायरमेंट तक PF`),
  k: "epf pf provident fund retirement uan", p: ["sal", "first"], rel: ["inhand", "nps", "retire"],
  in: [{ id: "b", t: "money", l: L("Basic + DA (monthly)", "बेसिक + DA (मासिक)"), v: 40000 }, { id: "a", t: "num", l: L("Your age", "आपकी उम्र"), v: 28 }, { id: "bal", t: "money", l: L("Current EPF balance", "अभी EPF बैलेंस"), v: 200000 }, { id: "g", t: "pct", l: L("Yearly salary increase", "सालाना वेतन बढ़ोतरी"), v: 6 }, { id: "r", t: "pct", l: L("EPF interest rate", "EPF ब्याज दर"), v: SMALL.epf }],
  run(v) { let B = v.bal, b = v.b, tot = 0; const yrsLeft = Math.max(0, 58 - v.a);
    for (let y = 0; y < yrsLeft; y++) { for (let m = 0; m < 12; m++) { const c = b * .12 + Math.max(0, b * .12 - .0833 * Math.min(b, 15000)); B = B * (1 + v.r / 1200) + c; tot += c; } b *= 1 + v.g / 100; }
    return { bl: L("EPF at age 58", "58 साल पर EPF"), big: inr(B), bw: words(B), rows: [[L("Years to go", "बाकी साल"), yrsLeft], [L("Contributions", "योगदान"), inr(tot)], [L("Interest", "ब्याज"), inr(B - tot - v.bal)], [L("Monthly now (you + employer)", "अभी मासिक (आप + नियोक्ता)"), inr(v.b * .12 + Math.max(0, v.b * .12 - .0833 * Math.min(v.b, 15000)))]],
      verdict: T(["Part of the employer's 12% (8.33% of up to ₹15,000) goes to the pension scheme (EPS), not your EPF balance.", "नियोक्ता के 12% में से एक हिस्सा (₹15,000 तक का 8.33%) पेंशन योजना (EPS) में जाता है, EPF बैलेंस में नहीं।"]) }; },
  how: L("You pay 12% of basic + DA; employer pays 12%, of which 8.33% of up to ₹15,000 goes to EPS. Interest assumed monthly at the declared rate.", "आप बेसिक + DA का 12% देते हैं; नियोक्ता 12%, जिसमें ₹15,000 तक का 8.33% EPS में। घोषित दर पर मासिक ब्याज माना गया।") },

{ id: "nps", cat: "save", ic: "🧓", n: L("NPS calculator", "NPS कैलकुलेटर"), d: L("Corpus, lump sum and pension at 60", "60 पर कॉर्पस, एकमुश्त और पेंशन"),
  k: "nps national pension system pension annuity tier 1", p: ["sal", "first"], rel: ["retire", "epf", "regime"],
  in: [{ id: "c", t: "money", l: L("Monthly contribution", "मासिक योगदान"), v: 5000 }, { id: "a", t: "num", l: L("Your age", "आपकी उम्र"), v: 30 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 10 }, { id: "an", t: "pct", l: L("Share used for pension (annuity)", "पेंशन (एन्युटी) में हिस्सा"), v: 20, h: L("Non-government: minimum 20% if corpus is above ₹12 lakh", "गैर-सरकारी: कॉर्पस ₹12 लाख से ज़्यादा हो तो कम से कम 20%") }, { id: "ar", t: "pct", l: L("Annuity rate", "एन्युटी दर"), v: 6.5 }],
  run(v) { const m = Math.max(0, 60 - v.a) * 12, C = sipFV(v.c, v.r, m), an = Math.max(v.an, C > 1200000 ? 20 : 0) / 100, ls = C * (1 - an), pen = C * an * v.ar / 1200;
    return { bl: L("Corpus at 60", "60 पर कॉर्पस"), big: inr(C), bw: words(C), rows: [[L("Lump sum (tax-free up to 60%)", "एकमुश्त (60% तक टैक्स-फ़्री)"), inr(ls)], [L("Monthly pension", "मासिक पेंशन"), inr(pen)], [L("You invest", "आप लगाएँगे"), inr(v.c * m)], [L("Growth", "बढ़त"), inr(C - v.c * m)]],
      verdict: T(["Returns are not guaranteed; they depend on the market. Extra ₹50,000 deduction for your own NPS is only in the old regime; employer NPS is deductible in both.", "रिटर्न गारंटीड नहीं, बाज़ार पर निर्भर। अपने NPS पर अतिरिक्त ₹50,000 छूट सिर्फ़ पुरानी व्यवस्था में; नियोक्ता NPS दोनों में।"]) }; },
  how: L("From December 2025, non-government subscribers can take up to 80% as a lump sum if the corpus is above ₹12 lakh (minimum 20% annuity); corpus up to ₹8 lakh can be withdrawn fully. Pension estimate = annuity part × annuity rate.",
    "दिसंबर 2025 से गैर-सरकारी सदस्य कॉर्पस ₹12 लाख से ज़्यादा हो तो 80% तक एकमुश्त ले सकते हैं (कम से कम 20% एन्युटी); ₹8 लाख तक पूरा निकाल सकते हैं। पेंशन = एन्युटी हिस्सा × एन्युटी दर।") },

{ id: "sip", cat: "save", ic: "📊", n: L("SIP calculator", "SIP कैलकुलेटर"), d: L("Monthly investing, explained", "हर महीने निवेश, आसान भाषा में"),
  k: "sip mutual fund monthly investment returns", p: ["sal", "first"], rel: ["stepup", "lumpsum", "goal"],
  in: [{ id: "M", t: "money", l: L("Monthly SIP", "मासिक SIP"), v: 10000 }, { id: "r", t: "pct", l: L("Expected return (% a year)", "अपेक्षित रिटर्न (% सालाना)"), v: 12 }, { id: "n", t: "num", l: L("Years", "साल"), v: 15 }],
  run(v) { const F = sipFV(v.M, v.r, v.n * 12), inv = v.M * v.n * 12;
    return { bl: L("Estimated value", "अनुमानित मूल्य"), big: inr(F), bw: words(F), rows: [[L("You invest", "आप लगाएँगे"), inr(inv)], [L("Estimated gain", "अनुमानित लाभ"), inr(F - inv)]],
      bar: [[L("Invested", "निवेश"), inv, "#ffffff"], [L("Growth", "बढ़त"), F - inv, "#ffb547"]],
      verdict: T(["Market returns go up and down; this is an illustration, not a promise. Check that any fund or adviser is SEBI-registered.", "बाज़ार के रिटर्न ऊपर-नीचे होते हैं; यह सिर्फ़ उदाहरण है, वादा नहीं। फ़ंड या सलाहकार SEBI-पंजीकृत हो, यह जाँचें।"]) }; },
  how: L("Future value of monthly investments made at the start of each month, compounded monthly at the expected return.", "हर महीने की शुरुआत में निवेश, अपेक्षित रिटर्न पर मासिक चक्रवृद्धि।") },

{ id: "stepup", cat: "save", ic: "🪜", n: L("Step-up SIP", "स्टेप-अप SIP"), d: L("Increase your SIP every year", "हर साल SIP बढ़ाएँ"),
  k: "step up sip top up increase yearly", p: ["sal", "first"], rel: ["sip", "goal", "retire"],
  in: [{ id: "M", t: "money", l: L("Starting monthly SIP", "शुरुआती मासिक SIP"), v: 10000 }, { id: "s", t: "pct", l: L("Increase every year", "हर साल बढ़ोतरी"), v: 10 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 12 }, { id: "n", t: "num", l: L("Years", "साल"), v: 15 }],
  run(v) { let B = 0, inv = 0, M = v.M; const r = v.r / 1200; for (let y = 0; y < v.n; y++) { for (let m = 0; m < 12; m++) { B = (B + M) * (1 + r); inv += M; } M *= 1 + v.s / 100; }
    const flat = sipFV(v.M, v.r, v.n * 12);
    return { bl: L("Estimated value", "अनुमानित मूल्य"), big: inr(B), bw: words(B), rows: [[L("You invest", "आप लगाएँगे"), inr(inv)], [L("Without step-up", "बिना स्टेप-अप"), inr(flat)], [L("Extra from stepping up", "स्टेप-अप से अतिरिक्त"), inr(B - flat)], [L("Final monthly SIP", "आख़िरी मासिक SIP"), inr(M / (1 + v.s / 100))]] }; },
  how: L("Same as SIP, but the monthly amount rises by the chosen % every 12 months.", "SIP जैसा ही, पर मासिक रकम हर 12 महीने चुने गए % से बढ़ती है।") },

{ id: "lumpsum", cat: "save", ic: "💼", n: L("Lump sum investment", "एकमुश्त निवेश"), d: L("One-time investment growth", "एक बार निवेश की बढ़त"),
  k: "lumpsum one time investment mutual fund compound interest", p: ["sal", "sen"], rel: ["sip", "swp", "inflation"],
  in: [{ id: "P", t: "money", l: L("Amount", "रकम"), v: 500000 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 10 }, { id: "n", t: "num", l: L("Years", "साल"), v: 10 }],
  run(v) { const F = fv(v.P, v.r, v.n); return { bl: L("Estimated value", "अनुमानित मूल्य"), big: inr(F), bw: words(F), rows: [[L("Gain", "लाभ"), inr(F - v.P)], [L("Money multiplies by", "पैसा इतने गुना"), (F / v.P).toFixed(2) + "×"]],
    verdict: T([`Rule of 72: at ${v.r}% money doubles in about ${(72 / v.r).toFixed(1)} years.`, `72 का नियम: ${v.r}% पर पैसा लगभग ${(72 / v.r).toFixed(1)} साल में दोगुना।`]) }; },
  how: L("Compounded yearly at the expected return.", "अपेक्षित रिटर्न पर सालाना चक्रवृद्धि।") },

{ id: "swp", cat: "save", ic: "🚰", n: L("SWP calculator", "SWP कैलकुलेटर"), d: L("How long will your money last?", "आपका पैसा कितने समय चलेगा?"),
  k: "swp systematic withdrawal plan retirement income monthly", p: ["sen"], rel: ["retire", "scss", "mis"],
  in: [{ id: "P", t: "money", l: L("Corpus", "कॉर्पस"), v: 5000000 }, { id: "w", t: "money", l: L("Monthly withdrawal", "मासिक निकासी"), v: 35000 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 8 }],
  run(v) { let B = v.P, m = 0; const r = v.r / 1200; while (B > 0 && m < 1200) { B = B * (1 + r) - v.w; m++; }
    const forever = v.P * r >= v.w;
    return { bl: L("Your money lasts", "पैसा चलेगा"), big: forever ? T(["For ever", "हमेशा"]) : ymo(m), bw: forever ? T(["Your withdrawal is less than the monthly growth", "निकासी मासिक बढ़त से कम है"]) : T([`Total withdrawn: ${inr(v.w * m)}`, `कुल निकासी: ${inr(v.w * m)}`]),
      rows: [[L("Safe monthly amount (never runs out)", "सुरक्षित मासिक रकम (कभी ख़त्म नहीं)"), inr(v.P * r)], [L("Yearly withdrawal", "सालाना निकासी"), inr(v.w * 12)]] }; },
  how: L("Each month the balance grows at the expected return, then your withdrawal is taken out.", "हर महीने बैलेंस अपेक्षित रिटर्न से बढ़ता है, फिर निकासी घटती है।") },

{ id: "goal", cat: "save", ic: "🎯", n: L("Goal planner", "लक्ष्य योजना"), d: L("Monthly saving needed for any goal", "किसी भी लक्ष्य के लिए मासिक बचत"),
  k: "goal planner target car wedding house down payment", p: ["first", "sal"], rel: ["sip", "child", "inflation"],
  in: [{ id: "c", t: "money", l: L("Cost of goal today", "आज लक्ष्य की क़ीमत"), v: 1000000 }, { id: "n", t: "num", l: L("Years away", "कितने साल बाद"), v: 5 }, { id: "i", t: "pct", l: L("Inflation", "महँगाई"), v: 6 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 10 }, { id: "h", t: "money", l: L("Already saved", "पहले से बचत"), v: 100000 }],
  run(v) { const F = fv(v.c, v.i, v.n), have = fv(v.h, v.r, v.n), need = Math.max(0, F - have), m = sipNeed(need, v.r, v.n * 12);
    return { bl: L("Save every month", "हर महीने बचाएँ"), big: inr(m), bw: T([`Goal will cost ${words(F)} in ${v.n} years`, `${v.n} साल में लक्ष्य की क़ीमत ${words(F)}`]), rows: [[L("Future cost", "भविष्य की क़ीमत"), inr(F)], [L("Your savings grow to", "आपकी बचत बढ़कर"), inr(have)], [L("Gap to fill", "बाकी ज़रूरत"), inr(need)]] }; },
  how: L("Future cost = today's cost grown by inflation. Monthly saving = SIP needed to cover the gap at the expected return.", "भविष्य की क़ीमत = आज की क़ीमत + महँगाई। मासिक बचत = अपेक्षित रिटर्न पर कमी पूरी करने वाली SIP।") },

{ id: "child", cat: "save", ic: "🎓", n: L("Child education planner", "बच्चे की पढ़ाई की योजना"), d: L("College fees in future rupees", "भविष्य में कॉलेज फ़ीस"),
  k: "child education college fees plan", p: ["sal"], rel: ["ssy", "goal", "sip"],
  in: [{ id: "c", t: "money", l: L("Course cost today", "आज कोर्स की लागत"), v: 2000000 }, { id: "a", t: "num", l: L("Child's age", "बच्चे की उम्र"), v: 5 }, { id: "s", t: "num", l: L("Age at college", "कॉलेज की उम्र"), v: 18 }, { id: "i", t: "pct", l: L("Education inflation", "शिक्षा महँगाई"), v: 8 }, { id: "r", t: "pct", l: L("Expected return", "अपेक्षित रिटर्न"), v: 11 }],
  run(v) { const n = Math.max(1, v.s - v.a), F = fv(v.c, v.i, n), m = sipNeed(F, v.r, n * 12), l = F / Math.pow(1 + v.r / 100, n);
    return { bl: L("Save every month", "हर महीने बचाएँ"), big: inr(m), bw: T([`Course will cost about ${words(F)}`, `कोर्स की लागत लगभग ${words(F)}`]), rows: [[L("Years left", "बाकी साल"), n], [L("Or invest today (lump sum)", "या आज एकमुश्त"), inr(l)]],
      verdict: T(["Education costs usually rise faster than general inflation; 8–10% is a common assumption.", "शिक्षा की लागत आम महँगाई से तेज़ बढ़ती है; 8–10% आम अनुमान है।"]) }; },
  how: L("Same as the goal planner, with education inflation.", "लक्ष्य योजना जैसा, शिक्षा महँगाई के साथ।") },

{ id: "retire", cat: "save", ic: "🏖️", n: L("Retirement planner", "रिटायरमेंट योजना"), d: L("How much you need, and how to get there", "कितना चाहिए, और कैसे"),
  k: "retirement corpus planning how much need retire", p: ["sal", "sen"], rel: ["nps", "epf", "swp"],
  in: [{ id: "e", t: "money", l: L("Monthly expenses today", "आज मासिक ख़र्च"), v: 50000 }, { id: "a", t: "num", l: L("Your age", "आपकी उम्र"), v: 32 }, { id: "ra", t: "num", l: L("Retire at", "रिटायरमेंट उम्र"), v: 60 }, { id: "le", t: "num", l: L("Plan until age", "किस उम्र तक योजना"), v: 85 }, { id: "i", t: "pct", l: L("Inflation", "महँगाई"), v: 6 }, { id: "r1", t: "pct", l: L("Return before retirement", "रिटायरमेंट से पहले रिटर्न"), v: 11 }, { id: "r2", t: "pct", l: L("Return after retirement", "रिटायरमेंट के बाद रिटर्न"), v: 7.5 }, { id: "h", t: "money", l: L("Savings so far", "अब तक बचत"), v: 500000 }],
  run(v) { const n = Math.max(1, v.ra - v.a), yrsR = Math.max(1, v.le - v.ra), E = v.e * 12 * Math.pow(1 + v.i / 100, n);
    const rr = (1 + v.r2 / 100) / (1 + v.i / 100) - 1, corpus = rr ? E * (1 - Math.pow(1 + rr, -yrsR)) / rr * (1 + rr) : E * yrsR;
    const have = fv(v.h, v.r1, n), m = sipNeed(Math.max(0, corpus - have), v.r1, n * 12);
    return { bl: L("Corpus needed at " + v.ra, v.ra + " पर ज़रूरी कॉर्पस"), big: inr(corpus), bw: words(corpus), rows: [[L("Monthly expenses at retirement", "रिटायरमेंट पर मासिक ख़र्च"), inr(E / 12)], [L("Your savings grow to", "आपकी बचत बढ़कर"), inr(have)], [L("Save every month", "हर महीने बचाएँ"), inr(m)], [L("Years to retirement", "रिटायरमेंट तक साल"), n]] }; },
  how: L("Expenses grow with inflation until retirement. The corpus must pay inflation-rising expenses until the planning age, earning the post-retirement return.", "ख़र्च रिटायरमेंट तक महँगाई से बढ़ते हैं। कॉर्पस को योजना-उम्र तक बढ़ते ख़र्च चलाने हैं, रिटायरमेंट के बाद के रिटर्न पर।") },

{ id: "inflation", cat: "save", ic: "🎈", n: L("Inflation calculator", "महँगाई कैलकुलेटर"), d: L("What today's money will be worth", "आज का पैसा भविष्य में कितना"),
  k: "inflation purchasing power value of money future", p: ["first", "sal", "sen"], rel: ["fd", "goal", "retire"],
  in: [{ id: "P", t: "money", l: L("Amount today", "आज की रकम"), v: 100000 }, { id: "i", t: "pct", l: L("Inflation", "महँगाई"), v: 6 }, { id: "n", t: "num", l: L("Years", "साल"), v: 10 }],
  run(v) { const F = fv(v.P, v.i, v.n), w = v.P / Math.pow(1 + v.i / 100, v.n);
    return { bl: L(`Same things will cost in ${v.n} years`, `${v.n} साल बाद वही चीज़ें`), big: inr(F), bw: words(F), rows: [[L("Today's money will buy only", "आज का पैसा ख़रीद पाएगा सिर्फ़"), inr(w)], [L("Value lost", "मूल्य घटा"), pct((1 - w / v.P) * 100, 0)]] }; },
  how: L("Compounded yearly at the inflation rate.", "महँगाई दर पर सालाना चक्रवृद्धि।") },

/* ---------------- LOANS ---------------- */
{ id: "homeemi", cat: "loan", ic: "🏠", n: L("Home loan EMI", "होम लोन EMI"), d: L("EMI, total interest, yearly schedule", "EMI, कुल ब्याज, सालाना तालिका"),
  k: "home loan emi housing loan emi kitna calculator", p: ["home", "sal"], rel: ["repo", "prepay", "eligibility"],
  in: [{ id: "P", t: "money", l: L("Loan amount", "लोन रकम"), v: 5000000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 8.25 }, { id: "n", t: "num", l: L("Years", "साल"), v: 20 }],
  run(v) { const m = v.n * 12, E = emi(v.P, v.r, m), tot = E * m; let B = v.P; const rows = [];
    for (let y = 1; y <= v.n; y++) { let ip = 0, pp = 0; for (let k = 0; k < 12; k++) { const i = B * v.r / 1200; ip += i; pp += E - i; B -= E - i; } if (y <= 5 || y === v.n || y % 5 === 0) rows.push([T(["Year ", "वर्ष "]) + y, inr(pp), inr(ip), inr(Math.max(0, B))]); }
    return { bl: L("Monthly EMI", "मासिक EMI"), big: inr(E), bw: T([`Total interest ${words(tot - v.P)}`, `कुल ब्याज ${words(tot - v.P)}`]),
      rows: [[L("Total interest", "कुल ब्याज"), inr(tot - v.P)], [L("Total paid", "कुल भुगतान"), inr(tot)]],
      bar: [[L("Principal", "मूलधन"), v.P, "#ffffff"], [L("Interest", "ब्याज"), tot - v.P, "#ff7b7b"]],
      table: { head: [L("Year", "वर्ष"), L("Principal", "मूलधन"), L("Interest", "ब्याज"), L("Balance", "बकाया")], rows },
      verdict: T(["Old regime: up to ₹2 lakh interest (self-occupied) and principal under 80C are deductible. The new regime gives neither for a self-occupied home.", "पुरानी व्यवस्था: ₹2 लाख तक ब्याज (अपना घर) और 80C में मूलधन की छूट। नई व्यवस्था में अपने घर पर दोनों नहीं।"]) }; },
  how: L("Standard reducing-balance EMI: E = P·r·(1+r)ⁿ / ((1+r)ⁿ − 1), with r the monthly rate.", "मानक घटते बकाया EMI: E = P·r·(1+r)ⁿ / ((1+r)ⁿ − 1), r = मासिक दर।") },

{ id: "repo", cat: "loan", ic: "🏛️", n: L("Repo rate change: your EMI", "रेपो रेट बदला: आपकी EMI"), d: L(`RBI raised repo to ${REPO.rate}%. What it means for you`, `RBI ने रेपो ${REPO.rate}% किया। आप पर असर`),
  k: "repo rate rbi hike cut emi increase floating rate ebrl", p: ["home"], rel: ["homeemi", "prepay", "transfer"],
  in: [{ id: "P", t: "money", l: L("Loan outstanding", "बकाया लोन"), v: 4000000 }, { id: "r", t: "pct", l: L("Current rate", "मौजूदा दर"), v: 8.0 }, { id: "n", t: "num", l: L("Years left", "बाकी साल"), v: 17 }, { id: "c", t: "num", l: L("Change (basis points, 25 = 0.25%)", "बदलाव (बेसिस पॉइंट, 25 = 0.25%)"), v: 25 }],
  run(v) { const m = v.n * 12, E0 = emi(v.P, v.r, m), r1 = v.r + v.c / 100, E1 = emi(v.P, r1, m), t1 = tenureFor(v.P, r1, E0);
    const ext = isFinite(t1) ? t1 - m : Infinity;
    return { bl: L("If EMI changes", "अगर EMI बदले"), big: (E1 >= E0 ? "+" : "−") + inr(Math.abs(E1 - E0)) + T(["/month", "/महीना"]), bw: T([`New EMI ${inr(E1)} (was ${inr(E0)})`, `नई EMI ${inr(E1)} (पहले ${inr(E0)})`]),
      rows: [[L("Or tenure changes by", "या अवधि बदलेगी"), isFinite(ext) ? (ext >= 0 ? "+" : "−") + ymo(Math.abs(ext)) : T(["EMI too low", "EMI बहुत कम"])], [L("Extra interest over the loan", "पूरे लोन पर अतिरिक्त ब्याज"), inr(E1 * m - E0 * m)], [L("New rate", "नई दर"), pct(r1)]],
      verdict: T(["Banks usually extend the tenure first. A longer tenure costs far more interest; if you can, ask to raise the EMI instead.", "बैंक आम तौर पर पहले अवधि बढ़ाते हैं। लंबी अवधि में बहुत ज़्यादा ब्याज; संभव हो तो EMI बढ़वाएँ।"]) }; },
  how: L("Repo-linked (EBLR) loans reset at least every 3 months. We compare your EMI at the old and new rate, and how long the loan would run if the EMI stays the same.", "रेपो-लिंक्ड (EBLR) लोन कम से कम हर 3 महीने रीसेट होते हैं। पुरानी और नई दर पर EMI, और EMI वही रहे तो अवधि, दोनों दिखाए गए हैं।") },

{ id: "prepay", cat: "loan", ic: "⚡", n: L("Loan prepayment savings", "लोन प्रीपेमेंट बचत"), d: L("Interest saved by paying extra", "अतिरिक्त भुगतान से बचा ब्याज"),
  k: "prepayment part payment home loan close early foreclosure", p: ["home"], rel: ["homeemi", "transfer", "repo"],
  in: [{ id: "P", t: "money", l: L("Loan outstanding", "बकाया लोन"), v: 4000000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 8.25 }, { id: "n", t: "num", l: L("Years left", "बाकी साल"), v: 18 }, { id: "x", t: "money", l: L("Prepay now", "अभी प्रीपेमेंट"), v: 300000 }, { id: "o", t: "sel", l: L("Keep EMI same and cut tenure, or cut EMI?", "EMI वही रखें या घटाएँ?"), o: [["t", ["Cut tenure (saves more)", "अवधि घटाएँ (ज़्यादा बचत)"]], ["e", ["Cut EMI", "EMI घटाएँ"]]], v: "t" }],
  run(v) { const m = v.n * 12, E = emi(v.P, v.r, m), P2 = Math.max(0, v.P - v.x), base = E * m;
    if (v.o === "t") { const t = tenureFor(P2, v.r, E), cost = E * t; return { bl: L("Interest saved", "बचा ब्याज"), big: inr(base - cost - v.x), bw: T([`Loan ends ${ymo(m - t)} earlier`, `लोन ${ymo(m - t)} पहले ख़त्म`]), rows: [[L("EMI", "EMI"), inr(E)], [L("New tenure", "नई अवधि"), ymo(t)]], verdict: T(["Floating-rate home loans to individuals have no prepayment penalty (RBI rule).", "व्यक्तियों के फ़्लोटिंग-रेट होम लोन पर प्रीपेमेंट पेनल्टी नहीं (RBI नियम)।"]) }; }
    const E2 = emi(P2, v.r, m); return { bl: L("Interest saved", "बचा ब्याज"), big: inr(base - E2 * m - v.x), bw: T([`EMI drops by ${inr(E - E2)}`, `EMI ${inr(E - E2)} घटेगी`]), rows: [[L("New EMI", "नई EMI"), inr(E2)], [L("Old EMI", "पुरानी EMI"), inr(E)]] }; },
  how: L("Compares total remaining payments with and without the prepayment.", "प्रीपेमेंट के साथ और बिना कुल बाकी भुगतान की तुलना।") },

{ id: "transfer", cat: "loan", ic: "🔁", n: L("Balance transfer savings", "बैलेंस ट्रांसफ़र बचत"), d: L("Is switching banks worth it?", "बैंक बदलना फ़ायदेमंद?"),
  k: "balance transfer home loan switch bank lower rate refinance", p: ["home"], rel: ["prepay", "repo", "homeemi"],
  in: [{ id: "P", t: "money", l: L("Loan outstanding", "बकाया लोन"), v: 4000000 }, { id: "r", t: "pct", l: L("Current rate", "मौजूदा दर"), v: 9.0 }, { id: "r2", t: "pct", l: L("New bank's rate", "नए बैंक की दर"), v: 8.25 }, { id: "n", t: "num", l: L("Years left", "बाकी साल"), v: 17 }, { id: "f", t: "money", l: L("Fees and charges to switch", "बदलने का शुल्क"), v: 15000 }],
  run(v) { const m = v.n * 12, E1 = emi(v.P, v.r, m), E2 = emi(v.P, v.r2, m), save = (E1 - E2) * m - v.f;
    return { bl: L("Net saving", "शुद्ध बचत"), big: inr(save), bw: T([`EMI drops by ${inr(E1 - E2)} a month`, `EMI ${inr(E1 - E2)} महीना घटेगी`]), rows: [[L("Break-even after", "लागत वसूल"), E1 > E2 ? mos(Math.ceil(v.f / (E1 - E2))) : "—"], [L("Old EMI", "पुरानी EMI"), inr(E1)], [L("New EMI", "नई EMI"), inr(E2)]],
      verdict: save > 0 ? T(["💡 First ask your own bank to lower your rate; many agree for a small fee.", "💡 पहले अपने बैंक से दर घटाने को कहें; कई थोड़े शुल्क पर मान जाते हैं।"]) : T(["Not worth it after fees.", "शुल्क के बाद फ़ायदा नहीं।"]) }; },
  how: L("Difference in EMIs over the remaining term, minus switching costs.", "बाकी अवधि में EMI का अंतर, बदलने के शुल्क घटाकर।") },

{ id: "eligibility", cat: "loan", ic: "✅", n: L("Home loan eligibility", "होम लोन पात्रता"), d: L("How much can you borrow?", "कितना लोन मिल सकता है?"),
  k: "loan eligibility how much loan can i get salary", p: ["home", "sal"], rel: ["homeemi", "rentbuy"],
  in: [{ id: "i", t: "money", l: L("Net monthly income", "शुद्ध मासिक आय"), v: 100000 }, { id: "e", t: "money", l: L("Existing EMIs", "मौजूदा EMI"), v: 10000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 8.25 }, { id: "n", t: "num", l: L("Years", "साल"), v: 20 }, { id: "f", t: "pct", l: L("Share of income banks allow for EMIs", "EMI के लिए आय का हिस्सा"), v: 50 }],
  run(v) { const E = Math.max(0, v.i * v.f / 100 - v.e), r = v.r / 1200, m = v.n * 12, P = E * (1 - Math.pow(1 + r, -m)) / r;
    return { bl: L("You may get up to", "आपको मिल सकता है"), big: inr(P), bw: words(P), rows: [[L("Max EMI", "अधिकतम EMI"), inr(E)], [L("Property price at 80% loan", "80% लोन पर प्रॉपर्टी"), inr(P / .8)]],
      verdict: T(["Banks also look at your credit score (750+ helps), age and job stability. Lending up to 75–90% of property value depending on loan size.", "बैंक क्रेडिट स्कोर (750+ अच्छा), उम्र और नौकरी भी देखते हैं। लोन आकार के हिसाब से प्रॉपर्टी का 75–90% तक।"]) }; },
  how: L("Max EMI = income × allowed share − existing EMIs; loan = present value of that EMI over the term.", "अधिकतम EMI = आय × अनुमत हिस्सा − मौजूदा EMI; लोन = उस EMI का वर्तमान मूल्य।") },

{ id: "carloan", cat: "loan", ic: "🚗", n: L("Car loan EMI", "कार लोन EMI"), d: L("EMI and total cost", "EMI और कुल लागत"), k: "car loan emi vehicle bike two wheeler", p: ["sal", "first"], rel: ["personal", "goal"],
  in: [{ id: "P", t: "money", l: L("Car price (on-road)", "कार क़ीमत (ऑन-रोड)"), v: 1000000 }, { id: "d", t: "money", l: L("Down payment", "डाउन पेमेंट"), v: 200000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 9.5 }, { id: "n", t: "num", l: L("Years", "साल"), v: 5 }],
  run(v) { const L0 = Math.max(0, v.P - v.d), m = v.n * 12, E = emi(L0, v.r, m); return { bl: L("Monthly EMI", "मासिक EMI"), big: inr(E), bw: T([`Loan ${words(L0)}`, `लोन ${words(L0)}`]), rows: [[L("Total interest", "कुल ब्याज"), inr(E * m - L0)], [L("Car really costs", "कार की असल लागत"), inr(E * m + v.d)]],
    verdict: T(["A common rule: total car EMIs under 10–15% of take-home pay.", "आम नियम: कार की EMI हाथ में आने वाली सैलरी के 10–15% से कम रहे।"]) }; },
  how: L("Standard EMI on (price − down payment).", "(क़ीमत − डाउन पेमेंट) पर मानक EMI।") },

{ id: "personal", cat: "loan", ic: "💸", n: L("Personal loan EMI", "पर्सनल लोन EMI"), d: L("Including processing fee and real cost", "प्रोसेसिंग फ़ीस और असली लागत सहित"), k: "personal loan emi instant loan app", p: ["sal", "first"], rel: ["ccinterest", "mindue"],
  in: [{ id: "P", t: "money", l: L("Loan amount", "लोन रकम"), v: 300000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 13 }, { id: "n", t: "num", l: L("Months", "महीने"), v: 36 }, { id: "f", t: "pct", l: L("Processing fee (%)", "प्रोसेसिंग फ़ीस (%)"), v: 2 }],
  run(v) { const E = emi(v.P, v.r, v.n), fee = v.P * v.f / 100 * 1.18, got = v.P - fee; let lo = 0, hi = 100; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (emi(got, mid, v.n) < E) lo = mid; else hi = mid; }
    return { bl: L("Monthly EMI", "मासिक EMI"), big: inr(E), bw: T([`Real cost incl. fee: ${pct(lo)} a year`, `शुल्क सहित असली लागत: ${pct(lo)} सालाना`]), rows: [[L("Total interest", "कुल ब्याज"), inr(E * v.n - v.P)], [L("Fee + 18% GST", "फ़ीस + 18% GST"), inr(fee)], [L("Money you receive", "आपको मिलेगा"), inr(got)]],
      verdict: T(["⚠️ Only borrow from RBI-regulated banks/NBFCs. Loan apps that ask for contacts or photo access, or threaten you, are illegal: report on sachet.rbi.org.in or call 1930.", "⚠️ सिर्फ़ RBI-विनियमित बैंक/NBFC से लोन लें। जो ऐप कॉन्टैक्ट या फ़ोटो माँगें या धमकाएँ, वे ग़ैरक़ानूनी हैं: sachet.rbi.org.in पर शिकायत करें या 1930 पर कॉल करें।"]) }; },
  how: L("Real cost (APR) treats the fee as reducing the money you get while EMIs stay the same.", "असली लागत (APR) में फ़ीस को मिलने वाली रकम से घटाकर देखा गया।") },

{ id: "eduloan", cat: "loan", ic: "📚", n: L("Education loan", "एजुकेशन लोन"), d: L("Interest during study + EMI after", "पढ़ाई के दौरान ब्याज + बाद में EMI"), k: "education loan study abroad moratorium 80e", p: ["first", "sal"], rel: ["child", "regime"],
  in: [{ id: "P", t: "money", l: L("Loan amount", "लोन रकम"), v: 1500000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 10 }, { id: "c", t: "num", l: L("Course years + 1 year grace", "कोर्स साल + 1 साल छूट"), v: 3 }, { id: "n", t: "num", l: L("Repayment years", "चुकाने के साल"), v: 10 }, { id: "pi", t: "sel", l: L("Pay interest during study?", "पढ़ाई के दौरान ब्याज भरेंगे?"), o: YN, v: "no" }],
  run(v) { const mi = v.pi === "yes" ? 0 : v.P * v.r / 100 * v.c, P2 = v.P + mi, E = emi(P2, v.r, v.n * 12);
    return { bl: L("EMI after the course", "कोर्स के बाद EMI"), big: inr(E), bw: v.pi === "yes" ? T([`Pay ${inr(v.P * v.r / 1200)} a month during study`, `पढ़ाई के दौरान ${inr(v.P * v.r / 1200)} महीना`]) : T([`Interest added during study: ${inr(mi)}`, `पढ़ाई के दौरान जुड़ा ब्याज: ${inr(mi)}`]),
      rows: [[L("Total interest", "कुल ब्याज"), inr(E * v.n * 12 - v.P)], [L("Loan when EMIs start", "EMI शुरू होने पर लोन"), inr(P2)]],
      verdict: T(["Interest paid is fully deductible for 8 years under the old regime (80E). Not available in the new regime.", "पुरानी व्यवस्था (80E) में चुकाया ब्याज 8 साल तक पूरी तरह छूट। नई व्यवस्था में नहीं।"]) }; },
  how: L("Simple interest accrues during the moratorium (if unpaid) and is added to the loan; EMI is then calculated on the total.", "मोरेटोरियम में (न भरें तो) साधारण ब्याज जुड़ता है; फिर कुल पर EMI।") },

{ id: "goldloan", cat: "loan", ic: "🥇", n: L("Gold loan", "गोल्ड लोन"), d: L("EMI or pay interest and close at the end", "EMI या अंत में एकमुश्त"), k: "gold loan bullet repayment interest", p: ["biz", "sen"], rel: ["gold", "personal"],
  in: [{ id: "P", t: "money", l: L("Loan amount", "लोन रकम"), v: 200000 }, { id: "r", t: "pct", l: L("Interest rate", "ब्याज दर"), v: 10 }, { id: "m", t: "num", l: L("Months", "महीने"), v: 12 }],
  run(v) { const E = emi(v.P, v.r, v.m), bullet = v.P * v.r / 100 * v.m / 12;
    return { bl: L("Bullet: pay at the end", "बुलेट: अंत में भुगतान"), big: inr(v.P + bullet), bw: T([`Interest ${inr(bullet)}`, `ब्याज ${inr(bullet)}`]), rows: [[L("Or monthly EMI", "या मासिक EMI"), inr(E)], [L("EMI total interest", "EMI में कुल ब्याज"), inr(E * v.m - v.P)]],
      verdict: T(["If you don't repay, the lender can auction your gold after notice. Check the purity and weight recorded on the receipt.", "न चुकाने पर नोटिस के बाद ऋणदाता सोना नीलाम कर सकता है। रसीद पर शुद्धता और वज़न जाँचें।"]) }; },
  how: L("Bullet: simple interest for the period plus principal at the end. EMI: standard reducing balance.", "बुलेट: अवधि का साधारण ब्याज + अंत में मूलधन। EMI: मानक।") },

{ id: "rentbuy", cat: "loan", ic: "🔑", n: L("Rent or buy?", "किराया या ख़रीदें?"), d: L("Compare your wealth after N years", "N साल बाद संपत्ति की तुलना"), k: "rent vs buy house property should i buy", p: ["home", "sal"], rel: ["homeemi", "eligibility", "hra"],
  in: [{ id: "pr", t: "money", l: L("Home price", "घर की क़ीमत"), v: 8000000 }, { id: "dp", t: "pct", l: L("Down payment %", "डाउन पेमेंट %"), v: 20 }, { id: "r", t: "pct", l: L("Loan rate", "लोन दर"), v: 8.25 }, { id: "rent", t: "money", l: L("Rent for a similar home (monthly)", "वैसे घर का किराया (मासिक)"), v: 25000 }, { id: "rg", t: "pct", l: L("Rent increase a year", "सालाना किराया बढ़ोतरी"), v: 5 }, { id: "pg", t: "pct", l: L("Property price growth", "प्रॉपर्टी मूल्य बढ़त"), v: 5 }, { id: "ir", t: "pct", l: L("Return if you invest instead", "निवेश पर रिटर्न"), v: 10 }, { id: "h", t: "num", l: L("Compare after (years)", "कितने साल बाद तुलना"), v: 15 }],
  run(v) { const D = v.pr * v.dp / 100 + v.pr * .07, Lo = v.pr * (1 - v.dp / 100), E = emi(Lo, v.r, 240), m = v.h * 12;
    const out = Math.max(0, outstanding(Lo, v.r, 240, Math.min(m, 240))), buyW = fv(v.pr, v.pg, v.h) - out;
    let inv = D, rent = v.rent; const r = v.ir / 1200; for (let k = 0; k < m; k++) { if (k && k % 12 === 0) rent *= 1 + v.rg / 100; const pay = k < 240 ? E : 0; inv = inv * (1 + r) + Math.max(0, pay - rent); }
    const better = buyW > inv;
    return { bl: L("Better after " + v.h + " years", v.h + " साल बाद बेहतर"), big: better ? T(["Buying", "ख़रीदना"]) : T(["Renting + investing", "किराया + निवेश"]), bw: T([`Difference ${words(Math.abs(buyW - inv))}`, `अंतर ${words(Math.abs(buyW - inv))}`]),
      rows: [[L("If you buy: home value − loan", "ख़रीदें: घर मूल्य − लोन"), inr(buyW)], [L("If you rent: investments", "किराया: निवेश"), inr(inv)], [L("EMI (20 years)", "EMI (20 साल)"), inr(E)], [L("Upfront incl. ~7% stamp duty etc.", "शुरुआती (~7% स्टांप ड्यूटी आदि)"), inr(D)]],
      verdict: T(["Money isn't everything: stability, family and location matter too. This ignores maintenance and tax benefits.", "पैसा ही सब कुछ नहीं: स्थिरता, परिवार, जगह भी मायने रखते हैं। रखरखाव और टैक्स लाभ शामिल नहीं।"]) }; },
  how: L("Buyer: home value after N years minus loan left. Renter: invests the down payment and costs, plus each month's (EMI − rent) when positive.", "ख़रीदार: N साल बाद घर का मूल्य − बाकी लोन। किरायेदार: डाउन पेमेंट और ख़र्च निवेश करता है, साथ में हर महीने (EMI − किराया) अगर धनात्मक।") },

/* ---------------- CARDS ---------------- */
{ id: "mindue", cat: "card", ic: "🪤", n: L("Minimum due trap", "मिनिमम ड्यू का जाल"), d: L("What paying only the minimum really costs", "सिर्फ़ मिनिमम भरने की असली क़ीमत"), k: "credit card minimum due trap interest", p: ["first", "sal"], rel: ["ccinterest", "personal", "rewards"],
  in: [{ id: "B", t: "money", l: L("Card balance", "कार्ड बकाया"), v: 100000 }, { id: "r", t: "pct", l: L("Monthly interest rate", "मासिक ब्याज दर"), v: 3.6 }, { id: "md", t: "pct", l: L("Minimum due (% of balance)", "मिनिमम ड्यू (बकाये का %)"), v: 5 }],
  run(v) { let B = v.B, m = 0, paid = 0; while (B > 1 && m < 600) { const i = B * v.r / 100 * 1.18; B += i; const p = Math.min(B, Math.max(200, B * v.md / 100)); B -= p; paid += p; m++; }
    return { bl: L("Time to clear", "चुकाने में समय"), big: ymo(m), bw: T([`You pay ${inr(paid)} for ${inr(v.B)}`, `${inr(v.B)} के लिए ${inr(paid)} चुकाएँगे`]), rows: [[L("Interest + GST", "ब्याज + GST"), inr(paid - v.B)], [L("Yearly rate", "सालाना दर"), pct(v.r * 12, 0)]],
      verdict: T(["Pay the full amount if you can. If not, a personal loan at 12–15% to clear the card is far cheaper than ~43% card interest.", "हो सके तो पूरा भरें। नहीं तो 12–15% का पर्सनल लोन लेकर कार्ड चुकाना ~43% कार्ड ब्याज से बहुत सस्ता है।"]) }; },
  how: L("Each month interest (plus 18% GST on interest) is added, then you pay the minimum (5% or ₹200). Assumes no new spending.", "हर महीने ब्याज (+ ब्याज पर 18% GST) जुड़ता है, फिर मिनिमम (5% या ₹200) भरते हैं। नया ख़र्च नहीं माना।") },

{ id: "ccinterest", cat: "card", ic: "💳", n: L("Credit card interest", "क्रेडिट कार्ड ब्याज"), d: L("Cost of carrying a balance", "बकाया रखने की लागत"), k: "credit card interest late payment revolving", p: ["first", "sal"], rel: ["mindue", "personal"],
  in: [{ id: "B", t: "money", l: L("Unpaid amount", "बकाया रकम"), v: 50000 }, { id: "r", t: "pct", l: L("Monthly rate", "मासिक दर"), v: 3.6 }, { id: "d", t: "num", l: L("Days until you pay", "कितने दिन में भरेंगे"), v: 30 }],
  run(v) { const i = v.B * v.r / 100 * 12 / 365 * v.d, g = i * .18; return { bl: L("Interest + GST", "ब्याज + GST"), big: inr(i + g), bw: T([`That's ${pct(v.r * 12, 0)} a year`, `यानी सालाना ${pct(v.r * 12, 0)}`]), rows: [[L("Interest", "ब्याज"), inr(i)], [L("18% GST", "18% GST"), inr(g)]],
    verdict: T(["If you don't pay in full, you also lose the interest-free period on new purchases until the balance is cleared.", "पूरा न भरने पर नई ख़रीद पर भी ब्याज-मुक्त अवधि ख़त्म, जब तक बकाया न चुके।"]) }; },
  how: L("Daily interest on the unpaid amount plus 18% GST on interest. Late fees not included.", "बकाया पर दैनिक ब्याज + ब्याज पर 18% GST। लेट फ़ीस शामिल नहीं।") },

{ id: "rewards", cat: "card", ic: "🎁", n: L("Card rewards value", "कार्ड रिवॉर्ड का मूल्य"), d: L("Is your card's annual fee worth it?", "क्या सालाना फ़ीस वसूल है?"), k: "credit card rewards points cashback annual fee worth", p: ["sal"], rel: ["mindue"],
  in: [{ id: "s", t: "money", l: L("Monthly card spend", "मासिक कार्ड ख़र्च"), v: 40000 }, { id: "p", t: "num", l: L("Points per ₹100", "₹100 पर पॉइंट"), v: 2 }, { id: "pv", t: "money", l: L("Value of one point (₹)", "एक पॉइंट का मूल्य (₹)"), v: 0.25 }, { id: "f", t: "money", l: L("Annual fee", "सालाना फ़ीस"), v: 1000 }],
  run(v) { const val = v.s * 12 / 100 * v.p * v.pv, net = val - v.f * 1.18;
    return { bl: L("Net value a year", "सालाना शुद्ध मूल्य"), big: inr(net), bw: T([`Effective reward ${pct(val / (v.s * 12) * 100)}`, `प्रभावी रिवॉर्ड ${pct(val / (v.s * 12) * 100)}`]), rows: [[L("Rewards", "रिवॉर्ड"), inr(val)], [L("Fee + GST", "फ़ीस + GST"), inr(v.f * 1.18)]], verdict: net < 0 ? T(["Ask for a fee waiver or switch to a lifetime-free card.", "फ़ीस माफ़ी माँगें या लाइफ़टाइम-फ़्री कार्ड लें।"]) : "" }; },
  how: L("Yearly spend × points rate × point value, minus fee plus 18% GST.", "सालाना ख़र्च × पॉइंट दर × पॉइंट मूल्य, फ़ीस + 18% GST घटाकर।") },

/* ---------------- INSURANCE ---------------- */
{ id: "term", cat: "ins", ic: "☂️", n: L("Term insurance: how much cover?", "टर्म इंश्योरेंस: कितना कवर?"), d: L("Cover your family actually needs", "परिवार को असल में कितना चाहिए"), k: "term insurance cover how much life insurance hlv", p: ["sal", "first", "home"], rel: ["health", "retire", "child"],
  in: [{ id: "i", t: "money", l: L("Your yearly income", "आपकी सालाना आय"), v: 1500000 }, { id: "own", t: "pct", l: L("Spent on yourself (%)", "ख़ुद पर ख़र्च (%)"), v: 25 }, { id: "y", t: "num", l: L("Years until retirement", "रिटायरमेंट तक साल"), v: 28 }, { id: "l", t: "money", l: L("Loans outstanding", "बकाया लोन"), v: 3000000 }, { id: "g", t: "money", l: L("Big goals to fund (education, marriage)", "बड़े लक्ष्य (पढ़ाई, शादी)"), v: 2000000 }, { id: "s", t: "money", l: L("Savings + existing life cover", "बचत + मौजूदा जीवन बीमा"), v: 1000000 }],
  run(v) { const need = v.i * (1 - v.own / 100), rr = .02, pv = need * (1 - Math.pow(1 + rr, -v.y)) / rr, cover = Math.max(0, pv + v.l + v.g - v.s), rnd = Math.ceil(cover / 2500000) * 2500000;
    return { bl: L("Suggested cover", "सुझाया कवर"), big: words(rnd), bw: T([`${(rnd / v.i).toFixed(0)}× your income`, `आपकी आय का ${(rnd / v.i).toFixed(0)} गुना`]), rows: [[L("Income replacement", "आय की भरपाई"), inr(pv)], [L("Loans + goals", "लोन + लक्ष्य"), inr(v.l + v.g)], [L("Minus savings", "बचत घटाएँ"), "−" + inr(v.s)]],
      verdict: T(["Buy pure term cover (no maturity benefit): it's the cheapest per rupee of cover. Mixing insurance with investment usually gives low returns and low cover.", "शुद्ध टर्म कवर लें (मैच्योरिटी लाभ नहीं): सबसे सस्ता। बीमा और निवेश मिलाने से आम तौर पर रिटर्न और कवर दोनों कम।"]) }; },
  how: L("Present value of the income your family would lose (assuming income grows ~2% faster than the discount rate is not counted; we use a 2% real rate), plus loans and goals, minus savings and existing cover. Rounded up to the next ₹25 lakh.", "परिवार की खोने वाली आय का वर्तमान मूल्य (2% वास्तविक दर), + लोन और लक्ष्य, − बचत और मौजूदा कवर। अगले ₹25 लाख तक गोल।") },

{ id: "health", cat: "ins", ic: "🏥", n: L("Health claim: room rent cap", "हेल्थ क्लेम: रूम रेंट सीमा"), d: L("Why claims get cut, and by how much", "क्लेम क्यों और कितना कटता है"), k: "health insurance room rent limit capping proportionate deduction co pay claim", p: ["sal", "sen", "first"], rel: ["term", "complaint"],
  in: [{ id: "b", t: "money", l: L("Total hospital bill", "कुल अस्पताल बिल"), v: 300000 }, { id: "md", t: "money", l: L("Of which medicines, implants, consumables", "इसमें दवाइयाँ, इम्प्लांट, सामान"), v: 80000 }, { id: "lim", t: "money", l: L("Room rent limit in policy (per day)", "पॉलिसी में रूम रेंट सीमा (प्रतिदिन)"), v: 5000 }, { id: "act", t: "money", l: L("Room you took (per day)", "लिया गया कमरा (प्रतिदिन)"), v: 8000 }, { id: "cp", t: "pct", l: L("Co-payment %", "को-पेमेंट %"), v: 0 }],
  run(v) { const ratio = v.act > v.lim ? v.lim / v.act : 1, assoc = v.b - v.md, paid = (v.md + assoc * ratio) * (1 - v.cp / 100), you = v.b - paid;
    return { bl: L("You pay from your pocket", "आप अपनी जेब से भरेंगे"), big: inr(you), bw: T([`Insurer pays ${inr(paid)} (${pct(paid / v.b * 100, 0)})`, `बीमा कंपनी भरेगी ${inr(paid)} (${pct(paid / v.b * 100, 0)})`]), rows: [[L("Proportionate deduction", "आनुपातिक कटौती"), inr(assoc * (1 - ratio))], [L("Co-payment", "को-पेमेंट"), inr((v.md + assoc * ratio) * v.cp / 100)]],
      verdict: ratio < 1 ? T([`⚠️ A room ${pct((v.act / v.lim - 1) * 100, 0)} over your limit cut doctor, nursing and test charges by the same proportion, not just the room rent. Choose a room within your limit or a policy with no room-rent cap.`, `⚠️ सीमा से ${pct((v.act / v.lim - 1) * 100, 0)} महँगे कमरे से डॉक्टर, नर्सिंग, जाँच, सब उसी अनुपात में कटे, सिर्फ़ कमरा नहीं। सीमा के अंदर कमरा लें या बिना रूम-रेंट सीमा वाली पॉलिसी।`]) : T(["✅ Room within limit: no proportionate deduction.", "✅ कमरा सीमा में: आनुपातिक कटौती नहीं।"]) }; },
  how: L("If your room costs more than the policy limit, most 'associated' charges (doctor, nursing, tests, room) are paid in the same ratio as limit ÷ actual. Medicines, implants and consumables are usually exempt. Check your own policy wording.", "कमरा सीमा से महँगा हो तो ज़्यादातर 'संबंधित' ख़र्च (डॉक्टर, नर्सिंग, जाँच, कमरा) सीमा ÷ असल के अनुपात में मिलते हैं। दवाइयाँ, इम्प्लांट आम तौर पर बाहर। अपनी पॉलिसी के शब्द देखें।") },

/* ---------------- BUSINESS ---------------- */
{ id: "gst", cat: "biz", ic: "🧾", n: L("GST calculator", "GST कैलकुलेटर"), d: L("Add or remove GST, CGST/SGST split", "GST जोड़ें या घटाएँ, CGST/SGST"), k: "gst calculator add remove inclusive exclusive cgst sgst igst", p: ["biz"], rel: ["presumptive", "breakeven"],
  in: [{ id: "a", t: "money", l: L("Amount", "रकम"), v: 10000 }, { id: "r", t: "sel", l: L("GST rate", "GST दर"), o: [[0, "0%"], [0.25, "0.25%"], [3, "3%"], [5, "5%"], [18, "18%"], [40, "40%"]], v: 18 }, { id: "m", t: "sel", l: L("The amount is", "रकम है"), o: [["ex", ["Before GST (add GST)", "GST से पहले (GST जोड़ें)"]], ["in", ["Including GST (remove GST)", "GST सहित (GST निकालें)"]]], v: "ex" }, { id: "s", t: "sel", l: L("Sale within the same state?", "क्या बिक्री उसी राज्य में?"), o: YN, v: "yes" }],
  run(v) { const base = v.m === "ex" ? v.a : v.a / (1 + v.r / 100), g = base * v.r / 100;
    return { bl: v.m === "ex" ? L("Total with GST", "GST सहित कुल") : L("Price before GST", "GST से पहले क़ीमत"), big: inr(v.m === "ex" ? base + g : base, 2), bw: T([`GST ${inr(g, 2)}`, `GST ${inr(g, 2)}`]),
      rows: v.s === "yes" ? [[L("CGST", "CGST"), inr(g / 2, 2)], [L("SGST", "SGST"), inr(g / 2, 2)]] : [[L("IGST", "IGST"), inr(g, 2)]],
      verdict: T(["Since 22 Sep 2025 most goods and services are at 5% or 18%, with 40% for luxury and 'sin' goods. Registration is needed above ₹40 lakh turnover for goods (₹20 lakh for services; lower in some states).", "22 सितंबर 2025 से ज़्यादातर सामान और सेवाएँ 5% या 18% पर, लग्ज़री/हानिकारक वस्तुएँ 40%। माल के लिए ₹40 लाख (सेवाओं के लिए ₹20 लाख; कुछ राज्यों में कम) टर्नओवर पर पंजीकरण ज़रूरी।"]) }; },
  how: L("Adding: GST = amount × rate. Removing: base = amount ÷ (1 + rate). Within a state GST splits equally into CGST and SGST; between states it is IGST.", "जोड़ना: GST = रकम × दर। निकालना: मूल = रकम ÷ (1 + दर)। राज्य के अंदर CGST और SGST बराबर; राज्यों के बीच IGST।") },

{ id: "presumptive", cat: "biz", ic: "📊", n: L("Presumptive tax (44AD / 44ADA)", "अनुमानित टैक्स (44AD / 44ADA)"), d: L("Simple tax for small business and freelancers", "छोटे व्यापार और फ़्रीलांसर का आसान टैक्स"), k: "44ad 44ada presumptive freelancer business tax small shop", p: ["biz"], rel: ["gst", "advtax", "itr"],
  in: [{ id: "t", t: "money", l: L("Turnover / gross receipts", "टर्नओवर / कुल प्राप्ति"), v: 3000000 }, { id: "k", t: "sel", l: L("Type", "प्रकार"), o: [["ad", ["Business (44AD)", "व्यापार (44AD)"]], ["ada", ["Professional / freelancer (44ADA)", "प्रोफ़ेशनल / फ़्रीलांसर (44ADA)"]]], v: "ada" }, { id: "dg", t: "pct", l: L("Share received digitally/by bank (%)", "डिजिटल/बैंक से प्राप्ति (%)"), v: 90 }, { id: "o", t: "money", l: L("Other income", "दूसरी आय"), v: 0 }],
  run(v) { const cash = 100 - v.dg <= 5, lim = v.k === "ad" ? (cash ? 30000000 : 20000000) : (cash ? 7500000 : 5000000);
    const prof = v.k === "ad" ? v.t * (v.dg / 100 * .06 + (1 - v.dg / 100) * .08) : v.t * .5, tax = newRegimeTax(prof + v.o).total;
    return { bl: L("Tax (new regime)", "टैक्स (नई व्यवस्था)"), big: inr(tax), bw: T([`On presumed profit of ${inr(prof)}`, `अनुमानित मुनाफ़े ${inr(prof)} पर`]), rows: [[L("Presumed profit", "अनुमानित मुनाफ़ा"), inr(prof)], [L("Turnover limit for you", "आपकी टर्नओवर सीमा"), words(lim)], [L("Eligible?", "पात्र?"), v.t <= lim ? T(["Yes", "हाँ"]) : T(["No: need regular books", "नहीं: पूरा हिसाब ज़रूरी"])]],
      verdict: T(["No need to keep detailed books. You may declare higher profit; declaring lower needs books and an audit.", "विस्तृत खाते नहीं रखने। ज़्यादा मुनाफ़ा घोषित कर सकते हैं; कम दिखाने पर खाते और ऑडिट ज़रूरी।"]) }; },
  how: L("44AD: profit taken as 6% of digital receipts and 8% of cash receipts; limit ₹2 crore (₹3 crore if cash ≤ 5%). 44ADA: 50% of receipts; limit ₹50 lakh (₹75 lakh if cash ≤ 5%).", "44AD: डिजिटल प्राप्ति का 6%, नकद का 8% मुनाफ़ा; सीमा ₹2 करोड़ (नकद ≤ 5% तो ₹3 करोड़)। 44ADA: प्राप्ति का 50%; सीमा ₹50 लाख (नकद ≤ 5% तो ₹75 लाख)।") },

{ id: "breakeven", cat: "biz", ic: "⚖️", n: L("Break-even calculator", "ब्रेक-ईवन कैलकुलेटर"), d: L("Sales needed to cover costs", "लागत निकालने को कितनी बिक्री"), k: "break even profit margin shop business units", p: ["biz"], rel: ["gst", "presumptive"],
  in: [{ id: "f", t: "money", l: L("Fixed costs a month (rent, salaries)", "मासिक स्थिर लागत (किराया, वेतन)"), v: 60000 }, { id: "p", t: "money", l: L("Selling price per unit", "प्रति यूनिट बिक्री मूल्य"), v: 250 }, { id: "c", t: "money", l: L("Cost per unit", "प्रति यूनिट लागत"), v: 150 }],
  run(v) { const cm = v.p - v.c; if (cm <= 0) return { bl: L("Break-even", "ब्रेक-ईवन"), big: "—", bw: T(["Price must be above cost per unit.", "क़ीमत प्रति यूनिट लागत से ज़्यादा हो।"]) };
    const u = Math.ceil(v.f / cm); return { bl: L("Units to sell each month", "हर महीने बेचने हैं"), big: num(u), bw: T([`≈ ${num(Math.ceil(u / 26))} a day (26 days)`, `≈ ${num(Math.ceil(u / 26))} रोज़ (26 दिन)`]), rows: [[L("Sales value", "बिक्री मूल्य"), inr(u * v.p)], [L("Margin per unit", "प्रति यूनिट मार्जिन"), inr(cm) + " (" + pct(cm / v.p * 100, 0) + ")"]] }; },
  how: L("Units = fixed costs ÷ (price − variable cost per unit).", "यूनिट = स्थिर लागत ÷ (क़ीमत − प्रति यूनिट लागत)।") },

/* ---------------- EVERYDAY ---------------- */
{ id: "minbal", cat: "day", ic: "🏧", n: L("Minimum balance penalty check", "मिनिमम बैलेंस जुर्माना जाँच"), d: L("Is your bank still fining you?", "क्या बैंक अब भी जुर्माना काटता है?"), k: "minimum balance penalty charges bank fine average monthly balance zero balance", p: ["first", "sen", "sal"], rel: ["savings", "complaint"],
  in: [{ id: "req", t: "money", l: L("Required average monthly balance", "ज़रूरी औसत मासिक बैलेंस"), v: 10000 }, { id: "avg", t: "money", l: L("Your usual average balance", "आपका आम औसत बैलेंस"), v: 4000 }, { id: "ch", t: "money", l: L("Penalty charged per month (see statement)", "प्रति माह जुर्माना (स्टेटमेंट देखें)"), v: 400 }, { id: "m", t: "num", l: L("Months in a year you fall short", "साल में कितने महीने कम"), v: 8 }],
  run(v) { const y = v.avg < v.req ? v.ch * 1.18 * v.m : 0;
    return { bl: L("You lose every year", "आप हर साल खोते हैं"), big: inr(y), bw: T(["Penalty + 18% GST", "जुर्माना + 18% GST"]), rows: [[L("Shortfall", "कमी"), inr(Math.max(0, v.req - v.avg))], [L("Over 5 years", "5 साल में"), inr(y * 5)]],
      verdict: T(["Every bank must offer a Basic Savings Bank Deposit (BSBD) account with no minimum balance. Most public sector banks have dropped minimum-balance penalties on regular savings accounts. RBI rules: penalties must be proportionate to the shortfall, you must be notified first, and the balance can't go negative because of them.", "हर बैंक को बिना मिनिमम बैलेंस वाला बेसिक सेविंग्स (BSBD) खाता देना ज़रूरी है। ज़्यादातर सरकारी बैंकों ने सामान्य बचत खाते पर जुर्माना हटा दिया है। RBI नियम: जुर्माना कमी के अनुपात में हो, पहले सूचना मिले, और इससे बैलेंस माइनस न हो।"]) }; },
  how: L("Yearly loss = monthly penalty × months short × 1.18 (GST).", "सालाना नुक़सान = मासिक जुर्माना × कमी के महीने × 1.18 (GST)।") },

{ id: "savings", cat: "day", ic: "🐷", n: L("Savings account interest", "बचत खाता ब्याज"), d: L("What your idle balance earns", "पड़े पैसे पर कितना ब्याज"), k: "savings account interest rate idle money sweep", p: ["first", "sen"], rel: ["fd", "minbal", "splitter"],
  in: [{ id: "b", t: "money", l: L("Average balance", "औसत बैलेंस"), v: 200000 }, { id: "r", t: "pct", l: L("Savings rate", "बचत दर"), v: 2.50 }, { id: "f", t: "pct", l: L("FD rate you could get", "मिलने वाली FD दर"), v: 7 }],
  run(v) { const a = v.b * v.r / 100, b = v.b * v.f / 100;
    return { bl: L("Interest a year", "सालाना ब्याज"), big: inr(a), bw: T([`In an FD: ${inr(b)} (+${inr(b - a)})`, `FD में: ${inr(b)} (+${inr(b - a)})`]), rows: [[L("Inflation (4%) eats", "महँगाई (4%) खाती है"), inr(v.b * .04)]],
      verdict: T(["Keep 3–6 months of expenses in savings; consider an auto-sweep FD for the rest. Old regime: savings interest up to ₹10,000 (₹50,000 for seniors, incl. FD) is deductible.", "3–6 महीने का ख़र्च बचत खाते में रखें; बाकी के लिए ऑटो-स्वीप FD देखें। पुरानी व्यवस्था: ₹10,000 तक बचत ब्याज (वरिष्ठ नागरिक ₹50,000, FD सहित) छूट।"]) }; },
  how: L("Simple yearly comparison. Banks calculate savings interest on the daily balance and credit it quarterly.", "सरल सालाना तुलना। बैंक दैनिक बैलेंस पर ब्याज निकालकर तिमाही जमा करते हैं।") },

{ id: "budget", cat: "day", ic: "📒", n: L("Monthly budget planner", "मासिक बजट योजना"), d: L("Split your salary: needs, wants, savings", "सैलरी बाँटें: ज़रूरतें, इच्छाएँ, बचत"), k: "budget 50 30 20 salary plan expenses", p: ["first", "sal"], rel: ["emergency", "sip", "goal"],
  in: [{ id: "i", t: "money", l: L("Monthly take-home", "मासिक हाथ में आय"), v: 70000 }, { id: "rent", t: "money", l: L("Rent / home EMI", "किराया / घर EMI"), v: 18000 }, { id: "emi", t: "money", l: L("Other EMIs", "दूसरी EMI"), v: 5000 }, { id: "home", t: "money", l: L("Groceries, bills, travel, school", "राशन, बिल, यात्रा, स्कूल"), v: 20000 }, { id: "fam", t: "money", l: L("Money sent to family", "परिवार को भेजा पैसा"), v: 5000 }],
  run(v) { const needs = v.rent + v.emi + v.home + v.fam, left = v.i - needs, save = Math.max(0, Math.min(left, v.i * .2));
    return { bl: L("Save / invest each month", "हर महीने बचाएँ / लगाएँ"), big: inr(save), bw: T([`Spending money left: ${inr(Math.max(0, left - save))}`, `ख़र्च के लिए बचा: ${inr(Math.max(0, left - save))}`]),
      rows: [[L("Needs", "ज़रूरतें"), inr(needs) + " (" + pct(needs / v.i * 100, 0) + ")"], [L("EMIs share", "EMI हिस्सा"), pct((v.rent + v.emi) / v.i * 100, 0)]],
      bar: [[L("Needs", "ज़रूरतें"), needs, "#ffffff"], [L("Savings", "बचत"), save, "#41d6a3"], [L("Wants", "इच्छाएँ"), Math.max(0, left - save), "#ffb547"]],
      verdict: needs > v.i * .6 ? T(["⚠️ Needs take over 60% of income. Look at rent and EMIs first: they're the biggest levers.", "⚠️ ज़रूरतें आय के 60% से ज़्यादा। पहले किराया और EMI देखें: सबसे बड़ा फ़र्क़ वहीं।"]) : T(["✅ Healthy split. Automate the saving on salary day.", "✅ अच्छा बँटवारा। सैलरी वाले दिन बचत अपने-आप कटवाएँ।"]) }; },
  how: L("A flexible 50/30/20 approach: aim for 20% savings once essentials are paid.", "लचीला 50/30/20 तरीका: ज़रूरतों के बाद 20% बचत का लक्ष्य।") },

{ id: "emergency", cat: "day", ic: "🧯", n: L("Emergency fund", "इमरजेंसी फ़ंड"), d: L("How much to keep aside", "कितना अलग रखें"), k: "emergency fund job loss savings", p: ["first", "sal", "biz"], rel: ["budget", "savings", "term"],
  in: [{ id: "e", t: "money", l: L("Monthly essential expenses (incl. EMIs)", "मासिक ज़रूरी ख़र्च (EMI सहित)"), v: 45000 }, { id: "j", t: "sel", l: L("Your income is", "आपकी आय"), o: [["s", ["Stable salary", "स्थिर सैलरी"]], ["v", ["Variable / business", "बदलती / व्यापार"]]], v: "s" }, { id: "h", t: "money", l: L("Already saved", "पहले से बचत"), v: 100000 }],
  run(v) { const m = v.j === "s" ? 6 : 9, t = v.e * m;
    return { bl: L("Keep aside", "अलग रखें"), big: inr(t), bw: T([`${m} months of expenses`, `${m} महीने का ख़र्च`]), rows: [[L("Still to save", "अभी बचाना"), inr(Math.max(0, t - v.h))], [L("In 12 months: save monthly", "12 महीने में: मासिक"), inr(Math.max(0, t - v.h) / 12)]],
      verdict: T(["Keep it where you can reach it in a day: savings account, sweep FD or a liquid fund. Have health insurance too, so a hospital bill doesn't wipe it out.", "ऐसी जगह रखें जहाँ एक दिन में मिल जाए: बचत खाता, स्वीप FD या लिक्विड फ़ंड। हेल्थ इंश्योरेंस भी रखें ताकि अस्पताल बिल इसे ख़त्म न करे।"]) }; },
  how: L("6 months for stable salaries, 9 for variable income.", "स्थिर सैलरी पर 6 महीने, बदलती आय पर 9।") },

{ id: "hike", cat: "day", ic: "🚀", n: L("Salary hike calculator", "सैलरी हाइक कैलकुलेटर"), d: L("New CTC and real increase after inflation", "नया CTC और महँगाई के बाद असली बढ़त"), k: "salary hike increment appraisal new ctc job switch", p: ["sal", "first"], rel: ["inhand", "regime"],
  in: [{ id: "c", t: "money", l: L("Current CTC", "मौजूदा CTC"), v: 1000000 }, { id: "h", t: "pct", l: L("Hike %", "हाइक %"), v: 10 }, { id: "i", t: "pct", l: L("Inflation", "महँगाई"), v: 4 }],
  run(v) { const n = v.c * (1 + v.h / 100), t0 = newRegimeTax(Math.max(0, v.c * .9 - STD_NEW)).total, t1 = newRegimeTax(Math.max(0, n * .9 - STD_NEW)).total;
    return { bl: L("New CTC", "नया CTC"), big: inr(n), bw: words(n), rows: [[L("Increase", "बढ़ोतरी"), inr(n - v.c)], [L("Real raise after inflation", "महँगाई के बाद असली बढ़त"), pct(((1 + v.h / 100) / (1 + v.i / 100) - 1) * 100, 1)], [L("Extra tax (approx.)", "अतिरिक्त टैक्स (लगभग)"), inr(t1 - t0)]] }; },
  how: L("Tax estimate assumes ~10% of CTC is employer PF/gratuity and uses the new regime.", "टैक्स अनुमान: CTC का ~10% नियोक्ता PF/ग्रेच्युटी मानकर, नई व्यवस्था।") },

{ id: "gold", cat: "day", ic: "💍", n: L("Gold jewellery price", "सोने के गहने की क़ीमत"), d: L("Making charges and GST, explained", "मेकिंग चार्ज और GST समझें"), k: "gold price jewellery making charges gst 22 carat 24 carat sona", p: ["sal", "sen"], rel: ["goldloan", "capgain"],
  in: [{ id: "g", t: "num", l: L("Weight (grams)", "वज़न (ग्राम)"), v: 10 }, { id: "p", t: "money", l: L("Today's 24K rate per gram (check your jeweller)", "आज का 24K भाव प्रति ग्राम (जौहरी से पूछें)"), v: 12500 }, { id: "k", t: "sel", l: L("Purity", "शुद्धता"), o: [[24, "24K (99.9%)"], [22, "22K (91.6%)"], [18, "18K (75%)"]], v: 22 }, { id: "mc", t: "pct", l: L("Making charges %", "मेकिंग चार्ज %"), v: 12 }],
  run(v) { const val = v.g * v.p * v.k / 24, mk = val * v.mc / 100, gst = (val + mk) * .03 + mk * 0;
    return { bl: L("Total price", "कुल क़ीमत"), big: inr(val + mk + gst), bw: T([`Gold value ${inr(val)}`, `सोने का मूल्य ${inr(val)}`]), rows: [[L("Making charges", "मेकिंग चार्ज"), inr(mk)], [L("GST 3%", "GST 3%"), inr(gst)], [L("Lost if you sell back", "वापस बेचने पर नुक़सान"), inr(mk + gst)]],
      verdict: T(["Buy only BIS-hallmarked jewellery (6-digit HUID). Making charges and GST aren't returned when you sell.", "सिर्फ़ BIS हॉलमार्क (6-अंकीय HUID) वाले गहने लें। बेचने पर मेकिंग चार्ज और GST वापस नहीं मिलते।"]) }; },
  how: L("Value = weight × 24K rate × purity/24. GST 3% on gold value plus making charges (some jewellers charge making separately at 5%).", "मूल्य = वज़न × 24K भाव × शुद्धता/24। सोने के मूल्य + मेकिंग चार्ज पर 3% GST।") },

{ id: "lakh", cat: "day", ic: "🔢", n: L("Lakh–crore converter", "लाख–करोड़ कन्वर्टर"), d: L("Lakh/crore ↔ million/billion", "लाख/करोड़ ↔ मिलियन/बिलियन"), k: "lakh crore million billion convert words", p: ["first", "biz"], rel: ["inflation"],
  in: [{ id: "a", t: "money", l: L("Amount in rupees", "रुपये में रकम"), v: 12500000 }],
  run(v) { return { bl: L("In words", "शब्दों में"), big: words(v.a), bw: inr(v.a), rows: [[L("Millions", "मिलियन"), num(v.a / 1e6, 3) + " million"], [L("Billions", "बिलियन"), num(v.a / 1e9, 4) + " billion"], [L("Lakhs", "लाख"), num(v.a / 1e5, 2)], [L("Crores", "करोड़"), num(v.a / 1e7, 3)]] }; },
  how: L("1 lakh = 100,000; 10 lakh = 1 million; 1 crore = 10 million; 100 crore = 1 billion.", "1 लाख = 1,00,000; 10 लाख = 1 मिलियन; 1 करोड़ = 10 मिलियन; 100 करोड़ = 1 बिलियन।") },

/* ---------------- HELP ---------------- */
{ id: "complaint", cat: "help", ic: "✉️", n: L("Bank complaint letter (RBI Ombudsman)", "बैंक शिकायत पत्र (RBI लोकपाल)"), d: L("Step by step, ready to send. Nothing stored.", "स्टेप बाय स्टेप, भेजने को तैयार। कुछ सेव नहीं होता।"), k: "complaint rbi ombudsman bank shikayat letter cms", p: ["sen", "sal", "first", "biz"], rel: ["fraud", "minbal"], wide: true,
  in: [{ id: "name", t: "txt", l: L("Your name", "आपका नाम"), v: "" }, { id: "bank", t: "txt", l: L("Bank and branch", "बैंक और शाखा"), v: "" }, { id: "acc", t: "txt", l: L("Account / card (last 4 digits only)", "खाता / कार्ड (सिर्फ़ आख़िरी 4 अंक)"), v: "" },
    { id: "type", t: "sel", l: L("Problem", "समस्या"), o: [["charges", ["Wrong or excessive charges", "ग़लत या ज़्यादा शुल्क"]], ["fraud", ["Unauthorised / fraud transaction", "अनधिकृत / धोखाधड़ी लेन-देन"]], ["atm", ["ATM/UPI debit but money not received", "ATM/UPI से कटा पर पैसा नहीं मिला"]], ["loan", ["Loan or recovery agent issue", "लोन या रिकवरी एजेंट की समस्या"]], ["service", ["Poor service / no response", "ख़राब सेवा / जवाब नहीं"]]], v: "charges" },
    { id: "date", t: "txt", l: L("Date of the problem", "समस्या की तारीख़"), v: "" }, { id: "amt", t: "money", l: L("Amount involved", "संबंधित रकम"), v: 0 }, { id: "det", t: "area", l: L("What happened (in short)", "क्या हुआ (संक्षेप में)"), v: "" }, { id: "stage", t: "sel", l: L("Stage", "चरण"), o: [["bank", ["First complaint to the bank", "बैंक को पहली शिकायत"]], ["rbi", ["Bank didn't resolve in 30 days → RBI", "30 दिन में हल नहीं → RBI"]]], v: "bank" }],
  run(v) { const P = { charges: "levied charges that I believe are wrong / not as per RBI rules", fraud: "debited my account through a transaction I did not authorise", atm: "debited my account for a failed ATM/UPI transaction, and the money has not been credited back", loan: "handled my loan / recovery in a way that breaches RBI's Fair Practices Code", service: "not responded to or resolved my request" }[v.type];
    const tat = v.type === "atm" ? "\nAs per RBI's Turnaround Time framework, failed transactions must be reversed within the prescribed time (T+1 to T+5 days), failing which compensation of ₹100 per day of delay is payable." : v.type === "fraud" ? "\nI reported this to the bank promptly. Under RBI's customer liability rules, my liability is zero where the fraud is reported within three working days and I have not been negligent." : "";
    const n = v.name || "[Your name]", b = v.bank || "[Bank, branch]", today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const letter = v.stage === "bank" ?
`To,
The Branch Manager / Grievance Redressal Officer
${b}

Date: ${today}

Subject: Complaint regarding account/card ending ${v.acc || "XXXX"}

Dear Sir/Madam,

I hold an account/card ending ${v.acc || "XXXX"} with your bank. On ${v.date || "[date]"}, the bank ${P}${v.amt ? ", involving " + inr(v.amt) : ""}.

${v.det || "[Brief details]"}${tat}

I request you to resolve this, refund the amount where applicable, and reply in writing with a complaint reference number.

If this is not resolved within 30 days, I will approach the RBI Ombudsman under the Reserve Bank – Integrated Ombudsman Scheme.

Yours faithfully,
${n}` :
`COMPLAINT SUMMARY FOR RBI (file at cms.rbi.org.in, or call 14448)

Complainant: ${n}
Bank / branch: ${b}
Account / card: ending ${v.acc || "XXXX"}
Date of problem: ${v.date || "[date]"}
Amount: ${v.amt ? inr(v.amt) : "—"}

Complaint: The bank ${P}.
${v.det || "[Brief details]"}${tat}

I complained to the bank on [date] (reference no. [ ]). It has not resolved my complaint within 30 days / I am not satisfied with its reply.

Relief sought: Refund of ${v.amt ? inr(v.amt) : "the amount"} with interest/compensation as per RBI rules.

Attach: your complaint to the bank, the bank's reply (if any), statement page showing the transaction.`;
    return { bl: v.stage === "bank" ? L("Your letter to the bank", "बैंक को आपका पत्र") : L("Your RBI complaint summary", "आपका RBI शिकायत सार"), big: v.stage === "bank" ? T(["Step 1: complain to the bank", "चरण 1: बैंक में शिकायत"]) : T(["Step 2: RBI Ombudsman", "चरण 2: RBI लोकपाल"]), pre: letter, copy: true,
      verdict: T(["Never share your full account number, card number, CVV, OTP or PIN with anyone, including in this letter.", "कभी भी पूरा खाता नंबर, कार्ड नंबर, CVV, OTP या PIN किसी को न दें, इस पत्र में भी नहीं।"]) }; },
  how: L("First complain to the bank in writing. If it doesn't reply in 30 days, or you're unhappy with the reply, complain free of charge to the RBI Ombudsman online at cms.rbi.org.in within a year of the bank's reply. Your letter is built in your browser; nothing is sent or saved.",
    "पहले बैंक को लिखित शिकायत दें। 30 दिन में जवाब न मिले या जवाब से संतुष्ट न हों, तो बैंक के जवाब के एक साल के अंदर cms.rbi.org.in पर RBI लोकपाल को मुफ़्त शिकायत करें। पत्र आपके ब्राउज़र में बनता है; कुछ भेजा या सेव नहीं होता।") }
];
const TOOL = Object.fromEntries(TOOLS.map(t => [t.id, t]));

/* ================= LEARN: guides ================= */
const TOPICS = {
  bank: { ic: "🏦", n: ["Banking", "बैंकिंग"] }, loan: { ic: "🏠", n: ["Loans & credit score", "लोन और क्रेडिट स्कोर"] }, card: { ic: "💳", n: ["Credit cards", "क्रेडिट कार्ड"] },
  ins: { ic: "🛡️", n: ["Insurance", "बीमा"] }, inv: { ic: "📈", n: ["Investing basics", "निवेश की बुनियाद"] }, tax: { ic: "🧾", n: ["Tax", "टैक्स"] }, safe: { ic: "🚨", n: ["Fraud & your rights", "धोखाधड़ी और आपके अधिकार"] }, glob: { ic: "🌍", n: ["World events & India", "दुनिया की घटनाएँ और भारत"] }
};
const GUIDES = [
{ id: "fed", tp: "glob", ic: "🇺🇸", upd: ["10 Dec 2026, after the decision", "10 दिसंबर 2026, फ़ैसले के बाद"],
  t: ["US Fed decision, 9 Dec 2026: everything it means for India", "अमेरिकी फ़ेड का फ़ैसला, 9 दिसंबर 2026: भारत पर हर असर"],
  s: ["The Fed raised rates by 0.25% to 4.00–4.25% and signalled two more hikes in 2027. What it does to the rupee, gold, petrol, stocks, FDs, loans, NRIs and students, in simple words.", "फ़ेड ने दर 0.25% बढ़ाकर 4.00–4.25% की और 2027 में दो और बढ़ोतरी के संकेत दिए। रुपया, सोना, पेट्रोल, शेयर, FD, लोन, NRI और छात्रों पर असर, आसान भाषा में।"],
  tools: ["repo", "fd", "gold", "eduloan"],
  src: "US Federal Reserve (FOMC statement and projections, 9 Dec 2026; FOMC calendar; revised 2027 schedule, 12 Nov 2026); CME FedWatch and US Treasury yields as reported by Kiplinger, 8 Dec 2026; Reuters poll of economists, 2 Dec 2026; RBI Monetary Policy Statement, 4 Dec 2026; MoSPI CPI release, 12 Nov 2026; PTI (rupee close, 7 Dec 2026); Reuters via Business Recorder (Sensex and Nifty, 8 Dec 2026); HDFC Sky (FPI flows and Brent, 9 Dec 2026); GoodReturns via Upstox (gold, 7 Dec 2026); Reuters via Yahoo Finance (decision, dot plot and market reaction, 9 Dec 2026)",
  b: [`<div class="callout warn"><b>✅ Result (12:30 am IST, 10 Dec):</b> the Fed <b>raised its rate by 0.25% to 4.00–4.25%</b>. All 12 voting members agreed. Officials' forecasts point to <b>at least two more hikes in 2027</b>, and 8 of the 18 see three. Indian markets react from 9:00 am today.</div>
<h3>What the Fed decided</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>Item</th><th class="n">Result</th></tr>
<tr><td>Fed rate</td><td class="n"><b>4.00–4.25%</b> (was 3.75–4.00%)</td></tr>
<tr><td>Vote</td><td class="n">12–0, no dissent</td></tr>
<tr><td>Hikes this year</td><td class="n">2 (September and December)</td></tr>
<tr><td>Officials' median view for 2027</td><td class="n">At least 2 more hikes; 8 of 18 see 3</td></tr>
<tr><td>First reaction (US, 9 Dec)</td><td class="n">Dollar index +0.4% to 105.12; US 10-year yield 4.95% (−0.06); 2-year 4.79%; US shares about −0.5%; gold slightly lower</td></tr></table></div>
<p>What surprised markets was not the hike but the path ahead: in September, officials did not expect hikes in 2027; now the middle forecast is two. The Fed went ahead despite President Trump publicly asking for a cut.</p>
<h3>In 30 seconds</h3>
<ul><li>The US central bank (the Fed) raised its interest rate by <b>0.25%</b>, from 3.75–4.00% to <b>4.00–4.25%</b>, as expected.</li>
<li>The message on 2027 was <b>tough</b>: more hikes ahead. That usually means a stronger dollar and pressure on the rupee, gold and foreign flows into India.</li>
<li>The Fed does <b>not</b> set your EMI. The RBI does, and it already raised the repo rate by 0.50% to <b>6.00%</b> on 4 December.</li>
<li>Who feels it most: people paying in dollars (students abroad, travellers, importers), people receiving dollars (NRI families, exporters, IT companies), gold buyers, and share market investors.</li></ul>

<h3>What is the Fed, and why does India care?</h3>
<p>The Federal Reserve is America's central bank, like our RBI. It sets the interest rate for the US dollar. Because oil, most world trade and a big share of global savings are priced in dollars, a change in US rates changes where money flows around the world, including into and out of India.</p>
<p>Think of it like this: if a US government bond pays close to 5% with almost no risk, a foreign fund has less reason to take the extra risk of Indian shares or bonds. When that money leaves India, it sells rupees to buy dollars, and the rupee weakens.</p>

<h3>The numbers going in</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>United States</th><th class="n">Latest</th></tr>
<tr><td>Fed rate now</td><td class="n">3.75–4.00%</td></tr>
<tr><td>Expected after tonight</td><td class="n"><b>4.00–4.25%</b></td></tr>
<tr><td>Market odds (CME FedWatch, 8 Dec): +0.25% / +0.50% / no change</td><td class="n">94.9% / 5.1% / 0%</td></tr>
<tr><td>Economists polled by Reuters (2 Dec) expecting +0.25%</td><td class="n">93 of 93</td></tr>
<tr><td>US prices, October: overall / core (month on month)</td><td class="n">+0.4% / +0.3%</td></tr>
<tr><td>Fed's preferred inflation measure (PCE), October, yearly</td><td class="n">3.8% (target 2%)</td></tr>
<tr><td>US jobs added in November / unemployment rate</td><td class="n">−6,000 / 4.0%</td></tr>
<tr><td>US 10-year / 2-year government bond yield (8 Dec)</td><td class="n">5.00% / 4.82%</td></tr>
<tr><td>Chance of one more hike at the next meeting (26–27 Jan 2027)</td><td class="n">about 67%</td></tr></table></div>

<h3>Why is the Fed raising rates?</h3>
<ul><li><b>Prices are rising too fast.</b> US inflation is running close to double the Fed's 2% goal. An oil shock linked to the Iran war pushed up fuel first, and it has since spread to rent and other services.</li>
<li><b>This is a new hiking cycle.</b> The Fed raised rates in September 2026, paused on 28 October (two members wanted a hike even then), and is now expected to raise again.</li>
<li><b>Some officials want to go faster.</b> Governor Christopher Waller has argued for a 0.50% move. Dallas Fed President Lorie Logan has said she favours at least two more hikes. New York Fed President John Williams has said he does not see the need for dramatic action.</li>
<li><b>New chair.</b> Kevin Warsh took over as Fed Chair in May 2026. Tonight's press conference is closely watched for how tough he sounds.</li>
<li><b>Fewer meetings next year.</b> The Fed will take only 7 rate decisions in 2027 (its October 2027 meeting is set aside for strategy). Fewer decision days can make each one move markets more.</li></ul>

<h3>India's side of the story, same week</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>India</th><th class="n">Latest</th></tr>
<tr><td>RBI repo rate (raised 0.50% on 4 Dec, vote 5–1)</td><td class="n"><b>6.00%</b></td></tr>
<tr><td>Standing deposit facility / MSF and bank rate</td><td class="n">5.75% / 6.25%</td></tr>
<tr><td>RBI stance</td><td class="n">Calibrated tightening</td></tr>
<tr><td>Retail inflation, October (food inflation)</td><td class="n">6.09% (8.94%)</td></tr>
<tr><td>RBI's growth forecast for FY 2026-27</td><td class="n">7.5%</td></tr>
<tr><td>India 10-year government bond yield (after RBI, 4 Dec)</td><td class="n">about 7.38%</td></tr>
<tr><td>Rupee per US dollar (close, 7 Dec)</td><td class="n">₹92.72</td></tr>
<tr><td>Sensex / Nifty 50 (close, 8 Dec)</td><td class="n">84,406.94 / 25,935.35</td></tr>
<tr><td>Brent crude (9 Dec morning)</td><td class="n">about $90.5 a barrel</td></tr>
<tr><td>24K gold, retail (7 Dec)</td><td class="n">₹1,30,860 per 10 g</td></tr>
<tr><td>Foreign investors (FPIs) in Indian shares</td><td class="n">Record $16.7 bn in Nov; net buyers of about $1.7 bn so far in Dec</td></tr></table></div>
<p>The gap between India's and America's 10-year bond yields is now only about <b>2.4 percentage points</b> (7.38% vs 5.00%). The smaller this gap, the less extra reward a foreign investor gets for choosing India, which is why every US hike matters here.</p>

<h3>How a Fed hike travels to India</h3>
<ol><li><b>US rates go up</b> → US bonds and savings pay more.</li>
<li><b>The dollar gets stronger</b> → money is attracted to the US.</li>
<li><b>Some foreign money leaves India</b> → FPIs sell Indian shares and bonds and convert rupees to dollars.</li>
<li><b>The rupee weakens</b> → oil, gold, electronics and anything imported costs more in rupees.</li>
<li><b>Prices in India face upward pressure</b> → the RBI has less room to cut rates and may keep them high for longer.</li></ol>
<p>The RBI can soften steps 3 and 4 by selling dollars from India's foreign exchange reserves to steady the rupee, and it has done so this year.</p>

<h3>Every way it touches your money</h3>

<h3>💱 Rupee</h3>
<p>A 0.25% hike is already priced in, so the rupee's move depends on the Fed's message. A tough message usually weakens the rupee; a softer one can help it. The rupee had its best month in eight years in November (up about 3%) after hitting a record low earlier in 2026. What a move means in real money:</p>
<div style="overflow-x:auto"><table class="t"><tr><th>If ₹ per $ is…</th><th class="n">$1,000</th><th class="n">$50,000 (a year of US fees)</th><th class="n">$2,00,000</th></tr>
<tr><td>₹92.72 (7 Dec close)</td><td class="n">₹92,720</td><td class="n">₹46.36 lakh</td><td class="n">₹1.85 crore</td></tr>
<tr><td>₹94.00</td><td class="n">₹94,000</td><td class="n">₹47.00 lakh</td><td class="n">₹1.88 crore</td></tr>
<tr><td>₹95.00</td><td class="n">₹95,000</td><td class="n">₹47.50 lakh</td><td class="n">₹1.90 crore</td></tr></table></div>
<p class="meta">These are examples to show the effect, not forecasts.</p>

<h3>🏠 Home, car and personal loans</h3>
<p>The Fed does not change your EMI directly. Your floating-rate loan follows the RBI's repo rate, which went up 0.50% on 4 December. On a <b>₹50 lakh home loan for 20 years</b>, a rate going from 8.00% to 8.50% lifts the EMI from about <b>₹41,822 to ₹43,391</b>, roughly <b>₹1,569 more a month</b>, at your next reset (or your bank stretches the tenure instead). A tough Fed makes an RBI rate cut less likely in the coming months; some bank economists already expect another 0.25–0.50% of RBI hikes.</p>

<h3>🏦 Fixed deposits and small savings</h3>
<p>Good news for savers. When the RBI raises rates, banks usually raise FD rates within weeks. The government announces PPF, SSY, NSC and other small-savings rates for January–March around 31 December. A firm Fed keeps the pressure for higher Indian rates on. Compare current bank rates on our <a href="#rates">FD rates page</a>.</p>

<h3>🥇 Gold and silver</h3>
<p>Higher US rates and a stronger dollar usually pull the global gold price down, because gold pays no interest. But in India a weaker rupee pushes the rupee price back up, so Indian prices often fall less than global prices. Gold dipped on 7 December as traders booked profits before the Fed, during the wedding season. See <a href="#gold">today's gold rate</a>.</p>

<h3>⛽ Petrol, diesel and LPG</h3>
<p>India imports most of its crude oil and pays in dollars. A weaker rupee makes the same barrel cost more. Brent eased to about $90.5 a barrel on 9 December from about $96 on 2 December. Pump prices in India are not changed daily for a Fed decision, but a costlier import bill adds to pressure on oil companies and the government. See <a href="#crude">crude oil price</a>.</p>

<h3>📈 Shares, mutual funds and SIPs</h3>
<ul><li><b>Foreign money:</b> the biggest channel. After a record $16.7 billion inflow in November, any shift to selling would weigh on the Sensex and Nifty. (FPIs sold ₹10,230 crore on 8 December, mostly in one large block deal.)</li>
<li><b>IT companies</b> (TCS, Infosys, Wipro, HCLTech, Tech Mahindra…): much of their income comes from US clients. A weaker rupee lifts their rupee earnings, but higher US rates can make clients cut tech spending. The Nifty IT index fell nearly 3% on 2 December on US rate worries.</li>
<li><b>Exporters</b> (pharma, specialty chemicals, textiles): usually gain from a weaker rupee.</li>
<li><b>Oil users</b> (airlines, paints, oil marketing companies): hurt when the rupee weakens or crude rises.</li>
<li><b>Banks, real estate and autos:</b> sensitive to the RBI's rate path, which a tough Fed keeps higher.</li>
<li><b>SIPs:</b> one Fed decision does not change how an SIP works. When prices fall, the same monthly amount buys more units.</li></ul>

<h3>📄 Bonds and debt funds</h3>
<p>When yields rise, existing bond prices fall, so debt fund values (NAVs) can dip for a while. New money put into bonds or debt funds locks in the higher yields.</p>

<h3>✈️ NRIs and families receiving money from abroad</h3>
<p>A weaker rupee means more rupees for every dollar sent home. NRIs living in the US also earn more on US savings when the Fed hikes. Families in India relying on remittances benefit from a weaker rupee.</p>

<h3>🎓 Students abroad and parents paying fees</h3>
<p>Fees, rent and living costs abroad rise in rupee terms when the rupee falls (see the table above: ₹64,000 more on $50,000 if the rupee goes from 92.72 to 94). Education loans in India are mostly linked to the repo rate, which has risen. Plan with our <a href="#t-eduloan">education loan EMI calculator</a>.</p>

<h3>🌍 Foreign travel and online shopping in dollars</h3>
<p>Trips abroad, foreign hotel bookings, international card payments and dollar subscriptions all cost more when the rupee weakens.</p>

<h3>🏭 Businesses</h3>
<p>Companies that borrowed in dollars pay more, both in interest and in rupees per dollar. Importers pay more; many hedge with currency futures. Exporters gain.</p>

<h3>The four possible outcomes, and which one happened</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>Outcome</th><th class="n">Market odds</th><th>What usually follows in India</th></tr>
<tr><td><b>+0.25%</b>, calm message (one more hike or fewer in 2027)</td><td class="n" rowspan="2">≈95%</td><td>Little change, maybe relief: rupee steady, shares calm.</td></tr>
<tr><td><b>+0.25%</b>, tough message (two or more hikes in 2027) <b>✅ this happened</b></td><td>Dollar up, rupee weaker, foreign selling, gold softer globally, IT shares under pressure.</td></tr>
<tr><td><b>+0.50%</b></td><td class="n">≈5%</td><td>A sharper version of the above.</td></tr>
<tr><td><b>No change</b></td><td class="n">≈0%</td><td>Dollar down, rupee and gold up, shares rally.</td></tr></table></div>
<p class="meta">These are common patterns, not predictions. Markets can react in unexpected ways.</p>

<h3>What to watch, in India time</h3>
<ul><li>✅ <b>Thu 10 Dec, 12:30 am:</b> Fed decision, statement and "dot plot" (each official's rate forecast for 2027).</li>
<li>✅ <b>Thu 10 Dec, 1:00 am:</b> Kevin Warsh's press conference.</li>
<li><b>Thu 10 Dec, 9:00 am / 9:15 am:</b> rupee market opens / Sensex and Nifty open with the first reaction.</li>
<li><b>Thu 10 Dec, 7:00 pm:</b> US inflation for November.</li>
<li><b>Mon 14 Dec, 4:00 pm:</b> India's retail inflation for November.</li>
<li><b>Thu 28 Jan 2027, 12:30 am:</b> next Fed decision (meeting on 26–27 January).</li></ul>

<h3>Words you'll hear tonight</h3>
<ul><li><b>FOMC:</b> the Fed committee that votes on rates.</li>
<li><b>Basis point (bp):</b> one hundredth of a percent. 25 bp = 0.25%.</li>
<li><b>Fed funds rate:</b> the rate US banks charge each other overnight; the Fed sets a target range for it.</li>
<li><b>Dot plot:</b> a chart where each official marks where they think rates will be.</li>
<li><b>Hawkish / dovish:</b> hawkish = leaning to higher rates to fight prices; dovish = leaning to lower rates to support jobs.</li>
<li><b>FPI:</b> foreign portfolio investor, a foreign fund buying Indian shares or bonds.</li>
<li><b>Bond yield:</b> the yearly return a bond pays at today's price.</li></ul>

<h3>Questions people ask</h3>
<p><b>Will my EMI go up because of the Fed?</b> Not directly. Your EMI follows the RBI's repo rate. But a tough Fed makes it harder for the RBI to cut.</p>
<p><b>Does a Fed hike crash the Sensex?</b> Not necessarily. A hike that is fully expected often causes little movement. Surprises in the message matter more than the hike.</p>
<p><b>Why does the rupee fall when US rates rise?</b> Higher US returns pull money towards dollars. Selling rupees to buy dollars weakens the rupee.</p>
<p><b>Is gold going to fall?</b> No one can say. Globally, higher US rates are usually negative for gold, but a weaker rupee supports the Indian price.</p>
<p><b>I'm an NRI. Does this help me?</b> If the rupee weakens, each dollar or dirham sent home buys more rupees. Whether to time a transfer is your call.</p>
<div class="callout">Information only. Wisecrest does not give investment advice or predictions. Check figures with your bank or adviser before acting.</div>`,
`<div class="callout warn"><b>✅ नतीजा (10 दिसंबर, रात 12:30 बजे IST):</b> फ़ेड ने <b>दर 0.25% बढ़ाकर 4.00–4.25%</b> की। सभी 12 वोटिंग सदस्य सहमत। अधिकारियों के अनुमान <b>2027 में कम से कम दो और बढ़ोतरी</b> दिखाते हैं, 18 में से 8 तीन मानते हैं। भारतीय बाज़ार आज सुबह 9 बजे से प्रतिक्रिया देंगे।</div>
<h3>फ़ेड ने क्या तय किया</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>मुद्दा</th><th class="n">नतीजा</th></tr>
<tr><td>फ़ेड दर</td><td class="n"><b>4.00–4.25%</b> (पहले 3.75–4.00%)</td></tr>
<tr><td>वोट</td><td class="n">12–0, कोई असहमति नहीं</td></tr>
<tr><td>इस साल बढ़ोतरी</td><td class="n">2 (सितंबर और दिसंबर)</td></tr>
<tr><td>2027 के लिए अधिकारियों का मध्य अनुमान</td><td class="n">कम से कम 2 और बढ़ोतरी; 18 में से 8 तीन मानते हैं</td></tr>
<tr><td>पहली प्रतिक्रिया (अमेरिका, 9 दिसंबर)</td><td class="n">डॉलर इंडेक्स +0.4%, 105.12; अमेरिकी 10-साल यील्ड 4.95% (−0.06); 2-साल 4.79%; अमेरिकी शेयर लगभग −0.5%; सोना थोड़ा नीचे</td></tr></table></div>
<p>बाज़ार को बढ़ोतरी ने नहीं, आगे के रास्ते ने चौंकाया: सितंबर में अधिकारी 2027 में कोई बढ़ोतरी नहीं मान रहे थे; अब मध्य अनुमान दो का है। राष्ट्रपति ट्रंप की कटौती की सार्वजनिक माँग के बावजूद फ़ेड ने दर बढ़ाई।</p>
<h3>30 सेकंड में</h3>
<ul><li>अमेरिका के केंद्रीय बैंक (फ़ेड) ने ब्याज दर <b>0.25%</b> बढ़ाकर 3.75–4.00% से <b>4.00–4.25%</b> की, जैसी उम्मीद थी।</li>
<li>2027 का संदेश <b>सख़्त</b> रहा: आगे और बढ़ोतरी। इससे आम तौर पर डॉलर मज़बूत होता है और रुपये, सोने और भारत में विदेशी निवेश पर दबाव पड़ता है।</li>
<li>आपकी EMI फ़ेड <b>तय नहीं</b> करता, RBI करता है, और उसने 4 दिसंबर को रेपो 0.50% बढ़ाकर <b>6.00%</b> कर दिया है।</li>
<li>सबसे ज़्यादा असर: डॉलर में ख़र्च करने वाले (विदेश में पढ़ रहे छात्र, यात्री, आयातक), डॉलर पाने वाले (NRI परिवार, निर्यातक, IT कंपनियाँ), सोना ख़रीदने वाले और शेयर निवेशक।</li></ul>

<h3>फ़ेड क्या है, और भारत को फ़र्क़ क्यों पड़ता है?</h3>
<p>फ़ेडरल रिज़र्व अमेरिका का केंद्रीय बैंक है, हमारे RBI जैसा। यह डॉलर की ब्याज दर तय करता है। तेल, ज़्यादातर अंतरराष्ट्रीय व्यापार और दुनिया की बड़ी बचत डॉलर में है, इसलिए अमेरिकी दर बदलते ही दुनिया में पैसे का बहाव बदलता है, भारत में आना-जाना भी।</p>
<p>ऐसे समझें: अगर अमेरिकी सरकारी बॉन्ड लगभग बिना जोखिम के क़रीब 5% दे रहा है, तो विदेशी फ़ंड के पास भारतीय शेयरों या बॉन्ड का अतिरिक्त जोखिम लेने की वजह कम हो जाती है। यह पैसा भारत से निकलता है तो रुपये बेचकर डॉलर ख़रीदे जाते हैं, और रुपया कमज़ोर होता है।</p>

<h3>फ़ैसले से पहले के आँकड़े</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>अमेरिका</th><th class="n">ताज़ा</th></tr>
<tr><td>फ़ेड दर अभी</td><td class="n">3.75–4.00%</td></tr>
<tr><td>आज रात के बाद अपेक्षित</td><td class="n"><b>4.00–4.25%</b></td></tr>
<tr><td>बाज़ार की संभावना (CME FedWatch, 8 दिसंबर): +0.25% / +0.50% / कोई बदलाव नहीं</td><td class="n">94.9% / 5.1% / 0%</td></tr>
<tr><td>Reuters सर्वे (2 दिसंबर) में +0.25% मानने वाले अर्थशास्त्री</td><td class="n">93 में से 93</td></tr>
<tr><td>अमेरिकी महँगाई, अक्टूबर: कुल / कोर (मासिक)</td><td class="n">+0.4% / +0.3%</td></tr>
<tr><td>फ़ेड का पसंदीदा महँगाई माप (PCE), अक्टूबर, सालाना</td><td class="n">3.8% (लक्ष्य 2%)</td></tr>
<tr><td>नवंबर में अमेरिका में नई नौकरियाँ / बेरोज़गारी दर</td><td class="n">−6,000 / 4.0%</td></tr>
<tr><td>अमेरिकी 10-साल / 2-साल सरकारी बॉन्ड यील्ड (8 दिसंबर)</td><td class="n">5.00% / 4.82%</td></tr>
<tr><td>अगली बैठक (26–27 जनवरी 2027) में एक और बढ़ोतरी की संभावना</td><td class="n">लगभग 67%</td></tr></table></div>

<h3>फ़ेड दरें क्यों बढ़ा रहा है?</h3>
<ul><li><b>महँगाई बहुत तेज़ है।</b> अमेरिकी महँगाई फ़ेड के 2% लक्ष्य से लगभग दोगुनी चल रही है। ईरान युद्ध से जुड़े तेल झटके ने पहले ईंधन महँगा किया, फिर असर किराये और दूसरी सेवाओं तक फैल गया।</li>
<li><b>नया बढ़ोतरी का दौर।</b> फ़ेड ने सितंबर 2026 में दर बढ़ाई, 28 अक्टूबर को रोकी (तब भी दो सदस्य बढ़ोतरी चाहते थे), और अब फिर बढ़ाने की उम्मीद है।</li>
<li><b>कुछ अधिकारी तेज़ी चाहते हैं।</b> गवर्नर क्रिस्टोफ़र वॉलर 0.50% के पक्ष में बोले हैं। डैलस फ़ेड की प्रेसिडेंट लॉरी लोगन कम से कम दो और बढ़ोतरी चाहती हैं। न्यूयॉर्क फ़ेड के प्रेसिडेंट जॉन विलियम्स को बड़े क़दम की ज़रूरत नहीं दिखती।</li>
<li><b>नए चेयरमैन।</b> केविन वॉर्श मई 2026 में फ़ेड चेयरमैन बने। आज की प्रेस कॉन्फ़्रेंस में उनका रुख़ कितना सख़्त है, यह सब देखेंगे।</li>
<li><b>अगले साल कम बैठकें।</b> 2027 में फ़ेड सिर्फ़ 7 बार दर पर फ़ैसला करेगा (अक्टूबर 2027 की बैठक रणनीति के लिए)। कम फ़ैसले = हर फ़ैसले पर बाज़ार में ज़्यादा हलचल हो सकती है।</li></ul>

<h3>इसी हफ़्ते भारत की तस्वीर</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>भारत</th><th class="n">ताज़ा</th></tr>
<tr><td>RBI रेपो रेट (4 दिसंबर को 0.50% बढ़ा, वोट 5–1)</td><td class="n"><b>6.00%</b></td></tr>
<tr><td>स्टैंडिंग डिपॉज़िट फ़ैसिलिटी / MSF और बैंक रेट</td><td class="n">5.75% / 6.25%</td></tr>
<tr><td>RBI का रुख़</td><td class="n">कैलिब्रेटेड टाइटनिंग</td></tr>
<tr><td>खुदरा महँगाई, अक्टूबर (खाद्य महँगाई)</td><td class="n">6.09% (8.94%)</td></tr>
<tr><td>FY 2026-27 के लिए RBI का विकास अनुमान</td><td class="n">7.5%</td></tr>
<tr><td>भारत 10-साल सरकारी बॉन्ड यील्ड (RBI के बाद, 4 दिसंबर)</td><td class="n">लगभग 7.38%</td></tr>
<tr><td>रुपया प्रति डॉलर (बंद भाव, 7 दिसंबर)</td><td class="n">₹92.72</td></tr>
<tr><td>सेंसेक्स / निफ़्टी 50 (बंद, 8 दिसंबर)</td><td class="n">84,406.94 / 25,935.35</td></tr>
<tr><td>ब्रेंट कच्चा तेल (9 दिसंबर सुबह)</td><td class="n">लगभग $90.5 प्रति बैरल</td></tr>
<tr><td>24 कैरेट सोना, खुदरा (7 दिसंबर)</td><td class="n">₹1,30,860 प्रति 10 ग्राम</td></tr>
<tr><td>भारतीय शेयरों में विदेशी निवेशक (FPI)</td><td class="n">नवंबर में रिकॉर्ड $16.7 अरब; दिसंबर में अब तक लगभग $1.7 अरब शुद्ध ख़रीद</td></tr></table></div>
<p>भारत और अमेरिका की 10-साल बॉन्ड यील्ड का फ़र्क़ अब सिर्फ़ लगभग <b>2.4 प्रतिशत अंक</b> है (7.38% बनाम 5.00%)। फ़र्क़ जितना कम, विदेशी निवेशक को भारत चुनने का अतिरिक्त फ़ायदा उतना कम, इसीलिए हर अमेरिकी बढ़ोतरी यहाँ मायने रखती है।</p>

<h3>फ़ेड की बढ़ोतरी भारत तक कैसे पहुँचती है</h3>
<ol><li><b>अमेरिकी दरें बढ़ती हैं</b> → अमेरिकी बॉन्ड और बचत पर ज़्यादा रिटर्न।</li>
<li><b>डॉलर मज़बूत होता है</b> → पैसा अमेरिका की ओर खिंचता है।</li>
<li><b>कुछ विदेशी पैसा भारत से निकलता है</b> → FPI भारतीय शेयर-बॉन्ड बेचकर रुपये को डॉलर में बदलते हैं।</li>
<li><b>रुपया कमज़ोर होता है</b> → तेल, सोना, इलेक्ट्रॉनिक्स और हर आयातित चीज़ रुपये में महँगी।</li>
<li><b>भारत में क़ीमतों पर दबाव</b> → RBI के पास दर घटाने की गुंजाइश कम, दरें लंबे समय तक ऊँची रह सकती हैं।</li></ol>
<p>RBI अपने विदेशी मुद्रा भंडार से डॉलर बेचकर रुपये को सँभाल सकता है, और इस साल उसने ऐसा किया भी है।</p>

<h3>आपके पैसे पर हर असर</h3>

<h3>💱 रुपया</h3>
<p>0.25% की बढ़ोतरी पहले से अनुमानित है, इसलिए रुपये की चाल फ़ेड के संदेश पर टिकी है। सख़्त संदेश से रुपया आम तौर पर कमज़ोर होता है; नरम संदेश से सहारा मिल सकता है। 2026 में रिकॉर्ड निचले स्तर के बाद नवंबर में रुपया लगभग 3% मज़बूत हुआ, आठ साल का सबसे अच्छा महीना। असली पैसों में फ़र्क़:</p>
<div style="overflow-x:auto"><table class="t"><tr><th>अगर ₹ प्रति $…</th><th class="n">$1,000</th><th class="n">$50,000 (अमेरिका में एक साल की फ़ीस)</th><th class="n">$2,00,000</th></tr>
<tr><td>₹92.72 (7 दिसंबर बंद)</td><td class="n">₹92,720</td><td class="n">₹46.36 लाख</td><td class="n">₹1.85 करोड़</td></tr>
<tr><td>₹94.00</td><td class="n">₹94,000</td><td class="n">₹47.00 लाख</td><td class="n">₹1.88 करोड़</td></tr>
<tr><td>₹95.00</td><td class="n">₹95,000</td><td class="n">₹47.50 लाख</td><td class="n">₹1.90 करोड़</td></tr></table></div>
<p class="meta">ये असर समझाने के उदाहरण हैं, अनुमान नहीं।</p>

<h3>🏠 होम, कार और पर्सनल लोन</h3>
<p>फ़ेड आपकी EMI सीधे नहीं बदलता। फ़्लोटिंग लोन RBI के रेपो रेट से चलता है, जो 4 दिसंबर को 0.50% बढ़ा। <b>₹50 लाख, 20 साल</b> के होम लोन पर दर 8.00% से 8.50% होने पर EMI लगभग <b>₹41,822 से ₹43,391</b>, यानी अगले रीसेट पर <b>लगभग ₹1,569 महीना ज़्यादा</b> (या बैंक अवधि बढ़ा देता है)। सख़्त फ़ेड से आने वाले महीनों में RBI की कटौती की संभावना और कम होती है; कुछ बैंक अर्थशास्त्री RBI की 0.25–0.50% और बढ़ोतरी मान रहे हैं।</p>

<h3>🏦 FD और छोटी बचत</h3>
<p>बचत करने वालों के लिए अच्छी ख़बर। RBI दर बढ़ाता है तो बैंक आम तौर पर कुछ हफ़्तों में FD दरें बढ़ाते हैं। जनवरी–मार्च की PPF, SSY, NSC आदि दरें सरकार 31 दिसंबर के आसपास घोषित करती है। सख़्त फ़ेड भारत में ऊँची दरों का दबाव बनाए रखता है। ताज़ा बैंक दरें हमारे <a href="#rates">FD रेट पेज</a> पर देखें।</p>

<h3>🥇 सोना और चाँदी</h3>
<p>ऊँची अमेरिकी दरें और मज़बूत डॉलर आम तौर पर विदेशी बाज़ार में सोने को नीचे खींचते हैं, क्योंकि सोने पर ब्याज नहीं मिलता। लेकिन भारत में कमज़ोर रुपया रुपये वाली क़ीमत को फिर ऊपर धकेलता है, इसलिए भारतीय भाव अक्सर कम गिरते हैं। शादियों के मौसम में 7 दिसंबर को फ़ेड से पहले मुनाफ़ावसूली से सोना फिसला। <a href="#gold">आज का सोने का भाव</a> देखें।</p>

<h3>⛽ पेट्रोल, डीज़ल और LPG</h3>
<p>भारत ज़्यादातर कच्चा तेल आयात करता है और डॉलर में चुकाता है। कमज़ोर रुपये से वही बैरल महँगा पड़ता है। ब्रेंट 2 दिसंबर के लगभग $96 से 9 दिसंबर को लगभग $90.5 पर आया। फ़ेड के फ़ैसले पर पंप के भाव रोज़ नहीं बदलते, लेकिन महँगा आयात बिल तेल कंपनियों और सरकार पर दबाव बढ़ाता है। <a href="#crude">कच्चे तेल का भाव</a> देखें।</p>

<h3>📈 शेयर, म्यूचुअल फ़ंड और SIP</h3>
<ul><li><b>विदेशी पैसा:</b> सबसे बड़ा रास्ता। नवंबर में रिकॉर्ड $16.7 अरब आने के बाद अगर बिकवाली शुरू हुई तो सेंसेक्स-निफ़्टी पर दबाव पड़ेगा। (8 दिसंबर को FPI ने ₹10,230 करोड़ बेचे, ज़्यादातर एक बड़ी ब्लॉक डील में।)</li>
<li><b>IT कंपनियाँ</b> (TCS, Infosys, Wipro, HCLTech, Tech Mahindra…): कमाई का बड़ा हिस्सा अमेरिकी ग्राहकों से। कमज़ोर रुपया रुपये में कमाई बढ़ाता है, लेकिन ऊँची अमेरिकी दरें ग्राहकों का टेक ख़र्च घटा सकती हैं। अमेरिकी दरों की चिंता में 2 दिसंबर को निफ़्टी IT लगभग 3% गिरा।</li>
<li><b>निर्यातक</b> (फ़ार्मा, स्पेशलिटी केमिकल, टेक्सटाइल): कमज़ोर रुपये से आम तौर पर फ़ायदा।</li>
<li><b>तेल पर निर्भर</b> (एयरलाइंस, पेंट, तेल विपणन कंपनियाँ): कमज़ोर रुपये या महँगे कच्चे तेल से नुकसान।</li>
<li><b>बैंक, रियल एस्टेट और ऑटो:</b> RBI की दरों पर निर्भर, जिन्हें सख़्त फ़ेड ऊँचा रखता है।</li>
<li><b>SIP:</b> एक फ़ेड फ़ैसले से SIP का तरीका नहीं बदलता। भाव गिरें तो उसी रकम में ज़्यादा यूनिट मिलती हैं।</li></ul>

<h3>📄 बॉन्ड और डेट फ़ंड</h3>
<p>यील्ड बढ़ने पर पुराने बॉन्ड के दाम गिरते हैं, इसलिए डेट फ़ंड का NAV कुछ समय के लिए घट सकता है। नया पैसा ऊँची यील्ड पर लगता है।</p>

<h3>✈️ NRI और विदेश से पैसा पाने वाले परिवार</h3>
<p>कमज़ोर रुपया = हर भेजे गए डॉलर पर ज़्यादा रुपये। अमेरिका में रहने वाले NRI को फ़ेड की बढ़ोतरी से वहाँ की बचत पर भी ज़्यादा ब्याज मिलता है। विदेश से आने वाले पैसे पर निर्भर परिवारों को कमज़ोर रुपये से फ़ायदा।</p>

<h3>🎓 विदेश में पढ़ रहे छात्र और फ़ीस भरने वाले माता-पिता</h3>
<p>रुपया गिरे तो विदेश की फ़ीस, किराया और ख़र्च रुपये में बढ़ जाते हैं (ऊपर की तालिका: रुपया 92.72 से 94 हुआ तो $50,000 पर ₹64,000 ज़्यादा)। भारत में एजुकेशन लोन ज़्यादातर रेपो से जुड़े हैं, जो बढ़ चुका है। हमारे <a href="#t-eduloan">एजुकेशन लोन EMI कैलकुलेटर</a> से हिसाब लगाएँ।</p>

<h3>🌍 विदेश यात्रा और डॉलर में ऑनलाइन ख़रीद</h3>
<p>विदेश यात्रा, विदेशी होटल बुकिंग, अंतरराष्ट्रीय कार्ड पेमेंट और डॉलर वाले सब्सक्रिप्शन, रुपया कमज़ोर होने पर सब महँगे।</p>

<h3>🏭 कारोबार</h3>
<p>डॉलर में उधार लेने वाली कंपनियों को ब्याज और रुपये, दोनों में ज़्यादा चुकाना पड़ता है। आयातक ज़्यादा चुकाते हैं; कई करेंसी फ़्यूचर्स से हेज करते हैं। निर्यातकों को फ़ायदा।</p>

<h3>चार संभावित नतीजे, और क्या हुआ</h3>
<div style="overflow-x:auto"><table class="t"><tr><th>नतीजा</th><th class="n">बाज़ार की संभावना</th><th>भारत में आम तौर पर क्या होता है</th></tr>
<tr><td><b>+0.25%</b>, नरम संदेश (2027 में एक या कम बढ़ोतरी)</td><td class="n" rowspan="2">≈95%</td><td>ज़्यादा हलचल नहीं, शायद राहत: रुपया स्थिर, शेयर शांत।</td></tr>
<tr><td><b>+0.25%</b>, सख़्त संदेश (2027 में दो या ज़्यादा बढ़ोतरी) <b>✅ यही हुआ</b></td><td>डॉलर ऊपर, रुपया कमज़ोर, विदेशी बिकवाली, विदेश में सोना नरम, IT शेयरों पर दबाव।</td></tr>
<tr><td><b>+0.50%</b></td><td class="n">≈5%</td><td>ऊपर वाला असर, और तेज़।</td></tr>
<tr><td><b>कोई बदलाव नहीं</b></td><td class="n">≈0%</td><td>डॉलर नीचे, रुपया और सोना ऊपर, शेयरों में तेज़ी।</td></tr></table></div>
<p class="meta">ये आम रुझान हैं, भविष्यवाणी नहीं। बाज़ार अप्रत्याशित ढंग से भी चल सकता है।</p>

<h3>क्या देखें, भारतीय समय में</h3>
<ul><li>✅ <b>गुरु 10 दिसंबर, रात 12:30:</b> फ़ेड का फ़ैसला, बयान और "डॉट प्लॉट" (2027 की दरों पर हर अधिकारी का अनुमान)।</li>
<li>✅ <b>गुरु 10 दिसंबर, रात 1:00:</b> केविन वॉर्श की प्रेस कॉन्फ़्रेंस।</li>
<li><b>गुरु 10 दिसंबर, सुबह 9:00 / 9:15:</b> करेंसी बाज़ार / सेंसेक्स-निफ़्टी खुलते ही पहली प्रतिक्रिया।</li>
<li><b>गुरु 10 दिसंबर, शाम 7:00:</b> नवंबर की अमेरिकी महँगाई।</li>
<li><b>सोम 14 दिसंबर, शाम 4:00:</b> नवंबर की भारतीय खुदरा महँगाई।</li>
<li><b>गुरु 28 जनवरी 2027, रात 12:30:</b> अगला फ़ेड फ़ैसला (बैठक 26–27 जनवरी)।</li></ul>

<h3>आज रात सुनाई देने वाले शब्द</h3>
<ul><li><b>FOMC:</b> फ़ेड की वह समिति जो दरों पर वोट करती है।</li>
<li><b>बेसिस पॉइंट (bp):</b> एक प्रतिशत का सौवाँ हिस्सा। 25 bp = 0.25%।</li>
<li><b>फ़ेड फ़ंड्स रेट:</b> अमेरिकी बैंक एक-दूसरे को रातभर के लिए जिस दर पर उधार देते हैं; फ़ेड इसकी एक सीमा तय करता है।</li>
<li><b>डॉट प्लॉट:</b> चार्ट जिसमें हर अधिकारी बताता है कि उसके हिसाब से दरें कहाँ होंगी।</li>
<li><b>हॉकिश / डोविश:</b> हॉकिश = महँगाई रोकने को ऊँची दरों की ओर; डोविश = रोज़गार के लिए कम दरों की ओर।</li>
<li><b>FPI:</b> विदेशी पोर्टफ़ोलियो निवेशक, भारतीय शेयर या बॉन्ड ख़रीदने वाला विदेशी फ़ंड।</li>
<li><b>बॉन्ड यील्ड:</b> आज के दाम पर बॉन्ड से मिलने वाला सालाना रिटर्न।</li></ul>

<h3>लोग क्या पूछते हैं</h3>
<p><b>क्या फ़ेड की वजह से मेरी EMI बढ़ेगी?</b> सीधे नहीं। EMI RBI के रेपो रेट से चलती है। लेकिन सख़्त फ़ेड से RBI के लिए दर घटाना मुश्किल होता है।</p>
<p><b>क्या फ़ेड की बढ़ोतरी से सेंसेक्स गिरेगा?</b> ज़रूरी नहीं। पूरी तरह अपेक्षित बढ़ोतरी से अक्सर कम हलचल होती है। बढ़ोतरी से ज़्यादा संदेश में आश्चर्य मायने रखता है।</p>
<p><b>अमेरिकी दरें बढ़ने पर रुपया क्यों गिरता है?</b> ज़्यादा अमेरिकी रिटर्न पैसे को डॉलर की ओर खींचता है। रुपये बेचकर डॉलर ख़रीदने से रुपया कमज़ोर होता है।</p>
<p><b>क्या सोना गिरेगा?</b> कोई पक्का नहीं कह सकता। विदेश में ऊँची अमेरिकी दरें आम तौर पर सोने के लिए नकारात्मक हैं, लेकिन कमज़ोर रुपया भारतीय भाव को सहारा देता है।</p>
<p><b>मैं NRI हूँ। क्या मुझे फ़ायदा है?</b> रुपया कमज़ोर हुआ तो भेजे गए हर डॉलर या दिरहम पर ज़्यादा रुपये मिलेंगे। पैसा कब भेजना है, यह आपका फ़ैसला है।</p>
<div class="callout">सिर्फ़ जानकारी के लिए। Wisecrest निवेश सलाह या भविष्यवाणी नहीं देता। कोई क़दम उठाने से पहले अपने बैंक या सलाहकार से आँकड़े जाँच लें।</div>`] },

{ id: "dicgc", tp: "bank", ic: "🛡️", t: ["Is my money safe if a bank fails?", "बैंक डूबे तो क्या मेरा पैसा सुरक्षित है?"], s: ["DICGC insurance covers ₹5 lakh per person, per bank.", "DICGC बीमा प्रति व्यक्ति, प्रति बैंक ₹5 लाख तक।"], tools: ["splitter", "fd"],
  b: [`<p>Deposits in banks are insured by the Deposit Insurance and Credit Guarantee Corporation (DICGC), a subsidiary of the RBI.</p>
<ul><li><b>Limit:</b> ₹5 lakh per depositor per bank, principal and interest together.</li><li><b>Covered:</b> savings, current, FD and RD in all commercial banks, small finance banks, payments banks, regional rural banks and most co-operative banks.</li><li><b>Not covered:</b> post office schemes (these are backed by the government itself), company/NBFC fixed deposits, mutual funds.</li><li><b>Counts per bank, not per branch.</b> Two branches of SBI = one bank.</li><li>Accounts held in different capacities (single, joint with spouse, as guardian) are insured separately.</li></ul>
<p>If a bank is put under restrictions, DICGC pays eligible depositors within 90 days.</p>
<div class="callout">Holding more than ₹5 lakh? Spread it across banks so each stays under ₹5 lakh including interest. Our splitter does the maths.</div>`,
  `<p>बैंकों में जमा पैसा RBI की सहायक कंपनी DICGC (डिपॉज़िट इंश्योरेंस एंड क्रेडिट गारंटी कॉर्पोरेशन) से बीमित होता है।</p>
<ul><li><b>सीमा:</b> प्रति जमाकर्ता प्रति बैंक ₹5 लाख, मूलधन और ब्याज मिलाकर।</li><li><b>शामिल:</b> सभी कमर्शियल, स्मॉल फ़ाइनेंस, पेमेंट्स, ग्रामीण बैंक और ज़्यादातर सहकारी बैंकों में बचत, चालू, FD और RD।</li><li><b>शामिल नहीं:</b> डाकघर योजनाएँ (इनकी गारंटी सरकार देती है), कंपनी/NBFC FD, म्यूचुअल फ़ंड।</li><li><b>गिनती बैंक के हिसाब से, शाखा के नहीं।</b> SBI की दो शाखाएँ = एक बैंक।</li><li>अलग-अलग हैसियत (एकल, जीवनसाथी के साथ जॉइंट, अभिभावक) वाले खाते अलग से बीमित।</li></ul>
<p>किसी बैंक पर पाबंदी लगने पर DICGC 90 दिन में पात्र जमाकर्ताओं को भुगतान करता है।</p>
<div class="callout">₹5 लाख से ज़्यादा है? बैंकों में बाँटें ताकि ब्याज सहित हर बैंक में ₹5 लाख से कम रहे। हमारा स्प्लिटर हिसाब कर देगा।</div>`], src: "DICGC; RBI" },

{ id: "minbalance", tp: "bank", ic: "🏧", t: ["Minimum balance charges: your rights", "मिनिमम बैलेंस चार्ज: आपके अधिकार"], s: ["Banks took ₹7,086 crore in penalties in FY26. Here's how to stop paying.", "बैंकों ने FY26 में ₹7,086 करोड़ जुर्माना लिया। इसे कैसे रोकें।"], tools: ["minbal", "complaint"],
  b: [`<p>Banks collected about ₹7,086 crore in minimum-balance penalties in FY 2025-26. Most public sector banks have now dropped the penalty on regular savings accounts, but many private banks still charge.</p>
<h3>RBI rules banks must follow</h3><ul><li>You must be told about the shortfall (SMS/email/letter) and given time (usually a month) to restore the balance before any charge.</li><li>The penalty must be proportionate to the shortfall, not a flat amount.</li><li>Penalties can't push your balance below zero.</li><li>Every bank must offer a <b>Basic Savings Bank Deposit (BSBD)</b> account: no minimum balance, free ATM card, at least 4 free withdrawals a month.</li></ul>
<h3>What you can do</h3><ol><li>Check your statement for "non-maintenance" or "MAB" charges.</li><li>Ask the bank to convert your account to BSBD, or move to a bank that doesn't charge.</li><li>If a charge broke the rules, complain to the bank, then to the RBI Ombudsman.</li></ol>`,
  `<p>FY 2025-26 में बैंकों ने मिनिमम बैलेंस जुर्माने में लगभग ₹7,086 करोड़ वसूले। ज़्यादातर सरकारी बैंकों ने सामान्य बचत खाते पर जुर्माना हटा दिया है, पर कई प्राइवेट बैंक अब भी काटते हैं।</p>
<h3>बैंकों को मानने होंगे RBI के नियम</h3><ul><li>कमी की सूचना (SMS/ईमेल/पत्र) देनी होगी और बैलेंस पूरा करने का समय (आम तौर पर एक महीना) देना होगा।</li><li>जुर्माना कमी के अनुपात में हो, फ़्लैट नहीं।</li><li>जुर्माने से बैलेंस माइनस नहीं हो सकता।</li><li>हर बैंक को <b>बेसिक सेविंग्स बैंक डिपॉज़िट (BSBD)</b> खाता देना ज़रूरी: कोई मिनिमम बैलेंस नहीं, मुफ़्त ATM कार्ड, महीने में कम से कम 4 मुफ़्त निकासी।</li></ul>
<h3>आप क्या करें</h3><ol><li>स्टेटमेंट में "non-maintenance" या "MAB" चार्ज देखें।</li><li>बैंक से खाता BSBD में बदलवाएँ, या ऐसे बैंक में जाएँ जो जुर्माना न काटे।</li><li>नियम तोड़कर चार्ज लगा हो तो बैंक में, फिर RBI लोकपाल में शिकायत करें।</li></ol>`], src: "RBI master circular on service charges; Ministry of Finance data (FY26)" },

{ id: "upi", tp: "safe", ic: "📱", t: ["UPI safety: 7 rules", "UPI सुरक्षा: 7 नियम"], s: ["You never need a PIN to receive money.", "पैसा पाने के लिए कभी PIN नहीं चाहिए।"], tools: ["complaint"],
  b: [`<ol><li><b>You never enter your UPI PIN to receive money.</b> A "collect request" asking for your PIN is a payment out.</li><li>Never scan a QR code to receive money. QR codes are for paying.</li><li>Don't install screen-sharing apps (AnyDesk, TeamViewer etc.) at a stranger's request.</li><li>Customer care numbers from Google search can be fake. Use the number on your card or the bank's app.</li><li>Banks, RBI and police never ask for OTP, PIN or CVV.</li><li>Check the receiver's name before paying.</li><li>Set a daily UPI limit in your app that matches what you really spend.</li></ol>
<div class="callout warn">Lost money? Call <b>1930</b> immediately and report at cybercrime.gov.in. Tell your bank within 3 working days: if you weren't negligent, your liability is zero.</div>`,
  `<ol><li><b>पैसा पाने के लिए कभी UPI PIN नहीं डालना होता।</b> PIN माँगने वाला "कलेक्ट रिक्वेस्ट" असल में पैसा भेजना है।</li><li>पैसा पाने के लिए कभी QR कोड स्कैन न करें। QR कोड भुगतान के लिए होता है।</li><li>अजनबी के कहने पर स्क्रीन-शेयरिंग ऐप (AnyDesk, TeamViewer आदि) न डालें।</li><li>Google पर मिले कस्टमर केयर नंबर नक़ली हो सकते हैं। कार्ड या बैंक ऐप पर दिया नंबर ही इस्तेमाल करें।</li><li>बैंक, RBI और पुलिस कभी OTP, PIN या CVV नहीं माँगते।</li><li>भुगतान से पहले पाने वाले का नाम जाँचें।</li><li>ऐप में रोज़ की UPI सीमा अपने असल ख़र्च जितनी रखें।</li></ol>
<div class="callout warn">पैसा गया? तुरंत <b>1930</b> पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें। 3 कार्य-दिवस में बैंक को बताएँ: लापरवाही न हो तो आपकी ज़िम्मेदारी शून्य।</div>`], src: "RBI customer liability circular (2017); NPCI; Indian Cybercrime Coordination Centre" },

{ id: "fraud", tp: "safe", ic: "🚨", t: ["Lost money to fraud? Do this now", "धोखाधड़ी में पैसा गया? अभी यह करें"], s: ["The first hour matters. Step-by-step.", "पहला घंटा सबसे ज़रूरी। स्टेप बाय स्टेप।"], tools: ["complaint"],
  b: [`<ol><li><b>Call 1930</b> (National Cybercrime Helpline). The sooner you call, the better the chance the money can be frozen.</li><li><b>Block</b> your card/UPI in your bank app or by calling the bank.</li><li><b>Report to your bank in writing</b> (email or app) and keep the reference number. Within 3 working days your liability is zero if you weren't negligent; within 4–7 days it's limited.</li><li><b>File a complaint</b> at cybercrime.gov.in and keep the acknowledgement number.</li><li>The bank must credit the disputed amount (shadow reversal) within 10 working days of your report, and resolve within 90 days.</li><li>If the bank doesn't help in 30 days, complain to the RBI Ombudsman.</li></ol>`,
  `<ol><li><b>1930 पर कॉल करें</b> (राष्ट्रीय साइबर क्राइम हेल्पलाइन)। जितनी जल्दी, पैसा रुकने की उतनी संभावना।</li><li>बैंक ऐप से या बैंक को फ़ोन कर कार्ड/UPI <b>ब्लॉक</b> करें।</li><li><b>बैंक को लिखित में बताएँ</b> (ईमेल या ऐप) और रेफ़रेंस नंबर रखें। 3 कार्य-दिवस में बताने पर, लापरवाही न हो तो ज़िम्मेदारी शून्य; 4–7 दिन में सीमित।</li><li>cybercrime.gov.in पर <b>शिकायत दर्ज करें</b> और पावती नंबर रखें।</li><li>रिपोर्ट के 10 कार्य-दिवस में बैंक को विवादित रकम (शैडो रिवर्सल) जमा करनी होती है और 90 दिन में मामला निपटाना होता है।</li><li>30 दिन में बैंक मदद न करे तो RBI लोकपाल में शिकायत करें।</li></ol>`], src: "RBI circular on limiting liability of customers (2017); cybercrime.gov.in" },

{ id: "ombudsman", tp: "safe", ic: "⚖️", t: ["How to complain to the RBI Ombudsman", "RBI लोकपाल में शिकायत कैसे करें"], s: ["Free, online, no lawyer needed.", "मुफ़्त, ऑनलाइन, वकील की ज़रूरत नहीं।"], tools: ["complaint"],
  b: [`<p>The RBI Integrated Ombudsman handles complaints against banks, NBFCs, payment apps and credit bureaus. It is free.</p><ol><li><b>Complain to the bank first</b>, in writing. Keep the reference number.</li><li>Wait <b>30 days</b>. If there's no reply, or you're not satisfied, go to step 3.</li><li>File at <b>cms.rbi.org.in</b> (or call 14448) within one year of the bank's reply.</li><li>Attach: your complaint to the bank, any reply, and the statement page.</li></ol><p>The Ombudsman can order a refund and compensation for loss, time and harassment. Complaints already in court or consumer forum aren't accepted.</p><div class="callout">Use our letter tool to draft both the bank complaint and the RBI summary.</div>`,
  `<p>RBI एकीकृत लोकपाल बैंकों, NBFC, पेमेंट ऐप और क्रेडिट ब्यूरो के ख़िलाफ़ शिकायतें सुनता है। यह मुफ़्त है।</p><ol><li><b>पहले बैंक में लिखित शिकायत करें</b>। रेफ़रेंस नंबर रखें।</li><li><b>30 दिन</b> इंतज़ार करें। जवाब न मिले या संतुष्ट न हों तो चरण 3।</li><li>बैंक के जवाब के एक साल के अंदर <b>cms.rbi.org.in</b> पर (या 14448 पर कॉल) शिकायत करें।</li><li>साथ लगाएँ: बैंक को शिकायत, कोई जवाब, स्टेटमेंट का पेज।</li></ol><p>लोकपाल रिफ़ंड और नुक़सान, समय और परेशानी के लिए मुआवज़ा दिला सकता है। कोर्ट या उपभोक्ता फ़ोरम में चल रहे मामले नहीं लिए जाते।</p><div class="callout">बैंक शिकायत और RBI सार, दोनों हमारे पत्र टूल से बनाएँ।</div>`], src: "Reserve Bank – Integrated Ombudsman Scheme" },

{ id: "cibil", tp: "loan", ic: "📊", t: ["Credit score (CIBIL) explained", "क्रेडिट स्कोर (CIBIL) समझें"], s: ["What moves it, and how to fix it.", "क्या असर डालता है, कैसे सुधारें।"], tools: ["eligibility", "mindue"],
  b: [`<p>Your credit score (300–900) is how lenders judge you. 750+ usually gets the best rates. India has four bureaus: CIBIL, Experian, Equifax and CRIF High Mark.</p><h3>What matters most</h3><ul><li><b>Paying on time</b>: a single 30-day late payment hurts for years.</li><li><b>Credit card usage</b>: keep it under 30% of your limit.</li><li><b>Age of accounts</b>: don't close your oldest card without reason.</li><li><b>Too many loan applications</b> in a short time lower the score.</li></ul><h3>Your rights</h3><ul><li>One free full credit report a year from each bureau.</li><li>Lenders now report to bureaus every 15 days, so changes show faster.</li><li>Errors must be fixed within 30 days of your complaint, or the bureau and lender pay ₹100 a day compensation.</li></ul>`,
  `<p>क्रेडिट स्कोर (300–900) से ऋणदाता आपको आँकते हैं। 750+ पर आम तौर पर सबसे अच्छी दर मिलती है। भारत में चार ब्यूरो हैं: CIBIL, Experian, Equifax और CRIF हाई मार्क।</p><h3>सबसे ज़रूरी</h3><ul><li><b>समय पर भुगतान</b>: 30 दिन की एक देरी भी सालों असर डालती है।</li><li><b>क्रेडिट कार्ड इस्तेमाल</b>: सीमा के 30% से कम रखें।</li><li><b>खातों की उम्र</b>: बिना वजह सबसे पुराना कार्ड बंद न करें।</li><li><b>कम समय में कई लोन आवेदन</b> स्कोर घटाते हैं।</li></ul><h3>आपके अधिकार</h3><ul><li>हर ब्यूरो से साल में एक मुफ़्त पूरी क्रेडिट रिपोर्ट।</li><li>ऋणदाता अब हर 15 दिन में रिपोर्ट करते हैं, बदलाव जल्दी दिखते हैं।</li><li>शिकायत के 30 दिन में ग़लती ठीक न हो तो ब्यूरो और ऋणदाता ₹100 प्रतिदिन मुआवज़ा देते हैं।</li></ul>`], src: "RBI directions on credit information reporting" },

{ id: "repoloan", tp: "loan", ic: "🏛️", t: ["RBI raised the repo rate: what now for your home loan?", "RBI ने रेपो बढ़ाया: आपके होम लोन का क्या?"], s: [`Repo is now ${REPO.rate}%. Your EMI or tenure will move.`, `रेपो अब ${REPO.rate}%। आपकी EMI या अवधि बदलेगी।`], tools: ["repo", "prepay", "transfer"],
  b: [`<p>On 4 December 2026 the RBI raised the repo rate by 0.50% to ${REPO.rate}%, after a 0.25% hike to 5.50% on 7 October (the first since February 2023). On a ₹50 lakh, 20-year loan, a 0.50% rise (8.00% to 8.50%) adds about ₹1,569 to the EMI. Most new home loans are linked to the repo rate (EBLR), so your rate rises by the same amount at the next reset (at least every 3 months).</p><h3>What banks usually do</h3><p>They keep your EMI the same and <b>extend the tenure</b>. That looks painless but adds a lot of interest. You can ask the bank to increase the EMI instead.</p><h3>Options</h3><ul><li>Prepay a little each year: even one extra EMI a year cuts years off a 20-year loan.</li><li>If your rate is well above what new borrowers get, ask your bank to reprice or consider a balance transfer.</li></ul><p>The next RBI policy meeting is 3–5 February 2027. Also see what the <a href="#g-fed">US Fed decision</a> means for Indian rates.</p>`,
  `<p>4 दिसंबर 2026 को RBI ने रेपो रेट 0.50% बढ़ाकर ${REPO.rate}% किया, 7 अक्टूबर की 0.25% बढ़ोतरी (5.50%, फ़रवरी 2023 के बाद पहली) के बाद। ₹50 लाख, 20 साल के लोन पर 0.50% बढ़ोतरी (8.00% से 8.50%) से EMI लगभग ₹1,569 बढ़ती है। ज़्यादातर नए होम लोन रेपो से जुड़े (EBLR) हैं, इसलिए अगले रीसेट (कम से कम हर 3 महीने) पर आपकी दर भी उतनी बढ़ेगी।</p><h3>बैंक आम तौर पर क्या करते हैं</h3><p>EMI वही रखकर <b>अवधि बढ़ा देते हैं</b>। यह आसान लगता है पर ब्याज बहुत बढ़ता है। आप बैंक से EMI बढ़ाने को कह सकते हैं।</p><h3>विकल्प</h3><ul><li>हर साल थोड़ा प्रीपेमेंट: साल में एक अतिरिक्त EMI भी 20 साल के लोन से कई साल घटा देती है।</li><li>आपकी दर नए ग्राहकों से काफ़ी ज़्यादा हो तो बैंक से रीप्राइसिंग माँगें या बैलेंस ट्रांसफ़र देखें।</li></ul><p>अगली RBI बैठक 3–5 फ़रवरी 2027 को है। <a href="#g-fed">अमेरिकी फ़ेड के फ़ैसले</a> का भारतीय दरों पर असर भी देखें।</p>`], src: "RBI Monetary Policy Statements, October and December 2026" },

{ id: "cardtrap", tp: "card", ic: "🪤", t: ["The credit card minimum-due trap", "क्रेडिट कार्ड मिनिमम ड्यू का जाल"], s: ["Why ₹1 lakh can take years and cost ₹1 lakh more.", "₹1 लाख चुकाने में साल और ₹1 लाख ज़्यादा क्यों।"], tools: ["mindue", "ccinterest", "personal"],
  b: [`<p>Card interest in India is typically 3–3.75% a month, about 36–45% a year, plus 18% GST on the interest. Paying only the minimum due (usually 5%) keeps you out of default but barely touches the balance.</p><ul><li>Once you carry a balance, <b>new purchases also attract interest</b> from day one.</li><li>Pay the full "total amount due" by the due date and you pay no interest at all.</li><li>Stuck? A personal loan at 12–15% to clear the card, or the bank's EMI conversion, is much cheaper. Then stop using the card until it's clear.</li></ul>`,
  `<p>भारत में कार्ड ब्याज आम तौर पर 3–3.75% मासिक, यानी लगभग 36–45% सालाना, ऊपर से ब्याज पर 18% GST। सिर्फ़ मिनिमम ड्यू (आम तौर पर 5%) भरने से डिफ़ॉल्ट नहीं होता पर बकाया लगभग नहीं घटता।</p><ul><li>बकाया रहने पर <b>नई ख़रीद पर भी पहले दिन से ब्याज</b> लगता है।</li><li>ड्यू डेट तक पूरा "टोटल अमाउंट ड्यू" भरें तो कोई ब्याज नहीं।</li><li>फँसे हैं? 12–15% का पर्सनल लोन या बैंक की EMI सुविधा कहीं सस्ती है। फिर बकाया ख़त्म होने तक कार्ड न चलाएँ।</li></ul>`], src: "RBI Master Direction on credit cards" },

{ id: "healthins", tp: "ins", ic: "🏥", t: ["Health insurance: 6 terms that decide your claim", "हेल्थ इंश्योरेंस: 6 शब्द जो क्लेम तय करते हैं"], s: ["Room rent caps, waiting periods, co-pay and more.", "रूम रेंट सीमा, वेटिंग पीरियड, को-पे आदि।"], tools: ["health", "term"],
  b: [`<ol><li><b>Room rent limit:</b> take a costlier room and most of the bill is cut in proportion, not just the room. Prefer "no room rent cap" policies.</li><li><b>Pre-existing disease waiting period:</b> now a maximum of 3 years under IRDAI rules.</li><li><b>Moratorium:</b> after 5 continuous years, the insurer can't reject a claim for non-disclosure except for proven fraud.</li><li><b>Co-payment:</b> you pay a fixed % of every claim. Common in senior-citizen policies.</li><li><b>Sub-limits:</b> caps on specific treatments (cataract, knee replacement). Read the schedule.</li><li><b>Cashless vs reimbursement:</b> cashless needs a network hospital. Insurers must decide on cashless discharge within 3 hours.</li></ol><div class="callout">Claim rejected unfairly? Complain to the insurer's grievance officer, then through the IRDAI Bima Bharosa portal, then the Insurance Ombudsman (free).</div>`,
  `<ol><li><b>रूम रेंट सीमा:</b> महँगा कमरा लेने पर ज़्यादातर बिल अनुपात में कटता है, सिर्फ़ कमरा नहीं। "रूम रेंट सीमा नहीं" वाली पॉलिसी लें।</li><li><b>पहले से मौजूद बीमारी का वेटिंग पीरियड:</b> IRDAI नियमों में अब अधिकतम 3 साल।</li><li><b>मोरेटोरियम:</b> लगातार 5 साल बाद, सिद्ध धोखाधड़ी के अलावा, जानकारी न देने पर क्लेम नहीं ठुकराया जा सकता।</li><li><b>को-पेमेंट:</b> हर क्लेम का तय % आप भरते हैं। वरिष्ठ नागरिक पॉलिसी में आम।</li><li><b>सब-लिमिट:</b> ख़ास इलाज (मोतियाबिंद, घुटना) पर सीमा। शेड्यूल पढ़ें।</li><li><b>कैशलेस बनाम रीइम्बर्समेंट:</b> कैशलेस के लिए नेटवर्क अस्पताल ज़रूरी। कैशलेस डिस्चार्ज पर बीमा कंपनी को 3 घंटे में फ़ैसला करना होता है।</li></ol><div class="callout">क्लेम ग़लत ठुकराया? पहले कंपनी के शिकायत अधिकारी, फिर IRDAI बीमा भरोसा पोर्टल, फिर बीमा लोकपाल (मुफ़्त)।</div>`], src: "IRDAI Master Circular on Health Insurance (2024)" },

{ id: "terminsurance", tp: "ins", ic: "☂️", t: ["Term insurance in plain words", "टर्म इंश्योरेंस आसान भाषा में"], s: ["The cheapest way to protect your family.", "परिवार को सुरक्षित करने का सबसे सस्ता तरीका।"], tools: ["term"],
  b: [`<p>Term insurance pays your family a fixed amount if you die during the policy term. It pays nothing if you survive, which is exactly why it's cheap.</p><ul><li>A common starting point is 10–15× your yearly income, plus loans.</li><li>Cover until your expected retirement age, not to 85 or 99.</li><li>Disclose all health conditions and habits honestly; non-disclosure is the top reason claims fail.</li><li>Endowment, money-back and ULIP plans mix insurance with investment; they usually give much less cover for the same premium.</li></ul>`,
  `<p>पॉलिसी अवधि में मृत्यु होने पर टर्म इंश्योरेंस परिवार को तय रकम देता है। जीवित रहने पर कुछ नहीं, इसीलिए सस्ता है।</p><ul><li>शुरुआती अनुमान: सालाना आय का 10–15 गुना, साथ में लोन।</li><li>रिटायरमेंट की उम्र तक कवर लें, 85 या 99 तक नहीं।</li><li>सारी बीमारियाँ और आदतें ईमानदारी से बताएँ; जानकारी छिपाना क्लेम ठुकराए जाने की सबसे बड़ी वजह है।</li><li>एंडोमेंट, मनी-बैक और ULIP बीमा और निवेश मिलाते हैं; उसी प्रीमियम में आम तौर पर बहुत कम कवर।</li></ul>`], src: "IRDAI consumer education" },

{ id: "mf", tp: "inv", ic: "📈", t: ["Mutual funds and SIP: the basics", "म्यूचुअल फ़ंड और SIP: बुनियादी बातें"], s: ["What they are, what they cost, how they're taxed.", "क्या हैं, कितनी लागत, कैसे टैक्स।"], tools: ["sip", "stepup", "capgain"],
  b: [`<p>A mutual fund pools money from many investors and invests it in shares, bonds or both. A SIP is simply investing a fixed amount every month.</p><ul><li><b>Equity funds:</b> higher long-term growth, big short-term ups and downs. For goals 5+ years away.</li><li><b>Debt funds:</b> steadier; since April 2023 gains are taxed at your slab rate, like FDs.</li><li><b>Direct plans</b> have lower costs than regular plans because no distributor commission is paid.</li><li>Check the fund's riskometer and expense ratio.</li></ul><div class="callout warn">No one can guarantee market returns. Anyone promising "assured" returns or tips on Telegram/WhatsApp is a red flag. Check advisers are registered with SEBI.</div><p>Wisecrest doesn't recommend specific funds or shares.</p>`,
  `<p>म्यूचुअल फ़ंड कई निवेशकों का पैसा मिलाकर शेयर, बॉन्ड या दोनों में लगाता है। SIP यानी हर महीने तय रकम निवेश।</p><ul><li><b>इक्विटी फ़ंड:</b> लंबे समय में ज़्यादा बढ़त, कम समय में बड़े उतार-चढ़ाव। 5+ साल के लक्ष्यों के लिए।</li><li><b>डेट फ़ंड:</b> ज़्यादा स्थिर; अप्रैल 2023 से मुनाफ़ा FD की तरह स्लैब दर पर टैक्स।</li><li><b>डायरेक्ट प्लान</b> में रेगुलर से कम लागत, क्योंकि डिस्ट्रीब्यूटर कमीशन नहीं।</li><li>फ़ंड का रिस्कोमीटर और एक्सपेंस रेशियो देखें।</li></ul><div class="callout warn">बाज़ार के रिटर्न की गारंटी कोई नहीं दे सकता। Telegram/WhatsApp पर "पक्का" रिटर्न या टिप्स देने वाले सावधान। सलाहकार SEBI-पंजीकृत है, जाँचें।</div><p>Wisecrest कोई ख़ास फ़ंड या शेयर की सिफ़ारिश नहीं करता।</p>`], src: "SEBI investor education; AMFI" },

{ id: "fdvsppf", tp: "inv", ic: "🆚", t: ["FD vs PPF vs debt fund: after tax", "FD बनाम PPF बनाम डेट फ़ंड: टैक्स के बाद"], s: ["The headline rate isn't what you keep.", "दिखने वाली दर आपको नहीं मिलती।"], tools: ["fd", "ppf", "scss"],
  b: [`<table class="t"><thead><tr><th>Option</th><th>Rate now</th><th>Tax</th><th>Lock-in</th></tr></thead><tbody><tr><td>Bank FD</td><td>6–8%</td><td>Slab rate on interest every year</td><td>Flexible (penalty if broken)</td></tr><tr><td>PPF</td><td>${SMALL.ppf}%</td><td>Tax-free</td><td>15 years (partial withdrawal from year 7)</td></tr><tr><td>SCSS (60+)</td><td>${SMALL.scss}%</td><td>Slab rate</td><td>5 years</td></tr><tr><td>Debt fund</td><td>Varies</td><td>Slab rate when you sell</td><td>None</td></tr></tbody></table><p>In the 30% slab, a 7% FD gives about 4.8% after tax, while PPF's 7.1% stays 7.1%. In a low slab, FDs and SCSS are simpler and fully flexible.</p>`,
  `<table class="t"><thead><tr><th>विकल्प</th><th>अभी दर</th><th>टैक्स</th><th>लॉक-इन</th></tr></thead><tbody><tr><td>बैंक FD</td><td>6–8%</td><td>हर साल ब्याज पर स्लैब दर</td><td>लचीला (तोड़ने पर पेनल्टी)</td></tr><tr><td>PPF</td><td>${SMALL.ppf}%</td><td>टैक्स-फ़्री</td><td>15 साल (7वें साल से आंशिक निकासी)</td></tr><tr><td>SCSS (60+)</td><td>${SMALL.scss}%</td><td>स्लैब दर</td><td>5 साल</td></tr><tr><td>डेट फ़ंड</td><td>बदलती</td><td>बेचने पर स्लैब दर</td><td>नहीं</td></tr></tbody></table><p>30% स्लैब में 7% FD टैक्स के बाद लगभग 4.8% देती है, जबकि PPF का 7.1% पूरा 7.1% रहता है। कम स्लैब में FD और SCSS आसान और पूरी तरह लचीले।</p>`], src: "Ministry of Finance small savings notification, Q3 FY27" },

{ id: "npsrules", tp: "inv", ic: "🧓", t: ["New NPS exit rules (from December 2025)", "NPS के नए निकासी नियम (दिसंबर 2025 से)"], s: ["Up to 80% lump sum for non-government subscribers.", "गैर-सरकारी सदस्यों के लिए 80% तक एकमुश्त।"], tools: ["nps", "retire"],
  b: [`<p>PFRDA changed the exit rules for non-government NPS subscribers (All Citizen and Corporate models):</p><ul><li><b>Corpus above ₹12 lakh:</b> up to 80% as lump sum, at least 20% must buy an annuity (pension).</li><li><b>₹8–12 lakh:</b> up to ₹6 lakh as lump sum; the rest through systematic withdrawal or annuity.</li><li><b>Up to ₹8 lakh:</b> can be withdrawn fully.</li><li>The 5-year lock-in for non-government subscribers has been removed, and you can stay invested up to age 85.</li><li>Government employees still have a 60% lump-sum cap.</li></ul>`,
  `<p>PFRDA ने गैर-सरकारी NPS सदस्यों (ऑल सिटिज़न और कॉर्पोरेट मॉडल) के निकासी नियम बदले:</p><ul><li><b>₹12 लाख से ज़्यादा कॉर्पस:</b> 80% तक एकमुश्त, कम से कम 20% से एन्युटी (पेंशन)।</li><li><b>₹8–12 लाख:</b> ₹6 लाख तक एकमुश्त; बाकी व्यवस्थित निकासी या एन्युटी से।</li><li><b>₹8 लाख तक:</b> पूरा निकाल सकते हैं।</li><li>गैर-सरकारी सदस्यों के लिए 5 साल का लॉक-इन हटा, और 85 की उम्र तक निवेशित रह सकते हैं।</li><li>सरकारी कर्मचारियों के लिए अब भी 60% एकमुश्त सीमा।</li></ul>`], src: "PFRDA (Exits and Withdrawals under NPS) Amendment Regulations, 2025" },

{ id: "newact", tp: "tax", ic: "📘", t: ["The new Income-tax Act 2025: what changed for you", "नया आयकर अधिनियम 2025: आपके लिए क्या बदला"], s: ["'Tax Year' replaces 'assessment year'. Slabs unchanged.", "'असेसमेंट ईयर' की जगह 'टैक्स ईयर'। स्लैब वही।"], tools: ["incometax", "regime", "itr"],
  b: [`<p>The Income-tax Act 2025 replaced the 1961 Act from <b>1 April 2026</b>. For most people, the tax you pay hasn't changed; the language and section numbers have.</p><ul><li><b>"Tax Year"</b> replaces "previous year" and "assessment year". Income from April 2026 to March 2027 is Tax Year 2026-27.</li><li><b>Slabs are unchanged:</b> new regime nil up to ₹12 lakh taxable (₹12.75 lakh for salaried).</li><li>The old regime still exists, with the same deductions.</li><li>HRA: Bengaluru, Hyderabad, Pune and Ahmedabad now get the 50% limit, like the four big metros.</li><li>Income earned before April 2026 (FY 2025-26) is still filed under the old Act, in 2026.</li><li>New ITR forms for Tax Year 2026-27 will come before you file in 2027.</li></ul>`,
  `<p>आयकर अधिनियम 2025 ने <b>1 अप्रैल 2026</b> से 1961 के अधिनियम की जगह ली। ज़्यादातर लोगों का टैक्स नहीं बदला; भाषा और धारा नंबर बदले हैं।</p><ul><li><b>"टैक्स ईयर"</b> ने "पिछला वर्ष" और "असेसमेंट ईयर" की जगह ली। अप्रैल 2026 से मार्च 2027 की आय = टैक्स ईयर 2026-27।</li><li><b>स्लैब वही:</b> नई व्यवस्था में ₹12 लाख टैक्स योग्य आय तक शून्य (नौकरीपेशा ₹12.75 लाख)।</li><li>पुरानी व्यवस्था अब भी, वही छूटों के साथ।</li><li>HRA: बेंगलुरु, हैदराबाद, पुणे और अहमदाबाद को भी चार बड़े महानगरों की तरह 50% सीमा।</li><li>अप्रैल 2026 से पहले की आय (FY 2025-26) पुराने अधिनियम में, 2026 में फ़ाइल।</li><li>टैक्स ईयर 2026-27 के नए ITR फ़ॉर्म 2027 में फ़ाइलिंग से पहले आएँगे।</li></ul>`], src: "Income-tax Act 2025; Income-tax Rules 2026; Union Budget 2026" },

{ id: "ais", tp: "tax", ic: "🔍", t: ["Form 16, 26AS and AIS: check before you file", "फ़ॉर्म 16, 26AS और AIS: फ़ाइल से पहले जाँचें"], s: ["Most tax notices come from mismatches.", "ज़्यादातर नोटिस मिलान न होने से आते हैं।"], tools: ["itr", "tds"],
  b: [`<ul><li><b>Form 16</b>: from your employer; shows salary and TDS.</li><li><b>Form 26AS</b>: all tax deducted or paid against your PAN.</li><li><b>AIS (Annual Information Statement)</b>: everything the department knows: interest, dividends, share and property sales, big cash deposits.</li></ul><p>Download 26AS and AIS from the e-filing portal. Make sure every interest and dividend entry is in your return. If something in AIS is wrong, give feedback on it in the portal before filing.</p>`,
  `<ul><li><b>फ़ॉर्म 16</b>: नियोक्ता से; सैलरी और TDS।</li><li><b>फ़ॉर्म 26AS</b>: आपके PAN पर कटा या भरा सारा टैक्स।</li><li><b>AIS (वार्षिक सूचना विवरण)</b>: विभाग जो कुछ जानता है: ब्याज, डिविडेंड, शेयर और प्रॉपर्टी बिक्री, बड़ी नकद जमा।</li></ul><p>ई-फ़ाइलिंग पोर्टल से 26AS और AIS डाउनलोड करें। हर ब्याज और डिविडेंड रिटर्न में हो। AIS में कुछ ग़लत हो तो फ़ाइल करने से पहले पोर्टल पर फ़ीडबैक दें।</p>`], src: "Income Tax Department" },

{ id: "f15guide", tp: "tax", ic: "📄", t: ["Form 15G and 15H: who can use them", "फ़ॉर्म 15G और 15H: कौन भर सकता है"], s: ["Stop TDS on interest only if your tax is nil.", "टैक्स शून्य हो तभी ब्याज पर TDS रोकें।"], tools: ["f15", "tds"],
  b: [`<ul><li><b>15H</b>: age 60+, and tax on your estimated total income is nil.</li><li><b>15G</b>: below 60, tax is nil, and total income is within the basic exemption limit.</li><li>Submit to each bank/post office at the start of the financial year.</li><li>A false declaration is an offence. If your income is taxable, let TDS be cut and adjust in your return.</li></ul>`,
  `<ul><li><b>15H</b>: 60+ उम्र, और अनुमानित कुल आय पर टैक्स शून्य।</li><li><b>15G</b>: 60 से कम, टैक्स शून्य, और कुल आय मूल छूट सीमा के अंदर।</li><li>वित्त वर्ष की शुरुआत में हर बैंक/डाकघर में जमा करें।</li><li>ग़लत घोषणा अपराध है। आय टैक्स योग्य हो तो TDS कटने दें और रिटर्न में समायोजित करें।</li></ul>`], src: "Income Tax Department" },

{ id: "hra8", tp: "tax", ic: "🏘️", t: ["HRA: 8 cities now get the 50% limit", "HRA: अब 8 शहरों में 50% सीमा"], s: ["Bengaluru, Hyderabad, Pune, Ahmedabad added from April 2026.", "अप्रैल 2026 से बेंगलुरु, हैदराबाद, पुणे, अहमदाबाद जुड़े।"], tools: ["hra", "regime"],
  b: [`<p>Under the Income-tax Rules 2026, the 50%-of-salary HRA limit now applies in eight cities: Delhi, Mumbai, Kolkata, Chennai, <b>Bengaluru, Hyderabad, Pune and Ahmedabad</b>. Everywhere else it is 40%.</p><p>This only helps if you choose the <b>old regime</b>. The new regime has no HRA exemption. Keep rent receipts and a rent agreement; landlord's PAN is needed if rent exceeds ₹1 lakh a year.</p>`,
  `<p>आयकर नियम 2026 में सैलरी के 50% की HRA सीमा अब आठ शहरों में है: दिल्ली, मुंबई, कोलकाता, चेन्नई, <b>बेंगलुरु, हैदराबाद, पुणे और अहमदाबाद</b>। बाकी जगह 40%।</p><p>यह तभी काम आता है जब आप <b>पुरानी व्यवस्था</b> चुनें। नई व्यवस्था में HRA छूट नहीं। किराया रसीद और एग्रीमेंट रखें; सालाना किराया ₹1 लाख से ज़्यादा हो तो मकान मालिक का PAN ज़रूरी।</p>`], src: "Income-tax Rules 2026" }
];
const GUIDE = Object.fromEntries(GUIDES.map(g => [g.id, g]));

/* ================= government schemes ================= */
const SCHEMES = [
 { id: "ppf", n: ["Public Provident Fund (PPF)", "पब्लिक प्रोविडेंट फ़ंड (PPF)"], r: SMALL.ppf + "%", who: ["Any resident individual", "कोई भी निवासी व्यक्ति"], d: ["15-year tax-free saving. ₹500 to ₹1.5 lakh a year. Loan from year 3, partial withdrawal from year 7.", "15 साल की टैक्स-फ़्री बचत। ₹500 से ₹1.5 लाख सालाना। तीसरे साल से लोन, सातवें से आंशिक निकासी।"], tool: "ppf", f: a => true },
 { id: "ssy", n: ["Sukanya Samriddhi Yojana", "सुकन्या समृद्धि योजना"], r: SMALL.ssy + "%", who: ["Parents of a girl under 10", "10 साल से छोटी बेटी के माता-पिता"], d: ["Tax-free saving for a daughter; matures at 21 years from opening. Up to two daughters.", "बेटी के लिए टैक्स-फ़्री बचत; खुलने के 21 साल बाद मैच्योरिटी। दो बेटियों तक।"], tool: "ssy", f: a => a.girl },
 { id: "scss", n: ["Senior Citizens Savings Scheme", "वरिष्ठ नागरिक बचत योजना"], r: SMALL.scss + "%", who: ["Age 60+ (55+ for some retirees)", "60+ उम्र (कुछ सेवानिवृत्त 55+)"], d: ["Up to ₹30 lakh, quarterly interest, 5 years.", "₹30 लाख तक, तिमाही ब्याज, 5 साल।"], tool: "scss", f: a => a.age >= 60 },
 { id: "nsc", n: ["National Savings Certificate", "राष्ट्रीय बचत पत्र"], r: SMALL.nsc + "%", who: ["Any resident individual", "कोई भी निवासी व्यक्ति"], d: ["5-year fixed-income certificate from the post office; 80C in the old regime.", "डाकघर का 5 साल का पत्र; पुरानी व्यवस्था में 80C।"], tool: "nsc", f: a => true },
 { id: "kvp", n: ["Kisan Vikas Patra", "किसान विकास पत्र"], r: SMALL.kvp + "%", who: ["Any resident individual", "कोई भी निवासी व्यक्ति"], d: ["Doubles your money in 115 months.", "115 महीने में पैसा दोगुना।"], tool: "kvp", f: a => true },
 { id: "mis", n: ["Post Office Monthly Income Scheme", "डाकघर मासिक आय योजना"], r: SMALL.mis + "%", who: ["Any resident individual", "कोई भी निवासी व्यक्ति"], d: ["Monthly interest for 5 years. ₹9 lakh single, ₹15 lakh joint.", "5 साल मासिक ब्याज। ₹9 लाख एकल, ₹15 लाख जॉइंट।"], tool: "mis", f: a => true },
 { id: "apy", n: ["Atal Pension Yojana", "अटल पेंशन योजना"], r: ["₹1,000–5,000/month pension", "₹1,000–5,000 मासिक पेंशन"], who: ["Age 18–40, not an income-tax payer", "18–40 उम्र, आयकरदाता नहीं"], d: ["Guaranteed pension from 60, based on your contribution. Auto-debit from your bank account.", "60 से गारंटीड पेंशन, आपके योगदान के अनुसार। बैंक खाते से ऑटो-डेबिट।"], f: a => a.age >= 18 && a.age <= 40 && !a.taxpayer },
 { id: "pmjjby", n: ["PM Jeevan Jyoti Bima Yojana", "पीएम जीवन ज्योति बीमा योजना"], r: ["₹2 lakh life cover for ₹436/year", "₹436/साल में ₹2 लाख जीवन बीमा"], who: ["Age 18–50 with a bank account", "बैंक खाते वाले 18–50 उम्र"], d: ["Renewable yearly life insurance through your bank.", "बैंक के ज़रिए सालाना जीवन बीमा।"], f: a => a.age >= 18 && a.age <= 50 },
 { id: "pmsby", n: ["PM Suraksha Bima Yojana", "पीएम सुरक्षा बीमा योजना"], r: ["₹2 lakh accident cover for ₹20/year", "₹20/साल में ₹2 लाख दुर्घटना बीमा"], who: ["Age 18–70 with a bank account", "बैंक खाते वाले 18–70 उम्र"], d: ["Accidental death and disability cover through your bank.", "बैंक के ज़रिए दुर्घटना मृत्यु और विकलांगता कवर।"], f: a => a.age >= 18 && a.age <= 70 },
 { id: "mudra", n: ["PM Mudra Yojana", "पीएम मुद्रा योजना"], r: ["Loans up to ₹20 lakh", "₹20 लाख तक लोन"], who: ["Small non-farm businesses", "छोटे ग़ैर-कृषि व्यवसाय"], d: ["Shishu up to ₹50,000, Kishore up to ₹5 lakh, Tarun up to ₹10 lakh, Tarun Plus up to ₹20 lakh. No collateral. Apply at any bank.", "शिशु ₹50,000 तक, किशोर ₹5 लाख, तरुण ₹10 लाख, तरुण प्लस ₹20 लाख तक। बिना गारंटी। किसी भी बैंक में आवेदन।"], f: a => a.biz },
 { id: "vishwakarma", n: ["PM Vishwakarma", "पीएम विश्वकर्मा"], r: ["Loan up to ₹3 lakh at 5%", "5% पर ₹3 लाख तक लोन"], who: ["Traditional artisans and craftspeople (18 trades)", "पारंपरिक कारीगर (18 व्यवसाय)"], d: ["Recognition, skill training with stipend, toolkit grant and collateral-free loans in two tranches.", "पहचान, वज़ीफ़े के साथ प्रशिक्षण, टूलकिट अनुदान और दो किस्तों में बिना गारंटी लोन।"], f: a => a.artisan },
 { id: "pmkisan", n: ["PM-KISAN", "पीएम-किसान"], r: ["₹6,000 a year", "₹6,000 सालाना"], who: ["Land-holding farmer families", "भूमिधारक किसान परिवार"], d: ["Paid in three instalments of ₹2,000 directly to your bank. Income-tax payers and some others are excluded. e-KYC required.", "₹2,000 की तीन किस्तों में सीधे बैंक में। आयकरदाता आदि बाहर। e-KYC ज़रूरी।"], f: a => a.farmer && !a.taxpayer }
];

/* ================= glossary ================= */
const GLOSSARY = [
 ["AIS", "Annual Information Statement: everything the tax department knows about your income.", "वार्षिक सूचना विवरण: आपकी आय के बारे में टैक्स विभाग की पूरी जानकारी।"],
 ["Annuity", "A regular pension bought with a lump sum, usually for life.", "एकमुश्त रकम से ख़रीदी नियमित पेंशन, आम तौर पर जीवन भर।"],
 ["APR", "Annual percentage rate: the real yearly cost of a loan including fees.", "वार्षिक प्रतिशत दर: शुल्क सहित लोन की असली सालाना लागत।"],
 ["BSBD account", "Basic savings account with no minimum balance that every bank must offer.", "बिना मिनिमम बैलेंस का बेसिक बचत खाता, हर बैंक को देना ज़रूरी।"],
 ["Capital gain", "Profit when you sell an asset (shares, property, gold) for more than you paid.", "किसी संपत्ति को ख़रीद से ज़्यादा पर बेचने का मुनाफ़ा।"],
 ["Cess", "An extra 4% added to income tax for health and education.", "स्वास्थ्य और शिक्षा के लिए आयकर पर अतिरिक्त 4%।"],
 ["CIBIL score", "A 3-digit credit score (300–900) used by lenders.", "ऋणदाताओं द्वारा देखा जाने वाला 3 अंकों का क्रेडिट स्कोर (300–900)।"],
 ["Co-payment", "Share of every health claim you pay yourself.", "हर हेल्थ क्लेम का वह हिस्सा जो आप ख़ुद भरते हैं।"],
 ["Compounding", "Earning interest on interest.", "ब्याज पर ब्याज कमाना।"],
 ["CTC", "Cost to company: everything your employer spends on you, not your take-home.", "कॉस्ट टू कंपनी: नियोक्ता का आप पर कुल ख़र्च, हाथ में आने वाली रकम नहीं।"],
 ["DICGC", "RBI subsidiary that insures bank deposits up to ₹5 lakh per bank.", "RBI की सहायक कंपनी जो प्रति बैंक ₹5 लाख तक जमा का बीमा करती है।"],
 ["EBLR", "External benchmark lending rate: a loan rate linked to RBI's repo rate.", "बाहरी बेंचमार्क ऋण दर: RBI रेपो रेट से जुड़ी लोन दर।"],
 ["EMI", "Equated monthly instalment: the fixed monthly loan payment.", "समान मासिक किस्त: लोन का तय मासिक भुगतान।"],
 ["EPF", "Employees' Provident Fund: retirement savings from you and your employer.", "कर्मचारी भविष्य निधि: आपकी और नियोक्ता की रिटायरमेंट बचत।"],
 ["Expense ratio", "Yearly fee a mutual fund charges, as a % of your money.", "म्यूचुअल फ़ंड का सालाना शुल्क, आपके पैसे के % में।"],
 ["Form 16", "Certificate from your employer showing salary and TDS.", "नियोक्ता का प्रमाणपत्र जिसमें सैलरी और TDS।"],
 ["Form 26AS", "Statement of all tax deducted or paid against your PAN.", "आपके PAN पर कटे या भरे सारे टैक्स का विवरण।"],
 ["Gratuity", "Lump sum from your employer after 5+ years of service.", "5+ साल की सेवा के बाद नियोक्ता से एकमुश्त रकम।"],
 ["HRA", "House rent allowance; partly tax-free in the old regime if you pay rent.", "मकान किराया भत्ता; किराया देने पर पुरानी व्यवस्था में आंशिक टैक्स-फ़्री।"],
 ["Inflation", "The rise in prices that reduces what your money can buy.", "क़ीमतों में बढ़ोतरी जो पैसे की ख़रीद क्षमता घटाती है।"],
 ["ITR", "Income tax return, filed every year.", "आयकर रिटर्न, हर साल भरा जाता है।"],
 ["KYC", "Know your customer: identity and address checks by banks.", "अपने ग्राहक को जानें: बैंकों द्वारा पहचान और पते की जाँच।"],
 ["LTCG / STCG", "Long-term / short-term capital gains, taxed differently.", "लॉन्ग-टर्म / शॉर्ट-टर्म कैपिटल गेन, अलग टैक्स।"],
 ["Marginal relief", "A rule that stops your tax jumping by more than your extra income just above a threshold.", "नियम जो सीमा के ठीक ऊपर टैक्स को अतिरिक्त आय से ज़्यादा बढ़ने से रोकता है।"],
 ["Moratorium", "A period when loan repayments are paused (e.g. during study).", "वह अवधि जब लोन भुगतान रुका हो (जैसे पढ़ाई के दौरान)।"],
 ["MPC", "RBI's Monetary Policy Committee, which sets the repo rate.", "RBI की मौद्रिक नीति समिति, जो रेपो रेट तय करती है।"],
 ["NAV", "Net asset value: the price of one unit of a mutual fund.", "नेट एसेट वैल्यू: म्यूचुअल फ़ंड की एक यूनिट की क़ीमत।"],
 ["NBFC", "Non-bank finance company; its deposits are not DICGC-insured.", "ग़ैर-बैंकिंग वित्त कंपनी; इसकी जमा DICGC-बीमित नहीं।"],
 ["NPS", "National Pension System: market-linked retirement scheme.", "राष्ट्रीय पेंशन प्रणाली: बाज़ार से जुड़ी रिटायरमेंट योजना।"],
 ["Nominee", "Person who receives your money if you die. Banks now allow up to 4.", "आपकी मृत्यु पर पैसा पाने वाला व्यक्ति। बैंक अब 4 तक की अनुमति देते हैं।"],
 ["Rebate", "Reduction that makes tax nil up to ₹12 lakh taxable income (new regime).", "छूट जिससे ₹12 लाख टैक्स योग्य आय तक टैक्स शून्य (नई व्यवस्था)।"],
 ["Repo rate", "Rate at which RBI lends to banks; drives loan and FD rates.", "जिस दर पर RBI बैंकों को उधार देता है; लोन और FD दरें इससे चलती हैं।"],
 ["SIP", "Systematic investment plan: investing a fixed amount regularly.", "व्यवस्थित निवेश योजना: नियमित तय रकम निवेश।"],
 ["Standard deduction", "Flat deduction for salaried people: ₹75,000 (new) or ₹50,000 (old).", "नौकरीपेशा के लिए सीधी छूट: ₹75,000 (नई) या ₹50,000 (पुरानी)।"],
 ["Surcharge", "Extra tax on income above ₹50 lakh.", "₹50 लाख से ज़्यादा आय पर अतिरिक्त टैक्स।"],
 ["SWP", "Systematic withdrawal plan: taking a fixed amount out regularly.", "व्यवस्थित निकासी योजना: नियमित तय रकम निकालना।"],
 ["Tax Year", "Under the 2025 Act, the April–March year in which income is earned.", "2025 अधिनियम में, अप्रैल–मार्च का वर्ष जिसमें आय होती है।"],
 ["TDS", "Tax deducted at source: tax cut before you receive income.", "स्रोत पर कर कटौती: आय मिलने से पहले कटा टैक्स।"],
 ["UAN", "Universal account number for your EPF, the same across jobs.", "आपके EPF का सार्वभौमिक खाता नंबर, हर नौकरी में वही।"],
 ["ULIP", "Unit-linked insurance plan: insurance mixed with market investment.", "यूनिट-लिंक्ड बीमा योजना: बाज़ार निवेश के साथ बीमा।"]
];

/* ================= news ================= */
const NEWS = [
 { d: "2026-12-09", tag: ["Fed", "फ़ेड"], t: ["US Fed raises rates to 4.00–4.25%, signals two more hikes in 2027", "अमेरिकी फ़ेड ने दर 4.00–4.25% की, 2027 में दो और बढ़ोतरी के संकेत"], p: ["Unanimous 0.25% hike. The tougher outlook for 2027 usually means a stronger dollar and pressure on the rupee, gold and foreign flows into India. Full India impact explained.", "सर्वसम्मति से 0.25% बढ़ोतरी। 2027 का सख़्त संकेत आम तौर पर मज़बूत डॉलर और रुपये, सोने व भारत में विदेशी निवेश पर दबाव लाता है। भारत पर पूरा असर पढ़ें।"], g: "fed" },
 { d: "2026-12-04", tag: ["RBI", "RBI"], t: ["RBI raises repo rate by 0.50% to 6.00%", "RBI ने रेपो रेट 0.50% बढ़ाकर 6.00% किया"], p: ["Bigger than expected; second hike in a row. Repo-linked home loan EMIs (or tenures) rise again at the next reset: ₹50 lakh over 20 years, about ₹1,569 more a month. Next meeting 3–5 Feb 2027.", "उम्मीद से बड़ी, लगातार दूसरी बढ़ोतरी। रेपो से जुड़े होम लोन की EMI (या अवधि) अगले रीसेट पर फिर बढ़ेगी: ₹50 लाख, 20 साल पर लगभग ₹1,569 महीना ज़्यादा। अगली बैठक 3–5 फ़रवरी 2027।"], g: "repoloan", tool: "repo" },
 { d: "2026-10-07", tag: ["RBI", "RBI"], t: ["RBI raises repo rate to 5.50%", "RBI ने रेपो रेट 5.50% किया"], p: ["First hike since February 2023. Repo-linked home loan EMIs (or tenures) will rise at the next reset. ₹50 lakh over 20 years: about ₹800 more a month.", "फ़रवरी 2023 के बाद पहली बढ़ोतरी। रेपो से जुड़े होम लोन की EMI (या अवधि) अगले रीसेट पर बढ़ेगी। ₹50 लाख, 20 साल: लगभग ₹800 महीना ज़्यादा।"], g: "repoloan", tool: "repo" },
 { d: "2026-10-01", tag: ["Savings", "बचत"], t: ["Small savings rates unchanged for Oct–Dec", "अक्टूबर–दिसंबर के लिए छोटी बचत दरें वही"], p: [`PPF stays at ${SMALL.ppf}%, SSY and SCSS at ${SMALL.scss}%, NSC at ${SMALL.nsc}%.`, `PPF ${SMALL.ppf}%, SSY और SCSS ${SMALL.scss}%, NSC ${SMALL.nsc}% पर बरकरार।`], tool: "ppf" },
 { d: "2026-07-01", tag: ["Banking", "बैंकिंग"], t: ["New RBI Ombudsman scheme in force", "नई RBI लोकपाल योजना लागू"], p: ["The updated Integrated Ombudsman Scheme 2026 applies from 1 July. Complaints are still free and online.", "अद्यतन एकीकृत लोकपाल योजना 2026, 1 जुलाई से लागू। शिकायतें अब भी मुफ़्त और ऑनलाइन।"], g: "ombudsman", tool: "complaint" },
 { d: "2026-04-01", tag: ["Tax", "टैक्स"], t: ["Income-tax Act 2025 comes into force", "आयकर अधिनियम 2025 लागू"], p: ["'Tax Year' replaces 'assessment year'. Slabs unchanged; ₹12 lakh still effectively tax-free under the new regime.", "'असेसमेंट ईयर' की जगह 'टैक्स ईयर'। स्लैब वही; नई व्यवस्था में ₹12 लाख तक अब भी लगभग टैक्स-फ़्री।"], g: "newact", tool: "incometax" },
 { d: "2026-04-01", tag: ["Tax", "टैक्स"], t: ["50% HRA limit extended to 8 cities", "50% HRA सीमा 8 शहरों तक"], p: ["Bengaluru, Hyderabad, Pune and Ahmedabad join the four metros. Old regime only.", "बेंगलुरु, हैदराबाद, पुणे और अहमदाबाद चार महानगरों के साथ जुड़े। सिर्फ़ पुरानी व्यवस्था।"], g: "hra8", tool: "hra" },
 { d: "2026-04-01", tag: ["Banking", "बैंकिंग"], t: ["₹7,086 crore in minimum-balance fines in FY26", "FY26 में मिनिमम बैलेंस जुर्माने में ₹7,086 करोड़"], p: ["Private banks led the collections. Most public sector banks have now dropped the penalty.", "प्राइवेट बैंक सबसे आगे। ज़्यादातर सरकारी बैंकों ने अब जुर्माना हटा दिया।"], g: "minbalance", tool: "minbal" },
 { d: "2026-02-01", tag: ["Budget", "बजट"], t: ["Budget 2026: business ITRs get until 31 August", "बजट 2026: व्यापार ITR की तारीख़ 31 अगस्त"], p: ["ITR-1 and ITR-2 stay due on 31 July; non-audit ITR-3 and ITR-4 move to 31 August.", "ITR-1 और ITR-2 की तारीख़ 31 जुलाई; बिना ऑडिट ITR-3 और ITR-4 की 31 अगस्त।"], tool: "itr" },
 { d: "2025-12-16", tag: ["Pension", "पेंशन"], t: ["NPS: up to 80% lump sum for non-government subscribers", "NPS: गैर-सरकारी सदस्यों के लिए 80% तक एकमुश्त"], p: ["Mandatory annuity cut from 40% to 20% for corpus above ₹12 lakh; full withdrawal allowed up to ₹8 lakh.", "₹12 लाख से ज़्यादा कॉर्पस पर अनिवार्य एन्युटी 40% से घटकर 20%; ₹8 लाख तक पूरी निकासी।"], g: "npsrules", tool: "nps" }
];
const DATES = [
 ["2026-12-04", ["RBI policy decision (2–4 Dec meeting)", "RBI नीति फ़ैसला (2–4 दिसंबर बैठक)"], "repo"],
 ["2026-12-15", ["Advance tax: 3rd instalment (75%)", "एडवांस टैक्स: तीसरी किस्त (75%)"], "advtax"],
 ["2026-12-31", ["Last day for a belated ITR for FY 2025-26", "FY 2025-26 का देर से ITR भरने की आख़िरी तारीख़"], "itr"],
 ["2027-01-01", ["New small-savings rates for Jan–Mar", "जनवरी–मार्च की नई छोटी बचत दरें"], "ppf"],
 ["2027-02-01", ["Union Budget 2027", "केंद्रीय बजट 2027"], "regime"],
 ["2027-03-15", ["Advance tax: final instalment (100%)", "एडवांस टैक्स: अंतिम किस्त (100%)"], "advtax"],
 ["2027-03-31", ["Last day for old-regime tax-saving investments for Tax Year 2026-27; revised ITR for FY 2025-26", "टैक्स ईयर 2026-27 के लिए पुरानी व्यवस्था के निवेश की आख़िरी तारीख़; FY 2025-26 का संशोधित ITR"], "regime"],
 ["2027-04-05", ["Deposit PPF/SSY by the 5th to earn the full month's interest", "पूरे महीने का ब्याज पाने को PPF/SSY 5 तारीख़ तक जमा करें"], "ppf"]
];

/* ================= personas ================= */
const PERSONAS = {
 sal: { ic: "💼", n: ["Salaried", "नौकरीपेशा"], d: ["Tax, take-home pay, PF and saving from your salary.", "टैक्स, हाथ में सैलरी, PF और सैलरी से बचत।"], g: ["newact", "hra8", "ais", "mf"] },
 sen: { ic: "👴", n: ["Senior citizen", "वरिष्ठ नागरिक"], d: ["Safe income, senior FD rates, TDS and Form 15H.", "सुरक्षित आय, वरिष्ठ FD दरें, TDS और फ़ॉर्म 15H।"], g: ["dicgc", "f15guide", "fdvsppf", "fraud"] },
 biz: { ic: "🏪", n: ["Business owner", "व्यापारी"], d: ["GST, presumptive tax, advance tax and loans.", "GST, अनुमानित टैक्स, एडवांस टैक्स और लोन।"], g: ["ais", "cibil"] },
 first: { ic: "🎓", n: ["First job", "पहली नौकरी"], d: ["Read your payslip, budget, start saving, avoid card debt.", "पेस्लिप समझें, बजट, बचत शुरू, कार्ड क़र्ज़ से बचें।"], g: ["cardtrap", "cibil", "mf", "upi"] },
 home: { ic: "🏠", n: ["Homebuyer", "घर ख़रीदार"], d: ["EMI, eligibility, repo changes, prepayment, rent vs buy.", "EMI, पात्रता, रेपो बदलाव, प्रीपेमेंट, किराया या ख़रीद।"], g: ["repoloan", "cibil"] },
 women: { ic: "👩", n: ["Women & money", "महिलाएँ और पैसा"], d: ["Your own savings, insurance and a daughter's future.", "अपनी बचत, बीमा और बेटी का भविष्य।"], g: ["terminsurance", "healthins", "mf"], tools: ["ssy", "sip", "term", "emergency", "ppf", "budget"] },
 farmer: { ic: "🌾", n: ["Farmer", "किसान"], d: ["PM-KISAN, gold loans, post office savings and insurance.", "पीएम-किसान, गोल्ड लोन, डाकघर बचत और बीमा।"], g: ["dicgc", "upi", "fraud"], tools: ["goldloan", "kvp", "mis", "rd", "savings", "gold"] }
};

/* ================= MONEY PULSE: data =================
   Prices are copied by hand from the named source with their date (no automated feed
   for IBJA/FBIL until they give permission). Brent and ₹/$ series are refreshed daily
   by .github/workflows/pulse-update.yml into /data/pulse.json (EIA + ECB, both free to reuse);
   this embedded copy is the fallback if that file can't be loaded. */
const PULSE = {
  asof: "30 Nov 2026",
  gold: {
    d: "2026-11-30", v: 125292, prev: { d: "2026-11-27", v: 126299 }, m1: { d: "2026-10-30", v: 140891 }, pur: { "916": 114767, "750": 93969 }, y1: { d: "2025-11-07", v: 120231 },
    peak: { d: "2026-01-30", v: 180986 },
    src: ["India Bullion and Jewellers Association (IBJA), ibjarates.com – 999 rate, excl. 3% GST & making charges", "इंडिया बुलियन एंड ज्वैलर्स एसोसिएशन (IBJA), ibjarates.com – 999 भाव, 3% GST और मेकिंग चार्ज अलग"],
    // IBJA 999 AM rate, ₹ per 10 g (selected days published by IBJA; see sources)
    hist: [["2025-11-07", 120231], ["2026-04-13", 150081], ["2026-04-15", 152949], ["2026-04-22", 152250], ["2026-05-15", 158159], ["2026-05-21", 158947], ["2026-05-25", 158622], ["2026-05-29", 157043], ["2026-06-24", 143890], ["2026-06-29", 141911], ["2026-08-06", 148361], ["2026-08-07", 149020], ["2026-10-27", 141082], ["2026-10-30", 140891], ["2026-11-02", 137772], ["2026-11-03", 138118], ["2026-11-04", 141062], ["2026-11-05", 143950], ["2026-11-06", 141023], ["2026-11-11", 140805], ["2026-11-12", 138294], ["2026-11-13", 135884], ["2026-11-16", 134380], ["2026-11-17", 134418], ["2026-11-18", 131505], ["2026-11-19", 129985], ["2026-11-20", 123584], ["2026-11-27", 126299], ["2026-11-30", 125292]]
  },
  silver: {
    d: "2026-11-30", v: 153850, prev: { d: "2026-11-27", v: 154300 }, m1: { d: "2026-10-27", v: 192037 }, y1: { d: "2025-11-07", v: 148010 },
    peak: { d: "2026-01-29", v: 379988 },
    src: ["India Bullion and Jewellers Association (IBJA), ibjarates.com – 999 rate, excl. 3% GST", "इंडिया बुलियन एंड ज्वैलर्स एसोसिएशन (IBJA), ibjarates.com – 999 भाव, 3% GST अलग"],
    hist: [["2025-11-07", 148010], ["2026-04-13", 237181], ["2026-04-15", 250855], ["2026-04-22", 249677], ["2026-04-23", 243937], ["2026-05-15", 267500], ["2026-05-18", 266778], ["2026-05-21", 265808], ["2026-05-25", 269754], ["2026-05-29", 263966], ["2026-06-24", 226689], ["2026-06-29", 221600], ["2026-08-06", 225493], ["2026-08-07", 229950], ["2026-10-26", 195050], ["2026-10-27", 192037], ["2026-11-03", 177300], ["2026-11-04", 184200], ["2026-11-05", 187882], ["2026-11-06", 181863], ["2026-11-11", 186495], ["2026-11-12", 181999], ["2026-11-13", 177500], ["2026-11-17", 168950], ["2026-11-18", 164506], ["2026-11-19", 161575], ["2026-11-20", 150650], ["2026-11-27", 154300], ["2026-11-30", 153850]]
  },
  // City retail snapshot (₹; gold per 10 g, silver per kg). Retail rates differ from IBJA by local premiums and costs.
  cities: {
    d: "2026-11-28", src: "Business Today, 28 Nov 2026",
    rows: [["Delhi", "दिल्ली", 125560, 115097, 153100], ["Mumbai", "मुंबई", 125770, 115289, 153360], ["Chennai", "चेन्नई", 126140, 115628, 153810], ["Kolkata", "कोलकाता", 125610, 115143, null], ["Bengaluru", "बेंगलुरु", 125870, 115381, null], ["Hyderabad", "हैदराबाद", 125970, 115473, 153600]]
  },
  crude: {
    d: "2026-11-27", v: 96.19, prev: { d: "2026-11-20", v: 92.57 }, prewar: { d: "2026-02-20", v: 73 },
    basket: { v: 95.84, l: ["Indian basket, Nov 2026 average so far", "इंडियन बास्केट, नवंबर 2026 का अब तक का औसत"] },
    src: ["Brent futures settle (ICE); Indian basket: PPAC", "ब्रेंट फ़्यूचर्स सेटल (ICE); इंडियन बास्केट: PPAC"],
    hist: [["2026-02-20", 73, 1], ["2026-10-05", 100, 1], ["2026-11-13", 95.84], ["2026-11-20", 92.57], ["2026-11-25", 94.61], ["2026-11-27", 96.19]]
  },
  rupee: {
    d: "2026-11-27", v: 92.98, prev: { d: "2026-11-26", v: 92.44 }, low: { d: "2026-10-08", v: 96.88 }, y1: { d: "2025-10-31", v: 88.72 },
    src: ["Interbank close (PTI, provisional)", "इंटरबैंक क्लोज़ (PTI, अस्थायी)"],
    hist: [["2025-10-31", 88.72], ["2026-01-23", 91.97], ["2026-04-30", 94.91], ["2026-05-19", 96.52], ["2026-08-27", 95.55], ["2026-09-30", 95.98], ["2026-10-08", 96.88], ["2026-11-06", 93.91], ["2026-11-12", 93.77], ["2026-11-13", 94.24], ["2026-11-16", 93.92], ["2026-11-18", 93.44], ["2026-11-19", 93.32], ["2026-11-25", 92.20], ["2026-11-26", 92.44], ["2026-11-27", 92.98]]
  },
  // Currencies against the rupee, worked out from ECB euro reference rates (AED, SAR from their fixed dollar pegs).
  fx: { d: "2026-11-27", src: ["ECB euro reference rates (cross rates)", "ECB यूरो संदर्भ दरें (क्रॉस रेट)"],
    eur: { "USD": 1.0957, "JPY": 174.81, "GBP": 0.83504, "CHF": 0.9157, "AUD": 1.6431, "CAD": 1.5608, "CNY": 7.2912, "SGD": 1.4132, "INR": 101.9040 }, prevEur: null },
  rates: { repo: 6.00, sdf: 5.75, msf: 6.25, cpi: 6.09, cpiPrev: 5.54, food: 8.94, cpiMonth: ["October 2026", "अक्टूबर 2026"], fed: "4.00–4.25%" }
};

/* Timeline of what happened (newest first) — "why" in our own words, with the effect. */
const PAST = {
  gold: [
    ["2026-11-27", ["Bargain buying lifts gold back to about ₹1.26 lakh", "सस्ते भाव पर ख़रीद से सोना फिर लगभग ₹1.26 लाख"], 1, ["After a one-week slide, buyers stepped in at lower prices.", "एक हफ़्ते की गिरावट के बाद कम भाव पर ख़रीदार लौटे।"]],
    ["2026-11-20", ["Gold drops ₹6,401 in one day to ₹1,23,584", "सोना एक दिन में ₹6,401 गिरकर ₹1,23,584"], -1, ["Markets priced in a US rate hike for December; a stronger dollar makes gold less attractive.", "बाज़ार ने दिसंबर में अमेरिकी दर बढ़ने को मान लिया; मज़बूत डॉलर से सोने की चमक घटी।"]],
    ["2026-11-18", ["Global gold at a 14-month low (about $3,720/oz)", "विदेशी सोना 14 महीने के निचले स्तर पर (लगभग $3,720/औंस)"], -1, ["The US dollar hit a 19-month high as Fed officials hinted at more hikes.", "Fed अधिकारियों के और बढ़ोतरी के संकेत से डॉलर 19 महीने के ऊँचे स्तर पर।"]],
    ["2026-11-12", ["Hot US inflation data hits gold", "अमेरिका की ऊँची महँगाई से सोने पर दबाव"], -1, ["Higher US inflation means higher US interest rates for longer, so gold (which pays no interest) loses appeal.", "ऊँची अमेरिकी महँगाई = लंबे समय तक ऊँची ब्याज दरें, इसलिए बिना ब्याज वाला सोना कम आकर्षक।"]],
    ["2026-10-07", ["RBI raises repo rate to 5.50%", "RBI ने रेपो रेट 5.50% किया"], 0, ["First hike in nearly three years, to fight inflation from costly oil.", "लगभग तीन साल में पहली बढ़ोतरी, महँगे तेल से आई महँगाई रोकने के लिए।"]],
    ["2026-06-24", ["Global gold falls below $4,000 for the first time since Nov 2025", "विदेशी सोना नवंबर 2025 के बाद पहली बार $4,000 से नीचे"], -1, ["Talk of US rate hikes replaced hopes of cuts.", "अमेरिकी दर कटौती की उम्मीद की जगह बढ़ोतरी की चर्चा।"]],
    ["2026-05-13", ["India raises gold & silver import duty from 6% to 15%", "भारत ने सोना-चाँदी आयात शुल्क 6% से 15% किया"], 1, ["To cut the import bill and support the rupee. Indian prices jumped about 6–7% that day even as world prices dipped.", "आयात बिल घटाने और रुपये को सहारा देने के लिए। उस दिन विदेश में दाम गिरे फिर भी भारत में लगभग 6–7% बढ़े।"]],
    ["2026-02-28", ["War in West Asia begins; oil shoots up", "पश्चिम एशिया में युद्ध; तेल उछला"], 0, ["Costly oil raised inflation fears worldwide, which later pushed central banks towards rate hikes.", "महँगे तेल से दुनिया भर में महँगाई का डर बढ़ा, जिससे बाद में केंद्रीय बैंक दरें बढ़ाने की ओर गए।"], 1],
    ["2026-01-30", ["Record high: about ₹1.81 lakh per 10 g", "रिकॉर्ड ऊँचाई: लगभग ₹1.81 लाख प्रति 10 ग्राम"], 1, ["Heavy central-bank buying and hopes of US rate cuts drove the rally.", "केंद्रीय बैंकों की भारी ख़रीद और अमेरिकी दर कटौती की उम्मीद से तेज़ी।"]]
  ],
  silver: [
    ["2026-11-27", ["Silver rebounds to ₹1,54,300/kg", "चाँदी लौटकर ₹1,54,300/किलो"], 1, ["Short-term bounce after a steep fall.", "तेज़ गिरावट के बाद थोड़ी वापसी।"]],
    ["2026-11-20", ["Silver falls 6.8% in a day to ₹1,50,650/kg", "चाँदी एक दिन में 6.8% गिरकर ₹1,50,650/किलो"], -1, ["Same pressure as gold (strong dollar, US hike bets), but silver moves about twice as hard.", "सोने जैसा दबाव (मज़बूत डॉलर, अमेरिकी दर बढ़ोतरी), पर चाँदी लगभग दोगुना हिलती है।"]],
    ["2026-05-13", ["Import duty raised to 15%", "आयात शुल्क 15% किया गया"], 1, ["Silver futures in India jumped about 8% on the day.", "भारत में चाँदी फ़्यूचर्स उस दिन लगभग 8% उछले।"]],
    ["2026-02-05", ["Slide continues as solar makers use less silver", "सोलर कंपनियों के कम चाँदी इस्तेमाल से गिरावट जारी"], -1, ["At very high prices, factories cut back or switch materials, so industrial demand fell.", "बहुत ऊँचे दाम पर फ़ैक्टरियाँ कम इस्तेमाल करती हैं या दूसरी चीज़ अपनाती हैं, इसलिए औद्योगिक माँग घटी।"]],
    ["2026-01-30", ["Worst day since 1980: silver crashes about 26–30%", "1980 के बाद सबसे बुरा दिन: चाँदी लगभग 26–30% टूटी"], -1, ["Exchanges raised margin money; traders who had borrowed to buy were forced to sell.", "एक्सचेंजों ने मार्जिन बढ़ाया; उधार लेकर ख़रीदने वालों को बेचना पड़ा।"]],
    ["2026-01-29", ["Record high: about $121/oz, near ₹3.8 lakh/kg in India", "रिकॉर्ड: लगभग $121/औंस, भारत में क़रीब ₹3.8 लाख/किलो"], 1, ["A 5th–6th year of supply shortage, solar and AI demand, plus heavy speculation.", "लगातार कमी, सोलर और AI की माँग, और भारी सट्टेबाज़ी।"]]
  ],
  crude: [
    ["2026-11-29", ["OPEC+ meets to set 2027 output", "OPEC+ की बैठक: 2027 का उत्पादन तय होगा"], 0, ["The group decides how much oil its members may pump next year.", "समूह तय करता है कि अगले साल सदस्य कितना तेल निकालेंगे।"]],
    ["2026-11-27", ["Brent back to $96 after attacks on Saudi refineries", "सऊदी रिफ़ाइनरी पर हमलों के बाद ब्रेंट फिर $96"], 1, ["Supply fears returned; first weekly gain in four weeks.", "सप्लाई का डर लौटा; चार हफ़्ते में पहली साप्ताहिक बढ़त।"]],
    ["2026-11-20", ["Brent falls to $92.57, nearly 20% down in November", "ब्रेंट $92.57 पर, नवंबर में लगभग 20% नीचे"], -1, ["Forecasters warned of too much oil in 2027 once Gulf supplies return.", "अनुमान: खाड़ी की सप्लाई लौटने पर 2027 में तेल ज़रूरत से ज़्यादा होगा।"]],
    ["2026-11-01", ["OPEC+ keeps December output unchanged", "OPEC+ ने दिसंबर का उत्पादन नहीं बदला"], 0, ["Big decisions were left for the 29 Nov meeting.", "बड़े फ़ैसले 29 नवंबर की बैठक पर छोड़े गए।"]],
    ["2026-10-05", ["Brent around $100; G7 releases emergency oil stocks", "ब्रेंट लगभग $100; G7 ने आपात तेल भंडार खोले"], 0, ["Releasing up to 100 million barrels helped cool prices.", "10 करोड़ बैरल तक छोड़ने से दाम कुछ ठंडे हुए।"], 1],
    ["2026-05-01", ["UAE leaves OPEC", "UAE ने OPEC छोड़ा"], 0, ["OPEC+ now has 21 members.", "अब OPEC+ में 21 सदस्य।"]],
    ["2026-02-28", ["West Asia war: Brent jumps from about $73", "पश्चिम एशिया युद्ध: ब्रेंट लगभग $73 से उछला"], 1, ["Shipping through the Strait of Hormuz was disrupted; India imports about 85–90% of its crude.", "होर्मुज़ जलडमरूमध्य से जहाज़ रुके; भारत अपना 85–90% कच्चा तेल आयात करता है।"], 1]
  ],
  rupee: [
    ["2026-11-27", ["Rupee falls 60 paise to 92.98 per $", "रुपया 60 पैसे गिरकर 92.98 प्रति $"], -1, ["Oil rose again and stocks fell; month-end dollar demand from importers.", "तेल फिर बढ़ा, शेयर गिरे; महीने के अंत में आयातकों की डॉलर माँग।"]],
    ["2026-11-25", ["Rupee at 92.20, best level this financial year", "रुपया 92.20, इस वित्त वर्ष का सबसे अच्छा स्तर"], 1, ["Foreign investors bought about $9.5 bn of Indian assets in early November.", "नवंबर की शुरुआत में विदेशी निवेशकों ने लगभग $9.5 अरब की ख़रीद की।"]],
    ["2026-10-08", ["Record closing low: 96.88 per $", "रिकॉर्ड निचला बंद: 96.88 प्रति $"], -1, ["Costly oil, foreign money leaving and a strong dollar; RBI sold dollars to slow the fall.", "महँगा तेल, विदेशी पैसा बाहर, मज़बूत डॉलर; RBI ने गिरावट धीमी करने को डॉलर बेचे।"]],
    ["2026-05-19", ["Rupee breaks 96.5 for the first time", "रुपया पहली बार 96.5 के पार"], -1, ["War-driven oil prices and rising global bond yields.", "युद्ध से महँगा तेल और दुनिया में बढ़ते बॉन्ड यील्ड।"]],
    ["2026-05-13", ["Gold duty hike, partly to support the rupee", "सोने पर शुल्क बढ़ा, कुछ हद तक रुपये के लिए"], 0, ["Less gold imported means fewer dollars leaving India.", "कम सोना आयात = भारत से कम डॉलर बाहर।"]],
    ["2026-01-23", ["Record low near 92 per $", "रिकॉर्ड निचला स्तर, लगभग 92 प्रति $"], -1, ["Foreign investors were selling Indian shares.", "विदेशी निवेशक भारतीय शेयर बेच रहे थे।"]]
  ],
  rates: [
    ["2026-11-12", ["Retail inflation 6.09% in October, above RBI's 6% limit", "अक्टूबर में खुदरा महँगाई 6.09%, RBI की 6% सीमा के ऊपर"], 1, ["Food prices rose 8.94%; onions more than doubled.", "खाने के दाम 8.94% बढ़े; प्याज़ दोगुने से ज़्यादा।"]],
    ["2026-12-04", ["Repo rate raised 0.50% to 6.00%", "रेपो रेट 0.50% बढ़कर 6.00%"], 1, ["Bigger than expected, vote 5–1, stance still 'calibrated tightening'. Floating loan EMIs rise again; FD rates likely to follow.", "उम्मीद से बड़ी बढ़ोतरी, वोट 5–1, रुख़ अब भी 'सधी हुई सख़्ती'। फ़्लोटिंग लोन की EMI फिर बढ़ेगी; FD दरें भी बढ़ सकती हैं।"]],
    ["2026-10-07", ["Repo rate raised 0.25% to 5.50%", "रेपो रेट 0.25% बढ़कर 5.50%"], 1, ["Stance changed to 'calibrated tightening' – more hikes possible.", "रुख़ 'सधी हुई सख़्ती' – और बढ़ोतरी संभव।"]],
    ["2026-08-05", ["Repo held at 5.25%", "रेपो 5.25% पर स्थिर"], 0, ["Wait-and-watch as oil stayed high.", "तेल महँगा रहने से इंतज़ार।"]],
    ["2025-12-05", ["Repo cut to 5.25%", "रेपो घटकर 5.25%"], -1, ["Inflation had fallen to record lows in late 2025.", "2025 के अंत में महँगाई रिकॉर्ड निचले स्तर पर थी।"]]
  ]
};

/* What's coming up. [date ("YYYY-MM-DD", or "YYYY-MM-DDTHH:MM" = exact India time; T23:59 = deadline), title, area, impact(1-3), what to watch] — "exp" = expected date, not yet officially confirmed */
const EVENTS = [
  ["2026-11-29", ["OPEC+ ministerial meeting (2027 output)", "OPEC+ मंत्री स्तरीय बैठक (2027 उत्पादन)"], "crude", 3, ["More oil allowed = lower petrol pressure and a stronger rupee; cuts do the opposite.", "ज़्यादा उत्पादन = पेट्रोल पर कम दबाव, रुपया मज़बूत; कटौती उल्टा असर।"]],
  ["2026-11-30T16:00", ["India GDP, July–Sept quarter (MoSPI)", "भारत GDP, जुलाई–सितंबर तिमाही (MoSPI)"], "rates", 2, ["Estimates range 7.2–7.8%. Strong growth gives RBI room to keep rates high.", "अनुमान 7.2–7.8%। तेज़ ग्रोथ से RBI ऊँची दरें रख सकता है।"]],
  ["2026-12-04T10:00", ["RBI policy decision (2–4 Dec)", "RBI नीति फ़ैसला (2–4 दिसंबर)"], "rates", 3, ["Repo is 5.50% and inflation is 6.09%. A hike would raise floating-rate EMIs; FD rates could rise too.", "रेपो 5.50%, महँगाई 6.09%। बढ़ोतरी से फ़्लोटिंग EMI बढ़ेगी; FD दरें भी बढ़ सकती हैं।"], "repo"],
  ["2026-12-10T00:30", ["US Federal Reserve decision (8–9 Dec; ~00:30 IST 10 Dec)", "अमेरिकी फ़ेड फ़ैसला (8–9 दिसंबर; भारत में ~10 दिसंबर 00:30)"], "gold", 3, ["Markets expect a 0.25% hike from 3.75–4.00% to 4.00–4.25%. The message on 2027 matters most: a tough one usually lifts the dollar and weighs on gold, silver and the rupee.", "बाज़ार 3.75–4.00% से 4.00–4.25% (0.25%) बढ़ोतरी मान रहा है। 2027 का संकेत सबसे अहम: सख़्त संकेत से आम तौर पर डॉलर मज़बूत, सोना-चाँदी और रुपया कमज़ोर।"], "g-fed"],
  ["2026-12-14T16:00", ["India retail inflation for November", "नवंबर की खुदरा महँगाई"], "rates", 2, ["If it stays above 6%, more RBI hikes become likely.", "6% से ऊपर रही तो RBI की और बढ़ोतरी की संभावना।"]],
  ["2026-12-15T23:59", ["Advance tax: 3rd instalment (75%)", "एडवांस टैक्स: तीसरी किस्त (75%)"], "tax", 2, ["Pay by today to avoid interest under sections 234B/234C.", "234B/234C का ब्याज बचाने को आज तक भरें।"], "advtax"],
  ["2026-12-31T23:59", ["Last day for belated ITR (FY 2025-26)", "देर से ITR की आख़िरी तारीख़ (FY 2025-26)"], "tax", 2, ["Late fee applies; after today you can't file normally.", "लेट फ़ीस लगती है; इसके बाद सामान्य तरीक़े से नहीं भर पाएँगे।"], "itr"],
  ["2026-12-31", ["Small-savings rates for Jan–Mar announced (expected)", "जनवरी–मार्च की छोटी बचत दरें घोषित (अपेक्षित)"], "rates", 2, ["PPF, SSY, SCSS, NSC rates for the next quarter; with rates rising, a hike is possible.", "अगली तिमाही की PPF, SSY, SCSS, NSC दरें; दरें बढ़ रही हैं, बढ़ोतरी संभव।"], "ppf", 1],
  ["2027-01-28T00:30", ["US Federal Reserve decision (26–27 Jan; ~00:30 IST 28 Jan)", "अमेरिकी फ़ेड फ़ैसला (26–27 जनवरी; भारत में ~28 जनवरी 00:30)"], "gold", 3, ["Markets see a good chance of another US hike. A hike usually lifts the dollar and weighs on gold and the rupee.", "बाज़ार एक और अमेरिकी बढ़ोतरी की अच्छी संभावना देख रहा है। इससे आम तौर पर डॉलर मज़बूत, सोना और रुपया कमज़ोर।"], "g-fed"],
  ["2027-02-01T11:00", ["Union Budget 2027-28 (expected, by convention)", "केंद्रीय बजट 2027-28 (अपेक्षित, परंपरा अनुसार)"], "tax", 3, ["Watch income-tax slabs and the 15% gold/silver import duty.", "इनकम टैक्स स्लैब और सोना-चाँदी पर 15% आयात शुल्क देखें।"], "regime", 1],
  ["2027-02-05T10:00", ["RBI policy decision (3–5 Feb)", "RBI नीति फ़ैसला (3–5 फ़रवरी)"], "rates", 3, ["Repo is 6.00% after two hikes. Another hike would raise floating-rate EMIs again; FD rates could rise too.", "दो बढ़ोतरी के बाद रेपो 6.00%। एक और बढ़ोतरी से फ़्लोटिंग EMI फिर बढ़ेगी; FD दरें भी बढ़ सकती हैं।"], "repo"],
  ["2027-03-15T23:59", ["Advance tax: final instalment (100%)", "एडवांस टैक्स: अंतिम किस्त (100%)"], "tax", 2, ["Last instalment for Tax Year 2026-27.", "टैक्स ईयर 2026-27 की आख़िरी किस्त।"], "advtax"],
  ["2027-03-31T23:59", ["Financial year ends: last day for old-regime tax-saving", "वित्त वर्ष समाप्त: पुराने रिजीम की टैक्स बचत का आख़िरी दिन"], "tax", 2, ["Last day to invest under 80C/80D if you use the old regime.", "पुराना रिजीम चुनते हैं तो 80C/80D निवेश का आख़िरी दिन।"], "regime"]
];

const PSRC = {
  gold: [["IBJA – daily gold & silver rates", "https://www.ibjarates.com/"], ["World Gold Council – India market update (May 2026)", "https://www.gold.org/goldhub/gold-focus/2026/05/india-gold-market-update-import-tightening"], ["CBIC customs notifications 15–18/2026 (import duty)", "https://www.cbic.gov.in/"], ["Business Today – city rates, 28 Nov 2026", "https://www.businesstoday.in/personal-finance/story/gold-silver-prices-on-november-28-check-latest-in-delhi-mumbai-kolkata-other-cities-570050-2026-11-28"]],
  silver: [["IBJA – daily gold & silver rates", "https://www.ibjarates.com/"], ["The Silver Institute – World Silver Survey", "https://silverinstitute.org/"], ["Business Today – city rates, 28 Nov 2026", "https://www.businesstoday.in/personal-finance/story/gold-silver-prices-on-november-28-check-latest-in-delhi-mumbai-kolkata-other-cities-570050-2026-11-28"]],
  crude: [["PPAC – Indian basket crude price", "https://ppac.gov.in/"], ["US EIA – Brent spot price & Short-Term Energy Outlook", "https://www.eia.gov/outlooks/steo/"], ["OPEC – press releases", "https://www.opec.org/"]],
  rupee: [["FBIL – reference rates", "https://www.fbil.org.in/"], ["ECB – euro reference rates (used for the daily ₹/$ series)", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"], ["RBI – press releases", "https://www.rbi.org.in/"]],
  rates: [["RBI – Monetary Policy Statement, 4 Dec 2026", "https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2752&prid=64116"], ["MoSPI – CPI for October 2026", "https://www.mospi.gov.in/"], ["US Federal Reserve – FOMC calendar", "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"]]
};

/* ================= MONEY PULSE: section copy ================= */
const SEC = {
  gold: {
    ic: "🪙", theme: "gold", n: ["Gold", "सोना"], unit: ["per 10 g", "प्रति 10 ग्राम"],
    tag: ["Today's rate, the past year, and why it moves.", "आज का भाव, पिछला एक साल, और भाव क्यों बदलता है।"],
    why: [
      [["US rate-hike bets", "अमेरिकी दर बढ़ोतरी की उम्मीद"], ["US inflation is still high, so markets expect the Federal Reserve to raise rates on 9 Dec. When safe US deposits pay more, gold – which pays no interest – loses buyers.", "अमेरिका में महँगाई ऊँची है, इसलिए बाज़ार 9 दिसंबर को फ़ेड की दर बढ़ोतरी मान रहा है। जब सुरक्षित अमेरिकी जमा पर ज़्यादा ब्याज मिले, तो बिना ब्याज वाला सोना कम ख़रीदा जाता है।"]],
      [["A strong US dollar", "मज़बूत अमेरिकी डॉलर"], ["The dollar hit a 19-month high in November. Gold is priced in dollars worldwide, so a stronger dollar usually pushes it down.", "नवंबर में डॉलर 19 महीने के ऊँचे स्तर पर गया। सोने का दाम दुनिया में डॉलर में तय होता है, इसलिए मज़बूत डॉलर से सोना आम तौर पर गिरता है।"]],
      [["Cooling after a record", "रिकॉर्ड के बाद ठंडक"], ["Gold peaked in January 2026 after a huge 2025 rally. Investors who bought earlier have been selling to lock in gains.", "2025 की बड़ी तेज़ी के बाद जनवरी 2026 में सोना शिखर पर था। पहले ख़रीदने वाले मुनाफ़ा निकाल रहे हैं।"]],
      [["India's cushion: 15% duty", "भारत का सहारा: 15% शुल्क"], ["Since 13 May 2026 India charges 15% import duty (was 6%). That keeps Indian prices higher than world prices would suggest, so the fall here is smaller.", "13 मई 2026 से भारत 15% आयात शुल्क लेता है (पहले 6%)। इससे भारत में भाव विदेशी भाव के हिसाब से ऊँचे रहते हैं, इसलिए यहाँ गिरावट कम है।"]]
    ],
    chain: [["US inflation stays high", "अमेरिकी महँगाई ऊँची"], ["Fed hike expected", "फ़ेड बढ़ोतरी की उम्मीद"], ["Dollar & US yields rise", "डॉलर और अमेरिकी यील्ड ऊपर"], ["World gold falls", "विदेशी सोना नीचे"], ["IBJA rate falls (duty cushions it)", "IBJA भाव नीचे (शुल्क से नरमी)"], ["Your jewellery, gold loan, SGB", "आपके गहने, गोल्ड लोन, SGB"]],
    means: [
      ["💍", ["Buying jewellery", "गहने ख़रीदना"], ["The rate is about 30% below January's record. On top of the rate you pay 3% GST and the jeweller's making charges, and city prices differ a little.", "भाव जनवरी के रिकॉर्ड से लगभग 30% नीचे है। भाव के ऊपर 3% GST और ज्वेलर का मेकिंग चार्ज लगता है, और शहरों में थोड़ा फ़र्क़ होता है।"], "gold"],
      ["🏦", ["Gold loan", "गोल्ड लोन"], ["Lenders lend a share of your gold's value. A lower price means a smaller loan on the same jewellery, and some lenders ask for extra gold or part-payment.", "लेंडर सोने की क़ीमत का एक हिस्सा उधार देते हैं। कम भाव = उन्हीं गहनों पर कम लोन, और कुछ लेंडर अतिरिक्त सोना या आंशिक भुगतान माँगते हैं।"], "goldloan"],
      ["📜", ["Sovereign Gold Bonds & gold funds", "सॉवरेन गोल्ड बॉन्ड और गोल्ड फ़ंड"], ["Their value follows the IBJA price. It fell about 11% in the last month but is still about 4% above a year ago.", "इनकी क़ीमत IBJA भाव के साथ चलती है। पिछले महीने लगभग 11% गिरी, पर साल भर पहले से अब भी लगभग 4% ऊपर।"], "gold"],
      ["⚡", ["Big daily swings", "रोज़ के बड़े उतार-चढ़ाव"], ["In November the rate moved ₹2,000–6,400 per 10 g in a single day. Check the rate on the day you buy or sell.", "नवंबर में भाव एक दिन में ₹2,000–6,400 प्रति 10 ग्राम तक बदला। ख़रीदने या बेचने के दिन भाव ज़रूर देखें।"]]
    ],
    tools: ["gold", "goldloan", "inflation", "lumpsum"]
  },
  silver: {
    ic: "🥈", theme: "silver", n: ["Silver", "चाँदी"], unit: ["per kg", "प्रति किलो"],
    tag: ["Today's rate, the wild ride of 2026, and why silver moves harder than gold.", "आज का भाव, 2026 का उतार-चढ़ाव, और चाँदी सोने से ज़्यादा क्यों हिलती है।"],
    why: [
      [["Same pressure as gold", "सोने जैसा दबाव"], ["Expected US rate hikes and a strong dollar hurt all precious metals.", "अमेरिकी दर बढ़ोतरी की उम्मीद और मज़बूत डॉलर से सभी कीमती धातुओं पर दबाव।"]],
      [["Factories need less", "फ़ैक्टरियों की माँग कम"], ["More than half of silver is used by industry (solar panels, electronics). At very high prices, makers use less or switch, so demand slipped.", "आधी से ज़्यादा चाँदी उद्योग में जाती है (सोलर पैनल, इलेक्ट्रॉनिक्स)। बहुत ऊँचे दाम पर कंपनियाँ कम इस्तेमाल करती हैं या दूसरी चीज़ लेती हैं, इसलिए माँग घटी।"]],
      [["Speculation unwound", "सट्टेबाज़ी उतरी"], ["Silver rose about 55% in January alone, then crashed when exchanges raised margins. That froth is still coming out.", "अकेले जनवरी में चाँदी लगभग 55% चढ़ी, फिर मार्जिन बढ़ने पर टूट गई। वह झाग अब भी उतर रहा है।"]],
      [["15% duty in India", "भारत में 15% शुल्क"], ["Like gold, imported silver pays 15% duty since 13 May 2026.", "सोने की तरह, 13 मई 2026 से आयातित चाँदी पर 15% शुल्क।"]]
    ],
    chain: [["Fed hike bets", "फ़ेड बढ़ोतरी की उम्मीद"], ["Dollar rises", "डॉलर ऊपर"], ["Investors sell metals", "निवेशक धातु बेचते हैं"], ["Factories buy less at high prices", "ऊँचे दाम पर फ़ैक्टरियाँ कम ख़रीदतीं"], ["Silver falls faster than gold", "चाँदी सोने से तेज़ गिरती"], ["Silver jewellery, coins, utensils cheaper", "चाँदी के गहने, सिक्के, बर्तन सस्ते"]],
    means: [
      ["🪔", ["Silver jewellery & utensils", "चाँदी के गहने और बर्तन"], ["Silver is about 59% below its January record. You still pay 3% GST plus making charges.", "चाँदी जनवरी के रिकॉर्ड से लगभग 59% नीचे है। 3% GST और मेकिंग चार्ज अलग से।"]],
      ["🎢", ["Much bumpier than gold", "सोने से कहीं ज़्यादा उतार-चढ़ाव"], ["On 20 Nov silver fell 6.8% in a day, gold 4.9%. Silver funds can swing a lot in a week.", "20 नवंबर को चाँदी एक दिन में 6.8% गिरी, सोना 4.9%। सिल्वर फ़ंड हफ़्ते भर में बहुत बदल सकते हैं।"]],
      ["⚖️", ["Gold–silver ratio ≈ 82", "गोल्ड–सिल्वर अनुपात ≈ 82"], ["10 g of gold buys about 82 × 10 g of silver. People watch this ratio to compare the two metals.", "10 ग्राम सोने से लगभग 82 × 10 ग्राम चाँदी आती है। लोग दोनों धातुओं की तुलना के लिए यह अनुपात देखते हैं।"]]
    ],
    tools: ["gold", "inflation", "lumpsum", "sip"]
  },
  crude: {
    ic: "🛢️", theme: "crude", n: ["Crude oil", "कच्चा तेल"], unit: ["$ per barrel (Brent)", "$ प्रति बैरल (ब्रेंट)"],
    tag: ["India buys most of its oil abroad – so oil quietly sets the rupee, inflation and your EMI.", "भारत ज़्यादातर तेल बाहर से ख़रीदता है – इसलिए तेल ही रुपया, महँगाई और आपकी EMI तय करता है।"],
    why: [
      [["War in West Asia", "पश्चिम एशिया में युद्ध"], ["Since late February 2026, shipping through the Strait of Hormuz has been disrupted, cutting Gulf supply. Brent rose from about $73 to over $100.", "फ़रवरी 2026 के अंत से होर्मुज़ जलडमरूमध्य से जहाज़ों की आवाजाही बाधित है, जिससे खाड़ी की सप्लाई घटी। ब्रेंट लगभग $73 से $100 के पार गया।"]],
      [["November dip", "नवंबर की गिरावट"], ["Forecasters expect too much oil in 2027 once Gulf flows recover, so Brent fell nearly 20% in early November.", "अनुमान है कि खाड़ी की सप्लाई लौटने पर 2027 में तेल ज़्यादा होगा, इसलिए नवंबर की शुरुआत में ब्रेंट लगभग 20% गिरा।"]],
      [["Fresh attacks", "नए हमले"], ["Strikes on Saudi refineries in late November brought supply fears back.", "नवंबर के अंत में सऊदी रिफ़ाइनरियों पर हमलों से सप्लाई का डर लौटा।"]],
      [["OPEC+ decides 2027 today", "OPEC+ आज 2027 तय करेगा"], ["The 21-member group meets on 29 Nov to set next year's output.", "21 सदस्यों वाला समूह 29 नवंबर को अगले साल का उत्पादन तय करेगा।"]]
    ],
    chain: [["Brent rises", "ब्रेंट ऊपर"], ["India's import bill rises (85–90% imported)", "भारत का आयात बिल बढ़ा (85–90% आयात)"], ["More dollars needed – rupee weakens", "ज़्यादा डॉलर चाहिए – रुपया कमज़ोर"], ["Fuel, transport & food costs rise", "ईंधन, ढुलाई और खाना महँगा"], ["Inflation up – RBI raises rates", "महँगाई ऊपर – RBI दरें बढ़ाता"], ["Your EMI goes up", "आपकी EMI बढ़ती है"]],
    means: [
      ["⛽", ["Petrol & diesel", "पेट्रोल और डीज़ल"], ["Pump prices have been held steady recently while oil companies absorb part of the cost. If crude stays high, that can't last forever.", "हाल में पंप के दाम स्थिर रखे गए हैं, तेल कंपनियाँ कुछ लागत ख़ुद उठा रही हैं। कच्चा तेल महँगा रहा तो यह हमेशा नहीं चलेगा।"]],
      ["✈️", ["Air fares & deliveries", "हवाई किराया और डिलीवरी"], ["Fuel is a big part of airline and transport costs, so fares and delivery charges follow oil with a lag.", "एयरलाइन और ढुलाई की लागत में ईंधन बड़ा हिस्सा है, इसलिए किराए और डिलीवरी चार्ज कुछ समय बाद तेल के साथ चलते हैं।"]],
      ["🏠", ["Loans", "लोन"], ["Oil-driven inflation is why RBI raised the repo rate in October. Floating-rate loans follow the repo rate.", "तेल से आई महँगाई के कारण ही RBI ने अक्टूबर में रेपो बढ़ाया। फ़्लोटिंग लोन रेपो के साथ चलते हैं।"], "repo"]
    ],
    tools: ["repo", "inflation", "budget", "carloan"]
  },
  rupee: {
    ic: "💱", theme: "rupee", n: ["Rupee vs dollar", "रुपया बनाम डॉलर"], unit: ["₹ per US $", "₹ प्रति अमेरिकी $"],
    tag: ["How many rupees one dollar costs – and why it matters even if you never buy dollars.", "एक डॉलर कितने रुपये का – और यह तब भी मायने रखता है जब आप डॉलर कभी नहीं ख़रीदते।"],
    why: [
      [["Oil", "तेल"], ["Oil is India's biggest import and is paid in dollars. Costly oil means more dollars leave India.", "तेल भारत का सबसे बड़ा आयात है और डॉलर में चुकाया जाता है। महँगा तेल = ज़्यादा डॉलर बाहर।"]],
      [["Foreign investors", "विदेशी निवेशक"], ["When they buy Indian shares and bonds, dollars come in and the rupee firms. They bought about $9.5 bn in early November, which helped it recover from 96.88.", "जब वे भारतीय शेयर-बॉन्ड ख़रीदते हैं, डॉलर आते हैं और रुपया मज़बूत होता है। नवंबर की शुरुआत में लगभग $9.5 अरब की ख़रीद से रुपया 96.88 से सुधरा।"]],
      [["The US dollar itself", "ख़ुद अमेरिकी डॉलर"], ["Expected US rate hikes make the dollar stronger against most currencies.", "अमेरिकी दर बढ़ोतरी की उम्मीद से डॉलर ज़्यादातर मुद्राओं के मुक़ाबले मज़बूत होता है।"]],
      [["RBI steps in", "RBI का दख़ल"], ["RBI sells dollars from its reserves to slow sharp falls; it smooths the move rather than fixing a level.", "RBI तेज़ गिरावट धीमी करने को भंडार से डॉलर बेचता है; वह कोई स्तर तय नहीं करता, बस झटके कम करता है।"]]
    ],
    chain: [["Oil up / foreign money leaves", "तेल ऊपर / विदेशी पैसा बाहर"], ["More demand for dollars", "डॉलर की माँग बढ़ी"], ["Rupee weakens", "रुपया कमज़ोर"], ["Imports cost more (fuel, phones, gold)", "आयात महँगा (ईंधन, फ़ोन, सोना)"], ["Inflation rises", "महँगाई बढ़ी"], ["Studying or travelling abroad costs more", "विदेश में पढ़ाई-यात्रा महँगी"]],
    means: [
      ["🎓", ["Fees abroad", "विदेश की फ़ीस"], ["A $40,000 fee costs about ₹37.2 lakh at 92.98, versus ₹38.8 lakh at October's low – but about ₹1.7 lakh more than a year ago.", "$40,000 की फ़ीस 92.98 पर लगभग ₹37.2 लाख, अक्टूबर के निचले स्तर पर ₹38.8 लाख – पर साल भर पहले से लगभग ₹1.7 लाख ज़्यादा।"], "eduloan"],
      ["📱", ["Imported goods", "आयातित सामान"], ["Phones, laptops and electronics are priced off the dollar, so a weaker rupee shows up in prices over time.", "फ़ोन, लैपटॉप और इलेक्ट्रॉनिक्स का दाम डॉलर से जुड़ा है, इसलिए कमज़ोर रुपया धीरे-धीरे दामों में दिखता है।"]],
      ["🌍", ["Families of NRIs", "NRI परिवार"], ["Money sent home in dollars converts into more rupees when the rupee is weak.", "रुपया कमज़ोर हो तो डॉलर में भेजा पैसा ज़्यादा रुपये में बदलता है।"]]
    ],
    tools: ["eduloan", "inflation", "goal", "lumpsum"]
  },
  interest: {
    ic: "🏦", theme: "blue", n: ["Interest rates & RBI", "ब्याज दरें और RBI"], unit: ["", ""],
    tag: ["The repo rate decides what your loan costs and what your FD earns.", "रेपो रेट तय करता है कि आपका लोन कितना महँगा और FD कितना कमाएगी।"],
    why: [
      [["Inflation above the limit", "महँगाई सीमा से ऊपर"], ["Retail inflation was 6.09% in October, above RBI's 2–6% band. Food was up 8.94%.", "अक्टूबर में खुदरा महँगाई 6.09% रही, RBI के 2–6% दायरे से ऊपर। खाना 8.94% महँगा।"]],
      [["Oil & the rupee", "तेल और रुपया"], ["Costly oil and a weak rupee push up prices across the economy.", "महँगा तेल और कमज़ोर रुपया पूरी अर्थव्यवस्था में दाम बढ़ाते हैं।"]],
      [["RBI turned 'tight'", "RBI का सख़्त रुख़"], ["RBI raised repo to 5.50% on 7 Oct and by another 0.50% to 6.00% on 4 Dec, staying in 'calibrated tightening' mode – more hikes are possible.", "7 अक्टूबर को RBI ने रेपो 5.50% किया और 'सधी हुई सख़्ती' का रुख़ अपनाया – और बढ़ोतरी संभव।"]],
      [["US rates rising too", "अमेरिका में भी दरें बढ़ रहीं"], ["The US Fed raised rates to 4.00–4.25% on 9 Dec and signalled two more hikes in 2027, adding pressure on the rupee, which RBI also watches.", "अमेरिकी फ़ेड ने 9 दिसंबर को दर 4.00–4.25% की और 2027 में दो और बढ़ोतरी के संकेत दिए; इससे रुपये पर दबाव, जिस पर RBI की भी नज़र है।"]]
    ],
    chain: [["Oil & food prices rise", "तेल और खाने के दाम बढ़े"], ["Inflation 6.09%", "महँगाई 6.09%"], ["RBI raises repo", "RBI रेपो बढ़ाता है"], ["Banks raise loan rates", "बैंक लोन दरें बढ़ाते हैं"], ["Floating EMIs rise", "फ़्लोटिंग EMI बढ़ती है"], ["FD rates follow, slowly", "FD दरें धीरे-धीरे बढ़ती हैं"]],
    means: [
      ["🏠", ["Home loan EMI", "होम लोन EMI"], ["Most home loans are linked to repo. Each 0.25% hike adds about ₹800 a month on a ₹50 lakh, 20-year loan at 8.5%.", "ज़्यादातर होम लोन रेपो से जुड़े हैं। हर 0.25% बढ़ोतरी से ₹50 लाख, 20 साल, 8.5% वाले लोन पर लगभग ₹800 महीना ज़्यादा।"], "repo"],
      ["💰", ["Fixed deposits", "फ़िक्स्ड डिपॉज़िट"], ["Banks raise FD rates more slowly than loan rates. Compare banks before you lock in.", "बैंक FD दरें लोन दरों से धीरे बढ़ाते हैं। लॉक करने से पहले बैंकों की तुलना करें।"], "fd"],
      ["📉", ["Real return", "असली रिटर्न"], ["With inflation at 6.09%, a 6.5% FD earns very little after inflation and tax.", "6.09% महँगाई में 6.5% वाली FD महँगाई और टैक्स के बाद बहुत कम कमाती है।"], "inflation"]
    ],
    tools: ["repo", "homeemi", "fd", "prepay"]
  }
};
const AREA = { gold: ["Gold", "सोना"], silver: ["Silver", "चाँदी"], crude: ["Oil", "तेल"], rupee: ["Rupee", "रुपया"], rates: ["Rates", "दरें"], tax: ["Tax", "टैक्स"] };
const AREA_SEC = { gold: "gold", silver: "silver", crude: "crude", rupee: "rupee", rates: "interest" };
const PASTKEY = { gold: "gold", silver: "silver", crude: "crude", rupee: "rupee", interest: "rates" };

/* ================= MONEY PULSE: helpers ================= */
const CUR = [["USD", ["US dollar", "अमेरिकी डॉलर"], 1, "🇺🇸"], ["EUR", ["Euro", "यूरो"], 1, "🇪🇺"], ["GBP", ["British pound", "ब्रिटिश पाउंड"], 1, "🇬🇧"], ["AED", ["UAE dirham", "यूएई दिरहम"], 1, "🇦🇪"], ["SAR", ["Saudi riyal", "सऊदी रियाल"], 1, "🇸🇦"], ["SGD", ["Singapore dollar", "सिंगापुर डॉलर"], 1, "🇸🇬"], ["CAD", ["Canadian dollar", "कनाडाई डॉलर"], 1, "🇨🇦"], ["AUD", ["Australian dollar", "ऑस्ट्रेलियाई डॉलर"], 1, "🇦🇺"], ["JPY", ["Japanese yen (100)", "जापानी येन (100)"], 100, "🇯🇵"], ["CNY", ["Chinese yuan", "चीनी युआन"], 1, "🇨🇳"], ["CHF", ["Swiss franc", "स्विस फ़्रैंक"], 1, "🇨🇭"]];
const PEG = { AED: 3.6725, SAR: 3.75 };
function fxInr(eur, code) { if (!eur || !eur.INR) return null; if (code === "EUR") return eur.INR; if (PEG[code]) return eur.USD ? eur.INR / eur.USD / PEG[code] : null; return eur[code] ? eur.INR / eur[code] : null; }
const pdate = (s, approx) => { const dt = new Date(s + "T00:00:00"); return approx ? dt.toLocaleDateString(LANG === "hi" ? "hi-IN" : "en-IN", { month: "short", year: "numeric" }) : fmtDate(s); };
const sgn = x => x > 0 ? "+" : x < 0 ? "−" : "";
function delta(v, b, d = 0, inv) { if (b == null || v == null) return null; const a = v - b, p = b ? a / b * 100 : 0; const c = a > 0 ? "up" : a < 0 ? "dn" : "fl"; return { a, p, arr: c, cls: inv ? (c === "up" ? "dn" : c === "dn" ? "up" : c) : c, txt: `${sgn(a)}${num(Math.abs(a), d)} (${sgn(a)}${Math.abs(p).toFixed(2)}%)` }; }
const arrow = c => c === "up" ? "▲" : c === "dn" ? "▼" : "●";
function spark(pts, w = 120, h = 34) {
  if (!pts || pts.length < 2) return "";
  const vs = pts.map(p => p[1]), mn = Math.min(...vs), mx = Math.max(...vs), r = mx - mn || 1;
  const xy = vs.map((v, i) => [(i / (vs.length - 1)) * w, h - 3 - ((v - mn) / r) * (h - 6)]);
  const up = vs[vs.length - 1] >= vs[0];
  return `<svg class="spark ${up ? "up" : "dn"}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ")}"/></svg>`;
}
/* interactive line chart */
const CHARTS = {};
function chartBox(id, pts, fmtV, opts = {}) {
  CHARTS[id] = { pts, fmtV, opts };
  const ranges = [["3M", 92], ["6M", 183], ["1Y", 366], [T(["All", "सब"]), 99999]];
  return `<div class="pchart" id="${id}"><div class="pc-top"><div class="pc-read"><b class="pc-v">${fmtV(pts[pts.length - 1][1])}</b><span class="pc-d">${pdate(pts[pts.length - 1][0])}</span></div><div class="seg pc-rng">${ranges.map(([l, d], i) => `<button data-d="${d}" class="${i === 3 ? "on" : ""}">${l}</button>`).join("")}</div></div><div class="pc-svg"></div><p class="meta pc-note">${T(opts.note || "")}</p></div>`;
}
function drawChart(id, days) {
  const el = document.getElementById(id); if (!el) return; const c = CHARTS[id];
  const end = new Date(c.pts[c.pts.length - 1][0]); const from = new Date(end - days * 864e5);
  let pts = c.pts.filter(p => new Date(p[0]) >= from); if (pts.length < 2) pts = c.pts.slice(-2);
  const W = 760, H = 260, L = 8, R = 8, TOP = 14, B = 26;
  const t0 = +new Date(pts[0][0]), t1 = +new Date(pts[pts.length - 1][0]) || t0 + 1;
  const vs = pts.map(p => p[1]); let mn = Math.min(...vs), mx = Math.max(...vs); const pad = (mx - mn) * .12 || mx * .02; mn -= pad; mx += pad;
  const X = t => L + ((t - t0) / ((t1 - t0) || 1)) * (W - L - R), Y = v => TOP + (1 - (v - mn) / (mx - mn)) * (H - TOP - B);
  const xy = pts.map(p => [X(+new Date(p[0])), Y(p[1])]);
  const line = xy.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L${xy[xy.length - 1][0].toFixed(1)} ${H - B} L${xy[0][0].toFixed(1)} ${H - B} Z`;
  const grid = [0, .25, .5, .75, 1].map(f => { const v = mn + (mx - mn) * (1 - f), y = TOP + f * (H - TOP - B); return `<line x1="0" x2="${W}" y1="${y}" y2="${y}"/><text x="${W - 4}" y="${y - 4}" text-anchor="end">${c.fmtV(v, true)}</text>`; }).join("");
  const lab = [pts[0], pts[Math.floor(pts.length / 2)], pts[pts.length - 1]].map((p, i) => `<text x="${[L, W / 2, W - R][i]}" y="${H - 6}" text-anchor="${["start", "middle", "end"][i]}">${pdate(p[0])}</text>`).join("");
  el.querySelector(".pc-svg").innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="g-${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".45"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs><g class="grid">${grid}</g><path d="${area}" fill="url(#g-${id})"/><path class="ln" d="${line}"/>${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${pts[i][2] ? 4 : 2.6}" class="${pts[i][2] ? "ap" : ""}"/>`).join("")}<g class="lab">${lab}</g><line class="cross" x1="0" x2="0" y1="${TOP}" y2="${H - B}" style="display:none"/></svg>`;
  const svg = el.querySelector("svg"), cross = svg.querySelector(".cross"), rv = el.querySelector(".pc-v"), rd = el.querySelector(".pc-d");
  const show = i => { const p = pts[i]; rv.textContent = (p[2] ? "≈ " : "") + c.fmtV(p[1]); rd.textContent = pdate(p[0], p[2]); cross.style.display = ""; cross.setAttribute("x1", xy[i][0]); cross.setAttribute("x2", xy[i][0]); };
  const move = e => { const r = svg.getBoundingClientRect(); const cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width * W; let bi = 0, bd = 1e9; xy.forEach((p, i) => { const d = Math.abs(p[0] - cx); if (d < bd) { bd = d; bi = i; } }); show(bi); };
  svg.onmousemove = move; svg.ontouchmove = move; svg.onmouseleave = () => { show(pts.length - 1); cross.style.display = "none"; };
}
function bindCharts() { document.querySelectorAll(".pchart").forEach(el => { drawChart(el.id, 99999); el.querySelectorAll(".pc-rng button").forEach(b => b.onclick = () => { el.querySelectorAll(".pc-rng button").forEach(x => x.classList.toggle("on", x === b)); drawChart(el.id, +b.dataset.d); }); }); }

/* building blocks */
const chainBlock = steps => `<div class="chain">${steps.map((s, i) => `<div class="node" style="--i:${i}"><span>${i + 1}</span>${T(s)}</div>${i < steps.length - 1 ? '<div class="link"><i></i></div>' : ""}`).join("")}</div>`;
const pastCard = ([d, h, dir, w, ap]) => `<div class="pcard ${dir > 0 ? "up" : dir < 0 ? "dn" : "fl"}"><div class="pd">${pdate(d, ap)} <b>${arrow(dir > 0 ? "up" : dir < 0 ? "dn" : "fl")}</b></div><b>${T(h)}</b><p>${T(w)}</p></div>`;
const reel = items => `<div class="reel" aria-label="${T(["What happened", "क्या हुआ"])}"><div class="reel-track">${items.map(pastCard).join("")}${items.map(pastCard).join("")}</div></div>`;
const timeline = items => `<ol class="tline">${items.map(([d, h, dir, w, ap]) => `<li class="${dir > 0 ? "up" : dir < 0 ? "dn" : "fl"}"><time>${pdate(d, ap)}</time><b>${T(h)}</b><p>${T(w)}</p></li>`).join("")}</ol>`;
function eventRow(e) { const [d, t, area, imp, w, tool, exp] = e; const sec = AREA_SEC[area];
  return `<div class="ev"><div class="ev-date"><b>${new Date(evAt(d)).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric" })}</b><span>${new Date(evAt(d)).toLocaleDateString(LANG === "hi" ? "hi-IN" : "en-IN", { timeZone: "Asia/Kolkata", month: "short" })}</span></div><div class="ev-body"><div class="ev-tags"><span class="tagc ${area}">${T(AREA[area])}</span><span class="imp">${"●".repeat(imp)}${"○".repeat(3 - imp)}</span>${exp ? `<span class="exp">${T(["date not yet confirmed", "तारीख़ अभी पक्की नहीं"])}</span>` : ""}</div><b>${T(t)}</b><div class="ev-when">🕒 ${whenLine(d)}</div><p>${T(w)}</p>${tool && tool.startsWith("g-") && GUIDE[tool.slice(2)] ? `<a class="ev-link" href="#${tool}">${GUIDE[tool.slice(2)].ic} ${T(["Full explainer", "पूरी जानकारी"])} →</a>` : tool && TOOL[tool] ? `<a class="ev-link" href="#t-${tool}">${TOOL[tool].ic} ${T(TOOL[tool].n)} →</a>` : sec ? `<a class="ev-link" href="#${sec}">${T(["Read more", "और पढ़ें"])} →</a>` : ""}</div><div class="ev-cd" data-cd="${d}">${cdInner(d)}</div></div>`; }
/* ---- event times (India time) + live countdowns ---- */
const evDay = d => d.slice(0, 10);
const evTimed = d => d.length > 10;
const evAt = d => Date.parse(evTimed(d) ? d + ":00+05:30" : d + "T00:00:00+05:30");   // the moment it happens (untimed: start of the day in India)
const evEnd = d => Date.parse(evDay(d) + "T23:59:59+05:30");                             // stays listed until the day ends in India
const BOT = typeof navigator !== "undefined" && navigator.webdriver;                      // prerender: no "your time", no ticking
const fmtWhen = (ms, tz, time) => new Date(ms).toLocaleString(LANG === "hi" ? "hi-IN" : "en-IN", { timeZone: tz, weekday: "short", day: "numeric", month: "short", ...(time ? { hour: "numeric", minute: "2-digit", hour12: true } : {}) });
const notIndia = ms => !BOT && new Date(ms).getTimezoneOffset() !== -330;
function whenLine(d) {
  const at = evAt(d);
  if (!evTimed(d)) return `${fmtWhen(at, "Asia/Kolkata")} · ${T(["time not announced", "समय घोषित नहीं"])}`;
  return `${fmtWhen(at, "Asia/Kolkata", 1)} IST${notIndia(at) ? ` <span class="ev-local">(${fmtWhen(at, undefined, 1)} ${T(["your time", "आपका समय"])})</span>` : ""}`;
}
/* countdown parts for an event: [big, small, state] */
function cdParts(d, now = Date.now()) {
  const at = evAt(d), ms = at - now, U2 = LANG === "hi" ? ["दि", "घं", "मि", "से"] : ["d", "h", "m", "s"];
  if (ms <= 0) return evTimed(d) ? ["✓", T(["happened today", "आज हुआ"]), "done"] : [T(["Today", "आज"]), T(["time not announced", "समय घोषित नहीं"]), "now"];
  if (ms > 7 * 864e5 || BOT) { const n = Math.ceil((at - now) / 864e5); return [String(n), T(["days", "दिन"]), "far"]; }
  const s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60, p = x => String(x).padStart(2, "0");
  return dd ? [`${dd}${U2[0]} ${hh}${U2[1]}`, `${p(mm)}${U2[2]} ${p(ss)}${U2[3]}`, "live"] : hh ? [`${hh}${U2[1]} ${p(mm)}${U2[2]}`, `${p(ss)}${U2[3]}`, "live"] : [`${mm}${U2[2]} ${p(ss)}${U2[3]}`, T(["to go", "बाक़ी"]), "live"];
}
const cdInner = d => { const [b, s, st] = cdParts(d); return `<b class="${st === "now" || st === "done" ? "now" : ""}">${b}</b><span>${s}</span>`; };
const cdInline = d => { const [b, s, st] = cdParts(d); return st === "live" ? `${b} ${s}` : `${b} ${s}`; };
function tickCountdowns() { document.querySelectorAll("[data-cd]").forEach(el => { const d = el.dataset.cd, html = el.dataset.mode === "inline" ? cdInline(d) : cdInner(d); if (el.innerHTML !== html) el.innerHTML = html; }); }
if (typeof window !== "undefined" && !BOT) setInterval(tickCountdowns, 1000);
const upcoming = (filter, n = 99) => EVENTS.filter(e => evEnd(e[0]) >= Date.now() && (!filter || filter.includes(e[2]))).slice(0, n);
/* RBI repo rate box – on the home page and the Compare rates page */
function repoBox(glass) {
  const at = evAt(REPO.at), ms = at - Date.now(), c = REPO.chg, cls = c > 0 ? "u" : c < 0 ? "d" : "";
  const chg = c ? `${c > 0 ? "▲" : "▼"}${Math.abs(c).toFixed(2)}` : T(["unchanged", "अपरिवर्तित"]);
  const next = ms > 0
    ? `${T(["Next decision: ", "अगला फ़ैसला: "])}<b>${whenLine(REPO.at)}</b>${ms <= 7 * 864e5 ? `<div class="repo-cd">⏳ ${T(["Decision in", "फ़ैसले में"])} <b data-cd="${REPO.at}" data-mode="inline">${cdInline(REPO.at)}</b></div>` : ""}`
    : `${T(["RBI announced its decision on ", "RBI ने फ़ैसला सुनाया: "])}${fmtWhen(at, "Asia/Kolkata")}. ${T(["We're updating this box with the result.", "नतीजे के साथ यह बॉक्स अपडेट हो रहा है।"])}`;
  return `<div class="card ${glass ? "glass " : ""}repo-box"><div><div class="meta">${u("repo_l")}</div><div class="repo-v">${pct(REPO.rate)} <span class="chg ${cls}">${chg}</span></div></div><div class="repo-t">${T([c > 0 ? "Raised on " : c < 0 ? "Cut on " : "Last changed ", c > 0 ? "बढ़ाया " : c < 0 ? "घटाया " : "पिछला बदलाव "])}${T(REPO.date)}. ${next} <a href="#t-repo" class="repo-l">${T(["See your EMI change →", "अपनी EMI का बदलाव देखें →"])}</a></div><span class="badge ok">${u("official")}</span></div>`;
}
const srcList = k => `<div class="src"><b>${T(["Sources", "स्रोत"])}:</b> ${PSRC[k].map(([l, h]) => `<a href="${h}" target="_blank" rel="noopener">${l}</a>`).join(" · ")}<br>${T(["Prices are benchmark/reference rates with the date shown, not live trading prices. Information only, not investment advice.", "भाव दिखाई गई तारीख़ के बेंचमार्क/संदर्भ भाव हैं, लाइव ट्रेडिंग भाव नहीं। केवल जानकारी, निवेश सलाह नहीं।"])}</div>`;
const fmtRs = (v, short) => short ? (v >= 1e5 ? "₹" + (v / 1e5).toFixed(2) + "L" : "₹" + num(v)) : inr(v);
const fmtUsd = (v, short) => "$" + (+v).toFixed(short ? 0 : 2);
const fmtFx = (v, short) => "₹" + (+v).toFixed(short ? 1 : 2);

/* market board rows: [key, label, value text, delta, spark pts, href] */
function boardRows() {
  const P = PULSE, rows = [];
  const g = P.gold, s = P.silver, cr = P.crude, rp = P.rupee;
  rows.push(["XAU", ["Gold 24K · 10 g", "सोना 24K · 10 ग्राम"], inr(g.v), delta(g.v, g.prev.v), g.hist.slice(-12), "#gold", "gold"]);
  rows.push(["XAU22", ["Gold 22K · 10 g", "सोना 22K · 10 ग्राम"], inr(Math.round(gPur(.916))), delta(gPur(.916), g.prev.v * .916), g.hist.slice(-12), "#gold", "gold"]);
  rows.push(["XAG", ["Silver 999 · 1 kg", "चाँदी 999 · 1 किलो"], inr(s.v), delta(s.v, s.prev.v), s.hist.slice(-12), "#silver", "silver"]);
  rows.push(["BRENT", ["Brent crude · bbl", "ब्रेंट क्रूड · बैरल"], fmtUsd(cr.v), delta(cr.v, cr.prev.v, 2), cr.hist.slice(-12), "#crude", "crude"]);
  rows.push(["USDINR", ["US $ → ₹", "US $ → ₹"], fmtFx(rp.v), delta(rp.v, rp.prev.v, 2, 1), rp.hist.slice(-12), "#rupee", "rupee"]);
  CUR.slice(1).forEach(([c, n, m, f]) => { const v = fxInr(P.fx.eur, c), pv = fxInr(P.fx.prevEur, c); if (v == null) return; rows.push([c + "INR", [`${f} ${c} → ₹${m > 1 ? " (" + m + ")" : ""}`, `${f} ${c} → ₹${m > 1 ? " (" + m + ")" : ""}`], fmtFx(v * m), delta(v * m, pv ? pv * m : null, 2, 1), P.fx.hist && P.fx.hist[c] ? P.fx.hist[c].slice(-12) : null, "#rupee", "rupee"]); });
  rows.push(["REPO", ["RBI repo rate", "RBI रेपो रेट"], pct(P.rates.repo), { cls: "fl", arr: "up", txt: "+0.50 (4 Dec)" }, null, "#interest", "rates"]);
  rows.push(["CPI", [`Inflation (${T(P.rates.cpiMonth)})`, `महँगाई (${T(P.rates.cpiMonth)})`], pct(P.rates.cpi), { cls: "dn", arr: "up", txt: "+" + (P.rates.cpi - P.rates.cpiPrev).toFixed(2) + T([" pts vs Sep", " अंक, सितंबर से"]) }, null, "#interest", "rates"]);
  return rows;
}
const boardTable = (rows, cls = "") => `<div class="board ${cls}"><div class="b-h"><span>${T(["Market", "बाज़ार"])}</span><span>${T(["Price", "भाव"])}</span><span>${T(["Change", "बदलाव"])}</span><span class="b-sp">${T(["Trend", "रुझान"])}</span></div>${rows.map(([k, l, v, d, sp, h, a]) => `<a class="b-r ${d ? d.cls : ""}" href="${h}" data-k="${k}"><span class="b-n"><i class="dot ${a}"></i>${T(l)}</span><span class="b-v">${v}</span><span class="b-c">${d ? arrow(d.arr || d.cls) + " " + d.txt : "–"}</span><span class="b-sp">${spark(sp, 90, 26)}</span></a>`).join("")}</div>`;

/* ================= MONEY PULSE: pages ================= */
const PULSE_PAGES = {};
function heroCards(k) {
  const P = PULSE;
  const card = (label, v, sub, rows) => `<div class="qcard"><div class="q-l">${T(label)}</div><div class="q-v">${v}</div><div class="q-s">${sub}</div>${rows ? `<div class="q-rows">${rows.map(([l, d]) => d ? `<div><span>${T(l)}</span><b class="${d.cls}">${arrow(d.arr || d.cls)} ${d.txt}</b></div>` : "").join("")}</div>` : ""}</div>`;
  if (k === "gold") { const g = P.gold, f = [[["24 carat (999)", "24 कैरेट (999)"], 1], [["22 carat (916)", "22 कैरेट (916)"], .916], [["18 carat (750)", "18 कैरेट (750)"], .75]];
    return f.map(([l, m], i) => card(l, inr(Math.round(gPur(m))), `${T(SEC.gold.unit)} · ${inr(Math.round(gPur(m) / 10))}/${T(["g", "ग्रा"])}${i ? " · " + (gPurIsIbja(m) ? T(["IBJA rate", "IBJA भाव"]) : T(["worked out from the 999 rate", "999 भाव से गणना"])) : ""}`, i ? null : [[[`vs ${fmtDate(g.prev.d)}`, `${fmtDate(g.prev.d)} से`], delta(g.v, g.prev.v)], [["vs 1 month ago", "1 महीने पहले से"], delta(g.v, g.m1.v)], [["vs 1 year ago", "1 साल पहले से"], delta(g.v, g.y1.v)], [["vs record (30 Jan)", "रिकॉर्ड (30 जनवरी) से"], delta(g.v, g.peak.v)]])).join("") + card(["With 3% GST (24K, 10 g)", "3% GST के साथ (24K, 10 ग्राम)"], inr(Math.round(g.v * 1.03)), T(["before making charges", "मेकिंग चार्ज से पहले"])); }
  if (k === "silver") { const s = P.silver;
    return card(["Silver 999 · 1 kg", "चाँदी 999 · 1 किलो"], inr(s.v), `${inr(Math.round(s.v / 100))} / 10 ${T(["g", "ग्रा"])} · ${inr(Math.round(s.v / 1000))}/${T(["g", "ग्रा"])}`, [[["vs 20 Nov", "20 नवंबर से"], delta(s.v, s.prev.v)], [["vs 1 month ago", "1 महीने पहले से"], delta(s.v, s.m1.v)], [["vs 1 year ago", "1 साल पहले से"], delta(s.v, s.y1.v)], [["vs record (29 Jan)", "रिकॉर्ड (29 जनवरी) से"], delta(s.v, s.peak.v)]]) + card(["With 3% GST (1 kg)", "3% GST के साथ (1 किलो)"], inr(Math.round(s.v * 1.03)), T(["before making charges", "मेकिंग चार्ज से पहले"])) + card(["Gold–silver ratio", "गोल्ड–सिल्वर अनुपात"], (P.gold.v / (s.v / 100)).toFixed(1), T(["10 g gold ÷ 10 g silver", "10 ग्राम सोना ÷ 10 ग्राम चाँदी"])); }
  if (k === "crude") { const c = P.crude;
    return card(["Brent crude", "ब्रेंट क्रूड"], fmtUsd(c.v), T(SEC.crude.unit), [[["vs 20 Nov", "20 नवंबर से"], delta(c.v, c.prev.v, 2)], [["vs before the war (~$73)", "युद्ध से पहले (~$73) से"], delta(c.v, c.prewar.v, 2)]]) + card(c.basket.l, fmtUsd(c.basket.v), "PPAC") + card(["In rupees", "रुपये में"], inr(Math.round(c.v * P.rupee.v)), T(["per barrel at today's ₹/$", "आज के ₹/$ पर प्रति बैरल"])); }
  if (k === "rupee") { const r = P.rupee;
    return card(["1 US dollar", "1 अमेरिकी डॉलर"], fmtFx(r.v), T(["Higher number = weaker rupee", "बड़ा नंबर = कमज़ोर रुपया"]), [[["vs previous day", "पिछले दिन से"], delta(r.v, r.prev.v, 2, 1)], [["vs record low (8 Oct)", "रिकॉर्ड निचले स्तर (8 अक्टूबर) से"], delta(r.v, r.low.v, 2, 1)], [["vs 1 year ago", "1 साल पहले से"], delta(r.v, r.y1.v, 2, 1)]]) + card(["1 euro", "1 यूरो"], fmtFx(fxInr(P.fx.eur, "EUR")), "ECB") + card(["1 UAE dirham", "1 यूएई दिरहम"], fmtFx(fxInr(P.fx.eur, "AED")), T(["via the fixed $ peg", "तय $ पेग से"])); }
  if (k === "interest") { const r = P.rates;
    return card(["RBI repo rate", "RBI रेपो रेट"], pct(r.repo), T(["since 4 Dec 2026 (+0.50%)", "4 दिसंबर 2026 से (+0.50%)"])) + card(["Retail inflation", "खुदरा महँगाई"], pct(r.cpi), `${T(r.cpiMonth)} · ${T(["food", "खाना"])} ${pct(r.food)}`, [[["vs September", "सितंबर से"], { cls: "dn", arr: "up", txt: "+" + (r.cpi - r.cpiPrev).toFixed(2) + T([" pts", " अंक"]) }]]) + card(["US Fed rate", "अमेरिकी फ़ेड दर"], r.fed, T(["raised 0.25% on 9 Dec", "9 दिसंबर को 0.25% बढ़ी"])) + card(["Best 1-yr FD (our list)", "सबसे अच्छी 1-साल FD (हमारी सूची)"], pct(sorted(1, "g")[0].v), sorted(1, "g")[0].n); }
  return "";
}
function cityTable() { const c = PULSE.cities;
  return `<div class="card glass"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><h3>🏙️ ${T(["Gold & silver price by city", "शहर के हिसाब से सोना-चाँदी"])}</h3><span class="meta">${fmtDate(c.d)} · ${c.src}</span></div>
  <div class="tw"><table class="t"><thead><tr><th>${T(["City", "शहर"])}</th><th class="n">24K · 10 g</th><th class="n">22K · 10 g</th><th class="n">${T(["Silver · 1 kg", "चाँदी · 1 किलो"])}</th></tr></thead><tbody>${c.rows.map(r => `<tr><td>${LANG === "hi" ? r[1] : r[0]}</td><td class="n">${inr(r[2])}</td><td class="n">${inr(r[3])}</td><td class="n">${r[4] ? inr(r[4]) : "–"}</td></tr>`).join("")}</tbody></table></div>
  <p class="meta" style="margin-top:10px">${T(["Retail city rates before GST and making charges. They differ a little from the national IBJA rate because of local premiums, transport and dealer costs. Your jeweller's price can differ again.", "GST और मेकिंग चार्ज से पहले शहर के खुदरा भाव। स्थानीय प्रीमियम, ढुलाई और डीलर लागत से ये राष्ट्रीय IBJA भाव से थोड़े अलग होते हैं। आपके ज्वेलर का भाव फिर अलग हो सकता है।"])}</p></div>`; }
function histTable(k) { const h = PULSE[k].hist.slice(-10).reverse(); const f = k === "gold" || k === "silver" ? inr : k === "crude" ? fmtUsd : fmtFx;
  return `<div class="tw"><table class="t"><thead><tr><th>${T(["Date", "तारीख़"])}</th><th class="n">${T(["Price", "भाव"])}</th><th class="n">${T(["Change", "बदलाव"])}</th></tr></thead><tbody>${h.map((p, i) => { const nx = h[i + 1]; const d = nx ? delta(p[1], nx[1], k === "gold" || k === "silver" ? 0 : 2, k === "rupee") : null; return `<tr><td>${pdate(p[0], p[2])}</td><td class="n">${p[2] ? "≈ " : ""}${f(p[1])}</td><td class="n ${d ? d.cls : ""}">${d ? arrow(d.arr || d.cls) + " " + d.txt : "–"}</td></tr>`; }).join("")}</tbody></table></div>`; }
function secPage(k) {
  const S = SEC[k], pk = PASTKEY[k], data = PULSE[k], past = PAST[pk];
  const fmt = k === "gold" || k === "silver" ? fmtRs : k === "crude" ? fmtUsd : fmtFx;
  const notes = { gold: ["IBJA 999 rate (₹ per 10 g) on the days we have checked. Hover or tap to read a day.", "जाँचे गए दिनों का IBJA 999 भाव (₹ प्रति 10 ग्राम)। किसी दिन का भाव देखने के लिए हॉवर या टैप करें।"], silver: ["IBJA 999 rate (₹ per kg) on the days we have checked.", "जाँचे गए दिनों का IBJA 999 भाव (₹ प्रति किलो)।"], crude: ["Brent, $ per barrel. Big dots (≈) are approximate monthly levels; the daily series fills in automatically.", "ब्रेंट, $ प्रति बैरल। बड़े बिंदु (≈) अनुमानित मासिक स्तर हैं; रोज़ का आँकड़ा अपने-आप जुड़ता है।"], rupee: ["Rupees per US dollar. Up = weaker rupee.", "प्रति अमेरिकी डॉलर रुपये। ऊपर = कमज़ोर रुपया।"] };
  const rel = upcoming(k === "interest" ? ["rates"] : k === "gold" || k === "silver" ? ["gold", "rates", "tax"] : k === "rupee" ? ["rupee", "rates", "gold", "crude"] : [k], 4);
  return `<section class="phero"><div class="wrap">${crumbs([["#home", ["Markets", "बाज़ार"]], [null, S.n]])}
    <h1 class="pt"><span class="pic">${S.ic}</span> ${T(S.n)} <span class="live"><i></i>${T(["Updated", "अपडेट"])} ${data && data.d ? fmtDate(data.d) : PULSE.asof}</span></h1>
    <p class="lead">${T(S.tag)}</p>
    <div class="qgrid">${heroCards(k)}</div>
    ${data && data.src ? `<p class="meta" style="margin-top:10px">${T(["Source", "स्रोत"])}: ${T(data.src)}</p>` : ""}<p class="meta byline" style="margin-top:4px">✍️ ${T(["By the Wisecrest editorial team · checked against official sources", "Wisecrest संपादकीय टीम · आधिकारिक स्रोतों से जाँचा गया"])} · <a href="#editorial">${T(["How we work", "हम कैसे काम करते हैं"])}</a></p>
  </div></section>
  ${past ? `<div class="reel-wrap"><div class="wrap"><div class="rh"><span class="pulse-dot"></span>${T(["What moved it – past events", "किसने हिलाया – पिछली घटनाएँ"])}</div></div>${reel(past)}</div>` : ""}
  <div class="wrap page" style="padding-top:20px">
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><h2 class="st" style="margin-top:6px">📰 ${T(["Latest", "ताज़ा"])} ${T(S.n)} ${T(["updates", "अपडेट"])}</h2><a href="#updates" class="more-l">${T(["All updates", "सभी अपडेट"])} →</a></div>
    ${pubSlot("topic=" + (k === "interest" ? "rates" : k) + "&limit=3", ["No new updates on this yet.", "इस पर अभी कोई नया अपडेट नहीं।"])}
    ${data && data.hist ? `<h2 class="st">📈 ${T(["Past prices", "पिछले भाव"])}</h2><div class="two"><div class="card glass">${chartBox("ch-" + k, data.hist, fmt, { note: notes[k] })}</div><div class="card glass"><h3>${T(["Recent readings", "हाल के भाव"])}</h3>${histTable(k)}</div></div>` : ""}
    ${k === "gold" || k === "silver" ? `<div style="margin-top:22px">${purityTable(k)}</div><div style="margin-top:22px">${cityTable()}</div>${k === "gold" ? `<h2 class="st">🏙️ ${T(["Gold rate by city", "शहर के हिसाब से सोने का भाव"])}</h2>${cityLinks()}` : ""}` : ""}
    ${k === "rupee" ? `<h2 class="st">💱 ${T(["Other currencies in rupees", "दूसरी मुद्राएँ रुपये में"])}</h2>${boardTable(boardRows().filter(r => /INR$/.test(r[0])))}<p class="meta" style="margin-top:8px">${T(PULSE.fx.src)}, ${fmtDate(PULSE.fx.d)}. ${T(["Bank and money-changer rates add a margin.", "बैंक और मनी-चेंजर अपना मार्जिन जोड़ते हैं।"])}</p>` : ""}
    <h2 class="st">🔎 ${T(["Why it is moving now", "अभी क्यों बदल रहा है"])}</h2>
    <div class="why">${S.why.map(([h, p], i) => `<div class="card glass"><span class="wn">${i + 1}</span><h3>${T(h)}</h3><p>${T(p)}</p></div>`).join("")}</div>
    <h2 class="st">🔗 ${T(["How it reaches your pocket", "आपकी जेब तक असर कैसे पहुँचता है"])}</h2>${chainBlock(S.chain)}
    <h2 class="st">👛 ${T(["What it means for you", "आपके लिए इसका मतलब"])}</h2>
    <div class="grid means">${S.means.map(([ic, h, p, tool]) => `<div class="card glass"><div class="mi">${ic}</div><h3>${T(h)}</h3><p>${T(p)}</p>${tool && TOOL[tool] ? `<a class="ev-link" href="#t-${tool}">${T(["Try", "आज़माएँ"])}: ${T(TOOL[tool].n)} →</a>` : ""}</div>`).join("")}</div>
    ${past ? `<h2 class="st">🗓️ ${T(["Timeline", "समयरेखा"])}</h2>${timeline(past)}` : ""}
    ${rel.length ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:38px;gap:10px"><h2 class="st" style="margin:0">⏭️ ${T(["Coming up", "आगे क्या है"])}</h2><a href="#calendar" class="more-l">${T(["Full calendar", "पूरा कैलेंडर"])} →</a></div><div class="evs">${rel.map(eventRow).join("")}</div>` : ""}
    <h2 class="st">🧮 ${T(["Related calculators", "संबंधित कैलकुलेटर"])}</h2><div class="grid">${S.tools.filter(id => TOOL[id]).map(id => toolCard(TOOL[id])).join("")}</div>
    ${k === "gold" ? faqBlock(GOLD_FAQ) : k === "silver" ? faqBlock(SILVER_FAQ) : ""}
    ${srcList(pk)}
  </div>`;
}
["gold", "silver", "crude", "rupee", "interest"].forEach(k => { PULSE_PAGES[k] = () => secPage(k); PULSE_PAGES[k].after = () => { bindCharts(); revealAll(); }; });

let calFilter = "all";
PULSE_PAGES.calendar = () => {
  const list = upcoming(calFilter === "all" ? null : [calFilter]);
  const byM = {}; list.forEach(e => { const m = new Date(evAt(e[0])).toLocaleDateString(LANG === "hi" ? "hi-IN" : "en-IN", { timeZone: "Asia/Kolkata", month: "long", year: "numeric" }); (byM[m] = byM[m] || []).push(e); });
  return `<section class="phero"><div class="wrap">${crumbs([[null, ["Money calendar", "पैसे का कैलेंडर"]]])}<h1 class="pt"><span class="pic">🗓️</span> ${T(["Money calendar", "पैसे का कैलेंडर"])}</h1><p class="lead">${T(["Upcoming events that can move gold, oil, the rupee, interest rates and your taxes – with what to watch for each.", "आने वाली घटनाएँ जो सोना, तेल, रुपया, ब्याज दरें और आपका टैक्स हिला सकती हैं – हर एक में क्या देखें।"])}</p>
  <div class="chips" id="calchips">${[["all", ["All", "सब"]], ...Object.entries(AREA)].map(([k, l]) => `<button class="chip ${calFilter === k ? "on" : ""}" data-k="${k}">${T(l)}</button>`).join("")}</div></div></section>
  <div class="wrap" style="margin-top:18px"><h2 class="st" style="margin-top:0">📌 ${T(["This week's key dates (our Monday post)", "इस हफ़्ते की ज़रूरी तारीख़ें (हमारी सोमवार पोस्ट)"])}</h2>${pubSlot("kind=calendar&limit=1", ["Our Monday 'this week' post appears here.", "हमारी सोमवार की 'इस हफ़्ते' पोस्ट यहाँ दिखेगी।"])}</div>
  <div class="wrap page" style="padding-top:16px">${Object.entries(byM).map(([m, es]) => `<h2 class="st">${m}</h2><div class="evs">${es.map(eventRow).join("")}</div>`).join("") || `<p class="lead">${T(["Nothing scheduled in this area right now.", "इस श्रेणी में अभी कुछ तय नहीं।"])}</p>`}
  <p class="meta" style="margin-top:24px">${T(["●●● = big impact. Dates marked 'not yet confirmed' follow the usual pattern and may change. Times are India time (IST); outside India, your own time is shown in brackets.", "●●● = बड़ा असर। 'अभी पक्की नहीं' वाली तारीख़ें सामान्य पैटर्न पर हैं और बदल सकती हैं। समय भारतीय समय (IST) है; भारत के बाहर आपका अपना समय कोष्ठक में दिखता है।"])}</p></div>`;
};
PULSE_PAGES.calendar.after = () => document.querySelectorAll("#calchips .chip").forEach(b => b.onclick = () => { calFilter = b.dataset.k; route(true); });

PULSE_PAGES.home = () => {
  const allPast = Object.entries(PAST).flatMap(([k, a]) => a.map(x => [x[0], x[1], x[2], x[3], x[4] || 0, k])).sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 14);
  const wire = allPast.map(([d, h, dir, w, ap, k]) => `<a class="w-i" href="#${AREA_SEC[k] || "home"}"><time>${pdate(d, ap)}</time><span class="tagc ${k}">${T(AREA[k])}</span><b class="${dir > 0 ? "up" : dir < 0 ? "dn" : ""}">${arrow(dir > 0 ? "up" : dir < 0 ? "dn" : "fl")}</b> ${T(h)}</a>`).join("");
  const tiles = [["gold", "🪙", ["Gold 24K", "सोना 24K"], inr(PULSE.gold.v), delta(PULSE.gold.v, PULSE.gold.prev.v), PULSE.gold.hist.slice(-12), ["/10 g", "/10 ग्रा"]], ["silver", "🥈", ["Silver", "चाँदी"], inr(PULSE.silver.v), delta(PULSE.silver.v, PULSE.silver.prev.v), PULSE.silver.hist.slice(-12), ["/kg", "/किलो"]], ["crude", "🛢️", ["Brent crude", "ब्रेंट क्रूड"], fmtUsd(PULSE.crude.v), delta(PULSE.crude.v, PULSE.crude.prev.v, 2), PULSE.crude.hist.slice(-8), ["/bbl", "/बैरल"]], ["rupee", "💱", ["US $ in ₹", "US $ रुपये में"], fmtFx(PULSE.rupee.v), delta(PULSE.rupee.v, PULSE.rupee.prev.v, 2, 1), PULSE.rupee.hist.slice(-12), ["", ""]], ["interest", "🏦", ["Repo rate", "रेपो रेट"], pct(PULSE.rates.repo), { cls: "fl", arr: "up", txt: "+0.25% (7 Oct)" }, null, ["RBI", "RBI"]]];
  const pop = ["regime", "fd", "homeemi", "goldloan", "sip", "repo", "gold", "ppf"].filter(id => TOOL[id]).map(id => toolCard(TOOL[id])).join("");
  return `<section class="nhero"><div class="wrap">
    <div class="nh-top"><span class="live"><i></i>${T(["Money Pulse", "मनी पल्स"])} · ${T(["updated", "अपडेट"])} ${PULSE.asof}</span></div>
    <h1>${T(["India's money, <em>decoded.</em>", "भारत का पैसा, <em>आसान भाषा में।</em>"])}</h1>
    <p class="sub">${T(["Gold, silver, oil, the rupee and interest rates – today's number, what changed, why it happened, and what it means for your pocket. Plus 50+ free calculators.", "सोना, चाँदी, तेल, रुपया और ब्याज दरें – आज का भाव, क्या बदला, क्यों बदला, और आपकी जेब पर असर। साथ में 50+ मुफ़्त कैलकुलेटर।"])}</p>
    <div class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="hq" autocomplete="off" placeholder="${u("sph")}" aria-label="${u("search")}"><div class="results" id="hres"></div></div>
    <div class="tiles">${tiles.map(([k, ic, l, v, d, sp, unit]) => `<a class="tile t-${k}" href="#${k}"><div class="t-l">${ic} ${T(l)}</div><div class="t-v">${v}<small>${T(unit)}</small></div><div class="t-c ${d ? d.cls : ""}">${d ? arrow(d.arr || d.cls) + " " + d.txt : ""}</div>${spark(sp, 160, 40)}</a>`).join("")}</div>
    ${repoBox(true)}
  </div></section>
  <div class="wrap page" style="padding-top:26px">
    <div class="term">
      <div class="card glass term-board"><div class="th"><h3>📊 ${T(["Market board", "मार्केट बोर्ड"])}</h3><span class="meta">${T(["Tap a row for the full story", "पूरी कहानी के लिए पंक्ति पर टैप करें"])}</span></div>${boardTable(boardRows(), "compact")}<p class="meta" style="margin-top:10px">${T(["Benchmark and reference rates with their dates – not live trading quotes. Change = since the previous reading we have.", "तारीख़ वाले बेंचमार्क और संदर्भ भाव – लाइव ट्रेडिंग भाव नहीं। बदलाव = पिछली उपलब्ध रीडिंग से।"])}</p></div>
      <div class="card glass term-wire"><div class="th"><h3><span class="pulse-dot"></span> ${T(["News wire", "न्यूज़ वायर"])}</h3></div><div class="wire"><div class="wire-track">${wire}${wire}</div></div></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:38px;gap:10px"><h2 class="st" style="margin:0">📰 ${T(["Latest updates", "ताज़ा अपडेट"])}</h2><a href="#updates" class="more-l">${T(["All updates", "सभी अपडेट"])} →</a></div>
    ${pubSlot("kind=news,weekly,calendar&limit=6")}
    <h2 class="st">📊 ${T(["Latest market close", "ताज़ा मार्केट क्लोज़"])}</h2>${pubSlot("kind=market&limit=1", ["The daily market close appears here after 5 pm India time.", "रोज़ का मार्केट क्लोज़ भारत समय शाम 5 बजे के बाद यहाँ दिखेगा।"])}
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:38px;gap:10px"><h2 class="st" style="margin:0">⏭️ ${T(["Coming up", "आगे क्या है"])}</h2><a href="#calendar" class="more-l">${T(["Full calendar", "पूरा कैलेंडर"])} →</a></div>
    <div class="evs">${upcoming(null, 4).map(eventRow).join("")}</div>
    <h2 class="st">🔗 ${T(["How oil reaches your EMI", "तेल आपकी EMI तक कैसे पहुँचता है"])}</h2>${chainBlock(SEC.crude.chain)}
    <h2 class="st">${u("popular")}</h2><div class="grid">${pop}</div>
    <h2 class="st">${u("iam")}</h2><div class="chips">${Object.entries(PERSONAS).map(([k, p]) => `<a class="chip" href="#for-${k}">${p.ic} ${T(p.n)}</a>`).join("")}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:38px"><h2 class="st" style="margin:0">${u("learn")}</h2><a href="#learn" class="more-l">${T(["All guides", "सभी गाइड"])} →</a></div>
    <div class="grid">${["fraud", "dicgc", "cibil", "healthins", "newact", "cardtrap"].filter(id => GUIDE[id]).map(id => guideCard(GUIDE[id])).join("")}</div>
    ${nlBlock()}
  </div>`;
};
PULSE_PAGES.home.after = () => { bindSearch($("#hq"), $("#hres")); revealAll(); };

function revealAll() { const els = document.querySelectorAll(".reveal"); if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; } const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 }); els.forEach(e => io.observe(e)); }

/* ================= theme + background ================= */
const THEME_OF = { gold: "gold", silver: "silver", crude: "crude", rupee: "rupee", interest: "blue", calendar: "violet", "t-gold": "gold", "t-goldloan": "gold", "t-repo": "blue", "t-homeemi": "blue", "t-fd": "blue", rates: "blue" };
function setTheme(path) { const t = THEME_OF[path] || "neo"; if (document.body.dataset.theme !== t) { document.body.dataset.theme = t; FX.theme(t); } }
const FX = (() => {
  const C = { neo: ["#22d3ee", "#a78bfa"], gold: ["#fbbf24", "#f59e0b"], silver: ["#e2e8f0", "#94a3b8"], crude: ["#f97316", "#78350f"], rupee: ["#fb923c", "#22c55e"], blue: ["#60a5fa", "#2563eb"], violet: ["#c084fc", "#818cf8"] };
  let cv, ctx, ps = [], col = C.neo, run = false, W = 0, H = 0;
  const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() { W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio; }
  function seed() { const n = Math.min(70, Math.round(innerWidth / 18)); ps = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.8 + .4) * devicePixelRatio, s: (Math.random() * .35 + .08) * devicePixelRatio, a: Math.random() * Math.PI * 2, c: Math.random() < .6 ? 0 : 1 })); }
  function frame() { if (!run) return; ctx.clearRect(0, 0, W, H); for (const p of ps) { p.y -= p.s; p.a += .02; p.x += Math.sin(p.a) * .3; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } const tw = .35 + .45 * (Math.sin(p.a * 2) + 1) / 2; ctx.beginPath(); ctx.fillStyle = col[p.c]; ctx.globalAlpha = tw; ctx.shadowBlur = 12 * devicePixelRatio; ctx.shadowColor = col[p.c]; ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; requestAnimationFrame(frame); }
  function init() { cv = document.createElement("canvas"); cv.id = "fx"; cv.setAttribute("aria-hidden", "true"); document.body.prepend(cv); const au = document.createElement("div"); au.id = "aurora"; au.setAttribute("aria-hidden", "true"); document.body.prepend(au); ctx = cv.getContext("2d"); size(); seed(); addEventListener("resize", () => { size(); seed(); }); document.addEventListener("visibilitychange", () => { run = !document.hidden && !still; if (run) frame(); }); run = !still; if (run) frame(); else { ctx && seed(); } }
  return { init, theme(t) { col = C[t] || C.neo; } };
})();

/* ================= live data refresh ================= */
/* gold value for a purity: IBJA's own published rate when we have it, else worked out from 999 */
const gPur = f => { const k = String(Math.round(f * 1000)), p = PULSE.gold.pur; return f !== 1 && p && p[k] ? p[k] : PULSE.gold.v * f; };
const gPurIsIbja = f => !!(f !== 1 && PULSE.gold.pur && PULSE.gold.pur[String(Math.round(f * 1000))]);
/* merge newer gold / silver / city rates (from data/pulse.json or rates Pradeep approved in BB Admin) */
function mergeRates(j) {
  let changed = false;
  ["gold", "silver"].forEach(k => {
    const n = j && j[k]; if (!n || !n.d || !n.v || n.d < PULSE[k].d) return;
    const P = PULSE[k], pts = (n.extra || []).concat([[n.d, n.v]]);
    pts.forEach(([d, v]) => { if (d && v && !P.hist.some(p => p[0] === d)) P.hist.push([d, v]); });
    P.hist.sort((a, b) => a[0].localeCompare(b[0]));
    if (n.d > P.d) { P.prev = n.prev || { d: P.d, v: P.v }; } else if (n.prev) P.prev = n.prev;
    P.d = n.d; P.v = n.v; if (n.pur) P.pur = n.pur; if (n.src) P.src = n.src; if (n.session) P.session = n.session;
    changed = true;
  });
  if (j && j.cities && j.cities.d && (!PULSE.cities.d || j.cities.d >= PULSE.cities.d) && Array.isArray(j.cities.rows) && j.cities.rows.length) { PULSE.cities = { ...PULSE.cities, ...j.cities }; changed = true; }
  if (j && j.rates && j.rates.d && (!PULSE.rates.d || j.rates.d >= PULSE.rates.d)) { PULSE.rates = { ...PULSE.rates, ...j.rates }; changed = true; }
  return changed;
}
async function loadApprovedRates() {
  try { const r = await fetch("/api/pub/rates", { cache: "no-store" }); if (!r.ok) return false; return mergeRates(await r.json()); } catch (e) { return false; }
}
async function loadPulse() {
  try {
    const r = await fetch("/data/pulse.json", { cache: "no-store" }); if (!r.ok) return; const j = await r.json(); let changed = false;
    if (j.brent && j.brent.length > 5) { const h = j.brent, old = PULSE.crude.hist; PULSE.crude.hist = [...old.filter(p => p[2] && p[0] < h[0][0]), ...h, ...old.filter(p => !p[2] && p[0] > h[h.length - 1][0])]; const last = h[h.length - 1], wk = h[Math.max(0, h.length - 6)]; if (last[0] >= PULSE.crude.d) { PULSE.crude.v = last[1]; PULSE.crude.d = last[0]; PULSE.crude.prev = { d: wk[0], v: wk[1] }; PULSE.crude.src = ["Brent spot (US EIA)", "ब्रेंट स्पॉट (US EIA)"]; } changed = true; }
    if (j.fx && j.fx.eur && j.fx.d >= PULSE.fx.d) { PULSE.fx = { ...PULSE.fx, ...j.fx }; changed = true;
      if (j.fx.usdinr && j.fx.usdinr.length) { const h = j.fx.usdinr, last = h[h.length - 1]; if (last[0] > PULSE.rupee.d) { PULSE.rupee.prev = { d: h[h.length - 2][0], v: h[h.length - 2][1] }; PULSE.rupee.v = last[1]; PULSE.rupee.d = last[0]; PULSE.rupee.src = ["ECB reference rates (cross rate)", "ECB संदर्भ दरें (क्रॉस रेट)"]; } PULSE.rupee.hist = [...PULSE.rupee.hist.filter(p => p[0] < h[0][0]), ...h]; } }
    if (mergeRates(j)) changed = true;
    if (await loadApprovedRates()) changed = true;
    if (j.updated) PULSE.asof = j.updated;
    if (changed) { renderTicker(); const p = currentKey().split("?")[0]; if (PULSE_PAGES[p]) route(true); }
  } catch (e) { }
}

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

/* ================= extra page content for search (Phase 2) =================
   TOOL_EXTRA: "how it works", a worked example (same numbers the calculator opens with)
   and common questions for the 15 most-searched calculators. English text.
   CITY: city gold pages. GOLD_FAQ / SILVER_FAQ: questions on the rate pages. */
const TOOL_EXTRA = {
  regime: {
    how: ["The old regime lets you claim deductions such as HRA, 80C (up to ₹1.5 lakh), 80D health insurance and home loan interest, but has higher slab rates and a ₹50,000 standard deduction.", "The new regime has lower slabs, a ₹75,000 standard deduction for salaried people and a rebate that makes tax nil when taxable income is up to ₹12 lakh, but most deductions are not allowed.", "The calculator works out your tax both ways, including the rebate, surcharge and 4% cess, and shows which is lower."],
    ex: "Salary ₹15 lakh plus ₹50,000 other income, HRA exemption ₹1.2 lakh, 80C ₹1.5 lakh and 80D ₹25,000. Old regime tax: ₹1,80,211. New regime tax: ₹1,05,300. Here the new regime saves about ₹74,900 a year.",
    faq: [["Which tax regime is better for salaried people?", "It depends on your deductions. If your HRA, 80C, 80D and home loan interest together are small, the new regime usually wins because of its lower slabs and the ₹12 lakh rebate. People with big deductions, especially home loan interest plus HRA, can still pay less under the old regime. Put in your own numbers to see."],
      ["Can I switch between the old and new regime every year?", "Salaried people without business income can choose each year when filing the return. People with business income can switch back to the old regime only once."],
      ["Is the new regime the default?", "Yes. If you do not choose, tax is worked out under the new regime. Tell your employer at the start of the year if you want the old regime for TDS."]]
  },
  incometax: {
    how: ["New regime slabs for Tax Year 2026-27: up to ₹4 lakh nil, ₹4–8 lakh 5%, ₹8–12 lakh 10%, ₹12–16 lakh 15%, ₹16–20 lakh 20%, ₹20–24 lakh 25% and above ₹24 lakh 30%.", "A rebate makes the tax nil if taxable income is up to ₹12 lakh, and salaried people get a ₹75,000 standard deduction, so a salary up to ₹12.75 lakh pays no income tax. 4% health and education cess is added on top of the tax."],
    ex: "Salary ₹18 lakh with ₹1.5 lakh of old-regime deductions. New regime: taxable income ₹17.25 lakh, tax ₹1,45,000 plus ₹5,800 cess = ₹1,50,800 (about ₹12,567 a month). The old regime would cost ₹3,04,200.",
    faq: [["How much salary is tax-free in the new regime?", "Up to ₹12.75 lakh for salaried people: ₹75,000 standard deduction brings taxable income to ₹12 lakh, and the rebate covers tax up to that level."],
      ["What is cess?", "A 4% health and education cess is charged on your income tax (and surcharge). It is part of the tax you pay."],
      ["Does this include surcharge?", "Yes. Surcharge applies to very high incomes (above ₹50 lakh) and the calculator adds it automatically."]]
  },
  inhand: {
    how: ["CTC (cost to company) is not what reaches your bank. It includes the employer's PF (12% of basic) and gratuity (about 4.81% of basic), which are not paid monthly.", "From the gross salary we take your own 12% PF, professional tax and income tax under the new regime with the ₹75,000 standard deduction. What is left, divided by 12, is your monthly in-hand pay."],
    ex: "CTC ₹12 lakh with basic at 50%. Gross salary ₹10.99 lakh, your PF ₹72,000, professional tax ₹2,400, income tax nil under the new regime. In-hand ≈ ₹85,395 a month.",
    faq: [["Why is my in-hand salary much lower than CTC ÷ 12?", "Because CTC includes the employer's PF and gratuity, and your own PF, professional tax and income tax are cut every month."],
      ["Does a higher basic salary reduce in-hand pay?", "Usually yes, a little: PF is 12% of basic, so a higher basic means more goes into PF (which is still your savings)."],
      ["What is professional tax?", "A small state tax on salaries, up to ₹2,500 a year. Some states do not charge it."]]
  },
  hra: {
    how: ["Under the old regime, the tax-free part of HRA is the lowest of three amounts: the HRA you actually receive; rent paid minus 10% of salary (basic + DA); and 50% of salary in Delhi, Mumbai, Kolkata, Chennai (and the other cities now given the 50% limit) or 40% elsewhere.", "HRA exemption is not available in the new tax regime."],
    ex: "Basic ₹50,000 a month, HRA ₹20,000, rent ₹22,000 in a metro. Yearly: HRA ₹2.4 lakh, rent minus 10% of salary ₹2.04 lakh, 50% of salary ₹3 lakh. Tax-free HRA = ₹2,04,000; the other ₹36,000 is taxable.",
    faq: [["Can I claim HRA in the new tax regime?", "No. HRA exemption is only in the old regime."],
      ["Do I need my landlord's PAN?", "If your rent is more than ₹1 lakh a year, your employer will ask for the landlord's PAN."],
      ["Can I claim HRA if I pay rent to my parents?", "Yes, if you really pay the rent and your parents show it as income in their return. Keep bank transfer records."]]
  },
  fd: {
    how: ["Most Indian banks compound FD interest every quarter. The maturity value is P × (1 + r/4)^(4 × years).", "FD interest is added to your income and taxed at your slab rate plus 4% cess, whether or not the bank cut TDS. The calculator also shows the real return: your after-tax growth after removing inflation."],
    ex: "₹5 lakh at 7.25% for 3 years, 20% tax slab, 4% inflation. Interest ₹1,20,273, tax ₹25,017, you get back ₹5,95,257. After-tax return 5.99% a year, about 1.91% a year after inflation.",
    faq: [["Is FD interest taxable?", "Yes. It is added to your income and taxed at your slab rate each year, even if you get it only at maturity."],
      ["When does the bank cut TDS on FD interest?", "When interest from that bank goes above ₹50,000 in a year (₹1 lakh for senior citizens). You can submit Form 15G/15H if your total income is below the taxable limit."],
      ["Is my FD safe if the bank fails?", "DICGC insures up to ₹5 lakh per depositor per bank, including interest."]]
  },
  rd: {
    how: ["In a recurring deposit you put in the same amount every month. Each instalment earns interest compounded quarterly for the months it stays in the account, and everything is paid back at maturity.", "Like FD interest, RD interest is taxable at your slab rate."],
    ex: "₹5,000 a month for 5 years at 6.7% (the post office RD rate). You deposit ₹3,00,000 and get ₹3,56,829 at maturity, so ₹56,829 is interest.",
    faq: [["Is RD better than SIP?", "They do different jobs. RD gives a fixed, guaranteed return; a SIP in mutual funds can earn more over long periods but the value goes up and down."],
      ["Is RD interest taxable?", "Yes, at your slab rate. Banks cut TDS if interest crosses the yearly limit."],
      ["What happens if I miss an RD instalment?", "Banks and the post office charge a small penalty, and several missed instalments can close the account early."]]
  },
  ppf: {
    how: ["PPF interest is compounded yearly at the rate the government sets every quarter. Deposits made by 5 April earn interest for the whole year.", "You can put in ₹500 to ₹1.5 lakh a year for 15 years. Deposits qualify for 80C (old regime), and the interest and maturity amount are tax-free."],
    ex: "₹1.5 lakh every year for 15 years at 7.1%: you deposit ₹22.5 lakh and get about ₹40.68 lakh, tax-free. Interest earned: ₹18.18 lakh.",
    faq: [["What is the current PPF interest rate?", "The calculator uses the current rate set by the government for this quarter. It is reviewed every three months."],
      ["Can I withdraw from PPF before 15 years?", "Partial withdrawals are allowed from the 7th financial year, and the account can be closed early after 5 years in special cases such as illness or higher education."],
      ["Can I extend PPF after 15 years?", "Yes, in blocks of 5 years, with or without new deposits."]]
  },
  ssy: {
    how: ["Sukanya Samriddhi Yojana is a savings account for a girl child below 10. You deposit for 15 years from opening; the account matures 21 years after opening.", "Interest compounds yearly at the government rate and is tax-free. Up to 50% can be withdrawn at 18 for education."],
    ex: "₹1 lakh a year, account opened when the girl is 3, at 8.2%. You deposit ₹15 lakh over 15 years and the account pays about ₹47.88 lakh when she is 24.",
    faq: [["Who can open an SSY account?", "Parents or guardians of a girl below 10 years, at a post office or authorised bank. Up to two daughters (three for twins)."],
      ["What is the minimum and maximum deposit?", "₹250 to ₹1.5 lakh a year."],
      ["Is SSY better than PPF?", "SSY usually pays a higher rate than PPF and is also tax-free, but it is only for a daughter and the money is locked until she is 18 or 21."]]
  },
  sip: {
    how: ["A SIP calculator shows what regular monthly investing could grow to. It assumes each instalment is invested at the start of the month and grows at the expected yearly return, compounded monthly.", "Real mutual fund returns are not fixed. They go up and down, so treat the result as an estimate, not a promise."],
    ex: "₹10,000 a month for 15 years at an expected 12% a year: you invest ₹18 lakh and the estimate is about ₹50.46 lakh.",
    faq: [["Is the SIP return guaranteed?", "No. The return you type is an assumption. Equity funds can fall for years before rising."],
      ["How are SIP gains taxed?", "Equity fund gains held over a year are long-term: gains above ₹1.25 lakh a year are taxed at 12.5%. Short-term equity gains are taxed at 20%."],
      ["What is a step-up SIP?", "Raising your SIP amount every year, for example by 10%. Use the step-up SIP calculator to see the difference."]]
  },
  epf: {
    how: ["You pay 12% of basic + DA into EPF, and your employer pays 12% too, but 8.33% of the employer share (on up to ₹15,000 of salary) goes to the pension scheme (EPS), not EPF.", "Interest is credited at the rate EPFO declares each year (8.25% in the latest declared year). The calculator assumes your salary rises every year and the rate stays the same."],
    ex: "Basic ₹40,000 at age 28, ₹2 lakh balance, 6% yearly raise, 8.25% interest. At 58 the EPF could be about ₹2.85 crore; today ₹8,351 a month goes in from you and your employer.",
    faq: [["Is EPF interest tax-free?", "Mostly yes. Interest on your own contribution above ₹2.5 lakh a year (₹5 lakh if no employer contribution) is taxable."],
      ["Can I withdraw EPF before retirement?", "Partial withdrawals are allowed for things like a house, medical needs, marriage or education, and fully after two months without a job."],
      ["Why is my employer's share less than 12% in my EPF?", "Because 8.33% of salary up to ₹15,000 (₹1,250 a month) goes to the pension scheme."]]
  },
  nps: {
    how: ["NPS invests your monthly contribution in a mix of equity and debt until 60. The calculator compounds it at the return you choose.", "From December 2025, non-government subscribers can take up to 80% of the corpus as a lump sum (if the corpus is above ₹12 lakh) and must buy an annuity with at least 20%. The pension estimate is that annuity part times the annuity rate."],
    ex: "₹5,000 a month from age 30 at 10%: corpus at 60 about ₹1.14 crore. With 20% in an annuity at 6.5%, the pension is about ₹12,346 a month and the lump sum about ₹91 lakh.",
    faq: [["Is NPS tax-free at maturity?", "Under current tax rules up to 60% of the corpus taken as a lump sum is tax-free, and the annuity (pension) is taxed as income. Check the latest rules before you withdraw."],
      ["What tax benefit does NPS give?", "Old regime: up to ₹50,000 extra deduction under 80CCD(1B). Both regimes: the employer's contribution (up to 14% of basic in the new regime) is deductible."],
      ["Can I withdraw NPS before 60?", "Partial withdrawals are allowed for specific needs after 3 years. Leaving early means most of the corpus must buy an annuity."]]
  },
  gratuity: {
    how: ["For employers covered by the Gratuity Act: 15 days' salary for every year of service, where a month counts as 26 working days. Formula: last basic + DA × 15/26 × years. Service of 6 months or more in the last year counts as a full year.", "For employers not covered: 15/30 of average salary per completed year. Gratuity up to ₹20 lakh is tax-free for private-sector employees."],
    ex: "Last basic + DA ₹60,000, 8 years 7 months with a covered employer. Years counted: 9. Gratuity = 15/26 × 60,000 × 9 = ₹3,11,538, all tax-free.",
    faq: [["How many years do I need for gratuity?", "Usually 5 years of continuous service. It is paid earlier on death or disability."],
      ["Does 4 years 8 months count as 5 years?", "Courts have held that 4 years 240 days can count in some cases, but rules differ. Check with your employer."],
      ["Is gratuity taxable?", "Up to ₹20 lakh is tax-free for private employees; anything above is taxed."]]
  },
  homeemi: {
    how: ["EMI on a reducing-balance loan: E = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan, r the monthly rate (yearly rate ÷ 12) and n the number of months.", "In the early years most of each EMI is interest; later most of it pays off the loan."],
    ex: "₹50 lakh for 20 years at 8.25%: EMI ₹42,603 a month. Total interest ₹52.25 lakh, so you pay about ₹1.02 crore in all.",
    faq: [["How does the RBI repo rate affect my home loan EMI?", "Most new home loans are linked to the repo rate. When RBI raises it, your rate goes up at the next reset (at least every 3 months) and the bank usually makes the loan longer instead of raising the EMI."],
      ["Is it better to prepay or reduce the EMI?", "Prepaying and keeping the EMI the same usually saves the most interest. Try the loan prepayment calculator."],
      ["What tax benefit does a home loan give?", "Old regime only: up to ₹2 lakh interest on a self-occupied home (Section 24b) and principal under 80C."]]
  },
  personal: {
    how: ["Personal loan EMI uses the same reducing-balance formula as a home loan. The calculator also adds the processing fee plus 18% GST on it, which reduces the money you actually receive.", "It then works out the real yearly cost (APR) including the fee, which is what you should compare between lenders."],
    ex: "₹3 lakh for 36 months at 13% with a 2% fee. EMI ₹10,108, total interest ₹63,895, fee + GST ₹7,080, so you receive ₹2,92,920. Real cost including the fee: 14.68% a year.",
    faq: [["What is a good personal loan interest rate?", "It depends on your credit score and income. Compare the real cost including the fee, not just the headline rate."],
      ["Can I close a personal loan early?", "Usually yes after a few EMIs, often with a foreclosure charge. For floating-rate loans to individuals, banks cannot charge it."],
      ["Does a personal loan affect my CIBIL score?", "Paying EMIs on time helps your score; missed EMIs hurt it for years."]]
  },
  gst: {
    how: ["Adding GST: GST = amount × rate, total = amount + GST. Removing GST from a price that includes it: base = price ÷ (1 + rate).", "Within a state, GST is split equally into CGST and SGST. Between states it is charged as IGST."],
    ex: "₹10,000 + 18% GST within the same state: GST ₹1,800 (CGST ₹900 + SGST ₹900), total ₹11,800.",
    faq: [["What are the GST rates in India?", "Since September 2025 most goods and services fall in two main slabs, 5% and 18%, with 40% for a few luxury and sin goods and some items exempt."],
      ["How do I remove GST from a price?", "Divide the price by 1 + rate. For 18%: ₹11,800 ÷ 1.18 = ₹10,000."],
      ["What is the difference between IGST and CGST + SGST?", "CGST + SGST are charged on sales within a state; IGST on sales from one state to another. The total rate is the same."]]
  }
};
/* city gold pages: name, Hindi name, a short local note */
const CITY = {
  delhi: ["Delhi", "दिल्ली", "Delhi's jewellery trade is centred on Chandni Chowk's Dariba Kalan and Karol Bagh. Rates in Delhi are usually close to the national benchmark."],
  mumbai: ["Mumbai", "मुंबई", "Mumbai's Zaveri Bazaar is India's biggest bullion market, so Mumbai rates are often taken as a reference for western India."],
  chennai: ["Chennai", "चेन्नई", "In Chennai and the rest of Tamil Nadu many buyers price jewellery per sovereign (8 grams). Chennai rates are often a little above other metros."],
  kolkata: ["Kolkata", "कोलकाता", "Kolkata's Bowbazar is one of eastern India's oldest jewellery markets."],
  bengaluru: ["Bengaluru", "बेंगलुरु", "Bengaluru rates are close to other southern cities; many buyers compare per gram for 22K jewellery."],
  hyderabad: ["Hyderabad", "हैदराबाद", "Hyderabad's jewellery market is centred around the old city near Charminar and in Abids."]
};
const GOLD_FAQ = [
  ["What is the gold rate today in India?", () => `The IBJA 24K (999) benchmark was ${inr(PULSE.gold.v)} per 10 grams on ${fmtDate(PULSE.gold.d)}, before 3% GST and making charges. 22K is about ${inr(Math.round(gPur(0.916)))} per 10 grams.`],
  ["What is the difference between 24K, 22K and 18K gold?", () => "24K is 99.9% pure and is used for coins and bars. 22K (91.6% pure) is the usual jewellery gold. 18K (75% pure) is used for stone-set and lightweight jewellery. Lower purity means a lower price per gram."],
  ["Why is gold priced differently in each city?", () => "Local taxes, transport, dealer margins and demand add a small premium, so city rates differ from the national IBJA benchmark by a few hundred rupees per 10 grams."],
  ["How much will I pay for gold jewellery?", () => "Gold value (rate × weight) plus making charges (often 8–25%) plus 3% GST on the total. Use the gold jewellery price calculator to work it out."],
  ["What is hallmarking and HUID?", () => "BIS hallmarking certifies purity. Every hallmarked piece carries a 6-digit HUID code you can check in the BIS Care app."],
  ["Why do gold prices go up and down?", () => "Mainly the global gold price in dollars, the rupee-dollar rate, import duty, interest rates and demand from central banks and investors."]
];
const SILVER_FAQ = [
  ["What is the silver rate today in India?", () => `The IBJA silver (999) benchmark was ${inr(PULSE.silver.v)} per kg on ${fmtDate(PULSE.silver.d)}, before 3% GST. That is about ${inr(Math.round(PULSE.silver.v / 1000))} per gram.`],
  ["Why is silver more volatile than gold?", () => "More than half of silver demand comes from industry (solar panels, electronics), so it moves with factory demand as well as with investors."],
  ["How much GST is there on silver?", () => "3% GST on the value of silver, and 5% on making charges for jewellery."],
  ["Why is silver priced differently in each city?", () => "Transport, local taxes and dealer margins add a small premium over the national benchmark."]
];
function faqBlock(list) {
  return `<h2 class="st">❓ ${T(["Common questions", "आम सवाल"])}</h2><div class="faq">${list.map(([q, a]) => `<details class="card glass"><summary><b>${q}</b></summary><p>${typeof a === "function" ? a() : a}</p></details>`).join("")}</div>`;
}
function toolExtra(id) {
  const x = TOOL_EXTRA[id]; if (!x) return "";
  return `<div class="card howbox seo-x"><h2 class="st" style="margin-top:0">${T(["How this calculator works", "यह कैलकुलेटर कैसे काम करता है"])}</h2>${x.how.map(p => `<p>${p}</p>`).join("")}
    <h3 style="margin-top:14px">${T(["Worked example", "उदाहरण"])}</h3><p>${x.ex} <span class="meta">${T(["(These are the numbers the calculator opens with.)", "(कैलकुलेटर इन्हीं नंबरों से खुलता है।)"])}</span></p></div>
    ${faqBlock(x.faq)}`;
}
/* purity table under the gold and silver price cards */
function purityTable(k) {
  const v = PULSE[k].v;
  if (k === "gold") {
    const row = (l, f) => { const g = gPur(f) / 10; return `<tr><td>${l}</td><td class="n">${inr(Math.round(g))}</td><td class="n">${inr(Math.round(g * 8))}</td><td class="n">${inr(Math.round(g * 10))}</td></tr>`; };
    return `<div class="card glass"><h2 class="st" style="margin-top:0">${T(["Gold rate today: 24K, 22K and 18K", "आज का सोने का भाव: 24K, 22K, 18K"])}</h2>
    <div class="tw"><table class="t"><thead><tr><th>${T(["Purity", "शुद्धता"])}</th><th class="n">1 g</th><th class="n">8 g</th><th class="n">10 g</th></tr></thead><tbody>${row("24K (999)", 1)}${row("22K (916)", 0.916)}${row("18K (750)", 0.75)}</tbody></table></div>
    <p class="meta" style="margin-top:8px">${T([`${gPurIsIbja(0.916) ? "Rates published by IBJA (ibjarates.com) for" : "Worked out from the IBJA 999 benchmark of"} ${fmtDate(PULSE.gold.d)}. Before 3% GST and making charges. ${gPurIsIbja(0.916) ? "22K and 18K are IBJA's own published rates." : "22K and 18K are approximate."}`, `${fmtDate(PULSE.gold.d)} के IBJA 999 भाव से निकाला गया। 3% GST और मेकिंग चार्ज अलग। 22K और 18K लगभग।`])}</p></div>`;
  }
  const row = (l, q) => `<tr><td>${l}</td><td class="n">${inr(Math.round(v * q / 1000))}</td></tr>`;
  return `<div class="card glass"><h2 class="st" style="margin-top:0">${T(["Silver rate today", "आज का चाँदी का भाव"])}</h2>
    <div class="tw"><table class="t"><tbody>${row("1 g", 1)}${row("10 g", 10)}${row("100 g", 100)}${row("1 kg", 1000)}</tbody></table></div>
    <p class="meta" style="margin-top:8px">${T([`IBJA 999 benchmark of ${fmtDate(PULSE.silver.d)}, before 3% GST.`, `${fmtDate(PULSE.silver.d)} का IBJA 999 भाव, 3% GST अलग।`])}</p></div>`;
}
const cityLinks = (skip) => `<div class="chips">${Object.entries(CITY).filter(([s]) => s !== skip).map(([s, c]) => `<a class="chip" href="#city-${s}">🏙️ ${T([`Gold rate in ${c[0]}`, `${c[1]} में सोने का भाव`])}</a>`).join("")}</div>`;
function cityPage(slug) {
  const c = CITY[slug]; if (!c) return notFound();
  const r = (PULSE.cities.rows || []).find(x => x[0] === c[0]);
  const name = T([c[0], c[1]]);
  const g24 = r && r[2], g22 = r && r[3], s = r && r[4];
  const cell = (l, x, unit) => `<div class="card glass"><div class="meta">${l}</div><div style="font-size:28px;font-weight:800;margin-top:4px">${x ? inr(x) : "—"}</div><div class="meta">${unit}</div></div>`;
  return `<section class="phero"><div class="wrap">${crumbs([["#gold", ["Gold rate today", "आज का सोने का भाव"]], [null, [c[0], c[1]]]])}
    <h1 class="pt"><span class="pic">🪙</span> ${T([`Gold rate today in ${c[0]}`, `${c[1]} में आज का सोने का भाव`])}</h1>
    <p class="lead">${T([`22K and 24K gold and silver prices in ${c[0]}, with what you actually pay at the jeweller.`, `${c[1]} में 22K, 24K सोने और चाँदी का भाव, और जौहरी के पास असल में कितना देना होता है।`])}</p>
    <div class="grid">${cell("24K · 10 g", g24, T(["per 10 grams", "प्रति 10 ग्राम"]))}${cell("22K · 10 g", g22, T(["per 10 grams", "प्रति 10 ग्राम"]))}${cell(T(["Silver · 1 kg", "चाँदी · 1 किलो"]), s, T(["per kg", "प्रति किलो"]))}</div>
    <p class="meta" style="margin-top:10px">${T(["Source", "स्रोत"])}: ${PULSE.cities.src} · ${T(["Retail rate before 3% GST and making charges.", "3% GST और मेकिंग चार्ज से पहले का रिटेल भाव।"])}</p>
  </div></section>
  <div class="wrap page" style="padding-top:20px">
    ${g24 ? `<div class="card glass"><h2 class="st" style="margin-top:0">${T([`Per gram in ${c[0]}`, `${c[1]} में प्रति ग्राम`])}</h2><div class="tw"><table class="t"><thead><tr><th></th><th class="n">1 g</th><th class="n">8 g</th><th class="n">10 g</th></tr></thead><tbody>
      <tr><td>24K</td><td class="n">${inr(Math.round(g24 / 10))}</td><td class="n">${inr(Math.round(g24 * 0.8))}</td><td class="n">${inr(g24)}</td></tr>
      <tr><td>22K</td><td class="n">${inr(Math.round(g22 / 10))}</td><td class="n">${inr(Math.round(g22 * 0.8))}</td><td class="n">${inr(g22)}</td></tr></tbody></table></div></div>` : ""}
    <h2 class="st">💍 ${T(["What you pay at the jeweller", "जौहरी के पास कितना देना होगा"])}</h2>
    <div class="card glass"><p>${T([`For 10 grams of 22K jewellery in ${c[0]}: gold value ${g22 ? inr(g22) : "(rate × weight)"} + making charges (often 8–25%, ask before you buy) + 3% GST on the total. Always check the BIS hallmark and the 6-digit HUID code.`, `${c[1]} में 10 ग्राम 22K गहने के लिए: सोने की क़ीमत ${g22 ? inr(g22) : "(भाव × वज़न)"} + मेकिंग चार्ज (अक्सर 8–25%) + कुल पर 3% GST। BIS हॉलमार्क और 6 अंकों का HUID ज़रूर देखें।`])}</p>
    <p style="margin-top:10px"><a class="btn" href="#t-gold">🧮 ${T(["Work out a jewellery price", "गहने की क़ीमत निकालें"])}</a></p></div>
    <h2 class="st">🏙️ ${T([`About gold in ${c[0]}`, `${c[1]} में सोना`])}</h2><div class="card glass"><p>${c[2]}</p><p style="margin-top:8px">${T(["City rates differ a little from the national IBJA benchmark because of local premiums, transport and dealer costs. Your jeweller's price can differ again.", "शहर के भाव राष्ट्रीय IBJA भाव से थोड़े अलग होते हैं – स्थानीय प्रीमियम, ढुलाई और डीलर की लागत के कारण।"])}</p>
    <p style="margin-top:8px"><a href="#gold" style="color:var(--acc);font-weight:700">${T(["See today's national gold rate, trend and news →", "आज का राष्ट्रीय भाव, रुझान और ख़बरें देखें →"])}</a></p></div>
    <h2 class="st">${T(["Gold rate in other cities", "दूसरे शहरों में सोने का भाव"])}</h2>${cityLinks(slug)}
    ${faqBlock(GOLD_FAQ.slice(1, 5))}
    <p class="meta" style="margin-top:20px">${u("notadvice")}</p><p class="meta byline">✍️ ${T(["By the Wisecrest editorial team · checked against official sources", "Wisecrest संपादकीय टीम · आधिकारिक स्रोतों से जाँचा गया"])} · <a href="#editorial">${T(["How we work", "हम कैसे काम करते हैं"])}</a></p>
  </div>`;
}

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
