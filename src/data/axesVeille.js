export const axesVeille = [
  {
    titre: 'IA appliquée aux réseaux',
    mecanisme: 'L’IA peut rapprocher les mesures et les alertes de plusieurs équipements pour détecter une anomalie ou proposer une cause probable. Cette aide à l’exploitation est appelée AIOps.',
    exemple: 'Une application ralentit. En comparant le délai de réponse du serveur et les pertes de paquets sur son lien réseau, un agent peut orienter le diagnostic vers le lien.',
    controle: 'Je vérifie l’heure des mesures et l’hypothèse sur le terrain. Si un agent peut aussi agir, je définis les opérations autorisées et le test qui confirmera le rétablissement du service.',
    reference: 'ETSI · Assurance réseau prédictive (PDF)',
    url: 'https://www.etsi.org/deliver/etsi_gs/ZSM/001_099/023/01.01.01_60/gs_ZSM023v010101p.pdf'
  },
  {
    titre: 'Automatisation de l’administration',
    mecanisme: 'Une démarche « zero-touch » vise à réduire les interventions manuelles. Avec GitOps, par exemple, un contrôleur compare l’état réel du service à la configuration enregistrée dans Git.',
    exemple: 'Un service Kubernetes doit conserver trois instances. Si la configuration est modifiée directement dans le cluster, Argo CD peut réappliquer la valeur prévue dans Git lorsque l’autocorrection est activée.',
    controle: 'Je fais relire la modification, je la teste sur un périmètre réduit et je prévois le retour à la version précédente. Une erreur dans le modèle peut se propager à chaque déploiement.',
    reference: 'Argo CD · Synchronisation automatique',
    url: 'https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/'
  },
  {
    titre: 'SDN & virtualisation',
    mecanisme: 'Dans un réseau programmable (SDN), le contrôleur décide des règles de transfert et les équipements les appliquent. La virtualisation permet aussi d’exécuter une fonction réseau, comme un pare-feu, dans une machine virtuelle.',
    exemple: 'Avec TeraFlowSDN, un commutateur ajouté dans un centre de données reçoit sa configuration selon le rôle qui lui a été attribué. Ce rôle détermine comment il s’insère dans le réseau.',
    controle: 'Je vérifie la compatibilité du matériel, puis je teste les communications autorisées et l’isolement entre VLAN. Une configuration acceptée par le contrôleur doit encore être validée depuis un poste client.',
    reference: 'IRTF · Architecture du SDN (RFC 7426)',
    url: 'https://www.rfc-editor.org/rfc/rfc7426.html'
  },
  {
    titre: 'Cloud, 5G & 6G',
    mecanisme: 'Les services peuvent être répartis entre le site de l’entreprise et le cloud. Le calcul en périphérie (edge computing) rapproche certains traitements des utilisateurs pour réduire le trajet des données.',
    exemple: 'Dans un atelier connecté en 5G, une caméra pourrait transmettre ses images à un serveur sur place. Seuls les résultats du contrôle qualité seraient ensuite envoyés vers le cloud.',
    controle: 'Je mesure le délai de bout en bout et je vérifie ce qui reste disponible si la liaison au cloud tombe. Pour la 6G, je distingue les essais annoncés des services déjà exploitables.',
    reference: 'ETSI · Le calcul en périphérie des réseaux',
    url: 'https://www.etsi.org/technical-groups/mec/'
  },
  {
    titre: 'Zero Trust & cybersécurité',
    mecanisme: 'Dans une architecture Zero Trust, l’accès à une ressource dépend de l’identité et des droits vérifiés pour la demande. Ce contrôle s’applique aussi à un agent logiciel capable de modifier le réseau.',
    exemple: 'Un agent de supervision reçoit le droit de lire l’état des interfaces du commutateur. Une autorisation distincte réserve les changements de VLAN à l’agent chargé de la configuration.',
    controle: 'Je définis le périmètre et la durée des droits, je conserve la trace des changements et je teste leur révocation. Je dois pouvoir retrouver qui a modifié un équipement et interrompre les actions de cet agent.',
    reference: 'NIST · Architecture Zero Trust (SP 800-207)',
    url: 'https://csrc.nist.gov/pubs/sp/800/207/final'
  },
  {
    titre: 'Impact sur le métier',
    mecanisme: 'Avec le pilotage par l’intention, l’administrateur exprime le résultat attendu. Le système traduit cet objectif en actions et compare le service obtenu à celui qui a été demandé.',
    exemple: 'Pour maintenir l’accès à un partage de fichiers, l’équipe peut autoriser la bascule sur une liaison de secours. Un test depuis un poste utilisateur vérifie ensuite que le partage répond.',
    controle: 'Je choisis le test de réussite, les changements que le système peut effectuer seul et le moment où l’équipe reprend la main. Le suivi porte ainsi sur le service rendu à l’utilisateur.',
    reference: 'IRTF · Le pilotage par l’intention (RFC 9315)',
    url: 'https://www.rfc-editor.org/rfc/rfc9315.html'
  }
]
