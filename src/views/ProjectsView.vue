<script setup>
import { projects, e6Projects, reportHref, ficheHref } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow">Projets</p>

      <h1>Mes réalisations</h1>

      <p class="lead">
        Découvrez les projets et fiches professionnelles réalisés durant ma formation en BTS SIO SISR.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container projects-grid">

      <div class="section-heading projects-heading">
        <p class="eyebrow">Épreuve E5</p>
        <h2>Projets et dossiers</h2>
        <p>Les réalisations qui illustrent mes compétences en réseaux, systèmes, virtualisation et support.</p>
      </div>

      <article
        v-for="(project, index) in projects"
        :key="project.title"
        class="project-card"
      >

        <span class="project-category">
          {{ project.category }}
        </span>

        <h2>Fiche E5 n° {{ index + 1 }} — {{ project.title }}</h2>

        <p>
          {{ project.summary }}
        </p>

        <div class="project-technologies">
          <span
            v-for="technology in project.technologies"
            :key="technology"
          >
            {{ technology }}
          </span>
        </div>
        <div class="project-points">

  <div
    v-for="point in project.points || project.implementation"
    :key="point"
    class="project-point"
  >
    <span class="check-icon">✓</span>
    <span>{{ point }}</span>
  </div>

</div>
<div class="project-actions">

  <RouterLink
    :to="'/projets/' + project.slug"
    class="project-button"
  >
    Voir le projet →
  </RouterLink>

  <a class="project-pdf-button" :href="reportHref(project)" type="application/pdf" :aria-label="'Compte rendu PDF — ' + project.title">
    ↓ Compte rendu PDF
  </a>
</div>
      </article>
    </div>
  </section>

  <section class="section soft">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Épreuve E6</p>
        <h2>Fiches de réalisations professionnelles</h2>
        <p>Deux mises en situation d’administration des systèmes et des réseaux, documentées pour la session 2027.</p>
      </div>

      <div class="projects-grid">
        <article
          v-for="project in e6Projects"
          :key="project.slug"
          class="project-card e6-card"
        >
          <span class="project-category">{{ project.category }}</span>
          <h2>Fiche E6 n° {{ project.number }} — {{ project.title }}</h2>
          <p>{{ project.summary }}</p>

          <div class="project-technologies">
            <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
          </div>

          <div class="project-points">
            <div v-for="step in project.implementation" :key="step" class="project-point">
              <span class="check-icon">✓</span>
              <span>{{ step }}</span>
            </div>
          </div>

          <div class="project-actions">
            <RouterLink :to="'/projets/' + project.slug" class="project-button">Voir la fiche</RouterLink>
            <a class="project-pdf-button" :href="reportHref(project)" type="application/pdf" :aria-label="(project.reportLabel || 'Fiche E6 PDF') + ' — ' + project.title">
              ↓ {{ project.reportLabel || 'Fiche E6 PDF' }}
            </a>
            <a v-if="project.ficheUrl" class="project-pdf-button" :href="ficheHref(project)" type="application/pdf" :aria-label="project.ficheLabel + ' — ' + project.title">
              ↓ {{ project.ficheLabel }}
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
