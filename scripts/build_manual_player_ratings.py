#!/usr/bin/env python3
"""Build game rating data and append zero-rated names to the existing exclusions."""

import csv
import json
import unicodedata
from pathlib import Path


MASTER = Path("data/master_player_pool_review_excel.csv")
EXCLUSIONS = Path("data/player_exclusions.csv")
RATINGS_JS = Path("data/player_admin_ratings.js")


def normalized(value: str) -> str:
    value = value.replace("I", "ı").replace("İ", "i").lower()
    value = unicodedata.normalize("NFD", value)
    return "".join(
        char
        for char in value
        if not unicodedata.combining(char) and char.isascii() and char.isalnum()
    )


TURKISH_CLUBS = {
    normalized(name)
    for name in """Altay|Fenerbahçe|Galatasaray|Beşiktaş|Göztepe|İstanbul Başakşehir|Başakşehir|Fatih Karagümrük|Karagümrük|Ankaragücü|MKE Ankaragücü|Gaziantep|Gaziantep FK|Gaziantep BB|Gazişehir Gaziantep|İstanbul BB|İstanbul Büyükşehir Belediyespor|Kasımpaşa|Manisa|Manisa FK|Çorum|Çorum FK|Iğdır|Iğdır FK|Mersin İdman Yurdu|Yeni Mersin İdmanyurdu|1461 Trabzon|Aydınspor 1923|Mardin 1969|Mardin 1969 SK|Sarıyer|Menemen|Menemen FK|İnegöl|Yeni Malatyaspor|Osmanlıspor|İstanbulspor|Amedspor|Gençlerbirliği|Gençlerbirliği Oftaş|Hacettepe|Altınordu|Karşıyaka|Erzurumspor FK|Adana 01 FK|Adana 01""".split("|")
}


def is_turkish_club(name: str) -> bool:
    club = normalized(name.strip())
    return (
        club.endswith("spor")
        and not club.startswith(("sporting", "sportfreunde", "turkiyemspor", "turkspor"))
    ) or club in TURKISH_CLUBS or club.startswith("ankarakeciorengucu")


def main() -> None:
    with MASTER.open(encoding="utf-8-sig", newline="") as handle:
        players = list(csv.DictReader(handle, delimiter=";"))

    with EXCLUSIONS.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        exclusion_fields = reader.fieldnames
        exclusions = list(reader)
    excluded_keys = {normalized(row.get("name", "")) for row in exclusions}

    ratings = {}
    added_exclusions = 0
    for player in players:
        name = player["Futbolcu"].strip()
        rating = int(player["Admin rating"])
        clubs = [club.strip() for club in player["Kulüp geçmişi"].split("·") if club.strip()]
        turkey_clubs = [club for club in clubs if is_turkish_club(club)]

        if rating == 0:
            key = normalized(name)
            if name and key not in excluded_keys:
                exclusions.append(
                    {
                        "name": name,
                        "source_id": player["Profil kimliği"],
                        "reason": "Admin rating 0; oyun havuzundan çıkarıldı",
                        "ea_ovr": player["EA FC OVR"],
                        "birth_place": "",
                        "country": player["Ülke"],
                    }
                )
                excluded_keys.add(key)
                added_exclusions += 1
            continue

        entry = {"rating": rating, "playedInTurkey": bool(turkey_clubs)}
        if turkey_clubs:
            entry["turkeyClubs"] = turkey_clubs
        ratings[name] = entry

    with EXCLUSIONS.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=exclusion_fields, lineterminator="\n")
        writer.writeheader()
        writer.writerows(exclusions)

    RATINGS_JS.write_text(
        "window.PLAYER_ADMIN_RATINGS = "
        + json.dumps(ratings, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(f"Generated admin ratings for {len(ratings)} players; appended {added_exclusions} exclusions.")


if __name__ == "__main__":
    main()
