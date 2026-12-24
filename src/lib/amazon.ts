export const AMAZON_TAG_ES = "charlielingan-21";
export const AMAZON_TAG_US = "charlielingan-20";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  ctaLabel: string;
}

export function buildAmazonUrl(spec: AmazonLinkSpec, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (spec.asinES) {
      return `https://www.amazon.es/dp/${spec.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(spec.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (spec.asinUS) {
    return `https://www.amazon.com/dp/${spec.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(spec.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = window.localStorage.getItem("cpp_amazon_region");
    if (saved === "ES" || saved === "US") return saved;
  } catch {
    // ignore storage restrictions
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function saveUserAmazonRegion(region: AmazonStoreRegion) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("cpp_amazon_region", region);
  } catch {
    // ignore
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation[]> = {
  "hornos-pizza-exterior": [
    {
      id: "ooni-koda-16",
      badge: "🏆 Top Gas 16 Pulgadas",
      title: "Ooni Koda 16 — Horno de Pizza a Gas de 500 °C con Quemador en L",
      subtitle:
        "Hornea pizzas familiares de hasta 40 cm en 60 segundos con encendido instantáneo y un solo giro cómodo.",
      features: [
        "Alcanza 500 °C en 20 minutos con piedra de cordierita de 15 mm",
        "Quemador de gas en forma de L que reduce los giros a solo dos movimientos",
        "Boca ancha de 40 cm ideal para reuniones familiares y pizzas estilo NY o Napolitana",
      ],
      cluster: "hornos-pizza-exterior",
      queryES: "Ooni Koda 16 horno de pizza a gas",
      queryUS: "Ooni Koda 16 gas powered pizza oven",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "gozney-roccbox",
      badge: "🛡️ Aislamiento Profesional",
      title: "Gozney Roccbox — Horno Portátil a Gas con Carcasa de Silicona Segura",
      subtitle:
        "Piedra gruesa de 19 mm con retención térmica comercial y revestimiento exterior frío al tacto ideal con niños.",
      features: [
        "Piedra de cordierita integrada de 19 mm para hornear varias pizzas seguidas sin perder calor",
        "Carcasa exterior con funda de silicona Safe-Touch y termómetro integrado",
        "Incluye quemador de gas desmontable y pala metálica profesional",
      ],
      cluster: "hornos-pizza-exterior",
      queryES: "Gozney Roccbox horno pizza gas",
      queryUS: "Gozney Roccbox portable pizza oven",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "witt-etna-rotante-16",
      badge: "🔄 Piedra Giratoria Automática",
      title: "Witt ETNA Rotante 16 — Horno a Gas con Doble Quemador y Giro 360°",
      subtitle:
        "Cocción uniforme sin tocar la pizza gracias a su piedra giratoria motorizada y quemador booster inferior.",
      features: [
        "Piedra giratoria automática que dora el cornicione 360° de forma homogénea",
        "Quemador principal en U más quemador inferior para recuperación rápida entre pizzas",
        "Capacidad para pizzas familiares de hasta 40,5 cm en menos de 90 segundos",
      ],
      cluster: "hornos-pizza-exterior",
      queryES: "Witt ETNA Rotante horno pizza gas",
      queryUS: "Witt ETNA Rotante rotating pizza oven",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "hornos-pizza-electricos": [
    {
      id: "g3-ferrari-delizia-g10006",
      badge: "🏆 Rey Calidad-Precio Interior",
      title: "G3 Ferrari Delizia G10006 — Horno Eléctrico con Piedra Refractaria 400 °C",
      subtitle:
        "El clásico italiano de encimera que hornea pizzas crujientes en 4–5 minutos sin humo y sin salir de casa.",
      features: [
        "Alcanza hasta 400 °C con doble resistencia blindada de 1200 W",
        "Piedra refractaria natural de 31 cm apta también para focaccia y calzone",
        "Temporizador acústico de 5 minutos y palas de aluminio incluidas",
      ],
      cluster: "hornos-pizza-electricos",
      queryES: "G3 Ferrari Delizia G10006 horno pizza",
      queryUS: "G3 Ferrari Delizia pizza oven 400C",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "ariete-909",
      badge: "🔥 Superventas en Cocina",
      title: "Ariete 909 Pizza en 4 Minutos — Horno Eléctrico 400 °C de 5 Niveles",
      subtitle:
        "Alternativa compacta y económica con piedra refractaria tratada antiadherente para noches de pizza rápidas.",
      features: [
        "Termostato regulable en 5 posiciones hasta 400 °C con potencia de 1200 W",
        "Hornea pizzas frescas en 4 minutos y congeladas en 2 minutos",
        "Diseño compacto en rojo o negro fácil de guardar en cualquier cocina",
      ],
      cluster: "hornos-pizza-electricos",
      queryES: "Ariete 909 horno para pizza 400 grados",
      queryUS: "Ariete 909 electric pizza oven 400C",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "ooni-volt-12",
      badge: "⚡ Eléctrico Pro 450 °C",
      title: "Ooni Volt 12 — Horno Eléctrico Interior y Exterior de 450 °C",
      subtitle:
        "Auténtica pizza napolitana en 90 segundos en tu encimera con control independiente de calor superior e inferior.",
      features: [
        "Temperatura real de 450 °C en 20 minutos enchufado a toma doméstica",
        "Dial de balance térmico para alternar entre Napolitana, NY Style y Detroit",
        "Puerta de vidrio borosilicato triple y carcasa con aislamiento térmico seguro",
      ],
      cluster: "hornos-pizza-electricos",
      queryES: "Ooni Volt 12 horno de pizza electrico",
      queryUS: "Ooni Volt 12 electric pizza oven",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "piedras-y-aceros-pizza": [
    {
      id: "unicook-cordierita-38x30",
      badge: "🪨 Mejor Cordierita 15 mm",
      title: "Unicook Piedra Refractaria de Cordierita 38×30 cm (15 mm)",
      subtitle:
        "Resiste choques térmicos hasta 780 °C y absorbe la humedad de la base en hornos domésticos y barbacoas.",
      features: [
        "Cordierita de grado alimentario de 15 mm de espesor con gran inercia térmica",
        "Formato rectangular 38×30 cm que aprovecha al máximo la rejilla estándar",
        "Apta para horno eléctrico, gas y parrillas sin desprender olores",
      ],
      cluster: "piedras-y-aceros-pizza",
      queryES: "Unicook piedra pizza cordierita 38x30",
      queryUS: "Unicook heavy duty cordierite pizza stone",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "baking-steel-original",
      badge: "⚡ Conducción 18x Más Rápida",
      title: "Baking Steel Original (6 mm) — Plancha de Acero al Carbono para Pizza",
      subtitle:
        "Transfiere calor mucho más rápido que la piedra en hornos de 250 °C y dura toda la vida sin agrietarse.",
      features: [
        "Acero de 1/4 de pulgada (6 mm) precurado y prácticamente indestructible",
        "Logra bases crujientes y bordes inflados en 4–6 minutos en horno casero",
        "Ideal también para pan de masa madre, smash burgers y verduras a la plancha",
      ],
      cluster: "piedras-y-aceros-pizza",
      queryES: "plancha acero para pizza baking steel 6mm",
      queryUS: "Baking Steel Original 1/4 inch pizza steel",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "lodge-p14p3-cast-iron",
      badge: "🍳 Hierro Fundido Versátil",
      title: "Lodge P14P3 — Plancha Redonda de Hierro Fundido 14\" (35,5 cm)",
      subtitle:
        "Retención térmica brutal con asas laterales integradas para hornear pizza al estilo sartén o crujiente en horno.",
      features: [
        "Hierro fundido precurado de fabricación estadounidense listo para usar",
        "35,5 cm de diámetro perfecto para pizzas medianas y familiares",
        "Funciona en horno convencional, parrilla de gas, carbón y fuego directo",
      ],
      cluster: "piedras-y-aceros-pizza",
      queryES: "Lodge P14P3 plancha hierro fundido pizza",
      queryUS: "Lodge 14 inch cast iron baking pan P14P3",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "palas-y-accesorios-horno": [
    {
      id: "ooni-perforated-peel-12",
      badge: "🏆 Pala Perforada Ligera",
      title: "Ooni Perforated Pizza Peel 12\" — Pala de Aluminio Anodizado Perforado",
      subtitle:
        "Ranuras que eliminan el exceso de sémola o harina antes de entrar al horno para evitar sabor amargo quemado.",
      features: [
        "Hoja de aluminio anodizado con borde biselado ultrafino para deslizar sin romper",
        "Perforaciones diseñadas para liberar vapor y mantener la base seca",
        "Peso pluma y mango de nailon reforzado resistente al calor",
      ],
      cluster: "palas-y-accesorios-horno",
      queryES: "Ooni pala perforada pizza 12 pulgadas",
      queryUS: "Ooni 12 inch perforated pizza peel",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "gimetal-azzurra-peel",
      badge: "🇮🇹 Estándar de Pizzería",
      title: "Gi.Metal Azzurra — Pala Profesional Perforada Made in Italy",
      subtitle:
        "La elección de maestros pizzeros por su equilibrio, ligereza extrema y deslizamiento impecable en masas hidratadas.",
      features: [
        "Aluminio anodizado neutro de alta resistencia con perforación circular",
        "Unión reforzada de 3 remaches en línea sin vibraciones al lanzar",
        "Disponible en 30, 33 y 36 cm para hornos domésticos y profesionales",
      ],
      cluster: "palas-y-accesorios-horno",
      queryES: "Gi.Metal Azzurra pala pizza perforada",
      queryUS: "Gi.Metal Azzurra perforated pizza peel",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "ooni-turning-peel",
      badge: "🔄 Giro Preciso a 500 °C",
      title: "Ooni Turning Peel 7\" — Palín Redondo de Giro para Hornos de Alta Temperatura",
      subtitle:
        "Gira la pizza dentro del horno cada 15 segundos sin sacarla y consigue un horneado parejo sin quemar bordes.",
      features: [
        "Superficie redonda de 17 cm en aluminio anodizado perforado",
        "Mango largo para mantener la mano lejos de los 500 °C de la boca",
        "Compatible con Ooni, Gozney, Cozze, Witt y hornos de leña",
      ],
      cluster: "palas-y-accesorios-horno",
      queryES: "Ooni pala giratoria turning peel pizza",
      queryUS: "Ooni pizza turning peel 7 inch",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "bandejas-y-moldes-pizza": [
    {
      id: "lloydpans-detroit-10x14",
      badge: "🏆 Referencia Detroit-Style",
      title: "LloydPans Detroit Style 10×14\" — Molde Anodizado Duro PSTK",
      subtitle:
        "El molde profesional que crea la icónica corona de queso caramelizado (frico) sin pegarse ni requerir curado.",
      features: [
        "Revestimiento PSTK seguro para utensilios metálicos y sin PTFE tóxico",
        "Acabado oscuro anodizado que acelera el dorado crujiente de base y bordes",
        "Apilable, resistente hasta 370 °C y fácil de desmoldar al instante",
      ],
      cluster: "bandejas-y-moldes-pizza",
      queryES: "LloydPans molde pizza Detroit 10x14",
      queryUS: "LloydPans Detroit style pizza pan 10x14 PSTK",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "debuyer-acero-azul",
      badge: "🥖 Pizza Romana in Teglia",
      title: "De Buyer Bandeja Rectangular de Acero Azul — Para Pizza al Taglio",
      subtitle:
        "El secreto de las panaderías romanas para masas de 80% de hidratación con base ultracrujiente y miga ligera.",
      features: [
        "Acero azul francés de conducción térmica instantánea",
        "Bordes bajos rígidos que aguantan altas temperaturas sin deformarse",
        "Ideal para hornear pizzas rectangulares grandes en fiestas y cumpleaños",
      ],
      cluster: "bandejas-y-moldes-pizza",
      queryES: "De Buyer bandeja acero azul horno pizza",
      queryUS: "De Buyer blue steel baking sheet pan",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "wilton-perforated-14",
      badge: "✨ Económica y Crujiente",
      title: "Wilton Perfect Results 14\" — Bandeja Perforada Antiadherente",
      subtitle:
        "Circulación directa de aire bajo la masa para hornear pizzas redondas familiares en cualquier horno de cocina.",
      features: [
        "Diámetro de 35,5 cm con perforaciones uniformes anti-humedad",
        "Acero laminado en frío con revestimiento antiadherente duradero",
        "Excelente relación calidad-precio para uso semanal y eventos",
      ],
      cluster: "bandejas-y-moldes-pizza",
      queryES: "Wilton bandeja pizza perforada 35 cm",
      queryUS: "Wilton Perfect Results 14 inch perforated pizza pan",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "utensilios-masa-y-corte": [
    {
      id: "oxo-pizza-wheel-4",
      badge: "🔪 Corte Limpio en 1 Pasada",
      title: "OXO Good Grips 4\" — Rueda Cortadora de Pizza de Acero Inoxidable",
      subtitle:
        "Rueda sobredimensionada de 10 cm con mango ergonómico antideslizante y protector de pulgar integrado.",
      features: [
        "Cuchilla afilada de 10 cm que atraviesa masas gruesas sin arrastrar el queso",
        "Mango suave que absorbe la presión incluso cortando 10 pizzas en una fiesta",
        "Apta para lavavajillas y resistente a la corrosión",
      ],
      cluster: "utensilios-masa-y-corte",
      queryES: "OXO Good Grips cortador pizza rueda 10 cm",
      queryUS: "OXO Good Grips 4 inch pizza wheel",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "etekcity-lasergrip-1080",
      badge: "🎯 Indispensable 550 °C",
      title: "Etekcity Lasergrip 1080 — Termómetro Infrarrojo Láser (-50 a 550 °C)",
      subtitle:
        "Mide la temperatura exacta del centro de tu piedra refractaria en medio segundo antes de lanzar la pizza.",
      features: [
        "Rango real hasta 550 °C, imprescindible para Ooni, Gozney, Cozze y G3 Ferrari",
        "Relación distancia-punto 12:1 con puntero láser y pantalla retroiluminada",
        "Evita quemar la base por exceso de calor o dejarla cruda por falta de precalentamiento",
      ],
      cluster: "utensilios-masa-y-corte",
      queryES: "Etekcity Lasergrip 1080 termometro infrarrojo 550",
      queryUS: "Etekcity Lasergrip 1080 infrared thermometer",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "ooni-dual-platform-scales",
      badge: "⚖️ Precisión 0,1 g + 10 kg",
      title: "Ooni Dual Platform Digital Scales — Báscula Doble para Harina y Levadura",
      subtitle:
        "Pesa hasta 10 kg de harina en la plataforma grande y hasta 0,1 g de levadura o sal en la bandeja de precisión.",
      features: [
        "Doble pantalla LCD simultánea para clavar porcentajes de panadero",
        "Precisión de 0,1 g esencial para fermentaciones largas de 24–72 horas",
        "Superficie de acero inoxidable cepillado fácil de limpiar",
      ],
      cluster: "utensilios-masa-y-corte",
      queryES: "Ooni bascula digital doble plataforma pizza",
      queryUS: "Ooni dual platform digital pizza scales",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "eventos-y-servicio-pizza": [
    {
      id: "keter-unity-xl",
      badge: "🏆 Mesa Top para Hornos",
      title: "Keter Unity XL — Mesa Exterior con Encimera de Acero Inox y Almacenaje",
      subtitle:
        "La estación favorita en Amazon para apoyar hornos de pizza de 12\" y 16\" con 207 litros de almacenaje cerrado.",
      features: [
        "Encimera amplia de acero inoxidable resistente al calor y la intemperie",
        "Armario inferior de resina libre de mantenimiento para palas, cajas y accesorios",
        "Ruedas integradas, ganchos laterales y portarrollos para pizza parties",
      ],
      cluster: "eventos-y-servicio-pizza",
      queryES: "Keter Unity XL mesa barbacoa acero inoxidable",
      queryUS: "Keter Unity XL outdoor kitchen island grill table",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "ooni-topping-station",
      badge: "🍅 Barra Pizza Party",
      title: "Ooni Pizza Topping Station — Estación Gastronorm de 6 Contenedores",
      subtitle:
        "Organiza tomate, mozzarella, pepperoni y albahaca como una pizzería profesional cuando invitas a 10 o 20 personas.",
      features: [
        "Incluye 2 cubetas de 1,6 L y 4 cubetas de 0,8 L con tapas transparentes herméticas",
        "Estructura de acero con recubrimiento en polvo para encimera o exterior",
        "Cubetas aptas para nevera y lavavajillas para preparar todo horas antes",
      ],
      cluster: "eventos-y-servicio-pizza",
      queryES: "Ooni Pizza Topping Station estacion ingredientes",
      queryUS: "Ooni pizza topping station containers",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "winco-thermal-pizza-bag",
      badge: "🔥 Calor Sin Condensación",
      title: "Bolsa Térmica Profesional para Pizza 18\" (45×45 cm) con Ventilación",
      subtitle:
        "Transporta hasta 3 o 4 cajas familiares calientes a cumpleaños y reuniones sin reblandecer la corteza.",
      features: [
        "Aislamiento térmico multicapa que mantiene el calor más de 45 minutos",
        "Ojales de ventilación diseñados para liberar exceso de vapor",
        "Asas reforzadas y ventana transparente para identificar sabores",
      ],
      cluster: "eventos-y-servicio-pizza",
      queryES: "bolsa termica repartidor pizza 45x45 cm",
      queryUS: "Winco BGPZ-18 insulated pizza delivery bag",
      ctaLabel: "Ver en Amazon",
    },
  ],
};
