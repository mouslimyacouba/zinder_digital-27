# LOT 10.7 — Environnement de test navigateur indépendant

## Résumé

Un environnement Playwright/Chromium indépendant a été préparé hors du dépôt et exécuté contre une copie locale de la candidate LOT10_4. Les 21 contrôles du navigateur ont réussi. Aucun fichier source ni fichier de la candidate n'a été modifié; aucune requête n'a été envoyée au service Formspree et aucun déploiement n'a été effectué.

## 1. État Git initial

Branche active : `feature/lot-04-conversion`, alignée avec `origin/feature/lot-04-conversion`.

État relevé au début de ce lot :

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Le changement staged préexistant est un hunk dans `index.html`, sur la note du formulaire. Il a été laissé intact. Les fichiers non suivis et les modifications unstaged préexistants ont également été préservés.

## 2. Versions et emplacement

- Node.js : `v24.22.2`
- npm : `11.19.1`
- Playwright : `1.66.1`
- Chromium Playwright : `161.0.8219.4` (build Playwright `1260`)
- Environnement indépendant : `/home/codespace/.copilot/session-state/064497b9-72cd-406e-8bd1-4d0e3d2405c2/files/lot10-7-browser-env`
- Copie locale testée : `.../lot10-7-browser-env/site`
- Runner : `.../lot10-7-browser-env/browser-tests.mjs`
- Résultats JSON : `.../lot10-7-browser-env/results.json`
- Captures : `.../lot10-7-browser-env/screenshots/`
- Serveur local de la copie : `http://127.0.0.1:4173`

Les outils et le navigateur ont été installés dans le dossier indépendant, sans modifier `package.json`, `package-lock.json` ni installer de dépendance dans le dépôt. La copie du site ne contient que les huit fichiers de la candidate.

## 3. Tests préparés et exécutés

Le runner a été syntaxiquement vérifié avec `node --check`, puis exécuté avec Chromium headless contre la copie locale. Résultat enregistré : **21 réussis, 0 échec**.

| Vérification | Résultat |
|---|---|
| Chargement HTTP, title, canonical, description et H1 unique | Réussi |
| Chargement CSS, JavaScript, logo, image AtelierPro, `robots.txt` et `sitemap.xml` | Réussi; les six ressources ont répondu HTTP 200 |
| Navigation desktop | Réussi |
| Lien d'évitement et focus clavier initial | Réussi |
| Menu mobile, `aria-expanded`, fermeture par Escape, retour du focus et fermeture via lien | Réussi |
| FAQ native avec interaction clavier et synchronisation de `aria-expanded` | Réussi |
| Recherche, filtre, critères combinés, état vide, URL, historique précédent et reset | Réussi |
| Validation formulaire, focus champ invalide, état de chargement, état occupé, réponse de succès synthétique et reset | Réussi |
| Bouton retour en haut | Réussi |
| Préférence `prefers-reduced-motion` | Réussi; pas de classe d'animation de révélation et contenu révélé |
| Mouvement normal | Réussi; `IntersectionObserver` active la révélation lors du défilement |
| Console JavaScript et exceptions non interceptées | Aucune erreur |
| Réponses locales HTTP en erreur | Aucune |
| Échecs réseau inattendus | Aucun |
| Débordement responsive | Aucun observé aux sept dimensions ci-dessous |

Dimensions testées :

- `320 × 640`
- `375 × 812`
- `430 × 932`
- `768 × 1024`
- `1024 × 768`
- `1366 × 768`
- `1440 × 900`

Pour chacune, la largeur du document correspondait à la largeur du viewport et aucun élément visible n'en dépassait les limites.

Le formulaire était protégé par une interception Playwright de toute requête vers `formspree.io`. Le POST de test a reçu une réponse HTTP 200 synthétique locale et a validé le parcours succès. **Aucune requête n'a atteint Formspree et aucune soumission réelle n'a eu lieu.** Le diagnostic Chromium a relevé `net::ERR_ABORTED` pour cette requête interceptée/interrompue; elle est identifiée dans les résultats comme le trafic Formspree intentionnel, pas comme un échec réseau inattendu.

La candidate ne contient pas de balisage `.rotate-word`; le test de mouvement normal vérifie donc l'animation de révélation présente et ne prétend pas valider une rotation de texte.

## 4. Captures et résultats

Huit captures PNG ont été créées hors du dépôt :

- `candidate-320x640.png`
- `candidate-375x812.png`
- `candidate-375x812-reduced-motion.png`
- `candidate-430x932.png`
- `candidate-768x1024.png`
- `candidate-1024x768.png`
- `candidate-1366x768.png`
- `candidate-1440x900.png`

Le fichier `results.json` contient le détail des 21 résultats, des sept mesures responsive, des diagnostics navigateur et de l'interception Formspree. Les captures n'ont pas fait l'objet d'une évaluation visuelle manuelle.

## 5. Intégrité et limites

- La copie de la candidate a été servie depuis son propre dossier; le dépôt source n'a pas été utilisé comme répertoire servi.
- Les sept fichiers non HTML — `.vercelignore`, les deux fichiers CSS/JS, les deux images et les deux fichiers SEO — ont été comparés à leurs homologues dans le worktree et étaient identiques.
- `index.html` diffère du fichier de worktree, comme attendu : la candidate conserve la version de `HEAD` et n'inclut pas le changement staged de la note formulaire.
- Le test ne valide ni Vercel, ni les paramètres du compte, ni une URL de prévisualisation ou de production.
- La validation porte sur Chromium seul, en mode headless; aucun autre moteur, appareil physique, lecteur d'écran, audit de contraste ou inspection visuelle manuelle n'a été effectué.
- Les contrôles réseau n'autorisent pas une soumission réelle; l'interception synthétique teste uniquement le parcours local du formulaire.
- Aucun fichier candidat n'a été modifié pour corriger le harnais. Le test initial du mot rotatif a été ajusté car cet élément n'existe pas dans le HTML de cette candidate; le runner ajusté a ensuite passé ses 21 contrôles.

## 6. État Git final

L'état final est identique à l'état initial, à l'exception de ce nouveau rapport, qui est non suivi :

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

Aucun changement staged ou unstaged préexistant n'a été touché. Aucun `git add`, commit, push, merge, stash, suppression, déploiement Vercel ou soumission réelle de formulaire n'a été effectué.
