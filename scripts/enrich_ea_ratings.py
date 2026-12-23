#!/usr/bin/env python3
"""Match the existing OpenFootballBase catalogue against EA FC 27 ratings.

Only matched EA summary fields are kept. EA overall ratings are translated to
the game's family bonus bands: <=74 => 1-4, 75 => rating 5, >=76 => 6+.
Unmatched or ambiguous player names retain their existing admin decisions.
"""

from __future__ import annotations

import csv
import json
import re
import time
import unicodedata
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

API = "https://drop-api.ea.com/rating/ea-sports-fc"
SOURCE = "https://www.ea.com/games/ea-sports-fc/ratings"
CATALOG = Path("data/openfootballbase_player_catalog.json")
MATCH_REPORT = Path("data/ea_fc_27_catalog_matches.csv")
PAGE_SIZE = 100
WORKERS = 6
USER_AGENT = "KariyerAviFamilyGame/0.2 (local catalogue enrichment)"


def normalized(value: str) -> str:
    value = unicodedata.normalize("NFKD", str(value or "").casefold())
    value = "".join(ch for ch in value if not unicodedata.combining(ch))
    value = value.replace("ı", "i")
    return re.sub(r"[^a-z0-9]", "", value)


COUNTRY_EQUIVALENTS = {
    "turkey": "turkiye", "turkiye": "turkiye", "england": "ingiltere",
    "spain": "ispanya", "germany": "almanya", "france": "fransa",
    "italy": "italya", "netherlands": "hollanda", "portugal": "portekiz",
    "brazil": "brezilya", "argentina": "arjantin", "unitedstates": "abd",
    "unitedstatesofamerica": "abd", "usa": "abd", "ivorycoast": "fildisisahili",
    "cotedivoire": "fildisisahili", "southkorea": "guneykore", "korea": "guneykore",
    "bosniaandherzegovina": "bosnahersek", "czechrepublic": "cekya",
    "northmacedonia": "kuzeymakedonya", "wales": "galler", "scotland": "iskocya",
    "northernireland": "kuzeyirlanda",
}


def country_key(value: str) -> str:
    key = normalized(value)
    return COUNTRY_EQUIVALENTS.get(key, key)


def fetch_page(gender: int, offset: int) -> dict:
    params = urlencode({"locale": "en", "limit": PAGE_SIZE, "gender": gender, "offset": offset, "_e": "fc27"})
    request = Request(f"{API}?{params}", headers={
        "User-Agent": USER_AGENT,
        "drop-referrer": SOURCE,
        "Accept": "application/json",
    })
    last_error = None
    for attempt in range(4):
        try:
            with urlopen(request, timeout=45) as response:
                return json.loads(response.read().decode("utf-8"))
        except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as error:
            last_error = error
            if attempt < 3:
                time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"EA API request failed for gender={gender}, offset={offset}: {last_error}")


def fetch_gender(gender: int) -> list[dict]:
    first = fetch_page(gender, 0)
    total = int(first.get("totalItems", len(first.get("items", []))))
    pages = [(gender, offset) for offset in range(PAGE_SIZE, total, PAGE_SIZE)]
    players = list(first.get("items", []))
    with ThreadPoolExecutor(max_workers=WORKERS) as executor:
        tasks = [executor.submit(fetch_page, g, offset) for g, offset in pages]
        for future in as_completed(tasks):
            players.extend(future.result().get("items", []))
    return players


def record_names(player: dict) -> list[str]:
    first = player.get("firstName") or ""
    last = player.get("lastName") or ""
    return list(dict.fromkeys(name for name in (
        f"{first} {last}".strip(), player.get("commonName") or ""
    ) if name))


def build_index(records: list[dict]) -> dict[str, list[dict]]:
    index: dict[str, list[dict]] = {}
    for record in records:
        for name in record_names(record):
            key = normalized(name)
            if key:
                index.setdefault(key, []).append(record)
    return index


def unique_records(records: list[dict]) -> list[dict]:
    return list({record.get("id"): record for record in records}.values())


def choose_record(profile: dict, index: dict[str, list[dict]]) -> tuple[dict | None, str]:
    profile_country = country_key(profile.get("country", ""))
    names = [profile.get("name", ""), *(profile.get("aliases") or [])]
    for position, name in enumerate(names):
        candidates = unique_records(index.get(normalized(name), []))
        if not candidates:
            continue
        if len(candidates) == 1:
            return candidates[0], "exact-name" if position == 0 else "alias"
        if profile_country:
            country_matches = [item for item in candidates if country_key((item.get("nationality") or {}).get("label", "")) == profile_country]
            if len(country_matches) == 1:
                return country_matches[0], "name+country" if position == 0 else "alias+country"
        # A shared name without a unique country match is ambiguous; skip it.
        break
    return None, "unmatched-or-ambiguous"


