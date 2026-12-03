import { projects } from './projects.js'

export const pages = [
  { path: '/', view: 'Home', title: 'Accueil' },
  { path: '/profil', view: 'About', title: 'Profil' },
  { path: '/competences', view: 'Skills', title: 'Compétences' },
  { path: '/projets', view: 'Projects', title: 'Projets et dossier E5' },
  { path: '/veille', view: 'Veille', title: 'Veille technologique' },
  { path: '/contact', view: 'Contact', title: 'Contact' },
  ...projects.map(({ slug, title }) => ({
    path: '/projets/' + slug, view: 'ProjectDetail', title, props: { slug },
  })),
]
