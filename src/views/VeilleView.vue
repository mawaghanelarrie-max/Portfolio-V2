<script setup>
import { computed, ref, watch } from 'vue'
import feed from '../data/actualites.json'
import analyses from '../data/veille.json'

const category = ref('')
const sourceId = ref('')
const pageSize = 4
const limit = ref(pageSize)
const sources = new Map(feed.sources.map(source => [source.id, source]))
const categories = [...new Set(feed.articles.map(article => article.category))].sort((a, b) => a.localeCompare(b, 'fr'))
const automationArticle = feed.articles.find(article => article.category === 'Automatisation réseau')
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

const viewpoints = [
  {
    label: 'Veille technologique',
    question: 'Un contrôleur peut-il vérifier la segmentation du réseau ?',
    example: 'Dans mon projet Cisco, les VLAN séparent les usages. Pour évaluer un contrôleur, je partirais du plan de segmentation et je comparerais les communications attendues à celles observées après un changement.',
    project: 'Voir le projet Cisco', route: '/projets/infrastructure-reseau'
  },
  {
    label: 'Veille de sécurité',
    question: 'Un avis de sécurité concerne-t-il mon parc ?',
    example: 'Un avis du CERT-FR se lit avec l’inventaire du parc en main. Le produit, la version et le rôle du service permettent de décider si une mise à jour doit être testée, puis planifiée.',
    reference: 'Consulter les avis du CERT-FR', url: 'https://cert.cyber.gouv.fr/avis/'
  },
  {
    label: 'Veille juridique et réglementaire',
    question: 'Quelles traces garder quand une action est automatisée ?',
    example: 'Les journaux d’un partage de fichiers peuvent contenir des identifiants personnels. La fiche de la CNIL aide à choisir les événements utiles à un diagnostic, les personnes autorisées à les lire et la durée de conservation adaptée.',
    reference: 'Lire la fiche de la CNIL sur la journalisation', url: 'https://www.cnil.fr/fr/securite-tracer-les-operations'
  },
  {
    label: 'Veille métier',
    question: 'Que reste-t-il à décider quand un réseau sait se reconfigurer ?',
    example: 'Une équipe doit encore décrire le service attendu, choisir comment le mesurer et prévoir qui reprend la main en cas d’écart. Le RFC 9315 donne un vocabulaire pour expliquer ce pilotage par l’intention.',
    reference: 'Lire le RFC 9315 de l’IRTF', url: 'https://www.rfc-editor.org/rfc/rfc9315.html'
  }
]
</script>

