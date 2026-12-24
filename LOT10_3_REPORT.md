# LOT 10.3 — Préparation du déploiement contrôlé

Préparation documentaire d'une future publication statique. Aucun fichier source n'a été modifié dans ce lot; seul ce rapport est créé. Aucun accès au tableau de bord Vercel n'est disponible et la CLI Vercel n'est pas installée.

## 1. État Git initial

Branche active : `feature/lot-04-conversion`, HEAD `e996507` (`la correction de zinder digital V2 LO4`).

`git status --short --branch` initial :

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Le seul changement staged préexistant est une modification de texte d'attente dans `index.html` :

```diff
-      <p class="form-note">Je réponds généralement dans les 24 heures, du lundi au samedi.</p>
+      <p class="form-note">Je réponds généralement dans les 24 heures.</p>
```

Statistiques initiales :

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

Les autres modifications tracked sont unstaged dans `assets/css/style.css`, `assets/js/main.js` et `index.html`. Elles couvrent les lots antérieurs : styles responsive et accessibilité, navigation/reveal, filtres de projets et URL, validation du formulaire, SEO et métadonnées, ainsi que contenu et balisage des sections. Elles n'ont pas été changées dans le LOT 10.3.

Fichiers non suivis au départ :

- Configuration/déploiement : `.vercelignore`, `.vscode/settings.json`.
- SEO : `robots.txt`, `sitemap.xml`.
- Rapports : Lots 05 à 10.2.
- Captures : sept images sous `LOT09_SCREENSHOTS/`.
- Tests : trois fichiers sous `tests/`.
- Archive : `zinder_digital_lot05.zip`.

Historique et divergences observés :

```text
e996507  la correction de zinder digital V2 LO4
5c24ebc Merge pull request #4 from mouslimyacouba/chore/lot-02-fonctionnel
871b7c7 feat: add AtelierPro preview and site link
f9961eb Merge pull request #3 from mouslimyacouba/chore/lot-02-fonctionnel
090a00e feat: lot 02b commercial content refresh

* feature/lot-04-conversion e996507 [origin/feature/lot-04-conversion]
  main                      5c24ebc [origin/main]

# git rev-list --left-right --count HEAD...@{upstream}
0	0
```

La branche locale suit `origin/feature/lot-04-conversion` sans divergence. Cela ne signifie pas que le worktree est prêt à publier : les sources ont des modifications staged/unstaged et de nombreux fichiers non suivis.

## 2. Inventaire des modifications

- **Staged :** la seule ligne d'information du formulaire ci-dessus.
- **Unstaged :** trois fichiers tracked (`assets/css/style.css`, `assets/js/main.js`, `index.html`) contenant le travail antérieur des Lots 03 à 09.
- **Non suivis :** `.vercelignore`, rapports, fichiers SEO, tests, captures, configuration VS Code et archive du Lot 05, listés en section 1.
- **LOT 10.3 :** ce rapport seulement; aucun changement fonctionnel ou source.

## 3. Fichiers à publier et fichiers à exclure

### Ensemble nécessaire pour le site statique

| Fichier | Suivi Git actuellement | Utilité |
|---|---|---|
| `index.html` | Oui, staged et unstaged | Page d'entrée et métadonnées |
| `assets/css/style.css` | Oui, unstaged | Styles |
| `assets/js/main.js` | Oui, unstaged | Fonctionnalités |
| `assets/images/logo.png` | Oui | Logo, favicon et image sociale |
| `assets/images/atelierpro-commande.jpg` | Oui | Capture AtelierPro |
| `robots.txt` | Non | Règles d'exploration et sitemap |
| `sitemap.xml` | Non | URL canonique racine |
| `.vercelignore` | Non | Exclusions du paquet de déploiement |

Les images et références locales sont présentes; cinq chemins locaux relevés dans le HTML résolvent correctement. Les polices Google Fonts et les services WhatsApp/Formspree sont des dépendances distantes, pas des fichiers locaux à inclure.

### À ne pas envoyer dans le paquet du site

- `backup/index.html.backup`.
- Archives suivies : `zinder_digital_lot02b.zip`, `zinder_digital_lot03.zip`, `zinder_digital_lot04.zip`; archive non suivie : `zinder_digital_lot05.zip`.
- Rapports `LOT*_REPORT.md` et `LOT*_AUDIT.md`.
- `tests/`, `LOT09_SCREENSHOTS/`, `.vscode/`.
- Le présent rapport `LOT10_3_REPORT.md`.

