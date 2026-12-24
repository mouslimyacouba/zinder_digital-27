# LOT 10.2 — Préparation de publication propre

Vérifications locales et requêtes HTTP en lecture seule effectuées pour préparer une future publication statique. Aucun fichier source ni changement préexistant n'a été modifié; seul ce rapport a été créé.

## 1. État Git initial et final

Branche : `feature/lot-04-conversion`.

État initial exact :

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

Le seul diff staged préexistant reste la modification du texte indicatif du formulaire dans `index.html` :

```diff
-      <p class="form-note">Je réponds généralement dans les 24 heures, du lundi au samedi.</p>
+      <p class="form-note">Je réponds généralement dans les 24 heures.</p>
```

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

Les changements staged, unstaged et les éléments non suivis préexistants ont été préservés.

## 2. Ressources nécessaires à la publication

Tous ces fichiers existent localement; les cinq chemins de ressources de page testés existent et sont résolus :

| Fichier | Suivi Git au début du lot | Rôle |
|---|---|---|
| `index.html` | Oui | Entrée HTML, contenu et métadonnées |
| `assets/css/style.css` | Oui, modifié avant le lot | Styles |
| `assets/js/main.js` | Oui, modifié avant le lot | Interactions |
| `assets/images/logo.png` | Oui | Logo, favicon, Open Graph et Twitter |
| `assets/images/atelierpro-commande.jpg` | Oui | Capture de projet AtelierPro |
| `robots.txt` | Non | Règles d'exploration et URL du sitemap |
| `sitemap.xml` | Non | URL de la page racine |

Les polices sont chargées depuis Google Fonts; WhatsApp et Formspree sont des services externes. Aucun répertoire de sortie temporaire n'a été créé : la structure existante à la racine suffit pour le site statique.

**Attention pour une future publication déclenchée par Git :** `robots.txt` et `sitemap.xml` sont toujours non suivis. Ils ne seront pas dans une révision Git publiée tant qu'ils ne seront pas intégrés à une révision autorisée. Aucun staging n'a été fait ici.

## 3. Ressources exclues

Le fichier `.vercelignore` contient :

```text
.vscode/
backup/
tests/
LOT09_SCREENSHOTS/
LOT*_REPORT.md
LOT*_AUDIT.md
*.zip
```

Fichiers connus couverts par ces motifs :

- Sauvegarde suivie : `backup/index.html.backup`.
- Archives suivies : `zinder_digital_lot02b.zip`, `zinder_digital_lot03.zip`, `zinder_digital_lot04.zip`.
- Rapports suivis : `LOT02_REPORT.md`, `LOT03_REPORT.md`, `LOT03_FINAL_AUDIT.md`, `LOT04_REPORT.md`.
- Archive non suivie : `zinder_digital_lot05.zip`.
- Rapports non suivis des Lots 05 à 10.2, tests, captures `LOT09_SCREENSHOTS/` et `.vscode/settings.json`.

Les motifs ont été comparés localement à la liste des fichiers connus. Ils couvrent les artefacts vérifiés sans exclure `index.html`, `assets/`, `robots.txt` ou `sitemap.xml`. Cette vérification locale n'est pas une validation Vercel effective : aucune CLI ni publication d'essai n'est disponible ou n'a été utilisée. `.vercelignore` ne retire rien d'un déploiement déjà publié.

## 4. État SEO

### Copie locale

- Title et meta description présents.
- Canonical, Open Graph et Twitter Cards utilisent `https://zinder-digital-27.vercel.app/`.
- Le JSON-LD parse correctement; son graphe contient `WebSite`, `Person` et `Service`.
- `robots.txt` autorise l'exploration et référence `https://zinder-digital-27.vercel.app/sitemap.xml`.
- `sitemap.xml` est un XML valide qui contient la racine `https://zinder-digital-27.vercel.app/`.
- Le canonical, les liens sociaux, le sitemap et le `robots.txt` local correspondent au domaine Vercel testé. Aucun domaine personnalisé n'a été inventé.

### Publication actuelle

La page racine et les ressources principales testées répondent 200. Le HTML public a toutefois un title et une description plus anciens que la copie locale, et aucun canonical n'a été trouvé dans le HTML public interrogé. `/robots.txt` et `/sitemap.xml` répondent 404. La préparation locale ne corrige pas ces écarts sans une future publication autorisée.

## 5. Vérifications Vercel possibles et impossibles

