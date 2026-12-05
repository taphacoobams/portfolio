# Portfolio — Moustapha Sambe

Data Engineering · Artificial Intelligence · Software Engineering
Production : https://taphacoobams.vercel.app

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS 4 · next-intl (FR/EN) · Motion · EmailJS · Vitest · Playwright.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner EmailJS (voir plus bas)
npm run dev                  # http://localhost:3000 → redirige vers /fr
```

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` / `npm start` | build de production / serveur de production |
| `npm run typecheck` | TypeScript strict |
| `npm run lint` | ESLint (config Next.js) |
| `npm test` | tests unitaires Vitest |
| `npm run test:e2e` | tests Playwright (desktop + mobile) — après `npm run build` |
| `npm run check` | typecheck + lint + tests + build |

Sur macOS 13, Playwright ne fournit plus Chromium : les tests utilisent Google Chrome installé (`channel: 'chrome'`). Ailleurs : `PW_CHANNEL=chromium npx playwright install chromium`.

## Variables d'environnement

| Variable | Côté | Rôle |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | URL canonique (défaut `https://taphacoobams.vercel.app`) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | public | service EmailJS |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | public | modèle EmailJS |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | public | clé **publique** EmailJS (conçue pour le navigateur) |
| `GITHUB_TOKEN` | serveur, optionnel | relève la limite de l'API GitHub |

### Configurer EmailJS
1. Créer un compte sur emailjs.com, ajouter un service (Gmail…), noter son **Service ID**.
2. Créer un modèle avec les variables `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}` ; mettre `{{reply_to}}` en « Reply To ». Noter le **Template ID**.
3. Account → API Keys : copier la **Public Key**.
4. Dans EmailJS → Security : restreindre les domaines autorisés à `taphacoobams.vercel.app` (et `localhost` en dev).
5. Renseigner les trois variables dans `.env.local` et sur Vercel (Project → Settings → Environment Variables), puis redéployer.

Sans ces variables, le formulaire valide les champs puis affiche l'email direct : aucun bouton mort.

## Structure

```
src/app/[locale]/        pages (accueil, /projects, /projects/[slug]), layout, 404, erreurs, image OG
src/app/                 sitemap, robots, manifest, icône
src/components/home/     sections de l'accueil (Hero, Profil, Projets, Parcours, GitHub, Jeu, Contact)
src/components/games/    Sahel Run : logique pure (runner.logic.ts, testée) + rendu canvas
src/components/project/  cartes, galerie filtrable, diagramme d'architecture, comparaison de modèles
src/content/             contenu typé et bilingue : profil, expériences, formation, compétences, projets
messages/                libellés d'interface fr.json / en.json (même jeu de clés, vérifié par test)
docs/                    audit, catalogue, product design, architecture, design system
```

## Mettre à jour le contenu
- Expériences, formation, compétences : `src/content/profile.ts`
- Projets (et pages détaillées) : `src/content/projects.ts` — tout chiffre doit porter sa `source`.
- Dépôts GitHub mis en avant : `FEATURED_REPOS` dans `src/lib/github.ts`
- CV : remplacer `public/cv/Moustapha-Sambe-CV.pdf`

## Déploiement (Vercel)
Le projet Vercel lié au dépôt `taphacoobams/portfolio` déploie `main`. Si l'ancien projet était configuré pour Create React App, vérifier dans Settings → Build : Framework Preset **Next.js**, commande `next build`, dossier de sortie par défaut. Ajouter les variables EmailJS.

## Limites connues
- Rate limiting côté client uniquement (+ limite EmailJS) ; activer le reCAPTCHA EmailJS si du spam apparaît.
- Section GitHub dépendante de l'API GitHub (cache 6 h, état de repli affiché si indisponible).
- Le CV PDF contient le numéro de téléphone (le site ne l'affiche pas).
