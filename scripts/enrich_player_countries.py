#!/usr/bin/env python3
"""Add a consistent country field to the OpenFootballBase player catalogue via Wikidata."""

from __future__ import annotations

import json
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ENDPOINT = "https://query.wikidata.org/sparql"
USER_AGENT = "KariyerAviFamilyGame/0.1 (open data country enrichment)"
ADMIN_OVERRIDES = {
    # Correct a bad Wikidata citizenship and preserve the game's manual rarity rating.
    "Q20056548": {
        "country": "Gana",
        "countries": ["Gana"],
        "sportCountries": ["Gana"],
        "citizenships": ["Gana"],
        "countrySource": "Premier League profile: Ghana; manual correction",
        "rating": 1,
    }
}


def query(ids: list[str]) -> list[dict]:
    values = " ".join("wd:" + item for item in ids)
    sparql = f'''SELECT ?player ?sportCountryLabel ?citizenshipLabel WHERE {{
      VALUES ?player {{ {values} }}
      OPTIONAL {{ ?player wdt:P1532 ?sportCountry. }}
      OPTIONAL {{ ?player wdt:P27 ?citizenship. }}
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "tr,en". }}
    }}'''
    url = ENDPOINT + "?" + urlencode({"query": sparql, "format": "json"})
    request = Request(url, headers={"Accept": "application/sparql-results+json", "User-Agent": USER_AGENT})
    with urlopen(request, timeout=55) as response:
        payload = json.load(response)
    return payload.get("results", {}).get("bindings", [])


def main() -> int:
    path = Path("data/openfootballbase_player_catalog.json")
    catalog = json.loads(path.read_text(encoding="utf-8"))
    players = catalog["players"]
    ids = list(dict.fromkeys(player["wikidataId"] for player in players if player.get("wikidataId")))
    country_for_sport: dict[str, set[str]] = {}
    citizenship: dict[str, set[str]] = {}
    batches = [ids[start:start + 250] for start in range(0, len(ids), 250)]
    for index, batch in enumerate(batches):
        rows = query(batch)
        for row in rows:
            qid = row["player"]["value"].rsplit("/", 1)[-1]
            sport = row.get("sportCountryLabel", {}).get("value")
            citizen = row.get("citizenshipLabel", {}).get("value")
            if sport:
                country_for_sport.setdefault(qid, set()).add(sport)
            if citizen:
                citizenship.setdefault(qid, set()).add(citizen)
        print(f"Country query {index + 1}/{len(batches)}: {len(rows)} rows")
        if index + 1 < len(batches):
            time.sleep(1.2)

    known = multi = 0
    for player in players:
        qid = player.get("wikidataId")
        sport = sorted(country_for_sport.get(qid, set()))
        citizens = sorted(citizenship.get(qid, set()))
        player["sportCountries"] = sport
        player["citizenships"] = citizens
        player["countries"] = sorted(set(sport + citizens))
        selected = sport if sport else citizens
        player["country"] = selected[0] if len(selected) == 1 else ""
        player["countrySource"] = "Wikidata P1532: country for sport" if sport else ("Wikidata P27: citizenship" if citizens else "")
        player.update(ADMIN_OVERRIDES.get(qid, {}))
        if player["country"]:
            known += 1
        elif selected:
            multi += 1

    catalog.setdefault("metadata", {})["countryEnrichment"] = {
        "source": "Wikidata",
        "properties": {"P1532": "country for sport (preferred)", "P27": "citizenship fallback"},
        "playersWithOnePrimaryCountry": known,
        "playersWithMultipleCountriesWithoutSportCountry": multi,
        "playersWithoutCountryData": len(players) - known - multi,
    }
    path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    path.with_suffix(".js").write_text("window.OPENFOOTBALLBASE_PLAYER_CATALOG = " + json.dumps(players, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Primary country set: {known}; multiple/ambiguous: {multi}; missing: {len(players) - known - multi}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (HTTPError, URLError, TimeoutError, OSError) as error:
        print(f"Country enrichment failed: {error}")
        raise SystemExit(1)
