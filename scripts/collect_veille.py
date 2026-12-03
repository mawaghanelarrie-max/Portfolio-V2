"""Alimente la veille SISR à partir des flux francophones des organismes suivis."""

import argparse
import hashlib
import json
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from http.client import HTTPException
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit
from urllib.request import Request, urlopen


@dataclass(frozen=True)
class Source:
    id: str
    name: str
    url: str
    feed: str


SOURCES = (
    Source("cisco", "Cisco France", "https://gblogs.cisco.com/fr/", "feed/"),
    Source("cloudflare", "Cloudflare", "https://blog.cloudflare.com/fr-fr/", "rss/"),
    Source("ovhcloud", "OVHcloud", "https://blog.ovhcloud.com/fr/", "feed.xml"),
    Source("cert-fr", "CERT-FR", "https://cert.cyber.gouv.fr/", "avis/feed/"),
    Source("arcep", "Arcep", "https://www.arcep.fr/",
           "actualites/suivre-actualite-regulation-arcep/communiques-de-presse/rss.xml"),
)

# Le classement utilise le titre en priorité puis le descriptif. L'ordre départage les égalités.
TOPICS = (
    ("Supervision et observabilité", r"observabilit\w*|observability|telemetrie|supervision|monitoring|metriques",
     "Quelles mesures ou alertes permettraient de vérifier la disponibilité du service ?"),
    ("Automatisation réseau", r"automatis\w* (?:\w+[ ’']+){0,3}(?:administration|reseaux?|infrastructure|deploiement|configuration|provisionnement|operations?)|orchestrat\w*|gitops|ansible|sdn|sd-wan|agenticops|api.{0,30}(?:reseau|meraki)|cli agentique|reseaux? autonomes?|aiops",
     "Comment tester un changement de configuration et prévoir un retour arrière avant son déploiement ?"),
    ("Cloud et virtualisation", r"virtualis\w*|kubernetes|vmware|proxmox|region cloud|cloud prive|cloud public|infrastructure cloud|stockage|sauvegarde|datacenter|centre de donnees|centres de donnees",
     "Quelles ressources faut-il dimensionner, sauvegarder et restaurer pour maintenir le service ?"),
    ("Sécurité des infrastructures", r"zero trust|pare-feu|firewall|ddos|authentification|vpn|waf|dnssec|controle d.acces|gestion des identites",
     "Quels équipements sont concernés et où vérifier les versions, les règles d’accès et les correctifs ?"),
    ("Réseaux et télécoms", r"\b[456]g\b|wi-?fi|fibre|routage|routeurs?|commutateurs?|switch\w*|ethernet|bgp|ipv[46]|dns|latence|reseaux? mobiles?|operateurs? telecom|networking",
     "Quel changement attendre pour la connectivité, le débit ou la redondance d’un site ?"),
)
CERT_SCOPE = re.compile(r"\b(?:cisco|aruba|juniper|forti\w*|palo alto|netgear|citrix|openvpn|openssh|freeradius|active directory|samba|synology|proxmox|vmware|xenserver|veeam|linux|freebsd|glpi|splunk|shibboleth|bind|windows server)\b")
PROMOTION = re.compile(r"inscriptions? ouvert|quelques places|inscrivez-vous|partenariat strategique|calendrier de l.avent")
EDITORIAL = re.compile(
    r"\b(?:decouvrez|voici|inscri\w*|webinars?|newsletter|article de blog|billet de blog|"
    r"je|nous|vous|votre|vos|notre|nos|meilleur\w*|gratuit\w*|cliquez|ici|ci-dessous|"
    r"aujourd.hui|\d+h\d*|webinaire|matinee|cet article|ce billet|decourageant|comprehensible|"
    r"categorie leaders|marketscape)\b"
)
DEPENDENT_START = re.compile(
    r"^(?:il |elle |ils |elles |on |donc |mais |puis |et |en effet|ce qui|cela|celle|ceux|"
    r"c.est|cette (?:nouvelle )?(?:version|requete|fonction|evolution|edition)|comme |par exemple|par ailleurs)"
)
FACT_VERB = re.compile(
    r"\b(?:est|sont|sera|seront|etaient|publie(?:nt)?|dispose(?:nt)?|permet(?:tent)?|peut|peuvent|"
    r"annonce(?:nt)?|inclut|incluent|integre(?:nt)?|ajoute(?:nt)?|prend|prennent|obtient|"
    r"represente(?:nt)?|supporte(?:nt)?|reunit|regroupe(?:nt)?|fournit|repose(?:nt)?|atteint|"
    r"offre(?:nt)?|reduit|devient|propose(?:nt)?|ont|elargit|constate(?:nt)?|doivent|vise(?:nt)?)\b"
)
UNSAFE_OR_CODE = re.compile(
    r"https?://|[^a-z]/(?:api|etc|usr)/|[{}`<>]|\b(?:payload|exploit code|shellcode|proof of concept|"
    r"preuve de concept|commande suivante|invoquer la commande|curl -|sudo )", re.I
)
LIMIT_PER_SOURCE = 5
MAX_AGE = timedelta(days=180)
OUTPUT = Path(__file__).resolve().parents[1] / "src/data/actualites.json"


