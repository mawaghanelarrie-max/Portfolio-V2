<script setup>
const portrait = import.meta.env.BASE_URL + 'IMG_20260504_153454.jpg'
</script>


<template>
  <section class="page-hero about-hero">
    <div class="container about-layout">
      <div class="about-intro">
        <p class="eyebrow">Profil · BTS SIO SISR</p>
        <h1>À propos de moi</h1>
        <p class="about-name">Elarrie Alane <span>MAWAGHAN</span></p>
        <p class="lead">Étudiante en BTS SIO option SISR, je m’intéresse aux systèmes, aux réseaux et aux infrastructures qui rendent les services numériques fiables et sécurisés.</p>
        <p class="about-description">À travers mes projets, je développe mes compétences en administration, virtualisation et supervision. Ma veille technologique nourrit également ma réflexion sur l’automatisation et l’évolution du métier d’administrateur réseau.</p>
        <ul class="about-tags" aria-label="Mes domaines d’intérêt">
          <li>Systèmes &amp; réseaux</li><li>Virtualisation</li><li>Cybersécurité</li>
        </ul>
        <div class="about-actions">
          <RouterLink to="/projets" class="about-primary">Découvrir mes projets <span aria-hidden="true">↗</span></RouterLink>
          <RouterLink to="/contact" class="about-secondary">Me contacter <span aria-hidden="true">→</span></RouterLink>
        </div>
      </div>
      <figure class="about-portrait">
        <div class="about-photo"><img :src="portrait" alt="Portrait d’Elarrie Alane Mawaghan" width="1542" height="2048" fetchpriority="high" /></div>
        <figcaption><span>Elarrie Alane Mawaghan</span><span>BTS SIO · Option SISR</span></figcaption>
      </figure>
    </div>
  </section>
  <section class="section about-details" aria-labelledby="about-approach">
    <div class="container">
      <p class="eyebrow">Ma démarche</p>
      <h2 id="about-approach" class="about-section-title">Apprendre, pratiquer, progresser.</h2>
      <div class="about-detail-grid">
        <article class="content-card about-detail">
          <span class="about-step" aria-hidden="true">01 / PARCOURS</span>
          <h3>Construire des bases solides</h3>
          <p>Ma formation en BTS SIO, spécialité Solutions d’infrastructure, systèmes et réseaux, me permet de développer une approche professionnelle de l’administration des infrastructures.</p>
          <p>J’associe les fondamentaux réseau à la pratique : Windows Server, Linux, Proxmox, stockage et services d’infrastructure.</p>
          <RouterLink to="/competences">Explorer mes compétences <span aria-hidden="true">→</span></RouterLink>
        </article>
        <article class="content-card about-detail">
          <span class="about-step" aria-hidden="true">02 / OBJECTIF</span>
          <h3>Faire évoluer les infrastructures</h3>
          <p>Mon objectif est de renforcer mes compétences techniques pour évoluer dans les systèmes, les réseaux, le cloud et la cybersécurité.</p>
          <p>Je m’intéresse particulièrement à la supervision et à l’automatisation, pour mieux comprendre comment simplifier l’administration tout en préservant la fiabilité des services.</p>
          <RouterLink to="/veille">Suivre ma veille technologique <span aria-hidden="true">→</span></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>


<style scoped>
/* Generated using AppDeploy UI skill */
.about-hero{padding-block:clamp(3rem,7vw,6rem);overflow:hidden}
.about-layout{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.8fr);align-items:center;gap:clamp(2rem,6vw,5.5rem)}
.about-intro{min-width:0}.about-intro h1{font-size:clamp(2.6rem,5vw,4.7rem);line-height:1.04;letter-spacing:-.045em;margin-bottom:1.5rem}
.about-name{font-size:clamp(1.25rem,2.4vw,1.8rem);font-weight:700;line-height:1.4;margin:0 0 1.25rem;color:#faf5f0}.about-name span{color:#e36685}
.about-intro .lead{font-size:clamp(1.06rem,1.6vw,1.2rem);line-height:1.8;max-width:38rem}
.about-description{max-width:38rem;line-height:1.85;color:#c8bec3;margin:1.15rem 0 1.6rem}
.about-tags{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;padding:0;margin:0 0 2rem}.about-tags li{font-size:.82rem;padding:.45rem .8rem;border:1px solid #ffffff24;border-radius:6px;color:#ded4d9;background:#ffffff05}
.about-actions{display:flex;gap:1rem;flex-wrap:wrap;align-items:center}.about-actions a{display:inline-flex;align-items:center;gap:1.5rem;min-height:48px;padding:.8rem 1.1rem;border-radius:7px;text-decoration:none;font-weight:600;transition:background .2s,transform .2s}
.about-primary{background:#a42649;color:#fff;border:1px solid #c24c6e}.about-primary:hover{background:#bd345b;transform:translateY(-2px)}.about-secondary{border:1px solid #ffffff2b;color:#f1e7eb}.about-secondary:hover{background:#ffffff0b}
.about-portrait{margin:0;width:100%;max-width:390px;justify-self:end;position:relative;padding:10px;border:1px solid #d9779238;border-radius:18px;background:linear-gradient(145deg,#ffffff0b,#a4264914);box-shadow:0 24px 70px #0005}
.about-photo{overflow:hidden;border-radius:11px;aspect-ratio:4/5;background:#e8e7e2}.about-photo img{width:100%;height:100%;display:block;object-fit:cover;object-position:50% 42%;transform:scale(1.18);transform-origin:50% 59%}
.about-portrait figcaption{display:flex;flex-direction:column;gap:.3rem;padding:1rem .5rem .5rem}.about-portrait figcaption span:first-child{color:#f5ecef;font-size:.95rem;font-weight:600}.about-portrait figcaption span:last-child{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:#c2a8b2}
.about-section-title{font-size:clamp(1.7rem,3vw,2.4rem);line-height:1.2;margin-bottom:2rem;letter-spacing:-.025em}.about-detail-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem}.about-detail{padding:clamp(1.5rem,3vw,2.5rem);display:flex;flex-direction:column}.about-step{font-size:.72rem;letter-spacing:.14em;color:#e48ba3;font-weight:600}.about-detail h3{font-size:1.4rem;line-height:1.35;margin:1.15rem 0}.about-detail p{line-height:1.85;color:#c8bec3;margin:0 0 1rem}.about-detail a{margin-top:auto;padding-top:.7rem;color:#eda0b5;text-decoration:none;font-weight:600;font-size:.9rem}.about-detail a:hover{text-decoration:underline}.about-actions a:focus-visible,.about-detail a:focus-visible{outline:2px solid #eda0b5;outline-offset:5px}
@media(max-width:760px){.about-hero{padding-top:6rem}.about-layout{grid-template-columns:1fr;gap:2.5rem}.about-portrait{justify-self:center;max-width:340px}.about-intro h1{max-width:none}.about-detail-grid{grid-template-columns:1fr}.about-intro{order:1}.about-portrait{order:2}.about-actions{gap:.75rem}.about-actions a{font-size:.9rem}}
@media(prefers-reduced-motion:reduce){.about-actions a{transition:none}.about-primary:hover{transform:none}}
</style>

