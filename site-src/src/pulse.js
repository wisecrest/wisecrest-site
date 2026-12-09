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
