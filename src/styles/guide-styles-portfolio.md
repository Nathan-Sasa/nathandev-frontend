# Guide de styles — Portfolio Jonathan Bikuta Sasa

> **Objectif :** définir une base visuelle cohérente, accessible, responsive et facile à maintenir pour le portfolio.
>
> Ce document décrit les règles de conception et le rôle des quatre fichiers CSS principaux : `_tokens.css`, `_themes.css`, `_typography.css` et `styles.css`.

## 1. Principes de conception

Le portfolio doit refléter une identité professionnelle, minimaliste et technique.

- **Clarté avant décoration :** chaque élément visuel doit aider à comprendre le contenu ou à naviguer.
- **Cohérence :** réutiliser les couleurs, espacements, tailles et rayons définis dans les tokens.
- **Sobriété :** éviter les effets, ombres et animations qui n'apportent pas de valeur.
- **Responsive dès le départ :** concevoir les composants pour mobile, tablette et desktop.
- **Accessibilité :** conserver un contraste suffisant, des états de focus visibles et des contrôles utilisables au clavier.
- **Maintenabilité :** éviter les valeurs arbitraires répétées dans les composants.

### Direction visuelle retenue

- Style : professionnel, minimaliste et technique.
- Thèmes : clair et sombre, avec un sélecteur de thème.
- Couleur principale : corail `#E88970`.
- Couleur secondaire : vert canard `#287C78`.
- Police principale : Inter.
- Police technique / code : JetBrains Mono.

## 2. Organisation des quatre fichiers CSS

| Fichier | Responsabilité |
|---|---|
| `_tokens.css` | Valeurs de référence : couleurs de marque, espacements, rayons, tailles et dimensions. |
| `_themes.css` | Valeurs des variables selon le thème clair ou sombre. |
| `_typography.css` | Familles, tailles, graisses, hauteurs de ligne et hiérarchie typographique. |
| `styles.css` | Imports, reset, styles globaux et utilitaires réellement partagés. |

**Règle importante :** chaque fichier doit avoir une responsabilité claire. Ne redéfinis pas les mêmes variables à plusieurs endroits.

## 3. `_tokens.css` — Valeurs de référence

Les tokens sont les valeurs réutilisables du système de design. Ils évitent de choisir une nouvelle valeur à chaque composant.

### Éléments à documenter

- Couleurs de marque : primaire et secondaire.
- Familles de polices.
- Échelle typographique.
- Échelle d'espacement.
- Rayons de bordure.
- Dimensions de mise en page.
- Éventuellement : niveaux d'élévation et durées d'animation.

### Palette de marque

| Token | Valeur | Usage |
|---|---|---|
| `--brand-primary` | `#E88970` | Accent principal, liens importants et actions principales. |
| `--brand-secondary` | `#287C78` | Accent secondaire, éléments complémentaires. |

### Échelle d'espacement

Utiliser une base de 4 px. Privilégier cette échelle plutôt que des valeurs inventées.

| Token indicatif | Valeur |
|---|---:|
| `--space-1` | 4 px |
| `--space-2` | 8 px |
| `--space-3` | 12 px |
| `--space-4` | 16 px |
| `--space-5` | 20 px |
| `--space-6` | 24 px |
| `--space-8` | 32 px |
| `--space-10` | 40 px |
| `--space-12` | 48 px |
| `--space-16` | 64 px |

### Rayons

| Token indicatif | Valeur | Usage |
|---|---:|---|
| `--radius-sm` | 6 px | Petits contrôles et badges. |
| `--radius-md` | 12 px | Boutons, champs et cartes. |
| `--radius-lg` | 18 px | Grandes surfaces et panneaux. |

### Dimensions de mise en page

- Largeur maximale du contenu : `1120px`.
- Hauteur indicative de l'en-tête : `76px`.
- Les conteneurs conservent des marges latérales fluides sur les petits écrans.

### Règles d'utilisation

1. Déclarer ici une valeur réutilisable plutôt que de la recopier dans plusieurs composants.
2. Utiliser des noms explicites qui décrivent le rôle de la valeur.
3. Ne pas confondre un token de marque avec une couleur de surface ou de texte propre à un thème.
4. Ajouter un token seulement s'il répond à un besoin réel ou récurrent.

