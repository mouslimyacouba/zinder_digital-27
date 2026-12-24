# LOT 10.12 — Préparation contrôlée de la preview Vercel

Date : 2026-12-24

## 1. Résumé et décision

**Décision : préparation bloquée.**

La candidate LOT10.11 est isolée et contient les huit fichiers attendus, mais l'environnement ne permet pas de confirmer le projet Vercel lié, ses paramètres de build et de sortie, ni ses branches de production et de preview. La CLI Vercel est indisponible et aucune configuration/lien local Vercel n'est présent dans la candidate. Conformément à la demande, aucun paquet de déploiement n'a été créé tant que ces paramètres ne sont pas connus.

Aucun déploiement, accès au tableau de bord, envoi de formulaire, changement de configuration ou opération Git n'a été effectué.

## 2. Environnement Vercel

| Vérification | Résultat |
|---|---|
| CLI Vercel | Indisponible (`command -v vercel` ne retourne aucun chemin). |
| Liaison locale à un projet Vercel | Aucun dossier `.vercel` dans la candidate. |
| Fichiers de configuration de déploiement | Aucun `vercel.json` ou `now.json` dans la candidate. |
| Manifeste/commande de build | Aucun `package.json` dans la candidate. |
| Tableau de bord ou compte Vercel | Non accessible dans le cadre de cet audit; l'existence d'un projet côté compte ne peut pas être établie localement. |

La candidate présente une structure statique avec `index.html` à sa racine et les ressources dans `assets/`. Cela décrit son contenu, mais ne confirme pas la configuration effective du projet Vercel.

Les éléments suivants restent inconnus et doivent être confirmés dans le tableau de bord Vercel ou par le propriétaire :

- projet Vercel associé et dépôt/chemin racine configuré ;
- framework preset, commande de build, répertoire de sortie et éventuels paramètres d'installation ;
- branche de production et règles de création/affectation des previews ;
- alias/domaines configurés et éventuelles protections d'accès preview.

L'existence de branches Git locales `feature/lot-04-conversion` et `main` ne permet pas de déduire laquelle est configurée comme branche de production Vercel.

## 3. Fichiers de publication et SEO

La candidate comporte les fichiers suivants :

- `.vercelignore`
- `index.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `assets/images/logo.png`
- `assets/images/atelierpro-commande.jpg`
- `robots.txt`
- `sitemap.xml`

Le `.vercelignore` contient les motifs :

```text
.vscode/
backup/
tests/
LOT09_SCREENSHOTS/
LOT*_REPORT.md
LOT*_AUDIT.md
*.zip
```

Ces motifs visent à exclure les dossiers de développement/tests/captures, les rapports LOT et les archives ZIP. Le contenu de LOT10.11 lui-même est limité aux huit fichiers listés ci-dessus. L'application effective de `.vercelignore` par le projet Vercel n'a pas pu être vérifiée sans la configuration du projet et la CLI. Ces règles ne retirent pas les artefacts des déploiements historiques et ne révoquent pas leurs URL.

Constats sur les métadonnées et fichiers SEO de la candidate :

- canonical, `og:url` et identifiants JSON-LD utilisent `https://zinder-digital-27.vercel.app/` ;
- le titre, la description et les métadonnées Open Graph/Twitter sont présents ;
- le JSON-LD déclare `WebSite`, `Person` et `Service` ;
- `robots.txt` autorise tous les robots et désigne `https://zinder-digital-27.vercel.app/sitemap.xml` ;
- `sitemap.xml` déclare une URL, `https://zinder-digital-27.vercel.app/`.

Le domaine canonique est une donnée présente dans les fichiers, pas une confirmation que ce domaine est actuellement l'alias de production. Les rapports du LOT10.11 consignent la validation JSON-LD et XML sur la candidate; aucune validation de ces ressources depuis un déploiement Vercel n'a été faite dans ce lot.

## 4. Paquet de preview et empreintes

Aucune copie/paquet de déploiement indépendant n'a été créé. Les paramètres Vercel étant insuffisamment connus, en créer un risquerait de présumer une racine, une commande ou une sortie non confirmée.

À titre de traçabilité seulement, voici les SHA-256 des fichiers de la candidate source LOT10.11 vérifiés pendant cet audit. Ils ne constituent pas les empreintes d'un paquet de preview :

