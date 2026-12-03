const reports = import.meta.env.BASE_URL + 'comptes-rendus/'

export const projects = [
  {
    slug: 'infrastructure-reseau',
    reportUrl: reports + 'infrastructure-reseau.pdf',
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
    observation: 'La configuration initiale associait plusieurs listes de contrôle d’accès au NAT sur l’interface WAN. Le regroupement des réseaux concernés dans une même règle de traduction avec surcharge a permis de rétablir l’accès.',
    checks: [
      ['Segmentation et adressage', 'Le compte rendu indique que le trunk était actif, que les clients recevaient leur adresse par DHCP et que les deux VLAN communiquaient via le routeur.'],
      ['Services utilisateurs', 'Les vérifications rapportées couvrent l’accès à Internet, les partages SMB, le transfert FTP, la résolution DNS et l’accès au domaine.']
    ],
    e5: [
      ['Gestion du patrimoine', 'L’affectation des sous-réseaux et la création des comptes et groupes du domaine décrivent les ressources et habilitations du laboratoire.'],
      ['Traitement d’un incident', 'La fiche relie le dysfonctionnement du NAT à sa correction et au contrôle de la connectivité.'],
      ['Mise à disposition d’un service', 'Les tests depuis les postes vérifient que l’adressage, le domaine et les services de fichiers sont accessibles.']
    ],
    evidence: 'Pour étayer la recette, ajouter un relevé daté des VLAN et des résultats anonymisés d’attribution DHCP et de résolution DNS depuis un poste client.'
  },
  {
    slug: 'infrastructure-proxmox',
    reportUrl: reports + 'infrastructure-proxmox.pdf',
    category: 'Virtualisation et support',
    title: 'Infrastructure virtualisée sous Proxmox',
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
    evidence: 'Un schéma daté des raccordements et un relevé anonymisé du test depuis Windows permettraient de suivre le diagnostic avant et après correction. Le compte rendu décrit l’installation de GLPI. Un historique de tickets reste à documenter.'
  },
  {
    slug: 'serveur-nas',
    reportUrl: reports + 'serveur-nas.pdf',
    category: 'Stockage et partage',
    title: 'Serveur NAS virtualisé en RAID 0',
    summary: 'Centraliser des documents sur un NAS de laboratoire et étudier les limites d’un volume réparti sur deux disques.',
    technologies: ['VMware Workstation', 'DSM 7.1', 'RAID 0', 'SMB'],
    context: 'Dans le scénario étudié, les documents sont dispersés sur plusieurs postes et échangés manuellement. Le projet vise à les rendre accessibles depuis Windows via un partage centralisé.',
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
    evidence: 'Pour compléter la fiche, joindre une capture anonymisée du groupe de stockage et les résultats des tests SMB avec un compte autorisé et un compte sans habilitation.'
  }
]
