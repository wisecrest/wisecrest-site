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
const REPO = { rate: 5.50, chg: +0.25, date: ["7 Oct 2026", "7 अक्टूबर 2026"], next: "2026-12-04", at: "2026-12-04T10:00", nextL: ["2–4 Dec 2026", "2–4 दिसंबर 2026"] };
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
