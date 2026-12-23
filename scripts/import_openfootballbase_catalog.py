#!/usr/bin/env python3
"""Build a compact, source-traceable game catalogue from OpenFootballBase Parquet data.

Requires DuckDB (python -m pip install duckdb). The upstream archive is not copied
to the browser catalogue; only the selected player facts are exported.
"""

from __future__ import annotations

import argparse
import json
import re
import tarfile
import tempfile
from urllib.request import Request, urlopen
from collections import defaultdict
from pathlib import Path, PurePosixPath

import duckdb

RELEASE = "data-1.46.5"
SOURCE_URL = "https://github.com/florentfougeres/OpenFootballBase-Data/releases/tag/data-1.46.5"
ARCHIVE_URL = "https://github.com/florentfougeres/OpenFootballBase-Data/releases/download/data-1.46.5/openfootballbase-data.tar.gz"
LICENSE = "CC BY-SA 4.0 (Wikipedia-derived data); Wikidata-derived fields CC0"

AWARD_NAMES = {
    "BALLON_DOR": ("Ballon d’Or", "kazandı"),
    "FIFA_BEST": ("FIFA The Best", "kazandı"),
    "FIFA_WORLD_PLAYER": ("FIFA Dünyada Yılın Oyuncusu", "kazandı"),
    "UEFA_BEST_PLAYER": ("UEFA Avrupa’da Yılın Oyuncusu", "kazandı"),
    "GOLDEN_SHOE": ("Avrupa Altın Ayakkabı", "kazandı"),
    "AFRICAN_FOOTBALLER_CAF": ("Afrika’da Yılın Futbolcusu", "seçildi"),
    "AFRICAN_FOOTBALLER_FF": ("Afrika’da Yılın Futbolcusu", "seçildi"),
    "SOUTH_AMERICAN_EL_MUNDO": ("Güney Amerika’da Yılın Futbolcusu", "seçildi"),
    "SOUTH_AMERICAN_EL_PAIS": ("Güney Amerika’da Yılın Futbolcusu", "seçildi"),
    "GOLDEN_BOY": ("Golden Boy", "kazandı"),
    "KOPA": ("Kopa Trophy", "kazandı"),
    "YASHIN": ("Yashin Trophy", "kazandı"),
    "GERD_MULLER": ("Gerd Müller Trophy", "kazandı"),
    "PFA_PLAYERS": ("PFA Yılın Oyuncusu", "seçildi"),
    "FWA": ("FWA Yılın Oyuncusu", "seçildi"),
    "UCL_PLAYER": ("Şampiyonlar Ligi Sezonun Oyuncusu", "seçildi"),
    "UCL_YOUNG_PLAYER": ("Şampiyonlar Ligi Sezonun Genç Oyuncusu", "seçildi"),
    "UCL_GOALKEEPER": ("Şampiyonlar Ligi Sezonun Kalecisi", "seçildi"),
    "UCL_DEFENDER": ("Şampiyonlar Ligi Sezonun Savunma Oyuncusu", "seçildi"),
    "UCL_MIDFIELDER": ("Şampiyonlar Ligi Sezonun Orta Saha Oyuncusu", "seçildi"),
    "UCL_FORWARD": ("Şampiyonlar Ligi Sezonun Forveti", "seçildi"),
}
TEAM_AWARD_FORMS = {"UEFA_TEAM_OF_THE_YEAR": "UEFA Yılın Takımı’na", "FIFPRO_WORLD_XI": "FIFPRO Dünya İlk 11’ine"}
TITLES = {
    "WORLD_CUP": "Dünya Kupası", "EURO": "Avrupa Şampiyonası", "COPA_AMERICA": "Copa América",
    "AFCON": "Afrika Uluslar Kupası", "ASIAN_CUP": "Asya Kupası", "GOLD_CUP": "CONCACAF Altın Kupa",
    "CONFEDERATIONS_CUP": "Konfederasyonlar Kupası",
}
COUNTRIES = {
    "Argentina": "Arjantin", "Brazil": "Brezilya", "Spain": "İspanya", "France": "Fransa",
    "Germany": "Almanya", "Italy": "İtalya", "Portugal": "Portekiz", "Netherlands": "Hollanda",
    "England": "İngiltere", "Uruguay": "Uruguay", "Croatia": "Hırvatistan", "Serbia": "Sırbistan",
    "Ivory Coast": "Fildişi Sahili", "Côte d'Ivoire": "Fildişi Sahili", "Poland": "Polonya",
    "Belgium": "Belçika", "Turkey": "Türkiye", "Türkiye": "Türkiye", "Mexico": "Meksika",
}
NATIONAL_MARKERS = (
    "national team", "national football team", "national soccer team", "national association football team",
    "under-", "under ", "youth", "academy", "reserves", "reserve team", "u-15", "u-16", "u-17",
    "u-18", "u-19", "u-20", "u-21", "u-23", "milli futbol takimi", "milli takimi",
)


