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
    category: 'Réseau et identité',
    title: 'Infrastructure réseau Cisco',
    summary: 'Relier deux VLAN, distribuer les adresses IP et donner accès aux services Linux et Windows.',
    technologies: ['Cisco IOS', '802.1Q', 'DHCP', 'NAT/PAT', 'Samba', 'Active Directory', 'DNS'],
    context: 'Le scénario prévoit environ 90 utilisateurs. Le réseau doit relier les postes et les serveurs, fournir un accès à Internet et permettre aux utilisateurs de se connecter au domaine.',
    diagram: {
      origin: 'Routeur Cisco · liaison WAN vers Internet',
      link: 'Trunk 802.1Q sur Fa0/24',
      junction: 'Commutateur Cisco',
      branches: [
        ['VLAN 2', 'Postes et Windows Server · AD DS et DNS'],
        ['VLAN 3', 'Serveur Linux · FTP et Samba']
      ]
    },
    architecture: [
      ['Routeur et commutateur Cisco', 'Le port Fa0/24 du commutateur transporte les VLAN 1, 2 et 3 sur un trunk 802.1Q. Les sous-interfaces G0/1.2 et G0/1.3 du routeur assurent le routage. Son interface WAN G0/0 reçoit son adresse par DHCP.'],
      ['VLAN 2 · Postes et domaine', 'Le réseau 192.168.2.0/24 accueille les postes et Windows Server, avec 192.168.2.254 comme passerelle. Le serveur fournit Active Directory Domain Services et la résolution de noms interne.'],
      ['VLAN 3 · Services Linux', 'Le réseau 192.168.3.0/24, de passerelle 192.168.3.254, héberge les services de partage SMB avec Samba et de transfert FTP avec vsftpd.']
    ],
    implementation: [
      'Raccorder les équipements, accéder aux consoles avec PuTTY et affecter les ports du commutateur aux VLAN.',
      'Configurer les sous-interfaces du routeur, les pools DHCP et le NAT/PAT pour partager l’accès Internet.',
      'Déployer Samba et vsftpd sous Linux. Sur Windows Server, fixer l’adresse IP, installer AD DS et DNS, puis créer les utilisateurs et groupes.'
    ],
    observationTitle: 'Rétablir l’accès à Internet',
    observation: 'Le compte rendu attribue le rétablissement de l’accès Internet au regroupement des listes de contrôle du NAT en page 8. Le script de la page 9 conserve trois listes. Pour reproduire la recette, il faut identifier la configuration effectivement testée.',
    checks: [
      ['Segmentation et adressage', 'Le compte rendu indique que le trunk était actif, que les clients recevaient leur adresse par DHCP et que les deux VLAN communiquaient via le routeur.'],
      ['Services utilisateurs', 'Les vérifications rapportées couvrent l’accès à Internet, les partages SMB, le transfert FTP, la résolution DNS et l’accès au domaine.']
    ],
    e5: [
      ['Gestion du patrimoine', 'L’affectation des sous-réseaux et la création des comptes et groupes du domaine décrivent les ressources et habilitations du laboratoire.'],
      ['Traitement d’un incident', 'La fiche relie le dysfonctionnement du NAT à sa correction et au contrôle de la connectivité.'],
      ['Mise à disposition d’un service', 'Les tests depuis les postes vérifient que l’adressage, le domaine et les services de fichiers sont accessibles.']
    ],
    evidence: 'Les pages 14 et 15 présentent les tests du TP. Les pools DHCP des pages 8 et 9 annoncent un DNS public, alors que le poste du domaine décrit en page 13 utilise le DNS interne. Un bail client, un essai de résolution du domaine et la configuration NAT finale permettraient de lever ces deux écarts.'
  },
  {
    slug: 'infrastructure-proxmox',
    reportUrl: reports + 'infrastructure-proxmox.pdf',
    contribution: 'Dans ce binôme, j’ai pris en charge Windows Server 2022, le bureau à distance avec RDS et l’environnement Linux sous WSL2. L’autre membre du groupe s’occupait d’OPNsense et des services Linux. Le compte rendu situe cette répartition en couverture et présente ma partie en page 8.',
    category: 'Virtualisation sous Proxmox',
    title: 'TP Infrastructure',
    summary: 'Héberger des services Debian et Windows sur un même hôte et rétablir la connectivité d’une machine virtuelle.',
    technologies: ['Proxmox', 'OPNsense', 'Debian', 'GLPI', 'Windows Server 2022', 'RDS', 'WSL2'],
    context: 'Ce TP regroupe le routage, la gestion de parc, le partage de fichiers et le bureau à distance dans des machines virtuelles distinctes. Les postes Windows doivent atteindre les services du LAN.',
    diagram: {
      origin: 'VM OPNsense · passerelle vers le WAN',
      link: 'Interface LAN',
      junction: 'Pont du LAN sous Proxmox',
      branches: [
        ['VM Debian', 'Partage de fichiers Samba'],
        ['VM Debian', 'FTP et interface web GLPI'],
        ['VM Windows Server 2022', 'Bureau à distance et WSL2']
      ]
    },
    architecture: [
      ['OPNsense', 'La machine virtuelle relie le réseau local au WAN et assure le rôle de pare-feu et de passerelle.'],
      ['Deux serveurs Debian', 'Le premier héberge le partage Samba. Le second regroupe vsftpd et GLPI avec Apache, MariaDB et PHP.'],
      ['Windows Server 2022', 'Le serveur fournit le bureau à distance avec RDS et héberge un environnement Ubuntu sous WSL2.']
    ],
    implementation: [
      'Créer les machines virtuelles dans Proxmox, raccorder leurs interfaces aux ponts réseau et configurer le WAN et le LAN sur OPNsense.',
      'Créer les utilisateurs, groupes et partages Samba. Configurer vsftpd, puis vérifier la connexion depuis Windows.',
      'Mettre en place la base de données et l’interface web de GLPI. Configurer RDS et WSL2 sur Windows Server.'
    ],
    observationTitle: 'Identifier deux causes de perte de réseau',
    observation: 'La VM Windows était reliée au mauvais pont virtuel. Son raccordement au pont du LAN a rétabli la communication locale. Lors d’une autre interruption, le redémarrage d’OPNsense a rendu la passerelle Internet disponible aux VM.',
    checks: [
      ['Services réseau', 'La fiche rapporte une connexion au partage Samba et au FTP depuis Windows, ainsi que l’accès à l’interface web de GLPI.'],
      ['Systèmes', 'Le bureau à distance et Ubuntu sous WSL2 sont indiqués comme opérationnels. Les corrections annexes portent sur les sources APT, la compatibilité PHP/GLPI et la configuration de vsftpd.']
    ],
    e5: [
      ['Gestion du patrimoine', 'Les rôles des machines virtuelles et les groupes qui accèdent à Samba sont identifiés.'],
      ['Traitement d’un incident', 'La perte de connectivité de Windows a été diagnostiquée puis corrigée au niveau du pont réseau.'],
      ['Mise à disposition d’un service', 'La recette décrite couvre le partage de fichiers, l’interface GLPI et le bureau à distance.']
    ],
    evidence: 'Le PDF illustré présente Samba en page 5, FTP et GLPI en pages 6 et 7, puis Windows et l’accès distant en page 8. La page 10 regroupe les essais de la maquette. Un relevé avant et après correction compléterait le diagnostic du pont réseau.'
  },
  {
    slug: 'serveur-nas',
    reportUrl: reports + 'serveur-nas.pdf',
    documentNote: 'Support de laboratoire anonymisé intégré au portfolio. Il documente la maquette et les contrôles du stockage ; la contribution personnelle à ce travail reste à préciser.',
    category: 'Stockage et partage',
    title: 'Serveur NAS virtualisé en RAID 0',
    summary: 'Centraliser des documents sur un NAS de laboratoire et étudier les limites d’un volume réparti sur deux disques.',
    technologies: ['VMware Workstation', 'DSM 7.1', 'RAID 0', 'SMB'],
    context: 'Dans le scénario étudié, les documents sont dispersés sur plusieurs postes. Le cahier des charges cite TrueNAS en page 4. Les captures des pages 6 à 8 montrent une réalisation avec Synology DSM 7.1 : c’est cet environnement qui est décrit ici.',
    diagram: {
      origin: 'VM NAS · VMware Workstation',
      link: 'Stockage géré par DSM 7.1',
      junction: 'Groupe de stockage RAID 0',
      branches: [
        ['Disque virtuel 1', 'Membre du groupe'],
        ['Disque virtuel 2', 'Membre du groupe']
      ],
      pending: 'Accès prévu depuis Windows via SMB. La lecture et l’écriture sur le partage restent à documenter.'
    },
    architecture: [
      ['Hôte VMware Workstation', 'Une machine virtuelle dédiée héberge le système du NAS. Deux disques virtuels lui sont rattachés pour le stockage.'],
      ['DSM 7.1 et RAID 0', 'Le gestionnaire de stockage répartit les données entre les deux disques du groupe. DSM permet d’en consulter l’état.'],
      ['Poste client Windows', 'Le partage SMB et les permissions d’un compte dédié font partie des objectifs de la maquette.']
    ],
    implementation: [
      'Créer la VM et lui attribuer le matériel virtuel nécessaire, dont les deux disques de données.',
      'Préparer le chargeur de démarrage, installer DSM 7.1 et vérifier l’accès au bureau d’administration.',
      'Créer le groupe RAID 0 dans le gestionnaire de stockage et vérifier son état sur le tableau de bord DSM.'
    ],
    observationTitle: 'Comprendre le choix du RAID 0',
    observation: 'Le RAID 0 répartit les données sans redondance. La perte d’un seul disque peut rendre tout le volume inutilisable. Dans cette maquette, le contrôle du volume illustre la gestion du stockage. Une sauvegarde séparée et un essai de restauration resteraient à prévoir pour des documents d’entreprise.',
    reference: {
      label: 'Types de RAID et tolérance aux pannes · documentation Synology',
      url: 'https://kb.synology.com/fr-fr/DSM/help/DSM/StorageManager/storage_pool_what_is_raid'
    },
    checks: [
      ['Stockage', 'Le compte rendu confirme que DSM était accessible, que les deux disques étaient intégrés et que le groupe RAID 0 avait été créé.'],
      ['Accès utilisateur', 'Le partage SMB figure parmi les objectifs. Les résultats publiés portent sur DSM et le stockage. Une lecture et une écriture depuis Windows avec un compte dédié restent à documenter.']
    ],
    e5: [
      ['Gestion du patrimoine', 'La fiche identifie les ressources de stockage et décrit le contrôle de leur état dans DSM.'],
      ['Mise à disposition d’un service', 'Le déploiement du NAS est décrit. Les tests côté utilisateur restent à joindre pour établir la recette du partage.']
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
