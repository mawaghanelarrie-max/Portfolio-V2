<script setup>
import { projects, reportHref } from '../data/projects'
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow">Projets</p>

      <h1>Mes réalisations</h1>

      <p class="lead">
        Découvrez les projets réalisés durant ma formation en BTS SIO SISR.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container projects-grid">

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
</template>
