<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)
const toggle = ref(null)
const links = [
  ['/', 'Accueil'], ['/profil', 'Profil'], ['/competences', 'Compétences'],
  ['/projets', 'Projets E5'], ['/veille', 'Veille'], ['/contact', 'Contact'],
]
watch(() => route.fullPath, () => { open.value = false })

function closeMenu(event) {
  if (open.value) {
    open.value = false
    if (event.key === 'Escape') toggle.value?.focus()
  }
}
</script>

<template>
  <header class="navbar" @keydown.esc="closeMenu" @focusout="!$event.currentTarget.contains($event.relatedTarget) && closeMenu($event)">
    <div class="container nav-inner">
      <RouterLink class="brand" to="/" aria-label="Elarrie Mawaghan, accueil" @click="open = false">
        <span class="brand-mark" aria-hidden="true">›_</span>
        <span>Elarrie<span class="brand-last">.Mawaghan</span></span>
      </RouterLink>
      <button ref="toggle" type="button" class="menu-button" aria-controls="navigation" :aria-expanded="open" @click="open = !open">
        <span class="menu-bars" aria-hidden="true"></span>{{ open ? 'Fermer' : 'Menu' }}
      </button>
      <nav id="navigation" class="nav-links" aria-label="Navigation principale" :class="{ open }">
        <RouterLink v-for="[path, label] in links" :key="path" :to="path"
          :class="{ contact: path === '/contact', sectionActive: path === '/projets' && route.path.startsWith('/projets/') }"
          @click="open = false">{{ label }}</RouterLink>
      </nav>
    </div>
  </header>
</template>