## 4. `_themes.css` — Thème clair et thème sombre

Ce fichier associe les rôles visuels aux couleurs adaptées à chaque thème.

Le thème est piloté par l'attribut `data-theme` placé sur l'élément racine, par exemple :

```html
<html data-theme="dark">
```

### Palette du thème sombre

| Rôle | Valeur |
|---|---|
| Arrière-plan principal | `#11141B` |
| Surface / carte | `#191E28` |
| Surface secondaire | `#252D3A` |
| Texte principal | `#F1F3F6` |
| Texte secondaire | `#A4ADBA` |
| Bordure | `#303846` |

### Palette du thème clair

| Rôle | Valeur |
|---|---|
| Arrière-plan principal | `#F7F8FA` |
| Surface / carte | `#FFFFFF` |
| Surface secondaire | `#EDF0F4` |
| Texte principal | `#202936` |
| Texte secondaire | `#66717F` |
| Bordure | `#E3E7EC` |

### Noms de variables recommandés

- `--color-background`
- `--color-surface`
- `--color-surface-muted`
- `--color-text`
- `--color-text-muted`
- `--color-border`
- `--color-primary`
- `--color-secondary`

Les composants utilisent ces variables sémantiques. Ils ne doivent pas décider eux-mêmes si le thème est clair ou sombre.

### Règles de thème

- Éviter les couleurs codées en dur dans les composants pour les arrière-plans et les textes.
- Le changement de thème doit modifier les variables, pas nécessiter une deuxième version de chaque composant.
- Vérifier le contraste dans les deux thèmes.
- Ne pas utiliser le corail comme petit texte sur fond blanc si le contraste est insuffisant.
- Vérifier que les images, logos et illustrations restent lisibles dans les deux thèmes.

## 5. `_typography.css` — Règles typographiques

La typographie organise l'information et donne son rythme à la page.

### Familles

- **Inter :** textes, titres, navigation, boutons et formulaires.
- **JetBrains Mono :** extraits de code, éléments techniques ou petites annotations.

### Hiérarchie indicative

| Élément | Taille indicative | Règle |
|---|---:|---|
| H1 | 40–56 px | Un titre principal clair par page. |
| H2 | 28–36 px | Introduit les grandes sections. |
| H3 | 20–24 px | Titre d'une carte ou sous-section. |
| Texte courant | 16 px | Lecture confortable. |
| Petit texte | 14 px | Métadonnées et informations secondaires. |
| Code | 14–16 px | Utiliser JetBrains Mono. |

Ces tailles sont des repères initiaux : elles pourront être ajustées après les essais sur les maquettes et les vrais contenus.

### Règles typographiques

- Définir une hauteur de ligne confortable pour les paragraphes.
- Garder une hiérarchie visible entre H1, H2, H3 et texte courant.
- Éviter les paragraphes trop larges.
- Ne pas utiliser la police monospace pour les longs paragraphes.
- Éviter de multiplier les graisses et les tailles sans raison.
- Prévoir des tailles fluides pour les grands titres si nécessaire, avec `clamp()`.

### Chargement des polices

Pour la production, privilégier des fichiers de polices auto-hébergés lorsque c'est possible. Si une police externe est utilisée, vérifier les conditions de chargement, les performances et la disponibilité réseau.

## 6. `styles.css` — Styles globaux

Ce fichier est le point d'entrée des styles globaux. Il ne doit pas devenir l'endroit où l'on place tous les styles de l'application.

### Il peut contenir

- Les imports des fichiers de tokens, thèmes et typographie.
- Le reset CSS léger.
- Les styles de `html`, `body` et de l'application.
- Le comportement global du conteneur.
- Les styles de focus accessibles.
- Les règles globales de sélection et de médias.
- Les utilitaires globaux réellement partagés.

### Il ne doit pas contenir

- Les styles propres à une carte de projet.
- Les styles d'une section spécifique.
- Les variantes propres à un seul composant Angular.
- Des correctifs temporaires oubliés.
- Des valeurs de couleur ou d'espacement répétées sans token.

### Ordre des imports

Si des `@import` CSS sont utilisés, ils doivent apparaître avant les règles CSS ordinaires. Vérifier également l'ordre réel de chargement dans le projet Angular.

