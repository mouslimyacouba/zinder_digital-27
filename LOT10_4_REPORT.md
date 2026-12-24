# LOT 10.4 — Préparation de la release candidate

Une copie isolée de huit fichiers a été préparée hors du dépôt, dans `/workspaces/zinder_digital-27-LOT10_4_RC`. Elle est destinée à la revue et aux vérifications locales, pas à une publication directe. Aucun fichier source du worktree n'a été modifié.

## 1. État Git initial

Branche : `feature/lot-04-conversion`, HEAD `e996507`; elle suit `origin/feature/lot-04-conversion` sans divergence (0 en avance, 0 en retard). La branche `main` suit `origin/main`.

Statut initial exact :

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

Le seul changement staged préexistant est ce changement de texte dans `index.html` :

```diff
-      <p class="form-note">Je réponds généralement dans les 24 heures, du lundi au samedi.</p>
+      <p class="form-note">Je réponds généralement dans les 24 heures.</p>
```

Son empreinte staged reste `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`.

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

Les changements unstaged de `assets/css/style.css`, `assets/js/main.js` et `index.html` ont été examinés et laissés intacts. L'état de staging, l'historique et les fichiers non suivis préexistants n'ont pas été modifiés.

## 2. Liste exacte des fichiers de la release candidate

Chemin de la copie isolée : `/workspaces/zinder_digital-27-LOT10_4_RC`.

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

La copie est un dossier séparé du dépôt et ne contient pas de répertoire `.git`.

## 3. Liste exacte des fichiers exclus

Les fichiers et dossiers suivants n'ont pas été copiés :

```text
LOT02_REPORT.md
LOT03_FINAL_AUDIT.md
LOT03_REPORT.md
LOT04_REPORT.md
LOT05_REPORT.md
LOT06_AUDIT.md
LOT07_REPORT.md
LOT08_REPORT.md
LOT09_REPORT.md
LOT10_REPORT.md
LOT10_1_REPORT.md
LOT10_2_REPORT.md
LOT10_3_REPORT.md
LOT10_4_REPORT.md
backup/index.html.backup
zinder_digital_lot02b.zip
zinder_digital_lot03.zip
zinder_digital_lot04.zip
zinder_digital_lot05.zip
tests/lot06-2.test.js
tests/lot07.test.js
tests/lot08.test.js
LOT09_SCREENSHOTS/lot09-1024x768.png
LOT09_SCREENSHOTS/lot09-1366x768.png
LOT09_SCREENSHOTS/lot09-1440x900.png
LOT09_SCREENSHOTS/lot09-320x640.png
LOT09_SCREENSHOTS/lot09-375x812.png
LOT09_SCREENSHOTS/lot09-430x932.png
LOT09_SCREENSHOTS/lot09-768x1024.png
.vscode/settings.json
```

L'exclusion découle de la liste de copie explicite et est aussi cohérente avec les motifs de `.vercelignore`. Le fichier `LOT10_4_REPORT.md` est créé dans le dépôt après la préparation de la candidate et n'en fait pas partie.

## 4. Méthode de préparation isolée

Les huit chemins requis ont été copiés individuellement depuis le worktree vers `/workspaces/zinder_digital-27-LOT10_4_RC`. Aucun `git archive` ni copie globale du dépôt n'a été utilisé; les fichiers non suivis requis (`.vercelignore`, `robots.txt`, `sitemap.xml`) ont donc été explicitement inclus et les éléments indésirables n'ont pas été copiés.

Pour `index.html`, le contenu du worktree a été copié puis le seul hunk staged préexistant a été annulé dans la copie uniquement : la note de formulaire est remise au texte de `HEAD`. Le patch staged de la source n'a pas été appliqué à la candidate. Aucune modification n'a été faite à l'`index.html` source.

## 5. Résultats des vérifications

