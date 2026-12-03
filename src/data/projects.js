const reports = 'comptes-rendus/'

export function reportHref(project) {
  const revision = import.meta.env.VITE_PORTFOLIO_REVISION
  const url = import.meta.env.BASE_URL + project.reportUrl
  return revision ? url + '?v=' + revision : url
}

export const projects = [
  {
    slug: 'infrastructure-reseau',
    reportUrl: reports + 'infrastructure-reseau.pdf',
    contribution: 'Travail de groupe. Ma partie portait sur Windows Server : fixer son adressage, mettre en service Active Directory et DNS, puis gérer les comptes du domaine. La répartition est consignée à la page 17 du compte rendu.',
    category: "Réseaux & Systèmes",
    title: "Infrastructure réseau Cisco",
    summary: "Conception et configuration d’une infrastructure réseau segmentée avec équipements Cisco, services Linux et Windows Server.",
    technologies: ["Cisco", "VLAN", "802.1Q", "Router-on-a-Stick", "DHCP", "NAT", "Linux", "Windows Server", "ADDS", "DNS"],
    points: [
      "Segmentation du réseau avec les VLAN 2 et 3",
      "Configuration du trunk 802.1Q",
      "Routage inter-VLAN avec Router-on-a-Stick",
      "Configuration du DHCP et du NAT/PAT",
      "Déploiement des services FTP et Samba sous Linux",
      "Installation d’Active Directory et du DNS sous Windows Server"
    ],
    evidence: 'Les pages 14 et 15 présentent les tests du TP. Les pools DHCP des pages 8 et 9 annoncent un DNS public, alors que le poste du domaine décrit en page 13 utilise le DNS interne. Un bail client, un essai de résolution du domaine et la configuration NAT finale permettraient de lever ces deux écarts.'
  },
  {
    slug: 'infrastructure-proxmox',
    reportUrl: reports + 'infrastructure-proxmox.pdf',
    contribution: 'Dans ce binôme, j’ai pris en charge Windows Server 2022, le bureau à distance avec RDS et l’environnement Linux sous WSL2. L’autre membre du groupe s’occupait d’OPNsense et des services Linux. Le compte rendu situe cette répartition en couverture et présente ma partie en page 8.',
    category: "Virtualisation & Systèmes",
    title: "Infrastructure virtualisée sous Proxmox",
    summary: "Déploiement d’une infrastructure réseau et systèmes entièrement virtualisée sous Proxmox avec OPNsense, services Linux et Windows Server.",
    technologies: ["Proxmox", "OPNsense", "Debian", "Samba", "FTP", "GLPI", "Windows Server", "RDS", "WSL2"],
    points: [
      "Déploiement de plusieurs machines virtuelles sous Proxmox",
      "Configuration d’OPNsense comme pare-feu et routeur",
      "Mise en place d’un serveur de fichiers Samba",
      "Installation d’un serveur FTP avec vsftpd",
      "Déploiement de GLPI avec Apache, MariaDB et PHP",
      "Configuration de Windows Server avec RDS et WSL2"
    ],
    evidence: 'Le PDF illustré présente Samba en page 5, FTP et GLPI en pages 6 et 7, puis Windows et l’accès distant en page 8. La page 10 regroupe les essais de la maquette. Un relevé avant et après correction compléterait le diagnostic du pont réseau.'
  },
  {
    slug: 'serveur-nas',
    reportUrl: reports + 'serveur-nas.pdf',
    documentNote: 'Support de laboratoire anonymisé intégré au portfolio. Il documente la maquette et les contrôles du stockage ; la contribution personnelle à ce travail reste à préciser.',
    category: "Stockage & Virtualisation",
    title: "Serveur NAS virtualisé en RAID 0",
    summary: "Mise en place d’un serveur NAS virtualisé sous VMware Workstation avec stockage RAID 0 et partage réseau SMB.",
    technologies: ["VMware Workstation", "NAS", "DSM 7.1", "RAID 0", "SMB", "Stockage réseau"],
    points: [
      "Création d’une machine virtuelle dédiée au NAS",
      "Ajout de deux disques virtuels",
      "Installation et initialisation de DSM 7.1",
      "Création d’un groupe de stockage en RAID 0",
      "Mise en place d’un partage réseau SMB",
      "Validation de l’accès et du fonctionnement du NAS"
    ],
    evidence: 'La page 7 montre le bureau DSM. La page 8 montre le groupe RAID 0 et le tableau de bord. Pour compléter la recette, joindre un essai d’accès au partage depuis Windows avec un compte autorisé et un compte sans habilitation.'
  },
  {
    slug: 'ad-dc',
    reportUrl: reports + 'ad-dc.pdf',
    documentNote: 'Ce support de laboratoire anonymisé illustre le déploiement d’un annuaire. La contribution personnelle à cette réalisation reste à préciser pour le dossier E5.',
    category: 'Services d’annuaire',
    title: 'Déployer un contrôleur de domaine',
    summary: 'Installer Active Directory Domain Services et DNS, créer la forêt et configurer la résolution des noms.',
    technologies: ['Windows Server', 'AD DS', 'DNS', 'IPv4'],
    context: 'Le laboratoire prépare les services d’identité d’un réseau Windows. Le contrôleur de domaine doit conserver une adresse stable et fournir le DNS aux machines du domaine.',
    implementation: [
      'Installer les rôles AD DS et DNS sur le serveur.',
      'Créer la forêt et promouvoir le serveur en contrôleur de domaine.',
      'Configurer la zone DNS inverse, les enregistrements et les redirecteurs ; contrôler les paramètres IPv4 et DNS du serveur.'
    ],
    checks: [
      ['Annuaire', 'Les pages 7 et 8 documentent l’installation des rôles et la promotion du serveur.'],
      ['Résolution des noms', 'Les pages 9 à 11 montrent la zone inverse, les redirecteurs et les paramètres réseau du serveur.']
    ],
    e5: [
      ['Gestion du patrimoine', 'La fiche décrit l’adressage fixe du serveur et les ressources DNS associées au domaine.'],
      ['Mise à disposition d’un service', 'Le compte rendu retrace la mise en service d’un annuaire et de son service de résolution de noms.']
    ],
    evidence: 'La page 5 fixe aussi des objectifs concernant les comptes, les unités d’organisation, les postes clients et les GPO. Un test de jonction d’un poste, suivi d’une ouverture de session, permettrait de documenter le résultat côté utilisateur.'
  },
  {
    slug: 'windows-server-2022',
    reportUrl: reports + 'windows-server-2022.pdf',
    documentNote: 'Document de laboratoire anonymisé intégré au portfolio. Il présente les services Windows Server ; la contribution personnelle à cette maquette reste à préciser.',
    category: 'Administration systèmes',
    title: 'Services Windows Server 2022',
    summary: 'Réunir les services d’un domaine Windows et documenter l’adressage, le service web et les droits d’accès.',
    technologies: ['VMware', 'Windows Server 2022', 'AD DS', 'DNS', 'DHCP', 'IIS', 'NTFS', 'GPO'],
    context: 'Cette maquette VMware rassemble les services nécessaires aux postes Windows, de l’adressage DHCP au site IIS. Elle documente aussi les permissions, les quotas, le pare-feu et les journaux du serveur.',
    implementation: [
      'Préparer le domaine et ses services DNS et DHCP.',
      'Mettre en place le service web IIS et configurer les autorisations NTFS.',
      'Définir les stratégies de groupe et examiner la configuration du pare-feu.'
    ],
    checks: [
      ['Services d’infrastructure', 'Le compte rendu présente la configuration DHCP en page 11 et le service web IIS en page 12.'],
      ['Contrôle des accès', 'Les permissions NTFS figurent en page 13, les stratégies de groupe en page 15 et le pare-feu en page 18.']
    ],
    e5: [
      ['Gestion du patrimoine', 'Les autorisations NTFS et les stratégies de groupe documentent les accès aux ressources du domaine.'],
      ['Mise à disposition d’un service', 'Le dossier situe les rôles DHCP et IIS dans un environnement commun.']
    ],
    evidence: 'Pour la présentation orale, rapprocher une configuration du PDF d’un test côté poste client et préciser le résultat attendu.'
  },
  {
    slug: 'mode-operatoire',
    reportUrl: reports + 'mode-operatoire.pdf',
    category: 'Support utilisateurs',
    title: 'Accompagner le suivi des factures PDF',
    summary: 'Guider un utilisateur Windows dans l’installation et la prise en main d’un classeur Excel de suivi.',
    technologies: ['Windows', 'Excel', 'VBA', 'PDF'],
    context: 'Le guide décrit comment mettre à disposition un classeur de suivi et comment contrôler le résultat du traitement d’un dossier de factures.',
    implementation: [
      'Préparer l’installation dans l’emplacement approuvé pour l’outil.',
      'Ouvrir le classeur fourni ou y intégrer le module distribué avec l’archive, selon le mode de livraison.',
      'Traiter le dossier de factures, vérifier l’onglet de suivi puis enregistrer le classeur.'
    ],
    checks: [
      ['Prise en main', 'Le mode opératoire rassemble les étapes d’installation et les contrôles à effectuer à la fin du traitement.'],
      ['Périmètre', 'Le document transmis est un guide utilisateur. Le nombre de postes déployés et les volumes traités restent à établir.']
    ],
    e5: [
      ['Mise à disposition d’un service', 'La procédure fournit les consignes nécessaires à l’installation et à l’utilisation du classeur.'],
      ['Assistance aux utilisateurs', 'La distinction entre les deux modes de livraison permet de retrouver les bonnes étapes de prise en main.']
    ],
    evidence: 'La version publique reprend les étapes du guide. Un essai avec un utilisateur et un exemple de résultat anonymisé permettraient de documenter la prise en main.'
  }
]
