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
    ("Supervision et observabilité", r"observabilit\w*|observability|telemetrie|supervision|monitoring|metriques"),
    ("Automatisation réseau", r"automatis\w* (?:\w+[ ’']+){0,3}(?:administration|reseaux?|infrastructure|deploiement|configuration|provisionnement|operations?)|orchestrat\w*|gitops|ansible|sdn|sd-wan|agenticops|api.{0,30}(?:reseau|meraki)|cli agentique|reseaux? autonomes?|aiops"),
    ("Cloud et virtualisation", r"virtualis\w*|kubernetes|vmware|proxmox|region cloud|cloud prive|cloud public|infrastructure cloud|stockage|sauvegarde|datacenter|centre de donnees|centres de donnees"),
    ("Sécurité des infrastructures", r"zero trust|pare-feu|firewall|ddos|authentification|vpn|waf|dnssec|controle d.acces|gestion des identites"),
    ("Réseaux et télécoms", r"\b[456]g\b|wi-?fi|fibre|routage|routeurs?|commutateurs?|switch\w*|ethernet|bgp|ipv[46]|dns|latence|reseaux? mobiles?|operateurs? telecom|networking"),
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
    r"offre(?:nt)?|reduit|devient|propose(?:nt)?|ont|elargit|constate(?:nt)?|doivent|vise(?:nt)?|"
    r"recommande(?:nt)?|preconise(?:nt)?|conseille(?:nt)?|corrige(?:nt)?|retablit|deploie(?:nt)?)\b"
)
UNSAFE_OR_CODE = re.compile(
    r"https?://|[^a-z]/(?:api|etc|usr)/|[{}`<>]|\b(?:payload|exploit code|shellcode|proof of concept|"
    r"preuve de concept|commande suivante|invoquer la commande|curl -|sudo )", re.I
)
LIMIT_PER_SOURCE = 5
MAX_AGE = timedelta(days=180)
OUTPUT = Path(__file__).resolve().parents[1] / "src/data/actualites.json"
REVIEWED = json.loads(Path(__file__).with_name("notices_revues.json").read_text(encoding="utf-8"))

# Propositions pour l'administrateur lorsque les textes de l'éditeur ne donnent pas de réponse explicite.
ACTIONS = (
    (r"\bdns\b|resolveur", "Identifier les résolveurs utilisés par les postes et tester la résolution de noms avec le serveur de secours."),
    (r"\bwaf\b|pare-feu", "Sauvegarder la politique actuelle et tester le changement sur un service pilote en contrôlant les refus dans les journaux."),
    (r"\bddos\b", "Comparer le trafic au niveau habituel et vérifier que l’équipe d’astreinte reçoit une alerte en cas de saturation."),
    (r"\b[23456]g\b|reseaux? mobiles?", "Inventorier les terminaux concernés et tester la continuité d’un service avec une liaison mobile de remplacement."),
    (r"fibre|raccordement", "Vérifier l’état du raccordement du site, mesurer le débit disponible et consigner le résultat dans le dossier réseau."),
    (r"wi-?fi|sans fil", "Sur un point d’accès pilote, tester la connexion d’un poste autorisé puis vérifier les journaux d’association."),
    (r"authentification|identit\w*|shibboleth", "Tester l’accès avec un compte aux droits limités et vérifier que les refus apparaissent dans le journal d’authentification."),
    (r"\bapi\b|webhook|gitops|automatis\w*", "Rejouer le changement sur un équipement de test, comparer la configuration obtenue à celle attendue et vérifier la procédure de retour arrière."),
    (r"stockage|sauvegarde|vmdk|scality|vSAN", "Restaurer un jeu de données sur un espace distinct et vérifier son intégrité avant de modifier le stockage en production."),
    (r"\bcloud\b|kubernetes|virtualis\w*", "Déployer une instance de test, mesurer ses temps de réponse et vérifier la disponibilité du service après son redémarrage."),
    (r"observabilit\w*|supervision|telemetrie|journaux|monitoring", "Provoquer une indisponibilité planifiée sur un service de test et vérifier l’heure de détection et la réception de l’alerte."),
    (r"routeurs?|commutateurs?|switch\w*|sd-wan", "Exporter la configuration d’un équipement pilote, tester la nouvelle fonction puis vérifier que le chemin de secours transporte encore le trafic."),
)
SOURCE_MEASURE = re.compile(
    r"\b(?:recommande(?:nt)?|preconise(?:nt)?|conseille(?:nt)?|a publie \w+ (?:correctifs?|mises? a jour|regles?)|"
    r"corrige|retablit|a deploye|a mis en place|permet(?:tent)? (?:desormais )?(?:de |d.)(?:detecter|filtrer|"
    r"restaurer|isoler|verifier|surveiller|securiser|reduire|desactiver|activer|centraliser|bloquer))\b"
)


def proposed_response(article):
    if article["sourceId"] == "cert-fr":
        return "Comparer l’inventaire et les versions installées à la liste de l’avis, puis tester le correctif applicable avant son déploiement."
    text = normalize(article["title"] + " " + article["summary"])
    for pattern, response in ACTIONS:
        if re.search(pattern, text, re.I):
            return response
    return "Identifier dans l’inventaire les équipements concernés, reproduire la modification sur un poste de test puis documenter le résultat."


