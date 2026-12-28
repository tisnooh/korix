# Portfolio KORIX · dix projets fictifs à essayer

## Point de départ

Branche de travail `codex/portfolio-dix`, créée depuis `codex/korix-studio-refonte` au commit `81e1b4c0289abd57fe09ad473c699e80b1cce706`. L’audit a relié la version publique au déploiement Vercel `dpl_G1s4moi5B19CAdKeyPxqZazuUVby`. Les autres branches trouvées étaient `main` (d95f539), `codex/korix-digital-craft` (8041133) et `codex/audit-corrections` (c46c5af).

[Quatre accueils avant intervention](portfolio-evidence/audit.png) · [Planche ordinateur](portfolio-evidence/sites0.png) · [Planche mobile](portfolio-evidence/sites1.png)

Les quatre premiers exemples couvraient la restauration, le dentaire, l’immobilier et la beauté. Le bandeau de démonstration, l’en-tête clair, les titres et les premières images donnaient une impression de famille. La carte, les formulaires locaux et les filtres immobiliers valaient la peine d’être conservés. Le parcours d’achat, le lancement d’un produit et la comparaison d’une refonte étaient absents. L’institut Aurora Luminance reste accessible à son ancienne adresse `/demo/aurora-luminance` et garde sa fiche. Il est hors des dix projets affichés.

## Parcours à essayer

Depuis `/realisations`, le filtre par prestation sélectionne trois vitrines, trois boutiques, deux lancements ou deux refontes. Les liens **Visiter le site** et **Voir le concept** distinguent la démonstration de la fiche. Chaque page de service propose les projets correspondants. Le carrousel de l’accueil utilise la même sélection.

| Site et adresse après /demo/ | Fiche après /realisations/ | Identité et scénario de contrôle |
|---|---|---|
| Aurora · `aurora` | `restaurant-aurora` | Restaurant de saison. Passer du déjeuner au dîner, feuilleter la carte et la galerie, retrouver le service choisi à la réservation. |
| Dentala · `dentala` | `clinique-dentala` | Accueil illustré vert sauge. Consulter l’équipe fictive, les soins, les questions et le plan, choisir un rendez-vous. |
| Nocturne · `nocturne` | `immobilier-nocturne` | Édition photographique sur fond charbon. Filtrer cinq biens fictifs, ouvrir les détails, changer d’image et demander une visite. |
| Pistonelle · `pistonelle` | `pistonelle` | Catalogue automobile indépendant. Vérifier la vue cotée, le véhicule et la recherche, ouvrir une pièce et passer une commande test. |
| Trame Vive · `tramevive` | `tramevive` | Campagne textile en rose et aubergine. Choisir la collection, consulter les mesures et contrôler couleur, taille et total dans le panier. |
| Brume d’Or · `brumeor` | `brumeor` | Flacons dessinés en SVG. Parcourir les accords et les recommandations, comparer les contenances et commander. |
| Pliheure · `pliheure` | `pliheure` | Typographie d’imprimerie et affiches manipulables. Déplacer un travail, vérifier les horaires, réinitialiser et essayer une formule fictive. |
| Veltrek · `veltrek` | `veltrek` | Raquette originale de padel. La suivre au défilement, étudier le cadre, changer de coloris et simuler une précommande. |
| Pierre Ligne · `pierreligne` | `pierreligne` | Du site d’artisan au dessin de façade. Parcourir les chantiers et configurer un projet par métier, zone et surface. |
| Anse Brune · `ansebrune` | `ansebrune` | De la brochure hôtelière à la photographie immersive. Comparer les chambres, vérifier capacité, dates et montant fictif. |

Les versions initiales des refontes sont navigables à `/demo/pierreligne/avant` et `/demo/ansebrune/avant`. Les fiches permettent de comparer les captures et d’ouvrir l’une ou l’autre version. Le scénario de départ reste fictif.

## Périmètre et ressources