## 7. Responsive design

Les mises en page doivent s'adapter au contenu et à l'espace disponible.

### Breakpoints de départ

| Cible | Largeur |
|---|---|
| Mobile | moins de `640px` |
| Tablette | `640px` à `1023px` |
| Desktop | `1024px` et plus |

Ces breakpoints sont des repères, pas des règles absolues. Un composant peut nécessiter un ajustement à une autre largeur.

### Règles responsive

- Commencer par une mise en page mobile simple.
- Éviter les largeurs fixes qui provoquent un débordement.
- Utiliser Flexbox et Grid selon le besoin.
- Vérifier les textes longs, les boutons, les formulaires et les cartes.
- Ne pas masquer une information importante uniquement pour gagner de la place.
- Tester au minimum les vues mobile, tablette et desktop.

## 8. Accessibilité et états interactifs

Chaque élément interactif doit être utilisable et compréhensible.

- Le contraste texte/fond doit rester suffisant dans les deux thèmes.
- Les boutons et liens doivent avoir des états `:hover` et `:focus-visible` perceptibles.
- Ne jamais supprimer l'indicateur de focus sans le remplacer.
- Les champs de formulaire doivent avoir un label explicite.
- Ne pas transmettre une information uniquement par la couleur.
- Respecter `prefers-reduced-motion` pour limiter les animations.
- Les zones cliquables doivent être suffisamment grandes sur mobile.
- Les icônes seules doivent avoir un nom accessible.

### États à prévoir pour les composants

- Normal.
- Survol (`hover`).
- Focus clavier (`focus-visible`).
- Actif (`active`).
- Désactivé (`disabled`).
- Erreur ou validation, lorsque cela s'applique.

## 9. Composants UI à documenter

Les composants réutilisables doivent avoir des règles propres, distinctes des styles globaux.

### Boutons

Documenter les variantes (primaire, secondaire, contour, texte si nécessaires), les tailles, les états interactifs, l'usage de chaque variante et les règles pour les boutons avec icône.

### Badges

Documenter les usages (technologie, catégorie, statut), les couleurs autorisées, la taille et le comportement sur mobile.

### Champs de formulaire

Documenter le label, le placeholder, le texte d'aide, les états focus/erreur/désactivé, les messages de validation et l'espacement.

### Cartes de projet

Documenter la structure du contenu, le ratio de l'image, le titre, la description, les technologies, les liens, le comportement au survol et au focus, ainsi que l'adaptation mobile.

## 10. Conventions de nommage et maintenance

- Utiliser des noms explicites et cohérents.
- Préférer les variables CSS sémantiques aux valeurs brutes.
- Éviter les sélecteurs trop profonds et trop spécifiques.
- Ne pas utiliser `!important` comme solution habituelle.
- Garder les styles d'un composant près de ce composant, selon les conventions Angular du projet.
- Supprimer les règles devenues inutiles.
- Documenter les exceptions et expliquer pourquoi elles existent.

## 11. Checklist avant validation d'un style

- [ ] Le style respecte les tokens existants.
- [ ] Il fonctionne en thème clair et sombre.
- [ ] Il reste lisible et accessible.
- [ ] Il fonctionne sur mobile, tablette et desktop.
- [ ] Les états hover, focus et disabled sont prévus si nécessaire.
- [ ] Il ne crée pas de débordement horizontal.
- [ ] Il ne duplique pas une règle déjà existante.
- [ ] Le nom des classes et variables est compréhensible.
- [ ] Le rendu reste cohérent avec le reste du portfolio.

## 12. Décisions à confirmer au fil du projet

Ce guide est une base de travail, pas une norme figée. Les éléments suivants devront être confirmés pendant l'intégration :

- Les tailles définitives de la typographie après intégration des vrais contenus.
- Les contrastes exacts des couleurs et des états interactifs.
- Les breakpoints réellement nécessaires.
- Les éventuels tokens d'ombres et d'animations.
- Le mode de chargement final des polices.
- Les règles détaillées de chaque composant UI.

**Principe final :** si une nouvelle règle est utile à plusieurs endroits, envisager de l'intégrer au système de design. Si elle ne concerne qu'un composant, la garder dans les styles de ce composant.