- La candidate contient exactement les huit chemins annoncés.
- Les fichiers CSS, JavaScript et images référencés localement existent dans la candidate.
- Aucun ID en double n'a été relevé.
- Le JSON-LD parse avec les types `WebSite`, `Person` et `Service`; `sitemap.xml` parse comme XML valide.
- Canonical, Open Graph/Twitter et sitemap utilisent le domaine actuel `https://zinder-digital-27.vercel.app/`; aucune URL de domaine personnalisée n'a été inventée.
- La note staged « du lundi au samedi » n'est pas incluse. La différence de `index.html` entre worktree et candidate est exactement ce hunk; les sept autres fichiers de la candidate sont byte-à-byte identiques aux sources copiées.
- `node --check` sur le JavaScript de la candidate a réussi.
- `node --test` dans le dépôt source : 39 tests réussis, 0 échec.
- `git diff --check` et `git diff --cached --check` réussis.
- La CLI Vercel est indisponible : `.vercelignore` et les paramètres de déploiement n'ont pas été validés par Vercel. Aucun comportement réel de Vercel n'est revendiqué.

La copie préparée ne constitue pas encore une approbation de publication : les changements unstaged issus des lots antérieurs sont inclus dans la candidate, tandis que le changement staged est exclu. Leur contenu doit être revu par le propriétaire.

## 6. Comparaison avec le worktree

| Fichier(s) | Contenu candidat | État source |
|---|---|---|
| `assets/css/style.css` | Copie identique | Suivi Git, changements unstaged conservés |
| `assets/js/main.js` | Copie identique | Suivi Git, changements unstaged conservés |
| `index.html` | Copie des changements de travail sauf le hunk staged; note ramenée au texte de `HEAD` | Patch staged et changements unstaged laissés intacts |
| Deux images | Copies identiques | Suivies par Git |
| `.vercelignore`, `robots.txt`, `sitemap.xml` | Copiés explicitement | Fichiers non suivis |
| Rapports, archives, sauvegarde, tests, captures, `.vscode/` | Non copiés | Suivis ou non suivis selon la liste d'exclusion ci-dessus |

Le dossier candidat est hors du dépôt. Sa création n'a ajouté aucun fichier à la liste Git du dépôt.

## 7. Risques et limites

- Le hunk staged a été exclu volontairement faute d'autorisation d'inclusion. Le propriétaire doit confirmer si la note actuelle de `HEAD` ou la note staged est le texte voulu avant une release.
- La candidate inclut les modifications unstaged des fichiers source indiqués. Elle n'est pas publiable avant leur revue et approbation.
- `.vercelignore`, `robots.txt` et `sitemap.xml` ne sont pas suivis dans le dépôt; la candidate les inclut, mais une release déclenchée depuis Git doit incorporer ces fichiers dans une révision autorisée.
- La CLI et le tableau de bord Vercel sont indisponibles. L'application réelle des exclusions, la branche de production, le répertoire de sortie et les alias n'ont pas été confirmés.
- Les anciens fichiers encore accessibles publiquement et les URLs directes d'anciens déploiements restent à traiter et vérifier après une action autorisée. La candidate n'a pas été publiée.
- Les contrôles locaux ne remplacent ni une vérification d'aperçu Vercel autorisée ni les tests HTTP post-publication.

## 8. Étapes restant à autoriser

1. Revoir la candidate dans `/workspaces/zinder_digital-27-LOT10_4_RC`, notamment tous les changements unstaged inclus.
2. Décider explicitement du texte de la note de formulaire; ne pas ajouter le hunk staged à la candidate sans autorisation.
3. Confirmer dans Vercel la branche de production, la racine statique, les commandes de build/sortie, l'application de `.vercelignore` et les alias.
4. Inclure les fichiers SEO et `.vercelignore` dans la révision Git de release selon le processus autorisé; aucun `git add` n'a été fait ici.
5. Faire approuver la révision, puis seulement autoriser une prévisualisation/publication contrôlée.
6. Après publication, vérifier les ressources, métadonnées et anciennes routes publiques; ne déclarer l'assainissement terminé qu'après ces résultats.

## 9. État Git final

À la fin de ce lot, le worktree d'origine conserve toutes ses modifications et fichiers non suivis; le seul nouvel élément dans le dépôt est ce rapport. Aucun fichier source existant n'a été touché. Aucun `git add`, commit, push, merge, stash, branche ou déploiement n'a été effectué.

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
