import type { Certification, Education, Experience, L } from '@/types/content';

export const profile = {
  name: 'Moustapha Sambe',
  cvTitle: 'Intelligence Artificielle & Big Data',
  location: 'Paris',
  email: 'moustaphasamb719@gmail.com',
  linkedin: 'https://linkedin.com/in/mmsambe',
  github: 'https://github.com/taphacoobams',
  githubUser: 'taphacoobams',
  cv: '/cv/Moustapha-Sambe-CV.pdf',
  languages: [
    { name: { fr: 'Français', en: 'French' } satisfies L, level: 'C2' },
    { name: { fr: 'Anglais', en: 'English' } satisfies L, level: 'B2' },
  ],
  softSkills: [
    { fr: 'Curiosité', en: 'Curiosity' },
    { fr: 'Esprit d’équipe', en: 'Team spirit' },
    { fr: 'Autonomie', en: 'Autonomy' },
  ] satisfies L[],
  interests: [
    {
      fr: 'Veille technologique en Intelligence Artificielle, Big Data et Data Engineering',
      en: 'Keeping up with Artificial Intelligence, Big Data and Data Engineering',
    },
    { fr: 'Développement de projets Data et automatisation avec Python', en: 'Building data and automation projects with Python' },
    { fr: 'Lecture d’ouvrages et d’articles spécialisés', en: 'Reading specialised books and articles' },
    { fr: 'Football et sports collectifs', en: 'Football and team sports' },
    { fr: 'Exploration de nouvelles technologies Cloud et MLOps', en: 'Exploring new Cloud and MLOps technologies' },
  ] satisfies L[],
} as const;

export const experiences: Experience[] = [
  {
    id: 'socabeg',
    company: 'SOCABEG',
    role: 'Data Analyst / BI',
    location: 'Dakar',
    start: '2026-04',
    end: '2026-07',
    period: { fr: 'Avril 2026 – Juillet 2026', en: 'April 2026 – July 2026' },
    highlight: {
      fr: 'De la donnée de chantier à la décision : tableaux de bord, KPI, et le site de l’entreprise.',
      en: 'From site data to decisions: dashboards, KPIs, and the company website.',
    },
    missions: [
      {
        fr: 'Conception de tableaux de bord Power BI pour le suivi des activités des chantiers et des projets.',
        en: 'Designed Power BI dashboards to monitor construction-site and project activity.',
      },
      {
        fr: 'Collecte, structuration et analyse des données avec Excel et Power Query.',
        en: 'Collected, structured and analysed data with Excel and Power Query.',
      },
      {
        fr: 'Création d’indicateurs de performance (KPI) pour faciliter le suivi et l’aide à la décision.',
        en: 'Built key performance indicators (KPIs) to support monitoring and decision-making.',
      },
      {
        fr: 'Conception et développement du site web de l’entreprise avec React JS.',
        en: 'Designed and developed the company website with React JS.',
      },
    ],
    tags: ['Power BI', 'Excel', 'Power Query', 'KPI', 'React'],
  },
  {
    id: 'cap4lab',
    company: 'CAP4LAB',
    role: 'Data Integration Engineer',
    location: 'Paris',
    start: '2023-10',
    end: '2025-09',
    period: { fr: 'Octobre 2023 – Septembre 2025', en: 'October 2023 – September 2025' },
    highlight: {
      fr: 'Deux ans à faire circuler la donnée entre systèmes : APIs, pipelines, transformation et déploiement continu.',
      en: 'Two years moving data between systems: APIs, pipelines, transformation and continuous delivery.',
    },
    missions: [
      {
        fr: 'Conception et développement de solutions d’intégration de données et d’APIs avec MuleSoft (Anypoint Platform, Mule ESB).',
        en: 'Designed and built data and API integration solutions with MuleSoft (Anypoint Platform, Mule ESB).',
      },
      {
        fr: 'Développement et optimisation de pipelines de données dans une architecture API-Led Connectivity.',
        en: 'Developed and optimised data pipelines within an API-Led Connectivity architecture.',
      },
      {
        fr: 'Transformation, traitement et validation de données via APIs REST et DataWeave pour des besoins Data Analytics et reporting.',
        en: 'Transformed, processed and validated data through REST APIs and DataWeave for analytics and reporting needs.',
      },
      {
        fr: 'Intégration et exploitation des plateformes Salesforce, Agentforce et MongoDB.',
        en: 'Integrated and operated the Salesforce, Agentforce and MongoDB platforms.',
      },
      {
        fr: 'Développement et automatisation de workflows CI/CD avec Jenkins, GitHub/GitLab et CloudHub.',
        en: 'Developed and automated CI/CD workflows with Jenkins, GitHub/GitLab and CloudHub.',
      },
      {
        fr: 'Contribution à un projet de transformation SI dans le secteur du retail suite à une fusion d’entités : consolidation des flux, validation, tests et déploiement.',
        en: 'Contributed to an IT transformation project in retail following a merger: flow consolidation, validation, testing and deployment.',
      },
    ],
    tags: ['MuleSoft', 'Anypoint Platform', 'DataWeave', 'API-Led Connectivity', 'Salesforce', 'Agentforce', 'MongoDB', 'Jenkins', 'CloudHub'],
  },
];

