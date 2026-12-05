import type { L, Project, ProjectCategory } from '@/types/content';

const clientRole: L = {
  fr: 'Réalisé dans le cadre du studio HypeTech Digital. Le dépôt est hébergé sur mon compte GitHub ; la répartition détaillée des contributions n’est pas documentée publiquement.',
  en: 'Built within the HypeTech Digital studio. The repository lives on my GitHub account; the detailed split of contributions is not publicly documented.',
};

const t = (fr: string, en: string): L => ({ fr, en });

export const projects: Project[] = [
  // ————————————————————————————— Projets personnels —————————————————————————————
  {
    slug: 'burnoutcheck',
    title: 'BurnoutCheck',
    provenance: 'personal',
    categories: ['data-science', 'ai', 'analytics', 'full-stack'],
    status: 'live',
    year: '2026',
    featured: true,
    caseStudy: true,
    sector: t('Health-tech · Machine Learning', 'Health-tech · Machine Learning'),
    summary: t(
      'Plateforme web qui estime le risque de burnout à partir d’habitudes de travail, compare quatre modèles et explique chaque prédiction avec SHAP.',
      'Web platform that estimates burnout risk from work habits, compares four models and explains every prediction with SHAP.',
    ),
    problem: t(
      'Le burnout se repère souvent trop tard. Les données existent (charge, fatigue mentale, télétravail), mais un score brut sans explication n’aide personne à agir.',
      'Burnout is often spotted too late. The signals exist (workload, mental fatigue, remote work), but a raw score without explanation helps nobody act.',
    ),
    goals: [
      t('Prédire un niveau de risque (faible, modéré, élevé) à partir de quelques critères.', 'Predict a risk level (low, medium, high) from a handful of inputs.'),
      t('Comparer plusieurs familles de modèles avec une validation croisée honnête.', 'Compare several model families with honest cross-validation.'),
      t('Rendre chaque prédiction explicable et accompagnée de recommandations.', 'Make every prediction explainable and paired with recommendations.'),
      t('Livrer une vraie application : API, interface, base de données, déploiement.', 'Ship a real application: API, interface, database, deployment.'),
    ],
    solution: t(
      'Un pipeline Python (nettoyage, encodage, mise à l’échelle) entraîne et compare quatre classifieurs. Le meilleur est servi par une API FastAPI qui renvoie la catégorie de risque, un indice de bien-être et les facteurs SHAP dominants. Une interface React guide l’utilisateur du tableau de bord au questionnaire puis aux résultats.',
      'A Python pipeline (cleaning, encoding, scaling) trains and compares four classifiers. The best one is served by a FastAPI API that returns the risk category, a well-being index and the dominant SHAP factors. A React interface walks the user from the dashboard to the questionnaire and the results.',
    ),
    role: t(
      'Projet personnel, réalisé seul de bout en bout : données, modélisation, API, interface et déploiement.',
      'Personal project, built solo end to end: data, modelling, API, interface and deployment.',
    ),
    features: [
      { title: t('Tableau de bord', 'Dashboard'), text: t('Statistiques du jeu de données : répartition des risques, effet du télétravail.', 'Dataset statistics: risk distribution, effect of remote work.') },
      { title: t('Questionnaire', 'Questionnaire'), text: t('7 critères et des champs optionnels (télétravail, heures supplémentaires).', '7 criteria plus optional fields (remote work, overtime).') },
      { title: t('Prédiction expliquée', 'Explained prediction'), text: t('Catégorie de risque, indice de bien-être /100 et facteurs SHAP.', 'Risk category, well-being index /100 and SHAP factors.') },
      { title: t('Comparaison', 'Comparison'), text: t('Vous face à la moyenne du jeu de données et à votre simulation précédente.', 'You versus the dataset average and your previous run.') },
    ],
    architecture: {
      caption: t('Du jeu de données Kaggle à l’interface : chaque étape est un module du dépôt.', 'From the Kaggle dataset to the interface: each step is a module in the repository.'),
      nodes: [
        { id: 'kaggle', label: 'Kaggle dataset', layer: 0 },
        { id: 'prep', label: 'Pandas · preprocessing', layer: 1 },
        { id: 'train', label: 'Scikit-learn · XGBoost · CatBoost', layer: 2 },
        { id: 'shap', label: 'SHAP explainer', layer: 2 },
        { id: 'api', label: 'FastAPI /predict', layer: 3 },
        { id: 'db', label: 'PostgreSQL (Neon)', layer: 3 },
        { id: 'ui', label: 'React · Vite', layer: 4 },
      ],
      edges: [
        ['kaggle', 'prep'],
        ['prep', 'train'],
        ['prep', 'shap'],
        ['train', 'api'],
        ['shap', 'api'],
        ['api', 'db'],
        ['api', 'ui'],
      ],
    },
    stack: [
      { label: t('Data Science', 'Data Science'), items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Random Forest', 'CatBoost', 'SHAP'] },
      { label: t('Backend', 'Backend'), items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'PostgreSQL (Neon)'] },
      { label: t('Frontend', 'Frontend'), items: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
      { label: t('Infra', 'Infra'), items: ['Docker', 'Nginx', 'Vercel'] },
    ],
    steps: [
      t('Exploration du jeu de données (~22 750 profils) et définition des classes de risque à partir du burn rate (0–0,3 / 0,3–0,7 / ≥ 0,7).', 'Explored the dataset (~22,750 profiles) and defined risk classes from the burn rate (0–0.3 / 0.3–0.7 / ≥ 0.7).'),
      t('Nettoyage, encodage des variables catégorielles et mise à l’échelle.', 'Cleaning, categorical encoding and scaling.'),
      t('Entraînement de quatre modèles et validation croisée à 5 plis.', 'Trained four models with 5-fold cross-validation.'),
      t('Réglage de XGBoost (150 arbres, profondeur 4, taux 0,1) et branchement de SHAP.', 'Tuned XGBoost (150 trees, depth 4, rate 0.1) and wired SHAP.'),
      t('API FastAPI, tests pytest, interface React et déploiement.', 'FastAPI API, pytest tests, React interface and deployment.'),
    ],
    results: [
      { label: t('F1 pondéré (XGBoost, test)', 'Weighted F1 (XGBoost, test)'), value: '0.902', source: 'models/model_metadata.json' },
      { label: t('ROC-AUC (XGBoost, test)', 'ROC-AUC (XGBoost, test)'), value: '0.970', source: 'models/model_metadata.json' },
      { label: t('Profils dans le jeu de test', 'Profiles in the test set'), value: '4 326', source: 'models/model_metadata.json' },
    ],
    modelMetrics: {
      source: 'burnoutcheck/models/model_metadata.json',
      caption: t(
        'Scores sur le jeu de test (4 326 profils) et F1 moyen en validation croisée à 5 plis. XGBoost a été retenu : quasi à égalité avec CatBoost, plus léger à servir.',
        'Scores on the test set (4,326 profiles) and mean F1 in 5-fold cross-validation. XGBoost was kept: almost tied with CatBoost, lighter to serve.',
      ),
      rows: [
        { model: 'Logistic Regression', accuracy: 0.8844, f1: 0.8828, rocAuc: 0.9498, cvF1: 0.8851 },
        { model: 'Random Forest', accuracy: 0.8904, f1: 0.8898, rocAuc: 0.9574, cvF1: 0.8901 },
        { model: 'XGBoost', accuracy: 0.9029, f1: 0.9018, rocAuc: 0.9696, cvF1: 0.8996 },
        { model: 'CatBoost', accuracy: 0.9027, f1: 0.9016, rocAuc: 0.9698, cvF1: 0.9039 },
      ],
    },
    limits: t(
      'Outil informatif à visée éducative : il ne remplace pas un avis médical, psychologique ou RH. La classe « risque élevé » reste la moins bien rappelée (rappel 0,76).',
      'Informational, educational tool: it does not replace medical, psychological or HR advice. The “high risk” class has the weakest recall (0.76).',
    ),
    repo: 'https://github.com/taphacoobams/burnoutcheck',
  },
  {
    slug: 'dakar-urban-traffic',
    title: 'Dakar Urban Traffic',
    provenance: 'personal',
    categories: ['data-engineering', 'data-science', 'analytics'],
    status: 'prototype',
    year: '2026',
    featured: true,
    caseStudy: true,
    sector: t('Smart city · Mobilité', 'Smart city · Mobility'),
    summary: t(
      'Pipeline ETL géospatial (OpenStreetMap → PostGIS), simulation du trafic autour des sites des JOJ Dakar 2026 et modèle de prédiction servi par FastAPI.',
      'Geospatial ETL pipeline (OpenStreetMap → PostGIS), traffic simulation around the Dakar 2026 Youth Olympic Games venues and a prediction model served by FastAPI.',
    ),
    problem: t(
      'Les JOJ 2026 concentrent l’affluence sur trois zones (Dakar, Diamniadio, Saly). Anticiper la congestion demande de croiser réseau routier, sites et temporalité.',
      'The 2026 Youth Olympics concentrate crowds on three zones (Dakar, Diamniadio, Saly). Anticipating congestion means combining road network, venues and time.',
    ),
    goals: [
      t('Extraire le réseau routier réel autour des sites officiels.', 'Extract the real road network around the official venues.'),
      t('Charger des données géospatiales propres dans PostGIS.', 'Load clean geospatial data into PostGIS.'),
      t('Comparer des modèles de prédiction de trafic.', 'Compare traffic prediction models.'),
      t('Exposer le tout dans un tableau de bord cartographique.', 'Expose everything in a map dashboard.'),
    ],
    solution: t(
      'Extraction via l’API Overpass, transformation avec GeoPandas et Shapely, simulation du trafic par site, chargement dans PostgreSQL/PostGIS. Une API FastAPI sert les données et le modèle ; un tableau de bord React/Leaflet/Recharts les affiche. Un connecteur TomTom (avec mode démo) ajoute un flux temps réel.',
      'Extraction through the Overpass API, transformation with GeoPandas and Shapely, per-venue traffic simulation, loading into PostgreSQL/PostGIS. A FastAPI API serves the data and the model; a React/Leaflet/Recharts dashboard displays them. A TomTom connector (with demo mode) adds a live feed.',
    ),
    role: t('Projet personnel, réalisé seul : pipeline, modélisation, API et tableau de bord.', 'Personal project, built solo: pipeline, modelling, API and dashboard.'),
    architecture: {
      caption: t('Extract → Transform → Load → Serve, tel que décrit dans le dépôt.', 'Extract → Transform → Load → Serve, as described in the repository.'),
      nodes: [
        { id: 'osm', label: 'Overpass API (OSM)', layer: 0 },
        { id: 'tomtom', label: 'TomTom Traffic', layer: 0 },
        { id: 'geo', label: 'GeoPandas · Shapely', layer: 1 },
        { id: 'sim', label: 'Traffic simulator', layer: 1 },
        { id: 'pg', label: 'PostgreSQL + PostGIS', layer: 2 },
        { id: 'ml', label: 'Scikit-learn', layer: 2 },
        { id: 'api', label: 'FastAPI', layer: 3 },
        { id: 'ui', label: 'React · Leaflet', layer: 4 },
      ],
      edges: [
        ['osm', 'geo'],
        ['geo', 'sim'],
        ['sim', 'pg'],
        ['sim', 'ml'],
        ['tomtom', 'pg'],
        ['pg', 'api'],
        ['ml', 'api'],
        ['api', 'ui'],
      ],
    },
    stack: [
      { label: t('Géospatial', 'Geospatial'), items: ['Overpass API', 'GeoPandas', 'Shapely', 'PostGIS'] },
      { label: t('Data & ML', 'Data & ML'), items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'] },
      { label: t('API & interface', 'API & interface'), items: ['FastAPI', 'React', 'Leaflet', 'Recharts', 'Tailwind CSS'] },
      { label: t('DevOps', 'DevOps'), items: ['Docker Compose'] },
    ],
    steps: [
      t('Configuration des 8 sites officiels répartis sur 3 zones.', 'Configured the 8 official venues across 3 zones.'),
      t('ETL Overpass → GeoJSON → PostGIS (routes motorway à tertiary).', 'Overpass → GeoJSON → PostGIS ETL (motorway to tertiary roads).'),
      t('Simulation du trafic par site et jeu de données nettoyé.', 'Per-venue traffic simulation and cleaned dataset.'),
      t('Entraînement et comparaison : régression linéaire contre Random Forest.', 'Training and comparison: linear regression versus Random Forest.'),
      t('API FastAPI, tableau de bord React et orchestration Docker Compose.', 'FastAPI API, React dashboard and Docker Compose orchestration.'),
    ],
    results: [
      { label: t('RMSE Random Forest', 'Random Forest RMSE'), value: '19.3', source: 'backend/models/metrics.json' },
      { label: t('RMSE régression linéaire', 'Linear regression RMSE'), value: '117.9', source: 'backend/models/metrics.json' },
      { label: t('MAE Random Forest', 'Random Forest MAE'), value: '13.0', source: 'backend/models/metrics.json' },
    ],
    limits: t(
      'Les volumes de trafic sont simulés : les métriques mesurent la capacité du modèle à apprendre la simulation, pas la réalité du terrain.',
      'Traffic volumes are simulated: the metrics measure how well the model learns the simulation, not ground truth.',
    ),
    repo: 'https://github.com/taphacoobams/dakarurbantraffic',
  },
  {
    slug: 'frontieres-api',
    title: 'Frontières API',
    provenance: 'personal',
    categories: ['data-engineering', 'full-stack'],
    status: 'completed',
    year: '2026',
    caseStudy: true,
    sector: t('Open data · Géographie', 'Open data · Geography'),
    summary: t(
      'API REST des découpages administratifs du Sénégal : polygones PostGIS, population du recensement RGPH 2023, GeoJSON prêt pour la cartographie.',
      'REST API for Senegal’s administrative boundaries: PostGIS polygons, 2023 census population, map-ready GeoJSON.',
    ),
    problem: t(
      'Les frontières administratives et les données de population du Sénégal sont dispersées entre plusieurs sources (ANSD, OpenStreetMap, HDX) et rarement exploitables directement.',
      'Senegal’s administrative boundaries and population data are scattered across sources (ANSD, OpenStreetMap, HDX) and rarely usable as is.',
    ),
    goals: [
      t('Unifier pays, régions, départements, communes et localités dans un schéma unique.', 'Unify country, regions, departments, communes and localities in a single schema.'),
      t('Servir des géométries et des statistiques fiables via une API documentée.', 'Serve reliable geometries and statistics through a documented API.'),
    ],
    solution: t(
      'Base PostgreSQL/PostGIS avec une géométrie MultiPolygon uniforme, index GIST, B-tree et trigrammes (recherche floue), et une API Express sécurisée (Helmet, limitation de débit) documentée en OpenAPI.',
      'PostgreSQL/PostGIS database with a uniform MultiPolygon geometry, GIST, B-tree and trigram indexes (fuzzy search), and a hardened Express API (Helmet, rate limiting) documented in OpenAPI.',
    ),
    role: t('Projet personnel, réalisé seul : intégration des sources, modèle de données, API et tests.', 'Personal project, built solo: source integration, data model, API and tests.'),
    stack: [
      { label: t('Données', 'Data'), items: ['PostgreSQL', 'PostGIS', 'pg_trgm', 'GeoJSON'] },
      { label: t('API', 'API'), items: ['Node.js', 'Express', 'Helmet', 'OpenAPI / Redoc'] },
      { label: t('Qualité', 'Quality'), items: ['Jest', 'Supertest', 'Render'] },
    ],
    results: [
      { label: t('Régions · départements · communes', 'Regions · departments · communes'), value: '14 · 46 · 552', source: 'README.md' },
      { label: t('Localités avec population', 'Localities with population'), value: '25 515', source: 'README.md' },
    ],
    limits: t('Les coordonnées des localités sont en cours de correction et ne sont pas encore exposées par l’API.', 'Locality coordinates are being corrected and are not yet exposed by the API.'),
    repo: 'https://github.com/taphacoobams/frontieres_api',
  },
  {
    slug: 'sengeomap',
    title: 'SenGeoMap',
    provenance: 'personal',
    categories: ['analytics', 'full-stack'],
    status: 'live',
    year: '2026',
    sector: t('Cartographie · Data visualisation', 'Mapping · Data visualisation'),
    summary: t(
      'Carte interactive des divisions administratives du Sénégal, du pays à la localité, avec population, superficie et densité.',
      'Interactive map of Senegal’s administrative divisions, from country to locality, with population, area and density.',
    ),
    solution: t(
      'Application React qui consomme Frontières API : navigation hiérarchique, frontières GeoJSON, fiches détaillées, interface FR/EN et thème clair/sombre.',
      'React application built on Frontières API: hierarchical navigation, GeoJSON boundaries, detail pages, FR/EN interface and light/dark theme.',
    ),
    role: t('Projet personnel, réalisé seul.', 'Personal project, built solo.'),
    stack: [{ label: t('Frontend', 'Frontend'), items: ['React', 'Vite', 'Leaflet', 'Turf.js', 'Recharts', 'i18next'] }],
    image: '/images/projects/sengeomap.png',
    imageAlt: t('Aperçu de l’application SenGeoMap', 'SenGeoMap application preview'),
    demo: 'https://sengeomap.vercel.app',
    repoPrivate: true,
  },
  {
    slug: 'applypilot',
    title: 'ApplyPilot',
    provenance: 'personal',
    categories: ['ai', 'automation', 'full-stack'],
    status: 'in-progress',
    year: '2026',
    featured: true,
    caseStudy: true,
    sector: t('Agent IA · Automatisation', 'AI agent · Automation'),
    summary: t(
      'Agent personnel de recherche d’alternance et de stage : collecte d’offres, matching CV/offre explicable, adaptation de CV sans invention, suivi Gmail.',
      'Personal job-search agent for internships and apprenticeships: offer collection, explainable CV/offer matching, CV tailoring without invention, Gmail tracking.',
    ),
    problem: t(
      'Chercher une alternance, c’est des centaines d’offres dispersées, des CV à adapter à chaque fois et des réponses perdues dans une boîte mail.',
      'Looking for an apprenticeship means hundreds of scattered offers, a CV to tailor every time and replies lost in an inbox.',
    ),
    goals: [
      t('Centraliser les offres de plusieurs sources (ATS publics, API officielles, import manuel).', 'Centralise offers from several sources (public ATS boards, official APIs, manual import).'),
      t('Donner à chaque offre un score explicable par rapport au profil.', 'Give each offer a score explained against the profile.'),
      t('Adapter le CV sans jamais inventer de compétence.', 'Tailor the CV without ever inventing a skill.'),
      t('Suivre les réponses et préparer les entretiens.', 'Track replies and prepare for interviews.'),
    ],
    solution: t(
      'Application Next.js mono-utilisateur et auto-hébergée, avec un worker persistant (pg-boss) pour les tâches planifiées. Les fonctions déterministes (collecte, scoring, suivi) marchent sans IA ; un fournisseur LLM peut être branché pour les lettres et la reformulation contrôlée. Une extension Chrome assiste le remplissage sur les sites d’offres.',
      'Single-user, self-hosted Next.js application with a persistent worker (pg-boss) for scheduled jobs. Deterministic features (collection, scoring, tracking) run without AI; an LLM provider can be plugged in for letters and controlled rewriting. A Chrome extension assists form-filling on job sites.',
    ),
    role: t('Projet personnel, réalisé seul.', 'Personal project, built solo.'),
    features: [
      { title: t('Matching explicable', 'Explainable matching'), text: t('Chaque offre reçoit un score détaillé, pas une boîte noire.', 'Every offer gets a detailed score, not a black box.') },
      { title: t('CV maîtres', 'Master CVs'), text: t('Stage, alternance, emploi : adaptés à l’offre avec des compétences prouvées uniquement.', 'Internship, apprenticeship, job: tailored to the offer with proven skills only.') },
      { title: t('Autopilot', 'Autopilot'), text: t('Préparation et envoi sur les ATS testés, avec garde-fous et questions à valider.', 'Preparation and submission on tested ATSs, with guardrails and questions to confirm.') },
      { title: t('Suivi Gmail', 'Gmail tracking'), text: t('Lecture seule : entretiens, tests, refus remontent au tableau de bord.', 'Read-only: interviews, tests and rejections surface on the dashboard.') },
    ],
    stack: [
      { label: t('Application', 'Application'), items: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'zod'] },
      { label: t('Automatisation', 'Automation'), items: ['pg-boss', 'Playwright', 'Extension Chrome'] },
      { label: t('IA (optionnelle)', 'AI (optional)'), items: ['Anthropic', 'OpenAI', 'Gemini'] },
      { label: t('Qualité', 'Quality'), items: ['Vitest', 'Playwright', 'Docker'] },
    ],
    limits: t(
      'Usage strictement local (écoute sur 127.0.0.1) : pas de démo publique. Dépôt privé.',
      'Strictly local use (listens on 127.0.0.1): no public demo. Private repository.',
    ),
    repoPrivate: true,
  },
  {
    slug: 'inside-dakar',
    title: 'Inside Ndakarou',
    provenance: 'personal',
    categories: ['data-engineering', 'full-stack'],
    status: 'in-progress',
    year: '2026',
    caseStudy: true,
    sector: t('Visualisation 3D · Données géographiques', '3D visualisation · Geographic data'),
    summary: t(
      'Dakar en 3D à explorer librement : 110 392 bâtiments OpenStreetMap extrudés, circulation simulée sur la voirie réelle et expériences de conduite.',
      'Dakar in 3D to explore freely: 110,392 OpenStreetMap buildings extruded, traffic simulated on the real road network, and driving experiences.',
    ),
    problem: t(
      'Les données ouvertes sur Dakar (OSM, découpages administratifs) restent abstraites pour le grand public.',
      'Open data about Dakar (OSM, administrative boundaries) stays abstract for the general public.',
    ),
    solution: t(
      'Un pipeline d’extraction OSM (Python, pyosmium) et de fusion avec Frontières API génère des tuiles de ville ; un moteur Three.js les rend dans Next.js, avec trafic, piétons, missions et classements validés côté serveur.',
      'An OSM extraction pipeline (Python, pyosmium) merged with Frontières API generates city tiles; a Three.js engine renders them in Next.js, with traffic, pedestrians, missions and server-validated leaderboards.',
    ),
    role: t('Projet personnel, réalisé seul.', 'Personal project, built solo.'),
    stack: [
      { label: t('Données', 'Data'), items: ['OpenStreetMap', 'pyosmium', 'Frontières API', 'Wikidata'] },
      { label: t('Application', 'Application'), items: ['Next.js 16', 'Three.js', 'TypeScript', 'SQLite'] },
      { label: t('Qualité', 'Quality'), items: ['Vitest', 'Playwright', 'Docker'] },
    ],
    results: [
      { label: t('Bâtiments OSM extrudés', 'OSM buildings extruded'), value: '110 392', source: 'README.md' },
      { label: t('Feux de circulation OSM', 'OSM traffic lights'), value: '59', source: 'README.md' },
    ],
    limits: t('En développement, dépôt privé, pas encore de démo publique.', 'In development, private repository, no public demo yet.'),
    repoPrivate: true,
  },

  // ————————————————————————————— Football, sport et musique —————————————————————————————
  {
    slug: 'football-intelligence',
    title: 'Football Intelligence',
    provenance: 'personal',
    categories: ['data-science', 'analytics'],
    year: '2026',
    cover: 'pitch',
    sector: t('Sports Analytics · Data Science', 'Sports Analytics · Data Science'),
    summary: t(
      'Plateforme d’analyse des performances des footballeurs pour comparer les joueurs, explorer leurs statistiques et identifier leurs profils de performance.',
      'Football player performance platform to compare players, explore their statistics and identify their performance profiles.',
    ),
    problem: t(
      'Les statistiques de joueurs sont nombreuses mais difficiles à comparer d’un poste ou d’un championnat à l’autre. Sans normalisation ni lecture par profil, les joueurs les plus performants dans leur rôle passent facilement inaperçus.',
      'Player statistics are plentiful but hard to compare across positions or leagues. Without normalisation and a profile-based reading, players who excel in their role easily go unnoticed.',
    ),
    goals: [
      t('Statistiques individuelles et collectives.', 'Individual and team statistics.'),
      t('Comparaison de joueurs.', 'Player comparison.'),
      t('Analyse par poste et par championnat.', 'Analysis by position and league.'),
      t('Visualisations radar.', 'Radar visualisations.'),
      t('Profils de joueurs similaires.', 'Similar player profiles.'),
      t('Identification de joueurs sous-estimés.', 'Identifying undervalued players.'),
    ],
    role: t('Projet personnel, porté seul : données, modélisation, API et interface.', 'Personal project, led solo: data, modelling, API and interface.'),
    stack: [
      { label: t('Data Science', 'Data Science'), items: ['Python', 'Pandas', 'Scikit-learn', 'Plotly'] },
      { label: t('Backend & interface', 'Backend & interface'), items: ['PostgreSQL', 'FastAPI', 'Next.js'] },
    ],
    repo: 'https://github.com/taphacoobams/football-intelligence',
    repoPrivate: true,
  },
  {
    slug: 'matchvision',
    title: 'MatchVision',
    provenance: 'personal',
    categories: ['analytics', 'data-science'],
    year: '2026',
    cover: 'pitch',
    sector: t('Football Analytics · Analyse tactique', 'Football Analytics · Tactical analysis'),
    summary: t(
      'Plateforme d’analyse tactique des matchs de football pour visualiser les événements de jeu et les comportements des équipes.',
      'Tactical football match analysis platform to visualise match events and team behaviour.',
    ),
    problem: t(
      'Un match produit des milliers d’événements (passes, tirs, duels). Brutes, ces données ne disent rien de l’organisation d’une équipe ; spatialisées sur le terrain, elles révèlent ses circuits et ses zones de prédilection.',
      'A match produces thousands of events (passes, shots, duels). Raw, they say little about how a team is organised; mapped onto the pitch, they reveal its patterns and preferred zones.',
    ),
    goals: [
      t('Cartographie des passes.', 'Pass maps.'),
      t('Analyse des tirs.', 'Shot analysis.'),
      t('Heatmaps.', 'Heatmaps.'),
      t('Réseaux de passes.', 'Passing networks.'),
      t('Analyse des zones d’activité.', 'Activity zone analysis.'),
      t('Comparaison tactique entre équipes.', 'Tactical comparison between teams.'),
    ],
    role: t('Projet personnel, porté seul : traitement des événements, visualisations et API.', 'Personal project, led solo: event processing, visualisations and API.'),
    stack: [
      { label: t('Data Science', 'Data Science'), items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'] },
      { label: t('Visualisation & API', 'Visualisation & API'), items: ['mplsoccer', 'Plotly', 'FastAPI'] },
    ],
    repo: 'https://github.com/taphacoobams/matchvision',
    repoPrivate: true,
  },
  {
    slug: 'scoutai',
    title: 'ScoutAI',
    provenance: 'personal',
    categories: ['ai', 'data-science'],
    year: '2026',
    cover: 'pitch',
    sector: t('Football · Machine Learning', 'Football · Machine Learning'),
    summary: t(
      'Solution d’aide au recrutement pour rechercher les joueurs qui correspondent aux besoins d’un club.',
      'Recruitment support tool to find players who match a club’s needs.',
    ),
    problem: t(
      'Un besoin de recrutement s’exprime en profil (poste, style, qualités), pas en filtre statistique. Le traduire en critères mesurables puis en liste de joueurs comparables demande des méthodes de similarité et de segmentation.',
      'A recruitment need is expressed as a profile (position, style, qualities), not as a stats filter. Turning it into measurable criteria, then into a list of comparable players, calls for similarity and segmentation methods.',
    ),
    goals: [
      t('Recherche multicritère.', 'Multi-criteria search.'),
      t('Comparaison des profils.', 'Profile comparison.'),
      t('Recommandation de joueurs.', 'Player recommendations.'),
      t('Détection de profils similaires.', 'Similar profile detection.'),
      t('Clustering des joueurs.', 'Player clustering.'),
      t('Score de correspondance avec un profil recherché.', 'Match score against a target profile.'),
    ],
    role: t('Projet personnel, porté seul : modélisation, API et interface.', 'Personal project, led solo: modelling, API and interface.'),
    stack: [
      { label: t('Machine Learning', 'Machine Learning'), items: ['Python', 'Scikit-learn', 'Pandas'] },
      { label: t('Backend & interface', 'Backend & interface'), items: ['PostgreSQL', 'FastAPI', 'Next.js'] },
    ],
    repo: 'https://github.com/taphacoobams/scoutai',
    repoPrivate: true,
  },
  {
    slug: 'soundpulse',
    title: 'SoundPulse',
    provenance: 'personal',
    categories: ['analytics', 'data-science'],
    year: '2026',
    cover: 'sound',
    sector: t('Music Analytics · Data Science', 'Music Analytics · Data Science'),
    summary: t(
      'Plateforme d’analyse des tendances musicales, de la popularité des artistes et de l’évolution des morceaux.',
      'Analytics platform for music trends, artist popularity and how tracks evolve over time.',
    ),
    problem: t(
      'La popularité d’un artiste ou d’un genre évolue vite et diffère d’une région à l’autre. Suivre ces dynamiques dans le temps permet de comprendre les tendances et de repérer les artistes émergents.',
      'An artist’s or a genre’s popularity moves fast and differs from one region to another. Tracking these dynamics over time helps explain trends and spot emerging artists.',
    ),
    goals: [
      t('Analyse des tendances musicales.', 'Music trend analysis.'),
      t('Classements des artistes et des morceaux.', 'Artist and track rankings.'),
      t('Comparaison des genres.', 'Genre comparison.'),
      t('Évolution de la popularité.', 'Popularity over time.'),
      t('Analyse géographique des tendances.', 'Geographic trend analysis.'),
      t('Détection d’artistes émergents.', 'Emerging artist detection.'),
      t('Analyse prédictive.', 'Predictive analysis.'),
    ],
    role: t('Projet personnel, porté seul : pipeline de données, analyses, API et interface.', 'Personal project, led solo: data pipeline, analysis, API and interface.'),
    stack: [
      { label: t('Data Science', 'Data Science'), items: ['Python', 'Pandas', 'Scikit-learn', 'Plotly'] },
      { label: t('Backend & interface', 'Backend & interface'), items: ['PostgreSQL', 'FastAPI', 'Next.js'] },
    ],
    repo: 'https://github.com/taphacoobams/soundpulse',
    repoPrivate: true,
  },
  {
    slug: 'musicmatch-ai',
    title: 'MusicMatch AI',
    provenance: 'personal',
    categories: ['ai', 'data-science'],
    year: '2026',
    cover: 'sound',
    sector: t('Musique · Intelligence Artificielle', 'Music · Artificial Intelligence'),
    summary: t(
      'Moteur de recommandation musicale qui propose des morceaux et des artistes selon les préférences et les habitudes d’écoute.',
      'Music recommendation engine that suggests tracks and artists based on listening preferences and habits.',
    ),
    problem: t(
      'Les catalogues musicaux sont immenses : sans recommandation pertinente, l’écoute tourne vite autour des mêmes titres. Croiser les habitudes d’écoute et les caractéristiques des morceaux aide à découvrir sans perdre ses repères.',
      'Music catalogues are huge: without relevant recommendations, listening quickly loops around the same tracks. Combining listening habits with track characteristics helps discovery without losing one’s bearings.',
    ),
    goals: [
      t('Recommandations personnalisées.', 'Personalised recommendations.'),
      t('Découverte de nouveaux artistes.', 'New artist discovery.'),
      t('Similarité entre morceaux.', 'Track similarity.'),
      t('Analyse des préférences.', 'Preference analysis.'),
      t('Création de playlists.', 'Playlist generation.'),
      t('Système de recommandation hybride.', 'Hybrid recommender system.'),
    ],
    role: t('Projet personnel, porté seul : système de recommandation, API et interface.', 'Personal project, led solo: recommender system, API and interface.'),
    stack: [
      { label: t('Machine Learning', 'Machine Learning'), items: ['Python', 'Pandas', 'Scikit-learn'] },
      { label: t('Backend & interface', 'Backend & interface'), items: ['FastAPI', 'PostgreSQL', 'Next.js'] },
    ],
    repo: 'https://github.com/taphacoobams/musicmatch-ai',
    repoPrivate: true,
  },

  // ————————————————————————————— Projets clients —————————————————————————————
  {
    slug: 'socabeg',
    title: 'SOCABEG',
    provenance: 'client',
    categories: ['client', 'full-stack'],
    status: 'live',
    year: '2026',
    featured: true,
    sector: t('BTP & construction', 'Construction'),
    summary: t(
      'Site professionnel d’une entreprise de BTP : services, projets réalisés et demande de devis en ligne.',
      'Corporate website for a construction company: services, completed projects and online quote requests.',
    ),
    role: t(
      'Conçu et développé pendant ma mission de Data Analyst / BI chez SOCABEG (avril–juillet 2026), comme indiqué dans mon CV.',
      'Designed and built during my Data Analyst / BI assignment at SOCABEG (April–July 2026), as stated in my CV.',
    ),
    stack: [{ label: t('Stack', 'Stack'), items: ['React', 'Tailwind CSS', 'Radix UI', 'Node.js', 'Express'] }],
    image: '/images/projects/socabeg.png',
    imageAlt: t('Aperçu du site SOCABEG', 'SOCABEG website preview'),
    demo: 'https://socabeg.com/',
  },
  ...(
    [
      ['yoon-express', 'Yoon Express', 'yoonexpress.png', 'https://yoon-express.vercel.app/', ['Next.js', 'Prisma', 'PostgreSQL', 'Auth.js', 'Supabase'],
        t('Mobilité', 'Mobility'),
        t('Réservation de navettes interurbaines : recherche, réservation, paiement Wave, Orange Money ou carte, espaces voyageur, chauffeur et administration.', 'Intercity shuttle booking: search, booking, payment via Wave, Orange Money or card, passenger, driver and admin areas.')],
    ] as const
  ).map(
    ([slug, title, img, demo, stack, sector, summary]): Project => ({
      slug,
      title,
      provenance: 'client',
      categories: ['client', 'full-stack'],
      status: demo ? 'live' : 'offline',
      year: '2026',
      sector,
      summary,
      role: clientRole,
      stack: [{ label: t('Stack', 'Stack'), items: [...stack] }],
      image: `/images/projects/${img}`,
      imageAlt: t(`Aperçu de ${title}`, `${title} preview`),
      demo,
      repoPrivate: true,
    }),
  ),
];

export const categoryOrder: ProjectCategory[] = ['analytics', 'data-engineering', 'data-science', 'ai', 'automation', 'full-stack', 'client'];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function relatedProjects(project: Project, max = 3): Project[] {
  return projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({ p, score: p.categories.filter((c) => project.categories.includes(c)).length + (p.provenance === project.provenance ? 0.5 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((x) => x.p);
}
