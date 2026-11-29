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