- Les registres sont dans [projects.ts](src/lib/projects.ts) et [demos.ts](src/lib/demos.ts). Le routage isole les démos, leurs favicons et le balisage noindex. Les composants de comparaison et de filtrage sont [CompareProject](src/components/CompareProject.tsx) et [ProjectIndex](src/components/ProjectIndex.tsx).
- Les paniers restent en mémoire. Les sept formulaires de simulation utilisent [SimulationForm](src/components/demos/SimulationForm.tsx) pour neutraliser la soumission native avant et après hydratation. Les commandes, disponibilités et demandes n’ont aucun effet externe. Les formulaires KORIX existants restent distincts.
- Les symboles SVG se trouvent dans [public/assets/demos](public/assets/demos). Les quatre sites précédents gardent leurs noms. Les noms des nouveaux concepts servent à la démonstration. La disponibilité juridique des marques n’est pas établie.
- Les rendus du plat de midi, de l’accueil de Dentala et de l’extension bois sous le pin sont des images générées pour ces démonstrations. Les images Unsplash de la photothèque des vitrines portent l’identifiant du fichier source (`https://images.unsplash.com/photo-…`, sans extension WebP). [Licence](https://unsplash.com/license). Les vignettes de Nocturne sont des versions réencodées de 980 px de largeur au maximum.
- Les choix et les sources sont détaillés pour [les trois boutiques](src/components/demos/shops/README.md), [les deux lancements](src/components/demos/launch/README.md) et [les deux refontes](src/components/demos/refontes/README.md). Les captures de présentation viennent du navigateur, y compris les versions initiales des deux refontes.
- Compétences consultées pendant la conception et la vérification — Uncodixfy, UI UX Pro Max, Frontend Design, ECC Accessibility, Imagegen, Code Review et Verification Before Completion. Les interactions s’appuient sur les styles locaux, SVG, Web Animations, React et Next.js. Les contrôles utilisent Playwright. Aucune nouvelle dépendance du site, aucun changement de base de données, de secret ou de configuration de production.

## Revue artistique indépendante

Les colonnes reprennent les dix critères du brief, chacun sur dix. Les totaux sont des appréciations internes. Pour les animations, la revue a comparé [les cinq premiers projets](portfolio-evidence/frames0.png) et [les cinq suivants](portfolio-evidence/frames1.png) à 0 %, 28 % et 99 % de leur durée. [Durées observées](portfolio-evidence/timing.json). Les animations du navigateur ont été mises en pause pour l’échantillonnage. Ces repères renseignent sur la composition et l’utilité des mouvements, sans mesurer la régularité des images sur un appareil physique.

| Projet | Marque | Originalité | Direction | Typo | Visuels | Composition | Animation | Fonctions | Usage | Adaptation | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Aurora | 8 | 7 | 9 | 8 | 9 | 8 | 7 | 8 | 8 | 9 | 81 |
| Dentala | 9 | 9 | 9 | 7 | 9 | 8 | 6 | 8 | 9 | 8 | 82 |
| Nocturne | 8 | 7 | 8 | 8 | 9 | 8 | 8 | 9 | 8 | 8 | 81 |
| Pistonelle | 8 | 8 | 8 | 8 | 8 | 8 | 9 | 9 | 9 | 8 | 83 |
| Trame Vive | 9 | 9 | 9 | 9 | 8 | 9 | 7 | 9 | 9 | 9 | 87 |
| Brume d’Or | 9 | 8 | 9 | 9 | 8 | 8 | 8 | 9 | 9 | 8 | 85 |
| Pliheure | 9 | 9 | 9 | 8 | 9 | 9 | 9 | 9 | 9 | 8 | 88 |
| Veltrek | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | 81 |
| Pierre Ligne | 8 | 8 | 8 | 8 | 8 | 8 | 9 | 9 | 8 | 8 | 82 |
| Anse Brune | 8 | 7 | 8 | 8 | 8 | 8 | 7 | 9 | 9 | 8 | 80 |

La cible de 90/100 et le minimum de 8 par critère restent des conditions de validation artistique. Aucune des dix propositions ne passe le seuil global. La branche est à examiner en brouillon. Une compilation ou un test d’interaction ne suffit pas à valider ces critères.

| Projet | Constat et limite |
|---|---|
| Aurora | Le plat correspond au menu, le service choisi suit le visiteur. Le titre disparaît au premier instant du fondu et la composition reste classique. |
| Dentala | L’accueil illustré et l’accroche donnent une personnalité au cabinet. La typographie et l’apparition du texte sont plus conventionnelles. |
| Nocturne | La photo s’éclaire avec le titre. L’architecture et les détails des biens portent le projet, dont la grille reste familière. |
| Pistonelle | La [vue cotée](portfolio-evidence/pistonelle.png) relie le dessin au choix de pièce. La commande mériterait plus de présence sur grand écran. |
| Trame Vive | Le triptyque photo, le titre et la couleur signent la campagne. L’effet d’encrage reste surtout typographique. |
| Brume d’Or | La lumière du verre suit la fragrance choisie. Le travail de matière serait à approfondir sur les vues de détail. |
| Pliheure | Le [planning mobile](portfolio-evidence/pliheure.png) conserve les horaires et les actions lorsqu’un travail change de place. L’échange de positions de 320 ms explique l’interaction. |
| Veltrek | La raquette et le modèle occupent des zones distinctes. La vue de profil et les coloris restent à éprouver sur téléphone réel. |
| Pierre Ligne | Le trait de façade et le dévoilement du chantier rendent la transformation concrète. Les images d’ouverture diffèrent entre les deux versions, à garder en tête lors de la comparaison. |
| Anse Brune | Le bandeau de réservation ressort mieux sur le toit assombri. Le mouvement de quatre secondes reste discret et l’en-tête est classique pour un hôtel. |

## Vérifications et limites

- `npm run check` sur la version révisée a exécuté ESLint avec zéro avertissement autorisé, 12 tests unitaires Vitest et le build de Next.js 16.5.1 avec TypeScript. Les trois ont réussi. L’environnement signale aussi des avertissements de compatibilité future du chargeur Vite et de Node.
- Un premier passage général de Playwright a donné 101 succès, trois tests ignorés et deux échecs. Le test de formulaire sans JavaScript utilisait un prédicat inadapté au fieldset. Il vérifie désormais l’état inerte, le fieldset désactivé et l’absence de commande active. Les deux tests ont réussi à la reprise. La suite générale n’a pas été entièrement rejouée après toutes les retouches.
- Dernière série ciblée sur les cinq fichiers du portfolio. 75 succès sur 76 au premier passage. Pour Aurora sur ordinateur, Playwright a signalé `Unexpected end of JSON input` pendant l’attente réseau avant saisie. Aucune cause applicative confirmée. Après déplacement des fichiers temporaires sur un disque disposant de place, six reprises du parcours ont réussi, trois par profil. Le test vérifie les champs obligatoires, la confirmation et l’absence de requête POST. Le mobile est simulé sous Chromium, pas testé sur un iPhone physique.
- Les contrôles des dix démos et des deux versions initiales ont couvert 360, 390, 430, 768, 1024, 1440 et 1920 px. [Mesures de cadrage et d’animations](portfolio-evidence/motion.json). Les contrôles n’ont pas trouvé de cible interne manquante ou de titre, commande et lien de navigation hors cadre. Le contrôle automatique [axe-core](portfolio-evidence/axe.json) à 390 px ne signale aucune violation des règles testées WCAG 2.0 et 2.1 A/AA sur quinze vues. Ceci ne certifie pas l’accessibilité de tous les états.
- [Chargement des 12 pages](portfolio-evidence/metrics.json). Les chiffres proviennent du serveur local en mode production, une navigation par page et deux cadrages dans un même contexte. Les Kio additionnent les tailles de transfert des ressources, hors document principal. Les variantes allégées des vignettes de Nocturne ont ramené la mesure de 1 904 à 873 Kio. Le premier chargement d’Aurora a varié de 635 à 1 805 ms. Ces données ne mesurent ni les Core Web Vitals en production ni un réseau mobile réel.
- Les profils de largeur, les paniers et variantes, les contrôles clavier, les filtres par prestation, les refontes, les réservations, le planning et les confirmations fictives sont couverts par [les tests du dépôt](tests). Les contrôles prévus ne déclenchent ni paiement ni envoi réel.

### Reproduire localement

Depuis `frontend/`, lancer `npm run check`, puis `npm run start -- --hostname 127.0.0.1 --port 3100`. Dans un deuxième terminal, utiliser un Chromium Playwright installé ou définir `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` vers un exécutable compatible.

```sh
npm run test:e2e -- --workers=1 --timeout=80000 tests/portfolio.spec.ts tests/launch.spec.ts tests/demos.spec.ts tests/shops.spec.ts tests/refontes.spec.ts
node scripts/capture-portfolio.mjs
```

La commande de capture produit les douze WebP de présentation et la recherche immobilière dans `public/assets/previews`. Les planches et les mobiles sont enregistrés dans `test-results/portfolio` ou le dossier indiqué par `KORIX_CAPTURE_DIR`. Le serveur local doit utiliser le port indiqué par `KORIX_TEST_PORT`, fixé par défaut à 3100.

Après la vérification des démos, une ancienne image d’Aurora persistait dans la page Réalisations. Next a refusé la première solution à paramètres d’URL pendant la génération statique. Les WebP portent désormais une empreinte de leur contenu dans le nom de fichier, sans modification de la configuration de cache. Le manifeste [previews.json](src/lib/previews.json) est mis à jour avec les captures. La même routine actualise aussi la recherche immobilière de l’accueil et les deux états des refontes. Relancer le build après avoir actualisé les images.

## Parcours approfondis · décembre 2026

Les dix fiches KORIX proposent un lien vers la partie à essayer dans chaque démo.

| Démo | Parcours ajouté ou étoffé |
|---|---|
| Pistonelle | Tri et caractéristiques par pièce, comparaison de deux références, contrôle du garage depuis la fiche. Une pièce incompatible ne peut pas être ajoutée depuis la fiche. |
| Trame Vive | Guide mesuré, application de la taille conseillée, détails de matière et de coupe, suggestion d’une silhouette complémentaire. |
| Brume d’Or | Six parfums à explorer et coffret de trois échantillons avec composition conservée dans le panier. |
| Pierre Ligne | Même chantier dans les deux galeries, y compris via un lien direct. Sur la refonte, les paramètres de l’ouvrage choisi préremplissent le devis. |
| Anse Brune | Chambres, capacité et tarifs comparables. Sur la refonte, choisir un hébergement conserve les dates saisies et le récapitulatif indique le prix complet. |
| Aurora | Estimation par couvert et passage du service choisi au formulaire de réservation. |
| Dentala | Trois étapes illustrées de première visite et motif présélectionné dans le formulaire. |
| Nocturne | Fiches enrichies. Le bien choisi est repris dans la demande de visite. |
| Pliheure | Insertion d’un tirage urgent, choix de l’ordre de passage et recalcul des délais de retrait. |
| Veltrek | Balayage sur écran tactile, commandes explicites par vue, légendes et fiche de dimensions. |

Les parcours de démonstration utilisent des données fictives. Les premières notes artistiques ci-dessus portent sur le lot initial et ne mesurent pas cette itération.

## Finition mobile

- Aurora ouvre sur l’assiette et imprime le détail du couvert dans l’estimation. Dentala relie le texte et l’illustration de chaque étape. Nocturne relie les cadrages aux fiches de biens.
- Pistonelle transforme son catalogue en registre lisible au pouce. Trame Vive recadre ses photos et met en scène le changement de coloris. Brume d’Or rapproche les commandes et garde la composition du coffret avant l’ajout au panier.
- Pliheure présente les travaux en lignes sur téléphone et anime leur changement de place. Veltrek regroupe le choix du cadrage et du coloris avec le visuel.
- Pierre Ligne synchronise la photo, la surface et les données de chantier. Anse Brune garde la photo, la capacité et le tarif de la chambre à côté du formulaire.
- Les saisies à 16 px sur petit écran limitent les changements de zoom au focus. Les vues des démos et des parcours sont contrôlées dans un navigateur. Les captures de présentation sont versionnées selon leur contenu.
