# LOT 10.6 — Revue finale avant prévisualisation contrôlée

Revue de la candidate `/workspaces/zinder_digital-27-LOT10_4_RC`. Aucun fichier source, fichier candidat ou changement staged/unstaged n'a été modifié. Seul ce rapport est créé dans le dépôt.

## 1. Modifications incluses, bénéfices, risques et tests

Les tests cités sont ceux de la suite simulée existante (`node --test`). Ils vérifient surtout le JavaScript et des assertions HTML/CSS; ils ne remplacent pas un navigateur réel.

### `assets/css/style.css`

| Changement | Bénéfice attendu | Risque | Couverture |
|---|---|---|---|
| `.reveal` visible par défaut; l'animation n'est activée qu'après initialisation réussie d'`IntersectionObserver`; règles adaptées à `prefers-reduced-motion` | Le contenu reste visible si JavaScript ou l'observer est indisponible et les animations sont réduites si demandé | Rendu animé non vérifié visuellement; possible différence de transition | Tests `reveal content is visible by default...`, `reduced motion skips...`, `observer initialization failure...` |
| Style du titre d'étape changé de `h4` à `h3` | Suit la hiérarchie des titres HTML mise à jour | Échelle visuelle/hierarchie à revoir dans un navigateur | Pas de test visuel; le test de landmarks ne vérifie pas l'apparence |
| Styles des contrôles de projets, des boutons actifs/focus, des compteurs et états vides | Rend la recherche et les filtres présentables, tactiles et lisibles | Alignement, wrapping et débordement à vérifier aux viewports étroits | Les comportements sont testés; le CSS/rendu ne l'est pas |
| Étiquette de contact élargie de 100 à 108 px, focus de formulaire plus visible | Réduit le risque de collision des libellés et renforce l'indication de focus | Le changement de largeur peut faire varier l'espace des valeurs, surtout sur petit écran | Aucun test visuel |
| Styles footer appliqués aux `<span>` et couleur de marque éclaircie | Harmonise les libellés légaux non cliquables et améliore le contraste attendu | Résultat exact de contraste non mesuré dans un navigateur | Pas de test de contraste |
| Ajout du style du bouton retour en haut | Fournit une cible visible cohérente avec l'interface | Positionnement/chevauchement avec le bouton WhatsApp non observé visuellement | Test simulé vérifie l'état/interaction, pas le placement |
| Menu mobile progressivement amélioré : liens visibles sans initialisation JS; masqués seulement après ajout de la classe d'initialisation | Préserve la navigation sans JavaScript tout en permettant le menu compact | Dépend du bon ordre d'exécution JS/CSS et d'un rendu réel | Tests `mobile links remain visible without JavaScript...`, navigation mobile/desktop |
| Focus global et lien d'évitement visibles; grille Hero contrainte à `minmax(0,1fr)`; grille des filtres empilée sous 760 px | Améliore focus clavier et limite certains débordements de grille | Le `body{overflow-x:hidden}` peut masquer un débordement au lieu de le corriger; rendu responsive non confirmé | Test structurel du lien d'évitement; pas de test visuel |
| À 360 px de largeur et 700 px de hauteur au plus, le bouton flottant WhatsApp est masqué | Évite l'encombrement sur très petits écrans | Le raccourci de contact disparaît à 320×640; le lien Contact reste dans la page | Aucun test spécifique de cette règle |

### `assets/js/main.js`

| Changement | Bénéfice attendu | Risque | Résultat des tests |
|---|---|---|---|
| Escape ferme le menu et replace le focus sur le bouton; classe de menu ajoutée après installation des handlers | Comportement clavier et amélioration progressive cohérents | Le focus réel et les transitions ne sont pas validés dans un navigateur | Tests de menu mobile, Escape, lien et navigation desktop réussis |
| Animation de révélation avec repli si `IntersectionObserver` manque/échoue et si `prefers-reduced-motion` est actif | Contenu accessible même sans animation; respecte la préférence de mouvement | Erreur d'initialisation journalisée dans la console si l'observer échoue, mais contenu révélé | Tests de repli, d'échec et de mouvement réduit réussis |
| Ajout de `aria-controls`/`aria-expanded` aux questions FAQ natives | Expose l'état ouvert aux technologies d'assistance sans remplacer `<details>` | Synchronisation réelle avec lecteurs d'écran non testée | Test simulé FAQ/état ARIA réussi |
| Recherche, filtre par catégorie, normalisation des accents, état vide, compteur et synchronisation URL/historique | Permet recherche/filtres combinés, liens partageables et retour navigateur | Les interactions réelles et l'historique du navigateur doivent être essayés en preview | Tests lot 07/08 de recherche, intersection, compteur, reset, `popstate`, paramètres inconnus réussis |
| Vérification du téléphone normalisé et limité à 7–15 chiffres; `form.noValidate` activé après initialisation JS | Validation métier plus stricte tout en conservant la validation native sans JS | Nouvelles contraintes téléphoniques peuvent rejeter des formats non prévus; vérifier avec l'utilisateur si nécessaire | Tests téléphone, formulaire et fallback natif réussis |
| Bouton retour en haut affiché après scroll et scroll réduit en mode motion réduit | Accès rapide au début de page avec respect de la préférence de mouvement | Scroll réel non testé sur navigateur | Test simulé de visibilité et reduced-motion réussi |

