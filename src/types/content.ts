export type Locale = 'fr' | 'en';

/** Texte localisé. */
export type L = Record<Locale, string>;

export type ProjectCategory =
  | 'analytics'
  | 'data-engineering'
  | 'data-science'
  | 'ai'
  | 'automation'
  | 'full-stack'
  | 'client';

export type ProjectStatus = 'live' | 'completed' | 'prototype' | 'in-progress' | 'offline';

export type CoverTheme = 'pitch' | 'sound';

export type Provenance = 'personal' | 'client';

export type ArchitectureNode = {
  id: string;
  label: string;
  /** Colonne du diagramme (0 = sources). */
  layer: number;
  note?: L;
};

export type ProjectResult = {
  label: L;
  value: string;
  /** D'où vient le chiffre (fichier du dépôt, README…). Obligatoire : aucun chiffre sans source. */
  source: string;
};

export type ModelMetric = {
  model: string;
  accuracy: number;
  f1: number;
  rocAuc: number;
  cvF1: number;
};

export type Project = {
  slug: string;
  title: string;
  provenance: Provenance;
  categories: ProjectCategory[];
  /** Facultatif : sans statut, aucune étiquette n'est affichée. */
  status?: ProjectStatus;
  year: string;
  sector: L;
  summary: L;
  /** Les champs ci-dessous alimentent la page détaillée. */
  problem?: L;
  goals?: L[];
  solution?: L;
  role: L;
  features?: { title: L; text: L }[];
  architecture?: { nodes: ArchitectureNode[]; edges: [string, string][]; caption: L };
  stack: { label: L; items: string[] }[];
  steps?: L[];
  results?: ProjectResult[];
  modelMetrics?: { source: string; caption: L; rows: ModelMetric[] };
  limits?: L;
  image?: string;
  imageAlt?: L;
  /** Illustration générée quand il n'y a pas de capture : terrain (football) ou onde sonore (musique). */
  cover?: CoverTheme;
  demo?: string;
  repo?: string;
  /** Dépôt privé : sans `repo`, une simple mention ; avec `repo`, le lien est affiché avec la mention « privé ». */
  repoPrivate?: boolean;
  featured?: boolean;
  /** Projet « phare » avec page détaillée complète. */
  caseStudy?: boolean;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  period: L;
  missions: L[];
  highlight: L;
  tags: string[];
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: L;
};

export type Certification = {
  name: string;
  issuer: string;
  /** Mois d'obtention, format AAAA-MM. */
  date: string;
  /** Lien de vérification public (Credly, Coursera, éditeur…). */
  url?: string;
};

export type Domain = {
  id: string;
  title: string;
  lead: L;
  items: string[];
  projects: string[];
};
