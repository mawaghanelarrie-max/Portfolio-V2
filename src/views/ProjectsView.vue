<script setup>
import { projects, reportHref } from '../data/projects'
</script>

<template>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">BTS SIO · Option SISR</p>
      <h1>Réalisations et dossier E5</h1>
      <p class="lead">
        {{ projects.length }} projets en systèmes, réseaux et support. Chaque fiche présente le besoin, les résultats et le compte rendu PDF du projet.
      </p>
    </div>
  </header>

  <section class="section case-index" aria-label="Fiches de réalisation">
    <div class="container case-grid">
      <article v-for="project in projects" :key="project.slug" class="case-card">
        <p class="eyebrow">{{ project.category }}</p>
        <h2>{{ project.title }}</h2>
        <p class="case-summary">{{ project.summary }}</p>
        <p v-if="project.documentNote" class="case-document-label">Support de laboratoire anonymisé</p>
        <div class="case-actions">
          <a class="btn primary" :href="reportHref(project)" type="application/pdf">
            Découvrir le compte rendu PDF<span class="visually-hidden"> — {{ project.title }}</span>
          </a>
          <RouterLink class="case-action" :to="'/projets/' + project.slug">
            Lire la fiche<span class="visually-hidden"> — {{ project.title }}</span>
          </RouterLink>
        </div>
      </article>
    </div>
  </section>

  <section class="section evidence-section" aria-labelledby="titre-synthese">
    <div class="container evidence-layout">
      <header>
        <p class="eyebrow">Épreuve E5</p>
        <h2 id="titre-synthese">Support et mise à disposition de services informatiques</h2>
        <p>Cette synthèse relie les six compétences du bloc aux travaux décrits dans le portfolio.</p>
        <a class="source" href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050764168">Consulter le référentiel officiel</a>
      </header>
      <dl class="evidence-list">
        <div>
          <dt>Patrimoine informatique</dt>
          <dd>Le <RouterLink to="/projets/ad-dc">contrôleur de domaine</RouterLink> illustre la gestion d’un annuaire et de ses enregistrements DNS. La <RouterLink to="/projets/serveur-nas">fiche NAS</RouterLink> détaille les ressources de stockage et leur état.</dd>
        </div>
        <div>
          <dt>Incidents et assistance</dt>
          <dd>La <RouterLink to="/projets/infrastructure-proxmox">fiche Proxmox</RouterLink> explique comment le raccordement au bon pont réseau a rétabli l’accès de Windows au LAN.</dd>
        </div>
        <div>
          <dt>Présence en ligne d’une organisation</dt>
          <dd>Le <RouterLink to="/projets/windows-server-2022">projet Windows Server</RouterLink> documente la configuration d’IIS. Pour illustrer la présence en ligne d’une organisation, il reste à décrire son besoin de publication, la contribution apportée et le résultat.</dd>
        </div>
        <div>
          <dt>Travail en mode projet</dt>
          <dd>La <RouterLink to="/projets/infrastructure-reseau">fiche Cisco</RouterLink> distingue ma contribution sur Windows Server de la réalisation collective. Un planning daté et un bilan des écarts compléteraient le suivi du projet.</dd>
        </div>
        <div>
          <dt>Services mis à disposition</dt>
          <dd>Les comptes rendus <RouterLink to="/projets/infrastructure-reseau">Cisco</RouterLink> et <RouterLink to="/projets/infrastructure-proxmox">Proxmox</RouterLink> décrivent les tests d’accès aux services. Le <RouterLink to="/projets/mode-operatoire">guide du classeur de suivi</RouterLink> montre comment accompagner la prise en main d’un outil.</dd>
        </div>
        <div>
          <dt>Développement professionnel</dt>
          <dd>La <RouterLink to="/veille">veille sur les réseaux autonomes</RouterLink> et les <RouterLink to="/#certifications">attestations de formation</RouterLink> retracent l’apprentissage en réseaux et en sécurité.</dd>
        </div>
      </dl>
    </div>
    <div class="container dossier-note">
      <h3>Pièces du dossier d’examen</h3>
      <p>Le tableau de synthèse au modèle de la session doit reprendre les périodes réelles, les productions associées et les compétences mobilisées. Les attestations de stage ou certificats de travail complètent le dossier à remettre selon les consignes de l’académie.</p>
    </div>
  </section>
</template>

<style scoped>
.case-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.15rem; }
.case-card { display: flex; flex-direction: column; align-items: flex-start; padding: clamp(1.3rem, 3vw, 2rem); background: var(--panel); border: 1px solid var(--line); border-top: 3px solid #91364a; border-radius: .55rem; }
.case-card h2 { font-size: clamp(1.35rem, 2.5vw, 1.8rem); line-height: 1.16; margin: .25rem 0 .65rem; }
.case-card .eyebrow { margin: 0 0 .55rem; }
.case-summary, .evidence-section p, .evidence-list dd { color: var(--muted); line-height: 1.65; }
.case-document-label { color: var(--blue); font-size: .9rem; }
.case-action, .evidence-list a, .source { color: var(--blue-2, #a5dbf5); text-decoration: underline; text-underline-offset: .23em; }
.case-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .8rem 1rem; margin-top: auto; padding-top: 1rem; }
.case-action { font-weight: 650; }
.evidence-section { border-top: 1px solid var(--line); }
.evidence-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: clamp(2.2rem, 6vw, 6rem); }
.evidence-layout h2 { font-size: clamp(1.65rem, 3vw, 2.5rem); line-height: 1.15; }
.evidence-list { margin: 0; }
.evidence-list > div { border-top: 1px solid var(--line); padding-block: 1rem; }
.evidence-list > div:first-child { padding-top: 0; border-top: 0; }
.evidence-list dt { font-weight: 720; font-size: 1.06rem; }
.evidence-list dd { margin: .3rem 0 0; }
.dossier-note { margin-top: 2rem; padding: 1.4rem; border-left: 3px solid var(--blue-2, #a5dbf5); background: var(--panel); }
.dossier-note h3, .dossier-note p { margin: 0; }
.dossier-note p { margin-top: .5rem; }
.visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 760px) {
  .case-grid, .evidence-layout { grid-template-columns: 1fr; }
}
</style>
