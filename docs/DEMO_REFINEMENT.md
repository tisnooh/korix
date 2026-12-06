# Reprise éditoriale et graphique

Plan du 5 décembre 2026, avant les modifications : périmètre limité aux quatre démos, sans changer routes, filtres, formulaires simulés, mentions fictives et liens KORIX.

Comportements conservés : tests navigateur existants des quatre formulaires sur la version publique. Trois passent au premier essai ; celui de beauté est validé par relance après une fermeture du contexte navigateur. La nouvelle apparence sera contrôlée avec les mêmes tests.

Passes prévues :

1. Supprimer les slogans abstraits, pré-titres répétés et numéros décoratifs.
2. Préciser les contenus à partir de la carte, des soins et des annonces fictifs déjà présents, sans inventer des avis ou références.
3. Distinguer les quatre compositions et les fontes : Fraunces pour le restaurant, Manrope pour le cabinet, Bodoni Moda pour l'immobilier, Cormorant Garamond pour l'institut.
4. Retirer les masques arrondis et badges décoratifs repris d'une démo à l'autre ; conserver couleurs et fonctionnalités.
5. Vérifier les pages réelles, les formulaires, les polices et les largeurs mobiles, puis publier.

Skills : Impeccable, parcours de finition (`polish`, `craft-floor`), appliqué à l'implémentation et aux captures existantes. Aucune mise à jour du skill ni installation de hooks. La revue de qualité est distincte des passes d'écriture.

## Aperçus cohérents — 6 décembre 2026

Les quatre anciens visuels du portfolio sont remplacés par des captures directes des pages d'accueil retravaillées, à 1440 × 900. Aucun mockup inventé ou image de site différent n'est utilisé. Les polices et images sont chargées avant la prise de vue ; les fontes réellement actives sont enregistrées dans `demo-preview-sources.json`.

Le script `frontend/scripts/capture-demo-previews.mjs` permet de refaire ces captures et met à jour les références du portfolio. Les noms de fichiers contiennent l'empreinte de l'image pour éviter de conserver un ancien aperçu en cache.

Contrôle public : les quatre fichiers sont servis en HTTP 200, identiques aux captures locales par SHA-256, et référencés sur l'accueil KORIX, la liste des réalisations et chaque fiche de projet.

La compilation, TypeScript, le lint et les 12 tests unitaires sont validés. La détection mécanique Impeccable n'a remonté aucun constat sur le périmètre analysé ; ce contrôle ne constitue pas une garantie esthétique. Les captures des quatre sites ont été revues visuellement. Les formulaires, filtres, liens et mentions de démonstration sont conservés.

Publication : `dpl_Bffgw2mtHJ4RqKCoCt9AErEVJBAj`, sur `korix-pi.vercel.app`.