def is_senior_club(name: str) -> bool:
    plain = name.casefold().replace("ı", "i")
    return not any(marker in plain for marker in NATIONAL_MARKERS) and not re.search(r"(?:\s|^)(?:ii|iii|b|c)$", plain)


def extract_tables(archive: Path, target: Path) -> dict[str, Path]:
    wanted = ("career/", "award/", "national_title/", "player_openfootball/", "player_profile/")
    files: dict[str, Path] = {}
    with tarfile.open(archive, "r:gz") as bundle:
        for member in bundle.getmembers():
            path = PurePosixPath(member.name)
            if not member.isfile() or not member.name.endswith(".parquet") or not any(member.name.startswith(p) for p in wanted):
                continue
            if path.is_absolute() or ".." in path.parts:
                raise ValueError(f"Unsafe archive path: {member.name}")
            output = target.joinpath(*path.parts)
            output.parent.mkdir(parents=True, exist_ok=True)
            stream = bundle.extractfile(member)
            if stream is None:
                continue
            output.write_bytes(stream.read())
            files[member.name.split("/", 1)[0]] = output
    required = {"career", "award", "national_title", "player_openfootball", "player_profile"}
    if set(files) != required:
        raise ValueError(f"Missing required tables: {required - set(files)}")
    return files


def rows_as_dicts(cursor) -> list[dict]:
    columns = [description[0] for description in cursor.description]
    return [dict(zip(columns, row)) for row in cursor.fetchall()]


def year_clue(spell: dict) -> str:
    start, end, club = spell.get("start_year"), spell.get("end_year"), spell["club_name"]
    if start and end and start != end:
        return f"{start}–{end} yılları arasında {club} forması giydi."
    if start:
        return f"{start} yılında {club} forması giydi."
    return f"Kariyerinde {club} forması giydi."


def localize_place(value: str) -> str:
    return ", ".join(COUNTRIES.get(part.strip(), part.strip()) for part in value.split(","))


