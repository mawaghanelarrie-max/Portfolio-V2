<script setup>
import { computed, ref, watch } from 'vue'
import feed from '../data/actualites.json'

const category = ref('')
const sourceId = ref('')
const pageSize = 4
const limit = ref(pageSize)
const sources = new Map(feed.sources.map(source => [source.id, source]))
const categories = [...new Set(feed.articles.map(article => article.category))]
  .sort((a, b) => a.localeCompare(b, 'fr'))
const filtered = computed(() => feed.articles.filter(article =>
  (!category.value || article.category === category.value) &&
  (!sourceId.value || article.sourceId === sourceId.value)
))
const displayed = computed(() => filtered.value.slice(0, limit.value))
watch([category, sourceId], () => { limit.value = pageSize })

const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' })
const timestamp = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Paris'
})
</script>

<template>
  <section id="fil-automatique" class="section soft" aria-labelledby="feed-title">
    <div class="container">
      <div class="section-heading">
        <h2 id="feed-title">Fil d’actualité automatique</h2>
        <p>Les dernières publications recueillies par les flux RSS, avec leur résumé et la réponse décrite par la source ou une action proposée pour l’administrateur.</p>
        <p v-if="feed.updatedAt" class="article-meta">
          Dernière collecte réussie le
          <time :datetime="feed.updatedAt">{{ timestamp.format(new Date(feed.updatedAt)) }}</time>
          (heure de Paris).
        </p>
      </div>

      <div class="filters">
        <label>Thème du flux
          <select v-model="category">
            <option value="">Tous les thèmes</option>
            <option v-for="name in categories" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
        <label>Source du flux
          <select v-model="sourceId">
            <option value="">Toutes les sources</option>
            <option v-for="source in feed.sources" :key="source.id" :value="source.id">{{ source.name }}</option>
          </select>
        </label>
      </div>
      <p class="article-meta" role="status">
        {{ displayed.length }} sur {{ filtered.length }} {{ filtered.length === 1 ? 'publication' : 'publications' }}
      </p>
      <div class="feed-grid">
        <article v-for="article in displayed" :key="article.id" class="project-card">
          <div class="article-meta">
            <time :datetime="article.publishedAt">{{ date.format(new Date(article.publishedAt)) }}</time>
            · {{ sources.get(article.sourceId)?.name }}
          </div>
          <div class="chips"><span>{{ article.category }}</span></div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.summary }}</p>
          <p v-if="article.response">
            <strong>{{ article.responseKind === 'source' ? 'Solution décrite.' : 'Action SISR proposée.' }}</strong>
            {{ article.response }}
          </p>
          <a :href="article.url" target="_blank" rel="noopener noreferrer">Lire la publication de {{ sources.get(article.sourceId)?.name }}</a>
        </article>
      </div>
      <div v-if="!filtered.length">
        <p>{{ feed.articles.length ? 'Aucune publication ne correspond à ces filtres.' : 'Aucune publication collectée pour le moment.' }}</p>
        <button v-if="category || sourceId" type="button" class="btn secondary" @click="category = ''; sourceId = ''">
          Réinitialiser les filtres
        </button>
      </div>
      <button v-if="displayed.length < filtered.length" type="button" class="btn secondary more" @click="limit += pageSize">
        Afficher plus de publications
      </button>
      <details class="content-card feed-sources">
        <summary><strong>Sources de la collecte automatique ({{ feed.sources.length }})</strong></summary>
        <ul>
          <li v-for="source in feed.sources" :key="source.id">
            <a :href="source.feedUrl" target="_blank" rel="noopener noreferrer">Flux RSS de {{ source.name }}</a>
            · {{ source.status === 'ok' ? 'consulté' : 'indisponible' }} le
            <time :datetime="source.checkedAt">{{ date.format(new Date(source.checkedAt)) }}</time>
          </li>
        </ul>
      </details>
    </div>
  </section>
</template>

<style scoped>
.feed-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 1.25rem;
}
.filters, .filters label {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .75rem;
}
.filters { margin-bottom: .75rem; }
.filters select {
  max-width: 100%;
  padding: .55rem .75rem;
  border-radius: .5rem;
  font: inherit;
}
.feed-grid h3 { margin-block: .75rem; font-size: 1.25rem; }
.feed-grid .chips { margin-top: .75rem; }
.more, .feed-sources { margin-top: 1.5rem; }
.feed-sources summary, button { cursor: pointer; }
.feed-sources li { margin-block: .4rem; }
.feed-sources a { color: var(--blue-2); text-decoration: underline; }
</style>