def normalize(text):
    return "".join(ch for ch in unicodedata.normalize("NFKD", text.lower())
                   if not unicodedata.combining(ch))


def topic_for(source, title, description):
    heading, detail = normalize(title), normalize(description)
    if source.id == "cert-fr":
        return TOPICS[3] if CERT_SCOPE.search(heading) else None
    if PROMOTION.search(heading + " " + detail):
        return None
    for text in (heading, detail):
        for topic in TOPICS:
            if re.search(r"\b(?:" + topic[1] + r")\b", text):
                return topic
    return None


class FeedText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.ignored = []

    def handle_data(self, data):
        if not self.ignored:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if self.ignored:
            if tag == self.ignored[-1]:
                self.ignored.pop()
        elif tag in {"p", "div", "li", "h2"}:
            self.parts.append("\n")

    def handle_starttag(self, tag, attrs):
        if tag in {"pre", "code", "script", "style"}:
            # Écarte aussi une phrase dont le code constituait le sujet ou le complément.
            if not self.ignored:
                self.parts.append("<code>")
            self.ignored.append(tag)
        elif tag == "br" and not self.ignored:
            self.parts.append(" ")


def paragraphs(markup):
    parser = FeedText()
    parser.feed(markup)
    text = "".join(parser.parts).split("The post ")[0].replace("\u200b", "").replace("\u00ad", "")
    return [" ".join(line.split()) for line in text.splitlines() if line.strip()]


def fact_candidates(block):
    for raw in re.split(r"(?<=[.!?])\s+", block):
        sentence = raw.strip()
        if not sentence or sentence.endswith(("?", "!", "...", "…", ":")):
            continue
        # Une incise peut disparaître si les propositions de part et d’autre restent entières.
        if len(sentence.split()) > 24:
            sentence = re.sub(r"\s*\([^()]*\)", "", sentence).strip()
        if not 6 <= len(sentence.split()) <= 24 or "…" in sentence:
            continue
        normalized = normalize(sentence)
        if (EDITORIAL.search(normalized) or DEPENDENT_START.search(normalized)
                or UNSAFE_OR_CODE.search(sentence) or "?" in sentence
                or not (FACT_VERB.search(normalized) or re.search(r"\ba \w+", sentence))):
            continue
        yield re.sub(r"\b(1,\d+) millions\b", r"\1 million", sentence.rstrip(".")) + "."


