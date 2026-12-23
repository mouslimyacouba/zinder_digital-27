# Zinder Digital V2 — Rapport LOT 04

## Statut

Lot 04 réalisé sur la dernière version Lot 03, dans une branche dédiée.

- Branche : `feature/lot-04-conversion`
- Branche précédente : `main`
- Aucun commit, push, merge ou déploiement effectué.
- Aucun envoi réel vers Formspree effectué.

## Fichiers modifiés

- `index.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `LOT04_REPORT.md`

## Formulaire de contact

### Améliorations réalisées

- Conservation de l'action exacte : `https://formspree.io/f/mzebpvdr`.
- Conservation des champs existants : nom, téléphone, email optionnel et message.
- Ajout de `novalidate` pour centraliser les validations dans JavaScript.
- Vérification du nom, du téléphone, de l'email lorsqu'il est renseigné et du contenu du message.
- Validation du message avec un minimum de 10 caractères.
- Association des messages d'erreur aux champs avec `aria-describedby`.
- Mise à jour de `aria-invalid` sur les champs invalides.
- Focus automatique sur le premier champ invalide.
- Conservation de `role="status"` et `aria-live="polite"`.
- Prévention des soumissions multiples par verrouillage de `form.dataset.submitting`.
- Désactivation temporaire du bouton pendant la requête.
- Indication « Envoi en cours... » pendant l'envoi.
- Réponse positive : « Votre message a bien été envoyé. Nous vous répondrons dès que possible. »
- Réponse négative : « Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement sur WhatsApp. »
- Réactivation du bouton dans le bloc `finally`.
- Réinitialisation des champs uniquement après une réponse HTTP positive.
- Effacement des erreurs après succès.

### Comportement conservé

- Les coordonnées ont été conservées.
- Les champs existants n'ont pas été remplacés ni supprimés.
- Aucun nouveau formulaire n'a été créé.
- L'action POST Formspree n'a pas été modifiée.

## WhatsApp Business

Tous les liens contextuels utilisent le numéro `+227 82 19 99 29`.

Messages préremplis ajoutés ou normalisés :

- Général : « Bonjour Zinder Digital, je souhaite obtenir des informations sur vos services numériques. »
- Présence digitale : « Bonjour Zinder Digital, je suis intéressé par votre offre Présence digitale. Je souhaiterais obtenir plus d'informations. »
- Visibilité locale : « Bonjour Zinder Digital, je souhaite améliorer la visibilité de mon activité sur Internet. Pouvez-vous me renseigner ? »
- Pack Visibilité : « Bonjour Zinder Digital, je suis intéressé par le Pack Visibilité. Je souhaiterais discuter de mon projet et obtenir un devis. »
- AtelierPro : « Bonjour, je souhaite obtenir des informations sur l'application AtelierPro et connaître les modalités pour obtenir l'APK. »

Le JavaScript encode les messages avec `encodeURIComponent` et met à jour les liens portant `data-wa`. Les URLs HTML de secours sont également encodées.

## Optimisation des CTA

- Les CTA d'accueil orientent vers les services, les offres ou WhatsApp général.
- Les cartes de services conduisent vers le formulaire ou vers WhatsApp selon leur contexte.
- Les trois offres demandent un devis via WhatsApp avec un message spécifique.
- AtelierPro conserve son lien actuel vers le site de présentation.
- Un second lien WhatsApp contextuel permet de demander les modalités de l'APK.
- Les concepts de démonstration restent des concepts et dirigent vers le formulaire.
- Le bouton flottant utilise le message WhatsApp général.
- Les liens de navigation internes ont été conservés.

Les liens « Mentions légales » et « Politique de confidentialité » restent provisoires sous `#`, conformément au périmètre exclu du Lot 04.

## Parcours client

Le parcours a été renforcé :

1. Découverte via l'accueil.
2. Consultation des services.
3. Découverte des trois offres.
4. Choix d'une prestation via WhatsApp ou contact.
5. Explication du besoin dans le formulaire.
6. Demande directe ou demande de devis.

Aucune fenêtre intrusive, pop-up ou fonctionnalité complexe n'a été ajoutée.

## Tests réalisés

### Syntaxe et contrôles statiques

- `node --check assets/js/main.js` : OK.
- Vérification des ancres internes : aucune ancre interne cassée détectée.
- Vérification des ressources locales : CSS, JS, logo et capture AtelierPro présents.
- Action du formulaire confirmée : `https://formspree.io/f/mzebpvdr`.
- Aucun lien WhatsApp utilisant un autre numéro détecté.
- Ancrage des erreurs aux champs vérifié.
- États de chargement, succès, erreur et réactivation présents dans le JavaScript.
- Gardes `prefers-reduced-motion` présentes dans CSS et JavaScript.

### Encodage WhatsApp

Les cinq messages ont été encodés avec `encodeURIComponent`, puis décodés avec `decodeURIComponent`.

Résultat : les cinq messages sont reproduits exactement après décodage.

### Simulation JavaScript du formulaire

Simulation exécutée sur le JavaScript réel avec un DOM minimal et des réponses réseau simulées, sans requête externe :

- Champs obligatoires vides : OK.
- Email incorrect : OK.
- Message trop court : OK.
- Réponse HTTP simulée positive : OK.
- Réponse HTTP simulée négative : OK.
- Erreur réseau simulée : OK.
- Réactivation du bouton : OK dans les cas positif et négatif simulés.
- Réinitialisation après succès : OK dans la simulation.

La prévention de la double soumission a été vérifiée par inspection du verrou `dataset.submitting === 'true'`, mais elle n'a pas été exécutée en navigateur.

### Menu mobile

Inspection statique conservée :

- `aria-expanded`, `aria-controls` et `aria-label` présents.
- Fermeture avec Escape.
- Fermeture après clic sur un lien mobile.
- Fermeture au passage au-dessus de 920 px.
- Menu limité en hauteur avec défilement vertical.

## Vérifications réseau limitées

- WhatsApp : HTTP 200 lors d'une vérification précédente.
- AtelierPro : HTTP 200 lors d'une vérification précédente.
- Formspree : aucune soumission réelle effectuée.

## Résultats des vérifications complémentaires

- Prix conservés : 25 000 FCFA, 50 000 FCFA et 100 000 FCFA.
- Coordonnées conservées : Mouslim Yacouba, +227 82 19 99 29, mouslimyac@gmail.com, Zinder.
- Action Formspree conservée exactement.
- Capture AtelierPro conservée.
- Concepts de démonstration non transformés en références clients.

## Problèmes corrigés

- Absence de validation JavaScript visible et explicite du formulaire.
- Absence de prévention des soumissions multiples.
- Absence de message de chargement contrôlé.
- Absence de gestion complète des réponses négatives et réseau.
- Réinitialisation potentiellement non limitée au seul succès.
- Liens WhatsApp sans messages contextuels cohérents sur plusieurs CTA.
- Absence de lien WhatsApp AtelierPro contextualisé.

## Éléments non testés

- Envoi réel à Formspree.
- Réception effective des messages.
- Rendu graphique réel.
- Test des dimensions 360 px, 390 px, 768 px, 1366 px et 1920 px dans un navigateur.
- Manipulation réelle du menu mobile.
- Double soumission dans un navigateur réel.
- Retour du focus après fermeture du menu.
- Contraste calculé des nouveaux états d'erreur.
- Lecteur d'écran réel.

## Confirmation

- Coordonnées conservées : oui.
- Prix conservés : oui.
- URL Formspree conservée : oui.
- Champs existants conservés : oui.
- Logo et capture réels conservés : oui.
- Aucun commit, push, merge ou déploiement effectué : oui.
