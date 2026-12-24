# Zinder Digital V2 — LOT 06.1 : Audit général

## 1. État Git

Audit effectué sur la branche `feature/lot-04-conversion`, sans changement de branche. La branche suivait `origin/feature/lot-04-conversion` et était à jour au moment du contrôle.

Derniers commits :

```text
e996507  la correction de zinder digital V2 LO4
5c24ebc  Merge pull request #4 from mouslimyacouba/chore/lot-02-fonctionnel
871b7c7  feat: add AtelierPro preview and site link
f9961eb  Merge pull request #3 from mouslimyacouba/chore/lot-02-fonctionnel
090a00e  feat: lot 02b commercial content refresh
```

Le commit Lot 04 est présent. Aucun commit Lot 05 n'apparaît dans les cinq derniers commits; le contenu Lot 05 est présent dans les modifications locales et dans `zinder_digital_lot05.zip`.

### État observé avant création de ce rapport

- Changements staged : `index.html`, avec une modification du texte de délai de réponse du formulaire.
- Changements unstaged : `assets/css/style.css` et `index.html`, incluant les métadonnées/JSON-LD Lot 05 et les changements associés.
- Fichiers non suivis : `LOT05_REPORT.md`, `robots.txt`, `sitemap.xml`, `zinder_digital_lot05.zip`.
- L'index de travail (`index.html`) diffère donc à la fois de HEAD et de l'index staged (`MM`).
- `git diff --cached` a été lu séparément de `git diff`.
- Aucune modification, indexation, désindexation ou restauration de ces changements préexistants n'a été effectuée.

`git diff --stat` (changements unstaged suivis) indiquait `assets/css/style.css` et `index.html`; le diff staged portait uniquement sur `index.html`. Les nouveaux fichiers non suivis ne sont pas inclus dans ce résumé Git.

## 2. Fichiers examinés

- `index.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `robots.txt`
- `sitemap.xml`
- `assets/images/logo.png`
- `assets/images/atelierpro-commande.jpg`
- Rapports Lot 02, Lot 03, Lot 04 et Lot 05
- Archives Lot 03, Lot 04 et Lot 05
- Historique Git jusqu'au commit Lot 04

Aucun manifeste de dépendances, framework ou configuration de build n'a été trouvé dans les fichiers de projet inventoriés.

## 3. Tests exécutés et résultats

### Exécutés

- `node --check assets/js/main.js` : OK.
- `git diff --check` : OK.
- `git diff --cached --check` : OK.
- Parseur HTML standard Python : le document a été parcouru; il ne s'agit pas d'une validation de conformité HTML5.
- Structure de titres statique : un H1; niveaux rencontrés H1, H2 et H3.
- Identifiants dupliqués : aucun détecté.
- Ancres internes vers des IDs : aucune cassée détectée.
- Relations label/champs : tous les `label for` relevés correspondent à un ID.
- Chemins locaux CSS, JavaScript et images : présents.
- Attributs images : alt et dimensions présentes; capture AtelierPro avec `loading="lazy"` et `decoding="async"`.
- JSON-LD extrait et analysé avec `json.loads` : JSON valide; types trouvés `WebSite`, `Person`, `Service`.
- Sitemap analysé avec `xml.etree.ElementTree` : XML valide, une URL, la racine publique.
- CSS analysé avec la bibliothèque Python installée `tinycss2` : 253 règles; aucune erreur de parsing détectée.
- Accolades CSS : équilibrées.
- Seuils responsive repérés : 920 px, 760 px et 560 px.
- Archive Lot 05 : `unzip -t` sans erreur.
- Contrôle des offres et coordonnées dans le HTML courant : 25 000, 50 000 et 100 000 FCFA; téléphone `+227 82 19 99 29`; email `mouslimyac@gmail.com`; action Formspree exacte.
- Cartes de démonstration : trois mentions « Concept de démonstration » présentes.
- Formulaire : action `https://formspree.io/f/mzebpvdr`, méthode POST et champs présents. Aucun envoi réel effectué.
- Requêtes HEAD externes, sans données de formulaire :
  - accueil de production : HTTP 200;
  - image logo de production : HTTP 200;
  - site de présentation AtelierPro : HTTP 200;
  - lien WhatsApp : HTTP 200;
  - feuille CSS Google Fonts : HTTP 200.
- Requêtes HEAD sur le domaine de production :
  - `/robots.txt` : HTTP 404;
  - `/sitemap.xml` : HTTP 404.
- HTML servi actuellement à l'accueil de production : le titre est encore `Zinder Digital — Sites web et solutions numériques au Niger`, différent du titre SEO présent dans le travail local.

### Outils indisponibles

- Aucun navigateur graphique, Chromium, Chrome ou Firefox détecté.
- Playwright, Puppeteer et jsdom non disponibles.
- Aucun validateur HTML5 dédié (`tidy`, html5lib ou lxml) disponible.
- Aucun validateur Schema.org/Google Rich Results utilisé.

En conséquence, aucun test de rendu ou d'interaction navigateur n'est revendiqué.

## 4. Problèmes détectés, classés par gravité

### P1 — Aucun blocage critique détecté

Aucun arrêt JavaScript, chemin d'image local manquant ou erreur de syntaxe CSS/JavaScript n'a été détecté par les contrôles exécutés.

### P2 — Important

