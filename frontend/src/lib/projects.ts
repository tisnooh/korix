import previews from "./previews.json";

export const formats = {
  "site-vitrine-sur-mesure": "Sites vitrines",
  "site-e-commerce": "E-commerce",
  "landing-page": "Landing pages",
  "refonte-strategique": "Refontes",
} as const;

export type Format = keyof typeof formats;
export const typeLabels: Record<Format, string> = {
  "site-vitrine-sur-mesure": "Site vitrine",
  "site-e-commerce": "E-commerce",
  "landing-page": "Landing page",
  "refonte-strategique": "Refonte",
};

export type Project = {
  service: Format;
  slug: string;
  title: string;
  sector: string;
  image: string;
  initialImage?: string;
  alt: string;
  summary: string;
  brief: string;
  solution: string;
  focus: readonly string[];
};

export const projects: readonly Project[] = [
  {
    service: "site-vitrine-sur-mesure",
    slug: "restaurant-aurora",
    title: "Aurora",
    sector: "Restaurant",
    image: previews.aurora,
    alt: "Capture du site de démonstration Aurora, page d’accueil",
    summary: "Carte de saison, prix visibles et réservation simulée pour le déjeuner ou le dîner.",
    brief:
      "Imaginer la présence numérique d’un restaurant gastronomique avec une navigation courte et une prise de réservation immédiatement identifiable.",
    solution:
      "Une direction artistique chaleureuse, une hiérarchie inspirée des cartes de restaurant et des parcours courts vers les informations essentielles.",
    focus: ["Carte et menus", "Galerie du restaurant", "Réservation simulée"],
  },
  {
    service: "site-vitrine-sur-mesure",
    slug: "clinique-dentala",
    title: "Dentala",
    sector: "Santé",
    image: previews.dentala,
    alt: "Capture du site de démonstration Dentala, page d’accueil",
    summary: "Les soins et le déroulé d’une première visite, jusqu’à une demande de rendez-vous simulée.",
    brief:
      "Concevoir un univers numérique soigné pour un cabinet dentaire fictif sans sacrifier la clarté attendue dans le secteur de la santé.",
    solution:
      "Une illustration de première visite et un plan du square accueillent les patients. Les questions fréquentes complètent le parcours de soins.",
    focus: ["Équipe fictive", "Questions fréquentes", "Rendez-vous simulé"],
  },
  {
    service: "site-vitrine-sur-mesure",
    slug: "immobilier-nocturne",
    title: "Nocturne",
    sector: "Immobilier",
    image: previews.nocturne,
    alt: "Capture du site de démonstration Nocturne, page d’accueil",
    summary: "Cinq biens fictifs à filtrer par ville et type, avec surfaces et prix sur chaque fiche.",
    brief:
      "Créer un concept capable de présenter une opération immobilière haut de gamme avec suffisamment d’émotion et de précision.",
    solution:
      "Une grille éditoriale ample, des visuels prioritaires et des informations organisées pour accompagner la découverte du programme.",
    focus: ["Recherche et filtres", "Galeries de biens", "Demande de visite simulée"],
  },
  {
    slug: "pistonelle",
    title: "Pistonelle",
    sector: "Équipement automobile",
    service: "site-e-commerce",
    image: previews.pistonelle,
    alt: "Accueil de la démonstration Pistonelle",
    summary: "Choisissez un véhicule, vérifiez la compatibilité des pièces et préparez un panier.",
    brief: "Distinguer les pièces compatibles avant de commencer une commande.",
    solution: "Des schémas de pièces et des références techniques guident la lecture, du catalogue à la fiche produit.",
    focus: ["Sélecteur de véhicule", "Recherche par pièce", "Commande simulée"],
  },
  {
    slug: "tramevive",
    title: "Trame Vive",
    sector: "Prêt-à-porter",
    service: "site-e-commerce",
    image: previews.tramevive,
    alt: "Accueil de la démonstration Trame Vive",
    summary: "Explorez une collection, comparez les tailles et composez une silhouette.",
    brief: "Prolonger une campagne de mode jusqu’au choix de la bonne coupe.",
    solution: "La photographie donne le rythme du défilé. Les variantes et les mesures restent à portée de main pendant le choix.",
    focus: ["Collections", "Guide des tailles", "Panier par variante"],
  },
  {
    slug: "brumeor",
    title: "Brume d’Or",
    sector: "Parfumerie",
    service: "site-e-commerce",
    image: previews.brumeor,
    alt: "Accueil de la démonstration Brume d’Or",
    summary: "Choisissez un parfum par ses notes, puis comparez les contenances.",
    brief: "Aider à choisir une fragrance à distance en partant des matières familières.",
    solution: "Le verre et la lumière ambrée mettent en scène les flacons. Les accords relient chaque parfum à une autre piste à explorer.",
    focus: ["Notes olfactives", "Formats et prix", "Recommandations"],
  },
  {
    slug: "pliheure",
    title: "Pliheure",
    sector: "Logiciel métier",
    service: "landing-page",
    image: previews.pliheure,
    alt: "Accueil de la démonstration Pliheure",
    summary: "Réorganisez les travaux d’une imprimerie directement dans le planning de l’atelier.",
    brief: "Faire essayer un logiciel de planification avant de demander une inscription.",
    solution: "Couleurs d’encre et repères d’impression organisent un plan de charge que le visiteur peut manipuler.",
    focus: ["Planning interactif", "Comparaison tarifaire", "Inscription simulée"],
  },
  {
    slug: "veltrek",
    title: "Veltrek",
    sector: "Équipement sportif",
    service: "landing-page",
    image: previews.veltrek,
    alt: "Accueil de la démonstration Veltrek",
    summary: "Examinez la raquette de padel V01 sous plusieurs angles et choisissez sa couleur.",
    brief: "Présenter la construction d’une raquette et ouvrir une précommande fictive.",
    solution: "La raquette accompagne la lecture au défilement. Les vues rapprochées laissent examiner les détails du cadre.",
    focus: ["Galerie interactive", "Choix du coloris", "Précommande simulée"],
  },
  {
    slug: "pierreligne",
    title: "Pierre Ligne",
    sector: "Bâtiment",
    service: "refonte-strategique",
    image: previews.pierreligne,
    initialImage: previews["pierreligne-avant"],
    alt: "Accueil de la démonstration Pierre Ligne",
    summary: "Comparez les deux versions et préparez un devis à partir d’un projet de rénovation.",
    brief: "Permettre de vérifier les métiers et la zone couverte avant de décrire un chantier.",
    solution: "Les repères du dessin d’architecte relient les métiers aux photos de chantier. Le formulaire précise la commune, la surface et les délais.",
    focus: ["Avant et après", "Galerie de chantiers", "Devis simulé"],
  },
  {
    slug: "ansebrune",
    title: "Anse Brune",
    sector: "Hôtellerie",
    service: "refonte-strategique",
    image: previews.ansebrune,
    initialImage: previews["ansebrune-avant"],
    alt: "Accueil de la démonstration Anse Brune",
    summary: "Comparez les chambres et testez la réservation d’un séjour en bord de mer.",
    brief: "Réunir les informations sur les chambres, les services et les dates de séjour.",
    solution: "Les images du littoral rythment la visite. La nouvelle version rapproche le choix de la chambre de celui des dates.",
    focus: ["Avant et après", "Disponibilités fictives", "Réservation simulée"],
  },
] as const;

// Keep existing inbound links working without including this retired concept in the portfolio.
const archive: Project = {
    service: "site-vitrine-sur-mesure",
    slug: "beaute-aurora-luminance",
    title: "Aurora Luminance",
    sector: "Beauté",
    image: "/assets/previews/aurora-luminance-c1cafdb8f924.jpg",
    alt: "Capture du site de démonstration Aurora Luminance, page d’accueil",
    summary: "Des soins classés par catégorie, avec leur durée, leur prix et un choix de créneau simulé.",
    brief:
      "Définir une expérience en ligne soignée pour un institut de beauté fictif, avec une découverte simple des prestations.",
    solution:
      "Une composition élégante, des transitions discrètes et des appels à l’action visibles sans rompre l’atmosphère de marque.",
    focus: ["Identité de marque", "Présentation des prestations", "Conversion"],
  };

export function getProject(slug: string) {
  return slug === archive.slug ? archive : projects.find((project) => project.slug === slug);
}
