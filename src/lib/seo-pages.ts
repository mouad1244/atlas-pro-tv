export type SeoPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "abonnement-iptv-france",
    title: "Abonnement IPTV France : formules et installation",
    description: "Comparez les formules Atlas Pro TV en France, la compatibilité des écrans et l'accompagnement à l'installation.",
    eyebrow: "Abonnement IPTV en France",
    intro: "Choisissez une formule adaptée au nombre d'écrans de votre foyer et vérifiez la compatibilité de vos appareils avant activation.",
    sections: [
      { title: "Une formule pour chaque foyer", body: "Les offres 1, 2 ou 3 écrans permettent de choisir une durée et un usage cohérents avec vos besoins. Le support vous aide à confirmer les prérequis avant toute activation." },
      { title: "Installation accompagnée", body: "Smart TV, Android TV, Fire TV, mobile, PC ou Mac : nous vous orientons vers l'application et les étapes adaptées à votre appareil." },
      { title: "Une expérience claire", body: "Les informations de formule, les appareils compatibles et les conditions d'assistance doivent être vérifiés avant la commande afin d'éviter les mauvaises surprises." },
    ],
    faqs: [
      { question: "Quel abonnement IPTV choisir en France ?", answer: "Commencez par le nombre d'écrans simultanés, la durée souhaitée et les appareils que vous utilisez réellement." },
      { question: "L'installation est-elle accompagnée ?", answer: "Oui, le support peut vous guider sur les appareils compatibles et les étapes d'installation." },
    ],
  },
  {
    slug: "iptv-smart-tv-samsung-lg",
    title: "IPTV Smart TV Samsung et LG : installation",
    description: "Guide de compatibilité IPTV pour Smart TV Samsung Tizen et LG webOS, avec assistance à l'installation.",
    eyebrow: "IPTV Smart TV",
    intro: "Préparez votre Smart TV Samsung ou LG, vérifiez l'application compatible et suivez les étapes d'activation sans jargon technique.",
    sections: [
      { title: "Samsung Tizen et LG webOS", body: "Le modèle et le système de votre téléviseur déterminent les applications disponibles. Notez la marque et le modèle avant de demander de l'aide." },
      { title: "Connexion stable", body: "Une connexion stable en Wi-Fi ou Ethernet améliore la lecture du direct et réduit les interruptions, surtout en haute définition." },
      { title: "Assistance pas à pas", body: "En cas de difficulté, le support peut vous aider à identifier l'application, saisir les informations d'accès et vérifier la lecture." },
    ],
    faqs: [
      { question: "Samsung et LG sont-ils compatibles ?", answer: "La compatibilité dépend du modèle et des applications disponibles sur son système. Vérifiez le modèle exact avant activation." },
      { question: "Wi-Fi ou câble Ethernet ?", answer: "Les deux fonctionnent, mais Ethernet est souvent plus stable quand le routeur est proche du téléviseur." },
    ],
  },
  {
    slug: "iptv-android-tv-fire-stick",
    title: "IPTV Android TV et Fire Stick : guide d'installation",
    description: "Installez votre application IPTV sur Android TV, Google TV, box Android ou Fire TV avec un guide simple.",
    eyebrow: "IPTV Android TV et Fire Stick",
    intro: "Android TV, Google TV, box Android et Fire TV offrent une installation flexible. Vérifiez votre appareil et gardez ses informations à portée de main.",
    sections: [
      { title: "Android TV et Google TV", body: "Utilisez la boutique d'applications de votre appareil lorsque l'application compatible y est disponible, puis suivez les instructions d'activation." },
      { title: "Fire TV et Fire Stick", body: "Le modèle de Fire TV et la version du système comptent. Le support peut vous orienter vers la méthode adaptée à votre configuration." },
      { title: "Optimiser la lecture", body: "Redémarrez l'appareil, utilisez une connexion stable et évitez les téléchargements lourds pendant le visionnage en HD ou 4K." },
    ],
    faqs: [
      { question: "Puis-je utiliser une box Android ?", answer: "Oui, si la box dispose d'un système compatible et d'une connexion Internet stable." },
      { question: "Que faire si la lecture coupe ?", answer: "Testez la connexion, redémarrez l'appareil et contactez le support avec le modèle exact de votre box ou Fire TV." },
    ],
  },
  {
    slug: "iptv-iphone-ipad",
    title: "IPTV iPhone et iPad : compatibilité et installation",
    description: "Découvrez les points à vérifier pour utiliser Atlas Pro TV sur iPhone ou iPad et obtenir une aide à l'installation.",
    eyebrow: "IPTV iPhone et iPad",
    intro: "Votre iPhone ou iPad peut servir d'écran mobile pratique. Vérifiez la version d'iOS, l'application utilisée et la stabilité de votre connexion.",
    sections: [
      { title: "Vérifier l'appareil", body: "Avant l'installation, contrôlez la version d'iOS, l'espace disponible et la connexion Wi-Fi ou mobile utilisée." },
      { title: "Une expérience mobile", body: "Le format mobile est adapté au direct et au replay lorsque la connexion est stable. La qualité dépend aussi de l'écran et du réseau." },
      { title: "Besoin d'aide ?", body: "Le support peut vous guider pour choisir l'application compatible et vérifier les informations nécessaires à l'activation." },
    ],
    faqs: [
      { question: "iPhone et iPad utilisent-ils la même méthode ?", answer: "La méthode est souvent similaire, mais l'application et la version d'iOS peuvent changer selon l'appareil." },
      { question: "La 4G ou 5G fonctionne-t-elle ?", answer: "Oui, si la connexion est suffisamment stable et que votre forfait mobile le permet." },
    ],
  },
  {
    slug: "iptv-windows-mac",
    title: "IPTV Windows et Mac : regarder sur ordinateur",
    description: "Utilisez votre abonnement IPTV sur Windows ou Mac, avec les conseils de compatibilité et d'installation.",
    eyebrow: "IPTV Windows et Mac",
    intro: "Regardez vos programmes sur ordinateur en vérifiant le système, le navigateur ou le lecteur compatible et la qualité de votre connexion.",
    sections: [
      { title: "Windows et macOS", body: "Le système d'exploitation et la version du lecteur peuvent influencer la compatibilité. Gardez ces informations prêtes avant l'installation." },
      { title: "Confort sur grand écran", body: "Un ordinateur connecté en Ethernet ou sur un Wi-Fi stable offre une lecture plus régulière pour le direct et la VOD." },
      { title: "Support technique", body: "En cas de problème, transmettez le système utilisé, le navigateur ou lecteur choisi et le message d'erreur affiché." },
    ],
    faqs: [
      { question: "Windows 10 et 11 sont-ils compatibles ?", answer: "La compatibilité dépend du lecteur ou de l'application utilisée. Vérifiez la version exacte avec le support." },
      { question: "MacBook et iMac peuvent-ils être utilisés ?", answer: "Oui, si le lecteur choisi prend en charge votre version de macOS et votre connexion est stable." },
    ],
  },
];

export const SEO_PAGE_MAP = new Map(SEO_PAGES.map((page) => [page.slug, page]));