def summarize(source, title, description, item):
    if source.id == "cert-fr":
        effect = re.search(r"permet(?:tent)? à un attaquant de provoquer ([^.]+)\.", description)
        if effect:
            return "Selon l’avis, les conséquences possibles incluent " + effect[1] + "."
    factors = re.match(r"([^:!?]{10,100})\s*:\s*découvrez les (\d+|quatre) critères pour ([^.]+)", description, re.I)
    if factors:
        return f"Pour {factors[3]}, l’éditeur retient {factors[2]} critères : {factors[1].strip().lower()}."
    comparison = re.match(r"^([\w ’'-]+)\s*:\s*([^!?:.]+)\?\s*[^.]*critères", description, re.I)
    if comparison:
        activity = comparison[1].strip()
        return f"Pour {activity[0].lower() + activity[1:]}, le billet compare les options suivantes : {comparison[2].strip()}."
    features = re.fullmatch(r"Découvrez les nouveautés ([^:]+)\s*:\s*([^?!<>]+)\.", description, re.I)
    if features and len(features[2].split()) <= 17:
        return f"L’éditeur présente les évolutions de {features[1].strip()}, dont {features[2].strip()}."
    lead = description.replace("dans vos centres de données", "dans les centres de données du client")
    blocks = [lead, *paragraphs(item.findtext("{*}encoded", ""))[:40]]
    topic = topic_for(source, title, description)
    security = topic and topic[0] == "Sécurité des infrastructures"
    heading = set(re.findall(r"\w{4,}", normalize(title)))
    best, highest = "", -1
    for index, block in enumerate(blocks):
        for sentence in fact_candidates(block):
            normalized = normalize(sentence)
            if security and index and not re.search(r"\b(?:correctif|mise a jour|protection|journalisation|attenue|pare-feu|detection)\b", normalized):
                continue
            words = set(re.findall(r"\w{4,}", normalize(sentence)))
            if words <= heading:
                continue
            score = min(3, len(heading & words)) * 2 + max(0, 4 - index // 3)
            if re.search(r"\b(?:permet\w*|s.elargit|integre\w*|inclu\w*|represente\w*|obtient)\b", normalized):
                score += 2
            if re.search(r"\d[\d ,.]*\s*(?:%|millions?|Gbps|GHz|Gbit|Mo|To)\b", sentence, re.I):
                score += 3
            if index == 0:
                score += 2
            if score > highest:
                best, highest = sentence, score
    return best


def article_url(item, source):
    host = urlsplit(source.url).hostname.removeprefix("www.")
    for field in ("link", "guid"):
        candidate = item.findtext(field, "").strip()
        if not candidate.startswith(("https://", "/")) or re.search(r"\s", candidate):
            continue
        url = urlsplit(urljoin(source.url, candidate))
        if url.scheme == "https" and not url.username and url.hostname and url.hostname.removeprefix("www.") == host:
            return urlunsplit((url.scheme, url.netloc, url.path, url.query, ""))
    return ""


def parse_feed(source, data, now):
    if b"<!ENTITY" in data or b"<!DOCTYPE" in data:
        raise ValueError("déclarations XML non prises en charge")
    items = ET.fromstring(data).findall("./channel/item")
    if not items:
        raise ValueError("flux RSS vide ou illisible")
    articles = []
    for item in items:
        title = " ".join(paragraphs(item.findtext("title", "")))
        description = " ".join(paragraphs(item.findtext("description", "")))
        url = article_url(item, source)
        try:
            published = parsedate_to_datetime(item.findtext("pubDate", "").strip())
            if not published.tzinfo or not now - MAX_AGE <= published <= now:
                continue
        except (ValueError, TypeError, OverflowError):
            continue
        topic = topic_for(source, title, description)
        if not all((title, url, topic)):
            continue
        summary = summarize(source, title, description, item)
        if not summary:
            continue
        articles.append({
            "id": hashlib.sha256(url.encode()).hexdigest()[:20],
            "sourceId": source.id, "title": title, "summary": summary, "url": url,
            "publishedAt": iso(published), "category": topic[0], "relevance": topic[2],
        })
    return articles


def iso(date):
    return date.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def fetch(source):
    request = Request(urljoin(source.url, source.feed), headers={"User-Agent": "Portfolio-SISR/1.0"})
    with urlopen(request, timeout=16) as response:
        limit = 4 * 1024 * 1024
        data = response.read(limit + 1)
        if len(data) > limit:
            raise ValueError("flux trop volumineux")
        return data


def collect(previous, now, fetch_feed=fetch):
    def read(source):
        try:
            return parse_feed(source, fetch_feed(source), now), "ok"
        except (OSError, HTTPException, ET.ParseError, ValueError) as error:
            print(f"{source.name} indisponible : {error}", file=sys.stderr)
            return [], "unavailable"

    sources, articles = [], []
    with ThreadPoolExecutor(max_workers=len(SOURCES)) as pool:
        for source, (new, status) in zip(SOURCES, pool.map(read, SOURCES)):
            sources.append({"id": source.id, "name": source.name, "url": source.url,
                            "feedUrl": urljoin(source.url, source.feed),
                            "checkedAt": iso(now), "status": status})
            previous_items = [a for a in previous.get("articles", []) if a["sourceId"] == source.id]
            if status == "ok":
                previous_items = [a for a in previous_items if a["publishedAt"] >= iso(now - MAX_AGE)
                                  and a["summary"].endswith(".") and not a["summary"].endswith("...")]
            by_url = {a["url"]: a for a in previous_items + new}
            ordered = sorted(by_url.values(), key=lambda a: (a["publishedAt"], a["url"]), reverse=True)
            articles.extend(ordered[:LIMIT_PER_SOURCE])
            print(f"{source.name} : {len(new)} publications pertinentes, collecte {status}")
    if not articles:
        raise ValueError("aucun article disponible, édition précédente conservée")
    last_success = iso(now) if any(s["status"] == "ok" for s in sources) else previous["updatedAt"]
    return {"updatedAt": last_success, "sources": sources,
            "articles": sorted(articles, key=lambda a: a["publishedAt"], reverse=True)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--previous", type=Path, default=OUTPUT, help="édition précédente")
    parser.add_argument("--output", type=Path, default=OUTPUT, help="fichier JSON de sortie")
    args = parser.parse_args()
    previous = {}
    if args.previous.exists():
        previous = json.loads(args.previous.read_text("utf-8"))
        if not isinstance(previous.get("articles"), list) or not previous.get("updatedAt"):
            raise ValueError("format de l’édition précédente invalide")
    edition = collect(previous, datetime.now(timezone.utc))
    temporary = args.output.with_suffix(".tmp")
    temporary.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temporary.replace(args.output)


if __name__ == "__main__":
    main()
