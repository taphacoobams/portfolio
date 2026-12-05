# Moustapha Sambe — guide du logo

Conçu avec le skill [logo-design](https://github.com/kaankiziltug/logo-design-skill), comme le logo de Nayari : brief, trois pistes testées (16 px, une couleur, inversé), direction choisie par le propriétaire (« M avec S »), puis kit.

![Pistes explorées](concepts.png)
![Kit retenu](kit.png)

## 1. Le logo

- **Idée** : les initiales **MS** tracées d’un seul trait de même épaisseur. Les deux branches du M descendent à 60° et se rejoignent sur un **nœud vermillon** : le point où les flux de données se rencontrent. Le S suit le même trait, avec des courbes de rayon constant.
- **Héritage** : le point vermillon de l’ancien « • M. Sambe » devient le nœud du M.
- **Construction** : canevas de 296 × 256 ; trait de 30 ; branches à 60° exactement ; nœud de rayon 19 séparé des branches par un vide de 8 ; S composé de deux demi-cercles de rayon 38. Les traits sont convertis en contours pleins : aucun fichier ne contient de `stroke` ni de texte.
- **Mot** : « Moustapha Sambe » composé en **Bricolage Grotesque 600** (licence SIL OFL 1.1, la police des titres du site) et vectorisé : aucun fichier ne dépend d’une police installée.

## 2. Fichiers (`public/brand/`)

| Fichier | Usage |
|---|---|
| `ms-logo-horizontal-color.svg` | Version principale sur fond clair (encre + nœud vermillon) |
| `ms-logo-horizontal-on-ink.svg` | Version principale sur fond graphite (papier + vermillon) |
| `ms-logo-stacked-*.svg` | Version empilée |
| `ms-symbol-color.svg`, `ms-symbol-on-ink.svg` | Symbole seul |
| `ms-symbol-small-color.svg` | Coupe pour 16 à 24 px : trait plus épais, nœud plus gros, vides plus larges |
| `*-black.svg`, `*-white.svg` | Une couleur (le nœud prend la couleur du reste) |
| `ms-app-icon.svg`, `ms-app-icon-maskable.svg`, `ms-favicon.svg` | Icônes |

Dans l’application :
- `src/app/icon.svg` : copie de `ms-favicon.svg`.
- `src/app/apple-icon.png` et `public/icons/*.png` : rendus des icônes (Chrome).
- `src/components/brand/Logo.tsx` : le même tracé, en couleur courante, avec le nœud en `--color-signal`. Utilisé dans la navigation, le pied de page et l’image de partage.

## 3. Zone de protection

Garder autour du logo un espace libre égal à **la hauteur du nœud** (38 unités, environ 15 % de la hauteur du symbole), sur tous les côtés.

## 4. Tailles minimales

| Version | Écran | Impression |
|---|---|---|
| Horizontale | 120 px de large | 30 mm |
| Symbole | 24 px de haut (en dessous : `ms-symbol-small-color.svg` ou le favicon) | 6 mm |

## 5. Couleurs

| Rôle | HEX | RGB |
|---|---|---|
| Graphite (encre) | `#0d0e10` | 13, 14, 16 |
| Papier | `#ece8df` | 236, 232, 223 |
| Vermillon (nœud) | `#ff6a3d` | 255, 106, 61 |

Associations autorisées : encre et vermillon sur papier ou blanc ; papier et vermillon sur graphite ; noir sur blanc ; blanc sur photo sombre et calme. Le vermillon est réservé au nœud. Valeurs CMJN et Pantone : à établir avec l’imprimeur.

## 6. À ne pas faire

Ne pas étirer, incliner ni faire pivoter · ne pas recolorer les lettres en vermillon · ne pas coller le nœud aux branches · ne pas changer l’angle des branches · ne pas ajouter d’ombre, de contour ou de dégradé · ne pas réécrire « Moustapha Sambe » au clavier dans une autre police.

## 7. Avant adoption définitive

Faire une recherche d’antériorité (bases de marques, recherche d’image inversée) : la conception ne garantit pas la disponibilité juridique du signe.
