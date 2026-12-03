<script setup>
import { computed } from 'vue'
import ProjectDossier from '../components/ProjectDossier.vue'
import { projects } from '../data/projects'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => projects.find(item => item.slug === props.slug))
</script>

<template>
  <ProjectDossier :project="project" />
</template>
