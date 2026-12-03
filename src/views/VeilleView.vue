<script setup>
import { computed, ref } from 'vue'
import articles from '../data/veille.json'
import AutomaticFeed from '../components/AutomaticFeed.vue'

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

  <section class="section">
    <div class="container">
      <div class="veille-intro">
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

      <div class="section-heading top-gap">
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
        <article class="project-card" v-for="article in visibleArticles" :key="article.url">
          <div class="article-meta">
            <time :datetime="article.date">{{ dateFormatter.format(new Date(article.date)) }}</time>
            · {{ article.source }} · {{ article.type }}
          </div>
          <div class="chips"><span>{{ article.axis }}</span></div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.summary }}</p>
          <p><strong>Pour l’administrateur.</strong> {{ article.impact }}</p>
          <p><strong>Limite.</strong> {{ article.limit }}</p>
          <details>
            <summary>À dire à l’oral</summary>
            <p>{{ article.oral }}</p>
          </details>
          <a :href="article.url" target="_blank" rel="noopener noreferrer">Consulter la source</a>
        </article>
      </div>

      <details class="content-card top-gap">
        <summary><strong>Trame pour l’oral</strong></summary>
        <ol>
          <li><strong>Poser la question.</strong> Que devient le rôle de l’administrateur quand le réseau peut détecter et corriger certains incidents tout seul ?</li>
          <li><strong>Montrer la méthode.</strong> Ouvrir les six trackers, puis une fiche pour montrer la date, la source, le résumé et la limite.</li>
          <li><strong>Expliquer deux exemples.</strong> TeraFlowSDN configure des équipements selon leur rôle. La spécification ETSI ZSM 024 traite de l’identité des agents qui agissent sur le réseau.</li>
          <li><strong>Faire le lien avec E5.</strong> Sur mon projet Cisco, la segmentation est définie et vérifiée. Une étape suivante serait de rendre ce contrôle reproductible, puis d’évaluer ce qui peut être automatisé.</li>
          <li><strong>Conclure.</strong> L’autonomie déplace une partie du travail de la configuration vers la supervision, le choix des règles, la sécurité et le traitement des exceptions.</li>
        </ol>
      </details>

      <article class="content-card top-gap">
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
.veille-articles, .tracker-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 1.25rem;
}

.veille-articles h3 {
  margin-block: 0.75rem;
  font-size: 1.25rem;
}

.veille-articles .chips, .veille-articles details {
  margin-block: 0.75rem;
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

.veille-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.veille-filter select {
  max-width: 100%;
  padding: 0.55rem 0.75rem;
  border-radius: 0.5rem;
  font: inherit;
}
</style>
