# LOT 10.10 — Audit final de cohérence avant preview

## 1. État Git initial et final

Branche : `feature/lot-04-conversion`  
HEAD : `e9965077b52f76071ab96dd676d96620d030809e` (`la correction de zinder digital V2 LO4`), sans divergence signalée avec `origin/feature/lot-04-conversion`.

L'état initial correspond à celui documenté au Lot 10.9 :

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

Le seul diff staged reste le changement de note dans `index.html` (1 insertion, 1 suppression). Son empreinte est toujours `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`, identique à celle du Lot 10.9.

Après création du présent rapport, l'état final est le même, avec uniquement `?? LOT10_10_REPORT.md` ajouté. Les diffs staged et unstaged n'ont pas été modifiés. État observé à la fin :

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
?? LOT10_6_REPORT.md
?? LOT10_7_REPORT.md
?? LOT10_8_REPORT.md
?? LOT10_9_REPORT.md
?? LOT10_10_REPORT.md
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

`git diff --check` et `git diff --cached --check` passent. Aucun changement de l'index Git n'a été fait.

## 2. Changements depuis la candidate LOT 10.4 RC

La candidate reste inchangée et contient exactement les huit fichiers attendus, sans répertoire `.git`.

Comparaison directe des sources de la candidate et du worktree :

- `assets/css/style.css` : différence limitée aux corrections du Lot 10.9. La source ajoute `--orange-readable: #A15A00`, utilise cette couleur pour les textes orange sur fonds clairs et les états hover/active des CTA, met le texte et l'icône WhatsApp en bleu profond, et conserve l'orange de marque sur la section foncée. Le bouton primaire au repos conserve sa palette.
- `assets/js/main.js` : identique octet pour octet.
- `index.html` : la seule différence avec le worktree est le hunk staged préexistant de la note du formulaire. La candidate garde « Je réponds généralement dans les 24 heures, du lundi au samedi. » ; le worktree affiche « Je réponds généralement dans les 24 heures. ». Le hunk staged demeure inchangé et n'a pas été ajouté ou retiré pendant cet audit.
- `.vercelignore`, `robots.txt`, `sitemap.xml`, le logo et l'image AtelierPro : identiques entre candidate et worktree.

La candidate conserve le hash CSS `db92fbc981279b5c14ea56154a4a5c6cd25cce2adf1b458ffda57aacbcb959dc`, soit le CSS antérieur aux corrections de contraste du Lot 10.9. Elle ne contient donc pas ces corrections et ne doit pas servir de preview si l'objectif est de valider la version corrigée. Une nouvelle copie isolée serait nécessaire, après décision explicite sur la note staged. Elle n'a pas été créée dans ce lot.

## 3. Tests fonctionnels et techniques

- `node --check assets/js/main.js` : réussi.
- `node --test` : **39 réussis, 0 échec**.
- Playwright avec Chromium `161.0.8219.4`, sur une copie de test extérieure au dépôt dont les fichiers HTML/CSS/JS correspondent exactement au worktree :
  - menu mobile, attributs ARIA, fermeture Escape et retour de focus : réussi ;
  - fermeture par lien et affichage desktop : réussi ;
  - FAQ native activable au clavier et état développé synchronisé : réussi ;
  - recherche, filtres combinés, URL, état vide et réinitialisation : réussi ;
  - destinations des liens e-mail et WhatsApp : réussies ;
  - formulaire testé localement avec interception de Formspree : réussi ; une requête a été interceptée et annulée, **aucun envoi réel** ;
  - bouton retour en haut : réussi ;
  - `prefers-reduced-motion` : contenu visible, animation reveal non activée ;
  - erreurs JavaScript non interceptées : **0** ; ressources locales en échec : **0**.
- L'outil Playwright de contraste du Lot 10.9 a été relancé : **15 contrôles réussis**, zéro requête Formspree.
- `robots.txt`, `sitemap.xml`, `.vercelignore` et les huit fichiers de la candidate sont présents. Les références locales HTML sont résolues, les IDs HTML ne sont pas dupliqués, le JSON-LD parse (`WebSite`, `Person`, `Service`) et le sitemap est un XML valide.
- Hiérarchie de titres : un seul `h1`, suivi de niveaux `h2` et `h3` sans saut relevé.

Un premier essai du test navigateur FAQ a vérifié l'attribut ARIA avant la fin de l'événement natif `toggle`. L'attente du changement asynchrone a été ajoutée au test lancé, sans aucune modification de source ; les contrôles FAQ ont alors réussi.

## 4. Résultats responsive et inspection visuelle

Captures pleine page réalisées dans l'environnement externe :

```text
lot10-10-320x640.png
lot10-10-375x812.png
lot10-10-430x932.png
lot10-10-768x1024.png
lot10-10-1024x768.png
lot10-10-1366x768.png
lot10-10-1440x900.png
```

Les sept captures ont été examinées. Les sections services, offres, AtelierPro, concepts, méthode, FAQ, formulaire et footer restent visibles et ordonnées ; pas de chevauchement ni débordement horizontal constaté. Le bouton WhatsApp a un texte et une icône bleu profond. Les cartes de prix gardent leur distinction et le Pack Visibilité reste mis en avant.

