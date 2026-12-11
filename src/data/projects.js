const reports = 'comptes-rendus/'

function assetHref(path) {
  const revision = import.meta.env.VITE_PORTFOLIO_REVISION
  const url = import.meta.env.BASE_URL + path
  return revision ? url + '?v=' + revision : url
}

export function reportHref(project) {
  return assetHref(project.reportUrl)
}

export function ficheHref(project) {
  return assetHref(project.ficheUrl)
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

export const e6Projects = [
  {
    slug: 'e6-dhcp',
    exam: 'E6',
    number: 1,
    reportUrl: reports + 'e6-dhcp-compte-rendu.pdf',
    reportLabel: 'Compte rendu technique PDF',
    ficheUrl: reports + 'e6-dhcp.pdf',
    ficheLabel: 'Fiche de situation E6 PDF',
    category: 'Épreuve E6 · Administration systèmes & réseaux',
    title: 'Mettre en place un serveur DHCP sous Windows Server 2022',
    summary: 'Déployer et valider un service DHCP dans un environnement virtualisé sous VMware Workstation.',
    technologies: ['VMware Workstation', 'Windows Server 2022', 'Windows 10', 'DHCP', 'IPv4', 'Host-only'],
    context: 'L’entreprise MNG souhaite simplifier la configuration réseau de ses postes clients et réduire les erreurs liées à la saisie manuelle des adresses IP. La solution repose sur un serveur Windows Server 2022 et un poste Windows 10 reliés par un réseau privé VMware Host-only.',
    implementation: [
      'Créer les deux machines virtuelles et les relier au réseau privé VMware 192.168.50.0/24.',
      'Attribuer l’adresse fixe 192.168.50.10/24 au serveur Windows Server 2022 et désactiver le DHCP intégré à VMware.',
      'Installer le rôle DHCP, créer et activer l’étendue 192.168.50.100 à 192.168.50.150, puis configurer le client en attribution automatique.',
      'Renouveler le bail, contrôler ipconfig /all et tester la connectivité avec un ping vers le serveur.'
    ],
    checks: [
      ['Attribution automatique', 'Le poste Windows 10 obtient une adresse dans l’étendue DHCP et reçoit le masque 255.255.255.0.'],
      ['Contrôle du bail', 'La console DHCP et la commande ipconfig /all permettent de vérifier le bail attribué au client.'],
      ['Connectivité', 'Le renouvellement du bail et le ping vers 192.168.50.10 valident le fonctionnement du service.']
    ],
    skills: [
      ['Concevoir une solution d’infrastructure réseau', 'Définir un réseau virtuel isolé, un adressage IPv4 stable et une plage d’adresses adaptée aux clients.'],
      ['Installer, tester et déployer une solution d’infrastructure réseau', 'Installer le rôle DHCP, configurer l’étendue et déployer l’attribution automatique sur le poste client.'],
      ['Exploiter, dépanner et superviser une solution d’infrastructure réseau', 'Contrôler le bail, diagnostiquer l’attribution des paramètres réseau et vérifier la connectivité.']
    ],
    evidence: 'Le compte rendu technique présente la réalisation du service DHCP et ses contrôles. La fiche de situation complète le dossier avec le contexte, l’architecture virtuelle, les objectifs et les compétences mobilisées.'
  },
  {
    slug: 'e6-samba',
    exam: 'E6',
    number: 2,
    reportUrl: reports + 'e6-samba-compte-rendu.pdf',
    reportLabel: 'Compte rendu technique PDF',
    ficheUrl: reports + 'e6-samba.pdf',
    ficheLabel: 'Fiche de situation E6 PDF',
    category: 'Épreuve E6 · Administration systèmes & réseaux',
    title: 'Mettre en place un serveur de fichiers Samba sous Debian',
    summary: 'Déployer un partage SMB contrôlé par permissions dans un environnement virtualisé sous VMware Workstation.',
    technologies: ['VMware Workstation', 'Debian 13', 'Samba', 'SMB', 'Windows 11 Pro', 'Permissions Linux'],
    context: 'L’entreprise MNG souhaite centraliser ses documents et contrôler les droits d’accès aux fichiers. La solution comprend un serveur Debian 13 hébergeant Samba et un poste Windows 11 Professionnel, reliés au même réseau privé VMware.',
    implementation: [
      'Créer les machines virtuelles et les relier au segment LAN isolé E6-SAMBA 192.168.20.0/24.',
      'Configurer le serveur Debian en 192.168.20.10/24 et le client Windows 11 Pro en 192.168.20.20/24.',
      'Installer Samba, créer le dossier /srv/samba/partage, le groupe partage et un utilisateur autorisé.',
      'Déclarer le partage dans smb.conf, vérifier la syntaxe avec testparm et démarrer le service smbd.',
      'Tester depuis Windows la lecture, l’écriture et le refus d’accès d’un utilisateur non autorisé sur le partage SMB.'
    ],
    checks: [
      ['Accès au partage', 'Le client Windows atteint le chemin \\\\192.168.20.10\\Partage et s’authentifie avec le compte autorisé.'],
      ['Lecture et écriture', 'Le compte du groupe partage peut lire et créer des fichiers dans le dossier partagé.'],
      ['Contrôle des permissions', 'Un utilisateur non autorisé est refusé et le service Samba reste contrôlable en cas d’incident.']
    ],
    skills: [
      ['Concevoir une solution d’infrastructure réseau', 'Définir l’architecture virtuelle, l’adressage IPv4 et le périmètre d’un partage de fichiers sécurisé.'],
      ['Installer, tester et déployer une solution d’infrastructure réseau', 'Installer Samba, créer les comptes et le partage, puis le rendre accessible depuis Windows.'],
      ['Exploiter, dépanner et superviser une solution d’infrastructure réseau', 'Contrôler la syntaxe, le service, les permissions et le comportement d’un utilisateur non autorisé.']
    ],
    evidence: 'Le compte rendu technique de 19 pages présente l’architecture, le plan d’adressage, l’installation de Debian et Samba, la gestion des utilisateurs et permissions, puis les tests de connectivité, d’accès, de lecture, d’écriture et de refus d’un compte non autorisé. La fiche de situation complète le dossier avec la mise en situation et les compétences mobilisées.'
  }
]

export const allProjects = [...projects, ...e6Projects]
