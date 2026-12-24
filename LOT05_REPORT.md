# Zinder Digital V2 — Rapport LOT 05

## Résumé

Ajout de métadonnées SEO pour la page d'accueil, de données structurées limitées aux informations confirmées, et des fichiers d'exploration pour les moteurs de recherche. Les changements éditoriaux sont ciblés et n'altèrent pas les offres commerciales.

La page ne présente pas Zinder Digital comme une grande agence ni comme une société juridiquement constituée. Les données structurées identifient le site et Mouslim Yacouba comme développeur freelance; aucune adresse postale, heure d'ouverture, certification, note ou avis n'est inventé.

**Statut : contrôles statiques effectués; validation finale différée.** Aucun navigateur ni validateur HTML dédié n'est disponible ici, et le site n'a pas été déployé avec les nouveaux fichiers.

## Fichiers modifiés

- `index.html`
- `assets/css/style.css`

## Fichiers créés

- `robots.txt`
- `sitemap.xml`
- `LOT05_REPORT.md`

## Changements SEO

- Titre : `Zinder Digital | Services numériques à Zinder et au Niger`.
- Meta description de 148 caractères, adaptée à l'accueil et mentionnant développement web/mobile, création de sites et les publics concernés.
- Directive robots explicite : `index, follow, max-image-preview:large`.
- URL canonique : `https://zinder-digital-27.vercel.app/`.
- Balises Open Graph : type, langue, site, titre, description, URL et image.
- Balises Twitter Card de type `summary`.
- Déclaration de favicon PNG utilisant le logo existant.
- Langue HTML conservée en français (`lang="fr"`).
- H1 unique conservé. La hiérarchie du processus a été corrigée de H2 → H4 à H2 → H3, avec la règle CSS correspondante.
- Le texte À propos a reçu une phrase concise reflétant le positionnement fourni : services numériques, développement web/mobile, logiciels, usages d'IA et clientèle/zone de service.

### Expressions ciblées naturellement

- Services numériques à Zinder.
- Développement web au Niger.
- Création de sites web au Niger.
- Développement d'applications mobiles.
- Solutions numériques pour les entreprises.
- Accompagnement numérique à Zinder.

Ces notions sont intégrées au titre, à la description ou au texte de présentation; aucune meta keywords ni répétition artificielle n'a été ajoutée.

## Données structurées JSON-LD

Un graphe JSON-LD contient :

- `WebSite` pour le site public, sa langue et son éditeur (`publisher`).
- `Person` pour Mouslim Yacouba, avec son intitulé de développeur freelance, son email, son téléphone et ses domaines de connaissance.
- `Service` pour les services numériques et les zones desservies (Zinder et Niger).

Aucune adresse postale, donnée d'entreprise enregistrée, relation de partenariat, note ou avis n'est déclaré. Le JSON-LD a été analysé comme JSON valide; il n'a pas été soumis à un validateur Schema.org ou Google.

## Robots, sitemap et favicon

- `robots.txt` autorise l'exploration générale (`Allow: /`) et référence le sitemap à l'URL publique fournie.
- `sitemap.xml` est un XML valide qui ne contient que la page d'accueil publique.
- Le canonical et les URL sitemap utilisent le domaine indiqué par le propriétaire.
- Le favicon réutilise `assets/images/logo.png`; aucun logo nouveau n'a été créé.

## Images et ressources

- Logo existant : texte alternatif conservé, dimensions intrinsèques déclarées (312 × 320); pas de chargement différé car il est dans la navigation initiale.
- Capture réelle AtelierPro : texte alternatif descriptif conservé, dimensions déclarées (432 × 880), `loading="lazy"` et `decoding="async"` car elle est sous le premier écran.
- Aucun média utile supprimé ni image générique ajoutée.
- Les chemins CSS, JavaScript et images référencés localement ont été vérifiés présents.

## Conformité et contenus protégés

- Prix conservés : 25 000, 50 000 et 100 000 FCFA.
- Coordonnées conservées : `+227 82 19 99 29` et `mouslimyac@gmail.com`.
- Action Formspree conservée exactement : `https://formspree.io/f/mzebpvdr`.
- AtelierPro demeure décrit comme une application mobile de gestion d'atelier pour artisans, actuellement en développement; fonctionnalités et liens maintenus.
- Les trois projets de démonstration restent identifiés comme concepts.
- Aucun contenu de prix, de coordonnées, de formulaire ou de démonstration n'a été supprimé.
- Le pied de page conserve ses liens `#` provisoires de mentions légales et politique de confidentialité. Aucune page juridique n'a été créée.

