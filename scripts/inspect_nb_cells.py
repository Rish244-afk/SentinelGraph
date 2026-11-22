import json
from pathlib import Path

p = Path(r"E:\SentinelGraph\submission\Rishhav_T\SentinelGraph_Rishhav_T_LA2.ipynb")
nb = json.loads(p.read_text(encoding="utf-8"))
for i, c in enumerate(nb["cells"]):
    src = "".join(c["source"]).splitlines()
    first_line = src[0] if src else "EMPTY"
    out_types = [o.get("output_type") for o in c.get("outputs", [])] if c["cell_type"] == "code" else []
    print(f"Cell {i:02d} | {c['cell_type']:8s} | {first_line[:60]:<60} | outputs: {out_types}")