export const education: Education[] = [
  {
    id: 'esgi',
    school: 'ESGI',
    degree: 'Master Intelligence Artificielle et Big Data',
    location: 'Paris',
    period: { fr: 'Janvier 2026 – Août 2028', en: 'January 2026 – August 2028' },
  },
  {
    id: 'estiam',
    school: 'ESTIAM',
    degree: 'Master Full Lifecycle API Management',
    location: 'Paris',
    period: { fr: 'Octobre 2023 – Septembre 2025', en: 'October 2023 – September 2025' },
  },
  {
    id: 'epsi',
    school: 'EPSI',
    degree: 'Bachelor DevOps CDA Full Stack',
    location: 'Paris',
    period: { fr: 'Octobre 2020 – Septembre 2023', en: 'October 2020 – September 2023' },
  },
];

/**
 * Certifications obtenues. Le CV n'en mentionne aucune : la liste reste vide tant que
 * le propriétaire n'en a pas fourni (nom exact, organisme, date, lien de vérification).
 * La section ne s'affiche que si la liste contient au moins une entrée.
 */
export const certifications: Certification[] = [];

/** Compétences listées dans le CV, regroupées comme dans le CV. */
export const cvSkills: { label: L; items: string[] }[] = [
  { label: { fr: 'Langages', en: 'Languages' }, items: ['Python', 'Java', 'R', 'SQL', 'JavaScript', 'C#', 'Scala'] },
  { label: { fr: 'Data Engineering', en: 'Data Engineering' }, items: ['ETL / ELT', 'Data Pipelines', 'Data Integration', 'Data Processing', 'Data Transformation', 'Automatisation'] },
  { label: { fr: 'Data Analysis', en: 'Data Analysis' }, items: ['Data Cleaning', 'EDA', 'Statistiques', 'KPI', 'Data Quality', 'Pandas', 'NumPy'] },
  { label: { fr: 'Data Science & ML', en: 'Data Science & ML' }, items: ['Feature Engineering', 'Classification', 'Régression', 'Scikit-learn', 'XGBoost', 'Random Forest'] },
  { label: { fr: 'Intelligence Artificielle', en: 'Artificial Intelligence' }, items: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'LLM', 'RAG', 'Generative AI', 'Agents IA'] },
  { label: { fr: 'AI Engineering', en: 'AI Engineering' }, items: ['Model Serving', 'Déploiement de modèles', 'Monitoring', 'Automatisation des workflows IA'] },
  { label: { fr: 'APIs & architecture', en: 'APIs & architecture' }, items: ['APIs REST', 'DataWeave', 'API-Led Connectivity', 'API Management', 'CI/CD'] },
  { label: { fr: 'Bases de données', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  {
    label: { fr: 'Outils & cloud', en: 'Tools & cloud' },
    items: ['GitHub', 'GitLab', 'Docker', 'Kubernetes', 'Azure', 'Power BI', 'Dataiku', 'Excel', 'Linux', 'Salesforce', 'Jupyter', 'Jenkins'],
  },
];

const EN_ITEMS: Record<string, string> = {
  Automatisation: 'Automation',
  Statistiques: 'Statistics',
  Régression: 'Regression',
  'Agents IA': 'AI agents',
  'Déploiement de modèles': 'Model deployment',
  'Automatisation des workflows IA': 'AI workflow automation',
};

export function skillLabel(item: string, locale: string): string {
  return locale === 'en' ? (EN_ITEMS[item] ?? item) : item;
}
