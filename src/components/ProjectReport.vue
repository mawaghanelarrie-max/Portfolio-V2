<script setup>
import { projects, reportHref } from '../data/projects'

const props = defineProps({ slug: { type: String, required: true } })
const project = projects.find(item => item.slug === props.slug)
</script>

<template>
  <div class="report-access">
    <a class="project-pdf-button" :href="reportHref(project)" type="application/pdf">
      Découvrir le compte rendu PDF
    </a>
    <details>
      <summary>À propos du compte rendu</summary>
      <p>{{ project.contribution || project.documentNote }}</p>
      <p>{{ project.evidence }}</p>
    </details>
  </div>
</template>

<style scoped>
.report-access { margin-top: 1.4rem; }
.report-access details { max-width: 70ch; margin-top: .9rem; }
.report-access summary { width: fit-content; color: var(--muted); cursor: pointer; }
.report-access p { margin: .55rem 0 0; color: var(--muted); line-height: 1.6; }
</style>
