# 02 — Catalogue des projets

> **Révisions demandées par le propriétaire (5 décembre 2026)** — elles priment sur la suite du document :
> - Formulaire de contact envoyé par **EmailJS** (côté client, clé publique) au lieu d'un Route Handler + Resend.
> - **Un seul jeu**, sans thème data : *Sahel Run*, course infinie dans l'esprit du jeu hors ligne de Chrome (sauter, se baisser, obstacles au sol et oiseaux, vitesse croissante, record local). Les cinq jeux et les quatre démos du Lab sont retirés.
> - **Section « Six domaines » supprimée** ; les compétences du CV sont listées dans « Profil ».
> - **Projets et GitHub** : uniquement les projets data/IA, plus deux projets web (SOCABEG, Yoon Express ; dépôts `portfolio` et `greenmarket` côté GitHub).
> - **Expériences** : missions sans puces.
> - **Hero** : intitulés animés en machine à écrire (s'écrit, s'efface, le suivant s'écrit), comme sur l'ancien portfolio.
> - **Démo BurnoutCheck retirée** : `burnoutcheck.vercel.app` sert une autre application (« Open Hearts — Burnout Self-Assessment »), pas le projet du dépôt.
> - **SenGeoMap** : dépôt privé, plus de lien GitHub.


Source de vérité dans le code : `src/content/projects.ts` (bilingue, typé). Ce document résume ce qui est publié et pourquoi.

Légende provenance : **P** = projet personnel · **C** = projet client / studio HypeTech Digital · **X** = référence externe (non réalisée par moi).

## Projets personnels (P)

| Slug | Projet | Catégories | Statut | Démo | Code | Ce qui est vérifié |
|---|---|---|---|---|---|---|
| burnoutcheck | BurnoutCheck | Data Science, AI, Full Stack | Terminé (fév. 2026) | burnoutcheck.vercel.app | public | 4 modèles comparés (LR, RF, XGBoost, CatBoost), CV 5 plis, SHAP, FastAPI, React. Métriques issues de `models/model_metadata.json` |
| dakar-urban-traffic | Dakar Urban Traffic | Data Engineering, Data Science, Analytics | Prototype | — | public | ETL Overpass → GeoPandas/Shapely → PostGIS, FastAPI, RF vs régression linéaire (RMSE 19,3 vs 117,9) **sur trafic simulé** |
| frontieres-api | Frontières API | Data Engineering, Full Stack | En ligne (Render) | — | public | Express + PostGIS, index GIST/B-tree/GIN trigram, Helmet, rate limiting, Jest |
| sengeomap | SenGeoMap | Analytics, Full Stack | En ligne | sengeomap.vercel.app | public | React, Leaflet, Turf.js, Recharts, i18next, consomme Frontières API |
| applypilot | ApplyPilot | AI, Automation, Full Stack | Phases 0 à 10 implémentées | — | privé | Matching CV/offre explicable, adaptation de CV sans invention, Autopilot, Gmail lecture seule, extension Chrome, IA optionnelle (Anthropic/OpenAI/Gemini) |
| inside-dakar | Inside Ndakarou | Data Engineering, Full Stack | En développement | — | privé | Next.js 16 + Three.js, 110 392 bâtiments OSM, voirie réelle, missions, scores validés serveur |
| wutiko | Wutiko | Full Stack | En développement | — | privé | Monorepo Next.js / Express / Prisma / PostgreSQL, paiement Bictorys, 83 tests d'intégration |
| geosenegal-play | GeoSenegal Play | Full Stack | En ligne | geogamesgalsen.vercel.app | privé | Next.js, MapLibre, Prisma, PWA |

## Projets clients (C) — HypeTech Digital
Rôle affiché : « réalisé dans le cadre du studio HypeTech Digital ; dépôt hébergé sur mon compte GitHub ». SOCABEG est l'exception : rôle confirmé par le CV.

SOCABEG · Yoon Express · Rentyx · MagouGlow Shop · L'Envers des Dunes · Sénégal Nautique · Fanora · Nayari · Yoka Lounge · Noppal Jaay (démo injoignable) · Jontado Beads · Sénémaille · AALAM Sénégal · Kërgui Services · O.S.P.E.S · Jotali Hub · Gnufoo.

Les descriptions sont reprises de `hypetech-digital/lib/projects.ts` (elles-mêmes issues des README). Aucune métrique commerciale.

Écartés : Khalil Collection (démo injoignable, aucun dépôt trouvé), Aztech et GreenMarket (pas de description vérifiable).

## Open Source Explorations (X)
Sélection vérifiée le 5 décembre 2026 via l'API GitHub (activité récente, licence identifiée). Présentés comme **références étudiées**, jamais comme contributions.

| Dépôt | Licence | Domaine | Pourquoi |
|---|---|---|---|
| duckdb/duckdb | MIT | Data Engineering | SQL analytique embarqué |
| pola-rs/polars | MIT | Data Processing | DataFrames en Rust, alternative à Pandas |
| dbt-labs/dbt | Apache-2.0 | Data Engineering | Transformation ELT versionnée |
| apache/airflow | Apache-2.0 | Orchestration | Pipelines planifiés |
| mlflow/mlflow | Apache-2.0 | AI Engineering | Suivi d'expériences, model registry |
| shap/shap | MIT | Explicabilité | Utilisé dans BurnoutCheck |
| run-llama/llama_index | MIT | RAG | Indexation documentaire pour LLM |
| langchain-ai/langgraph | MIT | Agents IA | Agents à états |
| evidentlyai/evidently | Apache-2.0 | Monitoring ML | Dérive de données et évaluation |
| apache/superset | Apache-2.0 | Data Visualization | BI open source |

Contributions vérifiables : aucune trouvée → la section ne mentionne pas de contribution.
