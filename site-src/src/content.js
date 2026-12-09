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
