/** Logos clients, ramenés à une seule teinte (ardoise) pour un bandeau homogène. */
export const CLIENT_LOGOS = [
  { src: "/images/clients/ac8.png", alt: "AC8" },
  { src: "/images/clients/agi.png", alt: "Agi artiste" },
  { src: "/images/clients/ange-patrimoine.png", alt: "Ange Patrimoine" },
  { src: "/images/clients/atelier-dlv.png", alt: "Atelier DLV" },
  { src: "/images/clients/clink.png", alt: "Clink" },
  { src: "/images/clients/hautefeuille.png", alt: "Lycée Hautefeuille" },
  { src: "/images/clients/jcf-boat.png", alt: "JCF Boat Services", scale: 1.15 },
  { src: "/images/clients/transports-imbert.png", alt: "Transports Imbert" },
];

/** Résultats réels ; `app` : concerne les applications, masqué sur la page des sites vitrines. */
export const KEY_FIGURES: { value: string; label: string; client: string; app?: boolean }[] = [
  { value: "+70 %", label: "de réservations en ligne", client: "Les Komplices" },
  { value: "+25 %", label: "de trafic organique", client: "T3 Bastide Saint-Louis" },
  { value: "30 000", label: "profils gérés en base", client: "Walt Community", app: true },
];

export const FAQ: { q: string; a: string; app?: boolean }[] = [
  {
    q: "Combien coûte un site ?",
    a: "Un site vitrine sur mesure démarre à 690 €.",
  },
  {
    q: "Combien coûte une application ?",
    a: "Les logiciels et outils métier sont chiffrés sur devis, selon ce qu’ils doivent faire.",
    app: true,
  },
  {
    q: "En combien de temps mon site est-il en ligne ?",
    a: "Une première maquette arrive en général environ une semaine après le démarrage, et un site vitrine se réalise en quelques semaines, selon la complexité et la rapidité de vos retours.",
  },
  {
    q: "Je ne suis pas technique, est-ce un problème ?",
    a: "Non. On part de votre activité et de vos exemples ; je m’occupe de la conception, du développement et de la mise en ligne, et je vous accompagne ensuite.",
  },
  {
    q: "Le site m’appartient-il ?",
    a: "Oui : une fois le projet réglé, les droits sur les créations réalisées pour vous vous sont cédés.",
  },
  {
    q: "Pouvez-vous connecter mes outils existants ?",
    a: "Oui : channel managers (Beds24, Hostaway, Smoobu…), agenda, e-mails, CRM ou API. C’est souvent ce qui fait gagner le plus de temps.",
  },
];
