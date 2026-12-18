import jae from '../assets/clients/jae.svg';
import laserMaintenance from '../assets/clients/laser-maintenance.svg';
import msf from '../assets/clients/msf.svg';
import suez from '../assets/clients/suez.svg';

interface Experience {
  client: string;
  logo?: typeof msf;
  poste: string;
  periode: string;
  contexte: string;
  points: string[];
  technos: string;
}

export const titre = 'Développeur full stack PHP, Symfony et React';

export const experiences: Experience[] = [
  {
    client: 'Mission en cours',
    poste: 'Développeur full stack Symfony/React',
    periode: 'Depuis 2025',
    contexte: 'Application métier, en équipe agile.',
    points: [
      'Développement d’interfaces React et d’API Symfony',
      'Refonte d’interface et évolution de l’architecture',
      'Intégration d’API externes et traitements asynchrones',
      'Tests automatisés, intégration continue et documentation',
      'Développement assisté par IA (assistants de code, MCP)',
    ],
    technos: 'PHP, Symfony, React, PostgreSQL, Docker, PHPUnit, Jest',
  },
  {
    client: 'Médecins Sans Frontières',
    logo: msf,
    poste: 'Développeur full stack Symfony/JS',
    periode: '2024 à 2025',
    contexte: 'Fusion des applications de MSF Logistique et MSF Supply en un seul portail de commande, avec une API reliée à l’ERP. Équipe de 6.',
    points: [
      'Workflows de suivi des commandes et des expéditions',
      'Filtres sur mesure avec API Platform, import et export CSV',
      'Ateliers client et réunions de suivi des anomalies',
      'CI/CD GitLab, smoke tests d’API et optimisation des performances',
    ],
    technos: 'PHP 8, Symfony, API Platform, Twig, RabbitMQ, PostgreSQL, Docker, Ansible, PHPStan, Rector, PHPUnit',
  },
  {
    client: 'SUEZ, Circular Chain',
    logo: suez,
    poste: 'Développeur full stack Symfony/React',
    periode: '2023 à 2024',
    contexte: 'Outil de traçage des déchets : construction en équipe de 9, puis maintenance applicative en équipe de 3.',
    points: [
      'Contact privilégié du client pendant la maintenance',
      'Système d’alertes, nouvelles traces de suivi et import CSV en masse',
      'Requêtes SQL natives avec opérateurs JSON',
      'Macro-chiffrage de la V2, documentation technique et passation',
    ],
    technos: 'PHP 8, Symfony, React, API Platform, EasyAdmin, RabbitMQ, PostgreSQL, Docker, Azure DevOps, SonarQube',
  },
  {
    client: 'Fondation JAE',
    logo: jae,
    poste: 'Développeur full stack Laravel/Vue.js',
    periode: '2022',
    contexte: 'Refonte de Parcouréo, plateforme d’orientation professionnelle, d’un framework maison vers Laravel. Équipe de 3.',
    points: [
      'Passerelle entre anciens et nouveaux comptes utilisateurs, anonymisation des données',
      'Documentation interactive de l’API Catch’up',
      'Journalisation complète et restrictions d’accès par rôle',
    ],
    technos: 'PHP 8, Laravel, Vue.js, PostgreSQL, Docker, GitLab, PHPUnit',
  },
  {
    client: 'Laser Maintenance',
    logo: laserMaintenance,
    poste: 'Développeur web WordPress',
    periode: '2021',
    contexte: 'Maintenance et évolution de 3 sites vitrines en autonomie.',
    points: [
      'Simulateur de coût d’impression pour les futurs clients',
      'Migration des trois sites d’OVH vers Hostinger, après un audit complet',
      'Première place sur Google sur les mots-clés cibles, avec des centaines de pages générées par templates',
    ],
    technos: 'PHP 7, WordPress, jQuery, MySQL',
  },
];

export const competences = [
  { domaine: 'Back-end', liste: 'PHP 8, Symfony, API Platform, Laravel' },
  { domaine: 'Front-end', liste: 'React, JavaScript, Vue.js, Twig' },
  { domaine: 'Données et messages', liste: 'PostgreSQL, MySQL, RabbitMQ' },
  { domaine: 'Qualité', liste: 'PHPUnit, Jest, PHPStan, Rector, SonarQube' },
  { domaine: 'Livraison', liste: 'Docker, GitLab CI/CD, Azure DevOps, Ansible' },
];

export const formations = [
  { nom: 'Préparation à la certification Symfony', lieu: 'SensioLabs' },
  { nom: 'Master Données et systèmes connectés', lieu: 'Université Jean Monnet, 2023' },
  { nom: 'Licence informatique', lieu: 'Université Claude Bernard Lyon 1, 2021' },
];

export const langues = ['Français', 'Anglais', 'Arabe', 'Russe'];
