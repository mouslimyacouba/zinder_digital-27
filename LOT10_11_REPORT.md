# LOT 10.11 — Création d'une nouvelle candidate isolée

## 1. Contrôles préalables et état Git

Le dépôt confirmé est `/workspaces/zinder_digital-27`. Branche : `feature/lot-04-conversion`. HEAD : `e9965077b52f76071ab96dd676d96620d030809e`.

Avant la copie :

- La destination `/workspaces/zinder_digital-27-LOT10_11_RC` n'existait pas.
- La candidate LOT10.4 existait avec ses huit fichiers attendus.
- Le CSS du worktree contenait les marqueurs LOT10.9, dont `--orange-readable: #A15A00`, le texte WhatsApp bleu profond et les états CTA ajustés.
- Le hunk staged de `index.html` correspondait exactement à la décision du propriétaire : « Je réponds généralement dans les 24 heures. »
- SHA-256 du diff staged : `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`, identique avant et après.

État Git avant :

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

Après création du rapport, l'état Git est identique, avec uniquement `?? LOT10_11_REPORT.md` ajouté. Aucun changement staged ou unstaged préexistant n'a été modifié.

## 2. Liste exacte des fichiers de la RC

Répertoire : `/workspaces/zinder_digital-27-LOT10_11_RC`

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

Le répertoire ne contient pas `.git`, `.vscode`, `backup/`, `tests/`, de captures, de rapports ou d'archives. Le rapport LOT10.11 est créé dans le dépôt source, pas dans la candidate.

## 3. SHA-256 de chaque fichier de la candidate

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

## 4. Comparaison avec le worktree et LOT10.4

- Les huit fichiers de la nouvelle candidate sont byte-à-byte identiques aux huit fichiers correspondants du worktree.
- `index.html` contient exactement la note choisie. Le seul hunk staged préexistant dans le dépôt est cette note; aucune autre modification staged n'a été appliquée.
- Le CSS et le JavaScript de la candidate ont les mêmes hashes que le worktree au moment de la copie.
- Images, `.vercelignore`, `robots.txt` et `sitemap.xml` sont identiques aux sources du worktree.
- LOT10.4 est restée intacte. Ses hashes avant et après la préparation restent notamment `db92fbc981279b5c14ea56154a4a5c6cd25cce2adf1b458ffda57aacbcb959dc` pour son CSS, `5314bc033e29f6c77a1d67d0247a75e2cfa9fec49b11f4e62628cdc09d148989` pour son JavaScript et `8176bfab944c8a8173d049dc0897aa10e777d2b35a5586a888b0ca858749295f` pour son HTML.
- Les fichiers de test ont été ajoutés uniquement à une copie de test extérieure à la candidate et au dépôt : `/home/codespace/.copilot/session-state/064497b9-72cd-406e-8bd1-4d0e3d2405c2/files/lot10-11-test-copy`.

## 5. Tests réellement exécutés sur la nouvelle candidate

- `node --check /workspaces/zinder_digital-27-LOT10_11_RC/assets/js/main.js` : réussi.
- `node --test` dans la copie indépendante construite depuis la candidate et complétée avec les tests existants : **39 réussis, 0 échec**.
- Contrôles HTML/XML sur la candidate : huit fichiers requis présents, note vérifiée, aucun ID dupliqué, aucune référence locale manquante, JSON-LD parse (`WebSite`, `Person`, `Service`) et sitemap XML valide.
- Playwright **1.66.1** avec Chromium **161.0.8219.4**, servi depuis la candidate :
  - **13 contrôles de contraste** et **10 contrôles fonctionnels** réussis ;
  - navigation mobile/desktop, ARIA, Escape et retour de focus, FAQ clavier, recherche/filtres/URL/reset, liens e-mail et WhatsApp, retour en haut, réduction des animations et formulaire contrôlés ;
  - erreurs JavaScript non interceptées : 0 ; échecs de ressources locales : 0.
- Formspree : une requête locale de test a été interceptée puis annulée avant envoi. **Aucune demande réelle n'a été envoyée.**

## 6. Contrastes WCAG et responsive

Ratios mesurés dans Chromium depuis les styles rendus :

| Usage / état | Ratio |
|---|---:|
| WhatsApp normal, bleu profond sur `#25D366` | **7,39:1** |
| WhatsApp hover/active, bleu profond sur `#1FB855` | **5,62:1** |
| Liens et numéros orange sur blanc | **5,28:1** |
| CTA orange hover/active avec texte blanc | **5,28:1** |
| Texte orange sur gris clair `#EEF2F6` | **4,69:1** |
| Bouton primaire au repos, inchangé | **6,83:1** |
| Accent orange aux deux extrémités du dégradé foncé | **6,83:1** et **5,85:1** |
| Indicateur FAQ sur blanc | **5,28:1** |

Le focus clavier conserve un contour bleu profond solide de 3 px avec halo blanc.

Contrôle responsive exécuté à `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1366×768` et `1440×900` : aucune largeur de document ou de body supérieure à la fenêtre. Les captures pleine page correspondantes sont dans `/home/codespace/.copilot/session-state/064497b9-72cd-406e-8bd1-4d0e3d2405c2/files/lot10-11-captures/`, hors dépôt et hors candidate. Les captures 320, 1024 et 1440 px ont été examinées visuellement ; aucune superposition ou anomalie bloquante n'a été observée.

## 7. Limites Vercel et de l'audit

- La CLI Vercel est indisponible dans cet environnement et aucun déploiement n'a été lancé. Les paramètres du projet et le dashboard Vercel ne sont pas vérifiés.
- `robots.txt`, `sitemap.xml` et `.vercelignore` sont présents dans la candidate, mais leur traitement effectif dans un déploiement Vercel n'est pas validé.
- Les tests navigateur ont été réalisés avec Chromium uniquement. Les ratios contrôlés ne constituent pas une certification WCAG exhaustive.
- La validation porte sur cette copie locale statique, pas sur une prévisualisation hébergée.

## 8. Confirmation

La nouvelle candidate est créée à `/workspaces/zinder_digital-27-LOT10_11_RC`; elle intègre la note explicitement choisie et les corrections LOT10.9. Le worktree, l'index Git et la candidate LOT10.4 sont inchangés. Aucun fichier source n'a été édité, aucun fichier préexistant n'a été supprimé ou remplacé, aucun formulaire réel n'a été envoyé et aucune publication n'a été effectuée. Aucun `git add`, commit, push, merge ou stash n'a été exécuté.
