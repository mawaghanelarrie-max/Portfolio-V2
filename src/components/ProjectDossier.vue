<script setup>
import { reportHref, ficheHref } from '../data/projects'

defineProps({ project: { type: Object, required: true } })

function printReport() {
  window.print()
}
</script>

<template>
  <header class="page-hero dossier-hero">
    <div class="container">
      <RouterLink class="case-link" to="/projets">Toutes les réalisations</RouterLink>
      <p class="eyebrow">{{ project.category }}</p>
      <h1>{{ project.title }}</h1>
      <p class="lead">{{ project.summary }}</p>
      <p v-if="project.documentNote" class="document-note">{{ project.documentNote }}</p>
      <div class="report-actions">
        <a class="btn primary report-link" :href="reportHref(project)" type="application/pdf">
          {{ project.reportLabel || 'Découvrir le compte rendu PDF' }}
        </a>
        <a v-if="project.ficheUrl" class="btn secondary report-link" :href="ficheHref(project)" type="application/pdf">
          {{ project.ficheLabel || 'Fiche descriptive PDF' }}
        </a>
      </div>
    </div>
  </header>

  <div class="container dossier-layout">
    <aside class="dossier-side">
      <h2>Environnement</h2>
      <ul class="case-tags">
        <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
      </ul>
      <button class="print-case" type="button" @click="printReport">Imprimer la fiche</button>
    </aside>
    <article class="dossier-content">
      <section>
        <h2>Besoin initial</h2>
        <p>{{ project.context }}</p>
      </section>
      <section v-if="project.contribution">
        <h2>Ma contribution</h2>
        <p>{{ project.contribution }}</p>
      </section>
      <section v-if="project.architecture?.length">
        <h2>Architecture</h2>
        <figure v-if="project.diagram" class="topology">
          <figcaption>Schéma logique reconstitué d’après le compte rendu</figcaption>
          <div class="topology-node">{{ project.diagram.origin }}</div>
          <div class="topology-link">{{ project.diagram.link }}</div>
          <div class="topology-node">{{ project.diagram.junction }}</div>
          <ul class="topology-branches">
            <li v-for="[name, detail] in project.diagram.branches" :key="detail + name">
              <strong>{{ name }}</strong>
              <span>{{ detail }}</span>
            </li>
          </ul>
          <p v-if="project.diagram.pending" class="topology-pending">{{ project.diagram.pending }}</p>
        </figure>
        <dl>
          <div v-for="[title, detail] in project.architecture" :key="title">
            <dt>{{ title }}</dt>
            <dd>{{ detail }}</dd>
          </div>
        </dl>
      </section>
      <section>
        <h2>Réalisation</h2>
        <ol>
          <li v-for="step in project.implementation" :key="step">{{ step }}</li>
        </ol>
      </section>
      <section v-if="project.observation">
        <h2>{{ project.observationTitle }}</h2>
        <p>{{ project.observation }}</p>
        <a v-if="project.reference" class="case-link" :href="project.reference.url">{{ project.reference.label }}</a>
      </section>
      <section>
        <h2>Tests et résultats</h2>
        <dl>
          <div v-for="[title, detail] in project.checks" :key="title">
            <dt>{{ title }}</dt>
            <dd>{{ detail }}</dd>
          </div>
        </dl>
      </section>
      <section class="dossier-e5">
        <p class="eyebrow">Épreuve {{ project.exam || 'E5' }}</p>
        <h2>{{ project.documentNote ? 'Lien avec les compétences ' + (project.exam || 'E5') : 'Compétences mobilisées' }}</h2>
        <dl>
          <div v-for="[title, detail] in (project.skills || project.e5)" :key="title">
            <dt>{{ title }}</dt>
            <dd>{{ detail }}</dd>
          </div>
        </dl>
        <h3>Éléments de preuve et compléments</h3>
        <p>{{ project.evidence }}</p>
        <RouterLink class="case-link" to="/projets">Retour aux projets</RouterLink>
      </section>
    </article>
  </div>
</template>