def apply_rating(profile: dict, record: dict) -> str:
    overall = int(record["overallRating"])
    if overall <= 74:
        profile.pop("rating", None)
        profile["ratingBand"] = "1-4"
        band = "1-4"
    elif overall == 75:
        profile["rating"] = 5
        profile.pop("ratingBand", None)
        band = "5"
    else:
        profile.pop("rating", None)
        profile["ratingBand"] = "6+"
        band = "6+"
    nationality = record.get("nationality") or {}
    team = record.get("team") or {}
    position = record.get("position") or {}
    position_type = position.get("positionType") or {}
    type_key = normalized(f"{position_type.get('id', '')} {position_type.get('name', '')}")
    short_position = position.get("shortLabel", "")
    if "goal" in type_key or short_position == "GK":
        position_category = "Kaleci"
    elif "defen" in type_key or short_position in {"CB", "LB", "RB", "LWB", "RWB", "LCB", "RCB"}:
        position_category = "Defans"
    elif "midfield" in type_key or short_position in {"CDM", "CM", "CAM", "LM", "RM"}:
        position_category = "Orta saha"
    elif "attack" in type_key or short_position in {"ST", "CF", "LW", "RW", "LF", "RF"}:
        position_category = "Forvet"
    else:
        position_category = ""
    profile["eaFc"] = {
        "edition": "FC 27",
        "playerId": record.get("id"),
        "overallRating": overall,
        "nationality": nationality.get("label", ""),
        "team": team.get("label", ""),
        "league": record.get("leagueName", ""),
        "position": short_position or position.get("label", ""),
        "positionCategory": position_category,
        "source": SOURCE,
    }
    return band


def main() -> int:
    if not CATALOG.exists():
        raise SystemExit(f"Missing catalogue: {CATALOG}")
    print("Fetching EA FC 27 player ratings (men and women)...", flush=True)
    ea_records = fetch_gender(0) + fetch_gender(1)
    index = build_index(ea_records)
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    matched = []
    unmatched = 0
    for profile in catalog["players"]:
        record, match_type = choose_record(profile, index)
        if record is None:
            unmatched += 1
            continue
        band = apply_rating(profile, record)
        matched.append({
            "catalogName": profile.get("name", ""),
            "eaName": " ".join(part for part in (record.get("firstName", ""), record.get("lastName", "")) if part),
            "overallRating": record.get("overallRating"),
            "bonusBand": band,
            "eaTeam": (record.get("team") or {}).get("label", ""),
            "eaNationality": (record.get("nationality") or {}).get("label", ""),
            "matchType": match_type,
            "eaPlayerId": record.get("id"),
        })

    metadata = catalog.setdefault("metadata", {})
    metadata["eaRatingEnrichment"] = {
        "source": "EA SPORTS FC 27 official ratings database",
        "sourceUrl": SOURCE,
        "retrievedAt": datetime.now(timezone.utc).isoformat(),
        "eaPlayersFetched": len(ea_records),
        "matchedProfiles": len(matched),
        "unmatchedOrAmbiguousProfiles": unmatched,
        "bonusMapping": {"ovr<=74": "1-4", "ovr=75": "5", "ovr>=76": "6+"},
        "note": "EA OVR drives bonus bands only for name-matched profiles; ambiguous/unmatched profiles retain prior admin ratings.",
    }
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    CATALOG.with_suffix(".js").write_text(
        "window.OPENFOOTBALLBASE_PLAYER_CATALOG = " + json.dumps(catalog["players"], ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    MATCH_REPORT.parent.mkdir(parents=True, exist_ok=True)
    with MATCH_REPORT.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(matched[0]) if matched else ["catalogName", "eaName"])
        writer.writeheader()
        writer.writerows(matched)
    buckets = {band: sum(row["bonusBand"] == band for row in matched) for band in ("1-4", "5", "6+")}
    print(f"EA records: {len(ea_records)}; matched: {len(matched)}; unmatched/ambiguous: {unmatched}")
    print(f"Bonus bands: {buckets}")
    print(f"Updated: {CATALOG} and {CATALOG.with_suffix('.js')}")
    print(f"Match audit: {MATCH_REPORT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
