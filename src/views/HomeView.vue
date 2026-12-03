<script setup>
import CertificationsSection from '../components/certificationsSection.vue'
import TechIcon from '../components/TechIcon.vue'
import { projects } from '../data/projects'
import feed from '../data/actualites.json'
import heroImage from '../assets/baie-reseau.webp'

const projectIcons = { 'infrastructure-reseau': 'network', 'infrastructure-proxmox': 'layers', 'serveur-nas': 'disk', 'ad-dc': 'network', 'windows-server-2022': 'layers', 'mode-operatoire': 'folder' }
const sources = new Map(feed.sources.map(s => [s.id, s.name]))
const latest = feed.articles.filter((item, index, list) => list.findIndex(other => other.sourceId === item.sourceId) === index).slice(0, 3)
const formatDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Paris' })
</script>

<template>
  <section class="home-hero" aria-labelledby="titre-accueil">
    <img class="hero-photo" :src="heroImage" alt="" width="1672" height="941" fetchpriority="high" />
    <div class="container hero-inner">
      <p class="eyebrow hero-label">Portfolio · BTS SIO SISR</p>
      <h1 id="titre-accueil">Elarrie Alane<br>Mawaghan<span aria-hidden="true">.</span></h1>
      <p class="hero-role">Systèmes, réseaux &amp; infrastructures</p>
      <p class="hero-intro">Étudiante en BTS SIO, je configure des réseaux en laboratoire et j’étudie comment automatiser leur supervision.</p>
      <div class="hero-actions">
        <RouterLink class="btn primary" to="/projets"><TechIcon name="folder"/>Découvrir mes projets</RouterLink>
        <RouterLink class="btn secondary" to="/veille"><TechIcon name="feed"/>Ma veille technologique</RouterLink>
      </div>
    </div>
  </section>

  <section class="section selected-projects" aria-labelledby="titre-projets">
    <div class="container">
      <div class="section-head-row">
        <div><p class="eyebrow">Projets E5 · SISR</p><h2 id="titre-projets">Réalisations techniques</h2></div>
        <RouterLink class="text-link" to="/projets">Consulter le dossier E5</RouterLink>
      </div>
      <div class="home-project-grid">
        <RouterLink v-for="project in projects" :key="project.slug" :to="'/projets/' + project.slug" class="home-project">
          <span class="icon-tile"><TechIcon :name="projectIcons[project.slug]"/></span>
          <p class="project-discipline">{{ project.category }}</p>
          <h3>{{ project.title }}</h3>
          <p class="project-summary">{{ project.summary }}</p>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section home-watch" aria-labelledby="titre-veille">
    <div class="container home-watch-grid">
      <div>
        <p class="eyebrow">Veille technologique</p>
        <h2 id="titre-veille">Vers des réseaux autonomes</h2>
        <p class="lead">Comment l’automatisation change-t-elle le travail d’un administrateur réseau ? Ma veille rapproche les nouveautés des éditeurs, les avis de sécurité et les usages en laboratoire.</p>
        <RouterLink class="btn secondary" to="/veille"><TechIcon name="feed"/>Explorer la veille</RouterLink>
      </div>
      <div v-if="latest.length" class="news-list">
        <h3>Dernières publications par source</h3>
        <article v-for="item in latest" :key="item.id">
          <span class="news-meta">{{ sources.get(item.sourceId) }} <span aria-hidden="true">/</span> <time :datetime="item.publishedAt">{{ formatDate.format(new Date(item.publishedAt)) }}</time></span>
          <h4><a :href="item.url">{{ item.title }}</a></h4>
          <p>{{ item.summary }}</p>
          <p v-if="item.response" class="news-response"><strong>{{ item.responseKind === 'source' ? 'Solution décrite' : 'Action SISR proposée' }}</strong> · {{ item.response }}</p>
        </article>
      </div>
    </div>
  </section>
  <CertificationsSection />
</template>
