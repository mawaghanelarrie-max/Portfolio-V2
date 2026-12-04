<script setup>
import articles from '../data/veille.json'
import { axesVeille } from '../data/axesVeille'

const emit = defineEmits(['ouvrir-fiche'])

const axes = axesVeille.map(axe => ({ ...axe, fiches: articles.filter(article => article.axis === axe.titre) }))
</script>

<template>
  <section id="axes-de-veille" class="axes section" tabindex="-1" aria-labelledby="titre-axes-de-veille">
    <div class="container">
      <div class="section-heading">
        <h2 id="titre-axes-de-veille">Les axes de ma veille</h2>
      </div>
      <details v-for="(axe, index) in axes" :key="axe.titre" class="axe" :open="index === 0">
        <summary>
          <h3>{{ axe.titre }}</h3>
          <span>{{ axe.mecanisme }}</span>
        </summary>
        <div class="axe-detail">
          <dl>
            <div><dt>Exemple</dt><dd>{{ axe.exemple }}</dd></div>
            <div><dt>Mon rôle d’administrateur</dt><dd>{{ axe.controle }}</dd></div>
          </dl>
          <p><a :href="axe.url" target="_blank" rel="noopener noreferrer">{{ axe.reference }}</a></p>
          <ul class="axe-fiches">
            <li v-for="fiche in axe.fiches" :key="fiche.url">
              <button type="button" @click="emit('ouvrir-fiche', fiche)">Lire la fiche « {{ fiche.title }} »</button>
            </li>
          </ul>
        </div>
      </details>
    </div>
  </section>
</template>

<style scoped>
.axes { color: var(--text); }
.axes .section-heading { margin-bottom: 1.1rem; }
.axe { border-top: 1px solid var(--line); }
.axe:last-child { border-bottom: 1px solid var(--line); }
.axe summary {
  position: relative;
  display: grid;
  grid-template-columns: minmax(10rem, 0.45fr) minmax(0, 1fr);
  gap: .45rem clamp(1.25rem, 4vw, 3rem);
  align-items: baseline;
  padding: 1.15rem 2rem 1.15rem 0;
  list-style: none;
  cursor: pointer;
}
.axe summary::-webkit-details-marker { display: none; }
.axe summary::after {
  position: absolute;
  right: .4rem;
  top: 1.45rem;
  width: .55rem;
  height: .55rem;
  border: solid var(--blue);
  border-width: 0 2px 2px 0;
  content: '';
  transform: rotate(45deg);
}
.axe[open] summary::after { transform: rotate(225deg); top: 1.7rem; }
.axe h3 { margin: 0; font-size: clamp(1.2rem, 2vw, 1.5rem); }
.axe summary span { color: var(--muted); line-height: 1.5; }
.axe-detail { max-width: 76ch; padding: 0 0 1.1rem clamp(.8rem, 2vw, 1.2rem); border-left: 2px solid var(--red); margin-bottom: .9rem; }
.axe-detail dl, .axe-detail dd { margin: 0; }
.axe-detail dl > div + div { margin-top: .75rem; }
.axe-detail dt { font-weight: 600; }
.axe-detail dd { color: var(--muted); }
.axe-detail p { margin: .85rem 0 .45rem; }
.axe-detail a, .axe-fiches button { color: var(--blue); text-decoration: underline; text-underline-offset: .18em; }
.axe-fiches { display: grid; gap: .2rem; margin: 0; padding: 0; list-style: none; }
.axe-fiches button { padding: .2rem 0; border: 0; background: transparent; font: inherit; text-align: left; cursor: pointer; }
@media (max-width: 700px) {
  .axe summary { grid-template-columns: minmax(0, 1fr); }
}
</style>
