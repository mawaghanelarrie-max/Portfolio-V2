<script setup>
import ProjectDossier from '../components/ProjectDossier.vue'
import { projects } from '../data/projects'

const project = projects.find(item => item.slug === 'infrastructure-reseau')
</script>

<template>
  <ProjectDossier :project="project" />
</template>
