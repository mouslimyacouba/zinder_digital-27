# LOT 10.1 — Assainissement de la publication Vercel

Vérifications effectuées en lecture seule sur le dépôt local et par requêtes HTTP HEAD/GET sur `https://zinder-digital-27.vercel.app/`. Aucun accès au tableau de bord Vercel ni à la CLI Vercel n'était disponible.

## 1. État Git initial

Branche : `feature/lot-04-conversion`.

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Le fichier `index.html` avait une modification staged préexistante et d'autres modifications non staged. Le diff staged initial ne change que le texte indicatif du formulaire :

```diff
-      <p class="form-note">Je réponds généralement dans les 24 heures, du lundi au samedi.</p>
+      <p class="form-note">Je réponds généralement dans les 24 heures.</p>
```

Les autres changements non staged de `index.html`, `assets/css/style.css` et `assets/js/main.js` ont été examinés. Ils précèdent ce lot et n'ont pas été modifiés. Aucun fichier existant n'a été supprimé ou remplacé.

Statistiques initiales :

```text
# git diff --cached --stat
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)

# git diff --stat
 assets/css/style.css |  71 ++++++++++++++-----
 assets/js/main.js    | 188 ++++++++++++++++++++++++++++++++++++++++++++++++---
 index.html           | 131 ++++++++++++++++++++++++++++++-----
 3 files changed, 348 insertions(+), 42 deletions(-)
```

## 2. Inventaire des ressources nécessaires

| Ressource | État Git initial | Utilisation constatée |
|---|---|---|
| `index.html` | Suivi, modifié | Point d'entrée; métadonnées, contenu et structure |
| `assets/css/style.css` | Suivi, modifié | Feuille de style locale |
| `assets/js/main.js` | Suivi, modifié | Interactions et fonctionnalités |
| `assets/images/logo.png` | Suivi | Logo, favicon et images Open Graph/Twitter |
| `assets/images/atelierpro-commande.jpg` | Suivi | Capture réelle d'AtelierPro |
| `robots.txt` | Non suivi | Politique d'exploration et URL du sitemap |
| `sitemap.xml` | Non suivi | URL publique racine |

Les chemins d'images et de ressources locales référencés par la page existent. Les polices Google Fonts et les appels vers WhatsApp/Formspree sont des dépendances externes, non des fichiers à publier dans le dossier du site.

**Point de publication Git :** `robots.txt` et `sitemap.xml` sont présents localement mais non suivis. Une publication déclenchée exclusivement depuis une révision Git ne les contiendra pas tant qu'ils ne seront pas inclus dans une révision autorisée. Aucun staging n'a été fait dans ce lot.

## 3. Inventaire des fichiers à exclure

### Suivis par Git

- Rapports historiques : `LOT02_REPORT.md`, `LOT03_REPORT.md`, `LOT03_FINAL_AUDIT.md`, `LOT04_REPORT.md`.
- Sauvegarde : `backup/index.html.backup`.
- Archives : `zinder_digital_lot02b.zip`, `zinder_digital_lot03.zip`, `zinder_digital_lot04.zip`.

### Non suivis par Git

- Rapports : `LOT05_REPORT.md`, `LOT06_AUDIT.md`, `LOT07_REPORT.md`, `LOT08_REPORT.md`, `LOT09_REPORT.md`, `LOT10_REPORT.md`.
- Captures : les sept fichiers sous `LOT09_SCREENSHOTS/`.
- Tests : `tests/lot06-2.test.js`, `tests/lot07.test.js`, `tests/lot08.test.js`.
- Configuration locale : `.vscode/settings.json`.
- Archive : `zinder_digital_lot05.zip`.

Le rapport présent (`LOT10_1_REPORT.md`) est créé pour le dépôt de travail et n'est pas une ressource du site. Il correspond au motif `LOT*_REPORT.md` et est destiné à être écarté de la future publication.

## 4. État de `.vercelignore`

Contenu examiné :

```text
.vscode/
backup/
tests/
LOT09_SCREENSHOTS/
LOT*_REPORT.md
LOT*_AUDIT.md
*.zip
```

Les motifs correspondent aux rapports suivis et non suivis, aux sauvegardes, tests, captures et archives listés ci-dessus. La vérification locale des chemins connus confirme que les artefacts correspondants sont couverts et que les ressources requises (`index.html`, `assets/css/style.css`, `assets/js/main.js`, les deux images, `robots.txt` et `sitemap.xml`) ne sont pas couvertes par ces motifs.

Les règles sont ciblées; elles n'excluent ni `assets/` ni les fichiers d'entrée du site. `.vscode/` est exclu sans exclure les autres fichiers cachés par un motif global. La vérification locale des motifs n'équivaut pas à une validation par la CLI Vercel : la CLI est indisponible et aucune publication d'essai n'a été faite.

**Cette configuration n'a pas retiré les fichiers d'un déploiement déjà publié.**

## 5. Analyse des anciens fichiers publics

Résultats HTTP observés sur le déploiement actuel :

