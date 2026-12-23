#!/usr/bin/env python3
"""Read the newest version of every tool that has a PyPI name (pk) in _data/tools.yml. Writes _data/versions.json."""
import datetime, json, pathlib, urllib.request, yaml
root = pathlib.Path(__file__).resolve().parent.parent
out = {}
for t in yaml.safe_load((root / "_data/tools.yml").read_text()):
    if t.get("pk"):
        with urllib.request.urlopen(f"https://pypi.org/pypi/{t['pk']}/json", timeout=20) as r:
            out[t["id"]] = json.load(r)["info"]["version"]
(root / "_data/versions.json").write_text(json.dumps({"read": datetime.date.today().isoformat(), "v": out}, indent=1) + "\n")
print(len(out), "versions")
