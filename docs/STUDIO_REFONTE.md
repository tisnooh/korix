# KORIX · Refonte de la vitrine

## Référence avant modification

La [vitrine publique](https://korix-pi.vercel.app/) sert le déploiement Vercel `dpl_8enCvnDpTfk2eacSFqRLTHW5FHJt`, issu de Digital Craft. Le point de départ et de restauration Git est `8041133` sur `codex/korix-digital-craft`. `codex/audit-corrections` à `c46c5af` contient les quatre démos et précède la finition Digital Craft. `origin/main` à `d95f539` précède ces deux branches. `codex/agency-foundations` à `aecaa41` contient les espaces privés, des migrations et des tests de plateforme. La refonte vitrine part de `8041133` sur `codex/korix-studio-refonte`.

L’ouverture faisait se succéder un surtitre, quatre lignes de titre, deux boutons et trois promesses à pictogrammes. À 390 px, la composition spatiale principale arrivait après le texte. Le consentement recouvrait le portable à la première visite. Les projets arrivaient après Mission et Services. Sur ordinateur, les liens de navigation et le menu latéral coexistaient. Les démos disposent déjà d’identités distinctes et de parcours isolés. Le formulaire dédié, les pages légales et les destinations existantes restent les points de contrôle de la refonte.

## Recherche et directions

- [Lusion](https://lusion.co/) décrit le médium dès l’ouverture puis relie ses capacités à des projets identifiés. [Locomotive](https://locomotive.ca/en) place les projets très tôt. [Immersive Garden](https://immersive-g.com/) laisse chaque projet occuper son espace narratif.
- [Clickway](https://www.clickway.fr/) formule les livrables et donne une action commerciale identifiable. [Instrument](https://www.instrument.com/) relie des exemples aux disciplines de l’agence. [Pentagram](https://www.pentagram.com/) donne à chaque projet sa propre identité. L’accès textuel à [Active Theory](https://activetheory.net/) exige JavaScript. [Awwwards](https://www.awwwards.com/) a bloqué la consultation textuelle directe.

| Direction | Composition | Arbitrage |
| --- | --- | --- |
| Diptyque éditorial | Un premier écran clair s’appuie contre une scène spatiale. Les captures continuent dans une galerie aux couleurs naturelles. | Donne deux lectures immédiates, l’offre et sa preuve. Préférée. |
| Projection continue | La Terre et les images de projet occupent une succession de scènes en pleine largeur, jusqu’à une planète finale. | Renforce l’immersion mais laisse peu de respiration autour des offres. |
| Atelier interactif | Un extrait de démo à manipuler précède le reste du site. | Très concret, mais demande de comprendre l’interaction avant de lire l’offre. |

## Système retenu

Barlow Condensed porte les titres courts et Manrope les textes et commandes. Après retour du fondateur, les surfaces papier du premier diptyque ont laissé place au bleu nuit `#070d1a`, aux panneaux `#111d34` et à l’accent bleu clair `#9db8ff`. Le bleu d’action `#3155d8` identifie les boutons principaux de la vitrine. Les actions secondaires emploient un contour ou un lien.

La scène présente les captures de Nocturne et Aurora sur deux plans inclinés autour de la Terre. Le premier plan mène à la démo. Le mobile place le texte avant la scène. La Terre et la planète de conclusion gardent leurs ressources d’origine. Les démos conservent leurs palettes propres.

Les réalisations passent juste après l’ouverture. Embla reste pilotable par glissement, boutons et sélecteurs, avec des déplacements immédiats en mode mouvement réduit. Les fiches de services renvoient à un exemple lié au parcours décrit. Dans la méthode, la capture montre le catalogue Nocturne réellement filtré sur Paris. La conclusion ouvre le formulaire de devis dédié. Les formulaires sur les démos gardent leur fonctionnement local.

## Outils

Frontend Design et Uncodixfy ont servi à la séparation des surfaces, au retrait des ornements et à l’exigence d’une composition lisible sans animation. UI UX Pro Max a guidé le focus, les états et l’adaptation mobile. Motion Design a guidé la mise en scène des deux plans et le mouvement ambiant CSS. Browser QA et Verification Before Completion définissent les preuves attendues. Code Review intervient sur le diff final. La police Barlow Condensed est fournie localement sous [SIL OFL](https://github.com/google/fonts/blob/main/ofl/barlowcondensed/OFL.txt).