| URL | Résultat |
|---|---:|
| `/backup/index.html.backup` | 200 |
| `/zinder_digital_lot02b.zip` | 200 |
| `/zinder_digital_lot03.zip` | 200 |
| `/zinder_digital_lot04.zip` | 200 |
| `/LOT02_REPORT.md` | 200 |
| `/LOT03_REPORT.md` | 200 |
| `/LOT03_FINAL_AUDIT.md` | 200 |
| `/LOT04_REPORT.md` | 200 |
| `/zinder_digital_lot05.zip` | 404 |
| `/LOT05_REPORT.md`, `/LOT06_AUDIT.md`, `/LOT07_REPORT.md`, `/LOT08_REPORT.md`, `/LOT09_REPORT.md`, `/LOT10_REPORT.md`, `/LOT10_1_REPORT.md` | 404 |
| `/tests/lot06-2.test.js` | 404 |
| `/.vscode/settings.json` | 404 |
| `/LOT09_SCREENSHOTS/lot09-320x640.png` | 404 |

La page et ses ressources principales répondent 200. Les URL en 200 confirment que les anciennes copies et documents sont toujours accessibles sur au moins une publication publique. Le statut 404 des nouveaux fichiers locaux ne prouve pas qu'ils sont absents de tous les anciens déploiements ou alias.

### Accès aux déploiements antérieurs

La commande `vercel` n'est pas disponible, aucun dossier `.vercel` local n'est présent et aucun accès au compte/tableau de bord n'a été fourni. Aucun ancien déploiement n'a été supprimé, modifié ou protégé.

Actions à effectuer par le propriétaire dans Vercel, après autorisation :

1. Examiner la liste des déploiements du projet et leurs domaines/alias, en distinguant le domaine principal des URL de déploiement directes.
2. Identifier quels déploiements servent les chemins historiques ci-dessus.
3. Vérifier les options de protection, de retrait d'alias ou de suppression disponibles et leurs conséquences avant toute action.
4. Après décision explicite, retirer l'accès public aux anciens artefacts ou aux déploiements obsolètes; ne pas supposer qu'un nouveau déploiement rend leurs URL directes inaccessibles.
5. Après la publication autorisée, retester chaque URL historique observée et confirmer les statuts attendus. Ne déclarer le problème réglé qu'après cette vérification.

## 6. État des ressources SEO

### Copie locale

- Canonical, Open Graph, Twitter Cards et JSON-LD présents dans `index.html`.
- Le canonical, les URL Open Graph/Twitter et les URL JSON-LD examinées utilisent `https://zinder-digital-27.vercel.app/`, le domaine testé; aucune autre destination n'a été inventée.
- Le JSON-LD est un graphe `WebSite`, `Person` et `Service`; aucun statut de société constituée n'est ajouté.
- `robots.txt` autorise l'exploration et référence `https://zinder-digital-27.vercel.app/sitemap.xml`.
- `sitemap.xml` est un XML valide qui contient la racine `https://zinder-digital-27.vercel.app/`.

### Publication actuelle

- `/robots.txt` : 404.
- `/sitemap.xml` : 404.
- Le HTML public répond 200, mais son titre et sa description sont plus anciens que ceux de la copie locale; aucun canonical n'a été trouvé dans le HTML public interrogé.
- Le domaine public racine répond 200. Aucun domaine personnalisé n'a été fourni ni vérifié.

Les deux fichiers SEO locaux ne sont pas suivis par Git; leur présence locale ne les rend pas accessibles dans le déploiement actuel.

## 7. Structure proposée pour la publication

Aucun dossier temporaire n'a été nécessaire ou créé. Proposition sans copie des sources :

```text
Racine du projet / sortie statique
├── index.html
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── logo.png
        └── atelierpro-commande.jpg
```

Utiliser la racine comme répertoire du site statique, sans commande de build, sous réserve de confirmer le paramétrage du projet Vercel. Conserver `.vercelignore` pour écarter les artefacts inventoriés. Ne pas traiter les fichiers non suivis comme inclus dans un déploiement Git tant qu'ils ne font pas partie d'une révision publiée. Aucun `vercel.json` n'est nécessaire sur la base de cette structure simple, mais les paramètres du tableau de bord restent à vérifier.

## 8. Tests exécutés

Résultats après la création du rapport :

| Commande | Résultat |
|---|---|
| `node --check assets/js/main.js` | Réussi |
| `node --test` | 39 réussis, 0 échec |
| `git diff --check` | Réussi |
| `git diff --cached --check` | Réussi |

Les contrôles HTTP des chemins cités plus haut ont été faits en lecture seule. Aucun formulaire n'a été envoyé et aucun test d'écriture ou de déploiement Vercel n'a été effectué.

## 9. Actions nécessitant l'autorisation du propriétaire

- Examiner le compte et l'historique Vercel, puis décider explicitement du sort des anciens déploiements/alias qui servent les archives.
- Autoriser une future publication après examen des changements; aucun déploiement n'a été effectué ici.
- S'assurer que `robots.txt` et `sitemap.xml`, actuellement non suivis, sont inclus dans la révision ou le processus de publication choisi.
- Confirmer le domaine canonique final si un domaine autre que `zinder-digital-27.vercel.app` est prévu.
- Après publication autorisée, vérifier les ressources SEO, les routes d'artefacts historiques et les ressources statiques en ligne.

## 10. État Git final

Statut final exact :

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Statistiques finales :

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

Le seul nouveau fichier de ce lot est `LOT10_1_REPORT.md`, non suivi. Les changements staged initiaux et tous les autres fichiers non suivis ont été préservés. Aucun staging, commit, push, merge, déploiement ou suppression n'a été effectué. Les anciennes URL qui répondent 200 restent un problème ouvert tant qu'elles n'ont pas été traitées puis retestées avec l'autorisation du propriétaire.
