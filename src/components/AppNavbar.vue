<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
const open = ref(false)
const toggle = ref(null)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })

function closeOnEscape() {
  if (open.value) {
    open.value = false
    toggle.value?.focus()
  }
}
</script>

<template>
  <header class="navbar" @keydown.esc="closeOnEscape" @focusout="!$event.currentTarget.contains($event.relatedTarget) && (open = false)">
    <div class="container nav-inner">
      <RouterLink class="brand" to="/" @click="open = false">
        EA<span>.</span>
      </RouterLink>

      <button ref="toggle" type="button" class="menu-button" @click="open = !open" :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'" aria-controls="navigation" :aria-expanded="open">
        ☰
      </button>

      <nav id="navigation" class="nav-links" aria-label="Navigation principale" :class="{ open }">
        <RouterLink to="/" @click="open = false">Accueil</RouterLink>
        <RouterLink to="/profil" @click="open = false">Profil</RouterLink>
        <RouterLink to="/competences" @click="open = false">Compétences</RouterLink>
        <RouterLink to="/projets" :class="{ 'is-section-active': route.path.startsWith('/projets/') }"
          v-bind="route.path.startsWith('/projets/') ? { 'aria-current': 'location' } : {}"
          @click="open = false">Projets</RouterLink>
        <RouterLink to="/veille" @click="open = false">Veille</RouterLink>
        <RouterLink to="/contact" @click="open = false">Contact</RouterLink>
      </nav>
    </div>
  </header>
</template>
