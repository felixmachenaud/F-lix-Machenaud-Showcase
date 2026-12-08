/**
 * Catalogue « Produits Web » : une source unique pour l’accueil et la page /produits.
 */

export type ProductionCategoryId = "vitrine" | "logiciel" | "conciergerie";

export type ProductionSite = {
  id: string;
  name: string;
  href: string;
};

/** Carte produit (accueil + /produits) */
export type ProductionShowcase = {
  id: string;
  name: string;
  /** Lien public du projet. Absent = pas encore en ligne ou accès privé. */
  href?: string;
  category: ProductionCategoryId;
  /** Bénéfice en quelques mots, sous la vignette de l’accueil */
  tagline: string;
  headlineLead: string;
  headlineItalic: string;
  headlineTail: string;
  description: string;
  stats: { value: string; label: string }[];
  /** Capture du projet (fichier dans /public). Absente = visuel neutre avec icône. */
  imageSrc?: string;
  accentColor?: string;
};

export const vitrineShowcases: ProductionShowcase[] = [
  {
    id: "ange-patrimoine",
    tagline: "Un conseil patrimonial clair, un rendez-vous en un clic",
    name: "Ange Patrimoine",
    href: "https://angepatrimoine.com/",
    category: "vitrine",
    headlineLead: "Un site ",
    headlineItalic: "de conseil en gestion de patrimoine",
    headlineTail:
      " pour Ange Patrimoine, à Rennes et Vannes : rendre le conseil accessible et pousser à la prise de rendez-vous.",
    description:
      "Approche, solutions et avis présentés avec pédagogie, mentions réglementaires (ORIAS, CNCEF, CIF) mises en avant pour rassurer, et un bouton de prise de rendez-vous présent à chaque étape.",
    stats: [
      { value: "RDV", label: "Prise de contact" },
      { value: "ORIAS", label: "Confiance" },
      { value: "2", label: "Villes" },
    ],
    imageSrc: "/images/ange-patrimoine.png",
    accentColor: "#1e3a5f",
  },
  {
    id: "ac8",
    tagline: "Des collaborations racontées comme des histoires",
    name: "AC8",
    href: "https://www.ac8paris.com/",
    category: "vitrine",
    headlineLead: "Un site ",
    headlineItalic: "éditorial de réalisations",
    headlineTail:
      " pour AC8 Paris : raconter chaque collaboration entre artistes et maisons, comme celle avec les Faïenceries de Gien.",
    description:
      "Mise en page sobre et typographie élégante au service des projets : chaque réalisation devient un récit illustré qui valorise le savoir-faire de l’agence.",
    stats: [
      { value: "Récits", label: "Réalisations" },
      { value: "Paris", label: "Agence" },
      { value: "Éditorial", label: "Style" },
    ],
    imageSrc: "/images/ac8.webp",
    accentColor: "#1f3a2e",
  },
  {
    id: "alexandra-gillet",
    tagline: "Une galerie qui donne envie de prendre rendez-vous",
    name: "Alexandra Gillet",
    href: "https://alexandra-gillet-showcase.felixmachenaud2.workers.dev/",
    category: "vitrine",
    headlineLead: "Un site ",
    headlineItalic: "galerie d’œuvres d’art",
    headlineTail:
      " pour Alexandra Gillet : présenter le studio, les expositions et faciliter la prise de rendez-vous.",
    description:
      "Parcours galerie / œuvres / expositions, avec une prise de contact claire pour réserver un rendez-vous ou découvrir le travail de l’artiste.",
    stats: [
      { value: "Galerie", label: "Œuvres" },
      { value: "RDV", label: "Prise de contact" },
      { value: "Studio", label: "Identité" },
    ],
    imageSrc: "/images/alexandra-gillet.jpg",
    accentColor: "#111827",
  },
  {
    id: "komplices",
    tagline: "+70 % de réservations en ligne",
    name: "Les Komplices",
    href: "https://mockup-komplice.vercel.app/",
    category: "vitrine",
    headlineLead: "Un site ",
    headlineItalic: "orienté réservation",
    headlineTail:
      " pour le restaurant Les Komplices : parcours simplifié pour les clients et gestion allégée pour l’équipe.",
    description:
      "+70 % de réservations en ligne. Formulaire de réservation épuré, créneaux synchronisés en temps réel et confirmations automatiques par e-mail — moins de charge pour la salle, plus de tables remplies.",
    stats: [
      { value: "+70 %", label: "Réservations en ligne" },
      { value: "Temps réel", label: "Créneaux" },
      { value: "Auto", label: "Confirmations e-mail" },
    ],
    imageSrc: "/images/komplices.jpeg",
    accentColor: "#FF1493",
  },
  {
    id: "hautefeuille",
    tagline: "Une information claire pour les familles",
    name: "Lycée Hautefeuille",
    href: "https://web-site-htf.vercel.app",
    category: "vitrine",
    headlineLead: "Un site ",
    headlineItalic: "institutionnel et lisible",
    headlineTail:
      " pour informer les familles, structurer l’information collège / lycée et valoriser la vie de l’établissement.",
    description:
      "Arborescence claire, actualités et contenus pédagogiques accessibles : une base solide pour l’image de l’établissement et le lien avec les parents.",
    stats: [
      { value: "40+", label: "Ans d’histoire" },
      { value: "2", label: "Sites collège & lycée" },
      { value: "100%", label: "Accessibilité visée" },
    ],
    imageSrc: "/images/presentation1.jpeg",
  },
];

