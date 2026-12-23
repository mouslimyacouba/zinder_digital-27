# Zinder Digital V2 — Audit final LOT 03

## Portée

Contrôle complémentaire statique effectué sans modification du design, des tarifs, des coordonnées, de Formspree ou des fonctionnalités existantes.

Aucun commit, push, merge ou déploiement n'a été effectué.

## Résumé

Conclusion : **VALIDABLE**, sous réserve des contrôles visuels et navigateur explicitement non disponibles dans cet environnement.

## Contrôles effectués

### 1. Menu mobile Lot 02

Constat : conforme.

- Le bouton conserve `aria-controls="primary-navigation"` et `aria-expanded="false"`.
- Le JavaScript ouvre et ferme le menu en modifiant les classes et les attributs ARIA.
- Les liens ferment le menu sous 920 px.
- La touche Escape ferme le menu.
- Un changement de largeur supérieur à 920 px ferme le menu.
- Les règles CSS masquent la navigation entre 921 px et utilisent un menu vertical absolu en dessous de 920 px.
- Le menu ouvert dispose d'une hauteur maximale et d'un défilement vertical.

Point non vérifié : manipulation réelle du bouton, rendu, fermeture au toucher et maintien du focus dans un navigateur.

### 2. `prefers-reduced-motion` et mots rotatifs

Constat : mitigé.

- La feuille CSS contient `@media (prefers-reduced-motion: reduce)`.
- Dans ce mode, les éléments `.reveal` deviennent visibles immédiatement, les transformations sont supprimées, les transitions sont désactivées et le défilement lisse est désactivé.
- Aucun élément `.rotate-word` n'est présent dans le HTML actuel.
- Par conséquent, le bloc JavaScript lié aux mots rotatifs ne trouve aucun élément actif dans la page et ne lance pas son minuteur en pratique.
- Le JavaScript ne contient toutefois pas de garde explicite avec `matchMedia("(prefers-reduced-motion: reduce)")`. Si des mots rotatifs étaient réintroduits, la boucle devrait être conditionnée à cette préférence.

Correction indispensable pour l'état actuel : aucune.
Correction recommandée pour la robustesse future : ajouter une garde JS autour de `setInterval` si les mots rotatifs sont réutilisés.

### 3. Trois offres

Constat : conforme.

- Présence digitale : 25 000 FCFA.
- Visibilité locale : 50 000 FCFA.
- Pack Visibilité : 100 000 FCFA.
- Chaque carte indique « À partir de », conserve une description et des prestations cohérentes avec le contenu existant.
- Le texte précise que le périmètre exact doit être confirmé.
- Le Pack Visibilité est mis en valeur sans masquer les deux autres offres.
- Aucun engagement, garantie, délai ou prix supplémentaire n'a été ajouté.
- La mention « À confirmer » n'est pas présente dans la carte des offres.

### 4. Carte AtelierPro

Constat : conforme.

- La carte décrit AtelierPro comme une application mobile de gestion d'atelier destinée aux artisans.
- Les fonctions clients, commandes, paiements, reçus et suivi d'activité sont présentes.
- La mention « Application Android — APK disponible sur demande » est conservée.
- La véritable capture locale `assets/images/atelierpro-commande.jpg` est utilisée.
- Le lien vers `https://atelier-pro-showcase.vercel.app/` est conservé.

### 5. Concepts de démonstration

Constat : conforme.

- Boutique, Restaurant et Centre de formation portent chacun la mention « Concept de démonstration ».
- L'introduction indique que ces démonstrations ne remplacent pas des références clients vérifiées.
- Les cartes sont présentées comme des exemples de structure ou de parcours utilisateur.
- Aucun texte ni aucune capture ne les présente comme des clients réels.

### 6. WhatsApp, email et Formspree

Constat : conforme au niveau statique.

- Tous les liens WhatsApp utilisent toujours `https://wa.me/22782199929`, avec les variantes de texte existantes.
- Le lien email reste `mailto:mouslimyac@gmail.com`.
- Le formulaire conserve l'action `https://formspree.io/f/mzebpvdr` en POST.
- Les champs, les coordonnées visibles et les textes commerciaux liés au contact n'ont pas été modifiés.
- Vérifications réseau effectuées :
  - WhatsApp : HTTP 200.
  - AtelierPro : HTTP 200.
  - Formspree : réponse HTTP 400 à une requête GET directe. Cette réponse ne constitue pas un envoi de formulaire et ne permet pas de valider un envoi réel POST.

