# LOT 10.5 — Revue approfondie de la release candidate

Revue statique et tests automatisés de la candidate `/workspaces/zinder_digital-27-LOT10_4_RC`. Aucun fichier de la candidate ni fichier source existant n'a été modifié. Seul ce rapport est créé dans le dépôt source.

## 1. Fichiers inspectés et intégrité

La candidate contient exactement les huit fichiers attendus :

```text
.vercelignore
assets/css/style.css
assets/images/atelierpro-commande.jpg
assets/images/logo.png
assets/js/main.js
index.html
robots.txt
sitemap.xml
```

Les sept fichiers autres que `index.html` sont byte-à-byte identiques aux sources du worktree. Les empreintes SHA-256 des copies :

| Fichier | SHA-256 |
|---|---|
| `.vercelignore` | `599ab0c9a64af495e5e9162defc134e6a9636bf76850a33a9acf583f3a84f967` |
| `assets/css/style.css` | `db92fbc981279b5c14ea56154a4a5c6cd25cce2adf1b458ffda57aacbcb959dc` |
| `assets/js/main.js` | `5314bc033e29f6c77a1d67d0247a75e2cfa9fec49b11f4e62628cdc09d148989` |
| `assets/images/logo.png` | `99f66ecec8821dc3f9f8a1ded8cfa2f035762e95ee39afa8858950fbc8de52f5` |
| `assets/images/atelierpro-commande.jpg` | `576544b916d560db932fd9ce0c27463ba71e811dda006e83c5202dc16d9f31f4` |
| `robots.txt` | `3e4d85c6da9ce3cfb07f4d26e5e72a621d6be5f829ea0f46fcda4567841f01bd` |
| `sitemap.xml` | `d618f2cff2243a6047baee9abb28fb57087a9951cbd2d265f343825cde76c28d` |

Images reconnues : logo PNG 312 × 320; capture AtelierPro JPEG 432 × 880. La candidate n'a pas de dossier `.git`.

## 2. Comparaison de `index.html` et du hunk staged

La candidate `index.html` a le SHA-256 `8176bfab944c8a8173d049dc0897aa10e777d2b35a5586a888b0ca858749295f`; le fichier de travail source a le SHA-256 `07cf70e9173c62b2c162a9046c3f08f6c56e3a1d1099a5a959f0952ded8016e7`.

La comparaison confirme que la seule différence est le hunk staged préexistant de la note formulaire. La candidate utilise le texte de `HEAD` (« Je réponds généralement dans les 24 heures, du lundi au samedi. ») et **n'inclut pas** la modification staged (« Je réponds généralement dans les 24 heures. »). Les autres modifications unstaged du HTML sont incluses. Aucun fichier source n'a été modifié pour cette comparaison.

## 3. Revue fonctionnelle

La suite `node --test` contient des tests simulés des interactions. Les résultats s'appliquent directement au JavaScript de la candidate, qui est byte-à-byte identique au JavaScript source. Les tests chargent cependant leurs fixtures HTML/CSS/JS depuis le dépôt source, pas depuis le dossier candidat; le HTML diffère uniquement par la note formulaire décrite ci-dessus.

| Fonction | Résultat des tests simulés |
|---|---|
| Navigation mobile | Ouverture/fermeture, sélection d'un lien, Escape et retour du focus au bouton vérifiés |
| Navigation desktop | Le comportement mobile de fermeture ne s'applique pas |
| FAQ | Éléments natifs `<details>/<summary>` et état ARIA synchronisé |
| Recherche projets | Recherche par nom/description, insensible à la casse et aux accents |
| Recherche + filtres | Intersection des critères, conservation du texte de recherche, compteur et état vide |
| État URL | Restauration initiale, mises à jour sans rechargement, `popstate`, reset et préservation de paramètres non gérés vérifiés |
| Formulaire | Validation des champs, états succès/HTTP erreur/erreur réseau, prévention de double envoi vérifiés avec réponses simulées |
| Retour en haut | Visibilité selon le scroll et comportement `prefers-reduced-motion` simulés |
| Animations | Mode réduit, absence/échec d'`IntersectionObserver` et repli d'affichage testés |

Aucune requête Formspree réelle n'a été faite.

## 4. Contrôles techniques