### Informations nécessaires avant les pages de conformité

- Statut juridique exact de l'activité et mentions légales applicables.
- Identité de l'éditeur/publicateur et adresse à publier, si requise.
- Informations d'immatriculation uniquement si elles existent et sont applicables.
- Hébergeur et informations à afficher pour les mentions légales.
- Pour la politique de confidentialité : identité du responsable de traitement, finalités, base juridique, destinataires/sous-traitants (dont Formspree), conservation, droits et point de contact.
- Informations nécessaires pour décrire les transferts ou traitements éventuels hors Niger.

Aucun de ces éléments n'a été fabriqué. Les informations doivent être confirmées par le propriétaire avant rédaction des pages.

## Résultats des contrôles exécutés

- `node --check assets/js/main.js` : OK.
- `git diff --check` : OK.
- Parseur HTML standard Python exécuté : parsing effectué; un parseur de ce type ne remplace pas un validateur HTML5.
- H1 : un seul; niveaux utilisés : un H1, sept H2 et seize H3.
- Identifiants dupliqués : aucun détecté.
- Ancres internes cassées : aucune détectée.
- Chemins locaux CSS, JS, logo et capture : présents.
- Attributs d'images : alt, largeur et hauteur présents; capture sous le premier écran différée.
- JSON-LD : contenu extrait et analysé avec le parseur JSON; un graphe présent.
- Sitemap : analysé comme XML; une URL publique présente.
- `robots.txt` : inspection statique, règle d'autorisation générale présente.
- Titre et description : titre 57 caractères; description 148 caractères.
- Canonical : correspond exactement à la racine publique indiquée.
- Comparaison avec le commit Lot 04 : Formspree, numéro WhatsApp, email et prix inchangés.
- Concepts de démonstration : trois mentions conservées.
- Site public `https://zinder-digital-27.vercel.app/` : requête HEAD au moment du contrôle, HTTP 200. Cela ne vérifie pas le contenu local non déployé.

## Contrôles seulement inspectés statiquement

- Cohérence des règles CSS responsive existantes; aucune règle de grille/responsive n'a été changée. La règle de titre H3 du processus a été mise à jour pour suivre le changement de balise.
- Présence d'un seul canonical, des balises OG/Twitter et des chemins locaux.
- Relations sémantiques déclarées dans JSON-LD; la syntaxe JSON est validée, mais pas la compatibilité via un outil tiers.
- URL publique configurée pour canonical, sitemap et partage social, en accord avec l'URL indiquée dans le brief.

## Problèmes et limites

- Aucun navigateur graphique ou validateur HTML dédié n'est disponible dans cet environnement.
- Aucun contrôle visuel desktop/mobile n'a été effectué.
- Les balises Open Graph n'ont pas été vérifiées dans un aperçu de réseau social.
- Les nouveaux fichiers robots et sitemap ne sont pas publiquement testables tant que la branche n'est pas déployée.
- Le logo PNG est presque carré (312 × 320) et sert à la fois de favicon et d'image de partage; l'aperçu social final n'a pas été rendu visuellement.
- Les liens juridiques en `#` restent provisoires; les pages et leurs informations sont hors de ce livrable.
- Une requête HTTP 200 sur la racine publique ne signifie pas que les changements de cette branche y sont déployés.

## Tests non réalisés

- Validation HTML5 complète avec Nu HTML Checker ou équivalent.
- Validation Schema.org/Google Rich Results.
- Inspection de rendu mobile et ordinateur aux largeurs 360, 390, 768, 1366 et 1920 px.
- Vérification visuelle de l'aperçu Open Graph/Twitter.
- Vérification des URLs `robots.txt`, `sitemap.xml`, canonical et favicon sur un déploiement contenant ces fichiers.
- Tests de crawl ou d'indexation Google.
- Vérification juridique des mentions et de la politique de confidentialité.

## Recommandations avant validation

1. Confirmer l'identité légale et les informations de conformité à publier.
2. Déployer uniquement après autorisation, puis vérifier les URLs `robots.txt`, sitemap, favicon et canonical sur le domaine public.
3. Contrôler le rendu mobile/desktop et l'aperçu de partage social dans un navigateur.
4. Soumettre le sitemap à Google Search Console après mise en ligne.
5. Valider les données structurées avec un outil adapté avant de revendiquer leur interprétation par les moteurs.

## Livraison et Git

- Archive complète actualisée : `zinder_digital_lot05.zip`.
- Aucun commit, push, merge ou déploiement effectué.
- Aucun framework, dépendance, backend ou outil de paiement ajouté.