export const logicielShowcases: ProductionShowcase[] = [
  {
    id: "imbert-transport",
    tagline: "Le planning transport en quelques clics",
    name: "Imbert Transport",
    href: "https://imbert-planning-68my-9bmgbme2z-felixmachenaud2-9491s-projects.vercel.app/",
    category: "logiciel",
    headlineLead: "Un logiciel ",
    headlineItalic: "de planning transport",
    headlineTail:
      " pour Transports Imbert : créer une journée, attribuer les camions et envoyer le planning aux chauffeurs.",
    description:
      "Espace métier pour préparer le planning du lendemain ou à l’avance, réutiliser un planning existant et suivre la flotte, les équipes et les messages au même endroit.",
    stats: [
      { value: "Planning", label: "Journée" },
      { value: "Flotte", label: "Camions" },
      { value: "Équipe", label: "Chauffeurs" },
    ],
    imageSrc: "/images/imbert_planning.png",
    accentColor: "#0f4c5c",
  },
  {
    id: "walt-community",
    tagline: "Le mentorat piloté depuis un seul espace",
    name: "Walt Community",
    href: "https://walt-community-poc.vercel.app",
    category: "logiciel",
    headlineLead: "Une application ",
    headlineItalic: "de suivi mentorat",
    headlineTail:
      " pour l’association Walt : inscription des alternants et mentors, espaces dédiés et tableau de bord admin pour piloter l’accompagnement.",
    description:
      "Plateforme Next.js connectée à Supabase, conçue pour gérer jusqu’à 30 000 profils en base. Parcours séparés mentoré / mentor / équipe Walt, relations mentor ↔ mentoré, suivi des RDV et pastilles d’état — le tout synchronisé en temps réel côté serveur.",
    stats: [
      { value: "30k", label: "Profils en base" },
      { value: "Supabase", label: "Base temps réel" },
      { value: "3", label: "Espaces utilisateurs" },
    ],
    imageSrc: "/images/walt_picture.jpeg",
    accentColor: "#1a2350",
  },
];

export const conciergerieShowcases: ProductionShowcase[] = [
  {
    id: "nice-place",
    tagline: "Des séjours réservés en direct, sans commission",
    name: "Nice Place",
    href: "https://nice-place-preview.felixmachenaud2.workers.dev/",
    category: "conciergerie",
    headlineLead: "Un site de ",
    headlineItalic: "réservation directe",
    headlineTail:
      " pour Nice Place : des appartements choisis à Nice, réservés en ligne sans passer par les plateformes.",
    description:
      "Prix et disponibilités à jour, paiement sécurisé et réservation en ligne, avec une version anglaise pour les voyageurs étrangers et une équipe joignable en un clic.",
    stats: [
      { value: "Direct", label: "Réservations" },
      { value: "4,8/5", label: "Note moyenne" },
      { value: "FR / EN", label: "Bilingue" },
    ],
    imageSrc: "/images/nice-place.webp",
    accentColor: "#2563eb",
  },
  {
    id: "t3-bastide-st-louis",
    tagline: "Des réservations directes, sans commission",
    name: "T3 Bastide Saint-Louis",
    href: "https://mockup-la-bastite-carcassonne.vercel.app/",
    category: "conciergerie",
    headlineLead: "Une vitrine ",
    headlineItalic: "location de courte durée",
    headlineTail:
      " pour le T3 Bastide Saint-Louis à Carcassonne : réserver en direct, sans passer par les plateformes.",
    description:
      "+25 % de trafic organique, baisse des réservations via Booking et Airbnb au profit du canal direct. Intégration native du gestionnaire Beds24, panel admin dédié et pilotage des performances en temps réel.",
    stats: [
      { value: "+25 %", label: "Trafic" },
      { value: "Beds24", label: "Réservations natives" },
      { value: "Admin", label: "Pilotage perf." },
    ],
    imageSrc: "/images/carcassonne.jpeg",
    accentColor: "#C2410C",
  },
  {
    id: "pastor-co",
    tagline: "Trois métiers, un seul interlocuteur",
    name: "Pastor & Co",
    href: "https://pastor-co-preview.felixmachenaud2.workers.dev/",
    category: "conciergerie",
    headlineLead: "Un site ",
    headlineItalic: "immobilier et conciergerie à Nice",
    headlineTail:
      " pour Pastor & Co : estimer, vendre ou louer en courte durée, avec Stephan Pastor comme seul interlocuteur.",
    description:
      "Conciergerie, vente immobilière et hôtellerie réunies sur un même site, avec une demande d’estimation gratuite et une prise de rendez-vous accessibles à chaque étape.",
    stats: [
      { value: "3", label: "Métiers" },
      { value: "Estimation", label: "Prise de contact" },
      { value: "Nice", label: "Territoire" },
    ],
    imageSrc: "/images/pastor-co.jpg",
    accentColor: "#2563eb",
  },
  {
    id: "welkeys",
    tagline: "Plus de visibilité, plus de demandes",
    name: "Welkeys",
    href: "https://www.welkeys.com",
    category: "conciergerie",
    headlineLead: "Un site de ",
    headlineItalic: "conciergerie pensé conversion",
    headlineTail:
      " pour mieux mettre en avant les biens, renforcer le SEO et clarifier l’architecture globale du parcours.",
    description:
      "Présentation des logements, hiérarchie des contenus et points de contact travaillés pour soutenir la visibilité organique et transformer plus efficacement les visiteurs en demandes qualifiées.",
    stats: [
      { value: "SEO", label: "Visibilité" },
      { value: "Biens", label: "Mise en avant" },
      { value: "CTA", label: "Conversion" },
    ],
    imageSrc: "/images/presentation2.jpeg",
    accentColor: "#f97316",
  },
];


