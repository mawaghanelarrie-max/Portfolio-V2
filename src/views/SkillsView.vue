<script setup>
import { skills } from '../data/skills'
</script>
<template>
  <section class="page-hero"><div class="container">
    <p class="eyebrow">Compétences</p>
    <h1>De la technique au service</h1>
    <p class="lead">Les outils que j’étudie en BTS SIO SISR et les situations dans lesquelles je les mobilise.</p>
  </div></section>
  <section class="section"><div class="container skills-grid">
    <article v-for="skill in skills" :key="skill.name" class="content-card skill-card">
      <p class="project-discipline">{{ skill.domain }}</p>
      <h2>{{ skill.name }}</h2>
      <p>{{ skill.details }}</p>
      <RouterLink v-if="skill.route" class="text-link" :to="skill.route">{{ skill.linkLabel }}</RouterLink>
    </article>
  </div></section>
</template>
