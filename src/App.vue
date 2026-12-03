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

<style scoped>
.skip-link {
  position: fixed;
  top: .7rem;
  left: 1rem;
  z-index: 99;
  transform: translateY(-180%);
  padding: .6rem 1rem;
  color: var(--bg);
  background: var(--text);
}
.skip-link:focus { transform: none; }
main:focus { outline: none; }
</style>
