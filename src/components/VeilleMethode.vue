<script setup>
import feed from '../data/actualites.json'
import { projects, reportHref } from '../data/projects'

const rapportCisco = reportHref(projects.find(project => project.slug === 'infrastructure-reseau'))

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

      <section id="carnet-de-veille" class="top-gap" tabindex="-1" aria-labelledby="titre-carnet">
        <h3 id="titre-carnet">Mon carnet de veille</h3>
        <ol class="carnet-entrees">
          <li>
            <time datetime="2026-12-03">3 décembre 2026</time>
            <div>
              <h4>TeraFlowSDN rejoint ma sélection</h4>
              <p>Je retiens l’annonce du 19 novembre pour l’axe SDN. Attribuer un rôle à un nouveau
                commutateur suffit à déclencher sa configuration. Cela m’amène à préciser le rôle
                attendu de chaque port dans ma maquette Cisco. Le pilote validé par l’ETSI utilise
                MikroTik RouterOS. Avant de transposer cet exemple, il faut vérifier la compatibilité
                avec le matériel du TP.</p>
              <div class="method-links">
                <a class="text-link" href="https://tfs.etsi.org/news/release-8/">Annonce de l’ETSI</a>
                <a class="text-link" href="https://github.com/mawaghanelarrie-max/Portfolio-V2/commit/5d9bcc23c356d54096e619757c28f50229262e07">Trace de l’ajout de la fiche</a>
              </div>
            </div>
          </li>
          <li>
            <time datetime="2026-12-04">4 décembre 2026</time>
            <div>
              <h4>Meraki retenu pour la détection des changements</h4>
              <p>Dans son article du 10 septembre, Cisco montre comment le tableau de bord peut
                envoyer une notification à l’outil de supervision dès qu’une configuration change.
                Je retiens ce mécanisme pour la première étape de la boucle. Une fois l’événement reçu,
                il faut encore vérifier son effet sur le service avant de décider d’une correction.</p>
              <div class="method-links">
                <a class="text-link" href="https://gblogs.cisco.com/fr/reseaux/push-api-meraki/">Lire l’exemple de Cisco France</a>
                <a class="text-link" href="https://github.com/mawaghanelarrie-max/Portfolio-V2/blob/d90e3c8/src/data/actualites.json">Retrouver les notices Cisco et Arcep collectées le 3 décembre</a>
              </div>
            </div>
          </li>
          <li>
            <time datetime="2026-12-04">4 décembre 2026</time>
            <div>
              <h4>Tarifs de la fibre écartés du dossier thématique</h4>
              <p>Le communiqué de l’Arcep du 15 octobre chiffre l’entretien des réseaux publics en
                fibre. Il peut m’aider à préparer un budget de raccordement. Je le laisse dans le fil SISR
                général, car ma question porte sur la manière dont un réseau détecte un incident et agit.</p>
              <a class="text-link" href="https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/fibre-optique-151026.html">Consulter le communiqué de l’Arcep</a>
            </div>
          </li>
        </ol>
        <article class="carnet-test content-card" aria-labelledby="titre-test-cisco">
          <h4 id="titre-test-cisco">Du principe au TP Cisco : vérifier le trunk</h4>
          <p>Un trunk permet à plusieurs VLAN de partager une liaison. Avant d’automatiser sa
            configuration, il faut savoir reconnaître l’état attendu. Le TP de groupe fournit un
            point de comparaison sur le port <code>Fa0/24</code> du commutateur.</p>
          <p><strong>Résultat attendu.</strong> Le port fonctionne en mode trunk avec l’encapsulation
            802.1Q. Le contrôle prévu est <code>show interfaces f0/24 trunk</code>.</p>
          <p><strong>Résultat consigné dans le TP.</strong> Le tableau de bilan indique que le trunk
            est actif pour les VLAN 1, 2 et 3. <a class="text-link" :href="rapportCisco + '#page=14'"
              type="application/pdf">Voir les tableaux de test et de bilan dans le PDF, page 14</a>.</p>
          <p><strong>Prochain essai de la veille.</strong> Sur un port de poste, je relèverais le VLAN
            et l’accès au partage de fichiers avant et après correction. Je vérifierais aussi depuis
            ce poste que le réseau d’administration reste isolé.</p>
        </article>
      </section>
    </div>
  </section>
</template>

<style scoped>
#carnet-de-veille { scroll-margin-top: calc(var(--header-offset, 4.75rem) + var(--veille-tabs-space, 3.9rem)); }
#titre-carnet { font-size: clamp(1.7rem, 3vw, 2.2rem); }
.carnet-entrees { margin: 0; padding: 0; list-style: none; }
.carnet-entrees li {
  display: grid;
  grid-template-columns: minmax(0, 10.5rem) minmax(0, 72ch);
  gap: .35rem 1.5rem;
  padding-block: 1.1rem;
  border-top: 1px solid var(--line);
}
.carnet-entrees time { color: var(--red-light); font-weight: 600; }
#carnet-de-veille h4 { margin: 0 0 .45rem; color: var(--text); font: 700 1.3rem/1.2 var(--heading); }
#carnet-de-veille p { max-width: 72ch; color: var(--muted); line-height: 1.6; margin-bottom: .6rem; }
.carnet-test { max-width: 78ch; margin-top: 1rem; }
.carnet-test strong { color: var(--text); }
@media (max-width: 650px) {
  .carnet-entrees li { grid-template-columns: minmax(0, 1fr); }
}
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
