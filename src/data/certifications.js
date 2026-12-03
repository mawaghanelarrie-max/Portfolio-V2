const base = import.meta.env.BASE_URL

export const certifications = [
  {
    title: 'Introduction à la méthode EBIOS Risk Manager',
    issuer: 'Club EBIOS',
    kind: 'Certificat de réalisation',
    description: 'MOOC de trois heures consacré à l’analyse des risques numériques.',
    date: '12 juin 2026',
    datetime: '2026-06-12',
    logo: base + 'certifications/club-ebios.webp',
    file: base + 'certifications/Certification-ebios.pdf'
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    kind: 'Certificat de fin de cours',
    description: 'Adressage IPv4 et IPv6, rôle des routeurs et diagnostic de la connectivité.',
    date: '9 décembre 2025',
    datetime: '2025-12-09',
    logo: base + 'networking-basics.png',
    file: base + 'certifications/certification-networking-basics.pdf'
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    kind: 'Certificat de fin de cours',
    description: 'Menaces courantes et moyens de protéger les personnes et les activités d’une organisation.',
    date: '9 décembre 2025',
    datetime: '2025-12-09',
    logo: base + 'introduction-to-cybersecurity.png',
    file: base + 'certifications/certification-cybersecurity.pdf'
  }
]
