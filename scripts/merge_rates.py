"""Copy the gold / silver / city rates Pradeep approved in BB Admin (live at
https://wisecrest.in/api/pub/rates) into data/pulse.json, so the saved pages and the
chat's knowledge file show them too. Run by the "Rebuild website" GitHub Action."""
import json, pathlib, urllib.request

P = pathlib.Path(__file__).resolve().parent.parent / "data" / "pulse.json"
try:
    req = urllib.request.Request("https://wisecrest.in/api/pub/rates", headers={"user-agent": "wisecrest-rebuild"})
    live = json.load(urllib.request.urlopen(req, timeout=20))
except Exception as e:
    print("No approved rates fetched:", e); raise SystemExit(0)
if not live:
    print("No approved rates yet"); raise SystemExit(0)
data = json.loads(P.read_text())
changed = False
for k in ("gold", "silver"):
    n = live.get(k)
    if not n or not n.get("d") or not n.get("v"):
        continue
    old = data.get(k) or {}
    if old.get("d") and old["d"] > n["d"]:
        continue
    extra = [p for p in old.get("extra", []) if p[0] != n["d"]]
    if old.get("d") and old.get("v") and old["d"] != n["d"] and not any(p[0] == old["d"] for p in extra):
        extra.append([old["d"], old["v"]])
    new = {**old, **{x: n[x] for x in ("d", "v", "prev", "pur", "src", "session") if x in n}, "extra": sorted(extra)[-120:]}
    if new != old:
        data[k] = new; changed = True
c = live.get("cities")
if c and c.get("d") and c.get("rows") and (not data.get("cities") or data["cities"].get("d", "") <= c["d"]) and data.get("cities") != c:
    data["cities"] = c; changed = True
if changed:
    P.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
print("pulse.json updated" if changed else "pulse.json already up to date")