Les tests de formulaire utilisent un `fetch` simulé pour succès, erreur HTTP, erreur réseau et double soumission. Aucune requête Formspree réelle n'a été envoyée.

### `index.html`

| Changement inclus dans la candidate | Bénéfice attendu | Risque/point à valider | Résultat des tests |
|---|---|---|---|
| Title/description, canonical, Open Graph, Twitter Cards, JSON-LD et favicon | Métadonnées SEO/social et données structurées locales complètes | Le domaine `zinder-digital-27.vercel.app` doit être confirmé dans Vercel avant publication | Test d'invariants SEO passe; JSON-LD parse; pas de validation externe Schema/Lighthouse |
| Lien d'évitement, landmark `<main>`, dimensions du logo et de l'image AtelierPro | Navigation clavier/landmarks et réservation d'espace image améliorées | Le rendu visuel n'a pas été testé | Test lien d'évitement/main réussi; références locales résolues |
| Étapes de méthode en titres `h3` plutôt que `h4` | Hiérarchie de titres plus cohérente | À vérifier avec la hiérarchie complète en lecteur d'écran | Pas de test spécifique de niveau de titres |
| Ajout des contrôles de recherche/filtres/compteur et catégories aux cartes | Rend la fonctionnalité de filtre du Lot 08 disponible et progressive | Les contrôles sont cachés jusqu'à initialisation; vérifier le rendu navigateur | Tests de contrôles initialement masqués et d'initialisation réussis |
| AtelierPro identifié comme application en cours de développement; image avec dimensions, lazy loading et decoding | Évite de la présenter comme projet terminé; améliore le chargement de l'image | Le libellé doit rester à jour selon le propriétaire | Assertions de contenu/références SEO passent |
| Ajout d'un paragraphe À propos décrivant les services, dont les usages IA | Décrit le positionnement de l'activité | Le propriétaire doit confirmer l'exactitude de cette promesse de service | Aucun test ne valide la véracité commerciale du texte |
| `novalidate` supprimé du formulaire; JS l'applique après initialisation; note, coordonnées et action Formspree présentes | Validation native disponible avant initialisation JavaScript | Le texte de la note a une version staged différente; aucune soumission réelle testée | Tests simulés de validation/envoi passent; aucun POST réel |
| Liens légaux placeholders remplacés par du texte et bouton retour en haut ajouté | Supprime les destinations `#` factices et complète le contrôle de navigation | Les pages légales ne sont toujours pas fournies; le bouton doit être vérifié visuellement | Test structurel du bouton; pas de test navigateur |

## 2. Décision non résolue : note du formulaire

- Texte de `HEAD` et de la candidate : **« Je réponds généralement dans les 24 heures, du lundi au samedi. »**
- Texte du changement staged préexistant : **« Je réponds généralement dans les 24 heures. »**
- La candidate exclut volontairement le hunk staged et conserve le texte de `HEAD`. Le premier précise les jours de disponibilité; le second ne donne pas cette précision. Aucun choix n'est fait dans ce rapport. Le propriétaire doit confirmer le libellé avant la révision de prévisualisation.

`robots.txt`, `sitemap.xml` et `.vercelignore` sont des fichiers non suivis dans le dépôt source. La candidate les inclut, mais une future publication Git doit les intégrer à une révision autorisée. `.vercelignore` n'a pas été testé avec la CLI Vercel, ne retire pas les fichiers d'un déploiement existant et ne prouve pas l'inaccessibilité des URL directes d'anciens déploiements.

## 3. Possibilités de prévisualisation

### Faits vérifiés localement