- `node --check` sur `assets/js/main.js` de la candidate : réussi.
- `node --test` depuis le dépôt source : 39 réussis, 0 échec. Il s'agit de tests simulés, pas d'un test navigateur réel.
- Cinq références locales (CSS, JavaScript et images) existent dans la candidate.
- 18 fragments internes examinés : aucun fragment cassé; aucun ID dupliqué.
- 11 liens `target="_blank"` : tous ont `rel="noopener"`. Aucun lien externe n'a été cliqué.
- L'HTML contient les attributs ARIA attendus pour le menu, les filtres, les messages d'état et le formulaire; le code et les tests vérifient la synchronisation des interactions simulées.
- JSON-LD parse correctement avec `WebSite`, `Person` et `Service`; `robots.txt` et `sitemap.xml` sont lisibles et le sitemap parse en XML.
- Canonical, Open Graph, Twitter Cards, `robots.txt` et sitemap utilisent le host `https://zinder-digital-27.vercel.app/`.
- Recherche de motifs de clés privées et de credentials dans les fichiers texte de la candidate : aucune correspondance trouvée; ce contrôle n'est pas une garantie absolue.
- La candidate ne contient aucun rapport, test, capture, archive ZIP, sauvegarde ou configuration VS Code.

## 5. Responsive, navigateur et console

Aucun navigateur (Chromium, Chrome ou Firefox) ni paquet Playwright/Puppeteer n'était disponible dans l'environnement. Aucun screenshot ou test visuel réel de cette candidate n'a donc été effectué. Les tests simulés ne vérifient ni débordement à 320 px ni mise en page effective.

Le CSS contient les règles responsive jusqu'aux largeurs 920, 760 et 560 px, plus une règle pour 360 px et moins avec hauteur réduite. Leur présence a été inspectée, mais aucun rendu aux dimensions 320, 375, 430, 768, 1024, 1366 ou 1440 px n'est déclaré validé dans ce lot. Les captures antérieures du Lot 09 ne remplacent pas un test navigateur de la candidate.

Sans navigateur, aucune erreur console ou réseau runtime n'a pu être observée. Le contrôle syntaxique JavaScript a réussi.

## 6. Régressions, problèmes et limites

### Régressions observées

Aucune régression fonctionnelle n'a été détectée par les 39 tests simulés. Aucun problème de résolution de ressources, d'ID dupliqué ou de fragment interne cassé n'a été trouvé.

### Réserves bloquant une validation complète

- Pas de navigateur/Playwright : navigation clavier réelle, FAQ au clavier, formulaire visuel, console et dimensions responsive restent à vérifier.
- Pas de CLI/tableau de bord Vercel : l'application effective de `.vercelignore` et les paramètres de prévisualisation ne sont pas validés.
- Le hunk staged a été exclu volontairement; le propriétaire doit confirmer le texte voulu avant une release.
- Les changements unstaged préexistants sont inclus dans la candidate et doivent faire l'objet d'une revue/approbation.
- Les anciennes routes publiques signalées dans les lots précédents et les URL directes des déploiements n'ont pas été résolues par cette revue.

## 7. Conclusion

**Candidate acceptable sous réserves pour passer à une prévisualisation contrôlée**, à condition que le propriétaire approuve les modifications unstaged incluses, confirme le texte du hunk staged exclu et que la prévisualisation ne réattribue pas l'alias de production. Elle n'est pas déclarée validée visuellement ni prête pour la production. Après une prévisualisation autorisée, effectuer les contrôles navigateur, responsive, console et HTTP avant toute décision de release.

## 8. État Git final

```text
## feature/lot-04-conversion...origin/feature/lot-04-conversion
 M assets/css/style.css
 M assets/js/main.js
MM index.html
?? .vercelignore
?? .vscode/
?? LOT05_REPORT.md
?? LOT06_AUDIT.md
?? LOT07_REPORT.md
?? LOT08_REPORT.md
?? LOT09_REPORT.md
?? LOT09_SCREENSHOTS/
?? LOT10_1_REPORT.md
?? LOT10_2_REPORT.md
?? LOT10_3_REPORT.md
?? LOT10_4_REPORT.md
?? LOT10_5_REPORT.md
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

```text
# git diff --stat
 assets/css/style.css |  71 ++++++++++++++-----
 assets/js/main.js    | 188 ++++++++++++++++++++++++++++++++++++++++++++++++---
 index.html           | 131 ++++++++++++++++++++++++++++++-----
 3 files changed, 348 insertions(+), 42 deletions(-)

# git diff --cached --stat
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Le hunk staged préexistant a conservé l'empreinte `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`; les modifications unstaged sont inchangées. Aucun `git add`, commit, push, merge, stash ou déploiement n'a été effectué.
