# 03 — Product Design

> **Révisions demandées par le propriétaire (5 décembre 2026)** — elles priment sur la suite du document :
> - Formulaire de contact envoyé par **EmailJS** (côté client, clé publique) au lieu d'un Route Handler + Resend.
> - **Un seul jeu**, sans thème data : *Sahel Run*, course infinie dans l'esprit du jeu hors ligne de Chrome (sauter, se baisser, obstacles au sol et oiseaux, vitesse croissante, record local). Les cinq jeux et les quatre démos du Lab sont retirés.
> - **Section « Six domaines » supprimée** ; les compétences du CV sont listées dans « Profil ».
> - **Projets et GitHub** : uniquement les projets data/IA, plus deux projets web (SOCABEG, Yoon Express ; dépôts `portfolio` et `greenmarket` côté GitHub).
> - **Expériences** : missions sans puces.
> - **Hero** : intitulés animés en machine à écrire (s'écrit, s'efface, le suivant s'écrit), comme sur l'ancien portfolio.
> - **Démo BurnoutCheck retirée** : `burnoutcheck.vercel.app` sert une autre application (« Open Hearts — Burnout Self-Assessment »), pas le projet du dépôt.
> - **SenGeoMap** : dépôt privé, plus de lien GitHub.


## Positionnement
**Data Engineering · Artificial Intelligence · Data Science · Software Engineering.**
Message en une phrase : *« Je construis la chaîne complète : des données brutes au modèle, du modèle au produit. »*
Les trois dimensions du brief structurent le récit : **données** (intégration, pipelines, analyse) → **intelligence** (ML, IA, agents) → **produit** (frontend, backend, API).

## Audiences et parcours
| Visiteur | Ce qu'il cherche | Où il le trouve |
|---|---|---|
| Recruteur (30 s) | Profil, poste visé, CV, contact | Hero (titre, phrase, 3 actions), Expériences, bouton CV permanent dans la navigation |
| Responsable technique (5 min) | Preuves : projets, choix techniques, code | Projets → pages `/projects/[slug]` (architecture, stack, résultats sourcés), GitHub |
| Curieux | Interaction | The Lab (4 démos), The Playground (5 jeux) |

## Récit au scroll (page d'accueil)
1. **Intro** (≤ 1,4 s, une fois par session, ignorée si `prefers-reduced-motion`) : les lettres du nom se composent sur une grille de points, puis s'effacent. Le contenu est rendu dessous : rien n'est bloqué.
2. **Hero** : nom en très grand, sous-titre du brief, une phrase, trois actions (projets, CV, contact), liens GitHub/LinkedIn. Signature visuelle : **un réseau de neurones vivant** — des paquets de données circulent de la couche « sources » vers la couche « produit » ; le pointeur réveille les nœuds proches.
3. **À propos** : texte éditorial dont les mots s'allument au scroll ; trois colonnes Données / Intelligence / Produit.
4. **Domaines** : six univers en défilement horizontal épinglé sur desktop (pile verticale sur mobile). Chaque panneau : technologies et projets associés (liens).
5. **Projets** : filtres (Tous, Data Analytics, Data Engineering, Data Science, AI, Automation, Full Stack, Projets clients) ; galerie éditoriale à formats variés (le premier projet en grand, alternance large/étroit).
6. **Expériences** : timeline dont le trait se dessine au scroll ; missions exactes du CV.
7. **Formation** : trois lignes en table éditoriale.
8. **GitHub** : données publiques en direct (dépôts, langages, récents).
9. **Open Source Explorations** : références étudiées, clairement séparées.
10. **The Lab** et **The Playground** : aperçus qui ouvrent chaque démo/jeu sur sa propre route (chargement à la demande).
11. **Contact** : formulaire + liens.
12. **Footer** minimal.

## Navigation
Barre fixe fine : monogramme, ancres (Projets, Parcours, Lab, Jeux, Contact), sélecteur FR/EN, bouton CV. Mobile : menu plein écran accessible (focus piégé, Échap). Lien d'évitement « Aller au contenu ».

## Animations
- Bibliothèque unique : **Motion** (successeur de Framer Motion) pour les apparitions, la progression au scroll (`useScroll`/`useTransform`), le défilement horizontal épinglé et les transitions. GSAP/ScrollTrigger et Lenis ne sont **pas** ajoutés : Motion couvre les besoins (pas de timeline complexe) et le scroll natif reste le plus fiable sur mobile.
- Uniquement `transform` et `opacity`. Pas d'animation permanente hors du hero (mis en pause hors écran et onglet masqué).
- `prefers-reduced-motion` : intro ignorée, parallax et défilement horizontal désactivés, contenu visible d'emblée.

## Responsive
Mobile-first, points de rupture 640 / 960 / 1280. Conteneur plafonné à 1320 px. Défilement horizontal remplacé par une pile sous 960 px. Jeux : contrôles tactiles (tap pour sauter, boutons pour Memory/Puzzle). Tableaux : défilement horizontal interne, jamais la page.
