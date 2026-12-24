export const SITE_DOMAIN = "CuantaPizzaPido.com";
export const SITE_NAME = "CuantaPizzaPido";
export const SITE_URL = "https://cuantapizzapido.com";
export const SITE_TAGLINE =
  "Calculadora de Pizzas para Eventos, Ahorro por Tamaño y Equipamiento Pizzero";
export const LAUNCH_DATE_ISO = "2026-12-24";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  fullName: "CARLOS EDEN LINGAN BORJA",
  publicName: "Charlie Lingan",
  city: "Lima, Perú",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
  projects: ["You Minox", "Venzzio", "Proflimsa"],
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  heroSummary: string;
  accentColor: string;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "hornos-pizza-exterior",
    name: "Hornos de Pizza Exterior (Gas, Leña y Pellets)",
    shortName: "Hornos Exterior",
    icon: "🔥",
    description:
      "Análisis y comparativas de hornos portátiles de 500 °C para jardín y terraza: Ooni Koda, Karu y Fyra, Gozney Roccbox y Arc XL, Cozze, Witt ETNA Rotante, Solo Stove y Ninja Woodfire.",
    heroSummary:
      "Hornea pizza napolitana auténtica en 60 segundos al aire libre eligiendo el tamaño (12\" vs 16\") y combustible perfecto.",
    accentColor: "#D94E34",
  },
  {
    id: "hornos-pizza-electricos",
    name: "Hornos de Pizza Eléctricos de Interior (400–450 °C)",
    shortName: "Hornos Eléctricos",
    icon: "⚡",
    description:
      "Hornos eléctricos de alta temperatura y sobremesa sin humo para cocinar en la encimera de tu cocina: G3 Ferrari Delizia, Ariete 909 y 919, Ooni Volt 12, Sage Pizzaiolo y Unold Luigi.",
    heroSummary:
      "Supera el límite de 250 °C de un horno doméstico convencional y logra bordes alveolados desde tu piso sin gas ni leña.",
    accentColor: "#B8472A",
  },
  {
    id: "piedras-y-aceros-pizza",
    name: "Piedras Refractarias de Cordierita y Aceros (Baking Steel)",
    shortName: "Piedras y Aceros",
    icon: "🪨",
    description:
      "Superficies de cocción de alta conductividad térmica para horno doméstico y barbacoa: piedras de cordierita Unicook, Hans Grill, Blumtal, Navaris, planchas Baking Steel y hierro fundido Lodge.",
    heroSummary:
      "Multiplica la transferencia de calor a la base de tu pizza para conseguir un suelo crujiente sin humedad en cualquier horno.",
    accentColor: "#9B5B3B",
  },
  {
    id: "palas-y-accesorios-horno",
    name: "Palas para Pizza, Palines de Giro y Cepillos",
    shortName: "Palas y Palines",
    icon: "🪵",
    description:
      "Palas perforadas de aluminio, palas de madera y bambú para lanzar sin que se pegue la masa, palines redondos (turning peels) y cepillos de latón de Gi.Metal, Ooni, Gozney y Lilly Codroipo.",
    heroSummary:
      "Lanza, gira y extrae cada pizza a 450 °C con control total evitando que el exceso de harina se queme en la piedra.",
    accentColor: "#A66A38",
  },
  {
    id: "bandejas-y-moldes-pizza",
    name: "Bandejas Perforadas, Moldes Detroit, Chicago y Rejillas",
    shortName: "Bandejas y Moldes",
    icon: "🍕",
    description:
      "Moldes anodizados LloydPans para pizza estilo Detroit, Chicago Deep Dish, chapas de acero azul De Buyer para pizza romana in teglia, bandejas perforadas Wilton y mallas de aluminio.",
    heroSummary:
      "Domina estilos de pizza en tendencia —Detroit, Chicago, Romana al taglio y Argentina de molde— con el recipiente exacto.",
    accentColor: "#C7632E",
  },
  {
    id: "utensilios-masa-y-corte",
    name: "Cortadores, Fermentación, Termómetros IR, Básculas y Harinas",
    shortName: "Masa, Corte y Precisión",
    icon: "⚖️",
    description:
      "Todo el control técnico del pizzaiolo: cortadores OXO, mezzalunas basculantes, tijeras Dreamfarm Scizza, termómetros láser 550 °C Etekcity, básculas de 0,1 g, cajas de fermentación y harinas Caputo 00.",
    heroSummary:
      "Mide levadura al décimo de gramo, controla la temperatura real de tu piedra y logra fermentaciones ligeras de 24 a 72 horas.",
    accentColor: "#7E4B2E",
  },
  {
    id: "eventos-y-servicio-pizza",
    name: "Eventos, Mesas Exteriores, Bolsas Térmicas y Pizza Party",
    shortName: "Eventos y Servicio",
    icon: "🎉",
    description:
      "Planificación real de cumpleaños, reuniones familiares y eventos corporativos junto al mejor equipo de servicio: mesas Keter Unity XL y Ooni Modular, tapetes calentadores, topping stations y bolsas térmicas.",
    heroSummary:
      "Calcula cuántas pizzas pedir sin pasarte de presupuesto y mantén cada porción caliente y crujiente para todos tus invitados.",
    accentColor: "#6B3A24",
  },
];

export function getClusterById(id: string): ClusterDef {
  return CLUSTERS.find((c) => c.id === id) || CLUSTERS[0];
}
