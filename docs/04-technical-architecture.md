# 04 — Architecture technique

> **Révisions demandées par le propriétaire (5 décembre 2026)** — elles priment sur la suite du document :
> - Formulaire de contact envoyé par **EmailJS** (côté client, clé publique) au lieu d'un Route Handler + Resend.
> - **Un seul jeu**, sans thème data : *Sahel Run*, course infinie dans l'esprit du jeu hors ligne de Chrome (sauter, se baisser, obstacles au sol et oiseaux, vitesse croissante, record local). Les cinq jeux et les quatre démos du Lab sont retirés.
> - **Section « Six domaines » supprimée** ; les compétences du CV sont listées dans « Profil ».
> - **Projets et GitHub** : uniquement les projets data/IA, plus deux projets web (SOCABEG, Yoon Express ; dépôts `portfolio` et `greenmarket` côté GitHub).
> - **Expériences** : missions sans puces.
> - **Hero** : intitulés animés en machine à écrire (s'écrit, s'efface, le suivant s'écrit), comme sur l'ancien portfolio.
> - **Démo BurnoutCheck retirée** : `burnoutcheck.vercel.app` sert une autre application (« Open Hearts — Burnout Self-Assessment »), pas le projet du dépôt.
> - **SenGeoMap** : dépôt privé, plus de lien GitHub.


## Stack
Next.js 16.4 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS 4 · next-intl 4 · Motion 15 · Lucide · zod 4 · sql.js (SQLite WASM) · Vitest · Playwright.

Pas de bibliothèque de graphiques : les visualisations sont des SVG écrits à la main (quelques centaines de lignes, zéro dépendance, contrôle total du style et de l'accessibilité).

## Arborescence
```
src/
  app/
    layout.tsx                 racine minimale (html/body fournis par [locale])
    sitemap.ts · robots.ts · manifest.ts · icon.svg
    api/contact/route.ts       POST — envoi du formulaire (Resend)
    [locale]/
      layout.tsx               <html lang>, polices, NextIntlClientProvider, nav, footer, JSON-LD
      page.tsx                 accueil (Server Component, sections)
      loading.tsx · error.tsx · not-found.tsx
      opengraph-image.tsx      image sociale générée
      projects/page.tsx        index filtrable
      projects/[slug]/page.tsx étude de cas (generateStaticParams)
      lab/page.tsx · lab/[slug]/page.tsx
      games/page.tsx · games/[slug]/page.tsx
      [...rest]/page.tsx       404 localisée
  components/
    layout/   Nav, Footer, LocaleSwitcher, SkipLink
    home/     Intro, Hero, NeuralField, About, Domains, ProjectGallery, Timeline, Education, GitHubSection, OpenSource, LabTeaser, GamesTeaser, ContactSection
    project/  sections d'étude de cas, ModelComparison, PipelineDiagram
    ui/       Reveal, Section, Button(Link), Tag, BarChart, LineChart
    lab/      DataPlayground, MLPlayground, SQLPlayground, WorkflowPlayground
    games/    DataRunner, SqlDetective, AIPuzzle, MemoryChallenge, CodeChallenge, GameShell
  content/    profile, experience, education, skills, projects, opensource, lab, games (bilingues, typés)
  lib/        github.ts, sql.ts (chargeur sql.js), ml.ts, dataset.ts, scores.ts, contact-schema.ts, rate-limit.ts, seo.ts, utils.ts
  i18n/       routing.ts, navigation.ts, request.ts
  types/      content.ts
messages/     fr.json, en.json (libellés d'interface)
proxy.ts      next-intl : détection et préfixe de langue
tests/        unit (vitest) · e2e (playwright)
```

## Rendu
- Server Components par défaut. Client Components seulement pour : intro, hero animé, sections scroll-animées, filtres, formulaire, lab, jeux, sélecteur de langue.
- Toutes les pages sont statiques (`generateStaticParams` sur locale × slug, `setRequestLocale`). La section GitHub utilise `fetch` avec `revalidate: 21600` (ISR) et un état de repli.
- Lab et jeux : chaque route charge son composant via `next/dynamic` (`ssr: false` dans un wrapper client) → aucun code de jeu dans le bundle de l'accueil. sql.js et son `.wasm` (servi depuis `/sql/`) ne sont chargés qu'à l'ouverture d'une démo SQL.

## Multilingue
`next-intl` avec `localePrefix: 'always'` : `/fr/...` (défaut) et `/en/...`. `proxy.ts` redirige `/` selon `Accept-Language`, FR par défaut. Contenu long dans `src/content/*` sous forme `{ fr, en }` ; libellés dans `messages/*.json`. Un test vérifie que les deux fichiers de messages ont exactement les mêmes clés. `alternates.languages` + `hreflang` dans la metadata.

## Modèle de données (extrait)
```ts
type Locale = 'fr' | 'en';
type L = Record<Locale, string>;
type Project = {
  slug; title; provenance: 'personal' | 'client';
  categories: ProjectCategory[]; status: 'live'|'prototype'|'in-progress'|'completed';
  year; summary: L; problem: L; goals: L[]; solution: L; role: L;
  architecture?: { nodes: {id,label,layer}[]; edges: [from,to][] };
  stack: { label: L; items: string[] }[]; steps: L[]; results: { label: L; value: string; source: string }[];
  modelMetrics?: { model: string; f1: number; rocAuc: number; accuracy: number }[];
  image?; demo?; repo?; repoPrivate?: boolean; featured?: boolean;
};
```
Chaque résultat chiffré porte sa `source` (fichier du dépôt) affichée sous le chiffre.

## Backend et API
`POST /api/contact` (runtime Node) :
1. Corps JSON ≤ 10 Ko ; validation zod (nom 2–80, email, sujet 2–120, message 10–4000).
2. Anti-spam : champ piège `website` (doit être vide), délai minimal de 3 s entre affichage et envoi (`startedAt`), limitation en mémoire 5 envois / 10 min / IP (suffisant pour un portfolio ; documenté comme non partagé entre instances).
3. Envoi via l'API HTTP de Resend (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`), `reply_to` = visiteur, contenu échappé.
4. Sans clé configurée : réponse 503 `not_configured` ; l'interface propose alors l'email direct. Aucun secret côté client.

## Jeux et Lab
- Logique pure séparée du rendu (`*.logic.ts`) → testée par Vitest (collisions du runner, validation SQL, puzzle, memory, défis de code, métriques ML).
- Scores : `localStorage` via `lib/scores.ts` (clé par jeu, lecture tolérante aux erreurs).
- SQL Detective / SQL Playground : base SQLite en mémoire créée depuis un script SQL embarqué ; validation par comparaison des résultats (ensemble de lignes, ordre pris en compte seulement si le niveau l'exige). Requêtes limitées à la lecture (`SELECT`/`WITH`), la base est recréée à chaque niveau.
- ML Playground : régression logistique (descente de gradient) et k-NN implémentés en TypeScript, calculés réellement sur un jeu synthétique généré avec une graine.
- AI Workflow : graphe validé (chemin Input → Output, compatibilité des types). Le nœud « Database » effectue une vraie recherche par mots-clés dans un petit corpus local ; le nœud « LLM » est une **simulation** à base de gabarits, annoncée comme telle. Aucun appel réseau, aucune clé.

## Sécurité
En-têtes (`next.config.ts`) : CSP stricte (`'wasm-unsafe-eval'` pour sql.js), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`. `.env*` ignorés. `npm audit` dans la checklist.
