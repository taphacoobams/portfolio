import type { L } from '@/types/content';

const t = (fr: string, en: string): L => ({ fr, en });

export type PassionId = 'football' | 'music' | 'film' | 'tech' | 'learning';

export type Passion = {
  id: PassionId;
  title: L;
  items: L[];
  /** Projets du portfolio liés à cette passion (slugs). */
  projects?: string[];
};

/** Centres d'intérêt personnels, par grands thèmes. Aucun favori précis (artiste, film, club, joueur). */
export const passions: Passion[] = [
  {
    id: 'football',
    title: t('Football et sport', 'Football and sport'),
    items: [
      t('Football international', 'International football'),
      t('Grands championnats européens', 'Major European leagues'),
      t('Ligue des Champions', 'Champions League'),
      t('Compétitions internationales', 'International competitions'),
      t('Statistiques et performances des joueurs', 'Player statistics and performance'),
      t('Analyse tactique et stratégies', 'Tactical analysis and strategy'),
      t('Recrutement et découverte de talents', 'Recruitment and talent discovery'),
      t('Autres disciplines sportives', 'Other sports'),
    ],
    projects: ['football-intelligence', 'matchvision', 'scoutai'],
  },
  {
    id: 'music',
    title: t('Musique', 'Music'),
    items: [
      t('Découverte musicale', 'Music discovery'),
      t('Musique africaine et internationale', 'African and international music'),
      t('Artistes et albums', 'Artists and albums'),
      t('Différents genres musicaux', 'A wide range of genres'),
      t('Playlists et recommandations', 'Playlists and recommendations'),
      t('Tendances et industrie musicale', 'Music trends and industry'),
    ],
    projects: ['soundpulse', 'musicmatch-ai'],
  },
  {
    id: 'film',
    title: t('Films et séries', 'Film and series'),
    items: [
      t('Cinéma international', 'International cinema'),
      t('Films et séries', 'Films and series'),
      t('Science-fiction', 'Science fiction'),
      t('Thriller et suspense', 'Thrillers and suspense'),
      t('Animation', 'Animation'),
      t('Documentaires', 'Documentaries'),
      t('Univers cinématographiques et scénarios', 'Cinematic universes and storytelling'),
    ],
  },
  {
    id: 'tech',
    title: t('Technologie et innovation', 'Technology and innovation'),
    items: [
      t('Intelligence artificielle', 'Artificial intelligence'),
      t('Data Science', 'Data Science'),
      t('Data Engineering', 'Data Engineering'),
      t('IA générative', 'Generative AI'),
      t('Développement logiciel', 'Software development'),
      t('Cloud et MLOps', 'Cloud and MLOps'),
      t('Nouvelles technologies', 'Emerging technologies'),
    ],
  },
  {
    id: 'learning',
    title: t('Découverte et apprentissage', 'Discovery and learning'),
    items: [
      t('Lecture', 'Reading'),
      t('Culture générale', 'General knowledge'),
      t('Découverte de nouvelles idées', 'Exploring new ideas'),
      t('Veille technologique', 'Tech watch'),
      t('Apprentissage continu', 'Continuous learning'),
    ],
  },
];