1. **Production non alignée sur les ressources SEO locales.** Le domaine public renvoie 404 pour `/robots.txt` et `/sitemap.xml`. Les fichiers existent dans le répertoire courant mais sont non suivis/non déployés; le contenu public sert encore l'ancien titre. L'absence de robots.txt n'interdit pas à elle seule l'indexation, mais le sitemap déclaré localement n'est pas disponible en production.
2. **Liens juridiques non fonctionnels.** « Mentions légales » et « Politique de confidentialité » ont toujours `href="#"`; aucune page cible n'est disponible.
3. **Validation du téléphone trop permissive.** La vérification JavaScript actuelle demande seulement une longueur minimale et peut accepter des lettres ou une chaîne sans numéro exploitable.
4. **Perte de validation native en cas d'échec JavaScript.** Le formulaire porte `novalidate`. En outre, `main.js` instancie `IntersectionObserver` sans garde; si cette API n'existe pas, l'exception survient avant l'installation du gestionnaire de formulaire. Dans ce cas, le navigateur n'assure pas sa validation native avant une soumission directe.
5. **Risque de navigation clavier après fermeture du menu.** Escape ferme le menu, mais le code ne remet pas explicitement le focus sur le bouton burger. À confirmer avec un navigateur et un lecteur d'écran.

### P3 — À vérifier / amélioration faible

1. **Risque de compression du menu desktop près du breakpoint.** La navigation reste en ligne jusqu'à 920 px puis passe au burger; l'espace disponible juste au-dessus du seuil peut être insuffisant. Aucun débordement n'est affirmé sans mesure navigateur.
2. **Débordement horizontal masqué.** `body { overflow-x: hidden; }` peut cacher un élément trop large au lieu de rendre son origine visible.
3. **Landmark principal absent.** Le contenu n'est pas regroupé dans un élément `<main>` et aucun lien d'évitement vers le contenu principal n'a été repéré.
4. **Aperçu de partage non vérifié.** L'image Open Graph est le logo PNG de 312 × 320 px; les métadonnées sont présentes, mais leur rendu sur les plateformes sociales n'a pas été testé.
5. **Performance de l'image du logo.** Le PNG pèse environ 132 KiB et est chargé dans la navigation initiale. Il est conservé comme logo/favicon; son optimisation n'a pas été testée visuellement.

## 5. Contrôles fonctionnels statiques

- Offres présentes avec les prix attendus : Présence digitale (25 000 FCFA), Visibilité locale (50 000 FCFA), Pack Visibilité (100 000 FCFA).
- Liens WhatsApp : les liens commerciaux utilisent le numéro `22782199929`; les contextes général, Présence digitale, visibilité locale, Pack et AtelierPro sont présents.
- Coordonnées : WhatsApp `+227 82 19 99 29`, email `mouslimyac@gmail.com`, localisation affichée Zinder, Niger.
- Formulaire : action Formspree inchangée; pas de requête POST effectuée.
- AtelierPro : capture réelle locale, application mobile de gestion d'atelier pour artisans, statut en cours de développement, fonctions et liens de présentation présents.
- Concepts : les trois exemples restent identifiés comme concepts de démonstration.
- Liens de navigation internes : cibles trouvées.
- Pied de page : les deux liens juridiques sont provisoires (`#`).

## 6. Points à vérifier manuellement

- Ouvrir la page aux largeurs 360, 390, 768, 921, 1024, 1366 et 1920 px; contrôler le menu, les cartes, le texte et l'absence de débordement.
- Tester clavier seul : tabulation, ordre de focus, Escape et retour de focus au burger; tester aussi un lecteur d'écran.
- Tester le formulaire uniquement en environnement de test autorisé; ne pas soumettre vers le Formspree réel sans autorisation.
- Vérifier l'aperçu Open Graph/Twitter sur les plateformes visées.
- Après déploiement autorisé, tester les URLs publiques `/robots.txt`, `/sitemap.xml`, canonical, favicon et le contenu du titre/meta sur la version réellement en ligne.
- Valider le graphe avec Schema.org Validator ou Google Rich Results Test.
- Confirmer les informations nécessaires aux pages juridiques et de confidentialité avant de remplacer les liens `#`.

## 7. Corrections recommandées pour le LOT 06.2

1. D'abord convenir de la gestion des modifications déjà staged et unstaged; ne pas écraser le changement staged du texte de réponse.
2. Rendre `robots.txt` et `sitemap.xml` traçables dans Git puis vérifier leur publication lors d'un déploiement autorisé.
3. Conserver une validation native de secours (ne poser `novalidate` qu'après initialisation réussie) et protéger l'initialisation d'`IntersectionObserver`.
4. Ajouter une validation de téléphone qui tolère les formats usuels internationaux mais refuse les entrées alphabétiques non téléphoniques.
5. Tester/corriger la navigation à proximité du breakpoint desktop et fournir un focus retour explicite lors de la fermeture du menu.
6. Résoudre les liens juridiques seulement après réception des informations vérifiées; ne pas créer de statut, d'adresse ou d'information de collecte par supposition.
7. Ajouter `<main>` et un lien d'évitement si confirmé dans le périmètre d'accessibilité.
8. Ne pas modifier les prix, coordonnées, l'action Formspree, l'identité visuelle ou le contenu validé AtelierPro lors des corrections.

## Conclusion

Les contrôles statiques de syntaxe et de références disponibles passent, mais l'audit révèle un écart réel de production pour le titre, `robots.txt` et `sitemap.xml`, ainsi que des risques fonctionnels/accessibilité à tester. Les résultats visuels et la validation HTML/Schema.org complète restent non réalisés. Ce rapport constitue un audit préalable; aucune correction n'a été faite. En attente de validation avant toute intervention Lot 06.2.
