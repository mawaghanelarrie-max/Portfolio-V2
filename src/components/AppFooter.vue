<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p><strong>Elarrie Alane Mawaghan</strong><span>BTS SIO · Option SISR</span></p>
      <div class="footer-links">
        <RouterLink to="/projets">Dossier E5</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#certifications' }">Certifications</RouterLink>
        <a href="https://github.com/mawaghanelarrie-max">GitHub</a>
      </div>
    </div>
  </footer>
</template>
