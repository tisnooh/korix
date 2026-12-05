# Quatre sites de démonstration — 5 décembre 2026

## Sites publiés

| Site | Adresse | Pages et interactions |
| --- | --- | --- |
| Aurora | https://korix-pi.vercel.app/demo/aurora | Accueil, carte, maison, réservation simulée |
| Dentala | https://korix-pi.vercel.app/demo/dentala | Accueil, soins, cabinet, demande de rendez-vous simulée |
| Nocturne | https://korix-pi.vercel.app/demo/nocturne | Accueil, biens avec filtres et détails, agence, demande de contact simulée |
| Aurora Luminance | https://korix-pi.vercel.app/demo/aurora-luminance | Accueil, soins filtrables, institut, réservation avec créneaux simulés |

Les quatre noms sont repris du portfolio existant. Chaque site a sa navigation, son identité, son icône et ses métadonnées. Le portfolio ouvre directement les démos ; les fiches de concept les relient également. Un lien permet de revenir à KORIX.

Les établissements, biens, prestations, horaires et prix sont fictifs et signalés comme tels. Les formulaires ne transmettent rien, ne stockent aucune donnée et ne créent aucun rendez-vous. Aucune inscription médicale, commande ou transaction réelle n'est proposée.

Les pages sont en `noindex, follow` et ne figurent pas dans le sitemap. Les photographies Unsplash sont hébergées localement ; les sources sont recensées dans `demo-image-sources.json`. Ce sont des images d'illustration, pas des photos de vrais clients KORIX.

## Intégration et confidentialité

- La présentation KORIX est isolée des démos par `SiteChrome` ; les autres pages gardent leur navigation habituelle.
- En quittant KORIX, le chargement éventuel de PostHog est annulé et la capture est arrêtée. Un retour avec consentement accepté réactive la mesure. Ce comportement dispose d'un test de régression.
- Les commandes du carrousel attendent l'initialisation d'Embla avant de devenir actives.
- Aucune dépendance ajoutée. Pas de nouveau domaine ni de nouvel hébergement.

## Vérification

- Lint sans avertissement ; 12 tests unitaires validés.
- 60 scénarios navigateur vérifiés au total : première suite à 58/60 ; contrôle d'images mobile validé lors d'une relance ; navigation et carrousel validés sur les deux profils après correction de l'initialisation. Aucun passage intégral de 60/60 après cette dernière correction n'est revendiqué.
- 16 tests supplémentaires sur le site public, tous validés : pages, liens, métadonnées, isolation des marques et formulaires simulés, sur Chromium ordinateur et émulation mobile.
- Les images des quatre accueils sont décodées correctement ; absence de débordement horizontal contrôlée à 320, 390, 768, 1024 et 1440 px. Captures ordinateur et mobile inspectées.
- 19 photographies publiques vérifiées par SHA-256 contre les fichiers locaux ; route inconnue en 404 ; démos absentes du sitemap.
- Build de production avec TypeScript validé par Vercel : `dpl_5b6eKCoXzEc5xxHGpkWkERQSSs9w`, publié sur `korix-pi.vercel.app`.
- Le contrôle stylistique strict du guide design-taste-frontend n'est pas validé. Ses constats et les limites de son modèle de page sont conservés dans `demo-design-audit.json` ; aucun résultat `GATE: PASS` n'est revendiqué. La revue visuelle et les tests fonctionnels ci-dessus constituent les validations effectuées.

## Test réel du formulaire KORIX

Un seul message de test technique a été envoyé depuis le formulaire public le 5 décembre 2026 à 11 h 53, heure de Paris. FormSubmit a répondu HTTP 200 avec `success: "true"`, puis la confirmation s'est affichée dans KORIX. Cela prouve l'acceptation par le prestataire, pas la réception finale dans `korixagency@gmail.com`. Cette boîte n'est pas accessible par la connexion Gmail disponible ; la confirmation du propriétaire reste attendue.

Les informations légales de l'activité restent pour la fin, conformément à la demande du propriétaire.