/** Outils métier : sans capture, la carte affiche un visuel neutre (icône). */
export const toolShowcases: ProductionShowcase[] = [
  {
    id: "outils-conciergerie",
    name: "Outils pour conciergeries",
    category: "conciergerie",
    tagline: "Votre channel manager branché sur votre site",
    headlineLead: "Un ",
    headlineItalic: "panel d’administration",
    headlineTail: " relié à votre channel manager pour piloter réservations directes et performances.",
    description:
      "Intégration de Beds24, Hostaway, Smoobu, Guesty ou Superhote : disponibilités et réservations synchronisées, suivi des performances au même endroit.",
    stats: [
      { value: "Beds24", label: "Channel manager" },
      { value: "Direct", label: "Réservations" },
      { value: "Admin", label: "Pilotage" },
    ],
  },
  {
    id: "ws-archi",
    name: "WS.ARCHI",
    category: "logiciel",
    tagline: "Tous vos projets d’architecte sous contrôle",
    headlineLead: "Un ",
    headlineItalic: "outil de pilotage de projets",
    headlineTail: " pour l’architecte : de l’élaboration avant chantier à la coordination des entreprises.",
    description:
      "Comparateur de devis et classement fin des documents du projet dès l’avant-chantier. Puis la gestion des entreprises et du client : l’information n’est plus dispersée mais réunie, chaque entreprise retrouve ses consignes sans qu’il faille tout répéter, transmettre et vérifier.",
    stats: [
      { value: "Devis", label: "Comparateur" },
      { value: "Dossiers", label: "Classement" },
      { value: "Chantier", label: "Coordination" },
    ],
    imageSrc: "/images/ws-archi.jpg",
    accentColor: "#2f9e5b",
  },
  {
    id: "production-rendus",
    name: "Atelier DLV · Production de rendus",
    category: "logiciel",
    tagline: "−90 % de temps sur chaque rendu",
    headlineLead: "Un outil de ",
    headlineItalic: "production de rendus InDesign",
    headlineTail:
      " pour l’Atelier DLV : la proposition d’architecte mise en page automatiquement.",
    description:
      "Plans, croquis, perspectives et photos se glissent dans le projet : l’outil compose le rendu dans InDesign (suite Adobe) avec le cartouche du cabinet. Le temps de production d’une proposition baisse de 90 %.",
    stats: [
      { value: "−90 %", label: "Temps de production" },
      { value: "InDesign", label: "Suite Adobe" },
      { value: "Auto", label: "Mise en page" },
    ],
    imageSrc: "/images/atelier-dlv-rendus.png",
    accentColor: "#3b6fe0",
  },
];

export const siteShowcases: ProductionShowcase[] = [
  ...vitrineShowcases,
  ...conciergerieShowcases,
];

export const softwareShowcases: ProductionShowcase[] = [
  ...logicielShowcases,
  ...toolShowcases,
];

export const productionShowcases: ProductionShowcase[] = [
  ...siteShowcases,
  ...softwareShowcases,
];

/** Liens externes uniquement : les projets sans URL publique n’apparaissent pas ici. */
export const productionSites: ProductionSite[] = productionShowcases.flatMap(
  ({ id, name, href }) => (href ? [{ id, name, href }] : [])
);
