#!/usr/bin/env python3
"""Import a ranked batch of open Wikidata football career records."""

from __future__ import annotations

import argparse
import json
import re
import unicodedata
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ENDPOINT = "https://query.wikidata.org/sparql"
USER_AGENT = "KariyerAviFamilyGame/0.1 (local open-data import)"


def run_query(query: str) -> list[dict]:
    params = urlencode({"query": query, "format": "json"})
    request = Request(f"{ENDPOINT}?{params}", headers={
        "Accept": "application/sparql-results+json",
        "User-Agent": USER_AGENT,
    })
    with urlopen(request, timeout=55) as response:
        payload = json.load(response)
    return payload.get("results", {}).get("bindings", [])


def val(row: dict, key: str) -> str | None:
    item = row.get(key)
    return item.get("value") if item else None


def qid(uri: str | None) -> str | None:
    if not uri:
        return None
    item = uri.rsplit("/", 1)[-1]
    return item if item.startswith("Q") else None


def fetch_catalog(limit: int) -> tuple[list[dict], int]:
    # First select widely known players; the small VALUES query then expands
    # only those IDs into career memberships, avoiding a global sorted join.
    people_query = f'''SELECT ?player ?sitelinks WHERE {{
      ?player wdt:P106 wd:Q937857; wikibase:sitelinks ?sitelinks.
    }} ORDER BY DESC(?sitelinks) LIMIT {limit}'''
    people = run_query(people_query)
    ids = sorted({qid(val(row, "player")) for row in people if qid(val(row, "player"))})
    if not ids:
        return [], 0

    values = " ".join(f"wd:{player_id}" for player_id in ids)
    career_query = f'''SELECT ?player ?playerLabel ?club ?clubLabel ?countryLabel ?start ?end ?sitelinks WHERE {{
      VALUES ?player {{ {values} }}
      ?player p:P54 ?membership; wikibase:sitelinks ?sitelinks.
      ?membership ps:P54 ?club.
      ?club wdt:P31/wdt:P279* wd:Q476028.
      OPTIONAL {{ ?membership pq:P580 ?start. }}
      OPTIONAL {{ ?membership pq:P582 ?end. }}
      OPTIONAL {{ ?club wikibase:sitelinks ?clubSitelinks. }}
      OPTIONAL {{ ?player wdt:P27 ?country. }}
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "tr,en". }}
    }} ORDER BY DESC(?sitelinks) ?player ?start'''
    rows = run_query(career_query)
    return rows, len(ids)


def as_date(value: str | None) -> str | None:
    return value[:10] if value else None


def plain(value: str) -> str:
    return "".join(char for char in unicodedata.normalize("NFD", value.casefold()) if not unicodedata.combining(char)).replace("ı", "i")


def is_national_or_youth_team(name: str) -> bool:
    text = plain(name)
    markers = (
        "national team", "national football team", "national soccer team", "national association football team",
        "milli futbol takimi", "milli takimi", "millî futbol takimi", "millî takimi", "under-", "under ",
        "u-15", "u-16", "u-17", "u-18", "u-19", "u-20", "u-21", "u-23", "youth", "academy",
        "reserves", "reserve team", "seleccion", "selecao", "equipe nationale", "nationalmannschaft",
        "nazionale", "nationalen",
    )
    if any(marker in text for marker in markers):
        return True
    return bool(re.search(r"(?:\s|^)(?:ii|iii|b|c)$", text))


