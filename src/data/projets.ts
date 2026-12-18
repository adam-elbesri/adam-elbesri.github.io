import type { ImageMetadata } from 'astro';
import examenCivique from '../assets/projets/examen-civique.webp';
import obdLogger from '../assets/projets/obd-logger.webp';
import tubevault from '../assets/projets/tubevault.svg?url';
import type { Couleur } from './site';

export interface Projet {
  nom: string;
  resume: string;
  technos: string[];
  code: string;
  demo?: string;
  article?: string;
  couleur: Couleur;
  // Un visuel par projet : capture d'écran ou icône.
  capture?: { image: ImageMetadata; alt: string };
  icone?: string;
}

export const projets: Projet[] = [
  {
    nom: 'Examen civique',
    couleur: 'ciel',
    capture: { image: examenCivique, alt: 'Accueil d’Examen civique : une question d’essai sur la devise de la République et l’entraînement par thème.' },
    resume:
      'PWA gratuite pour préparer l’examen civique français. On y révise les 258 questions officielles par thème, puis on se teste avec un examen blanc de 40 questions en 45 minutes.',
    technos: ['JavaScript', 'HTML', 'CSS', 'PWA'],
    code: 'https://github.com/adam-elbesri/examencivique',
    demo: 'https://adam-elbesri.github.io/examencivique/',
    article: 'reussir-examen-civique',
  },
  {
    nom: 'OBD Logger',
    couleur: 'jaune',
    capture: { image: obdLogger, alt: 'Écran en direct d’OBD Logger avec la vitesse, le régime, la température et la consommation, alimenté par le simulateur.' },
    resume:
      'Enregistre les données moteur d’une voiture depuis le navigateur, via un dongle ELM327 Bluetooth. Fonctionne hors ligne, exporte les trajets en CSV ou JSON, et embarque un simulateur pour l’essayer sans voiture.',
    technos: ['TypeScript', 'Web Bluetooth', 'IndexedDB', 'PWA', 'Vitest'],
    code: 'https://github.com/adam-elbesri/obd-logger',
    demo: 'https://adam-elbesri.github.io/obd-logger/',
  },
  {
    nom: 'TubeVault',
    couleur: 'rose',
    icone: tubevault,
    resume:
      'Extension Firefox pour sauvegarder, organiser et retrouver ses vidéos YouTube. Chaque version est signée par Mozilla et publiée automatiquement.',
    technos: ['JavaScript', 'WebExtensions', 'GitHub Actions'],
    code: 'https://github.com/adam-elbesri/tubevault',
  },
];