Le `.vercelignore` local contient des motifs pour les sauvegardes, tests, captures, rapports et ZIP. Un contrôle local confirme que les fichiers connus sont couverts et que les ressources du site ne correspondent pas aux motifs. La CLI Vercel est indisponible : aucune validation par Vercel n'est revendiquée. Le fichier lui-même est non suivi et doit faire partie d'une révision de publication approuvée pour que ces règles soient disponibles dans ce processus Git.

`robots.txt` et `sitemap.xml` sont aussi non suivis. Une publication pilotée par Git ne les contiendra pas tant qu'ils ne seront pas inclus dans une révision autorisée.

## 4. Risques identifiés

1. Sur `https://zinder-digital-27.vercel.app/`, les routes `/backup/index.html.backup`, les trois ZIP suivis et plusieurs rapports historiques répondent encore 200 (détail section 8).
2. Le domaine racine testé répond 200, mais le rôle de ce host comme alias de production et les URL directes des anciens déploiements ne peuvent pas être confirmés sans accès Vercel.
3. La production observée n'a pas de canonical, et son titre/sa description diffèrent des métadonnées locales. `robots.txt` et `sitemap.xml` répondent 404.
4. `.vercelignore`, `robots.txt` et `sitemap.xml` ne sont pas suivis Git.
5. Le worktree est modifié et non suivi; le publier directement pourrait inclure des éléments involontaires. Les règles `.vercelignore` n'ont pas été testées avec la CLI.
6. La branche locale n'est pas confirmée comme branche de production du projet Vercel.

Vérifications de sécurité limitées : les liens `target="_blank"` contrôlés utilisent `rel="noopener"`; les chemins locaux du HTML existent; aucun ID HTML dupliqué n'a été trouvé. Une recherche de motifs de secrets/clé privée dans les sources, la configuration, la sauvegarde et le texte des ZIP n'a trouvé aucune correspondance. Ce contrôle par motifs ne prouve pas l'absence de tout secret. Aucun message, email ou formulaire n'a été envoyé.

## 5. Procédure de publication proposée

**Ne pas publier le worktree actuel tel quel.** Procédure à exécuter uniquement après autorisation :

1. **Confirmer la cible avec le propriétaire.** La branche de travail actuelle est `feature/lot-04-conversion`; la branche `main` existe et suit `origin/main`. Recommandation conditionnelle : utiliser la branche de travail pour une prévisualisation uniquement si le projet est configuré pour cela et si cette prévisualisation est autorisée; pour la production, confirmer dans Vercel que `main` est bien la branche de production avant de sélectionner la révision release. Ne pas publier la branche feature directement en production sans confirmation.
2. **Confirmer la configuration Vercel dans le tableau de bord.** Vérifier le dépôt lié, la branche de production, le répertoire racine (proposition : racine du dépôt), le framework statique, commande de build vide/inutile, répertoire de sortie prévu par la configuration réelle, domaines/alias et protections. Ne pas inventer ni créer un `vercel.json` ou une commande de build.
3. **Préparer une révision propre et relue.** Les seuls fichiers du site visés sont `index.html`, CSS/JS, les deux images, `.vercelignore`, `robots.txt` et `sitemap.xml`. Exclure les rapports, ZIP, sauvegardes, tests, captures et configuration locale. S'assurer que le `.vercelignore` est inclus dans la révision et que les fichiers SEO sont également inclus.
4. **Préserver le patch staged existant.** Conserver le diff staged actuel tel quel jusqu'à décision explicite. Avant toute future préparation, relire séparément `git diff --cached` et `git diff`. `index.html` contient les deux états : ne pas faire un ajout de fichier global qui fusionnerait involontairement ses changements unstaged avec le patch staged. Si la révision doit inclure plus que le changement staged actuel, sélectionner les hunks approuvés séparément ou préparer une révision de release isolée, sans modifier l'état présent. Inclure le changement staged seulement si le propriétaire l'approuve.
5. **Valider avant release.** Revoir le diff exact, le statut propre du support de release, les tests Node, les ressources, les exclusions attendues et les URLs de métadonnées. Tout échec ou doute suspend la publication.
6. **Autorisation et publication.** Faire approuver la révision et le plan par le propriétaire, puis utiliser le mécanisme de revue/publication autorisé du dépôt. Si une prévisualisation est demandée, vérifier qu'elle ne reçoit pas l'alias de production. Aucune de ces étapes n'a été exécutée dans le LOT 10.3.

## 6. Procédure de retour arrière

Préparer le retour arrière avant d'autoriser une publication :