Point non vérifié : réception réelle du formulaire, redirection, réponse serveur, erreurs réseau et destinataire.

### 7. Ancres HTML et ressources

Constat : conforme.

- Aucun identifiant HTML en doublon n'a été détecté.
- Toutes les ancres internes correspondant aux liens de navigation existent dans la page.
- Les ressources locales utilisées existent :
  - `assets/css/style.css`
  - `assets/images/logo.png`
  - `assets/images/atelierpro-commande.jpg`
  - `assets/js/main.js`
- Aucun chemin local manquant n'a été détecté.

Réserve : les liens du pied de page « Mentions légales » et « Politique de confidentialité » utilisent toujours `href="#"`. Ces pages sont hors périmètre et ne constituent pas des ancres internes vers une section existante. Cette réserve ne provient pas d'une modification du Lot 03.

### 8. Responsive et débordement horizontal

Constat : absence de problème statique identifié, non vérifié visuellement.

- Les règles CSS comprennent les seuils 920 px, 760 px et 560 px.
- À 560 px et moins, les grilles principales passent à une colonne.
- Les cartes tarifaires passent à une colonne et le Pack Visibilité reprend sa place normale.
- Les services passent à une colonne sous 560 px.
- Les étapes passent à une colonne sous 560 px.
- Le menu mobile dispose d'un défilement vertical sous 920 px.
- `body{overflow-x:hidden;}` masque tout débordement horizontal au lieu de diagnostiquer sa source.
- Les médias sont limités à `max-width:100%`, et les cartes AtelierPro utilisent une proportion ou une hauteur contrôlée.

Points non vérifiés :
- Rendu réel à 360 px, 390 px, 768 px, 1366 px et 1920 px.
- Présence ou absence de débordement réel par mesure du navigateur.
- Coupure de texte, superposition du menu, accessibilité du bouton flottant et comportement du formulaire.

### 9. ARIA et états de focus

Constat : conforme au niveau statique.

- Le bouton menu conserve `aria-label`, `aria-expanded` et `aria-controls`.
- Les liens WhatsApp externes utilisent `target="_blank"` avec `rel="noopener"`.
- Le message du formulaire possède `role="status"` et `aria-live="polite"`.
- Les SVG décoratifs des services utilisent `aria-hidden="true"`.
- Les éléments graphiques complémentaires à propos utilisent `aria-hidden="true"`.
- Les champs du formulaire possèdent des éléments `label` associés.
- Une règle globale `:focus-visible` fournit un contour orange visible.

Points non vérifiés :
- Ordre réel du focus.
- Retour du focus après fermeture du menu.
- Contraste calculé sur toutes les surfaces.
- Comportement du lecteur d'écran.

## Problèmes trouvés

1. Mineur : le bloc JavaScript des mots rotatifs ne vérifie pas explicitement `prefers-reduced-motion`, alors que les mots rotatifs ne sont plus présents dans le HTML actuel.
2. Mineur et hors périmètre : les liens « Mentions légales » et « Politique de confidentialité » sont des ancrages `#` provisoires.
3. Non vérifiable : absence de navigateur graphique dans l'environnement, donc aucun test réel des dimensions, du menu, du focus ou du défilement horizontal.

## Corrections indispensables

Aucune correction indispensable n'a été identifiée pour rendre le Lot 03 fonctionnellement valide dans son périmètre actuel.

Avant réutilisation future des mots rotatifs, une garde JavaScript basée sur `prefers-reduced-motion` serait toutefois recommandée.

## Éléments non vérifiables

- Captures desktop/mobile.
- Rendu réel à 360 px, 390 px, 768 px, 1366 px et 1920 px.
- Interaction réelle avec le menu mobile.
- Mesure du débordement horizontal dans le moteur de rendu.
- Envoi réel du formulaire Formspree.
- Navigation externe réelle avec navigateur.
- Contraste final dans les états de focus.
- Comportement réel avec lecteur d'écran.

## Conclusion

**VALIDABLE sous réserve des contrôles navigateur non disponibles.**

Les vérifications statiques ne montrent aucun problème bloquant dans les services, les tarifs, AtelierPro, les concepts de démonstration, les liens conservés, les ancres, les ressources ou les attributs ARIA principaux. Les réserves concernent principalement les tests visuels et navigateur qui ne peuvent pas être remplacés par une inspection statique.