def achievement_for(awards: list[dict], titles: list[dict]) -> tuple[str, dict] | None:
    grouped: dict[str, list[dict]] = defaultdict(list)
    for award in awards:
        if award.get("rank") == 1 and award.get("award") in AWARD_NAMES:
            grouped[award["award"]].append(award)
    priority = ["BALLON_DOR", "FIFA_BEST", "FIFA_WORLD_PLAYER", "UEFA_BEST_PLAYER", "GOLDEN_SHOE", "UCL_PLAYER",
                "AFRICAN_FOOTBALLER_CAF", "GOLDEN_BOY", "KOPA", "YASHIN", "GERD_MULLER", "PFA_PLAYERS", "FWA"]
    for code in priority:
        entries = sorted(grouped.get(code, []), key=lambda row: row["year"])
        if not entries:
            continue
        title, verb = AWARD_NAMES[code]
        years = [row["year"] for row in entries]
        if len(years) == 1:
            ending = "ödülünü kazandı" if verb == "kazandı" else "seçildi"
            clue = f"{years[0]} yılında {title} {ending}."
        else:
            if verb == "kazandı":
                clue = f"{title} ödülünü {len(years)} kez kazandı; son kez {years[-1]} yılında."
            else:
                clue = f"{title} için {len(years)} kez seçildi; son kez {years[-1]} yılında."
        return clue, {"kind": "individual_award", "award": code, "years": years, "source": "OpenFootballBase award table"}
    for code in ("UEFA_TEAM_OF_THE_YEAR", "FIFPRO_WORLD_XI"):
        entries = sorted((row for row in awards if row.get("award") == code), key=lambda row: row["year"])
        if entries:
            years = [row["year"] for row in entries]
            award_name = TEAM_AWARD_FORMS[code]
            if len(years) == 1:
                clue = f"{years[0]} yılında {award_name} seçildi."
            else:
                clue = f"{award_name} {len(years)} kez seçildi; son kez {years[-1]} yılında."
            return clue, {"kind": "team_of_year", "award": code, "years": years, "source": "OpenFootballBase award table"}
    if titles:
        item = max(titles, key=lambda row: row.get("year") or 0)
        competition = TITLES.get(item.get("competition"), item.get("competition", "turnuva"))
        team = COUNTRIES.get(item.get("team"), item.get("team", ""))
        clue = f"{item['year']} {competition}’nı kazanan {team} kadrosunda yer aldı."
        return clue, {"kind": "national_winning_squad", "competition": item.get("competition"), "year": item.get("year"),
                      "team": item.get("team"), "wording": "listed in winning squad; does not assert match appearance",
                      "source": "OpenFootballBase national_title table"}
    return None