1. Dans Vercel, identifier un déploiement antérieur connu comme propre et sain, sans les sauvegardes/archives/rapports exposés. L'état connu actuel ne doit pas être considéré comme sûr par défaut.
2. Si un défaut survient, prévenir le propriétaire et, avec autorisation, réassigner l'alias de production à ce déploiement propre ou republier la révision approuvée précédente selon le processus Vercel confirmé.
3. Ne pas réassigner la production à un ancien déploiement qui sert les fichiers historiques signalés. Si aucun déploiement sûr n'existe, corriger vers l'avant dans une révision revue plutôt que réactiver une publication exposante.
4. Après rollback, vérifier la page, les ressources, SEO, formulaire sans envoi et routes historiques avec la checklist ci-dessous. Conserver l'état du déploiement et les résultats des contrôles pour le propriétaire.

Aucun rollback ni changement d'alias n'a été effectué ou préparé dans Vercel.

## 7. Contrôles HTTP après publication

À effectuer sur le host de production confirmé et, séparément, sur chaque URL directe historique connue :

- `GET /` et `/index.html` : statut attendu 200; title, description et canonical conformes à la révision publiée.
- `GET /assets/css/style.css` et `/assets/js/main.js` : 200 et types de contenu corrects.
- `GET /assets/images/logo.png` et `/assets/images/atelierpro-commande.jpg` : 200.
- `GET /robots.txt` et `/sitemap.xml` : 200; sitemap XML valide et URLs au domaine confirmé.
- Vérifier Open Graph, Twitter Cards et JSON-LD dans le HTML effectivement servi.
- Vérifier les routes d'artefacts historiques ci-dessous : elles doivent être inaccessibles (404 ou protection appropriée selon la politique décidée).
- Répéter ces vérifications sur les URL directes des anciens déploiements une fois inventoriées; un nouvel alias propre ne prouve pas que les URL directes ont cessé de servir les anciens fichiers.

## 8. Tests effectués et routes historiques

### État public observé en lecture seule

Host du domaine canonique local : `https://zinder-digital-27.vercel.app/`. Sa racine répond 200; l'accès au tableau de bord étant absent, le rôle exact de production/alias n'est pas confirmé.

| Route historique | Résultat actuel |
|---|---:|
| `/backup/index.html.backup` | 200 |
| `/zinder_digital_lot02b.zip` | 200 |
| `/zinder_digital_lot03.zip` | 200 |
| `/zinder_digital_lot04.zip` | 200 |
| `/LOT02_REPORT.md` | 200 |
| `/LOT03_REPORT.md` | 200 |
| `/LOT03_FINAL_AUDIT.md` | 200 |
| `/LOT04_REPORT.md` | 200 |

Les ressources principales en ligne répondent 200; `/robots.txt` et `/sitemap.xml` répondent 404. La page publique présente un titre et une description anciens et n'a pas de canonical dans la réponse contrôlée. Les URL directes de déploiements historiques ne sont pas connues et n'ont pas pu être vérifiées.

### Vérifications locales

| Contrôle | Résultat |
|---|---|
| `node --check assets/js/main.js` | Réussi |
| `node --test` | 39 réussis, 0 échec |
| `git diff --check` | Réussi |
| `git diff --cached --check` | Réussi |
| Fichiers de publication et références locales | Tous présents/résolus |
| `rel="noopener"` pour les liens ouverts en nouvel onglet | Aucun manquant détecté |
| JSON-LD et sitemap XML | Parsing réussi |
| Scan de motifs de secrets dans les fichiers/archives textuels ciblés | Aucune correspondance détectée; scan non exhaustif |
| CLI Vercel / validation réelle de `.vercelignore` | Non disponible |

## 9. Actions nécessitant l'autorisation du propriétaire

- Confirmer la branche de production et les paramètres de projet dans le tableau de bord Vercel.
- Inventorier les URL directes des anciens déploiements; décider explicitement de toute action de protection ou retrait.
- Autoriser l'inclusion des changements de site, de `.vercelignore`, de `robots.txt` et de `sitemap.xml` dans une révision approuvée.
- Autoriser toute prévisualisation ou publication, puis examiner l'état Git et la sortie finale avant l'opération.
- Après publication autorisée, vérifier les routes anciennes et le SEO en ligne avant de déclarer l'assainissement terminé.

## 10. Confirmation de non-exécution

Aucune opération Git destructive ou publication n'a été effectuée. Aucun `git add`, commit, push, merge, déploiement, suppression, retrait d'alias ou changement d'ancien déploiement n'a eu lieu. Aucun formulaire n'a été soumis. Le patch staged, les changements unstaged et les fichiers non suivis préexistants sont préservés.

## 11. État Git final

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

`LOT10_3_REPORT.md` est le seul nouveau fichier de ce lot; il est non suivi et `.vercelignore` le couvre par le motif `LOT*_REPORT.md`. Les statistiques staged et unstaged restent celles relevées au début.
