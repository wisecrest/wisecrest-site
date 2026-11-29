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
