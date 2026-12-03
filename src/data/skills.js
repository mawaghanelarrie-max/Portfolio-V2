export const skills = [
  { domain: 'Réseaux', name: 'Cisco IOS', details: 'Segmenter le réseau en VLAN, router le trafic et distribuer les adresses des postes par DHCP.', route: '/projets/infrastructure-reseau', linkLabel: 'Consulter la maquette Cisco' },
  { domain: 'Systèmes', name: 'Windows Server', details: 'Déployer Active Directory et DNS pour donner accès aux ressources du domaine.', route: '/projets/infrastructure-reseau', linkLabel: 'Retrouver les services du domaine' },
  { domain: 'Virtualisation', name: 'Proxmox et OPNsense', details: 'Relier les machines virtuelles aux bons ponts réseau et organiser les flux entre le LAN et le WAN.', route: '/projets/infrastructure-proxmox', linkLabel: 'Voir l’infrastructure Proxmox' },
  { domain: 'Systèmes', name: 'Linux et Debian', details: 'Administrer des services sous Debian, configurer les comptes et les partages Samba, puis vérifier leur accès depuis Windows.', route: '/projets/infrastructure-proxmox', linkLabel: 'Voir les services déployés' },
  { domain: 'Gestion de parc', name: 'GLPI', details: 'Installer l’application, préparer la base MariaDB et contrôler l’accès à l’interface web.', route: '/projets/infrastructure-proxmox', linkLabel: 'Consulter le cas GLPI' },
  { domain: 'Supervision', name: 'Zabbix', details: 'Je travaille sur les agents, les seuils de déclenchement et les alertes pour suivre la disponibilité des équipements.' },
]
