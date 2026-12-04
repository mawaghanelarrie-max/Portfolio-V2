<script setup>
import feed from '../data/actualites.json'

const sourceFocus = {
  cisco: 'Réseaux d’entreprise et équipements',
  cloudflare: 'Services Internet, sécurité et supervision',
  ovhcloud: 'Cloud, stockage et virtualisation',
  'cert-fr': 'Avis de sécurité et correctifs',
  arcep: 'Réseaux fixes et mobiles en France',
}
</script>

<template>
  <section id="methode" class="section" tabindex="-1" aria-labelledby="titre-methode">
    <div class="container">
      <header class="section-heading">
        <h2 id="titre-methode">Ma méthode de veille</h2>
        <p>Pour comprendre ce que les réseaux autonomes changent dans le métier d’administrateur,
          je m’appuie sur huit fiches de fond. J’y examine l’apport et les limites de chaque technologie.
          En complément, le fil automatique me permet de suivre les nouvelles publications utiles en SISR.</p>
      </header>

      <div class="method-layout">
        <div class="method-process">
          <h3>Méthode Pull</h3>
          <p>J’ai choisi cinq sources. Chacune propose un flux RSS, une liste de publications avec un
            titre, une date et un lien. C’est le script Python de mon portfolio qui interroge ces flux.
            J’ai programmé son exécution quotidienne dans GitHub Actions à 5 h 23 UTC. À Paris, cela
            correspond à 6 h 23 en hiver et à 7 h 23 en été.</p>

          <h3>De la publication à la notice</h3>
          <p>Le collecteur repère les thèmes dans le titre et le descriptif, par exemple la supervision,
            le SD-WAN ou la sauvegarde. Il regroupe les doublons par URL, conserve jusqu’à cinq
            publications par source sur les 180 derniers jours et affiche les plus récentes en premier.</p>
          <p>Pour résumer l’événement, le script cherche une phrase factuelle dans le descriptif ou
            le texte fourni par le flux. Chaque notice renvoie à l’article d’origine. Si l’éditeur décrit une solution,
            elle est attribuée à la source. Pour un avis du CERT-FR, le collecteur peut aussi lire sa
            rubrique « Solutions ». À défaut de mesure documentée, une action SISR est proposée,
            comme comparer les versions de son parc à celles concernées par l’avis.</p>

          <h3>La mise à jour du portfolio</h3>
          <p>GitHub Actions reprend l’édition déjà publiée, y intègre les nouveautés et reconstruit
            le site statique sur GitHub Pages. Si un flux est indisponible, ses dernières notices
            restent consultables et son état apparaît dans le fil. Les notices relues de la première
            édition sont réutilisées tant que le titre et le descriptif correspondent à la version relue.</p>
          <p>Je retrouve les nouveautés, leur source et l’heure de la dernière collecte directement
            dans le <RouterLink class="text-link" :to="{ hash: '#fil-automatique' }">fil d’actualité du portfolio</RouterLink>.</p>
          <div class="method-links">
            <a class="text-link" href="https://github.com/mawaghanelarrie-max/Portfolio-V2/blob/main/scripts/collect_veille.py">Consulter le collecteur</a>
            <a class="text-link" href="https://github.com/mawaghanelarrie-max/Portfolio-V2/blob/main/.github/workflows/pages.yml">Voir la planification et la publication</a>
          </div>
        </div>

        <aside class="method-sources" aria-labelledby="titre-sources-methode">
          <h3 id="titre-sources-methode">Les flux RSS suivis</h3>
          <ul>
            <li v-for="source in feed.sources" :key="source.id">
              <a class="text-link" :href="source.feedUrl">{{ source.name }}</a>
              <span v-if="sourceFocus[source.id]">{{ sourceFocus[source.id] }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.method-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(15rem, .8fr);
  gap: clamp(1.5rem, 5vw, 4.5rem);
  align-items: start;
}
.method-layout h3 { margin: 0 0 .45rem; font-size: 1.4rem; }
.method-process p { max-width: 72ch; margin: 0 0 .85rem; color: var(--muted); line-height: 1.6; }
.method-process p + h3 { margin-top: 1.5rem; }
.method-links { display: flex; flex-wrap: wrap; gap: .55rem 1.3rem; }
.method-sources {
  padding: clamp(1.15rem, 2.5vw, 1.8rem);
  border: 1px solid var(--line);
  border-top: 3px solid var(--red);
  border-radius: .65rem;
  background: var(--panel);
}
.method-sources ul { list-style: none; padding: 0; margin: .75rem 0 0; }
.method-sources li { padding: .65rem 0; }
.method-sources li + li { border-top: 1px solid var(--line); }
.method-sources li:last-child { padding-bottom: 0; }
.method-sources span { display: block; margin-top: .18rem; color: var(--muted); line-height: 1.4; }
@media (max-width: 760px) {
  .method-layout { grid-template-columns: minmax(0, 1fr); }
}
</style>
