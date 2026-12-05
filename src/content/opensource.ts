import type { L } from '@/types/content';

export type ExternalRepo = {
  repo: string;
  license: string;
  domain: string;
  why: L;
};

/**
 * Références externes étudiées. Vérifiées le 2026-12-05 via l'API GitHub (actives, licence identifiée).
 * Ce ne sont PAS des réalisations ni des contributions.
 */
export const openSource: ExternalRepo[] = [
  { repo: 'duckdb/duckdb', license: 'MIT', domain: 'Data Engineering', why: { fr: 'SQL analytique embarqué, sans serveur : idéal pour prototyper un entrepôt local.', en: 'Embedded analytical SQL, no server: ideal for prototyping a local warehouse.' } },
  { repo: 'pola-rs/polars', license: 'MIT', domain: 'Data Processing', why: { fr: 'DataFrames en Rust et évaluation paresseuse : ce que Pandas devient à grande échelle.', en: 'Rust DataFrames with lazy evaluation: what Pandas becomes at scale.' } },
  { repo: 'dbt-labs/dbt', license: 'Apache-2.0', domain: 'Data Engineering', why: { fr: 'Transformations ELT versionnées et testées comme du code.', en: 'ELT transformations versioned and tested like code.' } },
  { repo: 'apache/airflow', license: 'Apache-2.0', domain: 'Orchestration', why: { fr: 'Orchestrer des pipelines planifiés : la suite logique des flux d’intégration.', en: 'Orchestrating scheduled pipelines: the natural next step after integration flows.' } },
  { repo: 'mlflow/mlflow', license: 'Apache-2.0', domain: 'AI Engineering', why: { fr: 'Suivi d’expériences et registre de modèles, ce qui manquait à mes comparaisons manuelles.', en: 'Experiment tracking and model registry, what my manual comparisons lacked.' } },
  { repo: 'shap/shap', license: 'MIT', domain: 'Explainable AI', why: { fr: 'La bibliothèque d’explicabilité utilisée dans BurnoutCheck.', en: 'The explainability library used in BurnoutCheck.' } },
  { repo: 'run-llama/llama_index', license: 'MIT', domain: 'RAG', why: { fr: 'Indexation et récupération documentaire pour les LLM.', en: 'Document indexing and retrieval for LLMs.' } },
  { repo: 'langchain-ai/langgraph', license: 'MIT', domain: 'AI Agents', why: { fr: 'Agents modélisés comme des graphes d’états, avec reprise et contrôle humain.', en: 'Agents modelled as state graphs, with resumption and human control.' } },
  { repo: 'evidentlyai/evidently', license: 'Apache-2.0', domain: 'ML Monitoring', why: { fr: 'Détecter la dérive des données et évaluer un modèle après sa mise en production.', en: 'Detecting data drift and evaluating a model after it ships.' } },
  { repo: 'apache/superset', license: 'Apache-2.0', domain: 'Data Visualization', why: { fr: 'La BI open source, à comparer avec mon usage de Power BI.', en: 'Open-source BI, to compare with my use of Power BI.' } },
];