<style scoped>
.dossier-hero h1 { max-width: 20ch; }
.document-note { max-width: 68ch; margin: 1rem 0 0; color: var(--muted); line-height: 1.55; }
.report-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.25rem; }
.dossier-hero .eyebrow { margin-top: 2rem; }
.case-link, .print-case { color: var(--blue-2, #a5dbf5); font-weight: 650; }
.case-link { text-decoration: underline; text-underline-offset: .25em; }
.dossier-layout { display: grid; grid-template-columns: minmax(12rem, 1fr) minmax(0, 3fr); gap: clamp(2rem, 6vw, 6rem); padding-block: 3.5rem 5rem; }
.dossier-side h2, .dossier-content h3 { font-size: 1.1rem; margin: 0 0 .75rem; }
.case-tags { display: flex; flex-wrap: wrap; gap: .45rem; list-style: none; padding: 0; margin: 0 0 1.6rem; }
.case-tags li { padding: .3rem .6rem; border: 1px solid var(--line); border-radius: .35rem; font-size: .875rem; }
.print-case { border: 1px solid var(--line); border-radius: .45rem; background: transparent; padding: .6rem .9rem; cursor: pointer; }
.print-case:hover { border-color: currentColor; }
.dossier-content section { border-top: 1px solid var(--line); padding-block: 1.6rem; }
.dossier-content section:first-child { padding-top: 0; border-top: 0; }
.dossier-content h2 { font-size: clamp(1.45rem, 3vw, 2rem); margin: 0 0 1rem; line-height: 1.18; }
.dossier-content dl, .dossier-content ol, .dossier-content p, .dossier-content dd { margin: 0; }
.dossier-content p, .dossier-content dd, .dossier-content li { color: var(--muted); line-height: 1.7; }
.dossier-content dl > div + div, .dossier-content li + li { margin-top: .75rem; }
.dossier-content dt { font-weight: 700; }
.dossier-content ol { padding-left: 1.4rem; }
.dossier-content li::marker { color: var(--blue-2, #a5dbf5); font-weight: 700; }
.topology { margin: 0 0 1.65rem; padding: 1.15rem; background: var(--panel); border: 1px solid var(--line); border-radius: .55rem; }
.topology figcaption { margin-bottom: 1rem; color: var(--muted); font-size: .9rem; }
.topology-node, .topology-branches li { padding: .55rem .8rem; border: 1px solid var(--line); border-radius: .35rem; }
.topology-node { width: fit-content; max-width: 100%; font-weight: 700; color: var(--text); }
.topology-link { border-left: 2px solid currentColor; margin-left: .95rem; padding: .2rem .65rem; color: var(--blue-2, #a5dbf5); font-size: .875rem; }
.topology-branches { margin: 0 0 0 .95rem; padding: .5rem 0 0 1rem; list-style: none; position: relative; }
.topology-branches li { position: relative; line-height: 1.4; }
.topology-branches li::before { content: ''; position: absolute; left: calc(-1rem - 1px); top: calc(-.5rem - 2px); width: 1rem; height: calc(50% + .5rem + 2px); border-left: 2px solid currentColor; border-bottom: 2px solid currentColor; color: var(--blue-2, #a5dbf5); }
.topology-branches li:not(:last-child)::after { content: ''; position: absolute; left: calc(-1rem - 1px); top: 50%; height: calc(50% + 2px); border-left: 2px solid var(--blue-2, #a5dbf5); }
.topology .topology-branches li + li { margin-top: .5rem; }
.topology-branches strong { display: block; color: var(--text); }
.topology .topology-pending { margin-top: 1rem; padding: .65rem .85rem; border: 1px dashed currentColor; font-size: .95rem; }
.dossier-e5 .eyebrow { margin: 0 0 .45rem; color: var(--blue-2, #a5dbf5); }
.dossier-e5 h3 { margin-top: 1.6rem; }
.dossier-e5 .case-link { display: inline-block; margin-top: 1.25rem; }
@media (max-width: 740px) {
  .dossier-layout { grid-template-columns: 1fr; gap: 2rem; padding-block: 2rem 3rem; }
}
@media print {
  :global(body), .dossier-hero, .dossier-layout { color: #141414 !important; background: white !important; }
  :global(.navbar), :global(footer), .case-link, .print-case, .report-link { display: none !important; }
  .dossier-hero, .dossier-layout { padding: .5rem 0 !important; }
  .dossier-hero .eyebrow { margin-top: 0; }
  .dossier-hero h1 { font-size: 2rem; }
  .dossier-layout { display: block; }
  .dossier-content section { padding-block: .75rem; }
  .dossier-hero :is(p,h1), .dossier-layout :is(p,dd,li,dt,h2,h3) { color: black !important; }
  .dossier-content h2, .dossier-content h3, .dossier-content dt { break-after: avoid; }
  .dossier-content dl > div { break-inside: avoid; }
  .topology { break-inside: avoid; background: white; }
  .topology figcaption, .topology-node, .topology-link, .topology-branches strong { color: black; }
  .topology, .topology-node, .topology-branches li { border-color: #777; }
  .topology-branches li::before, .topology-branches li::after { color: #333; border-color: #333; }
}
</style>
