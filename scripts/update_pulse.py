"""Daily Money Pulse update for wisecrest.in (runs free on GitHub Actions).

Fetches only sources that are free to reuse with credit:
  * ECB euro reference rates  -> rupee cross rates (USD, EUR, GBP, JPY, ...; AED/SAR via their fixed $ pegs)
  * US EIA Brent spot price   -> crude oil series (US government data, public domain)
Gold/silver (IBJA) and FBIL are NOT fetched automatically until those bodies give permission;
their values in data/pulse.json are edited by hand and are left untouched here.
If a source fails or looks wrong, the old values are kept. Nothing here can cost money.
"""
import io, json, datetime, pathlib, sys, urllib.request, xml.etree.ElementTree as ET

OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "pulse.json"
UA = {"User-Agent": "wisecrest.in pulse updater (info@wisecrest.in)"}
CODES = ["USD", "JPY", "GBP", "CHF", "AUD", "CAD", "CNY", "SGD", "INR"]
PEG = {"AED": 3.6725, "SAR": 3.75}


def get(url, timeout=60):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def parse_ecb(xml_bytes):
    """Return {date: {code: rate_per_eur}} from an ECB eurofxref XML file."""
    root = ET.fromstring(xml_bytes)
    days = {}
    for cube in root.iter():
        if cube.tag.endswith("Cube") and cube.get("time"):
            rates = {c.get("currency"): float(c.get("rate")) for c in cube if c.get("currency")}
            days[cube.get("time")] = rates
    return days


def fx_block(days):
    dates = sorted(d for d, r in days.items() if "INR" in r and "USD" in r)
    if len(dates) < 2:
        raise ValueError("not enough ECB days")
    last, prev = days[dates[-1]], days[dates[-2]]
    usdinr = [[d, round(days[d]["INR"] / days[d]["USD"], 4)] for d in dates]
    if not all(50 < v < 200 for _, v in usdinr):
        raise ValueError("USD/INR out of range")
    hist = {}
    for c in ["EUR", "GBP", "AED", "SAR", "SGD", "CAD", "AUD", "JPY", "CNY", "CHF"]:
        s = []
        for d in dates[-60:]:
            r = days[d]
            if c == "EUR":
                v = r["INR"]
            elif c in PEG:
                v = r["INR"] / r["USD"] / PEG[c]
            elif c in r:
                v = r["INR"] / r[c]
            else:
                continue
            s.append([d, round(v, 4)])
        hist[c] = s
    pick = lambda r: {k: r[k] for k in CODES if k in r}
    return {"d": dates[-1], "eur": pick(last), "prevEur": pick(prev), "usdinr": usdinr[-260:], "hist": hist,
            "src": ["ECB euro reference rates (cross rates)", "ECB यूरो संदर्भ दरें (क्रॉस रेट)"]}


def parse_eia_xls(xls_bytes, since="2025-11-01"):
    import xlrd  # pip install xlrd
    book = xlrd.open_workbook(file_contents=xls_bytes)
    sh = book.sheet_by_name("Data 1")
    out = []
    for i in range(3, sh.nrows):
        d, v = sh.cell_value(i, 0), sh.cell_value(i, 1)
        if not d or v in ("", None):
            continue
        dt = xlrd.xldate.xldate_as_datetime(d, book.datemode).date().isoformat()
        if dt >= since:
            out.append([dt, round(float(v), 2)])
    if len(out) < 5 or not all(10 < v < 300 for _, v in out):
        raise ValueError("Brent data looks wrong")
    return out


def main():
    data = json.loads(OUT.read_text("utf-8")) if OUT.exists() else {}
    before = json.dumps(data, sort_keys=True)
    try:
        data["fx"] = fx_block(parse_ecb(get("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml")))
        print("ECB ok", data["fx"]["d"])
    except Exception as e:  # keep old values
        print("ECB skipped:", e, file=sys.stderr)
    try:
        data["brent"] = parse_eia_xls(get("https://www.eia.gov/dnav/pet/hist_xls/RBRTEd.xls"))
        print("EIA ok", data["brent"][-1])
    except Exception as e:
        print("EIA skipped:", e, file=sys.stderr)
    if json.dumps(data, sort_keys=True) != before:
        data["updated"] = datetime.date.today().strftime("%-d %b %Y")
        OUT.parent.mkdir(exist_ok=True)
        OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf-8")
        print("written", OUT)
    else:
        print("no change")


if __name__ == "__main__":
    main()
