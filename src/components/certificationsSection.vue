<script setup>
import { certifications } from '../data/certifications'
</script>

<template>
  <section id="certifications" class="section certifications-section" aria-labelledby="titre-certifications">
    <div class="container">

      <div class="section-heading">
        <p class="eyebrow">Certifications</p>
        <h2 id="titre-certifications">Mes certifications</h2>
        <p>
          Certifications obtenues dans les domaines des réseaux,
          de la cybersécurité et de la gestion des risques.
        </p>
      </div>

      <div class="certifications-grid">

        <article
          v-for="cert in certifications"
          :key="cert.title"
          class="certification-card"
        >

          <div class="logo-wrapper">
            <img
              :src="cert.logo"
              :alt="cert.issuer"
              class="certification-logo"
            />
          </div>

          <h3>{{ cert.title }}</h3>

          <p class="issuer">
            {{ cert.issuer }}
          </p>

          <p class="date">
            {{ cert.date }}
          </p>

          <a
            :href="cert.file"
            :aria-label="'Voir le certificat : ' + cert.title + ' (PDF, nouvel onglet)'"
            target="_blank"
            rel="noopener noreferrer"
            class="certification-button"
          >
            Voir le certificat
          </a>

        </article>

      </div>
    </div>
  </section>
</template>

<style scoped>
.certifications-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
}
.certification-card { display: flex; flex-direction: column; align-items: flex-start; }
.logo-wrapper { height: 4.7rem; display: flex; align-items: center; margin-bottom: 1.2rem; }
.certification-logo { max-width: 9rem; max-height: 4.7rem; object-fit: contain; border-radius: .35rem; }
.certification-card h3 { margin-bottom: .65rem; font-size: 1.5rem; }
.issuer { color: var(--muted); margin: 0 0 .25rem; }
.date { margin: 0 0 1.25rem; color: var(--blue); font-size: .94rem; }
.certification-button { margin-top: auto; }
@media (max-width: 760px) {
  .certifications-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