| Fichier | SHA-256 |
|---|---|
| `.vercelignore` | `599ab0c9a64af495e5e9162defc134e6a9636bf76850a33a9acf583f3a84f967` |
| `assets/css/style.css` | `e4254d5f1816e3f5a55ce38a2c81716df89619a74b8a9dd0dce6b009225bc12b` |
| `assets/images/atelierpro-commande.jpg` | `576544b916d560db932fd9ce0c27463ba71e811dda006e83c5202dc16d9f31f4` |
| `assets/images/logo.png` | `99f66ecec8821dc3f9f8a1ded8cfa2f035762e95ee39afa8858950fbc8de52f5` |
| `assets/js/main.js` | `5314bc033e29f6c77a1d67d0247a75e2cfa9fec49b11f4e62628cdc09d148989` |
| `index.html` | `07cf70e9173c62b2c162a9046c3f08f6c56e3a1d1099a5a959f0952ded8016e7` |
| `robots.txt` | `3e4d85c6da9ce3cfb07f4d26e5e72a621d6be5f829ea0f46fcda4567841f01bd` |
| `sitemap.xml` | `d618f2cff2243a6047baee9abb28fb57087a9951cbd2d265f343825cde76c28d` |

La candidate source n'a pas été modifiée. Les empreintes ci-dessus correspondent aux fichiers effectivement présents pendant ce contrôle.

## 5. Anciens artefacts publics

Les rapports LOT10.1 à LOT10.3 avaient consigné les routes suivantes comme ayant répondu HTTP 200 sur l'hôte `https://zinder-digital-27.vercel.app` :

| URL observée dans les relevés antérieurs | Statut alors constaté |
|---|---:|
| `https://zinder-digital-27.vercel.app/backup/index.html.backup` | 200 |
| `https://zinder-digital-27.vercel.app/zinder_digital_lot02b.zip` | 200 |
| `https://zinder-digital-27.vercel.app/zinder_digital_lot03.zip` | 200 |
| `https://zinder-digital-27.vercel.app/zinder_digital_lot04.zip` | 200 |
| `https://zinder-digital-27.vercel.app/LOT02_REPORT.md` | 200 |
| `https://zinder-digital-27.vercel.app/LOT03_REPORT.md` | 200 |
| `https://zinder-digital-27.vercel.app/LOT03_FINAL_AUDIT.md` | 200 |
| `https://zinder-digital-27.vercel.app/LOT04_REPORT.md` | 200 |

Ces statuts sont des observations historiques rapportées auparavant; les URL n'ont pas été retestées dans LOT10.12. Le rôle actuel de cet hôte (production ou alias) n'est pas confirmé. Les URL uniques d'anciens déploiements Vercel ne sont pas connues. `.vercelignore` ne permet pas de conclure que ces ressources ne sont plus accessibles sur un déploiement historique.

## 6. Risques et prochaines étapes nécessaires

Avant de préparer un paquet ou d'autoriser une preview, le propriétaire doit confirmer dans Vercel le projet cible, le dépôt et la racine, les paramètres de build/sortie, la branche de production, le mode de création des previews et les domaines/contrôles d'accès concernés. Il faut ensuite décider séparément du traitement des artefacts historiques publiquement observés.

Tant que ces informations ne sont pas vérifiées, il n'est pas possible de garantir que le paquet serait dirigé vers le projet ou l'environnement attendus, ni de confirmer que les exclusions et fichiers SEO seraient servis comme prévu.

## 7. État Git

État relevé avant la création de ce rapport :

- dépôt : `/workspaces/zinder_digital-27` ;
- branche : `feature/lot-04-conversion` ;
- HEAD : `e9965077b52f76071ab96dd676d96620d030809e` ;
- empreinte SHA-256 du diff staged : `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`.

Le rapport LOT10.12 est le seul fichier créé par ce lot. Les sources, les changements staged/unstaged préexistants et la candidate LOT10.11 n'ont pas été modifiés. Le statut Git et l'empreinte staged ont été recontrôlés après la création.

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
?? LOT10_10_REPORT.md
?? LOT10_11_REPORT.md
?? LOT10_12_REPORT.md
?? LOT10_1_REPORT.md
?? LOT10_2_REPORT.md
?? LOT10_3_REPORT.md
?? LOT10_4_REPORT.md
?? LOT10_5_REPORT.md
?? LOT10_6_REPORT.md
?? LOT10_7_REPORT.md
?? LOT10_8_REPORT.md
?? LOT10_9_REPORT.md
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Le seul écart entre les états initial et final enregistrés est le nouveau rapport non suivi `LOT10_12_REPORT.md`. L'empreinte du diff staged reste `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`.
