import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch
from xml.etree import ElementTree as ET

from collect_veille import SOURCES, cert_solution, collect, documented_response, enrich, parse_feed, summarize


NOW = datetime(2026, 12, 3, 10, tzinfo=timezone.utc)


def feed(source, entries):
    root = ET.Element("rss")
    channel = ET.SubElement(root, "channel")
    for path, date in entries:
        item = ET.SubElement(channel, "item")
        for field, value in {
            "title": "Nouvelle version de supervision réseau",
            "description": "Le collecteur peut désormais regrouper les métriques par interface.",
            "link": source.url + path,
            "pubDate": date,
        }.items():
            ET.SubElement(item, field).text = value
    return ET.tostring(root, encoding="utf-8")


def offline(source):
    raise OSError("test hors ligne")


class CollecteTest(unittest.TestCase):
    def test_action_documentee_et_action_proposee(self):
        body = ET.Element("item")
        ET.SubElement(body, "{http://purl.org/rss/1.0/modules/content/}encoded").text = (
            "<p>Le nouvel outil permet de filtrer les paquets selon leur provenance.</p>"
        )
        self.assertIn("filtrer", documented_response("Une évolution du pare-feu.", "", body))
        advice = "L’éditeur recommande de déployer le correctif sur les serveurs concernés."
        self.assertEqual(documented_response("Une faille a été corrigée.", advice, ET.Element("item")), advice)
        old = {"sourceId": "cisco", "url": "https://gblogs.cisco.com/fr/ancien-dns/",
               "title": "Changement DNS", "summary": "Le service change de résolveur.", "relevance": "Que faire ?"}
        upgraded = enrich(old)
        self.assertEqual(upgraded["responseKind"], "sisr")
        self.assertIn("secours", upgraded["response"])
        self.assertNotIn("relevance", upgraded)
        self.assertEqual(documented_response("Une évolution du pare-feu.", "", ET.Element("item")), "")

    def test_avis_structuré_seuil_identique_et_seuils_distincts(self):
        article = {"url": "https://www.cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-9999/"}
        import json
        advisory = {"content": "## Solutions\n\nVoir le bulletin pour l'obtention des correctifs.",
                    "affected_systems": [{"description": "Exemple versions antérieures à 3.4.2"}]}
        with patch("collect_veille.fetch_url", return_value=json.dumps(advisory).encode()):
            self.assertIn("3.4.2", cert_solution(article))
        advisory["affected_systems"].append({"description": "Autre produit versions antérieures à 5.0"})
        with patch("collect_veille.fetch_url", return_value=json.dumps(advisory).encode()):
            self.assertNotIn("3.4.2", cert_solution(article))

    def test_synthese_depuis_le_corps_pour_un_chapeau_interrogatif(self):
        source = SOURCES[1]
        item = ET.Element("item")
        ET.SubElement(item, "{http://purl.org/rss/1.0/modules/content/}encoded").text = (
            "<p>Découvrez notre nouvelle solution !</p>"
            "<p>Le service de supervision regroupe les journaux et les alertes par interface.</p>"
        )
        summary = summarize(source, "Supervision des interfaces", "Comment regrouper les alertes ?", item)
        self.assertEqual(summary, "Le service de supervision regroupe les journaux et les alertes par interface.")

    def test_chapeau_promotionnel_ou_incomplet(self):
        source = SOURCES[2]
        item = ET.Element("item")
        for description in ("Pourquoi utiliser cette API ?", "Le service permet de regrouper les…",
                            "Découvrez notre plateforme de supervision !"):
            self.assertEqual(summarize(source, "Supervision du réseau", description, item), "")

    def test_derniere_edition_conservee_et_fusion_sans_doublons(self):
        source = SOURCES[0]
        date = "Wed, 02 Dec 2026 10:00:00 +0000"

        def first(s):
            return feed(s, [("premier", date), ("second", date)]) if s == source else offline(s)

        previous = collect({}, NOW, first)

        def next_day(s):
            return feed(s, [("second", date), ("nouveau", date)]) if s == source else offline(s)

        merged = collect(previous, NOW + timedelta(days=1), next_day)
        self.assertEqual(len(merged["articles"]), 3)
        self.assertEqual(len({a["id"] for a in merged["articles"]}), 3)
        stalled = collect(merged, NOW + timedelta(days=2), offline)
        self.assertEqual(stalled["articles"], merged["articles"])
        self.assertEqual(stalled["updatedAt"], merged["updatedAt"])
        self.assertTrue(all(s["status"] == "unavailable" for s in stalled["sources"]))
        self.assertGreater(stalled["sources"][0]["checkedAt"], stalled["updatedAt"])

    def test_nouvelle_source_disponible_et_source_en_panne(self):
        source_a, source_b = SOURCES[:2]
        date = "Wed, 02 Dec 2026 10:00:00 +0000"
        previous = collect({}, NOW, lambda s: feed(s, [("ancien", date)]) if s == source_a else offline(s))
        refreshed = collect(previous, NOW, lambda s: feed(s, [("nouveau", date)]) if s == source_b else offline(s))
        self.assertEqual({a["sourceId"] for a in refreshed["articles"]}, {source_a.id, source_b.id})
        self.assertEqual([s["status"] for s in refreshed["sources"][:2]], ["unavailable", "ok"])

    def test_dates_et_liens_hors_perimetre(self):
        source = SOURCES[0]
        xml = feed(source, [("valide", "Wed, 02 Dec 2026 10:00:00 +0000"),
                            ("futur", "Tue, 01 Jan 2030 00:00:00 +0000"),
                            ("archive", "Tue, 01 Jan 2019 00:00:00 +0000"),
                            ("mal-date", "inconnu"),
                            ("tiers", "Wed, 02 Dec 2026 10:00:00 +0000")])
        xml = xml.replace((source.url + "tiers").encode(), b"https://example.org/article")
        result = parse_feed(source, xml, NOW)
        self.assertEqual([a["url"] for a in result], [source.url + "valide"])

    def test_premiere_collecte_entierement_vide(self):
        with self.assertRaises(ValueError):
            collect({}, NOW, lambda s: b"<rss>")


if __name__ == "__main__":
    unittest.main()
