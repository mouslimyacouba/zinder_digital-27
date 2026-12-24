# LOT 10 — Audit technique et préparation à la production

## 1. Résumé général

Audit statique du site local et contrôles HTTP limités sur la version Vercel observée. La structure du site, ses ressources locales, ses métadonnées et les fonctionnalités JavaScript ont été examinées. Les tests Node existants passent.

Deux liens légaux sans destination (`href="#"`) ont été rendus non cliquables plutôt que de leur inventer une URL. Un fichier `.vercelignore` a été ajouté pour exclure des futurs déploiements les archives, sauvegardes, tests, captures et rapports présents dans le dépôt. Ces changements n'ont pas été déployés.

**Risque principal avant production :** la version actuellement publiée sert encore certaines sauvegardes, archives ZIP et anciens rapports en HTTP 200. Le fichier `.vercelignore` local ne modifie pas cette version. Les chemins `/robots.txt` et `/sitemap.xml` répondent également 404 en production, malgré les fichiers locaux.

## 2. État Git initial et protection des changements existants

Branche initiale : `feature/lot-04-conversion`, en avance/retard non signalé par le statut vis-à-vis de `origin/feature/lot-04-conversion`.

État initial exact :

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

Résumé initial des diffs :

```text
# git diff --stat
 assets/css/style.css |  69 ++++++++++++++-----
 assets/js/main.js    | 188 ++++++++++++++++++++++++++++++++++++++++++++++++---
 index.html           | 127 ++++++++++++++++++++++++++++++-----
 3 files changed, 345 insertions(+), 39 deletions(-)

# git diff --cached --stat
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Le diff staged initial a été lu avant toute modification. Son empreinte SHA-256 est restée identique : `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`. Les changements staged et non liés au LOT 10 ont été préservés. Aucun fichier préexistant non suivi n'a été supprimé.

## 3. Audit des liens et ressources

### Vérifications réussies

- Les identifiants HTML sont uniques et les fragments internes pointent vers des sections existantes.
- Les ressources locales référencées dans la page existent dans la copie de travail.
- Les liens WhatsApp et email sont correctement formés dans le HTML; aucun message ni email n'a été envoyé.
- Les 11 liens utilisant `target="_blank"` comportent `rel="noopener"`.
- Aucun script ne génère du balisage HTML à partir des entrées de recherche ou de filtre; les résultats sont affichés en texte.
- Les réponses HTTP HEAD contrôlées pour la page publiée, CSS, JavaScript, logo, capture AtelierPro, site AtelierPro et feuille Google Fonts étaient 200.
- Aucun formulaire Formspree n'a été soumis.

### Correction effectuée

Les liens « Mentions légales » et « Politique de confidentialité » étaient deux `href="#"` sans page légale disponible. Ils sont désormais présentés comme du texte non cliquable, sans destination inventée. Le style de pied de page existant s'applique également à ces éléments.

### Problèmes constatés

- Sur la version publiée, `robots.txt` et `sitemap.xml` répondent 404.
- La version publiée répond 200 pour `backup/index.html.backup`, les archives `zinder_digital_lot02b.zip`, `zinder_digital_lot03.zip`, `zinder_digital_lot04.zip` et plusieurs rapports des Lots 02 à 04.
- Les chemins de tests et l'archive du Lot 05 vérifiés répondaient 404.
- Les tests de liens externes n'ont pas couvert les envois WhatsApp, email ou Formspree; ces actions ont été volontairement évitées.

## 4. Audit de sécurité navigateur

### Vérifications réussies

- Aucun `innerHTML`, `eval`, `document.write` ou `window.open` n'a été trouvé dans le JavaScript audité.
- La recherche et les catégories provenant de l'URL ne sont pas injectées comme HTML. Les catégories sont contrôlées par une liste autorisée et le texte de recherche est affecté à la valeur du champ.
- Aucun secret apparent n'a été repéré dans le HTML/CSS/JavaScript audités. Une recherche de motifs de clés, mots de passe, jetons et clés privées dans les entrées textuelles des archives ZIP locales, la sauvegarde HTML et les paramètres VS Code n'a rien trouvé. Ce contrôle par motifs n'est pas une garantie d'absence de secrets.
- Aucun script tiers n'est chargé. Les polices sont chargées depuis Google Fonts.
- Les en-têtes HTTP observés incluent HSTS.

### Points de vigilance et recommandations

- La page publiée n'envoyait pas de `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` ou `Permissions-Policy` dans les réponses contrôlées.
- Aucune CSP n'a été ajoutée : le HTML comprend des styles inline et le site utilise Google Fonts et Formspree. Une CSP nécessiterait d'abord de recenser les sources et d'être testée pour ne pas casser ces fonctions.
- Les archives et sauvegardes accessibles publiquement représentent un risque de divulgation de versions historiques. Aucun secret n'a été détecté par le contrôle limité ci-dessus, mais il faut retirer ces artefacts de l'accès public via une publication autorisée et vérifier les anciens déploiements.

## 5. Audit SEO

### État local

- Titre, description, canonical, Open Graph et métadonnées Twitter présents.
- Le HTML a un `lang="fr"`, un seul H1, 7 H2 et 16 H3.
- Les images examinées ont des textes alternatifs; la capture AtelierPro possède ses dimensions, `loading="lazy"` et `decoding="async"`.
- Les données JSON-LD sont valides au parsing et décrivent les types `WebSite`, `Person` et `Service`. Aucun statut de société officiellement constituée n'est revendiqué.
- `robots.txt` autorise l'exploration et indique le sitemap local. `sitemap.xml` est un XML valide contenant une URL.
- Les URLs canonical et sitemap correspondent à l'URL Vercel observée dans la copie locale.

### Divergence en production

- Le titre et la description renvoyés dans le HTML publié sont plus anciens que ceux de la copie locale.
- Les chemins publiés `/robots.txt` et `/sitemap.xml` répondent 404. La préparation locale des deux fichiers ne les rend pas accessibles en production sans publication.
- Si un domaine personnalisé est utilisé, canonical, sitemap, Open Graph et données structurées devront être revérifiés avec ce domaine.

## 6. Audit des performances

- Tailles locales mesurées : HTML 28 665 octets, CSS 31 436 octets, JavaScript 14 319 octets.
- Logo PNG : 134 511 octets (312 × 320); capture AtelierPro JPEG : 48 915 octets (432 × 880).
- La capture de projet est différée et ses dimensions sont déclarées. Le logo d'en-tête n'est pas différé.
- Le JavaScript local est en fin de document. Les polices externes utilisent `display=swap`; la feuille Google Fonts demeure une dépendance réseau externe.
- Quelques sélecteurs CSS hérités semblent ne plus correspondre au HTML. Ils n'ont pas été supprimés : aucun gain mesuré ne justifiait une refactorisation dans ce lot.
- Lighthouse et un navigateur local n'étaient pas disponibles. Aucun score de performance, accessibilité, bonnes pratiques ou SEO n'est donc revendiqué.

## 7. Vérification Vercel

- Le point d'entrée statique est `index.html` à la racine; les chemins CSS, JavaScript et images sont relatifs.
- Aucun `vercel.json`, `package.json` ou commande de build locale n'a été trouvé. Une configuration personnalisée n'est pas nécessaire sur la base de cette structure statique.
- Les ressources du site contrôlées sur le domaine publié répondaient 200.
- Aucun accès aux paramètres du projet Vercel n'était disponible; les réglages de build, de sortie, domaines et redirections du tableau de bord n'ont pas été vérifiés.
- `.vercelignore` a été ajouté pour écarter les sauvegardes, archives ZIP, dossiers de tests et captures, rapports de lots ainsi que `.vscode/`. Les motifs ont été vérifiés localement sur des exemples d'artefacts et de ressources du site. La CLI Vercel n'étant pas disponible, la prise en compte effective par un déploiement n'a pas été testée.
- Ce fichier ne retire aucun contenu du déploiement déjà publié. Aucun déploiement n'a été effectué.

## 8. Corrections effectuées

1. Remplacement des deux liens juridiques factices par du texte non cliquable; aucune URL ni page légale n'a été inventée.
2. Extension de la règle de couleur du pied de page aux éléments texte résultants.
3. Ajout de `.vercelignore` pour empêcher l'inclusion future des artefacts de dépôt listés ci-dessus, sous réserve de validation lors d'un déploiement autorisé.

Aucun prix, contact, offre, formulaire, comportement métier ou contenu commercial n'a été modifié.

## 9. Tests exécutés et résultats

| Vérification | Résultat |
|---|---|
| `node --check assets/js/main.js` | Réussi |
| `node --check` sur les trois fichiers de test | Réussi |
| `node --test` | 39 réussis, 0 échec |
| `git diff --check` | Réussi |
| `git diff --cached --check` | Réussi |
| Parsing HTML local | Réussi avec le parseur HTML standard; ce n'est pas une validation complète de conformité HTML5 |
| Parsing CSS par `tinycss2` | Réussi, aucune erreur de parsing |
| Parsing XML de `sitemap.xml` | Réussi |
| Audit d'IDs, fragments internes et ressources locales | Aucun ID en double ni fragment cassé; ressources locales présentes |
| Contrôles HTTP HEAD mentionnés dans le rapport | Les chemins contrôlés ont retourné les statuts indiqués; pas de requête Formspree/WhatsApp/email |
| Test navigateur / Lighthouse du LOT 10 | Non effectué : navigateur et Lighthouse indisponibles dans l'environnement |

## 10. Problèmes restants

- Les archives, sauvegardes et rapports historiques signalés restent servis par la version publiée. Une mise à jour autorisée et une vérification post-déploiement sont nécessaires.
- `robots.txt` et `sitemap.xml` sont absents de la réponse publique observée.
- Les métadonnées SEO de production sont en retard sur la copie locale.
- Les pages et informations légales ne sont pas disponibles; les libellés correspondants ne sont donc pas des liens.
- Les en-têtes de sécurité manquants devraient être évalués et configurés après étude de compatibilité.
- Les coordonnées et la configuration effective de Formspree doivent être confirmées par le propriétaire; aucun envoi réel n'a été tenté.
- Les paramètres du projet Vercel et tout domaine personnalisé restent à vérifier.
- Les tests navigateur, les erreurs console/réseau complètes et Lighthouse n'ont pas été exécutés pour ce lot.

## 11. Risques éventuels avant production

**Bloquant à traiter avant une mise en production propre :** confirmer et retirer les artefacts historiques publiquement accessibles. Le `.vercelignore` local n'a aucun effet rétroactif.

Autres risques : fichiers SEO absents de la publication observée, métadonnées publiées obsolètes, configuration Vercel non inspectée, absence des en-têtes de sécurité mentionnés et dépendance aux services externes Google Fonts/Formspree. Ne pas considérer le site comme entièrement validé en navigateur pour ce lot.

## 12. Checklist de mise en production

- [x] Tous les tests automatisés existants passent (39 tests).
- [ ] Les sept dimensions responsive sont revérifiées sur l'état exact du LOT 10. Le rapport LOT 09 et ses captures documentent les vérifications antérieures.
- [ ] Aucun lien cassé sur l'ensemble des destinations externes. Fragments et ressources locales sont vérifiés; tous les liens externes n'ont pas été interrogés.
- [ ] Les coordonnées sont confirmées par le propriétaire.
- [ ] Le formulaire est confirmé avec Formspree sans envoi réel lors de cet audit.
- [ ] Le SEO est confirmé dans la version effectivement publiée; ses métadonnées divergent actuellement.
- [x] Les ressources statiques principales contrôlées sont accessibles (HTTP 200).
- [ ] `robots.txt` et `sitemap.xml` sont accessibles publiquement; ils répondent actuellement 404.
- [ ] La configuration complète Vercel est vérifiée; tableau de bord/CLI non disponibles.
- [x] Le point d'entrée HTTPS Vercel observé répond et renvoie HSTS; domaine personnalisé éventuel non vérifié.
- [x] Les captures responsive du LOT 09 sont conservées dans `LOT09_SCREENSHOTS/`.
- [ ] Les changements Git seront relus avant publication.

## 13. État Git final

Branche inchangée. État final exact :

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

Statistiques exactes à la fin :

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

Le diff staged conserve l'empreinte initiale indiquée plus haut. Les répertoires et fichiers non suivis préexistants sont toujours présents. Les statistiques `git diff` excluent les nouveaux fichiers non suivis, dont `.vercelignore` et ce rapport.

## 14. Actions Git et déploiement

Aucun `git add`, commit, push, merge ou déploiement n'a été effectué. La version publique n'a pas été modifiée.
