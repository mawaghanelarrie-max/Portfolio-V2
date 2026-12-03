<script setup>
import { computed, ref } from 'vue'
import articles from '../data/veille.json'
import { resumesVeille } from '../data/resumesVeille'
import AutomaticFeed from '../components/AutomaticFeed.vue'
import VeilleNavigation from '../components/VeilleNavigation.vue'

const trackers = [
  { axis: 'IA appliquée aux réseaux', sources: 'ETSI ZSM, TelecomTV, TM Forum', query: 'AIOps, observabilité, assurance prédictive et boucles fermées' },
  { axis: 'Automatisation de l’administration', sources: 'Ansible, Nautobot, Argo CD', query: 'GitOps, infrastructure déclarative et versions de logiciels' },
  { axis: 'SDN & virtualisation', sources: 'ETSI TeraFlowSDN, IETF', query: 'Contrôleurs SDN, orchestration et provisionnement' },
  { axis: 'Cloud, 5G & 6G', sources: 'CNCF, 3GPP, ETSI', query: 'Cœurs cloud-native, API réseau, 5G Advanced et 6G' },
  { axis: 'Zero Trust & cybersécurité', sources: 'ANSSI, NIST, CISA, ETSI', query: 'Identités des agents, moindre privilège et traçabilité' },
  { axis: 'Impact sur le métier', sources: 'TM Forum, TelecomTV', query: 'Pilotage par l’intention, supervision et compétences' }
]

const selectedAxis = ref('')
const visibleArticles = computed(() => articles
  .filter(article => !selectedAxis.value || article.axis === selectedAxis.value)
  .sort((a, b) => b.date.localeCompare(a.date)))
const dateFormatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow">Veille technologique</p>
      <h1>Vers des réseaux autonomes : quel avenir pour l’administration réseau ?</h1>
      <p class="lead">
        Comment l’IA, l’automatisation et les nouvelles architectures réseau transforment-elles le métier
        d’administrateur systèmes et réseaux ?
      </p>
    </div>
  </section>

  <VeilleNavigation />
  <section class="section">
    <div class="container">
      <div id="demarche" class="veille-intro" tabindex="-1">
        <article class="content-card">
          <h2>De l’automatisation à l’autonomie</h2>
          <p>Un script exécute une tâche définie. Une boucle autonome mesure l’état du réseau, décide
            d’une action dans un périmètre autorisé, applique la correction puis vérifie son effet.</p>
        </article>
        <article class="content-card">
          <h2>Ce qui change pour l’administrateur</h2>
          <p>Il formalise l’état attendu, surveille les indicateurs, fixe les droits des outils et prévoit
            le retour arrière. Il garde la responsabilité des changements sensibles et des cas hors procédure.</p>
        </article>
      </div>

      <details class="content-card top-gap">
        <summary><strong>Mes six trackers et ma méthode de veille</strong></summary>
        <p>Une tâche planifiée interroge chaque jour six familles de sources. Elle vérifie la date et
          la source d’origine, écarte les doublons et génère une fiche en français. Les retours distinguent
          les spécifications, les annonces, les mises en production et les retours d’expérience.</p>
        <dl class="tracker-list">
          <div v-for="tracker in trackers" :key="tracker.axis">
            <dt>{{ tracker.axis }}</dt>
            <dd>{{ tracker.sources }}. Sujets suivis : {{ tracker.query }}.</dd>
          </div>
        </dl>
      </details>

      <div id="selection" class="section-heading top-gap" tabindex="-1">
        <h2>Actualités sélectionnées</h2>
        <label class="veille-filter">
          Filtrer par axe
          <select v-model="selectedAxis">
            <option value="">Tous les axes</option>
            <option v-for="tracker in trackers" :key="tracker.axis">{{ tracker.axis }}</option>
          </select>
        </label>
        <p aria-live="polite">{{ visibleArticles.length }} {{ visibleArticles.length === 1 ? 'fiche' : 'fiches' }}</p>
      </div>

      <div class="veille-articles">
        <article class="project-card veille-fiche" v-for="article in visibleArticles" :key="article.url">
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
.tracker-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 1.25rem;
}

.veille-articles {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}

.veille-fiche {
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

.tracker-list dt {
  font-weight: 700;
}

.tracker-list dd {
  margin-inline-start: 0;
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