def make_clues(spells: list[dict], awards: list[dict], titles: list[dict], birthplace: str = "", birthplace_source: str = "") -> tuple[list[str], list[dict]]:
    clues: list[str] = []
    facts: list[dict] = []
    first = spells[0]
    clues.append(year_clue(first))
    facts.append({"kind": "career_spell", "club": first["club_name"], "startYear": first.get("start_year"),
                  "endYear": first.get("end_year"), "source": "Wikipedia career infobox via OpenFootballBase",
                  "sourceTitle": first.get("source_title"), "sourceRevision": first.get("source_revid")})

    second_pair = spells[-2:]
    pair_names = list(dict.fromkeys(row["club_name"] for row in second_pair))
    if len(pair_names) < 2:
        pair_names = [row["club_name"] for row in spells[1:3]]
    if birthplace:
        birthplace = localize_place(birthplace)
        clues.append(f"Bu futbolcu {birthplace} doğumludur.")
        facts.append({"kind": "birthplace", "place": birthplace, "source": birthplace_source,
                      "sourceTitle": spells[0].get("source_title"), "sourceRevision": spells[0].get("source_revid")})
    else:
        clues.append(f"Kariyerinde {pair_names[0]} ve {pair_names[1]} formalarını da giydi.")
        facts.append({"kind": "career_club_pair", "clubs": pair_names,
                      "source": "Wikipedia career infobox via OpenFootballBase"})

    achievement = achievement_for(awards, titles)
    if achievement:
        clues.append(achievement[0])
        facts.append(achievement[1])
    else:
        middle = spells[max(1, len(spells) // 2)]
        clues.append(year_clue(middle))
        facts.append({"kind": "career_spell", "club": middle["club_name"], "startYear": middle.get("start_year"),
                      "endYear": middle.get("end_year"), "source": "Wikipedia career infobox via OpenFootballBase",
                      "sourceTitle": middle.get("source_title"), "sourceRevision": middle.get("source_revid")})

    career_names = list(dict.fromkeys(row["club_name"] for row in spells))
    clues.append("Kariyerindeki kulüpler: " + ", ".join(career_names) + ".")
    facts.append({"kind": "career_list", "clubs": career_names,
                  "source": "Wikipedia career infobox via OpenFootballBase"})
    return clues, facts


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", default="", help="Use a previously downloaded release archive; by default download the pinned release")
    parser.add_argument("--limit", type=int, default=2500, help="Prioritize open/recent careers, then career length")
    parser.add_argument("--output", default="data/openfootballbase_player_catalog.json")
    args = parser.parse_args()
    if not 1 <= args.limit <= 10000:
        parser.error("--limit must be between 1 and 10000")

    output = Path(args.output)
    prior_country_data = {}
    prior_country_metadata = None
    prior_players_by_qid = {}
    if output.exists():
        try:
            previous = json.loads(output.read_text(encoding="utf-8"))
            prior_country_metadata = previous.get("metadata", {}).get("countryEnrichment")
            for old_player in previous.get("players", []):
                if old_player.get("wikidataId"):
                    prior_players_by_qid[old_player["wikidataId"]] = old_player
                    prior_country_data[old_player["wikidataId"]] = {
                        field: old_player[field] for field in ("country", "countries", "sportCountries", "citizenships", "countrySource", "rating", "ratingBand")
                        if field in old_player
                    }
        except (OSError, json.JSONDecodeError):
            pass

    with tempfile.TemporaryDirectory(prefix="ofb_work_") as temporary:
        work_dir = Path(temporary)
        archive = Path(args.archive) if args.archive else work_dir / "openfootballbase-data.tar.gz"
        if not archive.exists():
            request = Request(ARCHIVE_URL, headers={"User-Agent": "KariyerAviFamilyGame/0.1 (open data import)"})
            with urlopen(request, timeout=180) as response, archive.open("wb") as output_archive:
                while chunk := response.read(1024 * 1024):
                    output_archive.write(chunk)
        tables = extract_tables(archive, work_dir / "extract")
        con = duckdb.connect()
        career_file = str(tables["career"]).replace("'", "''")
        awards_file = str(tables["award"]).replace("'", "''")
        titles_file = str(tables["national_title"]).replace("'", "''")
        openfootball_file = str(tables["player_openfootball"]).replace("'", "''")
        profile_file = str(tables["player_profile"]).replace("'", "''")

        candidates = rows_as_dicts(con.execute(f"""
          SELECT c.player_qid, any_value(c.player) AS name,
                 count(DISTINCT coalesce(nullif(c.club_qid, ''), 'name:' || lower(trim(c.club_name)))) AS club_count,
                 max(CASE WHEN c.end_year IS NULL THEN 1 ELSE 0 END) AS open_spell,
                 max(coalesce(c.end_year, c.start_year, 0)) AS last_career_year
          FROM read_parquet('{career_file}') c
          WHERE c.player_qid IS NOT NULL AND c.player_qid <> '' AND c.club_name IS NOT NULL AND c.club_name <> ''
          GROUP BY c.player_qid
          HAVING count(DISTINCT coalesce(nullif(c.club_qid, ''), 'name:' || lower(trim(c.club_name)))) >= 4
          ORDER BY open_spell DESC, last_career_year DESC, club_count DESC, name
          LIMIT {args.limit}
        """))
        ids = [row["player_qid"] for row in candidates]
        con.execute("CREATE TEMP TABLE target_players(qid VARCHAR)")
        con.executemany("INSERT INTO target_players VALUES (?)", [(qid,) for qid in ids])
        career_rows = rows_as_dicts(con.execute(f"""
          SELECT c.* FROM read_parquet('{career_file}') c JOIN target_players t ON t.qid = c.player_qid
          ORDER BY c.player_qid, c.seq
        """))
        award_rows = rows_as_dicts(con.execute(f"""
          SELECT a.* FROM read_parquet('{awards_file}') a JOIN target_players t ON t.qid = a.player_qid
          ORDER BY a.player_qid, a.year
        """))
        title_rows = rows_as_dicts(con.execute(f"""
          SELECT n.* FROM read_parquet('{titles_file}') n JOIN target_players t ON t.qid = n.player_qid
          ORDER BY n.player_qid, n.year
        """))
        openfootball_rows = rows_as_dicts(con.execute(f"""
          SELECT p.* FROM read_parquet('{openfootball_file}') p JOIN target_players t ON t.qid = p.player_qid
        """))
        profile_rows = rows_as_dicts(con.execute(f"""
          SELECT p.* FROM read_parquet('{profile_file}') p JOIN target_players t ON t.qid = p.player_qid
        """))
        con.close()

    spells_by_id: dict[str, list[dict]] = defaultdict(list)
    awards_by_id: dict[str, list[dict]] = defaultdict(list)
    titles_by_id: dict[str, list[dict]] = defaultdict(list)
    birthplace_by_id: dict[str, tuple[str, str]] = {}
    photo_by_id: dict[str, dict] = {}
    for row in career_rows:
        if is_senior_club(row["club_name"]):
            spells_by_id[row["player_qid"]].append(row)
    for row in award_rows:
        awards_by_id[row["player_qid"]].append(row)
    for row in title_rows:
        titles_by_id[row["player_qid"]].append(row)
    for row in openfootball_rows:
        if row.get("birth_place"):
            birthplace_by_id[row["player_qid"]] = (row["birth_place"], "OpenFootball players.db (CC0), linked by exact birth date")
    for row in profile_rows:
        if row.get("photo_url"):
            photo_by_id[row["player_qid"]] = {
                "url": row["photo_url"], "page": row.get("photo_page"),
                "license": row.get("photo_license"), "author": row.get("photo_author"),
            }
        if row.get("birth_place") and row["player_qid"] not in birthplace_by_id:
            birthplace_by_id[row["player_qid"]] = (row["birth_place"], "Wikipedia player infobox via OpenFootballBase (CC BY-SA 4.0)")

    players = []
    for candidate in candidates:
        qid, name = candidate["player_qid"], candidate["name"]
        spells = spells_by_id[qid]
        clubs = list(dict.fromkeys(row["club_name"] for row in spells))
        if len(clubs) < 4:
            continue
        birthplace, birthplace_source = birthplace_by_id.get(qid, ("", ""))
        photo = photo_by_id.get(qid, {})
        clues, facts = make_clues(spells, awards_by_id[qid], titles_by_id[qid], birthplace, birthplace_source)
        career = [{"name": row["club_name"], "startYear": row.get("start_year"), "endYear": row.get("end_year"),
                   "loan": bool(row.get("loan")), "sourceTitle": row.get("source_title"),
                   "sourceRevision": row.get("source_revid")} for row in spells]
        players.append({"id": "ofb-" + qid, "wikidataId": qid, "name": name, **prior_country_data.get(qid, {"country": ""}),
                        "clubs": [{"name": row["club_name"], "startYear": row.get("start_year"),
                                   "endYear": row.get("end_year"), "loan": bool(row.get("loan"))} for row in spells],
                        "career": career, "birthPlace": birthplace, "photo": photo.get("url", ""),
                        "photoPage": photo.get("page", ""), "photoLicense": photo.get("license", ""),
                        "photoAuthor": photo.get("author", ""), "clubCount": len(clubs), "playable": True,
                        "clues": clues, "clueFacts": facts})

    # Keep prior QID profiles that are absent from the new release/query ranking.
    # A smaller `--limit` must never silently discard catalogue entries or admin ratings.
    present_qids = {player.get("wikidataId") for player in players}
    retained_profiles = [profile for qid, profile in prior_players_by_qid.items() if qid not in present_qids]
    players.extend(retained_profiles)

    metadata = {"source": "OpenFootballBase", "release": RELEASE, "sourceUrl": SOURCE_URL, "license": LICENSE,
                     "requestedProfiles": args.limit, "importedProfiles": len(players),
                     "retainedProfilesFromPriorCatalog": len(retained_profiles),
                     "profilesWithFreePhotoUrl": sum(bool(player.get("photo")) for player in players),
                     "underlyingSources": ["Wikipedia (CC BY-SA 4.0)", "Wikidata (CC0)", "OpenFootball players.db (CC0)"],
                     "note": "Career and awards are community-maintained and may be incomplete. National titles are worded as squad membership, not match appearance."}
    if prior_country_metadata:
        metadata["countryEnrichment"] = prior_country_metadata
    catalog = {
        "metadata": metadata,
        "players": players,
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    output.with_suffix(".js").write_text("window.OPENFOOTBALLBASE_PLAYER_CATALOG = " + json.dumps(players, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Imported profiles: {len(players)}")
    print(f"Saved: {output.resolve()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
