#!/usr/bin/env python3
"""Build the browser exclusion-name list from the editable CSV."""

import csv
import json
from pathlib import Path

source = Path("data/player_exclusions.csv")
target = Path("data/player_exclusions.js")
with source.open(encoding="utf-8-sig", newline="") as handle:
    names = list(dict.fromkeys(row["name"].strip() for row in csv.DictReader(handle) if row.get("name", "").strip()))
target.write_text("window.PLAYER_EXCLUDED_NAMES = " + json.dumps(names, ensure_ascii=False) + ";\n", encoding="utf-8")
print(f"Generated exclusion list: {len(names)} players")
