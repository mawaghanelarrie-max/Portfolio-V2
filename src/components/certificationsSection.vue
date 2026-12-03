<script setup>
import { certifications } from '../data/certifications'
</script>

<template>
  <section id="certifications" class="section credentials" aria-labelledby="titre-certifications">
    <div class="container">
      <header class="section-heading">
        <p class="eyebrow">Formation continue</p>
        <h2 id="titre-certifications">Certifications et attestations</h2>
      </header>
      <div class="credentials-grid">
        <article v-for="cert in certifications" :key="cert.title" class="credential">
          <div class="credential-heading">
            <img :src="cert.logo" alt="" width="62" height="62" loading="lazy">
            <div>
              <p class="credential-issuer">{{ cert.issuer }}</p>
              <time :datetime="cert.datetime">{{ cert.date }}</time>
            </div>
          </div>
          <h3>{{ cert.title }}</h3>
          <p class="credential-description">{{ cert.description }}</p>
          <a :href="cert.file" target="_blank" rel="noopener noreferrer"
             :aria-label="cert.kind + ' pour ' + cert.title + ' (PDF, nouvel onglet)'">
            {{ cert.kind }} <span>PDF</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.credentials { scroll-margin-top: 6rem; }
.credentials-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.15rem; }
.credential { display: flex; flex-direction: column; min-width: 0; padding: 1.5rem; border-top: 1px solid var(--line); background: var(--panel); border-radius: .55rem; }
.credential-heading { display: flex; align-items: center; gap: .9rem; margin-bottom: 1.4rem; }
.credential-heading img { width: 3.9rem; height: 3.9rem; object-fit: contain; border-radius: .45rem; }
.credential-issuer { font-weight: 680; margin: 0 0 .1rem; line-height: 1.25; }
.credential time { color: var(--muted); font-size: .9rem; }
.credential h3 { margin: 0 0 .6rem; font-size: 1.3rem; line-height: 1.3; }
.credential-description { color: var(--muted); line-height: 1.6; margin-bottom: 1.1rem; }
.credential a { margin-top: auto; width: fit-content; color: var(--blue-2, #a5dbf5); text-decoration: underline; text-underline-offset: .23em; font-weight: 650; }
.credential a span { font-size: .78rem; margin-left: .1rem; }
@media (max-width: 760px) {
  .credentials-grid { grid-template-columns: 1fr; }
}
</style>