<template>
  <header class="page-hero watch-hero">
    <div class="container" :class="{ 'watch-layout hero-layout': automationArticle }">
      <div>
        <p class="eyebrow">Veille technologique · BTS SIO SISR</p>
        <h1>Vers des réseaux autonomes</h1>
        <p class="lead">
          Quel avenir pour l’administration réseau quand un équipement peut détecter une anomalie,
          corriger sa configuration et vérifier le retour du service&nbsp;?
        </p>
      </div>
      <aside v-if="automationArticle" class="spotlight">
        <p class="subject">À lire sur l’automatisation</p>
        <h2><a :href="automationArticle.url">{{ automationArticle.title }}</a></h2>
        <p>{{ automationArticle.summary }}</p>
        <p v-if="automationArticle.response" class="response"><strong>{{ automationArticle.responseKind === 'source' ? 'Solution décrite' : 'Action SISR proposée' }}</strong> {{ automationArticle.response }}</p>
        <span class="metadata">
          {{ sources.get(automationArticle.sourceId)?.name }}
          · <time :datetime="automationArticle.publishedAt">{{ date.format(new Date(automationArticle.publishedAt)) }}</time>
        </span>
      </aside>
    </div>
  </header>

  <section class="section watch-section" aria-labelledby="feed-title">
    <div class="container watch-layout">
      <div class="feed">
        <h2 id="feed-title">Fil d’actualité</h2>
        <p class="intro">Les publications retenues par les trackers, de la plus récente à la plus ancienne.</p>
        <div class="filters">
          <label>Thème
            <select v-model="category">
              <option value="">Tous les thèmes</option>
              <option v-for="name in categories" :key="name" :value="name">{{ name }}</option>
            </select>
          </label>
          <label>Source
            <select v-model="sourceId">
              <option value="">Toutes les sources</option>
              <option v-for="source in feed.sources" :key="source.id" :value="source.id">{{ source.name }}</option>
            </select>
          </label>
        </div>
        <p class="count" role="status">
          {{ displayed.length }} sur {{ filtered.length }} {{ filtered.length === 1 ? 'publication' : 'publications' }}
        </p>

        <article v-for="article in displayed" :key="article.id" class="dispatch">
          <div class="metadata">
            <span class="subject">{{ article.category }}</span>
            <time :datetime="article.publishedAt">{{ date.format(new Date(article.publishedAt)) }}</time>
            <span>{{ sources.get(article.sourceId)?.name }}</span>
          </div>
          <h3><a :href="article.url">{{ article.title }}</a></h3>
          <p>{{ article.summary }}</p>
          <p v-if="article.response" class="response"><strong>{{ article.responseKind === 'source' ? 'Solution décrite' : 'Action SISR proposée' }}</strong> {{ article.response }}</p>
        </article>
        <div v-if="!filtered.length" class="empty">
          <p v-if="feed.articles.length">Aucune publication ne correspond à ces filtres.</p>
          <p v-else>Aucune publication collectée pour le moment.</p>
          <button v-if="category || sourceId" type="button" class="watch-button" @click="category = ''; sourceId = ''">
            Réinitialiser les filtres
          </button>
        </div>
        <button v-if="displayed.length < filtered.length" type="button" class="watch-button" @click="limit += pageSize">
          Afficher plus de publications
        </button>
      </div>

      <aside class="feed-note" aria-labelledby="collection-title">
        <h2 id="collection-title">La collecte</h2>
        <p v-if="feed.updatedAt" class="checked">
          Dernière collecte réussie
          <time :datetime="feed.updatedAt">{{ timestamp.format(new Date(feed.updatedAt)) }}</time>
          <small>Heure de Paris</small>
        </p>
        <p>Chaque jour, une tâche planifiée lit les flux RSS francophones des éditeurs et des institutions. Elle classe les publications par mots-clés, élimine les doublons et compose un résumé à partir du texte publié par la source.</p>
        <p>Le résumé explique ce qui s’est passé. Il est accompagné de la solution décrite dans la publication ou d’une action d’exploitation proposée pour le contexte SISR. Le titre mène à la source.</p>
        <details>
          <summary>Sources suivies ({{ feed.sources.length }})</summary>
          <ul class="source-list">
            <li v-for="source in feed.sources" :key="source.id">
              <a :href="source.url">{{ source.name }}</a>
              <span>{{ source.status === 'ok' ? 'Flux consulté' : 'Flux indisponible' }} · <time :datetime="source.checkedAt">{{ date.format(new Date(source.checkedAt)) }}</time></span>
              <a class="rss" :href="source.feedUrl" :aria-label="'Flux RSS de ' + source.name">Flux RSS</a>
            </li>
          </ul>
        </details>
      </aside>
    </div>
  </section>

  <section class="section watch-section dossier" aria-labelledby="angles-title">
    <div class="container">
      <p class="eyebrow">Analyse SISR</p>
      <h2 id="angles-title">Quatre angles de veille</h2>
      <p class="intro">Une même évolution du réseau soulève des questions techniques, de sécurité, de protection des données et de responsabilité.</p>
      <div class="viewpoints">
        <article v-for="viewpoint in viewpoints" :key="viewpoint.label" class="viewpoint">
          <p class="subject">{{ viewpoint.label }}</p>
          <h3>{{ viewpoint.question }}</h3>
          <p>{{ viewpoint.example }}</p>
          <RouterLink v-if="viewpoint.route" class="source-link" :to="viewpoint.route">{{ viewpoint.project }}</RouterLink>
          <a v-else class="source-link" :href="viewpoint.url">{{ viewpoint.reference }}</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section watch-section" aria-labelledby="analysis-title">
    <div class="container watch-layout">
      <div>
        <h2 id="analysis-title">Fiches de lecture</h2>
        <p class="intro">Ces analyses approfondissent les réseaux autonomes. Chaque fiche relie une publication à une décision d’administration et en précise les limites.</p>
        <details v-for="entry in analyses" :key="entry.url" class="reading">
          <summary>
            <span class="metadata"><time :datetime="entry.date">{{ date.format(new Date(entry.date)) }}</time> · {{ entry.source }} · {{ entry.type }}</span>
            <span class="reading-title">{{ entry.title }}</span>
          </summary>
          <div class="reading-body">
            <p class="subject">{{ entry.axis }}</p>
            <p>{{ entry.summary }}</p>
            <p><strong>En exploitation.</strong> {{ entry.impact }}</p>
            <p><strong>Limite.</strong> {{ entry.limit }}</p>
            <p><strong>Pour l’oral.</strong> {{ entry.oral }}</p>
            <a class="source-link" :href="entry.url">Consulter la publication de {{ entry.source }}</a>
          </div>
        </details>
      </div>
      <aside class="connections">
        <h2>Du sujet au terrain</h2>
        <p>Sur le <RouterLink to="/projets/serveur-nas">projet NAS</RouterLink>, une alerte sur l’espace libre pourrait donner le signal d’une intervention. Pour fermer la boucle, il faudrait mesurer l’espace récupéré et signaler tout échec.</p>
        <p>Sur <RouterLink to="/projets/infrastructure-proxmox">Proxmox</RouterLink>, un contrôle de disponibilité gagnerait à distinguer l’hôte, la machine virtuelle et le service rendu à l’utilisateur.</p>
        <h3>Pour le BTS</h3>
        <p>À l’oral, je peux partir d’un article daté, retrouver la publication d’origine, expliquer ce que je testerais dans mon projet et préciser ce qui demanderait une validation humaine.</p>
        <a class="source-link" href="https://www.francecompetences.fr/recherche/rncp/40792/">Compétence « Organiser son développement professionnel »</a>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.watch-hero .lead { max-width: 62ch; }
