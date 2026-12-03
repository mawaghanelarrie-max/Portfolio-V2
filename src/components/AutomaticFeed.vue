<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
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

const longSummaries = reactive(new Set())
let summaryObserver
const vMeasureSummary = {
  mounted(element) {
    if (typeof ResizeObserver === 'undefined') return
    summaryObserver ??= new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        const lineHeight = parseFloat(getComputedStyle(target).lineHeight)
        const id = target.dataset.article
        if (contentRect.height > 10 * lineHeight + 1) longSummaries.add(id)
        else longSummaries.delete(id)
      }
    })
    summaryObserver.observe(element)
  },
  unmounted(element) {
    summaryObserver?.unobserve(element)
    longSummaries.delete(element.dataset.article)
  },
}
onBeforeUnmount(() => summaryObserver?.disconnect())

const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' })
const timestamp = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Paris'
})
</script>

<template>
  <section id="fil-automatique" class="section soft" tabindex="-1" aria-labelledby="feed-title">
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
      <p class="article-meta feed-count" role="status">
        {{ displayed.length }} sur {{ filtered.length }} {{ filtered.length === 1 ? 'publication' : 'publications' }}
      </p>
      <div class="feed-list">
        <article v-for="article in displayed" :key="article.id" class="feed-entry">
          <header class="feed-heading">
            <div class="feed-meta">
              <time :datetime="article.publishedAt">{{ date.format(new Date(article.publishedAt)) }}</time>
              <span aria-hidden="true">·</span>
              <span class="feed-publisher">{{ sources.get(article.sourceId)?.name }}</span>
            </div>
            <h3>{{ article.title }}</h3>
            <span class="feed-category">{{ article.category }}</span>
          </header>
          <div class="feed-copy">
            <div class="summary-group">
              <div class="summary-preview" :class="{ shortened: longSummaries.has(article.id) }"
                   :aria-hidden="longSummaries.has(article.id) ? 'true' : undefined">
                <p v-measure-summary :data-article="article.id">{{ article.summary }}</p>
              </div>
              <details v-if="longSummaries.has(article.id)" class="full-summary">
                <summary>Résumé intégral</summary>
                <p>{{ article.summary }}</p>
              </details>
            </div>
            <details v-if="article.response" class="feed-response" open>
              <summary>{{ article.responseKind === 'source' ? 'Solution décrite.' : 'Action SISR proposée.' }}</summary>
              <p>{{ article.response }}</p>
            </details>
            <a class="source-link" :href="article.url" target="_blank" rel="noopener noreferrer">Lire la publication de {{ sources.get(article.sourceId)?.name }}</a>
          </div>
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
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 1rem 1.4rem;
}
.filters label {
  display: grid;
  gap: .4rem;
  min-width: 0;
  color: var(--text);
  font-weight: 650;
}
.filters select {
  width: 100%;
  max-width: 100%;
  padding: .55rem .75rem;
  border: 1px solid var(--line);
  border-radius: .45rem;
  background-color: var(--panel);
  color: var(--text);
  font: inherit;
}
.feed-count { margin: 1.05rem 0 .65rem; }
.feed-list { display: grid; gap: .95rem; }
.feed-entry {
  display: grid;
  grid-template-columns: minmax(0, .86fr) minmax(0, 1.25fr);
  gap: clamp(1.2rem, 3vw, 2.5rem);
  padding: clamp(1.2rem, 2.8vw, 2rem);
  border: 1px solid var(--line);
  border-inline-start: 3px solid var(--red);
  border-radius: .7rem;
  background: linear-gradient(115deg, var(--panel-2), var(--panel) 60%);
  color: var(--text);
  overflow-wrap: anywhere;
}
.feed-heading { min-width: 0; }
.feed-meta {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: .1rem .5rem;
  font-size: .9rem;
  line-height: 1.4;
  color: var(--muted);
}
.feed-publisher { color: var(--blue-2); font-weight: 650; }
.feed-heading h3 {
  margin: .65rem 0 .8rem;
  font-size: clamp(1.28rem, 2.1vw, 1.75rem);
  line-height: 1.15;
  text-wrap: pretty;
}
.feed-category { color: var(--muted); font-size: .88rem; }
.feed-copy {
  min-width: 0;
  border-inline-start: 1px solid var(--line);
  padding-inline-start: clamp(1.2rem, 3vw, 2.5rem);
}
.feed-copy p { margin: 0; font-size: 1rem; line-height: 1.55; }
.summary-group { position: relative; }
.summary-preview { font-size: 1rem; line-height: 1.55; }
.summary-preview.shortened { max-height: 15.5rem; max-block-size: 10lh; overflow: hidden; }
/* Keep the unclamped paragraph at its natural width for line measurement. */
.summary-group:has(.full-summary[open]) .summary-preview {
  position: absolute;
  inset-inline: 0;
  visibility: hidden;
}
.full-summary { margin-block: .5rem; }
.full-summary summary { color: var(--blue-2); }
.full-summary p, .feed-response p { margin-top: .35rem; }
.feed-response {
  margin-block: .85rem;
  padding-inline-start: .8rem;
  border-inline-start: 2px solid var(--red-light, var(--red));
}
.feed-copy summary { width: fit-content; cursor: pointer; font-weight: 700; }
.feed-response p { color: var(--muted); }
.source-link, .feed-sources a { color: var(--blue-2); text-decoration: underline; text-underline-offset: .17em; }
.source-link { display: inline-block; margin-top: .25rem; font-weight: 650; }
.more, .feed-sources { margin-top: 1.5rem; }
.feed-sources summary, button { cursor: pointer; }
.feed-sources li { margin-block: .4rem; }
@media (max-width: 700px) {
  .feed-entry { grid-template-columns: minmax(0, 1fr); gap: .95rem; }
  .feed-copy { border-inline-start: 0; border-top: 1px solid var(--line); padding: .95rem 0 0; }
  .feed-heading h3 { margin-block: .5rem; }
}
@media (max-width: 480px) {
  .filters { display: grid; gap: .65rem; }
}
</style>
