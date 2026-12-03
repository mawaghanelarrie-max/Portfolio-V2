<script setup>
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#contenu">Aller au contenu</a>
    <AppNavbar />
    <main id="contenu" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
