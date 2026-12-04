<script setup>
import { computed, nextTick, ref } from 'vue'
import articles from '../data/veille.json'
import { axesVeille } from '../data/axesVeille'
import { resumesVeille } from '../data/resumesVeille'
import AutomaticFeed from '../components/AutomaticFeed.vue'
import VeilleNavigation from '../components/VeilleNavigation.vue'
import VeilleAxes from '../components/VeilleAxes.vue'
import VeilleMethode from '../components/VeilleMethode.vue'

const selectedAxis = ref('')
const fiches = ref([])
const visibleArticles = computed(() => articles
  .filter(article => !selectedAxis.value || article.axis === selectedAxis.value)
  .sort((a, b) => b.date.localeCompare(a.date)))
const dateFormatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })

async function ouvrirFiche(article) {
  if (selectedAxis.value && selectedAxis.value !== article.axis) selectedAxis.value = article.axis
  await nextTick()
  const fiche = fiches.value.find(element => element.dataset.source === article.url)
  if (fiche) {
    fiche.querySelector('details').open = true
    fiche.focus({ preventScroll: true })
    fiche.scrollIntoView({ block: 'start' })
  }
}
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow">Veille technologique</p>
      <h1>Vers des réseaux autonomes : quel avenir pour l’administration réseau ?</h1>
      <p class="question-label">Ma problématique</p>
      <p class="lead">
        Comment l’IA, l’automatisation et les nouvelles architectures réseau transforment-elles le métier
        d’administrateur systèmes et réseaux ?
      </p>
    </div>
  </section>

  <VeilleNavigation />
  <section id="demarche" class="section" tabindex="-1" aria-labelledby="titre-presentation">
    <div class="container">
      <header class="section-heading">
        <h2 id="titre-presentation">Présentation de ma veille</h2>
        <p>Dans le cadre de mon BTS SIO option SISR, j’ai choisi d’étudier ce qui se passe entre une
          alerte réseau et le rétablissement du service. Qui repère la panne, qui choisit la correction
          et comment sait-on que le poste de l’utilisateur fonctionne à nouveau ?</p>
        <p>Une application peut dépendre d’un commutateur dans l’établissement, d’une machine virtuelle
          et d’un service hébergé dans le cloud. Une lenteur ressentie sur le poste peut venir de chacune
          de ces couches. C’est cette difficulté de diagnostic qui donne un intérêt à l’automatisation.</p>
      </header>
      <div class="veille-intro">
        <article class="content-card">
          <h2>De l’automatisation à l’autonomie</h2>
          <p>Un réseau autonome prend en charge certaines décisions d’exploitation à partir de mesures,
            d’un objectif et de règles définies par l’équipe.</p>
          <p>Un script exécute une tâche définie. Une boucle autonome mesure l’état du réseau, décide
            d’une action dans un périmètre autorisé, applique la correction puis vérifie son effet.</p>
        </article>
        <article class="content-card">
          <h2>Ce qui change pour l’administrateur</h2>
          <p>Il formalise l’état attendu, surveille les indicateurs, fixe les droits des outils et prévoit
            le retour arrière. Il garde la responsabilité des changements sensibles et des cas hors procédure.</p>
        </article>
      </div>
      <article class="lecture top-gap">
        <h3>Comment fonctionne une boucle fermée ?</h3>
        <p>Prenons un exemple inspiré de mon projet Cisco. Un poste de la salle de cours perd l’accès
          au serveur de fichiers. Voici comment une boucle pourrait traiter une erreur d’affectation du
          port à un VLAN, le réseau logique auquel le poste doit appartenir.</p>
        <ol class="boucle">
          <li><strong>Observer.</strong> Une sonde teste l’accès au partage depuis le réseau des élèves.</li>
          <li><strong>Détecter.</strong> Plusieurs tests échouent alors que le serveur répond depuis un autre réseau.</li>
          <li><strong>Analyser.</strong> L’outil compare le VLAN du port à celui prévu pour cette salle et constate un écart.</li>
          <li><strong>Décider.</strong> Il vérifie que la règle autorise la correction sur ce port et que celui-ci dessert bien un poste élève.</li>
          <li><strong>Agir.</strong> Le contrôleur rétablit le VLAN prévu et enregistre la modification.</li>
          <li><strong>Vérifier.</strong> Un nouveau test contrôle l’accès au partage et l’isolement du réseau d’administration. En cas d’échec, l’équipe reprend la main.</li>
        </ol>
        <p>La dernière mesure ferme la boucle. Elle indique si l’action a rétabli le service attendu par
          l’utilisateur. <a class="text-link" href="https://www.rfc-editor.org/rfc/rfc9315.html#section-5.2">Lire le principe de vérification dans la RFC 9315</a></p>
      </article>
      <article class="lecture top-gap">
        <h3>Trois façons de traiter le même incident</h3>
        <dl class="comparaison">
          <div><dt>Administration manuelle</dt><dd>Je vérifie le port, corrige son VLAN et teste l’accès depuis le poste.</dd></div>
          <div><dt>Administration automatisée</dt><dd>Je choisis le port et lance un script qui applique le VLAN prévu. Je décide quand intervenir.</dd></div>
          <div><dt>Autonomie encadrée</dt><dd>Je définis à l’avance les ports concernés et les contrôles à réussir. La boucle traite les écarts autorisés et me transmet les exceptions.</dd></div>
        </dl>
      </article>
    </div>
  </section>
  <VeilleAxes @ouvrir-fiche="ouvrirFiche" />
  <VeilleMethode />
  <section class="section">
    <div class="container">
      <div id="selection" class="section-heading" tabindex="-1">
        <h2>Actualités sélectionnées</h2>
        <label class="veille-filter">
          Filtrer par axe
          <select v-model="selectedAxis">
            <option value="">Tous les axes</option>
            <option v-for="axe in axesVeille" :key="axe.titre">{{ axe.titre }}</option>
          </select>
        </label>
        <p aria-live="polite">{{ visibleArticles.length }} {{ visibleArticles.length === 1 ? 'fiche' : 'fiches' }}</p>
      </div>

      <div class="veille-articles">
        <article class="project-card veille-fiche" v-for="article in visibleArticles" :key="article.url"
          ref="fiches" :data-source="article.url" tabindex="-1" :aria-label="article.title">
          <div class="fiche-meta">
            <time :datetime="article.date">{{ dateFormatter.format(new Date(article.date)) }}</time>
            <strong>{{ article.source }}</strong>
            <span>{{ article.type }}</span>
          </div>
          <div class="fiche-contenu">
            <p class="fiche-axe">{{ article.axis }}</p>
            <h3>{{ article.title }}</h3>
            <p class="fiche-resume">{{ resumesVeille[article.title] || article.summary }}</p>
            <details>
              <summary>Analyse complète</summary>
              <div class="fiche-analyse">
                <p>{{ article.summary }}</p>
                <p><strong>Pour l’administrateur.</strong> {{ article.impact }}</p>
                <p><strong>Limite.</strong> {{ article.limit }}</p>
              </div>
            </details>
            <a class="source-fiche" :href="article.url" target="_blank" rel="noopener noreferrer">Consulter la source</a>
          </div>
        </article>
      </div>

      <section id="bilan" class="top-gap" tabindex="-1" aria-labelledby="titre-bilan">
        <header class="section-heading">
          <h2 id="titre-bilan">Mon analyse personnelle</h2>
          <p>Dans mon projet Cisco, documenter le rôle des ports est déjà un travail d’administration.
            Avec un contrôleur, cette documentation peut servir à configurer les équipements. Une erreur
            dans le modèle peut alors se répéter sur plusieurs ports. C’est pour cela que je testerais la
            règle sur un port de laboratoire avant d’en élargir le périmètre.</p>
        </header>
        <div class="veille-intro">
          <article class="content-card">
            <h3>Les avantages pour l’exploitation</h3>
            <p>Un contrôle répété après chaque changement permet de repérer un écart dès qu’il apparaît.
              Une configuration par rôle évite aussi de ressaisir les mêmes réglages à chaque ajout
              d’équipement. L’équipe peut consacrer ce temps à comprendre les incidents inhabituels.</p>
          </article>
          <article class="content-card">
            <h3>Les limites et les risques</h3>
            <p>Une sonde en panne peut signaler à tort une coupure. Avant d’autoriser une correction,
              je croiserais son résultat avec une autre mesure. Je limiterais également les droits de
              l’outil et je conserverais la configuration précédente pour pouvoir revenir en arrière.</p>
          </article>
        </div>
        <article class="lecture top-gap">
          <h3>Ce que montrent les publications</h3>
          <p>Le 19 novembre 2026, l’ETSI a présenté la configuration des équipements par rôle dans
            TeraFlowSDN 8. Le pilote cité a été validé sur MikroTik RouterOS. Avant de transposer
            l’exemple à un TP Cisco, je devrais donc vérifier les fonctions réellement prises en
            charge. <a class="text-link" href="https://tfs.etsi.org/news/release-8/">Annonce de TeraFlowSDN 8</a></p>
          <p>Le lendemain, l’ETSI a publié ZSM 023, qui décrit comment rapprocher les observations
            de plusieurs domaines réseau pour anticiper une dégradation. Pour évaluer une telle
            approche dans un établissement, je comparerais les alertes aux incidents réellement
            constatés, y compris les alertes sans panne. <a class="text-link" href="https://portal.etsi.org/webapp/WorkProgram/Report_WorkItem.asp?WKI_ID=78184">Spécification ETSI ZSM 023</a></p>
          <h3>Conclusion</h3>
          <p>Ce que je retiens pour mon parcours en SISR, c’est que déléguer une action oblige à
            mieux définir le résultat attendu. Le rôle de l’administrateur évolue vers la supervision,
            l’orchestration et la sécurisation du réseau. Il lui revient de décider ce qu’un outil
            peut corriger seul, de vérifier l’effet sur le service et de reprendre la main si nécessaire.</p>
        </article>
      </section>
      <article id="liens-e5" class="content-card top-gap" tabindex="-1">
        <h2>Lien avec mes projets E5</h2>
        <ul>
          <li><RouterLink to="/projets/infrastructure-reseau">Infrastructure réseau Cisco</RouterLink>.
            La segmentation VLAN fournit un exemple d’état cible qu’un outil peut ensuite vérifier.</li>
          <li><RouterLink to="/projets/infrastructure-proxmox">Infrastructure Proxmox</RouterLink>.
            La séparation des machines virtuelles et des règles OPNsense permet d’expliquer les couches à superviser.</li>
          <li><RouterLink to="/projets/serveur-nas">Serveur NAS</RouterLink>.
            Une alerte sur le stockage ou le partage SMB donne un exemple concret de contrôle. Le RAID 0 ne fournit aucune redondance.</li>
        </ul>
      </article>
    </div>
  </section>
  <AutomaticFeed />