- La commande `vercel` n'est pas installée; aucun token n'a été recherché ni affiché.
- Aucun `vercel.json`, `.vercel/project.json` ou `package.json` n'est présent dans le dépôt source.
- Aucun navigateur Chromium/Chrome/Firefox ni paquet Playwright/Puppeteer n'a été trouvé.
- La candidate est un dossier isolé sans `.git`; elle n'est pas une branche ou un commit Vercel.

### À confirmer dans Vercel

La branche de production, le dépôt lié, la racine, la commande de build, le répertoire de sortie, les alias/domaines, la protection des previews et la prise en compte de `.vercelignore` ne sont pas connus. Le host présent dans les métadonnées n'est pas, à lui seul, une preuve du domaine ou de l'alias de production configuré.

Aucun aperçu, déploiement, changement de paramètre ou changement d'alias n'a été effectué.

## 4. Protocole à exécuter sur l'URL de prévisualisation

Après autorisation explicite, vérifier que l'URL est une preview et que le domaine/alias de production n'a pas été attribué ou modifié.

1. **Accueil et SEO** : GET `/`, vérifier title, description, canonical, Open Graph/Twitter et JSON-LD de la réponse réellement servie.
2. **Ressources** : GET CSS, JavaScript, logo, image AtelierPro; statut 200, type MIME et absence d'erreurs réseau.
3. **Navigation** : desktop et mobile, ouverture/fermeture, sélection de lien, Escape, retour du focus, tabulation.
4. **Projets** : recherche instantanée, recherche+catégorie, état vide, compteur, reset, query string, actualisation, précédent/suivant.
5. **FAQ** : ouverture/fermeture natives au clic et clavier, état accessible.
6. **Formulaire sans envoi réel** : tester les champs avec une interception/route locale qui bloque la requête Formspree; vérifier validation, état occupé et messages sans envoyer le POST. Ne pas cliquer Envoyer avec le réseau réel actif.
7. **Responsive** : 320×640, 375×812, 430×932, 768×1024, 1024×768, 1366×768 et 1440×900; vérifier menu, overflow, grilles, formulaire et boutons.
8. **Console/réseau** : erreurs JavaScript, erreurs de chargement, exceptions et ressources tierces. Ne pas compter les tests Node comme test console navigateur.
9. **SEO statique** : `/robots.txt` et `/sitemap.xml` accessibles, XML valide et URLs au domaine confirmé.
10. **Artefacts** : essayer les routes de sauvegarde, archives, rapports et tests précédemment connues; elles doivent être absentes ou protégées. Tester aussi les URL directes historiques une fois fournies.
11. **Production inchangée** : comparer avant/après l'URL et l'alias de production dans Vercel et tester la page de production. Une preview ne doit pas déplacer l'alias principal.

## 5. Résultats, régressions et conclusion

- `node --check` sur le JavaScript de la candidate : réussi.
- `node --test` : 39 réussis, 0 échec. La suite lit ses fixtures depuis le dépôt source; `assets/js/main.js` et CSS sont byte-à-byte identiques à la candidate, tandis que le HTML ne diffère que par le hunk staged décrit plus haut.
- Contrôles statiques : ressources locales présentes, aucun ID ou fragment cassé, 11 liens `target="_blank"` avec `rel="noopener"`, JSON-LD et sitemap valides.
- Régression fonctionnelle détectée par les tests : aucune.
- Régression visuelle, console réelle, réseau navigateur et interaction clavier réelle : non évalués, faute de navigateur.

**Conclusion : Préparation sous réserves.** La candidate est prête pour une revue de prévisualisation après confirmation du texte staged et approbation des changements inclus. L'accès à la CLI/configuration Vercel et les vérifications navigateur restent requis avant de qualifier la preview de validée; aucune autorisation de déploiement n'est implicite.

## 6. État Git final

État exact :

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

Le seul nouvel élément dans le dépôt est ce rapport non suivi. Le hunk staged a conservé l'empreinte `b49dd2fb41bf6e51facacdeb574f612d02a9f7ca20da652717210c6799b0d368`; les modifications unstaged sont inchangées.

### Prochaines décisions du propriétaire

1. Confirmer le texte de la note formulaire : version HEAD ou version staged.
2. Approuver le contenu unstaged inclus dans la candidate, notamment le texte commercial ajouté.
3. Confirmer la branche cible, l'alias de production et le mécanisme de prévisualisation auprès de Vercel.
4. Autoriser ou non une preview isolée après que les contrôles Vercel/browser pourront être exécutés.

Aucun `git add`, commit, push, merge, stash, déploiement, soumission réelle ou changement de configuration n'a été effectué.