| Dimensions | `scrollWidth` document/body | Résultat |
|---|---:|---|
| 320 × 640 | 320 / 320 px | Aucun débordement |
| 375 × 812 | 375 / 375 px | Aucun débordement |
| 430 × 932 | 430 / 430 px | Aucun débordement |
| 768 × 1024 | 768 / 768 px | Aucun débordement |
| 1024 × 768 | 1024 / 1024 px | Aucun débordement |
| 1366 × 768 | 1366 / 1366 px | Aucun débordement |
| 1440 × 900 | 1440 / 1440 px | Aucun débordement |

Observation mineure à 1024 px : le texte indicatif du champ de recherche de projets est tronqué par la largeur de sa colonne, mais son libellé reste visible, le champ fonctionne et la grille ne déborde pas. Ce point n'empêche pas la preview.

## 5. Contrôles WCAG ciblés

Les couleurs calculées depuis les styles rendus dans Chromium donnent :

| Élément / état | Contraste | Seuil et résultat |
|---|---:|---|
| CTA WhatsApp normal, bleu profond sur vert `#25D366` | **7,39:1** | Texte courant 4,5:1 — conforme |
| CTA WhatsApp hover/active, bleu profond sur `#1FB855` | **5,62:1** | Texte courant — conforme |
| Liens/numéros orange `#A15A00` sur blanc | **5,28:1** | Texte courant — conforme |
| Orange lisible sur gris clair `#EEF2F6` | **4,69:1** | Texte courant — conforme |
| Texte blanc sur fond de CTA hover `#A15A00` | **5,28:1** | Texte courant — conforme |
| CTA primaire normal, bleu profond sur orange `#F59E0B` | **6,83:1** | Conforme et inchangé |
| Accent orange dans la section foncée, deux extrémités du dégradé | **6,83:1** et **5,85:1** | Texte courant — conforme |
| Indicateur plus/moins de FAQ sur blanc | **5,28:1** | Conforme |

Les états hover et active des CTA et liens ont été mesurés. Un indicateur de focus clavier visible a été vérifié : contour solide bleu profond de 3 px, avec halo blanc. Les comportements clavier de menu et FAQ passent. Ces contrôles ciblés ne constituent pas une certification WCAG exhaustive ; la navigation assistive complète et tous les contrastes de tous les éléments ne sont pas audités ici.

## 6. Candidate, fichiers de publication et inconnues Vercel

- La candidate LOT10.4 possède les huit fichiers requis et les ressources visuelles, SEO et `.vercelignore` concordent avec le worktree.
- `robots.txt` autorise l'exploration et indique le sitemap sur `https://zinder-digital-27.vercel.app/`. Le sitemap contient la page d'accueil et est valide.
- Le canonical et les URLs SEO utilisent `https://zinder-digital-27.vercel.app/`; aucun domaine personnalisé n'a été inventé.
- `.vercelignore` contient des motifs pour `.vscode/`, `backup/`, `tests/`, `LOT09_SCREENSHOTS/`, les rapports/audits Lot et `*.zip`. Cela ne supprime pas les fichiers, ne traite pas les anciens déploiements et ne prouve pas l'exclusion effective dans un paquet Vercel.
- La CLI Vercel n'est pas disponible dans cet environnement. Aucun `vercel.json` ni répertoire `.vercel` n'a été trouvé dans le dépôt. La configuration du projet et le dashboard ne sont pas vérifiés : branche de preview/production, racine, paramètres de build, alias, application réelle de `.vercelignore` et anciens déploiements restent inconnus.
- `.vercelignore`, `robots.txt` et `sitemap.xml` sont toujours non suivis par Git. Une future révision destinée à Vercel ne les contiendra pas tant qu'ils ne seront pas intégrés selon un processus autorisé.

Aucun aperçu Vercel ni publication n'a été lancé.

## 7. Risques, limites et décision

Le code du worktree a passé les tests fonctionnels, responsive et les contrôles de contraste ciblés. Cependant, la candidate LOT10.4 est antérieure aux corrections de contraste, et le texte de note qu'elle contient diffère du worktree en raison du hunk staged préexistant. La candidate existante n'est donc pas la bonne entrée pour une preview de la version corrigée.

Avant une preview contrôlée :

1. Le propriétaire doit choisir la note du formulaire (texte actuel de `HEAD` ou texte staged).
2. Il faut préparer une **nouvelle copie isolée**, incluant les corrections LOT10.9 et la note choisie, sans modifier la candidate LOT10.4 ni altérer le worktree.
3. Le propriétaire doit confirmer les paramètres et l'autorisation de preview dans Vercel.
4. Les fichiers SEO non suivis doivent être intégrés à la révision autorisée qui servira à cette preview.

**Décision : prête sous réserves.** Le worktree est techniquement cohérent pour préparer une nouvelle candidate de preview, mais la candidate LOT10.4 actuelle ne doit pas être prévisualisée comme version corrigée. L'autorisation Vercel et la décision sur la note restent en attente.

Aucun `git add`, commit, push, merge, stash, modification de configuration Vercel, déploiement, publication, soumission réelle du formulaire ou modification de candidate n'a été effectué. Les changements staged et unstaged préexistants sont préservés.