</template>

<style scoped>
.question-label { margin: 1.5rem 0 .25rem; color: var(--blue); font-weight: 600; }
.lecture { max-width: 76ch; }
.lecture h3, #bilan h3 { margin-bottom: .6rem; font-size: clamp(1.45rem, 3vw, 2rem); }
.lecture p, .boucle, .comparaison dd { color: var(--muted); line-height: 1.65; }
.lecture p + h3 { margin-top: 2rem; }
.boucle { padding-left: 1.45rem; }
.boucle li { padding-left: .3rem; margin-block: .45rem; }
.boucle li::marker { color: var(--red-light); font-weight: 700; }
.boucle strong, .comparaison dt { color: var(--text); }
.comparaison { margin: 0; }
.comparaison > div { display: flex; flex-wrap: wrap; gap: .2rem 1rem; padding-block: .7rem; border-top: 1px solid var(--line); }
.comparaison dt { flex: 1 1 11rem; font-weight: 650; }
.comparaison dd { flex: 2 1 19rem; margin: 0; }

.veille-articles {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}

.veille-fiche {
  scroll-margin-top: var(--veille-tabs-space, 3.9rem);
  display: grid;
  grid-template-columns: minmax(9rem, 0.27fr) minmax(0, 1fr);
  align-items: start;
  column-gap: clamp(1.25rem, 4vw, 3rem);
  padding: clamp(1.1rem, 3vw, 2rem);
}
.fiche-meta {
  display: grid;
  gap: .25rem;
  color: var(--muted);
  font-size: .94rem;
}
.fiche-meta time { color: var(--blue-2); }
.fiche-meta strong { color: var(--text); font-size: 1.06rem; }
.fiche-contenu { padding-left: clamp(1rem, 2.5vw, 2rem); border-left: 1px solid var(--line); }
.veille-fiche .fiche-axe { margin: 0 0 .45rem; color: var(--red-light); font-size: .9rem; font-weight: 600; }
.veille-fiche h3 { margin: 0; font-size: clamp(1.25rem, 2.2vw, 1.65rem); line-height: 1.25; }
.fiche-resume { margin: .65rem 0 1rem; line-height: 1.55; }
.veille-fiche summary { width: fit-content; color: var(--blue-2); font-weight: 650; }
.fiche-analyse { max-width: 76ch; margin-top: .75rem; }
.fiche-analyse p { margin: .7rem 0; }
.source-fiche { display: inline-block; margin-top: .65rem; color: var(--blue); text-decoration: underline; text-underline-offset: .18em; }
@media (max-width: 640px) {
  .veille-fiche { grid-template-columns: minmax(0, 1fr); gap: .8rem; }
  .fiche-meta { display: flex; flex-wrap: wrap; gap: .2rem .75rem; align-items: baseline; }
  .fiche-contenu { padding-left: 0; border-left: 0; }
}

summary {
  cursor: pointer;
}

#selection {
  display: grid;
  grid-template-areas: 'title filter' 'count filter';
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: .3rem 1rem;
  max-width: none;
}
#selection h2 { grid-area: title; margin: 0; }
#selection [aria-live] { grid-area: count; margin: 0; color: var(--muted); }
.veille-filter { grid-area: filter; display: grid; gap: .3rem; font-weight: 600; }
.veille-filter select {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: .55rem .75rem;
  border: 1px solid var(--line);
  border-radius: .45rem;
  background-color: var(--panel);
  color: var(--text);
  font: inherit;
}
@media (max-width: 760px) {
  #selection { grid-template-areas: 'title' 'count' 'filter'; grid-template-columns: minmax(0, 1fr); }
  .veille-filter { justify-self: start; max-width: 100%; margin-top: .5rem; }
}
</style>