.watch-section { padding-block: clamp(2.5rem, 5vw, 4.75rem); }
.watch-section h2 { font-size: clamp(1.9rem, 3.6vw, 2.9rem); line-height: 1.12; letter-spacing: -.04em; margin: 0 0 .7rem; }
.watch-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(245px, .42fr); gap: clamp(1.75rem, 6vw, 5rem); align-items: start; }
.hero-layout { align-items: center; }
.spotlight { border-left: 2px solid #995465; padding-left: 1.3rem; }
.spotlight .subject { margin: 0 0 .6rem; }
.spotlight h2 { font-size: 1.3rem; margin: 0; line-height: 1.25; }
.spotlight h2 a { color: var(--text); }
.intro, .dispatch p, .viewpoint p, .reading-body p, aside p { line-height: 1.65; }
.intro { max-width: 66ch; margin-bottom: 1.7rem; color: var(--muted); }
.filters { display: flex; flex-wrap: wrap; gap: .75rem; }
.filters label { display: grid; flex: 1 1 10rem; min-width: 0; gap: .4rem; font-size: .9rem; font-weight: 650; }
.filters select, .watch-button { min-height: 44px; padding: .55rem .8rem; border: 1px solid #6b515b; border-radius: .45rem; background: var(--panel); color: var(--text); font: inherit; }
.filters select { width: 100%; color-scheme: dark; }
.watch-button { cursor: pointer; margin-top: 1rem; }
.watch-button:hover { border-color: var(--blue-2); }
.count, .metadata, .source-list span { color: var(--muted); font-size: .86rem; }
.count { margin: .85rem 0 .75rem; }
.dispatch { padding-block: 1.7rem; border-top: 1px solid var(--line); }
.dispatch h3, .viewpoint h3 { margin: .65rem 0; line-height: 1.3; letter-spacing: -.02em; }
.dispatch h3 { font-size: clamp(1.3rem, 2.5vw, 1.65rem); }
.dispatch p, .viewpoint p, .reading-body p, aside p { margin: .65rem 0 1rem; }
.dispatch h3 a { text-decoration: underline; text-decoration-color: #785965; text-decoration-thickness: 1px; text-underline-offset: .18em; color: var(--text); }
.dispatch h3 a:hover, .source-link:hover, aside a:hover { color: var(--blue-2); text-decoration: underline; }
.metadata { display: flex; align-items: baseline; flex-wrap: wrap; gap: .35rem .8rem; }
.subject { color: var(--blue-2); font-size: .9rem; font-weight: 700; }
.response { padding-left: .85rem; border-left: 2px solid #8a485a; color: var(--muted); }
.response strong { display: block; color: var(--blue); font-size: .94rem; }
.source-link, aside a { color: var(--blue-2); font-weight: 650; text-decoration: underline; text-underline-offset: .2em; }
.feed-note { background: linear-gradient(165deg, #32151f, var(--panel) 70%); padding: clamp(1.2rem, 2.5vw, 2rem); border: 1px solid var(--line); border-top: 3px solid #995465; border-radius: .7rem; }
.feed-note h2, .connections h2 { font-size: 1.55rem; }
.feed-note .checked { color: var(--muted); margin: 1.2rem 0; }
.checked time, .checked small { display: block; }
.checked time { font-weight: 700; color: var(--text); }
.feed-note details { padding-top: .9rem; border-top: 1px solid var(--line); }
summary { cursor: pointer; font-weight: 650; }
.source-list { list-style: none; padding: 0; margin-bottom: 0; }
.source-list li + li { margin-top: .8rem; }
.source-list span { display: block; }
.source-list .rss { font-size: .86rem; }
.empty { padding: 1rem 0; }
.empty .watch-button { margin: 0; }
.dossier { border-block: 1px solid var(--line); background: var(--panel); }
.viewpoints { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem 3rem; }
.viewpoint { border-top: 1px solid var(--line); padding-block: .75rem; }
.viewpoint h3 { font-size: 1.28rem; max-width: 38ch; }
.reading { border-top: 1px solid var(--line); }
.reading:last-child { border-bottom: 1px solid var(--line); }
.reading summary { padding: 1rem 1.75rem 1rem 0; position: relative; list-style: none; }
.reading summary::-webkit-details-marker { display: none; }
.reading summary::after { content: ''; position: absolute; right: .3rem; top: 1.35rem; width: .55rem; height: .55rem; border: solid var(--blue-2); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }
.reading[open] summary::after { transform: rotate(225deg); }
.reading summary .metadata { display: block; font-weight: 500; }
.reading-title { display: block; margin-top: .3rem; font-size: 1.1rem; }
.reading-body { padding: 0 0 1.3rem; }
.connections { border-left: 2px solid #995465; padding-left: 1.3rem; }
.connections h3 { margin: 1.5rem 0 .5rem; }
@media (max-width: 760px) {
  .watch-layout, .viewpoints { grid-template-columns: minmax(0, 1fr); }
}
</style>