- Structure : projet statique à la racine, avec `index.html` et chemins CSS/JS/images relatifs.
- Aucun `package.json`, script de build ou `vercel.json` n'est présent. Une sortie statique à la racine, sans commande de build, est la proposition la plus simple, à confirmer dans les paramètres du projet.
- La commande `vercel` n'est pas disponible et aucun dossier `.vercel` n'existe. La vérification de l'aide et des commandes non destructives n'était donc pas possible; aucune dépendance n'a été installée.
- Aucun accès au tableau de bord Vercel n'a été fourni. Le répertoire de sortie, les réglages de build, l'alias de production et l'historique ne peuvent pas être confirmés ici.
- Aucun dossier de staging n'a été nécessaire : les ressources requises restent dans le dépôt et les artefacts sont visés par `.vercelignore`.

## 6. Anciens fichiers publics à traiter

### Hôte utilisant le domaine canonique local

Le domaine testé et référencé par la copie locale est `https://zinder-digital-27.vercel.app/`; sa racine répond 200. Sans accès Vercel, il n'est pas possible de confirmer si ce host est l'alias de production principal du projet ou de vérifier ses réglages d'alias.

Routes de fichiers historiques vérifiées sur ce host :

| Route | HTTP |
|---|---:|
| `/backup/index.html.backup` | 200 |
| `/zinder_digital_lot02b.zip` | 200 |
| `/zinder_digital_lot03.zip` | 200 |
| `/zinder_digital_lot04.zip` | 200 |
| `/LOT02_REPORT.md` | 200 |
| `/LOT03_REPORT.md` | 200 |
| `/LOT03_FINAL_AUDIT.md` | 200 |
| `/LOT04_REPORT.md` | 200 |

Les URL directes de déploiements Vercel antérieurs (éventuelles URL uniques de déploiement) ne sont pas connues et n'ont pas pu être inventoriées. Elles ne doivent pas être confondues avec les routes ci-dessus sous le host canonique. Les statuts 200 confirment que les anciens fichiers sont publiquement servis; ils ne permettent pas d'identifier le déploiement qui les sert.

Ressources de site en ligne : `index.html`, CSS, JavaScript, logo et image AtelierPro répondent 200. `/robots.txt` et `/sitemap.xml` répondent 404.

### Actions manuelles du propriétaire

Après autorisation, le propriétaire devra consulter le projet dans le tableau de bord Vercel, inventorier les déploiements et leurs URL directes/alias, puis décider s'il faut retirer ou protéger les déploiements obsolètes. Ce rapport ne recommande pas de supprimer aveuglément un déploiement et aucune action sur un alias ou un ancien déploiement n'a été faite. Après la publication autorisée, retester chaque URL historique et les ressources SEO. Le problème ne sera résolu qu'après constat de statuts conformes sur ces URLs.

## 7. Tests exécutés et résultats

Les tests requis ont été exécutés après la préparation du rapport :

| Commande | Résultat |
|---|---|
| `node --check assets/js/main.js` | Réussi |
| `node --test` | 39 réussis, 0 échec |
| `git diff --check` | Réussi |
| `git diff --cached --check` | Réussi |

Contrôles supplémentaires :

- Présence de toutes les ressources de publication prévues : réussie.
- Chemins locaux CSS, JavaScript et images référencés : résolus.
- Correspondance des motifs `.vercelignore` avec les artefacts connus, sans exclure les ressources requises : réussie par contrôle local seulement.
- Parsing JSON-LD et XML du sitemap : réussis.
- Routes HTTP vérifiées comme listé ci-dessus; aucune soumission Formspree, aucun message ni email envoyé.
- Pas de CLI Vercel, donc aucune simulation ou validation de déploiement.

## 8. Actions restant à autoriser

1. Confirmer dans Vercel quel host est l'alias de production et inventorier les URL directes des déploiements historiques.
2. Décider explicitement du retrait ou de la protection d'anciens déploiements/alias qui servent des archives et rapports.
3. Inclure `robots.txt` et `sitemap.xml` dans une révision de publication approuvée.
4. Autoriser la publication quand les changements ont été examinés; aucun déploiement n'a été fait dans ce lot.
5. Après publication, revérifier les anciennes routes, le canonical et les métadonnées SEO dans la réponse publique.

## 9. État Git final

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

Le seul fichier créé dans ce lot est `LOT10_2_REPORT.md`; les changements préexistants et fichiers non suivis ont été préservés.

## 10. Confirmation des actions interdites

Aucune suppression, commande `git add`, commit, push, merge, déploiement ou soumission de formulaire n'a été effectué. Aucun ancien déploiement ni alias Vercel n'a été retiré ou modifié. Les anciennes routes en HTTP 200 et les chemins SEO en 404 restent des problèmes de production ouverts.
