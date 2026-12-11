<script setup>
import { computed } from 'vue'
import ProjectDossier from '../components/ProjectDossier.vue'
import { allProjects } from '../data/projects'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => allProjects.find(item => item.slug === props.slug))
</script>

<template>
  <ProjectDossier :project="project" />
</template>
