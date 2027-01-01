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
  detailPreview?: { image: string; alt: string; caption: string };
  alt: string;
  summary: string;
  brief: string;
  solution: string;
  focus: readonly string[];
  visit?: { label: string; path: string };
};

export const projects: readonly Project[] = [
  {
    service: "site-vitrine-sur-mesure",
    slug: "restaurant-aurora",
    visit: { label: "Composer un menu", path: "/carte#composer-title" },
    title: "Aurora",
    sector: "Restaurant",
    image: previews.aurora,
    alt: "Capture du site de démonstration Aurora, page d’accueil",
    summary: "Composez votre menu à partir de la carte, estimez le prix du couvert et choisissez le service.",
    brief:
      "Imaginer la présence numérique d’un restaurant gastronomique avec une navigation courte et une prise de réservation immédiatement identifiable.",
    solution:
      "Une direction artistique chaleureuse, une hiérarchie inspirée des cartes de restaurant et des parcours courts vers les informations essentielles.",
    focus: ["Carte et menus", "Estimation par couvert", "Réservation simulée"],
  },
  {
    service: "site-vitrine-sur-mesure",
    slug: "clinique-dentala",
    visit: { label: "Suivre la première visite", path: "/cabinet#first-visit-title" },
    title: "Dentala",
    sector: "Santé",
    image: previews.dentala,
    alt: "Capture du site de démonstration Dentala, page d’accueil",
    summary: "Les soins et le déroulé d’une première visite, jusqu’à une demande de rendez-vous simulée.",
    brief:
      "Concevoir un univers numérique soigné pour un cabinet dentaire fictif sans sacrifier la clarté attendue dans le secteur de la santé.",
    solution:
      "Une illustration de première visite et un plan du square accueillent les patients. Les questions fréquentes complètent le parcours de soins.",
    focus: ["Première visite illustrée", "Questions fréquentes", "Rendez-vous simulé"],
  },
  {
    service: "site-vitrine-sur-mesure",
    slug: "immobilier-nocturne",
    visit: { label: "Filtrer les annonces", path: "/biens" },
    title: "Nocturne",
    sector: "Immobilier",
    image: previews.nocturne,
    detailPreview: {
      image: "/assets/previews/nocturne-filtre-maisons.webp",
      alt: "Catalogue Nocturne filtré pour afficher les maisons",
      caption: "Catalogue filtré sur les maisons",
    },
    alt: "Capture du site de démonstration Nocturne, page d’accueil",
    summary: "Filtrez cinq biens fictifs, explorez leur distribution et préparez une demande pour le logement sélectionné.",
    brief:
      "Créer un concept capable de présenter une opération immobilière haut de gamme avec suffisamment d’émotion et de précision.",
    solution:
      "Une grille éditoriale ample, des visuels prioritaires et des informations organisées pour accompagner la découverte du programme.",
    focus: ["Recherche et filtres", "Galeries de biens", "Demande de visite simulée"],
  },
  {
    slug: "pistonelle",
    visit: { label: "Comparer les pièces", path: "#pieces" },
    title: "Pistonelle",
    sector: "Équipement automobile",
    service: "site-e-commerce",
    image: previews.pistonelle,
    detailPreview: {
      image: "/assets/previews/pistonelle-catalogue.webp",
      alt: "Catalogue Pistonelle filtré par véhicule et catégorie de freinage",
      caption: "Catalogue filtré par véhicule",
    },
    alt: "Accueil de la démonstration Pistonelle",
    summary: "Choisissez un véhicule, vérifiez la compatibilité des pièces et préparez un panier.",
    brief: "Distinguer les pièces compatibles avant de commencer une commande.",
    solution: "Des schémas de pièces et des références techniques guident la lecture, du catalogue à la fiche produit.",
    focus: ["Compatibilité par véhicule", "Comparaison des pièces", "Commande simulée"],
  },
  {
    slug: "tramevive",
    visit: { label: "Essayer les tailles", path: "#essayage" },
    title: "Trame Vive",
    sector: "Prêt-à-porter",
    service: "site-e-commerce",
    image: previews.tramevive,
    alt: "Accueil de la démonstration Trame Vive",
    summary: "Explorez les coupes, utilisez le guide de mesures et composez une silhouette.",
    brief: "Prolonger une campagne de mode jusqu’au choix de la bonne coupe.",
    solution: "La photographie donne le rythme du défilé. Les variantes et les mesures restent à portée de main pendant le choix.",
    focus: ["Collections", "Guide des tailles", "Panier par variante"],
  },
  {
    slug: "brumeor",
    visit: { label: "Composer un coffret", path: "#coffret" },
    title: "Brume d’Or",
    sector: "Parfumerie",
    service: "site-e-commerce",
    image: previews.brumeor,
    alt: "Accueil de la démonstration Brume d’Or",
    summary: "Explorez six parfums et composez un coffret de trois échantillons.",
    brief: "Aider à choisir une fragrance à distance en partant des matières familières.",
    solution: "Le verre et la lumière ambrée mettent en scène les flacons. Les accords relient chaque parfum à une autre piste à explorer.",
    focus: ["Pyramides olfactives", "Formats et prix", "Coffret personnalisé"],
  },
  {
    slug: "pliheure",
    visit: { label: "Réorganiser le planning", path: "#planning" },
    title: "Pliheure",
    sector: "Logiciel métier",
    service: "landing-page",
    image: previews.pliheure,
    detailPreview: {
      image: "/assets/previews/pliheure-tirage-urgent.webp",
      alt: "Planning Pliheure après l’insertion d’un tirage urgent",
      caption: "Planning après ajout d’un tirage urgent",
    },
    alt: "Accueil de la démonstration Pliheure",
    summary: "Insérez un tirage urgent dans le planning et vérifiez les horaires de retrait.",
    brief: "Faire essayer un logiciel de planification avant de demander une inscription.",
    solution: "Couleurs d’encre et repères d’impression organisent un plan de charge que le visiteur peut manipuler.",
    focus: ["Planning interactif", "Échéances recalculées", "Inscription simulée"],
  },
  {
    slug: "veltrek",
    visit: { label: "Inspecter la raquette", path: "#studio" },
    title: "Veltrek",
    sector: "Équipement sportif",
    service: "landing-page",
    image: previews.veltrek,
    alt: "Accueil de la démonstration Veltrek",
    summary: "Faites défiler les vues de la V01 du doigt et examinez sa face, son grip et ses dimensions.",
    brief: "Présenter la construction d’une raquette et ouvrir une précommande fictive.",
    solution: "La raquette accompagne la lecture au défilement. Les vues rapprochées laissent examiner les détails du cadre.",
    focus: ["Galerie interactive", "Choix du coloris", "Précommande simulée"],
  },
  {
    slug: "pierreligne",
    visit: { label: "Explorer un chantier", path: "#chantiers" },
    title: "Pierre Ligne",
    sector: "Bâtiment",
    service: "refonte-strategique",
    image: previews.pierreligne,
    initialImage: previews["pierreligne-avant"],
    alt: "Accueil de la démonstration Pierre Ligne",
    summary: "Retrouvez le même chantier dans les deux versions et reprenez le métier, la commune et la surface dans le devis.",
    brief: "Permettre de vérifier les métiers et la zone couverte avant de décrire un chantier.",
    solution: "Les repères du dessin d’architecte relient les métiers aux photos de chantier. Le formulaire précise la commune, la surface et les délais.",
    focus: ["Avant et après", "Galerie de chantiers", "Devis simulé"],
  },
  {
    slug: "ansebrune",
    visit: { label: "Choisir une chambre", path: "#chambres" },
    title: "Anse Brune",
    sector: "Hôtellerie",
    service: "refonte-strategique",
    image: previews.ansebrune,
    initialImage: previews["ansebrune-avant"],
    alt: "Accueil de la démonstration Anse Brune",
    summary: "Comparez les mêmes chambres dans les deux versions, puis essayez la réservation avec vos dates et votre hébergement.",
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
