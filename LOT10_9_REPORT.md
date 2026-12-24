# LOT 10.9 — Rapport de correction ciblée des contrastes WCAG

## 1. Problèmes initiaux

Les contrôles du Lot 10.8 avaient relevé :

- Texte blanc sur le vert WhatsApp `#25D366` : **1,98:1**, inférieur au seuil WCAG AA de 4,5:1 pour du texte courant.
- Orange `#D6870A` sur fond blanc : **2,87:1**, également inférieur à 4,5:1.
- Le bouton primaire par défaut, texte `#0F2A43` sur fond `#F59E0B`, était à **6,83:1** et devait rester inchangé.

## 2. Fichiers concernés

- Source modifiée pour ce lot : `assets/css/style.css`.
- Ce rapport est le seul nouveau fichier de dépôt créé pour ce lot.
- Aucun HTML ni JavaScript n'a été modifié pour ce lot.
- Les différences CSS, JavaScript et HTML préexistantes, ainsi que le changement déjà staged de `index.html`, ont été préservés.

Le jeton `--orange-readable: #A15A00` est appliqué aux textes orange placés sur des surfaces claires : liens et numéros de services, repères textuels, marqueurs, note de méthode, indicateurs FAQ et textes de l'offre mise en avant. Les fonds orange des boutons au repos ne sont pas modifiés. Le bouton WhatsApp et son icône utilisent maintenant le bleu profond `#0F2A43` sur le vert. Les états hover/active des CTA orange utilisent `#A15A00` avec du texte blanc. L'orange de marque `#F59E0B` reste utilisé dans la section sombre de l'offre, où son contraste a été mesuré aux deux extrémités du dégradé.

## 3. Couleurs et ratios mesurés

| État / usage | Avant | Après | Résultat |
|---|---|---|---|
| Bouton WhatsApp au repos | `#FFFFFF` sur `#25D366` — **1,98:1** | `#0F2A43` sur `#25D366` — **7,39:1** | Conforme |
| Bouton WhatsApp hover/active | `#FFFFFF` sur `#1FB855` — **2,61:1** | `#0F2A43` sur `#1FB855` — **5,62:1** | Conforme |
| Texte orange sur blanc | `#D6870A` sur `#FFFFFF` — **2,87:1** | `#A15A00` sur `#FFFFFF` — **5,28:1** | Conforme |
| Lien de service hover/active | `#F59E0B` sur `#FFFFFF` — **2,15:1** | `#A15A00` sur `#FFFFFF` — **5,28:1** | Conforme |
| CTA orange hover/active | `#FFFFFF` sur `#D6870A` — **2,87:1** | `#FFFFFF` sur `#A15A00` — **5,28:1** | Conforme |
| Texte orange sur gris clair | — | `#A15A00` sur `#EEF2F6` — **4,69:1** | Conforme |
| Bouton primaire au repos | `#0F2A43` sur `#F59E0B` — **6,83:1** | `#0F2A43` sur `#F59E0B` — **6,83:1** | Inchangé, conforme |
| Accent orange dans la section sombre | — | `#F59E0B` sur les deux arrêts du dégradé — **6,83:1** et **5,85:1** | Conforme |
| Indicateur FAQ sur blanc | — | `#A15A00` sur `#FFFFFF` — **5,28:1** | Conforme |

Les ratios ont été calculés à partir des couleurs réellement rendues par Chromium. Pour le texte courant, le seuil vérifié est 4,5:1. L'indicateur FAQ atteint également 4,5:1.

## 4. Tests exécutés

- `node --check assets/js/main.js` : réussi.
- `node --test` : **39 réussis, 0 échec**.
- Suite Playwright/Chromium locale : **15 contrôles réussis**, incluant les couleurs et états normaux/hover/active, le bouton primaire par défaut, l'indicateur FAQ, l'indicateur de focus et les largeurs responsive.
- Largeurs testées sans débordement horizontal : **320, 375, 430, 768, 1024, 1366 et 1440 px**.
- Le focus clavier conserve un contour bleu profond de 3 px avec halo blanc.
- Requêtes Formspree interceptées : **0**. Aucune soumission réelle n'a été envoyée.
- `git diff --check` et `git diff --cached --check` : réussis.

La suite navigateur et ses captures sont restées dans l'environnement de test extérieur au dépôt. Le candidat du Lot 10.4 n'a pas été modifié ; son fichier CSS conserve le SHA-256 `db92fbc981279b5c14ea56154a4a5c6cd25cce2adf1b458ffda57aacbcb959dc`.

## 5. Limites

La vérification navigateur a été réalisée avec Chromium, pas avec Firefox ou WebKit. Les ratios documentés couvrent les couleurs et états explicitement listés ; ils ne constituent pas une certification complète de conformité WCAG de tout le site. La section tarifaire à dégradé a été évaluée à ses deux arrêts mesurés. Aucun déploiement ni test sur Vercel n'a été effectué.

## 6. État Git avant / après

Branche constatée : `feature/lot-04-conversion`, alignée avec `origin/feature/lot-04-conversion`.

État initial avant les changements de ce lot :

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
?? LOT10_REPORT.md
?? robots.txt
?? sitemap.xml
?? tests/
?? zinder_digital_lot05.zip
```

État après le lot et la création de ce rapport : identique, avec uniquement `?? LOT10_9_REPORT.md` ajouté. Le diff staged préexistant reste limité à `index.html` (1 insertion, 1 suppression) et son empreinte SHA-256 reste `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`. Les contrôles finaux `git diff --check` et `git diff --cached --check` ne signalent aucune erreur.

## 7. Conclusion

**Correction satisfaisante.** Les deux cas de contraste ciblés dépassent maintenant le seuil WCAG AA pour le texte courant dans les états testés. Le contraste du bouton primaire au repos reste à 6,83:1.

Aucun `git add`, commit, push, merge, stash, déploiement Vercel, envoi de formulaire ou changement du candidat n'a été effectué. Aucun fichier préexistant n'a été supprimé ou remplacé.
