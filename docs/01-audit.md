# 01 — Audit

Date : 5 décembre 2026. Sources : dépôts clonés via `gh` (compte `taphacoobams`), CV « CV MS » (novembre 2026), contenu professionnel fourni dans le brief.

## 1. Portfolio existant (`taphacoobams/portfolio`, public)

| Sujet | Constat | Décision |
|---|---|---|
| Framework | Create React App (`react-scripts` 5) + fichiers `.tsx` importés avec extension `.tsx`, `App.jsx` | Remplacé par Next.js 16 App Router, TypeScript strict |
| Dépendances | ~80 dépendances dont beaucoup inutilisées (passport, drizzle, express-session, ws, neon, wouter, 40 composants shadcn/radix) | Repartir d'un socle minimal (next, next-intl, motion, zod, sql.js, lucide) |
| Données | `src/data/index.ts` + textes dans `i18n/translations/*.ts` — bonne séparation données/texte | Principe conservé : contenu typé dans `src/content/`, libellés UI dans `messages/*.json` |
| i18n | Contexte React maison FR/EN, pas d'URL par langue | `next-intl`, URLs `/fr/...` et `/en/...` |
| Compétences | Barres de pourcentage arbitraires (Python 90 %…) et technos absentes du CV (Symfony, GraphQL, Firebase, Airflow…) | Supprimées : seules les compétences du CV sont listées, sans pourcentage |
| Projets | 9 projets, dont des projets clients mêlés aux projets personnels sans distinction | Catalogue séparant personnel / HypeTech (clients) / références externes |
| Jeu | Runner DOM (`Game.tsx`) piloté par `setState` à chaque frame | Remplacé par Data Runner sur `<canvas>` (boucle rAF, pas de re-render React) |
| Contact | Express + Nodemailer Gmail, CORS `localhost:3000` uniquement → formulaire inopérant en production Vercel ; mail de confirmation envoyé à l'adresse saisie (vecteur de spam) | Route Handler Next.js, validation zod, honeypot + délai minimal + limitation de débit, envoi via l'API Resend, pas d'auto-réponse |
| Sécurité | **`server/.env` est versionné dans un dépôt public** (contient `EMAIL_USER`/`EMAIL_PASS`, mot de passe d'application Gmail) | Action requise par le propriétaire : révoquer ce mot de passe d'application Google et purger le fichier de l'historique. Le nouveau projet ignore tous les `.env*` sauf `.env.example` |
| CV | `public/CV_Moustapha_Sambe.pdf` obsolète (Villejuif, « Master Data Engineering & AI 2025–2027 ») | Remplacé par le CV actuel (`public/cv/Moustapha-Sambe-CV.pdf`) |
| Images | 10 captures PNG (0,5–2 Mo) | Réutilisées via `next/image` (AVIF/WebP générés à la volée) |
| Déploiement | Vercel (URL `portfolio-psi-blond-70.vercel.app` renvoie 404 au moment de l'audit) | Vercel, build statique + 1 Route Handler |
| SEO / a11y | Pas de sitemap, pas de metadata par page, pas de données structurées | Metadata API, sitemap, robots, OG image, JSON-LD Person/WebSite |

### Backend Express : verdict
Le serveur n'a qu'une route utile (`POST /api/contact`). Un serveur séparé n'est pas justifié : il est remplacé par `src/app/api/contact/route.ts`. **Aucune base de données** : les scores des jeux sont locaux (`localStorage`), les données GitHub sont lues à la volée et mises en cache (ISR).

## 2. HypeTech Digital (`taphacoobams/hypetech-digital`, privé)
Site Next.js 16 d'un studio digital. `lib/projects.ts` contient 19 réalisations décrites « à partir des README, du package.json et du site en ligne », sans chiffre inventé ; `lib/caseStudies.ts` contient des études de cas.
- Les dépôts de ces projets sont hébergés sur le compte `taphacoobams` (vérifiable), mais le dépôt ne précise pas qui a fait quoi ni le nom du client.
- **Présentation retenue** : catégorie « Projets clients — HypeTech Digital », rôle formulé « réalisé dans le cadre du studio HypeTech Digital ; dépôt hébergé sur mon compte GitHub ». Seule SOCABEG est attribuée personnellement, car le CV l'indique (« Conception et développement du site web de l'entreprise avec React JS »).
- Démos testées (HTTP 200) : socabeg.com, yoon-express, rentyx, magouglow.shop, yokalounge, enversdesdunes, senegalnautique, fanora-sn. **Injoignables** : noppaljaay.app, khalilcollection.com → affichés sans lien de démo.

## 3. Dépôts personnels

| Dépôt | Visibilité | État vérifié | Retenu |
|---|---|---|---|
| burnoutcheck | public, MIT | FastAPI + React/Vite + XGBoost ; métriques réelles dans `models/model_metadata.json` ; démo en ligne (200) | Oui — projet phare |
| dakarurbantraffic | public | ETL Overpass → GeoPandas → PostGIS, FastAPI, Random Forest ; **trafic simulé** (le README le dit) ; métriques `models/metrics.json` | Oui |
| frontieres_api | public | API Express + PostGIS, 14 régions / 46 départements / 552 communes / 25 515 localités (RGPH 2023) | Oui |
| sengeomap | public | React + Leaflet sur frontieres_api ; démo en ligne | Oui |
| applypilot | **privé** | Next.js 16, Prisma, pg-boss, Playwright, extension Chrome, IA optionnelle ; mono-utilisateur, local | Oui, sans lien de code |
| insidedakar | **privé** | Next.js 16 + Three.js, 110 392 bâtiments OSM, trafic simulé, missions | Oui, sans lien de code ni démo |
| wutiko | **privé** | Monorepo Next.js 16 / Express / Prisma / PostgreSQL, paiement Bictorys ; démo 404 | Oui, « en développement », sans démo |
| geogamesgalsen | privé | GeoSenegal Play — Next.js, MapLibre, Prisma ; démo en ligne | Oui (via catalogue HypeTech) |
| senemaille | privé | Boutique React/GSAP ; démo en ligne | Oui (client) |

Les dépôts privés n'ont **jamais** de bouton GitHub (lien mort pour un visiteur).

## 4. GitHub
88 dépôts, majoritairement privés. La section GitHub affiche uniquement les données publiques renvoyées par l'API GitHub (`/users/taphacoobams`, `/users/taphacoobams/repos`), revalidées toutes les 6 h, avec un état dégradé explicite si l'API ne répond pas. Aucune statistique codée en dur.

## 5. CV
Le CV de novembre 2026 correspond exactement au brief (intitulés, dates, missions). Il contient le numéro de téléphone : le site ne l'affiche pas, mais le PDF téléchargeable le contient (choix du propriétaire, signalé en limitation).