def group_players(rows: list[dict], requested_ids: int) -> dict:
    people: dict[str, dict] = {}
    for row in rows:
        player_id, club_id = qid(val(row, "player")), qid(val(row, "club"))
        club_name = val(row, "clubLabel") or club_id or ""
        if not player_id or not club_id or is_national_or_youth_team(club_name):
            continue
        person = people.setdefault(player_id, {
            "id": player_id,
            "name": val(row, "playerLabel") or player_id,
            "countries": set(),
            "sitelinks": int(val(row, "sitelinks") or 0),
            "clubs": {},
        })
        country = val(row, "countryLabel")
        if country:
            person["countries"].add(country)
        club = person["clubs"].setdefault(club_id, {
            "id": club_id,
            "name": val(row, "clubLabel") or club_id,
            "start": None,
            "end": None,
            "sitelinks": 0,
        })
        try:
            club["sitelinks"] = max(club["sitelinks"], int(val(row, "clubSitelinks") or 0))
        except ValueError:
            pass
        start, end = as_date(val(row, "start")), as_date(val(row, "end"))
        if start and (club["start"] is None or start < club["start"]):
            club["start"] = start
        if end and (club["end"] is None or end > club["end"]):
            club["end"] = end

    players = []
    for person in people.values():
        clubs = sorted(person["clubs"].values(), key=lambda club: (
            club["start"] is None, club["start"] or "9999", club["name"].casefold()
        ))
        if len(clubs) < 2:
            continue
        popularity = sorted(clubs, key=lambda club: (club["sitelinks"], club["name"].casefold()))
        rare = popularity[0]["name"]
        rare_pair = [club["name"] for club in popularity[:2]]
        famous = [club["name"] for club in popularity[-min(4, len(popularity)):]]
        clues = [
            f"Bu futbolcu kariyerinde {rare} forması giydi.",
            f"Kariyerinde {rare_pair[0]} ve {rare_pair[1]} takımlarında oynadı.",
            f"Kariyerinde {famous[-1]} forması da giydi.",
            "Kariyerindeki kulüpler: " + ", ".join(reversed(famous)) + ".",
        ]
        countries = sorted(person["countries"], key=str.casefold)
        players.append({
            "id": person["id"],
            "name": person["name"],
            "country": countries[0] if countries else "",
            "countries": countries,
            "sitelinks": person["sitelinks"],
            "clubs": clubs,
            "clubCount": len(clubs),
            "playable": len(clubs) >= 4,
            "clues": clues,
        })
    players.sort(key=lambda player: (-player["sitelinks"], -player["clubCount"], player["name"].casefold()))
    return {
        "metadata": {
            "source": "Wikidata structured data",
            "license": "CC0 1.0",
            "sourceUrl": "https://www.wikidata.org/wiki/Wikidata:Licensing",
            "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "requestedPlayerIds": requested_ids,
            "queryRows": len(rows),
            "playersWithTwoOrMoreClubs": len(players),
            "playersWithFourOrMoreClubs": sum(player["clubCount"] >= 4 for player in players),
            "playerClubMembershipsExcludeNationalAndReserveTeamsByName": True,
            "note": "Wikidata is volunteer-maintained; membership dates and club histories can be incomplete or incorrect.",
        },
        "players": players,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, default=300, help="Number of highly linked footballers to inspect (max 1000).")
    parser.add_argument("--output", default="data/wikidata_player_catalog.json")
    args = parser.parse_args()
    if not 1 <= args.limit <= 1000:
        parser.error("--limit must be between 1 and 1000")
    try:
        rows, requested_ids = fetch_catalog(args.limit)
    except (HTTPError, URLError, TimeoutError, OSError) as error:
        print(f"Wikidata import failed: {error}")
        return 1
    catalog = group_players(rows, requested_ids)
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(catalog, ensure_ascii=False, indent=2)
    output.write_text(serialized + "\n", encoding="utf-8")
    script_output = output.with_suffix(".js")
    script_output.write_text("window.WIKIDATA_PLAYER_CATALOG = " + json.dumps(catalog["players"], ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Player IDs inspected: {requested_ids}")
    print(f"Players with 2+ clubs: {catalog['metadata']['playersWithTwoOrMoreClubs']}")
    print(f"Players with 4+ clubs: {catalog['metadata']['playersWithFourOrMoreClubs']}")
    print(f"Saved: {output.resolve()}")
    print(f"Browser catalogue: {script_output.resolve()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
