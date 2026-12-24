# Zinder Digital V2 — Rapport LOT 09, Phase 2

## 1. Résumé

L'audit visuel a été exécuté dans Chromium Headless avec Playwright, aux sept dimensions prescrites. Il a confirmé trois défauts responsive précis, corrigés dans `assets/css/style.css`. Les captures finales montrent le site depuis le haut de page et incluent l'image AtelierPro chargée.

## 2. Défauts observés et corrections

- À 320 px, la piste `1fr` de la grille Hero conservait une largeur intrinsèque minimale : les boutons dépassaient jusqu'à 323 px. La piste mobile utilise maintenant `minmax(0, 1fr)`. Les boutons restent dans le conteneur.
- Le libellé « Disponibilité » mesurait 103 px, alors que sa colonne faisait 92 px sur mobile et 100 px ailleurs. La colonne des libellés de contact fait maintenant 108 px aux tailles vérifiées.
- À 320 × 640, le bouton WhatsApp flottant chevauchait le premier bouton du Hero (intersection mesurée avant correction : environ 2 612 px²). Il est masqué uniquement jusqu'à 360 px de largeur et 700 px de hauteur. Les liens WhatsApp du Hero et de la section contact restent disponibles.
- Les contrastes corrigés dans la première phase du LOT 09 sont conservés : le focus et le texte secondaire du pied de page gardent leurs couleurs accessibles.

Aucun tarif, contenu commercial, coordonnées, lien ou métadonnée SEO n'a été changé dans cette phase.

## 3. Vérifications responsive et captures

Sur chaque dimension, le navigateur a rendu les huit sections. La largeur du document correspondait à celle du viewport, aucun élément visible ne dépassait horizontalement et aucune erreur JavaScript/console n'a été observée. Le libellé « Disponibilité » tenait dans sa colonne (108/108 px); l'image AtelierPro était chargée (largeur intrinsèque 432 px).

| Viewport | Résultat |
|---|---|
| 320 × 640 | Réussi; boutons Hero contenus; bouton flottant masqué pour éviter le chevauchement, lien WhatsApp du Hero disponible |
| 375 × 812 | Réussi; menu mobile; bouton WhatsApp flottant visible sans chevauchement avec le Hero |
| 430 × 932 | Réussi; menu mobile |
| 768 × 1024 | Réussi; menu mobile/tablette |
| 1024 × 768 | Réussi; navigation ordinateur |
| 1366 × 768 | Réussi; navigation ordinateur |
| 1440 × 900 | Réussi; navigation ordinateur |

Captures pleine page finales :

- [320 × 640](./LOT09_SCREENSHOTS/lot09-320x640.png)
- [375 × 812](./LOT09_SCREENSHOTS/lot09-375x812.png)
- [430 × 932](./LOT09_SCREENSHOTS/lot09-430x932.png)
- [768 × 1024](./LOT09_SCREENSHOTS/lot09-768x1024.png)
- [1024 × 768](./LOT09_SCREENSHOTS/lot09-1024x768.png)
- [1366 × 768](./LOT09_SCREENSHOTS/lot09-1366x768.png)
- [1440 × 900](./LOT09_SCREENSHOTS/lot09-1440x900.png)

Les contrôles ont inclus l'alignement général des sections et cartes, les filtres de projets, le pied de page et les éléments fixes. Les captures ont été faites après le chargement de l'image paresseuse, puis depuis le haut de page pour éviter de capturer le menu collant à une position de défilement intermédiaire.

## 4. Accessibilité et interactions

Tests navigateur réussis :

- Le lien d'évitement est la première cible après Tab.
- Le menu mobile s'ouvre, se ferme avec Escape ou après sélection d'un lien, synchronise `aria-expanded` et rend le focus au bouton après Escape.
- La FAQ native fonctionne avec Entrée et Espace; `aria-expanded` suit l'état ouvert/fermé.
- La recherche et les filtres combinés mettent à jour les résultats et le message d'état; précédent/suivant restaurent les filtres et la réinitialisation remet tous les projets.
- Le formulaire vide présente son message de validation natif/accesssible. **Aucune requête Formspree réelle n'a été envoyée** (0 requête observée).
- Le bouton retour en haut apparaît après défilement et revient au début.
- Avec `prefers-reduced-motion`, les animations de révélation sont désactivées, les transitions valent `0s` et le défilement est immédiat. En mode normal, les 28 éléments de révélation ont tous été révélés après défilement.

Le parcours clavier du menu et de la FAQ a été testé. Aucun test avec lecteur d'écran physique n'a été réalisé.

## 5. Tests automatisés et techniques

- `node --check assets/js/main.js` : réussi.
- `node --test` : **39 réussis, 0 échec, 0 ignoré**.
- `git diff --check` : réussi.
- `git diff --cached --check` : réussi.
- Navigateur : Chrome Headless Shell 161.0.8219.4 avec Playwright 1.66.1, installés hors du dépôt. Aucun package ni dépendance du projet n'a été ajouté.

## 6. Fichiers

Créés ou actualisés pour cette phase :

- `assets/css/style.css` — corrections responsive ciblées.
- `LOT09_REPORT.md` — résultats réels de la phase 2.
- `LOT09_SCREENSHOTS/` — sept captures listées ci-dessus.

`assets/js/main.js` et `index.html` restent modifiés dans l'arbre de travail par les lots précédents; ils n'ont pas été modifiés dans cette phase.

## 7. Limitations et problèmes restants

Aucun chevauchement ou débordement horizontal ne reste observé aux sept tailles testées. La vérification visuelle et clavier est réelle, mais elle ne remplace pas un audit avec lecteur d'écran; aucun envoi de formulaire n'a été tenté.

## 8. État Git final

Branche : `feature/lot-04-conversion`.

Le changement staged préexistant dans `index.html` est intact. Son empreinte SHA-256 de référence avant le LOT 06.2 et observée après cette phase reste `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`. Aucun fichier n'a été staged par cette phase.

### `git status --short --branch`

```text
## feature/lot-04-conversion...origin/feature/lot-04-conversion
 M assets/css/style.css
 M assets/js/main.js
MM index.html
?? .vscode/
?? LOT05_REPORT.md
?? LOT06_AUDIT.md
?? LOT07_REPORT.md
?? LOT08_REPORT.md
?? LOT09_REPORT.md
?? LOT09_SCREENSHOTS/
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

### `git diff --stat`

```text
 assets/css/style.css |  69 ++++++++++++++-----
 assets/js/main.js    | 188 ++++++++++++++++++++++++++++++++++++++++++++++++---
 index.html           | 127 ++++++++++++++++++++++++++++++----
 3 files changed, 345 insertions(+), 39 deletions(-)
```

### `git diff --cached --stat`

```text
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Les différences unstaged dans JavaScript et HTML ainsi que les autres fichiers non suivis préexistaient à cette phase; elles ont été préservées. Les nouvelles captures et le présent rapport sont non suivis, conformément à l'absence de `git add`.

## 9. Opérations Git et déploiement

Aucun `git add`, commit, push, merge ou déploiement n'a été effectué.
