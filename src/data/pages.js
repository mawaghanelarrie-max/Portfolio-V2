import { projects, e6Projects } from './projects.js'

const originalViews = {
  'infrastructure-reseau': 'ProjectNetwork',
  'infrastructure-proxmox': 'ProjectProxmox',
  'serveur-nas': 'ProjectNas',
}

export const pages = [
  { path: '/', view: 'Home', title: 'Accueil' },
  { path: '/profil', view: 'About', title: 'Profil' },
  { path: '/competences', view: 'Skills', title: 'Compétences' },
  { path: '/projets', view: 'Projects', title: 'Projets et dossier E5' },
  { path: '/veille', view: 'Veille', title: 'Veille technologique' },
  { path: '/contact', view: 'Contact', title: 'Contact' },
  ...[...projects, ...e6Projects].map(({ slug, title }) => ({
    path: '/projets/' + slug,
    view: originalViews[slug] || 'ProjectDetail',
    title,
    props: originalViews[slug] ? undefined : { slug },
  })),
]