def enrich(article):
    result = {key: value for key, value in article.items() if key != "relevance"}
    reviewed = REVIEWED.get(article["url"])
    if reviewed and result.get("feedFingerprint", reviewed["feedFingerprint"]) == reviewed["feedFingerprint"]:
        result.update(reviewed)
    if not result.get("response") or result.get("responseKind") not in {"source", "sisr"}:
        result.update(response=proposed_response(result), responseKind="sisr")
    return result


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
            product = re.search(r"vulnérabilités? (?:dans|affectant) (.+?)\s*\(\d{1,2} .+? \d{4}\)\s*$", title, re.I)
            if product:
                return f"Le CERT-FR signale une ou plusieurs failles dans {product[1]}. Les risques décrits incluent {effect[1]}."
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


def documented_response(summary, description, item):
    blocks = [description, *paragraphs(item.findtext("{*}encoded", ""))[:40]]
    for block in blocks:
        for sentence in fact_candidates(block):
            if sentence != summary and SOURCE_MEASURE.search(normalize(sentence)):
                return sentence
    return ""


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
        response = documented_response(summary, description, item)
        fingerprint = hashlib.sha256((title + "\n" + description).encode()).hexdigest()[:20]
        articles.append(enrich({
            "id": hashlib.sha256(url.encode()).hexdigest()[:20],
            "sourceId": source.id, "title": title, "summary": summary, "url": url,
            "publishedAt": iso(published), "category": topic[0], "feedFingerprint": fingerprint,
            "response": response, "responseKind": "source" if response else "sisr",
        }))
    return articles


def iso(date):
    return date.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def fetch_url(url, timeout=16):
    request = Request(url, headers={"User-Agent": "Portfolio-SISR/1.0"})
    with urlopen(request, timeout=timeout) as response:
        limit = 4 * 1024 * 1024
        data = response.read(limit + 1)
        if len(data) > limit:
            raise ValueError("flux trop volumineux")
        return data


def fetch(source):
    return fetch_url(urljoin(source.url, source.feed))


def cert_solution(article):
    # L'API du CERT-FR restitue séparément les solutions et les produits concernés.
    url = article["url"]
    if not re.fullmatch(r"https://(?:www\.)?cert\.cyber\.gouv\.fr/avis/CERTFR-\d{4}-AVI-\d+/", url):
        return ""
    data = json.loads(fetch_url(url + "json/", timeout=5))
    if not isinstance(data, dict) or not isinstance(data.get("content"), str):
        return ""
    solution = re.search(r"^## Solutions?\s*\n(.*?)(?:\n## |\Z)", data["content"], re.M | re.S | re.I)
    if not solution or not re.search(r"obtention des correctifs", solution[1], re.I):
        return ""
    versions = []
    systems = data.get("affected_systems")
    for system in systems if isinstance(systems, list) else []:
        description = system.get("description", "") if isinstance(system, dict) else ""
        if not isinstance(description, str):
            return ""
        version = re.fullmatch(r"[\w .()+/-]+ versions? antérieures? à ([\w.()-]+)(?: pour [\w .-]+)?", description)
        if not version:
            versions = []
            break
        versions.append(version[1].rstrip("."))
    if versions and len(set(versions)) == 1:
        return f"Le CERT-FR vise les versions antérieures à {versions[0]} et renvoie au bulletin de l’éditeur pour le correctif."
    return "Le CERT-FR renvoie aux bulletins de l’éditeur cités dans l’avis pour identifier les correctifs correspondant aux produits concernés."


def collect(previous, now, fetch_feed=fetch, get_cert_solution=cert_solution):
    def read(source):
        try:
            try:
                items = parse_feed(source, fetch_feed(source), now)
            except (OSError, HTTPException, ET.ParseError):
                # Certains éditeurs interrompent occasionnellement la réponse au milieu du XML.
                items = parse_feed(source, fetch_feed(source), now)
            if source.id == "cert-fr":
                newest = sorted(items, key=lambda a: (a["publishedAt"], a["url"]), reverse=True)
                for article in newest[:LIMIT_PER_SOURCE]:
                    if article["responseKind"] == "source":
                        continue
                    try:
                        solution = get_cert_solution(article)
                    except (OSError, HTTPException, ValueError, TypeError) as error:
                        print(f"Complément CERT-FR indisponible : {error}", file=sys.stderr)
                        continue
                    if solution:
                        article.update(response=solution, responseKind="source")
            return items, "ok"
        except (OSError, HTTPException, ET.ParseError, ValueError) as error:
            print(f"{source.name} indisponible : {error}", file=sys.stderr)
            return [], "unavailable"

    sources, articles = [], []
    with ThreadPoolExecutor(max_workers=len(SOURCES)) as pool:
        for source, (new, status) in zip(SOURCES, pool.map(read, SOURCES)):
            sources.append({"id": source.id, "name": source.name, "url": source.url,
                            "feedUrl": urljoin(source.url, source.feed),
                            "checkedAt": iso(now), "status": status})
            previous_items = [enrich(a) for a in previous.get("articles", []) if a["sourceId"] == source.id]
            if status == "ok":
                previous_items = [a for a in previous_items if a["publishedAt"] >= iso(now - MAX_AGE)]
            by_url = {a["url"]: a for a in previous_items + new}
            for old in previous_items:
                current = by_url[old["url"]]
                if (old["responseKind"] == "source" and current["responseKind"] == "sisr"
                        and old.get("feedFingerprint") == current.get("feedFingerprint")):
                    current.update(response=old["response"], responseKind="source")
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
