# 05 — Design System

Tous les jetons sont déclarés dans `src/app/globals.css` (`:root` + `@theme` Tailwind 4). Aucune couleur ni police littérale hors de ce bloc.

## Couleurs
| Jeton | Valeur | Usage |
|---|---|---|
| `--ink` | `#0d0e10` | fond graphite profond |
| `--ink-2` | `#15171a` | surfaces (panneaux, champs) |
| `--ink-3` | `#1e2125` | survol, pistes |
| `--line` | `#2b2f34` | filets, bordures |
| `--paper` | `#ece8df` | texte principal (blanc cassé) |
| `--paper-dim` | `#a29e95` | texte secondaire (contraste 7,4:1 sur `--ink`) |
| `--paper-faint` | `#6f6c66` | décor, jamais pour du texte utile |
| `--signal` | `#ff6a3d` | accent unique : actions, focus, donnée active (contraste 6,9:1) |
| `--signal-ink` | `#1a0d08` | texte sur accent |
| `--viz-1..4` | `#ff6a3d` `#7fd1c7` `#f2c14e` `#9fb4ff` | réservées aux graphiques et aux jeux |
| `--ok` / `--err` | `#7fd1c7` / `#ff8a7a` | états de formulaire et de validation |

## Typographie
- **Bricolage Grotesque** (titres, variable, graisse 600 unique pour les titres) — expressive, légèrement condensée en grand corps.
- **Geist** (texte, interface). Code : pile monospace système (pas de troisième famille chargée).
- Échelle fluide : `--step--1` 0,875rem · `--step-0` 1rem (corps 17px) · `--step-1` 1,25rem · `--step-2` 1,75rem · `--step-3` clamp(2.2rem, 4vw, 3.4rem) · `--step-4` clamp(3rem, 7vw, 6.2rem) · `--step-5` clamp(3.4rem, 12.5vw, 11.5rem) (nom du hero).
- Étiquettes, en-têtes de tableaux, tags : police du texte, un cran plus petit, casse normale, sans interlettrage.

## Espacements et grille
Base 4 px ; jetons `--space-1..9` (4, 8, 12, 16, 24, 32, 48, 72, 120). Conteneur `min(100% - 2*gutter, 1320px)`, gouttière `clamp(20px, 4vw, 48px)`. Grille 12 colonnes, `minmax(0, 1fr)`, gap 24 px.

## Composants
- **Bouton principal** : fond `--signal`, texte `--signal-ink`, rayon 999px, hauteur 48px. **Secondaire** : bordure `--line`, texte `--paper`. Un seul style principal par écran.
- **Tag** : bordure `--line`, rayon 6px, police texte `--step--1`.
- **Carte projet** : pas de cadre ; image (rayon 10px) + texte dessous ; survol : image `scale(1.03)`, titre souligné.
- **Panneaux** (lab, jeux) : `--ink-2`, bordure `--line`, rayon 14px. Jamais de carte dans une carte.
- **Modale / menu mobile** : plein écran, `--ink` à 98 %, focus piégé, Échap ferme.

## Mouvement
Durées 180 ms (micro), 420 ms (apparition), 700 ms (révélation de titre). Courbe `cubic-bezier(.2,.7,.1,1)`. Seuls `transform` et `opacity` sont animés. Réduit : durées à 0, contenu visible.

## États interactifs
Repos, survol, `:focus-visible` (contour 2px `--signal`, décalage 3px, instantané), actif (`scale(.98)`), désactivé (fond, texte et curseur changent, pas seulement l’opacité), chargement (libellé + spinner), succès, erreur (texte + couleur, jamais la couleur seule).

## Contrôle qualité (Hallmark sloplint)
Le CSS porte l'en-tête Hallmark (`src/app/globals.css`). Passe `sloplint --render` sur l'accueil, les projets, une étude de cas et les quatre démos du Lab. Corrigés : classes de composants déplacées dans `@layer components` (elles écrasaient les utilitaires responsive), contraste des libellés du hero et des bordures de champs, hauteur des petits boutons portée à 44 px, débordement horizontal mobile du Lab, titres de section des études de cas, mesure du texte plafonnée à 68ch, erreur d'hydratation React dans « Profil ».

Écarts assumés, car le brief prime :
- **Plus de 80 mots par écran** dans la timeline des expériences : les missions du CV sont reproduites mot pour mot, comme demandé.
- **Sous-titre du hero** (« Data Engineering · Artificial Intelligence · Software Engineering ») imposé par le brief, en plus du nom et de la phrase d'accroche.
- **Couvertures générées** (graphes de flux) pour les projets sans capture publique : jamais de fausse capture d'écran.
- Les heuristiques « page marketing » (hero d'un écran, sections fines) ne s'appliquent pas aux pages outils du Lab.
