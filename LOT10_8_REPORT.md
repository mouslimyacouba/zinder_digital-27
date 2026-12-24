# LOT 10.8 — Inspection visuelle et audit final de la release candidate

## Périmètre et méthode

Inspection des huit captures LOT10.7 de la candidate `/workspaces/zinder_digital-27-LOT10_4_RC`, puis contrôles complémentaires dans Chromium Playwright depuis une copie locale servie sur `127.0.0.1:4173`. La candidate et ses sources n'ont pas été modifiées. Aucun formulaire n'a été soumis.

## 1. Captures examinées

Les huit captures PNG existantes ont toutes été ouvertes et examinées :

- `candidate-320x640.png`
- `candidate-375x812.png`
- `candidate-375x812-reduced-motion.png`
- `candidate-430x932.png`
- `candidate-768x1024.png`
- `candidate-1024x768.png`
- `candidate-1366x768.png`
- `candidate-1440x900.png`

### Observations visuelles

- Dans les zones rendues, l'identité bleu profond/orange est cohérente, la hiérarchie des titres est nette et les cartes services/tarifs sont distinguées. Le Pack Visibilité ressort sans masquer les deux autres tarifs.
- Aux formats mobiles, les éléments s'empilent sans chevauchement apparent; les boutons restent distincts et les textes sont lisibles à 320 px. La page est longue sur mobile, notamment parce que services, tarifs et réalisations sont empilés, mais aucune anomalie de mise en page n'a été observée.
- La capture AtelierPro reste identifiable; le texte de fonctionnalité, la mention Android et le lien de présentation sont présents. Les cartes de démonstration sont visuellement distinctes.
- Le formulaire et le footer sont visibles sur les captures complètes récentes; aucune superposition du bouton WhatsApp flottant sur le contenu n'a été observée.
- Les captures à mouvement normal présentent par endroits de grandes zones vides après les réalisations, contrairement au rendu à mouvement réduit. Le contrôle complémentaire montre que les 28 éléments `.reveal` s'affichent lorsqu'on les fait réellement entrer dans la zone observée. Le comportement interactif normal n'a donc pas été identifié comme défectueux; le script de capture pleine page du LOT10.7 n'avait pas fait défiler toutes les sections avant de capturer. C'est une limite des captures, pas un défaut confirmé de la candidate.

Pour vérifier le rendu complet après révélation, deux captures complémentaires ont été produites hors dépôt :

- `lot10-8-fully-revealed-320.png`
- `lot10-8-fully-revealed-1440.png`

Ces captures confirment que FAQ, présentation, contact, formulaire et footer sont présents après défilement. En mode `prefers-reduced-motion`, les éléments sont rendus visibles sans attendre l'animation; en mode normal, ils apparaissent au fil du défilement.

## 2. Contrôles complémentaires

### Chromium et comportement sans JavaScript

Résultats exécutés avec Chromium `161.0.8219.4` / Playwright `1.66.1` :

- Les 28 éléments de révélation sur 28 sont devenus visibles après défilement.
- Les 24 titres H1–H3 suivent une hiérarchie sans saut de niveau détecté.
- Au premier Tab, le lien d'évitement reçoit le focus avec un contour solide de 3 px et un halo visible.
- Sans JavaScript : les liens de navigation mobile et les éléments `.reveal` restent visibles; les cinq cartes de service restent présentes; les contrôles de filtre restent cachés (amélioration progressive); la validation native du formulaire reste activée.
- Des liens WhatsApp `https://wa.me/...` et un lien e-mail `mailto:mouslimyac@gmail.com` sont présents. Le numéro affiché ouvre WhatsApp; aucun lien `tel:` distinct n'a été trouvé. Les liens ont été inspectés, pas ouverts.
- Aucun formulaire réel n'a été envoyé.

### Firefox et WebKit

Firefox et WebKit ne sont pas installés dans le cache Playwright isolé. `playwright install --list` n'y répertorie que Chromium et ses composants. Ces moteurs n'ont donc pas été lancés; aucun navigateur ou paquet n'a été installé pendant ce lot.

### Contraste

Calculs WCAG 2.x pour quelques paires de couleurs solides effectivement utilisées (seuil AA pour texte courant : 4,5:1) :

| Texte et fond | Ratio | AA texte courant |
|---|---:|---|
| Texte blanc des boutons WhatsApp (`#FFFFFF` sur `#25D366`) | **1,98:1** | Non |
| Liens/numéros orange des cartes de service (`#D6870A` sur blanc) | **2,87:1** | Non |
| Texte bleu profond du bouton primaire (`#0F2A43` sur `#F59E0B`) | **6,83:1** | Oui |

**Problème confirmé — gravité importante, accessibilité :** le texte blanc sur le vert WhatsApp et les éléments texte orange sur les cartes blanches sont sous le seuil AA pour leur taille. Des personnes ayant une vision réduite ou une perception des couleurs différente peuvent les lire plus difficilement. Le calcul porte sur ces paires explicites; ce n'est pas un audit exhaustif de toutes les couleurs, états hover, fonds à motifs/transparence ou composants.

Correction à proposer dans un lot ultérieur, sans l'appliquer ici : ajuster le contraste du texte des CTA WhatsApp (par exemple texte bleu profond sur le vert, ou un vert de fond plus sombre compatible avec la charte) et assombrir la couleur orange des liens/numéros sur fonds clairs. Recalculer les contrastes et vérifier les états de focus/hover avant validation.

## 3. Problèmes, améliorations et limites

### Défaut visuel bloquant

Aucun défaut structurel ou chevauchement bloquant n'a été confirmé après inspection des captures complètes avec révélation des sections.

### Défauts non bloquants à traiter

1. **Contraste texte**, gravité importante, fichier concerné : `assets/css/style.css` (règles `.btn-wa`, `.card-link` et couleur `--orange-deep`). Voir les ratios et proposition ci-dessus.
2. **Captures pleine page incomplètes**, gravité faible et limitée au protocole d'inspection : certaines anciennes captures normales ne représentent pas les éléments déclenchés par IntersectionObserver qui n'ont pas été parcourus. Pour les prochains screenshots, faire défiler chaque élément `.reveal`, attendre sa classe `in`, puis capturer. Aucun changement de candidate n'est proposé pour ce point.
3. **Lien téléphone**, amélioration facultative : le numéro contacte via WhatsApp et n'a pas de destination `tel:`. Ajouter un appel téléphonique ne doit être envisagé que si c'est souhaité par le propriétaire.

Limites : inspection visuelle des captures statiques et de deux nouvelles captures Chromium headless; pas de test Firefox/WebKit, d'appareil physique, de lecteur d'écran, d'audit automatisé complet WCAG, ni de preview Vercel. Les nouvelles captures complémentaires sont hors dépôt dans `.../lot10-7-browser-env/`.

## 4. Décision

**Acceptable sous réserves.** La composition et les interactions visuelles sont cohérentes sur mobile et desktop, mais les contrastes du texte WhatsApp et des accents orange sur fonds clairs doivent être corrigés ou explicitement acceptés avant de considérer la candidate prête pour une publication publique. La présente décision ne constitue pas une autorisation de déploiement.

## 5. État Git final

État constaté après création de ce rapport :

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

Les changements staged/unstaged préexistants sont inchangés. Seul `LOT10_8_REPORT.md` a été ajouté dans le dépôt. Aucun `git add`, commit, push, merge, stash, déploiement ou envoi réel du formulaire n'a été effectué.
