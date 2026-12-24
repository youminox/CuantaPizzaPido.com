#!/usr/bin/env node
/**
 * Deterministic Anti-Cannibalization SEO Plan Builder for CuantaPizzaPido.com
 * Produces EXACTLY 280 unique articles:
 * - 150 transactional (67 single-product, 32 product-type, 22 vs-comparison, 15 brand, 14 top-ranking)
 * - 130 informational (events, π·r² math, dough/hydration/fermentation, Google Trends recipes, troubleshooting)
 * - 20 images (requiresImage: true ONLY on 20 flagship transactional items, all indexed Day 1)
 * - 56 indexed Day 1 (20% — 8 active articles per each of the 7 clusters)
 * - 224 vault (80% — 56/month smooth daily Round-Robin drip over 120 days)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-24";

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

// Helper: compact definition [cluster, subtype, slug, primaryKeyword, title, metaDescription, brandsModels, visualBrief?]
const TRANSACTIONAL_SPECS = [
  // =========================================================================
  // CLUSTER 1: hornos-pizza-exterior (33 transactional: 2 top, 4 brand, 5 type, 16 single, 6 vs)
  // =========================================================================
  [
    "hornos-pizza-exterior",
    "top-ranking",
    "mejores-hornos-pizza-exterior",
    "mejores hornos de pizza para exterior",
    "Mejores Hornos de Pizza para Exterior Calidad-Precio",
    "Comparativa real de los mejores hornos de pizza para jardín y terraza en Amazon: Ooni Koda 16, Gozney Roccbox, Cozze 17 y Witt ETNA Rotante a 500 °C.",
    ["Ooni Koda 16", "Gozney Roccbox", "Witt ETNA Rotante 16", "Cozze 17 Gas", "Solo Stove Pi Prime"],
    "Sleek matte charcoal outdoor gas pizza oven firing a blistered Neapolitan margherita pizza on a sunlit stone garden patio table",
  ],
  [
    "hornos-pizza-exterior",
    "top-ranking",
    "mejores-hornos-pizza-gas-portatiles",
    "mejores hornos de pizza a gas portatiles",
    "Mejores Hornos de Pizza a Gas Portátiles en Amazon",
    "Ranking actualizado de hornos de pizza a gas portátiles que alcanzan 500 °C en 15 minutos: Ooni Koda 12, Cozze 13, Gozney Arc y Burnhard Nero.",
    ["Ooni Koda 12", "Ooni Koda 16", "Cozze 13 Gas", "Gozney Arc", "Solo Stove Pi Prime"],
    "Compact portable stainless and black gas pizza oven with visible golden rolling flame baking pizza on a wooden backyard deck",
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-koda-16-analisis-opiniones",
    "ooni koda 16 opiniones",
    "Ooni Koda 16: Análisis Real, Quemador en L y Opiniones",
    "Probamos a fondo el Ooni Koda 16 de gas: calentamiento a 500 °C, pizzas de 40 cm, consumo real, pros, contras y comparativa frente a Cozze 17 y Gozney.",
    ["Ooni Koda 16", "Cozze 17 Gas", "Gozney Arc XL"],
    "Wide-mouth matte black 16-inch gas pizza oven with glowing L-shaped side flame and large artisan pizza launching from aluminum peel",
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "gozney-roccbox-analisis-opiniones",
    "gozney roccbox analisis",
    "Gozney Roccbox: Análisis, Silicona Segura y Opiniones",
    "Todo sobre el Gozney Roccbox de gas y leña: piedra de 19 mm, carcasa Safe-Touch, temperatura real a 500 °C y duelo directo frente a Ooni Koda.",
    ["Gozney Roccbox", "Ooni Koda 12", "Ooni Karu 12G"],
    "Distinctive olive-gray domed portable pizza oven with silicone outer shell and built-in analog thermometer steaming on a rustic terrace",
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "witt-etna-rotante-16-analisis",
    "witt etna rotante 16 opiniones",
    "Witt ETNA Rotante 16: Análisis de Piedra Giratoria",
    "Análisis técnico del Witt ETNA Rotante 16 con piedra giratoria 360° y quemador booster inferior: ¿merece la pena frente a Gozney Arc XL y Ooni Koda 16?",
    ["Witt ETNA Rotante 16", "Gozney Arc XL", "Ooni Koda 16"],
    "Modern curved graphite outdoor pizza oven showcasing a rotating round cordierite stone spinning a golden pizza under bright U-shaped flames",
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-koda-12-analisis-opiniones",
    "ooni koda 12 analisis",
    "Ooni Koda 12: Análisis Completo, Pros y Contras",
    "Review detallada del Ooni Koda 12 portátil a gas: ligereza de 9,25 kg, pizzas de 30 cm en 60 segundos, regulador ES/Latam y rivales directos en Amazon.",
    ["Ooni Koda 12", "Cozze 13 Gas", "Solo Stove Pi Prime"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-karu-12g-analisis-opiniones",
    "ooni karu 12g opiniones",
    "Ooni Karu 12G: Análisis Multicombustible y Puerta Vidrio",
    "Evaluamos el Ooni Karu 12G con puerta de borosilicato ClearView y uso con leña, carbón o gas: rendimiento real, termómetro integrado y comparativa.",
    ["Ooni Karu 12G", "Ooni Koda 12", "Burnhard Nero"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-karu-16-analisis-opiniones",
    "ooni karu 16 analisis",
    "Ooni Karu 16: Análisis del Horno Multicombustible XL",
    "Análisis a fondo del Ooni Karu 16 recomendado por la AVPN: puerta con bisagra, termómetro digital, cocción con leña o gas y comparativa frente a Koda 16.",
    ["Ooni Karu 16", "Ooni Koda 16", "Gozney Arc XL"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-fyra-12-pellets-analisis",
    "ooni fyra 12 pellets opiniones",
    "Ooni Fyra 12 de Pellets: Análisis, Sabor y Opiniones",
    "¿Conviene el Ooni Fyra 12 de pellets de madera dura? Analizamos encendido, control de tiro en chimenea, sabor ahumado y alternativas a gas.",
    ["Ooni Fyra 12", "Burnhard Nero", "Ooni Karu 12G"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ooni-koda-2-max-analisis",
    "ooni koda 2 max analisis",
    "Ooni Koda 2 Max (24 Pulgadas): Análisis Dual-Zone",
    "Todo sobre el gigante Ooni Koda 2 Max con doble zona de fuego para hornear pizzas NY de 50 cm o dos pizzas simultáneas en fiestas y eventos.",
    ["Ooni Koda 2 Max", "Ooni Koda 16", "Gozney Arc XL"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "gozney-arc-xl-analisis-opiniones",
    "gozney arc xl opiniones",
    "Gozney Arc XL: Análisis de Llama Lateral y Opiniones",
    "Evaluamos el Gozney Arc XL de 16 pulgadas: quemador lateral tipo leña, termómetro digital, boca ancha y comparativa frente a Witt ETNA y Ooni Koda 16.",
    ["Gozney Arc XL", "Witt ETNA Rotante 16", "Ooni Koda 16"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "gozney-arc-analisis-opiniones",
    "gozney arc 14 analisis",
    "Gozney Arc (14 Pulgadas): Análisis y Diferencias vs XL",
    "Análisis detallado del Gozney Arc compacto de 14 pulgadas: espacio interior real, retención de piedra y cuándo elegirlo frente al Roccbox o Arc XL.",
    ["Gozney Arc", "Gozney Roccbox", "Gozney Arc XL"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "cozze-13-gas-horno-pizza-analisis",
    "cozze 13 horno pizza gas opiniones",
    "Cozze 13 a Gas: Análisis de Calidad-Precio en Amazon",
    "Probamos el horno danés Cozze 13 pulgadas a gas: boca de 34 cm, piedra de cordierita gruesa, encendido piezoeléctrico y comparativa frente a Ooni Koda 12.",
    ["Cozze 13 Gas", "Ooni Koda 12", "Vevor Horno Pizza Gas 12"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "cozze-17-gas-horno-pizza-analisis",
    "cozze 17 horno pizza gas analisis",
    "Cozze 17 a Gas: Análisis para Pizzas Familiares 42 cm",
    "Análisis completo del Cozze 17 con quemador en U de 8 kW: cómo hornea pizzas de 42 cm sin pagar el sobreprecio de gamas premium.",
    ["Cozze 17 Gas", "Ooni Koda 16", "Witt ETNA Rotante 16"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "ninja-woodfire-oo101eu-analisis",
    "ninja woodfire horno pizza oo101eu",
    "Ninja Woodfire OO101EU: Horno Pizza y Ahumador 8 en 1",
    "Review del Ninja Woodfire Outdoor Oven (OO101EU): electricidad exterior hasta 370 °C + ahumado real con pellets para pizzas NY, artesanales y asados.",
    ["Ninja Woodfire OO101EU", "Ooni Volt 12", "Ooni Fyra 12"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "solo-stove-pi-prime-analisis",
    "solo stove pi prime opiniones",
    "Solo Stove Pi Prime: Análisis de Horno Demi-Dome a Gas",
    "Evaluamos el Solo Stove Pi Prime a gas propano: calentamiento rápido en 15 minutos, diseño panorámico Demi-Dome y comparativa con Ooni Koda 12.",
    ["Solo Stove Pi Prime", "Ooni Koda 12", "Gozney Roccbox"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "burnhard-nero-horno-pizza-analisis",
    "burnhard nero horno pizza opiniones",
    "Burnhard Nero: Análisis de Horno de Pellets, Leña y Gas",
    "Todo sobre el Burnhard Nero en acero inoxidable: kit de pellets y adaptador de gas opcional, piedra de cordierita y comparativa frente a Ooni Karu 12G.",
    ["Burnhard Nero", "Ooni Karu 12G", "Ooni Fyra 12"],
  ],
  [
    "hornos-pizza-exterior",
    "single-product",
    "vevor-horno-pizza-gas-12-analisis",
    "vevor horno pizza gas 12 pulgadas",
    "Vevor Horno de Pizza a Gas 12\": Análisis Económico",
    "¿Merece la pena el horno de pizza portátil Vevor a gas de 12 pulgadas? Probamos su quemador, retención térmica y diferencia real frente a Cozze y Ooni.",
    ["Vevor Horno Pizza Gas 12", "Cozze 13 Gas", "Ooni Koda 12"],
  ],
  [
    "hornos-pizza-exterior",
    "brand",
    "hornos-pizza-ooni-comparativa-modelos",
    "hornos de pizza ooni comparativa",
    "Hornos de Pizza Ooni: Comparativa de Toda la Gama",
    "Guía definitiva de la marca Ooni en Amazon: diferencias reales entre Koda 12, Koda 16, Karu 12G, Karu 16, Fyra 12 y Volt 12 según tu espacio.",
    ["Ooni Koda 12", "Ooni Koda 16", "Ooni Karu 12G", "Ooni Fyra 12", "Ooni Volt 12"],
  ],
  [
    "hornos-pizza-exterior",
    "brand",
    "hornos-pizza-gozney-modelos",
    "hornos de pizza gozney modelos",
    "Hornos Gozney: Roccbox, Arc, Arc XL y Tread Comparados",
    "Comparativa completa del catálogo Gozney disponible en Amazon: aislamiento térmico, llama lateral, portabilidad y cuál merece la inversión.",
    ["Gozney Roccbox", "Gozney Arc", "Gozney Arc XL", "Gozney Tread"],
  ],
  [
    "hornos-pizza-exterior",
    "brand",
    "hornos-pizza-cozze-comparativa",
    "hornos de pizza cozze comparativa",
    "Hornos de Pizza Cozze: Gama 13\", 17\", Giratorio y Eléctrico",
    "Analizamos todos los hornos Cozze de exterior e interior: relación calidad-precio frente a Ooni y qué modelo elegir según el tamaño de tu familia.",
    ["Cozze 13 Gas", "Cozze 17 Gas", "Cozze 13 Giratorio", "Cozze 13 Eléctrico"],
  ],
  [
    "hornos-pizza-exterior",
    "brand",
    "hornos-pizza-witt-etna-modelos",
    "hornos witt etna comparativa",
    "Hornos Witt ETNA: Rotante vs Fermo vs Piccolo",
    "Comparativa completa de los hornos daneses Witt ETNA en Amazon: piedra giratoria automática, doble quemador booster y diferencias entre 13 y 16 pulgadas.",
    ["Witt ETNA Rotante 16", "Witt ETNA Fermo 16", "Witt Piccolo Rotante 13"],
  ],
  [
    "hornos-pizza-exterior",
    "product-type",
    "hornos-pizza-pellets-madera",
    "hornos de pizza de pellets de madera",
    "Mejores Hornos de Pizza de Pellets y Leña en Amazon",
    "Comparativa de hornos de pellets y madera dura para auténtico sabor ahumado: Ooni Fyra 12, Burnhard Nero, Big Horn Outdoors y Vevor Pellets.",
    ["Ooni Fyra 12", "Burnhard Nero", "Big Horn Outdoors", "Vevor Pellets 12"],
  ],
  [
    "hornos-pizza-exterior",
    "product-type",
    "hornos-pizza-piedra-giratoria",
    "hornos de pizza con piedra giratoria",
    "Mejores Hornos de Pizza con Piedra Giratoria Automática",
    "Olvídate de quemar los bordes: analizamos los mejores hornos con plato giratorio motorizado en Amazon (Witt ETNA Rotante, Cozze Rotating y Mimiuo).",
    ["Witt ETNA Rotante 16", "Cozze 13 Giratorio", "Witt Piccolo Rotante 13", "Mimiuo Giratorio"],
  ],
  [
    "hornos-pizza-exterior",
    "product-type",
    "hornos-pizza-multicombustible-lena-gas",
    "hornos de pizza multicombustible lena y gas",
    "Mejores Hornos de Pizza Multicombustible (Leña y Gas)",
    "Ventajas y mejores modelos híbridos que funcionan con leña, carbón o quemador de gas: Ooni Karu 12G, Ooni Karu 16, Gozney Roccbox y Burnhard Nero.",
    ["Ooni Karu 12G", "Ooni Karu 16", "Gozney Roccbox", "Burnhard Nero"],
  ],
  [
    "hornos-pizza-exterior",
    "product-type",
    "hornos-pizza-16-pulgadas-grandes",
    "hornos de pizza 16 pulgadas familiares",
    "Mejores Hornos de Pizza de 16 Pulgadas (40 cm Familiares)",
    "Si cocinas para grupos y fiestas, necesitas 40 cm de boca: comparamos Ooni Koda 16, Gozney Arc XL, Cozze 17 y Witt ETNA Rotante 16.",
    ["Ooni Koda 16", "Gozney Arc XL", "Cozze 17 Gas", "Witt ETNA Rotante 16"],
  ],
  [
    "hornos-pizza-exterior",
    "product-type",
    "hornos-pizza-exterior-baratos-menos-250",
    "hornos de pizza exterior baratos menos de 250 euros",
    "Mejores Hornos de Pizza Exterior Baratos (Menos de 250 €)",
    "Selección probada de hornos portátiles económicos de gas y pellets que realmente superan los 430 °C sin vaciar tu presupuesto: Cozze, Vevor y Big Horn.",
    ["Cozze 13 Gas", "Vevor Horno Pizza Gas 12", "Big Horn Outdoors", "Mimiuo 12"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "ooni-koda-12-vs-ooni-koda-16",
    "ooni koda 12 vs ooni koda 16",
    "Ooni Koda 12 vs Ooni Koda 16: ¿Cuál Merece la Pena?",
    "Duelo cara a cara entre Ooni Koda 12 y Koda 16: quemador trasero vs en L, pizzas de 30 vs 40 cm, consumo de gas, peso y cuál comprar según tu grupo.",
    ["Ooni Koda 12", "Ooni Koda 16"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "ooni-koda-16-vs-gozney-roccbox",
    "ooni koda 16 vs gozney roccbox",
    "Ooni Koda 16 vs Gozney Roccbox: Comparativa Definitiva",
    "Enfrentamos los dos reyes de Amazon: tamaño familiar de 16\" del Ooni Koda 16 frente a la piedra de 19 mm y silicona segura del Gozney Roccbox.",
    ["Ooni Koda 16", "Gozney Roccbox"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "ooni-karu-12g-vs-ooni-koda-12",
    "ooni karu 12g vs ooni koda 12",
    "Ooni Karu 12G vs Ooni Koda 12: ¿Gas Puro o Leña Híbrida?",
    "Comparamos el Ooni Karu 12G con puerta de vidrio frente a la rapidez del Ooni Koda 12 a gas: tiempo de encendido, limpieza y coste total con accesorios.",
    ["Ooni Karu 12G", "Ooni Koda 12"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "gozney-arc-xl-vs-witt-etna-rotante",
    "gozney arc xl vs witt etna rotante",
    "Gozney Arc XL vs Witt ETNA Rotante 16: Duelo Premium",
    "Llama lateral tradicional con termómetro digital frente a piedra giratoria 360° con booster inferior: comparativa técnica para elegir tu horno 16\".",
    ["Gozney Arc XL", "Witt ETNA Rotante 16"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "cozze-17-vs-ooni-koda-16",
    "cozze 17 vs ooni koda 16",
    "Cozze 17 vs Ooni Koda 16: ¿Compensa Pagar la Diferencia?",
    "Enfrentamos el Cozze 17 a gas con el Ooni Koda 16 en temperatura real, quemador en U vs L, dimensiones de piedra y precio final en Amazon.",
    ["Cozze 17 Gas", "Ooni Koda 16"],
  ],
  [
    "hornos-pizza-exterior",
    "vs-comparison",
    "ninja-woodfire-vs-ooni-fyra-12",
    "ninja woodfire vs ooni fyra 12",
    "Ninja Woodfire OO101EU vs Ooni Fyra 12: Eléctrico vs Pellets",
    "Multifunción eléctrica con ahumado controlado frente a horno portátil de pellets a 500 °C: qué formato encaja mejor con tu terraza.",
    ["Ninja Woodfire OO101EU", "Ooni Fyra 12"],
  ],

  // =========================================================================
  // CLUSTER 2: hornos-pizza-electricos (26 transactional: 2 top, 3 brand, 4 type, 12 single, 5 vs)
  // =========================================================================
  [
    "hornos-pizza-electricos",
    "top-ranking",
    "mejores-hornos-pizza-electricos-casa",
    "mejores hornos de pizza electricos para casa",
    "Mejores Hornos de Pizza Eléctricos para Casa (400–450 °C)",
    "Comparativa real de hornos de pizza eléctricos para cocinar en interior sin humo: G3 Ferrari Delizia, Ariete 909, Unold Luigi, Ooni Volt 12 y Sage Pizzaiolo.",
    ["G3 Ferrari Delizia G10006", "Ariete 909", "Unold Luigi 68816", "Ooni Volt 12", "Sage Smart Oven Pizzaiolo"],
    "Sleek countertop red and stainless electric pizza oven open on a bright modern kitchen marble counter revealing a bubbling stone-baked pizza",
  ],
  [
    "hornos-pizza-electricos",
    "top-ranking",
    "mejores-hornos-pizza-sobremesa-calidad-precio",
    "mejores hornos de pizza sobremesa calidad precio",
    "Mejores Hornos de Pizza de Sobremesa Calidad-Precio",
    "Los mejores mini hornos redondos con piedra refractaria para pisos sin terraza: análisis de Ariete 909, G3 Ferrari Delizia, Spice Caliente y Cecotec.",
    ["G3 Ferrari Delizia G10006", "Ariete 909", "Ariete 919", "Spice Caliente 1200W", "Princess 115001"],
    "Compact circular tabletop electric pizza maker with natural refractory stone baking a crispy thin pizza beside fresh basil on a light oak counter",
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "g3-ferrari-delizia-g10006-analisis",
    "g3 ferrari delizia g10006 opiniones",
    "G3 Ferrari Delizia G10006: Análisis Real a 400 °C",
    "Análisis profundo del icónico G3 Ferrari Delizia G10006: piedra refractaria de 31 cm, tiempos de horneado en 4–5 minutos, trucos de uso y comparativa.",
    ["G3 Ferrari Delizia G10006", "Ariete 909", "G3 Ferrari Napoletana G10032"],
    "Classic Italian round red countertop electric pizza oven with hinged dome open over a hot refractory stone and crispy margherita pizza",
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "ariete-909-horno-pizza-analisis",
    "ariete 909 horno pizza opiniones",
    "Ariete 909 Pizza en 4 Minutos: Análisis y Opiniones",
    "Probamos el Ariete 909 de 1200 W y 400 °C: piedra antiadherente, 5 niveles de potencia, pros, contras reales y comparativa frente al G3 Ferrari Delizia.",
    ["Ariete 909", "G3 Ferrari Delizia G10006", "Ariete 919"],
    "Bright matte crimson electric tabletop pizza oven with wooden paddles beside it on a sunlit Mediterranean apartment kitchen counter",
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "g3-ferrari-napoletana-g10032-analisis",
    "g3 ferrari napoletana g10032",
    "G3 Ferrari Napoletana G10032: Doble Piedra Refractaria",
    "Todo sobre el G3 Ferrari G10032 con doble piedra refractaria extraíble: diferencias clave frente al Delizia G10006 para pizzas, calzone y pan pita.",
    ["G3 Ferrari Napoletana G10032", "G3 Ferrari Delizia G10006", "Ariete 927"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "ariete-919-da-gennaro-analisis",
    "ariete 919 da gennaro opiniones",
    "Ariete 919 Da Gennaro: Análisis y Diferencias vs 909",
    "Evaluamos el Ariete 919 de 400 °C con ventana y piedra refractaria mejorada: en qué supera al Ariete 909 y si merece el salto de precio en Amazon.",
    ["Ariete 919", "Ariete 909", "G3 Ferrari Delizia G10006"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "ooni-volt-12-horno-electrico-analisis",
    "ooni volt 12 opiniones",
    "Ooni Volt 12: Análisis del Horno Eléctrico 450 °C",
    "Review técnica del Ooni Volt 12 para interior y exterior: 450 °C en 20 minutos, dial de balance superior/inferior, consumo eléctrico y duelo vs Sage Pizzaiolo.",
    ["Ooni Volt 12", "Sage Smart Oven Pizzaiolo", "Unold Luigi 68816"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "sage-smart-oven-pizzaiolo-analisis",
    "sage smart oven pizzaiolo opiniones",
    "Sage The Smart Oven Pizzaiolo (BPZ820): Análisis Pro",
    "Analizamos el horno eléctrico de encimera más preciso (Breville / Sage Pizzaiolo): sistema Element iQ, modos preprogramados y comparativa con Ooni Volt 12.",
    ["Sage Smart Oven Pizzaiolo", "Ooni Volt 12", "Unold Luigi 68816"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "unold-luigi-68816-horno-pizza-analisis",
    "unold luigi 68816 opiniones",
    "Unold Luigi 68816 (450 °C): El Eléctrico Revelación",
    "Por qué el Unold Luigi de 450 °C y doble control independiente arrasa en Amazon Europa: piedra de cordierita, cámara cerrada y precio imbatible.",
    ["Unold Luigi 68816", "Ooni Volt 12", "Cozze 13 Eléctrico"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "cozze-13-electrico-horno-pizza-analisis",
    "cozze 13 electrico opiniones",
    "Cozze 13 Eléctrico (90354): Análisis 2200 W para Balcón",
    "Evaluamos el Cozze 13 Eléctrico de 2200 W con termómetro digital frontal: ideal para terrazas y balcones donde no permiten gas ni humo.",
    ["Cozze 13 Eléctrico", "Ooni Volt 12", "Unold Luigi 68816"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "cuisinart-cpz-120-indoor-pizza-oven",
    "cuisinart cpz 120 horno pizza electrico",
    "Cuisinart CPZ-120 Indoor Pizza Oven: Análisis 400 °C",
    "Análisis del horno eléctrico de interior Cuisinart CPZ-120 muy popular en Amazon USA/Latam: piedra de 12,5 pulgadas, filtro de humo activo y tiempos reales.",
    ["Cuisinart CPZ-120", "Chefman Home Slice", "Ooni Volt 12"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "chefman-home-slice-horno-pizza-analisis",
    "chefman home slice pizza oven opiniones",
    "Chefman Home Slice 800 °F: Análisis Eléctrico Interior",
    "Probamos el Chefman Home Slice eléctrico de 425 °C en Amazon: doble resistencia controlada, puerta de cristal y comparativa con Unold Luigi y Cuisinart.",
    ["Chefman Home Slice", "Cuisinart CPZ-120", "Unold Luigi 68816"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "spice-caliente-horno-pizza-analisis",
    "spice caliente horno pizza 1200w",
    "Spice Caliente 1200W: Análisis de Horno 400 °C Barato",
    "Review honesta del Spice Caliente italiano con piedra refractaria de 32 cm: rendimiento real frente a Ariete 909 y G3 Ferrari Delizia.",
    ["Spice Caliente 1200W", "Ariete 909", "G3 Ferrari Delizia G10006"],
  ],
  [
    "hornos-pizza-electricos",
    "single-product",
    "princess-115001-pizza-maker-analisis",
    "princess 115001 pizza maker opiniones",
    "Princess 115001 Pizza Maker: Análisis y Para Quién Es",
    "Analizamos el Princess 115001 de 1450 W: placa antiadherente rápida para masas finas y congeladas frente a los hornos de piedra de 400 °C.",
    ["Princess 115001", "Cecotec Fun Pizza&Co", "Ariete 909"],
  ],
  [
    "hornos-pizza-electricos",
    "brand",
    "hornos-pizza-g3-ferrari-comparativa",
    "hornos pizza g3 ferrari modelos",
    "Hornos de Pizza G3 Ferrari: Delizia vs Napoletana vs Pizzeria",
    "Guía completa de la gama G3 Ferrari en Amazon: diferencias entre G10006, G10032 y G10150, repuestos de piedra y cuál elegir para tu cocina.",
    ["G3 Ferrari Delizia G10006", "G3 Ferrari Napoletana G10032", "G3 Ferrari Pizzeria Snack"],
  ],
  [
    "hornos-pizza-electricos",
    "brand",
    "hornos-pizza-ariete-comparativa",
    "hornos pizza ariete modelos",
    "Hornos de Pizza Ariete: 909 vs 919 vs 927 Doble Piedra",
    "Comparamos todos los hornos eléctricos de pizza Ariete disponibles en Amazon: temperatura real, tipo de piedra y cuál conviene más.",
    ["Ariete 909", "Ariete 919", "Ariete 927"],
  ],
  [
    "hornos-pizza-electricos",
    "brand",
    "hornos-pizza-unold-luigi-gama",
    "hornos pizza unold luigi don luigi",
    "Hornos Eléctricos Unold: Luigi vs Don Luigi vs Alfredo",
    "Análisis de la gama Unold de 450 °C en Amazon Europa: por qué se han convertido en la alternativa calidad-precio favorita al Ooni Volt 12.",
    ["Unold Luigi 68816", "Unold Don Luigi", "Unold Alfredo"],
  ],
  [
    "hornos-pizza-electricos",
    "product-type",
    "hornos-pizza-electricos-450-grados-interior",
    "hornos de pizza electricos 450 grados interior",
    "Mejores Hornos Eléctricos de 450 °C para Pizza Napolitana",
    "Selección exclusiva de hornos eléctricos domésticos con cámara cerrada que alcanzan 450 °C reales: Ooni Volt 12, Unold Luigi, Chefman y Sage Pizzaiolo.",
    ["Ooni Volt 12", "Unold Luigi 68816", "Sage Smart Oven Pizzaiolo", "Chefman Home Slice"],
  ],
  [
    "hornos-pizza-electricos",
    "product-type",
    "hornos-pizza-electricos-baratos-menos-120",
    "hornos de pizza electricos baratos menos de 120 euros",
    "Mejores Hornos de Pizza Eléctricos por Menos de 120 €",
    "Modelos económicos de sobremesa con piedra refractaria real para hacer pizza casera en 4 minutos: Ariete 909, G3 Ferrari Delizia y Spice Caliente.",
    ["Ariete 909", "G3 Ferrari Delizia G10006", "Spice Caliente 1200W", "Cecotec Fun Pizza&Co"],
  ],
  [
    "hornos-pizza-electricos",
    "product-type",
    "hornos-pizza-doble-piedra-refractaria",
    "hornos de pizza doble piedra refractaria",
    "Mejores Hornos de Pizza con Doble Piedra Refractaria",
    "Ventajas reales de la doble piedra para calzone, focaccia, piadina y pizzas rellenas: comparamos G3 Ferrari Napoletana G10032 y Ariete 927.",
    ["G3 Ferrari Napoletana G10032", "Ariete 927", "G3 Ferrari Delizia G10006"],
  ],
  [
    "hornos-pizza-electricos",
    "product-type",
    "hornos-sobremesa-multifuncion-con-piedra-pizza",
    "hornos de sobremesa multifuncion con funcion pizza",
    "Mejores Hornos de Sobremesa Multifunción con Piedra Pizza",
    "Si buscas un horno compacto para tostar, asar, airfry y hornear pizzas crujientes: Sage Smart Oven Air Fryer Pro, Ninja Foodi y Cecotec Bake&Toast.",
    ["Sage Smart Oven Air Fryer Pro", "Ninja Woodfire OO101EU", "Cuisinart CPZ-120"],
  ],
  [
    "hornos-pizza-electricos",
    "vs-comparison",
    "ariete-909-vs-g3-ferrari-delizia",
    "ariete 909 vs g3 ferrari delizia",
    "Ariete 909 vs G3 Ferrari Delizia G10006: ¿Cuál Comprar?",
    "El gran duelo de hornos de pizza de 400 °C en Amazon: comparamos piedra natural vs tratada, tiempo de horneado, limpieza, durabilidad y precio.",
    ["Ariete 909", "G3 Ferrari Delizia G10006"],
  ],
  [
    "hornos-pizza-electricos",
    "vs-comparison",
    "ooni-volt-12-vs-sage-pizzaiolo",
    "ooni volt 12 vs sage pizzaiolo",
    "Ooni Volt 12 vs Sage Smart Oven Pizzaiolo: Duelo 450 °C",
    "Enfrentamos los dos hornos eléctricos domésticos de gama alta más deseados: potencia bruta y uso mixto del Volt 12 frente a la precisión Element iQ de Sage.",
    ["Ooni Volt 12", "Sage Smart Oven Pizzaiolo"],
  ],
  [
    "hornos-pizza-electricos",
    "vs-comparison",
    "unold-luigi-vs-g3-ferrari-delizia",
    "unold luigi vs g3 ferrari delizia",
    "Unold Luigi 450 °C vs G3 Ferrari Delizia: ¿Merece el Salto?",
    "Comparamos un horno eléctrico de cámara cerrada de 450 °C con control dual frente al clásico redondo de 400 °C en resultados de masa napolitana.",
    ["Unold Luigi 68816", "G3 Ferrari Delizia G10006"],
  ],
  [
    "hornos-pizza-electricos",
    "vs-comparison",
    "ariete-909-vs-ariete-919",
    "ariete 909 vs ariete 919",
    "Ariete 909 vs Ariete 919 Da Gennaro: Diferencias Reales",
    "Tabla comparativa exacta entre Ariete 909 y 919: materiales de la piedra, diseño de tapa, estabilidad térmica y cuál compensa más en Amazon.",
    ["Ariete 909", "Ariete 919"],
  ],
  [
    "hornos-pizza-electricos",
    "vs-comparison",
    "cozze-electrico-vs-ooni-volt-12",
    "cozze electrico vs ooni volt 12",
    "Cozze 13 Eléctrico vs Ooni Volt 12: Exterior vs Interior",
    "Dos hornos eléctricos de 450 °C muy distintos: uno pensado para terraza/balcón a mitad de precio y otro homologado para encimera interior.",
    ["Cozze 13 Eléctrico", "Ooni Volt 12"],
  ],

  // =========================================================================
  // CLUSTER 3: piedras-y-aceros-pizza (22 transactional: 2 top, 2 brand, 5 type, 10 single, 3 vs)
  // =========================================================================
  [
    "piedras-y-aceros-pizza",
    "top-ranking",
    "mejores-piedras-refractarias-pizza-cordierita",
    "mejores piedras refractarias para pizza cordierita",
    "Mejores Piedras Refractarias de Cordierita para Pizza",
    "Comparativa de las piedras de cordierita mejor valoradas en Amazon para horno doméstico y barbacoa: Unicook 38×30, Hans Grill, Blumtal y Weber GBS.",
    ["Unicook Cordierita 38x30", "Hans Grill Piedra + Pala", "Blumtal Cordierita", "Navaris XL", "Weber GBS 8836"],
    "Thick rectangular natural beige cordierite pizza stone resting inside a glowing warm home oven with a freshly blistered artisan pizza",
  ],
  [
    "piedras-y-aceros-pizza",
    "top-ranking",
    "mejores-aceros-para-pizza-baking-steel",
    "mejores aceros para pizza baking steel",
    "Mejores Aceros para Pizza (Baking Steel) en Amazon",
    "Por qué una plancha de acero al carbono de 6–8 mm supera a la piedra en hornos de 250 °C: comparativa de Baking Steel Original, NerdChef y Lodge.",
    ["Baking Steel Original", "NerdChef Steel Stone", "Chef Pomodoro Pizza Steel", "Lodge P14P3"],
    "Heavy dark seasoned carbon baking steel plate on a warm timber kitchen counter next to semolina flour and a crispy golden New York style pizza",
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "unicook-piedra-cordierita-38x30-analisis",
    "unicook piedra pizza cordierita opiniones",
    "Unicook Piedra de Cordierita 38×30 cm: Análisis 15 mm",
    "Evaluamos la piedra refractaria Unicook de 15 mm: resistencia al choque térmico de 780 °C, retención de calor y cómo rinde en hornos convencionales.",
    ["Unicook Cordierita 38x30", "Hans Grill Piedra + Pala", "Blumtal Cordierita"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "hans-grill-piedra-pizza-pala-analisis",
    "hans grill piedra pizza opiniones",
    "Hans Grill Kit Piedra Refractaria + Pala: Análisis Real",
    "Review del pack superventas Hans Grill en Amazon: grosor real de la cordierita, calidad de la pala de madera incluida y comparativa con Blumtal.",
    ["Hans Grill Piedra + Pala", "Blumtal Cordierita", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "blumtal-piedra-pizza-cordierita-analisis",
    "blumtal piedra pizza opiniones",
    "Blumtal Piedra de Pizza con Pala: Análisis y Opiniones",
    "Analizamos la piedra rectangular Blumtal de 38×30 cm en Amazon España: tiempos de precalentamiento, acabado anti-humedad y cuidados.",
    ["Blumtal Cordierita", "Hans Grill Piedra + Pala", "Navaris XL"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "navaris-piedra-pizza-cordierita-analisis",
    "navaris piedra pizza cordierita",
    "Navaris Piedra Refractaria XL: Análisis para Horno y BBQ",
    "Todo sobre la piedra Navaris de cordierita con soporte y cortador: opciones redondas y rectangulares, durabilidad y relación calidad-precio.",
    ["Navaris Piedra Cordierita XL", "Blumtal Cordierita", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "weber-8836-piedra-pizza-gbs-analisis",
    "weber 8836 piedra pizza opiniones",
    "Weber GBS 8836 Piedra para Pizza: Análisis para Barbacoa",
    "Probamos la piedra de cordierita Weber Gourmet BBQ System con asas metálicas: compatibilidad con parrillas de carbón y gas y resultados de horneado.",
    ["Weber GBS 8836", "Burnhard Piedra Cordierita", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "lodge-p14p3-plancha-hierro-fundido-pizza",
    "lodge p14p3 plancha hierro fundido pizza",
    "Lodge P14P3 (14\"): Plancha de Hierro Fundido para Pizza",
    "Análisis a fondo de la plancha redonda de hierro fundido Lodge P14P3: 35,5 cm indestructibles para horno, parrilla y pizza en sartén.",
    ["Lodge P14P3", "Baking Steel Original", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "baking-steel-original-analisis-opiniones",
    "baking steel original opiniones",
    "Baking Steel Original (6 mm): Análisis del Acero Pionero",
    "Review completa del Baking Steel Original de 1/4 de pulgada: conductividad térmica 18 veces superior a la piedra, peso real y curado.",
    ["Baking Steel Original", "NerdChef Steel Stone", "Lodge P14P3"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "nerdchef-steel-stone-analisis",
    "nerdchef steel stone opiniones",
    "NerdChef Steel Stone (6 mm y 9,5 mm): Análisis Técnico",
    "Analizamos la gama NerdChef Steel Stone en Amazon: diferencias entre 1/4\" y 3/8\" de espesor, agarres mecanizados y comparación frente a Baking Steel.",
    ["NerdChef Steel Stone", "Baking Steel Original", "Chef Pomodoro Pizza Steel"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "pizzacraft-thermabond-piedra-pizza",
    "pizzacraft thermabond piedra pizza",
    "Pizzacraft ThermaBond 15\": Análisis de Piedra Cordierita",
    "Evaluamos la piedra redonda Pizzacraft ThermaBond popular en Amazon USA/Latam: resistencia térmica, porosidad para bases crujientes y mantenimiento.",
    ["Pizzacraft ThermaBond 15", "Old Stone Round 16", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "single-product",
    "old-stone-oven-piedra-pizza-16",
    "old stone pizza stone 16 opiniones",
    "Old Stone Pizza Kitchen 16\": Análisis para Pizzas Grandes",
    "Review de la piedra extragrande Old Stone de 40 cm (16 pulgadas) con nervaduras inferiores para distribución homogénea del calor.",
    ["Old Stone Round 16", "Pizzacraft ThermaBond 15", "Unicook Cordierita 38x30"],
  ],
  [
    "piedras-y-aceros-pizza",
    "brand",
    "piedras-pizza-unicook-y-hans-grill",
    "piedras pizza unicook vs hans grill",
    "Piedras de Pizza Unicook y Hans Grill: Guía de Medidas",
    "Cómo elegir entre los formatos redondos, rectangulares y extra-gruesos (15–20 mm) de Unicook y Hans Grill según el tamaño interno de tu horno.",
    ["Unicook Cordierita 38x30", "Hans Grill Piedra + Pala", "Burnhard Piedra Cordierita"],
  ],
  [
    "piedras-y-aceros-pizza",
    "brand",
    "lodge-hierro-fundido-para-pizza",
    "lodge hierro fundido pizza modelos",
    "Hierro Fundido Lodge para Pizza: Plancha P14P3 vs Sartén",
    "Guía completa de las piezas Lodge ideales para pizza casera (plancha P14P3 de 14\", sartén L10SK3 de 12\" y combo cooker): usos y curado.",
    ["Lodge P14P3", "Lodge L10SK3 12 pulgadas", "Lodge Dual Handle Pan"],
  ],
  [
    "piedras-y-aceros-pizza",
    "product-type",
    "piedras-pizza-rectangulares-grandes-38x30",
    "piedras pizza rectangulares grandes 38x30",
    "Mejores Piedras de Pizza Rectangulares (38×30 y 40×30 cm)",
    "Por qué el formato rectangular aprovecha mejor el horno doméstico para pizzas familiares, focaccia y pan: comparativa Unicook, Blumtal y Burnhard.",
    ["Unicook Cordierita 38x30", "Blumtal Cordierita", "Burnhard Piedra Cordierita", "Hans Grill Piedra + Pala"],
  ],
  [
    "piedras-y-aceros-pizza",
    "product-type",
    "piedras-refractarias-para-barbacoa",
    "piedras refractarias para barbacoa gas y carbon",
    "Mejores Piedras Refractarias para Barbacoa de Gas y Carbón",
    "Modelos de cordierita gruesa que aguantan el fuego directo de parrillas Weber, Napoleon y Char-Broil sin fisurarse por choque térmico.",
    ["Weber GBS 8836", "Unicook Cordierita 38x30", "Burnhard Piedra Cordierita", "Navaris XL"],
  ],
  [
    "piedras-y-aceros-pizza",
    "product-type",
    "planchas-acero-carbono-6mm-vs-8mm-pizza",
    "plancha acero carbono 6mm 8mm pizza",
    "Acero para Pizza de 6 mm vs 8 mm: Mejores Planchas",
    "Qué grosor de acero al carbono elegir según cuántas pizzas seguidas horneas en fiestas y qué modelos destacan por acabado y precio en Amazon.",
    ["Baking Steel Original", "NerdChef Steel Stone", "Chef Pomodoro Pizza Steel"],
  ],
  [
    "piedras-y-aceros-pizza",
    "product-type",
    "planchas-hierro-fundido-pizza-horno",
    "plancha hierro fundido para pizza al horno",
    "Mejores Planchas y Sartenes de Hierro Fundido para Pizza",
    "Comparativa de superficies de hierro fundido para pizza estilo sartén (Pan Pizza) y base crujiente: Lodge P14P3, Victoria y Camp Chef.",
    ["Lodge P14P3", "Victoria Hierro Fundido 13", "Lodge L10SK3"],
  ],
  [
    "piedras-y-aceros-pizza",
    "product-type",
    "kits-piedra-refractaria-con-pala-madera",
    "kit piedra refractaria pizza con pala incluida",
    "Mejores Kits de Piedra para Pizza con Pala Incluida",
    "Packs completos de iniciación con piedra de cordierita + pala de bambú + cortador que ahorran hasta un 30% frente a comprar suelto en Amazon.",
    ["Hans Grill Piedra + Pala", "Blumtal Cordierita", "Navaris XL"],
  ],
  [
    "piedras-y-aceros-pizza",
    "vs-comparison",
    "piedra-cordierita-vs-acero-baking-steel",
    "piedra refractaria vs acero para pizza",
    "Piedra de Cordierita vs Acero (Baking Steel): Cuál Comprar",
    "Comparativa técnica definitiva para horno casero de 250 °C: tiempo de horneado, textura de base, precio, peso y durabilidad real.",
    ["Unicook Cordierita 38x30", "Baking Steel Original", "NerdChef Steel Stone"],
  ],
  [
    "piedras-y-aceros-pizza",
    "vs-comparison",
    "baking-steel-original-vs-nerdchef",
    "baking steel original vs nerdchef steel stone",
    "Baking Steel Original vs NerdChef Steel Stone: Duelo Real",
    "Enfrentamos los dos aceros para pizza más vendidos en Amazon: acabado precurado, bordes, grosores disponibles y relación calidad-precio.",
    ["Baking Steel Original", "NerdChef Steel Stone"],
  ],
  [
    "piedras-y-aceros-pizza",
    "vs-comparison",
    "hans-grill-vs-blumtal-piedra-pizza",
    "hans grill vs blumtal piedra pizza",
    "Hans Grill vs Blumtal: ¿Qué Kit de Piedra Comprar?",
    "Comparamos dos de los kits de cordierita más populares en Amazon España: grosor real de la piedra, resistencia a grietas y calidad de la pala.",
    ["Hans Grill Piedra + Pala", "Blumtal Cordierita"],
  ],

  // =========================================================================
  // CLUSTER 4: palas-y-accesorios-horno (18 transactional: 2 top, 2 brand, 4 type, 8 single, 2 vs)
  // =========================================================================
  [
    "palas-y-accesorios-horno",
    "top-ranking",
    "mejores-palas-para-pizza-aluminio-madera",
    "mejores palas para pizza aluminio y madera",
    "Mejores Palas para Pizza (Aluminio Perforado y Madera)",
    "Comparativa de las mejores palas para lanzar y sacar pizza sin que se pegue: Gi.Metal Azzurra, Ooni Perforated, Gozney Balance y Chef Pomodoro.",
    ["Ooni Perforated Peel 12", "Gi.Metal Azzurra", "Gozney Balance Peel", "Ooni Bamboo Peel", "Chef Pomodoro Plegable"],
    "Precision perforated anodized aluminum pizza peel resting beside a warm bamboo peel dusted with fine semolina on a slate worktop",
  ],
  [
    "palas-y-accesorios-horno",
    "top-ranking",
    "mejores-palines-giro-turning-peel-pizza",
    "mejores palines de giro turning peel pizza",
    "Mejores Palines de Giro (Turning Peel) para Horno Pizza",
    "Cómo girar pizzas a 500 °C en segundos sin sacarlas del horno: comparativa de Ooni Turning Peel, Gozney Turning Peel, Gi.Metal y Lilly Codroipo.",
    ["Ooni Turning Peel 7", "Gozney Turning Peel", "Gi.Metal Palín Azzurra", "Lilly Codroipo"],
    "Round perforated metal pizza turning peel rotating a blistered sourdough pizza inside a bright wood-fired oven opening",
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "ooni-perforated-pizza-peel-analisis",
    "ooni perforated pizza peel opiniones",
    "Ooni Perforated Pizza Peel (12\" y 14\"): Análisis Real",
    "Evaluamos la pala perforada de aluminio anodizado Ooni: eliminación de exceso de harina, borde biselado ultrafino y qué talla elegir para tu horno.",
    ["Ooni Perforated Peel 12", "Gi.Metal Azzurra", "Gozney Balance Peel"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "ooni-bamboo-pizza-peel-analisis",
    "ooni bamboo pizza peel opiniones",
    "Ooni Bamboo Pizza Peel: Análisis de Pala de Bambú",
    "Por qué la pala de bambú Ooni facilita estirar y lanzar pizzas de alta hidratación sin que se peguen, y cuándo complementarla con una metálica.",
    ["Ooni Bamboo Peel", "Ooni Perforated Peel 12", "Chef Pomodoro Bambú"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "ooni-turning-peel-analisis",
    "ooni turning peel opiniones",
    "Ooni Turning Peel 7\": Análisis de Pala Giratoria",
    "Review del palín de giro Ooni de 17 cm en aluminio anodizado: longitud de mango, maniobrabilidad en hornos de 12\" y 16\" y rivales directos.",
    ["Ooni Turning Peel 7", "Gozney Turning Peel", "Gi.Metal Palín"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "gozney-balance-placement-peel-analisis",
    "gozney balance placement peel opiniones",
    "Gozney Balance Placement Peel: Análisis Ergonómico",
    "Probamos la pala perforada Gozney Balance con mango de madera de haya certificada: equilibrio de peso, deslizamiento y comparativa con Ooni.",
    ["Gozney Balance Peel", "Ooni Perforated Peel 12", "Gi.Metal Azzurra"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "gimetal-azzurra-pala-perforada-analisis",
    "gi metal azzurra pala pizza opiniones",
    "Gi.Metal Azzurra Perforada: Análisis de Pala Profesional",
    "Análisis a fondo de la mítica pala italiana Gi.Metal Azzurra en Amazon: remaches en línea, flexibilidad exacta y por qué es el estándar de pizzería.",
    ["Gi.Metal Azzurra", "Lilly Codroipo Sole Mio", "Ooni Perforated Peel 12"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "lilly-codroipo-sole-mio-pala-analisis",
    "lilly codroipo pala pizza opiniones",
    "Lilly Codroipo Sole Mio: Análisis de Pala Italiana Pro",
    "Evaluamos la pala profesional Lilly Codroipo fabricada en Italia: diseño de perforación, rigidez frente a masas cargadas y duelo con Gi.Metal.",
    ["Lilly Codroipo Sole Mio", "Gi.Metal Azzurra", "Ooni Perforated Peel 12"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "chef-pomodoro-pala-aluminio-plegable",
    "chef pomodoro pala pizza plegable",
    "Chef Pomodoro Pala de Aluminio Plegable: Análisis",
    "Review de la pala metálica con mango abatible Chef Pomodoro en Amazon: solución compacta para cocinas pequeñas y hornos convencionales.",
    ["Chef Pomodoro Pala Plegable", "Eppicotispai Pala Aluminio", "Ooni Perforated Peel 12"],
  ],
  [
    "palas-y-accesorios-horno",
    "single-product",
    "ooni-pizza-oven-brush-cepillo-horno",
    "ooni pizza oven brush cepillo piedra",
    "Ooni Pizza Oven Brush: Cepillo 2 en 1 con Raspador",
    "Analizamos el cepillo de cerdas de acero inoxidable y raspador Ooni para limpiar ceniza y restos de queso sobre piedras refractarias calientes.",
    ["Ooni Pizza Oven Brush", "Gozney Oven Brush", "Cepillo Latón Horno Pizza"],
  ],
  [
    "palas-y-accesorios-horno",
    "brand",
    "palas-profesionales-gimetal-amazon",
    "palas pizza gi metal amazon modelos",
    "Palas Gi.Metal en Amazon: Azzurra vs Alice vs Evoluzione",
    "Guía completa de la marca italiana Gi.Metal: diferencias entre sus líneas de aluminio anodizado, palines de giro y cepillos de latón.",
    ["Gi.Metal Azzurra", "Gi.Metal Alice", "Gi.Metal Evoluzione"],
  ],
  [
    "palas-y-accesorios-horno",
    "brand",
    "palas-y-accesorios-oficiales-ooni",
    "accesorios oficiales ooni amazon",
    "Accesorios Oficiales Ooni: Qué Comprar y Qué Ahorrarte",
    "Repasamos palas, fundas impermeables, termómetro IR, cepillo y mesa modular Ooni para saber qué accesorios oficiales merecen la pena.",
    ["Ooni Perforated Peel 12", "Ooni Turning Peel 7", "Ooni Bamboo Peel", "Ooni Pizza Oven Brush"],
  ],
  [
    "palas-y-accesorios-horno",
    "product-type",
    "palas-aluminio-perforadas-12-14-pulgadas",
    "palas de aluminio perforadas pizza 12 y 14 pulgadas",
    "Mejores Palas de Aluminio Perforadas (30 a 36 cm)",
    "Ventajas de la hoja perforada para sacudir sémola sobrante y evitar sabor amargo: selección de modelos duraderos en 12\" y 14\".",
    ["Ooni Perforated Peel 12", "Gi.Metal Azzurra", "Gozney Balance Peel", "Lilly Codroipo"],
  ],
  [
    "palas-y-accesorios-horno",
    "product-type",
    "palas-madera-bambu-armar-pizza",
    "palas de madera y bambu para armar pizza",
    "Mejores Palas de Madera y Bambú para Lanzar Pizza",
    "Por qué la madera absorbe humedad y evita que la masa hidratada se pegue al montar ingredientes: comparativa de Ooni Bamboo, Eppicotispai y madera de abedul.",
    ["Ooni Bamboo Peel", "Eppicotispai Pala Madera", "American Metalcraft Wooden Peel"],
  ],
  [
    "palas-y-accesorios-horno",
    "product-type",
    "palas-pizza-mango-plegable-cocinas-pequenas",
    "palas de pizza con mango plegable",
    "Mejores Palas para Pizza con Mango Plegable en Amazon",
    "Ideales para guardar en cualquier cajón sin perder estabilidad al hornear sobre piedra o acero en el horno de casa.",
    ["Chef Pomodoro Pala Plegable", "Pizzacraft Folding Peel", "Navaris Pala Plegable"],
  ],
  [
    "palas-y-accesorios-horno",
    "product-type",
    "cepillos-laton-acero-limpiar-piedra-pizza",
    "cepillos para limpiar piedra de horno de pizza",
    "Mejores Cepillos con Raspador para Piedras de Pizza",
    "Comparativa de cepillos de latón suave y acero inoxidable con mango largo para limpiar soleras de 400–500 °C sin rayar la cordierita.",
    ["Ooni Pizza Oven Brush", "Gi.Metal Cepillo Latón", "Gozney Oven Brush"],
  ],
  [
    "palas-y-accesorios-horno",
    "vs-comparison",
    "ooni-perforated-peel-vs-gimetal-azzurra",
    "ooni perforated peel vs gi metal azzurra",
    "Ooni Perforated Peel vs Gi.Metal Azzurra: ¿Cuál Elegir?",
    "Enfrentamos la pala perforada estrella de Ooni contra la profesional italiana Gi.Metal Azzurra en peso, deslizamiento, mango y durabilidad.",
    ["Ooni Perforated Peel 12", "Gi.Metal Azzurra"],
  ],
  [
    "palas-y-accesorios-horno",
    "vs-comparison",
    "pala-aluminio-perforada-vs-pala-madera",
    "pala pizza aluminio vs madera cual comprar",
    "Pala de Aluminio Perforada vs Pala de Madera: Cuál Comprar",
    "Cuándo conviene lanzar con madera y sacar con aluminio, y cuál es la mejor opción si solo quieres comprar una pala en Amazon.",
    ["Ooni Perforated Peel 12", "Ooni Bamboo Peel"],
  ],

  // =========================================================================
  // CLUSTER 5: bandejas-y-moldes-pizza (17 transactional: 2 top, 2 brand, 4 type, 7 single, 2 vs)
  // =========================================================================
  [
    "bandejas-y-moldes-pizza",
    "top-ranking",
    "mejores-bandejas-para-pizza-horno",
    "mejores bandejas para pizza al horno",
    "Mejores Bandejas para Pizza al Horno (Perforadas y Acero)",
    "Comparativa real de bandejas para conseguir base crujiente en horno doméstico: Wilton Perforated, De Buyer Acero Azul, USA Pan y Kaiser.",
    ["Wilton Perfect Results 14", "De Buyer Acero Azul", "USA Pan Pizza Pan", "Kaiser La Forme Plus", "Cuisinart Perforated 14"],
    "Collection of dark perforated baking pizza trays and blue steel rectangular sheet pans arranged on a sunlit artisanal kitchen table",
  ],
  [
    "bandejas-y-moldes-pizza",
    "top-ranking",
    "mejores-moldes-pizza-detroit-chicago",
    "mejores moldes para pizza estilo detroit y chicago",
    "Mejores Moldes para Pizza Estilo Detroit y Chicago Deep Dish",
    "Análisis de los moldes profundos que logran costra de queso caramelizado (frico) sin pegarse: LloydPans 10×14 PSTK y Chicago Metallic Deep Dish.",
    ["LloydPans Detroit 10x14 PSTK", "Chicago Metallic Deep Dish 14", "LloydPans Sicilian Pan", "De Buyer Acero Azul"],
    "Deep dark anodized rectangular Detroit-style pizza pan holding a golden square pizza with crispy caramelized cheddar cheese edges",
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "lloydpans-molde-pizza-detroit-10x14-analisis",
    "lloydpans detroit pizza pan 10x14",
    "LloydPans Detroit Style 10×14\" PSTK: Análisis Completo",
    "Por qué el molde de aluminio anodizado duro LloydPans 10×14\" es la referencia mundial para pizza estilo Detroit sin necesidad de curado.",
    ["LloydPans Detroit 10x14 PSTK", "De Buyer Acero Azul", "Chicago Metallic Deep Dish 14"],
    "Close-up editorial shot of a hard-anodized rectangular Detroit pizza pan freshly pulled from the oven with crispy lacy cheese crust and pepperoni cups",
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "chicago-metallic-deep-dish-14-analisis",
    "chicago metallic deep dish pizza pan opiniones",
    "Chicago Metallic Deep Dish 14\": Análisis Molde Chicago",
    "Probamos el molde hondo de 35 cm Chicago Metallic Professional para auténtica pizza estilo Chicago Deep Dish y tartas saladas.",
    ["Chicago Metallic Deep Dish 14", "LloydPans Deep Dish", "Wilton Perfect Results 14"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "debuyer-bandeja-acero-azul-pizza-romana",
    "de buyer bandeja acero azul pizza",
    "De Buyer Bandeja Acero Azul: Para Pizza Romana in Teglia",
    "Análisis de la chapa francesa De Buyer en acero azul: conductividad extrema para pizza al taglio al 80% de hidratación, curado y cuidados.",
    ["De Buyer Acero Azul", "LloydPans Detroit 10x14 PSTK", "USA Pan Pizza Pan"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "wilton-perfect-results-bandeja-perforada",
    "wilton bandeja pizza perforada opiniones",
    "Wilton Perfect Results 14\": Bandeja Perforada Económica",
    "Evaluamos la bandeja perforada antiadherente Wilton de 35,5 cm: durabilidad del recubrimiento, crujido real y alternativas en Amazon.",
    ["Wilton Perfect Results 14", "Cuisinart Perforated 14", "USA Pan Pizza Pan"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "usa-pan-aluminized-steel-pizza-pan",
    "usa pan pizza pan opiniones",
    "USA Pan Bandeja de Acero Aluminizado: Análisis Corrugado",
    "Review de la bandeja americana USA Pan con superficie ondulada Americoat antiadherente: flujo de aire inferior y resistencia a deformaciones.",
    ["USA Pan Pizza Pan", "Wilton Perfect Results 14", "Kaiser La Forme Plus"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "american-metalcraft-pizza-screen-rejilla",
    "american metalcraft pizza screen rejilla",
    "American Metalcraft Pizza Screen: Rejilla de Pizzería",
    "Cómo funciona la malla de aluminio sin costuras (12\", 14\" y 16\") usada en pizzerías para hornear bases secas y crujientes sin pala.",
    ["American Metalcraft Pizza Screen", "Pizzacraft Pizza Screen", "Wilton Perfect Results 14"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "single-product",
    "kaiser-la-forme-plus-bandeja-pizza",
    "kaiser bandeja pizza opiniones",
    "Kaiser Bandeja para Pizza Perforada: Calidad Alemana",
    "Analizamos la bandeja perforada Kaiser en Amazon Europa: recubrimiento cerámico Kairamic resistente a cortes y distribución pareja del calor.",
    ["Kaiser La Forme Plus", "Wilton Perfect Results 14", "Dr. Oetker Esmaltada"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "brand",
    "moldes-lloydpans-amazon-comparativa",
    "moldes pizza lloydpans amazon",
    "Moldes LloydPans en Amazon: Detroit, Sicilian y Deep Dish",
    "Guía completa de la marca estadounidense LloydPans: qué es el acabado PSTK, tamaños (8×10\" vs 10×14\") y cómo mantenerlos como nuevos.",
    ["LloydPans Detroit 10x14 PSTK", "LloydPans Detroit 8x10", "LloydPans Sicilian Pan", "LloydPans Deep Dish"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "brand",
    "bandejas-debuyer-acero-azul-horno",
    "de buyer bandejas horno acero azul",
    "Bandejas de Acero Azul De Buyer: Tamaños y Usos Pizza",
    "Comparativa de chapas rectangulares y redondas De Buyer para pizza romana al taglio, focaccia genovesa y pan de masa madre.",
    ["De Buyer Acero Azul 40x30", "De Buyer Bandeja Redonda", "De Buyer Perforada"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "product-type",
    "bandejas-perforadas-pizza-crujiente",
    "bandejas perforadas para pizza crujiente",
    "Mejores Bandejas Perforadas para Pizza en Horno Casero",
    "Selección de bandejas con microperforaciones que evacuan vapor para masas crujientes: Wilton, Cuisinart, Kaiser y Tefal Crispybake.",
    ["Wilton Perfect Results 14", "Cuisinart Perforated 14", "Kaiser La Forme Plus", "Tefal Crispybake"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "product-type",
    "mallas-rejillas-aluminio-pizza-screens",
    "rejillas aluminio para pizza screens",
    "Mejores Rejillas de Aluminio (Pizza Screens) en Amazon",
    "Ventajas de hornear sobre malla metálica sin bordes para pizzas familiares de 36 y 40 cm: cómo curarlas y mejores marcas de hostelería.",
    ["American Metalcraft Pizza Screen", "Pizzacraft Pizza Screen", "New Star Foodservice Screen"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "product-type",
    "moldes-acero-azul-pizza-romana-focaccia",
    "moldes acero azul pizza romana in teglia",
    "Mejores Moldes de Acero Azul para Pizza Romana y Focaccia",
    "Qué diferencia al acero azul italiano/francés del aluminio común al hornear masas al 80% de hidratación y qué medidas caben en tu horno.",
    ["De Buyer Acero Azul", "Bandeja Acero Azul 40x30", "LloydPans Sicilian Pan"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "product-type",
    "soportes-multicapa-hornear-varias-pizzas",
    "soporte multicapa hornear varias pizzas horno",
    "Mejores Racks y Soportes para Hornear 3 o 4 Pizzas a la Vez",
    "Organiza cumpleaños sin eternizar el horneado: analizamos torres de bandejas perforadas apilables para hornos domésticos de 60 cm.",
    ["Torre 4 Bandejas Pizza Horno", "Wilton Perfect Results 14", "Kaiser Bandejas Apilables"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "vs-comparison",
    "lloydpans-detroit-vs-debuyer-acero-azul",
    "lloydpans vs de buyer acero azul pizza",
    "LloydPans PSTK vs De Buyer Acero Azul: ¿Qué Molde Elegir?",
    "Comodidad sin curado ni óxido frente a chapa tradicional francesa para pizza romana in teglia: comparativa de dorado, peso y precio.",
    ["LloydPans Detroit 10x14 PSTK", "De Buyer Acero Azul"],
  ],
  [
    "bandejas-y-moldes-pizza",
    "vs-comparison",
    "rejilla-pizza-screen-vs-bandeja-perforada",
    "rejilla pizza screen vs bandeja perforada",
    "Rejilla Pizza Screen vs Bandeja Perforada: Cuál Cruje Más",
    "Comparamos el flujo de aire directo de una malla de aluminio profesional frente a una bandeja perforada antiadherente en hornos de 250 °C.",
    ["American Metalcraft Pizza Screen", "Wilton Perfect Results 14"],
  ],

  // =========================================================================
  // CLUSTER 6: utensilios-masa-y-corte (22 transactional: 2 top, 2 brand, 5 type, 10 single, 3 vs)
  // =========================================================================
  [
    "utensilios-masa-y-corte",
    "top-ranking",
    "mejores-cortadores-de-pizza-profesionales",
    "mejores cortadores de pizza profesionales",
    "Mejores Cortadores de Pizza (Rueda, Mezzaluna y Tijeras)",
    "Guía comparativa de cortadores que no arrastran el queso: OXO Good Grips 4\", Checkered Chef Mezzaluna 14\", Dreamfarm Scizza y KitchenAid.",
    ["OXO Good Grips 4 Pizza Wheel", "Checkered Chef Mezzaluna", "Dreamfarm Scizza", "KitchenAid Classic Wheel", "Chef Pomodoro Rocker"],
    "Overhead culinary flat-lay of a large curved stainless mezzaluna pizza rocker and heavy-duty steel wheel slicing a bubbling pepperoni pizza on acacia wood",
  ],
  [
    "utensilios-masa-y-corte",
    "top-ranking",
    "mejores-cajas-fermentacion-masa-pizza",
    "mejores cajas de fermentacion masa pizza",
    "Mejores Cajas de Fermentación para Bolas de Masa de Pizza",
    "Mantén tus bollos sin costra seca en nevera 24–72 horas: comparativa de Ooni Dough Proofing Trays, Babadoh silicona, Gozney y cajas 40×30 cm.",
    ["Ooni Pizza Dough Proofing Trays", "Babadoh Silicona", "Gozney Dough Tray", "Cajas Polipropileno 40x30"],
    "Stackable translucent food-grade pizza dough proofing box open on a clean wooden bench displaying six plump airy fermented dough balls",
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "oxo-good-grips-cortador-pizza-4-pulgadas",
    "oxo good grips cortador pizza opiniones",
    "OXO Good Grips 4\" Pizza Wheel: Análisis del Cortador Rey",
    "Por qué la rueda de acero inoxidable de 10 cm de OXO Good Grips lidera las ventas en Amazon: filo duradero, agarre suave y protector de dedo.",
    ["OXO Good Grips 4 Pizza Wheel", "KitchenAid Classic Wheel", "Checkered Chef Mezzaluna"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "dreamfarm-scizza-tijeras-pizza-analisis",
    "dreamfarm scizza tijeras pizza opiniones",
    "Dreamfarm Scizza: Análisis de Tijeras con Espátula",
    "Evaluamos las tijeras australianas Dreamfarm Scizza con base de nailon anti-rayaduras: corte limpio sin dañar bandejas antiadherentes ni piedras.",
    ["Dreamfarm Scizza", "Arcos Tijeras Pizza", "OXO Good Grips 4 Pizza Wheel"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "checkered-chef-mezzaluna-cortador-pizza",
    "checkered chef mezzaluna cortador pizza",
    "Checkered Chef Mezzaluna Rocker 14\": Análisis Real",
    "Review del cuchillo basculante de 35 cm con funda protectora Checkered Chef: corta pizzas familiares de un golpe limpio sin mover los ingredientes.",
    ["Checkered Chef Mezzaluna", "Chef Pomodoro Rocker 14", "OXO Good Grips 4 Pizza Wheel"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "etekcity-lasergrip-1080-termometro-pizza",
    "etekcity lasergrip 1080 termometro pizza",
    "Etekcity Lasergrip 1080 (-50 a 550 °C): Análisis Pizza",
    "Por qué el termómetro láser Etekcity 1080 es el accesorio más rentable para Ooni, Gozney y piedras de cordierita: precisión a 450 °C y precio.",
    ["Etekcity Lasergrip 1080", "ThermoPro TP30", "Ooni Infrared Thermometer"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "thermopro-tp30-termometro-infrarrojo",
    "thermopro tp30 termometro infrarrojo opiniones",
    "ThermoPro TP30 (550 °C): Termómetro Láser Emisividad",
    "Evaluamos el ThermoPro TP30 con ajuste de emisividad para medir con exactitud tanto piedras de cordierita como aceros oscuros de cocción.",
    ["ThermoPro TP30", "Etekcity Lasergrip 1080", "Ooni Infrared Thermometer"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "ooni-dual-platform-digital-scales-analisis",
    "ooni dual platform digital scales opiniones",
    "Ooni Dual Platform Scales: Báscula 0,1 g + 10 kg",
    "Review completa de la báscula doble plataforma de Ooni: pesa harina y agua al gramo mientras mide levadura y sal a la décima de gramo.",
    ["Ooni Dual Platform Scales", "My Weigh KD-8000", "KitchenTour 0.1g"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "ooni-pizza-dough-proofing-trays-analisis",
    "ooni pizza dough proofing trays opiniones",
    "Ooni Dough Proofing Trays: Cajas de Fermentación",
    "Analizamos el set de 2 cajas apilables de fermentación Ooni con tapas transparentes: capacidad real para 12 bollos y encaje en neveras europeas.",
    ["Ooni Pizza Dough Proofing Trays", "Gozney Dough Tray", "Babadoh Silicona"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "babadoh-moldes-silicona-fermentacion",
    "babadoh fermentacion masa pizza opiniones",
    "Babadoh Contenedores de Silicona: Fermentar en Nevera",
    "Si tu nevera es pequeña y no cabe una caja de 40×30 cm, analizamos los recipientes individuales de silicona Babadoh aptos para nevera y congelador.",
    ["Babadoh Silicona", "Ooni Pizza Dough Proofing Trays", "Gozney Dough Tray"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "harina-caputo-pizzeria-00-analisis",
    "harina caputo pizzeria 00 opiniones",
    "Harina Caputo Pizzeria 00 (Azul): Análisis W260–270",
    "Todo sobre la harina napolitana más buscada en Amazon: fuerza W, proteína 12,5%, hidratación ideal (60–68%) y tiempos óptimos de fermentación.",
    ["Caputo Pizzeria 00", "Caputo Cuoco Roja", "Caputo Nuvola"],
  ],
  [
    "utensilios-masa-y-corte",
    "single-product",
    "harina-caputo-fioreglut-sin-gluten-analisis",
    "harina caputo fioreglut sin gluten pizza",
    "Caputo Fioreglut Sin Gluten: Análisis para Pizza Celíaca",
    "Evaluamos la harina italiana Caputo Fioreglut certificada sin gluten: por qué logra bordes aireados y elasticidad real en fiestas inclusivas.",
    ["Caputo Fioreglut Sin Gluten", "Caputo Pizzeria 00", "Schär Mix B"],
  ],
  [
    "utensilios-masa-y-corte",
    "brand",
    "utensilios-oxo-good-grips-para-pizza",
    "utensilios oxo good grips pizza",
    "Utensilios OXO Good Grips para Pizza: Rueda, Rasqueta y Más",
    "Repasamos las herramientas clave de OXO Good Grips en Amazon: cortador de 4\", rasqueta de acero graduada, brocha de silicona y báscula extraíble.",
    ["OXO Good Grips 4 Pizza Wheel", "OXO Multi-Purpose Scraper", "OXO Báscula 5 kg"],
  ],
  [
    "utensilios-masa-y-corte",
    "brand",
    "harinas-mulino-caputo-amazon-guia",
    "harinas caputo tipos cual comprar",
    "Harinas Mulino Caputo en Amazon: Azul, Roja, Nuvola y Más",
    "Guía definitiva para elegir la harina Caputo exacta según las horas de fermentación y tu horno: Pizzeria, Cuoco, Nuvola, Manitoba y Fioreglut.",
    ["Caputo Pizzeria 00", "Caputo Cuoco Roja", "Caputo Nuvola", "Caputo Fioreglut Sin Gluten"],
  ],
  [
    "utensilios-masa-y-corte",
    "product-type",
    "cortadores-mezzaluna-basculantes-pizza",
    "cortador pizza mezzaluna basculante",
    "Mejores Cortadores Mezzaluna Basculantes de 35 cm",
    "Por qué las pizzerías prefieren la hoja curva de doble asa para porciones perfectas en 2 segundos: Checkered Chef, Chef Pomodoro y Eppicotispai.",
    ["Checkered Chef Mezzaluna", "Chef Pomodoro Rocker 14", "Eppicotispai Mezzaluna"],
  ],
  [
    "utensilios-masa-y-corte",
    "product-type",
    "tijeras-para-pizza-con-espatula",
    "tijeras para cortar pizza con espatula",
    "Mejores Tijeras para Cortar Pizza con Base Espátula",
    "Corta y sirve cada porción con una sola mano sin rayar tu bandeja: comparamos Dreamfarm Scizza, Arcos y modelos desmontables de acero inox.",
    ["Dreamfarm Scizza", "Arcos Tijeras Pizza", "Westmark Tijeras Pizza"],
  ],
  [
    "utensilios-masa-y-corte",
    "product-type",
    "termometros-infrarrojos-550-grados-horno-pizza",
    "termometro infrarrojo horno pizza 550 grados",
    "Mejores Termómetros Láser Infrarrojos para Piedra de Pizza",
    "Evita comprar un termómetro de 380 °C que se queda corto: modelos de hasta 550 °C probados para hornos Ooni, Gozney y piedra refractaria.",
    ["Etekcity Lasergrip 1080", "ThermoPro TP30", "Ooni Infrared Thermometer"],
  ],
  [
    "utensilios-masa-y-corte",
    "product-type",
    "basculas-precision-01g-levadura-masa-pizza",
    "bascula precision 0.1g levadura pizza",
    "Mejores Básculas de Precisión 0,1 g para Masa y Levadura",
    "Cuando fermentas 48 horas necesitas pesar 0,8 g de levadura exacta: comparamos Ooni Dual Platform, KitchenTour 0,1 g y My Weigh KD-8000.",
    ["Ooni Dual Platform Scales", "My Weigh KD-8000", "KitchenTour 0.1g", "Etekcity Cocina"],
  ],
  [
    "utensilios-masa-y-corte",
    "product-type",
    "rasquetas-espatulas-acero-bolear-masa",
    "rasqueta acero inoxidable masa pizza",
    "Mejores Rasquetas y Espátulas para Dividir y Bolear Masa",
    "Herramientas esenciales para cortar bollos con peso exacto y levantar masa de alta hidratación de la caja sin desgasificar.",
    ["OXO Multi-Purpose Scraper", "Gi.Metal Espátula Masa", "Babadoh Rasqueta"],
  ],
  [
    "utensilios-masa-y-corte",
    "vs-comparison",
    "cortador-mezzaluna-vs-rueda-vs-tijeras",
    "mezzaluna vs rueda cortador vs tijeras pizza",
    "Mezzaluna vs Rueda OXO vs Tijeras Scizza: ¿Qué Corta Mejor?",
    "Enfrentamos los tres sistemas de corte de pizza en masas finas napolitanas, bordes altos y estilo Detroit para saber cuál rinde más en fiestas.",
    ["Checkered Chef Mezzaluna", "OXO Good Grips 4 Pizza Wheel", "Dreamfarm Scizza"],
  ],
  [
    "utensilios-masa-y-corte",
    "vs-comparison",
    "ooni-dual-scale-vs-bascula-01g-economica",
    "ooni dual scale vs bascula 0.1g",
    "Ooni Dual Platform Scales vs Pack 2 Básculas Económicas",
    "¿Compensa pagar por la báscula doble de Ooni frente a combinar una báscula normal de 5 kg con una báscula de bolsillo de 0,01 g?",
    ["Ooni Dual Platform Scales", "KitchenTour 0.1g", "Etekcity Cocina"],
  ],
  [
    "utensilios-masa-y-corte",
    "vs-comparison",
    "caputo-pizzeria-azul-vs-caputo-cuoco-roja",
    "caputo pizzeria azul vs caputo cuoco roja",
    "Caputo Pizzeria (Azul) vs Caputo Cuoco (Roja): Cuál Elegir",
    "Comparativa técnica de fuerza W, absorción de agua y horas de maduración entre los dos sacos estrella de Mulino Caputo en Amazon.",
    ["Caputo Pizzeria 00", "Caputo Cuoco Roja"],
  ],

  // =========================================================================
  // CLUSTER 7: eventos-y-servicio-pizza (12 transactional: 2 top, 5 type, 4 single, 1 vs)
  // =========================================================================
  [
    "eventos-y-servicio-pizza",
    "top-ranking",
    "mejores-mesas-exteriores-hornos-pizza",
    "mejores mesas exteriores para hornos de pizza",
    "Mejores Mesas Exteriores y Carritos para Hornos de Pizza",
    "Estaciones resistentes al calor y la intemperie para apoyar tu Ooni, Gozney o Cozze: comparativa de Keter Unity XL, Ooni Modular Table y NUUK.",
    ["Keter Unity XL", "Ooni Modular Table Large", "NUUK Mesa Acero Inox", "Cozze Mesa Exterior"],
    "Outdoor stainless steel top prep table on a sunlit patio holding a compact pizza oven, stacked peels, bowls of basil and mozzarella",
  ],
  [
    "eventos-y-servicio-pizza",
    "top-ranking",
    "mejores-bolsas-termicas-transporte-pizza",
    "mejores bolsas termicas para pizza",
    "Mejores Bolsas Térmicas para Transportar Pizzas Calientes",
    "Lleva cajas de 40×40 y 45×45 cm a fiestas sin humedecer la corteza: analizamos Winco BGPZ-18, Veno, PrimeMatik y bolsas ventiladas en Amazon.",
    ["Winco BGPZ-18", "Veno Bolsa Térmica Pizza", "PrimeMatik Bolsa Reparto", "Lacor Bolsa Térmica"],
    "Insulated heavy-duty matte charcoal thermal pizza delivery carrier open on a wooden dining table holding stacked warm craft pizza boxes",
  ],
  [
    "eventos-y-servicio-pizza",
    "single-product",
    "keter-unity-xl-mesa-exterior-horno-pizza",
    "keter unity xl mesa horno pizza opiniones",
    "Keter Unity XL: Análisis de la Mesa Top para Hornos Pizza",
    "Por qué la Keter Unity XL con encimera de acero inox y 207 L de almacenaje es la estación exterior más recomendada en Amazon para Ooni y Cozze.",
    ["Keter Unity XL", "Ooni Modular Table Large", "NUUK Mesa Acero Inox"],
  ],
  [
    "eventos-y-servicio-pizza",
    "single-product",
    "ooni-pizza-topping-station-analisis",
    "ooni pizza topping station opiniones",
    "Ooni Pizza Topping Station: Barra de Ingredientes Party",
    "Evaluamos la estación de 6 cubetas Gastronorm con tapa de Ooni: organización impecable de ingredientes cuando horneas para 10 o 20 invitados.",
    ["Ooni Pizza Topping Station", "Estación Condimentos Gastronorm", "Ooni Modular Table Large"],
  ],
  [
    "eventos-y-servicio-pizza",
    "single-product",
    "ooni-modular-table-large-analisis",
    "ooni modular table large opiniones",
    "Ooni Modular Table (Large y Medium): Análisis Acero Inox",
    "Review de la mesa oficial de acero al carbono y superficie inox de Ooni: estabilidad para Koda 16 / Karu 16, ruedas bloqueables y ganchos.",
    ["Ooni Modular Table Large", "Keter Unity XL", "NUUK Mesa Acero Inox"],
  ],
  [
    "eventos-y-servicio-pizza",
    "single-product",
    "winco-bgpz-18-bolsa-termica-pizza",
    "winco bolsa termica pizza opiniones",
    "Winco BGPZ-18 (18\"): Análisis Bolsa Térmica Profesional",
    "Probamos la bolsa térmica profesional Winco de 45×45 cm con ventilación anti-vapor: capacidad para 3–4 pizzas familiares calientes.",
    ["Winco BGPZ-18", "Veno Bolsa Térmica Pizza", "PrimeMatik Bolsa Reparto"],
  ],
  [
    "eventos-y-servicio-pizza",
    "product-type",
    "tapetes-calentadores-electricos-pizza-fiestas",
    "tapete calentador comida electrico fiestas pizza",
    "Mejores Tapetes Calentadores Eléctricos para Fiestas Pizza",
    "Mantén las porciones de pizza crujientes y calientes durante horas en cumpleaños y reuniones de empresa con bandejas y tapetes de silicona.",
    ["Tapete Calentador Silicona Enrollable", "Salton Bandeja Calentadora", "Proctor Silex Buffet Warmer"],
  ],
  [
    "eventos-y-servicio-pizza",
    "product-type",
    "estaciones-ingredientes-topping-station-pizza",
    "estacion ingredientes pizza topping station",
    "Mejores Estaciones de Ingredientes para Noches Pizza Party",
    "Bandejas refrigeradas y barras con cubetas Gastronorm en Amazon para que cada invitado monte su propia pizza sin desorden en la cocina.",
    ["Ooni Pizza Topping Station", "Bandeja Refrigerada Condimentos 6 Cubetas", "Cubetas Gastronorm 1/6"],
  ],
  [
    "eventos-y-servicio-pizza",
    "product-type",
    "tablas-madera-guias-cortar-porciones-pizza",
    "tabla madera pizza con guias porciones",
    "Mejores Tablas de Madera con Guías para Cortar Porciones",
    "Sirve y corta exactamente 6 u 8 porciones idénticas en cumpleaños y reuniones con tablas de bambú y acacia ranuradas de 35 y 40 cm.",
    ["Tabla Bambú Pizza Ranurada 38 cm", "Tabla Acacia 40 cm con Mango", "Eppicotispai Tabla Pizza"],
  ],
  [
    "eventos-y-servicio-pizza",
    "product-type",
    "soportes-elevados-mesa-pizzeria-fiestas",
    "soportes elevados mesa pizza fiestas",
    "Mejores Soportes Elevadores de Mesa para Servir Pizzas",
    "Ahorra espacio en mesas pequeñas durante fiestas elevando 2 o 3 pizzas en torres de acero inoxidable estilo pizzería clásica.",
    ["New Star Foodservice Pizza Stand", "Soporte Acero Inox Mesa Pizza", "Torre 3 Niveles Pizza"],
  ],
  [
    "eventos-y-servicio-pizza",
    "product-type",
    "cajas-carton-kraft-pizza-eventos",
    "cajas carton pizza eventos caseros amazon",
    "Mejores Cajas de Pizza Kraft y Discos Antigrasa para Eventos",
    "Packs de cajas corrugadas de 30, 33 y 40 cm en Amazon para repartir sobras en cumpleaños, vender pizzas artesanales o transportarlas calientes.",
    ["Pack 25 Cajas Pizza Kraft 33x33", "Cajas Pizza 40x40 Corrugadas", "Discos Papel Antigrasa Pizza"],
  ],
  [
    "eventos-y-servicio-pizza",
    "vs-comparison",
    "keter-unity-xl-vs-ooni-modular-table",
    "keter unity xl vs ooni modular table",
    "Keter Unity XL vs Ooni Modular Table: ¿Cuál Conviene Más?",
    "Almacenaje cerrado impermeable de 207 L frente a diseño modular abierto de acero inoxidable: comparativa completa para tu estación exterior.",
    ["Keter Unity XL", "Ooni Modular Table Large"],
  ],
];

// =========================================================================
// 130 INFORMATIONAL ARTICLES (0 images, Google Trends & Event Math & Dough)
// [cluster, slug, primaryKeyword, title, metaDescription, recommendedBrands]
// =========================================================================
const INFORMATIONAL_SPECS = [
  // Silo A: Event Calculations (16 -> cluster eventos-y-servicio-pizza)
  ["eventos-y-servicio-pizza", "cuanta-pizza-pedir-por-persona", "cuanta pizza pedir por persona", "Cuánta Pizza Pedir por Persona: Tabla Adultos y Niños", "Guía definitiva con tabla en porciones y cm² para calcular cuánta pizza pedir por adulto y por niño según tamaño, apetito y acompañamientos.", ["Ooni Dual Platform Scales", "Tabla Bambú Ranurada"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-cumpleanos-infantil", "cuantas pizzas pedir para un cumpleanos infantil", "Cuántas Pizzas Pedir para un Cumpleaños Infantil sin Fallar", "Calcula raciones exactas para niños de 4 a 12 años más padres acompañantes, truco del corte en cuadrados y cómo ajustar si hay tarta.", ["OXO Good Grips 4 Pizza Wheel", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-fiesta-adolescentes", "cuantas pizzas pedir para adolescentes", "Cuántas Pizzas Pedir para una Fiesta de Adolescentes", "Los jóvenes de 13 a 20 años comen hasta un 45% más: aprende a calcular tamaños XXL, bebidas y variedad de sabores sin quedarte corto.", ["Winco BGPZ-18", "Checkered Chef Mezzaluna"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-evento-empresarial-oficina", "cuantas pizzas pedir para evento de empresa oficina", "Cuántas Pizzas Pedir para un Evento Empresarial u Oficina", "Planificación corporativa sin errores: cálculo por empleado, proporción obligatoria vegetariana/sin gluten, cortes limpios y presupuesto.", ["Tapete Calentador Silicona", "New Star Foodservice Pizza Stand"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-noche-futbol-amigos", "cuantas pizzas pedir noche de futbol amigos", "Cuántas Pizzas Pedir para una Noche de Fútbol con Amigos", "Cómo calcular pizzas grandes para ver un partido con amigos combinando cerveza, alitas, entrantes y el momento exacto del pedido.", ["Dreamfarm Scizza", "Winco BGPZ-18"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-recena-boda-fiesta-nocturna", "cuantas pizzas pedir para recena de boda", "Cuántas Pizzas Pedir para una Recena de Boda o Fiesta", "Fórmula real para calcular pizzas de madrugada (solo come el 60–70% de invitados), logística de entrega caliente y servicio rápido.", ["Winco BGPZ-18", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-10-personas", "cuantas pizzas pedir para 10 personas", "Cuántas Pizzas Pedir para 10 Personas: Tamaños y Sabores", "Desglose exacto para 10 invitados (solo adultos o mixto con niños): cuántas medianas vs familiares pedir y cómo repartir los sabores.", ["Tabla Bambú Ranurada", "OXO Good Grips 4 Pizza Wheel"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-15-personas", "cuantas pizzas pedir para 15 personas", "Cuántas Pizzas Pedir para 15 Personas en Reunión Familiar", "Tabla práctica para 15 personas combinando pizzas familiares y medianas, cálculo de presupuesto y ahorro real frente a packs 2×1.", ["Checkered Chef Mezzaluna", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-20-personas", "cuantas pizzas pedir para 20 personas", "Cuántas Pizzas Pedir para 20 Personas (Casa o Local)", "Guía exacta para 20 asistentes: número óptimo de pizzas de 36 y 40 cm, reparto de gustos y cómo mantenerlas calientes en mesa.", ["New Star Foodservice Pizza Stand", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-30-personas", "cuantas pizzas pedir para 30 personas", "Cuántas Pizzas Pedir para 30 Personas sin Que Sobre Dinero", "Por qué a partir de 30 invitados conviene pasar a formato familiar/XXL o rectangular y cómo escalonar las entregas en dos tandas.", ["Winco BGPZ-18", "New Star Foodservice Pizza Stand"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-50-personas", "cuantas pizzas pedir para 50 personas", "Cuántas Pizzas Pedir para 50 Personas: Logística de Evento", "Cálculo por perfiles, mesas de servicio, proporción de dietas especiales y cómo negociar pedidos grandes para 50 asistentes.", ["Winco BGPZ-18", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuantas-pizzas-pedir-para-100-personas", "cuantas pizzas pedir para 100 personas", "Cuántas Pizzas Pedir para 100 Personas: Catering y Graduación", "Planificación integral para 100 invitados: número exacto de cajas familiares, horarios de llegada, estaciones de corte y control de presupuesto.", ["Winco BGPZ-18", "New Star Foodservice Pizza Stand"]],
  ["eventos-y-servicio-pizza", "proporcion-sabores-pizza-grupo-grande", "que sabores de pizza pedir para un grupo grande", "Qué Sabores de Pizza Pedir para un Grupo Grande (Regla 40/30/20)", "Aplica la proporción probada de pizzas clásicas, carnívoras, vegetarianas y opciones sin lactosa/gluten para que todas las cajas acaben vacías.", ["Ooni Pizza Topping Station", "Tabla Bambú Ranurada"]],
  ["eventos-y-servicio-pizza", "calcular-acompanamientos-bebida-pan-ajo-pizza", "cuanta bebida y acompanamientos calcular con pizza", "Cuánta Bebida y Acompañamientos Calcular Cuando Pides Pizza", "Fórmula de litros de refresco/cerveza por invitado y cuánto reducir el número de pizzas si sirves pan de ajo, alitas o ensalada.", ["Tapete Calentador Silicona", "Ooni Pizza Topping Station"]],
  ["eventos-y-servicio-pizza", "como-organizar-pizza-party-casera-barra-libre", "como organizar una pizza party en casa", "Cómo Organizar una Pizza Party Casera Sin Estrés", "Cantidades exactas de bolas de masa, salsa y queso por persona, montaje de barra de ingredientes y ritmo de horneado para 10–15 amigos.", ["Ooni Pizza Topping Station", "Keter Unity XL"]],
  ["eventos-y-servicio-pizza", "cuanto-cuesta-hacer-pizza-casera-vs-domicilio", "cuanto cuesta hacer pizza en casa vs pedir a domicilio", "Cuánto Cuesta Hacer Pizza Casera vs Pedir a Domicilio", "Desglose real céntimo a céntimo de harina 00, mozzarella, tomate y luz/gas para calcular en cuántas reuniones amortizas un horno o piedra.", ["G3 Ferrari Delizia G10006", "Unicook Cordierita 38x30"]],

  // Silo B: Geometry, Sizes & Savings (7 -> eventos-y-servicio-pizza & utensilios-masa-y-corte)
  ["eventos-y-servicio-pizza", "paradoja-matematica-pizza-grande-vs-dos-medianas", "por que una pizza grande tiene mas comida que dos medianas", "Paradoja Matemática de la Pizza: 1 Grande vs 2 Medianas", "Explicación visual con A = π·r²: descubre por qué una pizza de 40 cm supera en comida útil y ahorra hasta un 38% frente a tamaños pequeños.", ["Tabla Bambú Ranurada", "Checkered Chef Mezzaluna"]],
  ["eventos-y-servicio-pizza", "tabla-tamanos-diametros-pizza-espana-latinoamerica", "tamanos y diametros de pizza cm y pulgadas", "Tabla Oficial de Tamaños de Pizza en cm y Pulgadas (10\" a 18\")", "Equivalencia exacta entre Personal, Mediana, Familiar y XXL en España y Latinoamérica con superficie en cm² y porciones reales.", ["Tabla Bambú Ranurada", "OXO Good Grips 4 Pizza Wheel"]],
  ["eventos-y-servicio-pizza", "comparativa-tamanos-telepizza-dominos-papa-johns-pizza-hut", "tamanos pizza dominos telepizza papa johns pizza hut cm", "Tamaños Reales en Cadenas: Domino's, Telepizza, Papa John's", "Cuántos centímetros mide de verdad cada tamaño en las principales pizzerías de España y Latam y qué promoción da más cm² por euro o dólar.", ["OXO Good Grips 4 Pizza Wheel", "Unicook Cordierita 38x30"]],
  ["utensilios-masa-y-corte", "como-cortar-pizza-porciones-iguales-6-8-10-12-cuadrados", "como cortar una pizza en porciones iguales", "Cómo Cortar una Pizza en 6, 8, 10, 12 Porciones o Cuadrados", "Técnicas geométricas limpias para porciones exactas, corte estilo taberna (party squares) para cumpleaños y qué herramienta no arrastra queso.", ["Checkered Chef Mezzaluna", "Tabla Bambú Ranurada"]],
  ["eventos-y-servicio-pizza", "cuanto-pesa-pizza-mediana-familiar-calorias-porcion", "cuanto pesa una pizza y cuantas calorias tiene por porcion", "Cuánto Pesa una Pizza Mediana y Familiar y Calorías Reales", "Tabla de gramajes reales por tamaño y estilo (napolitana, americana, masa fina) y aporte calórico aproximado por porción.", ["Ooni Dual Platform Scales", "OXO Good Grips 4 Pizza Wheel"]],
  ["utensilios-masa-y-corte", "cuanto-queso-mozzarella-y-salsa-lleva-una-pizza", "cuanto queso y salsa lleva una pizza segun tamano", "Cuánto Queso y Salsa de Tomate Lleva una Pizza (Tabla en Gramos)", "Evita pizzas aguadas en el centro: tabla exacta en gramos de salsa y mozzarella para diámetros de 25, 30, 36 y 40 cm.", ["Ooni Dual Platform Scales", "Ooni Pizza Topping Station"]],
  ["utensilios-masa-y-corte", "cuantas-pizzas-salen-de-un-kilo-de-harina", "cuantas pizzas salen de 1 kilo de harina", "Cuántas Pizzas Salen de 1 Kilo de Harina (Tabla por Estilo)", "Rendimiento exacto de 1 kg de harina con agua y sal: cuántas bolas de 200 g, 250 g, 280 g o 550 g obtienes según el estilo de pizza.", ["Ooni Dual Platform Scales", "Caputo Pizzeria 00"]],

  // Silo C: Dough Science, Hydration & Fermentation (16 -> utensilios-masa-y-corte)
  ["utensilios-masa-y-corte", "porcentaje-de-panadero-aplicado-masa-pizza", "porcentaje de panadero para masa de pizza", "Porcentaje de Panadero en Pizza: Fórmula Exacta paso a paso", "Aprende a escalar cualquier receta para 2, 10 o 40 pizzas usando porcentajes sobre el peso total de harina sin equivocarte jamás.", ["Ooni Dual Platform Scales", "Ooni Pizza Dough Proofing Trays"]],
  ["utensilios-masa-y-corte", "hidratacion-masa-pizza-60-65-70-80-porciento", "hidratacion masa de pizza porcentaje ideal", "Hidratación en la Masa de Pizza: del 55% al 80% Explicado", "Qué porcentaje de agua elegir según la fuerza de tu harina y si horneas a 250 °C en casa o a 485 °C en un horno de piedra.", ["Caputo Pizzeria 00", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "fuerza-harina-w-proteina-pizza-guia", "fuerza de la harina w para pizza", "Fuerza de la Harina (W) y Proteína para Pizza: Guía Práctica", "Qué significa W180, W260, W300 y Manitoba W380, cómo calcularla por el porcentaje de proteína y cuántas horas de fermentación soporta cada una.", ["Caputo Pizzeria 00", "Caputo Cuoco Roja"]],
  ["utensilios-masa-y-corte", "harina-00-italiana-vs-harina-fuerza-vs-trigo-comun", "harina 00 vs harina de fuerza para pizza", "Harina 00 Italiana vs Harina de Fuerza vs Común en Pizza", "Diferencias reales en molienda, elasticidad, color del borde y digestibilidad al sustituir harina 00 por harinas de supermercado.", ["Caputo Pizzeria 00", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "tabla-cuanta-levadura-por-kilo-harina-pizza", "cuanta levadura por kilo de harina para pizza", "Cuánta Levadura Usar por Kilo de Harina Según Horas y Calor", "Tabla precisa en gramos de levadura fresca y seca para levados de 4, 12, 24, 48 y 72 horas a distintas temperaturas ambiente.", ["Ooni Dual Platform Scales", "Ooni Pizza Dough Proofing Trays"]],
  ["utensilios-masa-y-corte", "equivalencia-levadura-fresca-seca-masa-madre-pizza", "equivalencia levadura fresca y levadura seca pizza", "Equivalencia Exacta: Levadura Fresca, Seca y Masa Madre", "Regla 3:1 verificada, cómo disolver cada levadura sin matarla con la sal y ajustes de hidratación al sustituir por masa madre.", ["Ooni Dual Platform Scales", "KitchenTour 0.1g"]],
  ["utensilios-masa-y-corte", "fermentacion-lenta-en-frio-nevera-24-48-72-horas", "fermentacion en frio masa pizza 24 48 72 horas", "Fermentación en Frío 24, 48 y 72 Horas: Paso a Paso Real", "Cómo lograr masas ultraligeras, aromáticas y fáciles de digerir usando la nevera a 4 °C, control de atemperado y tiempos de boleado.", ["Ooni Pizza Dough Proofing Trays", "Babadoh Silicona"]],
  ["utensilios-masa-y-corte", "por-que-la-pizza-da-sed-por-la-noche", "por que la pizza da tanta sed por la noche", "Por Qué la Pizza Da Sed de Noche y Cómo Evitarlo en Casa", "La ciencia detrás de las masas poco maduradas y el exceso de sodio: cómo la maduración enzimática de 24–48 h elimina la pesadez.", ["Ooni Pizza Dough Proofing Trays", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "prefermento-poolish-para-pizza-receta-proporciones", "masa de pizza con poolish receta proporciones", "Masa de Pizza con Poolish (100%): Receta y Tiempos Exactos", "Paso a paso del prefermento líquido Poolish con miel o sin azúcar para conseguir bordes alveolados, ligeros y crujientes incluso en horno casero.", ["Caputo Pizzeria 00", "Ooni Pizza Dough Proofing Trays"]],
  ["utensilios-masa-y-corte", "prefermento-biga-italiana-para-pizza-vs-poolish", "prefermento biga para pizza diferencia poolish", "Biga Italiana para Pizza (45–50%): Técnica y Diferencia vs Poolish", "Cómo preparar una biga seca de 16–24 horas para pizza contemporánea y en qué cambia la textura de la miga frente al Poolish.", ["Caputo Cuoco Roja", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "masa-pizza-con-masa-madre-natural-sourdough", "masa de pizza con masa madre natural", "Pizza con Masa Madre Natural (Sourdough): Guía Completa", "Refresco activo, porcentaje de inoculación (15–20%), control de acidez y calendario para hornear pizza con levadura natural.", ["Ooni Pizza Dough Proofing Trays", "Caputo Pizzeria 00"]],
  ["utensilios-masa-y-corte", "masa-pizza-rapida-en-2-horas-emergencias", "masa de pizza rapida en 1 o 2 horas", "Masa de Pizza Rápida en 2 Horas que Sí Queda Esponjosa", "Cómo improvisar una cena de pizza el mismo día ajustando levadura, agua tibia y reposo para que la masa no quede dura como galleta.", ["Unicook Cordierita 38x30", "OXO Good Grips 4 Pizza Wheel"]],
  ["utensilios-masa-y-corte", "temperatura-deseada-masa-pizza-regla-55", "temperatura agua masa pizza regla del 55", "Temperatura del Agua en la Masa de Pizza (Regla del 55)", "Fórmula profesional para calcular la temperatura exacta del agua en verano e invierno y terminar el amasado entre 23 y 25 °C.", ["ThermoPro TP30", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "autolisis-y-pliegues-stretch-and-fold-sin-amasadora", "autolisis y pliegues masa pizza sin amasadora", "Autólisis y Pliegues (Stretch & Fold): Masa Pro Sin Amasadora", "Cómo desarrollar una red de gluten fuerte en masas de 70% de hidratación dedicando solo 2 minutos cada media hora sin ensuciar la encimera.", ["OXO Multi-Purpose Scraper", "Ooni Pizza Dough Proofing Trays"]],
  ["utensilios-masa-y-corte", "como-bolear-staglio-bolas-masa-pizza-redondas", "como bolear masa de pizza staglio", "Cómo Bolear (Staglio) la Masa para Pizzas Perfectamente Redondas", "Técnica manual de tensión superficial y sellado inferior para que los bollos suban hacia arriba y se estiren en círculo sin rasgarse.", ["OXO Multi-Purpose Scraper", "Ooni Pizza Dough Proofing Trays"]],
  ["palas-y-accesorios-horno", "semola-rimacinata-vs-harina-maiz-estirar-pizza", "semola o harina para estirar pizza sin que se pegue", "Sémola Rimacinata vs Harina de Maíz o Arroz al Estirar Pizza", "Qué polvo evita que la masa se pegue a la pala sin carbonizarse a 450 °C ni dejar sabor amargo en la base de tu pizza.", ["Ooni Perforated Peel 12", "Ooni Bamboo Peel"]],

  // Silo D: Trending Pizza Styles & Recipes (17 -> bandejas-y-moldes-pizza & hornos)
  ["hornos-pizza-exterior", "pizza-napolitana-tradicional-stg-vs-contemporanea-canotto", "pizza napolitana tradicional vs contemporanea canotto", "Pizza Napolitana Tradicional vs Contemporánea (Canotto)", "Diferencias exactas de hidratación, harina, fermentación y horneado entre la STG clásica de borde moderado y el fenómeno viral Canotto.", ["Ooni Koda 16", "Caputo Pizzeria 00"]],
  ["piedras-y-aceros-pizza", "pizza-estilo-new-york-receta-horno-domestico", "receta pizza estilo new york horno casero", "Pizza Estilo New York (NY Style): Receta para Horno de Casa", "Masa con toque de aceite de oliva y malta/azúcar, mozzarella de baja humedad y horneado sobre acero a 250 °C para porciones flexibles.", ["Baking Steel Original", "OXO Good Grips 4 Pizza Wheel"]],
  ["bandejas-y-moldes-pizza", "pinsa-romana-receta-autentica-80-hidratacion", "pinsa romana receta autentica harinas", "Pinsa Romana Auténtica: Mezcla de Harinas y 80% de Agua", "La tendencia viral ultraligera: proporciones exactas de harina de trigo, arroz y soja, fermentación larga y forma ovalada crujiente.", ["De Buyer Acero Azul", "Unicook Cordierita 38x30"]],
  ["bandejas-y-moldes-pizza", "pizza-estilo-detroit-receta-corona-queso-frico", "pizza estilo detroit receta molde", "Pizza Estilo Detroit: Cómo Lograr la Corona de Queso Frico", "Receta paso a paso de masa hidratada en molde rectangular, orden inverso (queso en bordes, salsa encima) y temperatura exacta.", ["LloydPans Detroit 10x14 PSTK", "Ooni Dual Platform Scales"]],
  ["bandejas-y-moldes-pizza", "pizza-estilo-chicago-deep-dish-receta", "pizza estilo chicago deep dish receta", "Pizza Estilo Chicago Deep Dish: Receta de Masa y Horneado", "Cómo preparar la tarta profunda de Chicago con mantequilla y sémola de maíz, capas de mozzarella abajo y salsa especiada arriba sin que quede cruda.", ["Chicago Metallic Deep Dish 14", "OXO Good Grips 4 Pizza Wheel"]],
  ["bandejas-y-moldes-pizza", "pizza-argentina-de-molde-y-a-la-piedra-receta", "pizza argentina de molde media masa receta", "Pizza Argentina de Molde (Media Masa) y a la Piedra", "Secretos de pizzería porteña: aceitado generoso del molde, leudado esponjoso, abundante mozzarella y orégano con ají molido.", ["Wilton Perfect Results 14", "Lodge P14P3"]],
  ["bandejas-y-moldes-pizza", "pizza-romana-in-teglia-al-taglio-bandeja", "pizza romana in teglia al taglio receta", "Pizza Romana in Teglia (Al Taglio): Técnica Doble Horneado", "Ideal para fiestas y cumpleaños: masa al 80% en bandeja de acero azul que se precocina en blanco y sale ultracrujiente en 4 minutos.", ["De Buyer Acero Azul", "Dreamfarm Scizza"]],
  ["piedras-y-aceros-pizza", "tonda-romana-scrocchiarella-masa-extrafina", "pizza tonda romana scrocchiarella receta", "Tonda Romana (Scrocchiarella): Masa Extrafina con Rodillo", "Cómo preparar la pizza romana crujiente de 180 g estirada con mattarello, baja hidratación y toque de aceite para hornos de 350–400 °C.", ["G3 Ferrari Delizia G10006", "Unicook Cordierita 38x30"]],
  ["hornos-pizza-electricos", "calzone-napolitano-horno-sellado-sin-reventar", "como hacer calzone al horno sin que reviente", "Calzone Napolitano al Horno: Cómo Sellarlo Sin que Suelte Agua", "Elección de ricotta escurrida, grosor de masa, sellado trenzado y chimenea de vapor para hornear calzones dorados y crujientes.", ["G3 Ferrari Napoletana G10032", "Unicook Cordierita 38x30"]],
  ["bandejas-y-moldes-pizza", "sicilian-y-grandma-style-pizza-en-bandeja", "sicilian pizza y grandma style receta bandeja", "Sicilian y Grandma Style Pizza: Dos Recetas para Grupos", "Diferencias entre la miga alta siciliana y la base fina aceitada Grandma Style, perfectas para alimentar a 8–10 personas por bandeja.", ["LloydPans Sicilian Pan", "De Buyer Acero Azul"]],
  ["bandejas-y-moldes-pizza", "pizza-estilo-tavern-style-cuadrados-fiesta", "pizza tavern style crujiente cuadrados", "Pizza Tavern-Style: Fina, Curada en Frío y en Cuadrados", "La tendencia de Chicago para picoteo: por qué dejar orear la base estirada 12 horas en nevera produce el crujido tipo galleta más adictivo.", ["Baking Steel Original", "Checkered Chef Mezzaluna"]],
  ["utensilios-masa-y-corte", "masa-pizza-integral-espelta-centeno-hidratacion", "masa de pizza integral crujiente receta", "Masa de Pizza Integral y de Espelta Sin que Quede Dura", "Cómo aumentar la hidratación y hacer autólisis con salvado para lograr pizzas 50% o 100% integrales sabrosas y flexibles.", ["Ooni Dual Platform Scales", "Unicook Cordierita 38x30"]],
  ["utensilios-masa-y-corte", "masa-pizza-sin-gluten-elastica-crujiente", "masa de pizza sin gluten crujiente receta", "Masa de Pizza Sin Gluten Elástica y Protocolo Celíaco", "Técnica con psyllium husk o harina Caputo Fioreglut, control de contaminación cruzada en hornos y cómo lograr borde dorado.", ["Caputo Fioreglut Sin Gluten", "Wilton Perfect Results 14"]],
  ["bandejas-y-moldes-pizza", "bases-pizza-keto-coliflor-pollo-fathead", "base de pizza keto coliflor pollo fathead", "Bases de Pizza Keto y Proteicas: Coliflor, Pollo y Fathead", "Comparativa real de textura, carbohidratos netos y truco de escurrido para bases sin harina de trigo que se sostienen con la mano.", ["Wilton Perfect Results 14", "OXO Good Grips 4 Pizza Wheel"]],
  ["piedras-y-aceros-pizza", "pizza-en-sarten-y-grill-metodo-8-minutos", "como hacer pizza en sarten y grill horno", "Pizza en Sartén + Grill (Método 8 Minutos Sin Horno Pizzero)", "Cómo replicar un horno de 450 °C combinando fuego fuerte en sartén de hierro fundido y el gratinador superior de tu horno doméstico.", ["Lodge P14P3", "OXO Good Grips 4 Pizza Wheel"]],
  ["hornos-pizza-electricos", "pizza-casera-en-freidora-de-aire-airfryer", "como hacer pizza en freidora de aire airfryer", "Pizza Casera en Freidora de Aire (Airfryer): Tiempos y Trucos", "Prehorneado de 3 minutos para que el queso y el pepperoni no salgan volando con el ventilador y temperatura exacta por tamaño.", ["Wilton Perfect Results 14", "Dreamfarm Scizza"]],
  ["hornos-pizza-exterior", "pizza-a-la-barbacoa-parrilla-carbon-gas", "como hacer pizza en barbacoa de carbon o gas", "Pizza a la Barbacoa (Carbón y Gas): Fuego Indirecto Exacto", "Colocación de brasas o quemadores, elevación de la piedra de cordierita para gratinar el queso arriba y evitar bases quemadas.", ["Weber GBS 8836", "Etekcity Lasergrip 1080"]],

  // Silo E: Sauces, Cheeses & Trending Toppings (8 -> utensilios-masa-y-corte)
  ["utensilios-masa-y-corte", "salsa-tomate-autentica-pizza-napolitana-vs-ny", "salsa de tomate para pizza cruda vs cocinada", "Salsa de Tomate para Pizza: Cruda Napolitana vs Cocinada NY", "Por qué los tomates San Marzano DOP aplastados a mano nunca se cocinan antes de hornear a 450 °C y cuándo sí conviene reducir la salsa.", ["Ooni Pizza Topping Station", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "por-que-pizza-suelta-agua-escurrir-mozzarella", "por que mi pizza suelta agua como secar mozzarella", "Por Qué Mi Pizza Suelta Agua: Cómo Secar la Mozzarella", "Protocolo de corte y escurrido en frío durante 8–12 horas para fior di latte y mozzarella de búfala sin arruinar el centro de la pizza.", ["Ooni Pizza Topping Station", "OXO Good Grips 4 Pizza Wheel"]],
  ["utensilios-masa-y-corte", "mozzarella-baja-humedad-vs-fior-di-latte-vs-rallada", "mejor queso mozzarella para pizza fresca vs rallada", "Mozzarella Baja Humedad vs Fior di Latte vs Rallada de Bolsa", "Por qué la fécula antiapelmazante de las bolsas ralladas impide el fundido elástico y qué queso pide cada estilo de pizza.", ["Ooni Pizza Topping Station", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "que-ingredientes-van-antes-y-despues-horno-pizza", "que ingredientes poner despues de hornear la pizza", "Qué Ingredientes Van ANTES del Horno y Cuáles al Salir", "Lista práctica para no quemar jamón curado, rúcula, burrata, pistacho, albahaca fresca ni aceites aromáticos al hornear a alta temperatura.", ["Ooni Pizza Topping Station", "Dreamfarm Scizza"]],
  ["utensilios-masa-y-corte", "hot-honey-miel-picante-para-pizza-receta", "miel picante hot honey para pizza receta", "Hot Honey (Miel Picante) para Pizza: La Tendencia en 5 Minutos", "Proporción de miel cruda, guindilla y toque de vinagre de manzana para rematar pizzas de pepperoni, sobrasada y quesos curados.", ["Ooni Pizza Topping Station", "OXO Good Grips 4 Pizza Wheel"]],
  ["utensilios-masa-y-corte", "pizzas-blancas-pizza-bianca-6-bases-sin-tomate", "recetas de pizza blanca sin tomate bases", "Pizza Bianca (Sin Tomate): 6 Bases Cremosas Infalibles", "Alternativas equilibradas con ricotta batida, crema de patata y romero, cuatro quesos, bechamel ligera y crema de trufa sin engrasar la masa.", ["Unicook Cordierita 38x30", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "aceites-infusionados-ajo-guindilla-albahaca-pizza", "aceite picante y de ajo para pizza casera", "Aceites Infusionados para Pizza: Ajo Confitado, Chili y Albahaca", "Cómo infusionar aceite de oliva virgen extra con seguridad alimentaria (prevención de humedad en ajo) para elevar cualquier pizza.", ["Ooni Pizza Topping Station", "OXO Good Grips 4 Pizza Wheel"]],
  ["eventos-y-servicio-pizza", "pizzas-dulces-postre-nutella-truco-hielo", "pizza dulce de nutella truco del hielo horno", "Pizzas Dulces para Fiestas: Truco del Hielo en Masa Blanca", "Cómo hornear una base sin que se infle en el centro usando 3 cubitos de hielo antes de añadir crema de avellanas, fruta o mascarpone.", ["G3 Ferrari Delizia G10006", "Dreamfarm Scizza"]],

  // Silo F: Oven Mastery, Safety & Troubleshooting (14 -> hornos, piedras, palas)
  ["piedras-y-aceros-pizza", "como-sacar-maxima-temperatura-horno-domestico-250", "como hornear pizza en horno normal 250 grados", "Cómo Sacar 300 °C Efectivos a un Horno Doméstico de 250 °C", "Combinación exacta de balda superior (10 cm bajo resistencia), acero o cordierita y activación del grill/broiler al lanzar la pizza.", ["Baking Steel Original", "Unicook Cordierita 38x30"]],
  ["piedras-y-aceros-pizza", "cuanto-tiempo-precalentar-piedra-o-acero-pizza", "cuanto tiempo precalentar piedra refractaria pizza", "Cuánto Tiempo Precalentar una Piedra o Acero de Pizza", "Por qué el piloto del horno se apaga antes de que la piedra llegue a temperatura y tabla real en minutos según el grosor (10 a 20 mm).", ["Etekcity Lasergrip 1080", "Unicook Cordierita 38x30"]],
  ["palas-y-accesorios-horno", "por-que-masa-pizza-se-encoge-al-estirar", "por que la masa de pizza se encoge al estirarla", "Por Qué la Masa de Pizza Se Encoge al Estirarla (Solución)", "Diagnóstico de masa fría, gluten tenso o falta de reposo final y cómo relajarla en 15 minutos sin usar rodillo ni romper el aire.", ["Ooni Pizza Dough Proofing Trays", "Ooni Bamboo Peel"]],
  ["palas-y-accesorios-horno", "por-que-masa-pizza-se-pega-a-la-pala", "por que se pega la masa de pizza a la pala", "Por Qué la Masa Se Pega a la Pala: 5 Soluciones Infalibles", "El truco del soplido bajo la masa (hovercraft), límite de 60 segundos cargada, sémola justa y por qué usar pala de madera para lanzar.", ["Ooni Bamboo Peel", "Ooni Perforated Peel 12"]],
  ["utensilios-masa-y-corte", "por-que-mi-masa-de-pizza-no-sube", "por que mi masa de pizza no sube solucion", "Por Qué Mi Masa de Pizza No Sube: Diagnóstico de 6 Fallos", "Cómo detectar levadura caducada, agua demasiado caliente (>45 °C), contacto directo con la sal o corriente fría en tu cocina.", ["Ooni Dual Platform Scales", "ThermoPro TP30"]],
  ["utensilios-masa-y-corte", "como-saber-si-masa-pizza-esta-sobrefermentada", "como saber si la masa de pizza esta sobrefermentada", "Masa Sobrefermentada: Cómo Detectarla y Salvarla en Focaccia", "Signos claros de colapso de gluten (olor ácido fuerte, burbujas que revientan, masa que no vuelve) y cómo rescatarla en una bandeja aceitada.", ["De Buyer Acero Azul", "Ooni Pizza Dough Proofing Trays"]],
  ["hornos-pizza-exterior", "por-que-base-pizza-se-quema-y-queso-queda-crudo", "por que se quema la base de la pizza y arriba queda cruda", "Por Qué la Base Se Quema y el Queso Queda Pálido", "Equilibrio entre temperatura de piedra (>450 °C) y llama superior, harina quemada en el suelo y técnica del 'doming' con la pala.", ["Etekcity Lasergrip 1080", "Ooni Turning Peel 7"]],
  ["piedras-y-aceros-pizza", "por-que-base-pizza-queda-blanda-y-cruda-centro", "por que la base de la pizza queda blanda y cruda", "Por Qué la Base Queda Blanda (Soggy Bottom) y Solución", "Las 4 causas reales: piedra fría, exceso de salsa/queso húmedo, horneado sobre bandeja fría y no usar rejilla de enfriado al salir.", ["Baking Steel Original", "American Metalcraft Pizza Screen"]],
  ["piedras-y-aceros-pizza", "como-limpiar-piedra-refractaria-pizza-pirolisis", "como limpiar piedra refractaria pizza quemada", "Cómo Limpiar una Piedra Refractaria Sin Agua ni Jabón", "Por qué el detergente penetra en la cordierita porosa y arruina futuras pizzas, y cómo carbonizar manchas por pirólisis y raspado en seco.", ["Ooni Pizza Oven Brush", "Unicook Cordierita 38x30"]],
  ["piedras-y-aceros-pizza", "como-curar-limpiar-acero-pizza-baking-steel-oxido", "como curar y limpiar plancha de acero para pizza", "Cómo Curar y Evitar Óxido en un Acero para Pizza o Acero Azul", "Polimerización paso a paso con capas microscópicas de aceite de alto punto de humo y cómo restaurar puntos de óxido en 10 minutos.", ["Baking Steel Original", "De Buyer Acero Azul"]],
  ["hornos-pizza-exterior", "como-conectar-horno-pizza-gas-bombona-butano-propano", "regulador gas 30 mbar 37 mbar horno pizza ooni", "Conectar Horno de Pizza a Bombona (Butano vs Propano ES/Latam)", "Guía esencial de reguladores (28–30 mbar vs 37/50 mbar), abrazaderas, prueba de fugas con agua jabonosa y por qué el propano rinde mejor en invierno.", ["Ooni Koda 16", "Cozze 17 Gas"]],
  ["hornos-pizza-exterior", "que-pellets-madera-usar-horno-pizza-seguridad", "que pellets usar para horno de pizza", "Qué Pellets Usar en Hornos de Pizza (y Cuáles Son Tóxicos)", "Diferencia crítica entre pellets 100% madera dura alimentaria (roble, haya, manzano) y pellets de estufa con resinas o aglutinantes.", ["Ooni Fyra 12", "Burnhard Nero"]],
  ["hornos-pizza-exterior", "se-puede-usar-horno-pizza-gas-balcon-terraza", "se puede usar horno de pizza a gas en balcon o interior", "¿Se Puede Usar un Horno de Pizza a Gas en Balcón o Interior?", "Normativa real de ventilación, riesgo letal de monóxido de carbono, distancias a toldos y alternativas eléctricas seguras para pisos.", ["Ooni Volt 12", "G3 Ferrari Delizia G10006"]],
  ["hornos-pizza-electricos", "consumo-electrico-kwh-y-gas-hacer-pizza-casa", "cuanta luz gasta un horno de pizza electrico kwh", "Consumo Real en kWh y Gas: Horno Eléctrico vs Empotrado", "Cálculo real de céntimos por sesión de 4 pizzas comparando un horno empotrado de 3000 W, un G3 Ferrari de 1200 W y una bombona de propano.", ["G3 Ferrari Delizia G10006", "Ooni Volt 12"]],

  // Silo G: Preservation, Reheating, Iconic Trending Recipes & Pro Techniques (52 across clusters)
  ["eventos-y-servicio-pizza", "como-recalentar-pizza-crujiente-sarten-airfryer", "como recalentar pizza para que quede crujiente", "Cómo Recalentar Pizza Crujiente (Sartén + Tapa vs Airfryer)", "Nunca más pizza chiclosa de microondas: método de sartén con 3 gotas de agua tapada, freidora de aire a 180 °C y horno sobre piedra.", ["Lodge P14P3", "Unicook Cordierita 38x30"]],
  ["utensilios-masa-y-corte", "como-congelar-y-descongelar-masa-pizza-cruda", "como congelar masa de pizza cruda", "Cómo Congelar y Descongelar Bolas de Masa de Pizza Cruda", "En qué punto exacto del levado congelar, cuánto aguanta (hasta 90 días) y cómo atemperarla en nevera para que suba igual que fresca.", ["Babadoh Silicona", "Ooni Pizza Dough Proofing Trays"]],
  ["eventos-y-servicio-pizza", "como-precocinar-bases-pizza-par-baking-cumpleanos", "como precocinar bases de pizza para fiestas", "Precocinar Bases (Par-Baking): Saca 15 Pizzas en 30 Minutos", "El secreto de catering para fiestas infantiles y cumpleaños: hornea bases en blanco el día antes y termínalas con queso al momento.", ["American Metalcraft Pizza Screen", "Wilton Perfect Results 14"]],
  ["eventos-y-servicio-pizza", "cuanto-tiempo-dura-pizza-fuera-y-en-nevera", "cuanto tiempo dura la pizza fuera de la nevera", "Cuánto Aguanta la Pizza Fuera de la Nevera y en Frigorífico", "Regla de seguridad alimentaria de las 2 horas en fiestas, almacenamiento hermético en frío (3–4 días) y cómo congelar porciones.", ["Winco BGPZ-18", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "como-transportar-pizzas-calientes-sin-humedad", "como transportar pizza caliente sin que se ablande", "Cómo Transportar Pizzas Calientes Sin que Se Ablande la Masa", "Por qué cerrar herméticamente cajas calientes genera condensación, truco del papel absorbente y uso de bolsas térmicas ventiladas.", ["Winco BGPZ-18", "Pack 25 Cajas Pizza Kraft 33x33"]],
  ["eventos-y-servicio-pizza", "nutricion-proteinas-hidratos-pizza-equilibrada", "valores nutricionales pizza equilibrada proteina", "Nutrición de la Pizza: Proteínas, Carbohidratos y Versión Fit", "Cómo transformar una noche de pizza en una cena saciante controlando fermentación larga, fibra, proteína magra y densidad de queso.", ["Ooni Dual Platform Scales", "Caputo Pizzeria 00"]],
  ["eventos-y-servicio-pizza", "organizar-taller-cumpleanos-infantil-mini-pizzas", "taller cumpleanos infantil hacer mini pizzas", "Cumpleaños Infantil Taller de Mini-Pizzas: Guía Paso a Paso", "Gramos de masa por niño (80–100 g), organización limpia de ingredientes, seguridad térmica y tiempos para grupos de 10 a 20 pequeños.", ["Ooni Pizza Topping Station", "Wilton Perfect Results 14"]],
  ["eventos-y-servicio-pizza", "maridaje-bebidas-cervezas-vinos-para-pizza", "que cerveza o vino combina con pizza maridaje", "Maridaje para Noches de Pizza: Cervezas, Vinos y Refrescos", "Guía rápida para elegir cerveza Pilsner, IPA, Lambic o vinos tintos jóvenes (Chianti, Lambrusco) según si la pizza es Margarita, Diavola o 4 Quesos.", ["Tabla Bambú Ranurada", "New Star Foodservice Pizza Stand"]],
  ["utensilios-masa-y-corte", "glosario-pizzaiolo-cornicione-staglio-appretto-leoparding", "glosario pizza cornicione staglio appretto puntata", "Glosario del Pizzaiolo: Cornicione, Staglio, Puntata y Más", "Diccionario claro en español de los 25 términos italianos y técnicos que verás en recetas avanzadas y manuales de hornos.", ["Caputo Pizzeria 00", "Ooni Perforated Peel 12"]],
  ["eventos-y-servicio-pizza", "errores-comunes-pedir-pizza-domicilio-grupos", "errores al pedir pizza a domicilio para grupos", "7 Errores Caros al Pedir Pizza a Domicilio para Grupos", "Cupones trampa 2×1 sobre tarifa inflada, recargos ocultos por ingrediente, horas pico de viernes y cómo ahorrar usando nuestra calculadora.", ["Tabla Bambú Ranurada", "Winco BGPZ-18"]],
  ["eventos-y-servicio-pizza", "cuanta-pizza-calcular-buffet-mixto-empanadas-alitas", "cuanta pizza pedir si hay empanadas y picoteo", "Cuánta Pizza Calcular en un Buffet Mixto con Empanadas", "Fórmula ajustada cuando la pizza comparte mesa con empanadas, bocadillos, alitas o canapés para que no sobre la mitad de la comida.", ["Tapete Calentador Silicona", "New Star Foodservice Pizza Stand"]],
  ["eventos-y-servicio-pizza", "pizza-para-invitados-veganos-sin-lactosa-aplv", "pizza para veganos e intolerantes a la lactosa eventos", "Pizzas para Invitados Veganos o Sin Lactosa en Reuniones", "Opciones infalibles (Marinara DOP, verduras asadas, quesos vegetales que sí funden) y cómo evitar errores de alérgenos en pedidos de grupo.", ["Caputo Fioreglut Sin Gluten", "Ooni Pizza Topping Station"]],
  ["utensilios-masa-y-corte", "harina-semola-trigo-duro-dentro-masa-pizza", "anadir semola de trigo duro a la masa de pizza", "Añadir Sémola de Trigo Duro a la Masa: Color y Crujido Extra", "En qué porcentaje (10% a 20%) mezclar sémola rimacinata con harina 00 para ganar tono dorado y textura crujiente en hornos de 250 °C.", ["Caputo Pizzeria 00", "Unicook Cordierita 38x30"]],
  ["utensilios-masa-y-corte", "agua-dura-vs-agua-blanda-masa-pizza-gluten", "influye la dureza del agua en la masa de pizza", "Agua Dura vs Agua Blanda en la Masa de Pizza: Impacto Real", "Cómo los minerales (calcio y magnesio) y el pH del grifo endurecen o relajan el gluten y cuándo conviene filtrar el agua.", ["Ooni Dual Platform Scales", "Caputo Pizzeria 00"]],
  ["utensilios-masa-y-corte", "cuando-anadir-aceite-oliva-masa-pizza", "lleva aceite de oliva la masa de pizza cuando anadirlo", "Cuándo Añadir Aceite a la Masa de Pizza (y Cuándo NO Usarlo)", "Por qué la napolitana a 485 °C prescinde de grasa y por qué en hornos caseros de 250 °C un 2–3% de AOVE al final evita masa acartonada.", ["Ooni Dual Platform Scales", "Unicook Cordierita 38x30"]],
  ["utensilios-masa-y-corte", "mezcla-quesos-pizza-mozzarella-provolone-scamorza-cheddar", "mejores quesos para mezclar en pizza sin engrasar", "Guía de Quesos para Pizza: Mozzarella, Provolone y Cheddar", "Qué punto de fusión y humedad aporta cada queso y las 5 mezclas profesionales para estilo NY, Detroit, Cuatro Quesos y Napolitana.", ["Ooni Pizza Topping Station", "LloydPans Detroit 10x14 PSTK"]],
  ["hornos-pizza-exterior", "pizza-argentina-a-la-parrilla-brasas-receta", "como hacer pizza a la parrilla argentina brasas", "Pizza Argentina a la Parrilla (A las Brasas): Paso a Paso", "Masa fina de horneado rápido directamente sobre los hierros de la parrilla, sellado vuelta y vuelta y fundido tapado con brasas suaves.", ["Lodge P14P3", "Etekcity Lasergrip 1080"]],
  ["bandejas-y-moldes-pizza", "fugazzeta-rellena-portena-receta-proporciones", "fugazzeta rellena argentina receta proporciones", "Fugazzeta Rellena Porteña: Doble Masa, Queso y Cebolla", "Proporciones exactas para que la cebolla no suelte agua, sellado de las dos tapas en molde y gratinado dorado con parmesano.", ["Wilton Perfect Results 14", "Lodge P14P3"]],
  ["bandejas-y-moldes-pizza", "faina-harina-garbanzos-para-acompanar-pizza", "faina de garbanzos receta proporciones horno", "Fainá de Harina de Garbanzos: El Acompañamiento Clásico", "Proporción 1:3 de harina y agua, hidratación de 2 horas y molde bien caliente con aceite para servir sobre la pizza de mozzarella.", ["Lodge P14P3", "De Buyer Acero Azul"]],
  ["bandejas-y-moldes-pizza", "focaccia-genovesa-autentica-salmuera-fiestas", "focaccia genovesa receta salmuera bandeja", "Focaccia Genovesa con Salmuera: Entrante Económico para Fiestas", "Cómo multiplicar raciones con bajo presupuesto usando emulsión de agua y aceite de oliva en hoyuelos profundos sobre bandeja de acero azul.", ["De Buyer Acero Azul", "Ooni Dual Platform Scales"]],
  ["bandejas-y-moldes-pizza", "stromboli-trenzado-vs-calzone-para-cumpleanos", "stromboli receta facil cumpleanos diferencia calzone", "Stromboli Trenzado vs Calzone: La Solución Limpia para Fiestas", "Por qué cortar un Stromboli en rodajas de 3 cm rinde para 15–20 invitados en buffets de pie sin manchas de salsa.", ["De Buyer Acero Azul", "Checkered Chef Mezzaluna"]],
  ["bandejas-y-moldes-pizza", "pan-de-ajo-con-queso-con-masa-de-pizza", "pan de ajo con queso con masa de pizza", "Pan de Ajo con Queso (Garlic Breadsticks) con Masa de Pizza", "Aprovecha una bola extra de masa para preparar tiras de pan de ajo y mozzarella que estiran el presupuesto en cualquier reunión.", ["Wilton Perfect Results 14", "OXO Good Grips 4 Pizza Wheel"]],
  ["hornos-pizza-exterior", "como-hornear-pizzas-para-15-invitados-sin-cenar-solo", "como hornear muchas pizzas seguidas para invitados", "Cómo Hornear 12 Pizzas Seguidas sin Quedarte Solo en el Horno", "Sistema de cadena de montaje con 2 palas, recuperación de piedra entre tandas y servicio al centro cortado en 8 porciones.", ["Keter Unity XL", "Ooni Perforated Peel 12"]],
  ["utensilios-masa-y-corte", "adaptar-masa-pizza-gran-altitud-latinoamerica", "masa de pizza en altura 2000 metros ajustes", "Hacer Masa de Pizza en Gran Altitud (CDMX, Bogotá, Quito, La Paz)", "Por qué la masa sobrefermenta rápido por encima de 1.500 metros y qué ajustes exactos aplicar a levadura, agua y temperatura del horno.", ["Ooni Dual Platform Scales", "ThermoPro TP30"]],
  ["utensilios-masa-y-corte", "temperatura-ambiente-verano-vs-invierno-masa-pizza", "fermentar masa pizza en verano mucho calor vs invierno", "Masa de Pizza en Verano (+30 °C) vs Invierno (15 °C): Ajustes", "Control térmico real con agua fría de nevera en julio/agosto y truco del horno apagado con luz encendida en pleno invierno.", ["Ooni Pizza Dough Proofing Trays", "ThermoPro TP30"]],
  ["piedras-y-aceros-pizza", "grosor-ideal-piedra-refractaria-10mm-15mm-20mm", "grosor ideal piedra refractaria pizza 10 15 20 mm", "Grosor Ideal de una Piedra de Pizza: 10 mm vs 15 mm vs 20 mm", "Equilibrio entre tiempo de precalentamiento, retención térmica cuando horneas 6 pizzas seguidas y resistencia al agrietamiento.", ["Unicook Cordierita 38x30", "Hans Grill Piedra + Pala"]],
  ["piedras-y-aceros-pizza", "acero-inoxidable-vs-acero-carbono-vs-aluminio-pizza", "acero inoxidable vs acero carbono vs aluminio pizza", "Acero Inoxidable vs Acero al Carbono vs Aluminio en Pizza", "Conductividad térmica en W/m·K explicada fácil para elegir con criterio entre bandejas, baking steels y planchas de horno.", ["Baking Steel Original", "De Buyer Acero Azul"]],
  ["hornos-pizza-electricos", "como-restaurar-piedra-oscura-g3-ferrari-ariete", "como limpiar piedra manchada g3 ferrari ariete", "Cómo Limpiar y Mantener la Piedra de un G3 Ferrari o Ariete", "Por qué las manchas negras son normales (pátina térmica), cuándo girar la piedra refractaria y cómo raspar restos sin dañarla.", ["G3 Ferrari Delizia G10006", "Ariete 909"]],
  ["palas-y-accesorios-horno", "que-tamano-pala-pizza-necesitas-12-14-16-pulgadas", "que tamano de pala de pizza comprar 12 14 16", "Qué Tamaño de Pala de Pizza Necesitas (12\", 14\" o 16\")", "Mide el ancho libre de la boca de tu horno y deja 2–3 cm de margen por lado para no comprar una pala que choque al entrar.", ["Ooni Perforated Peel 12", "Gi.Metal Azzurra"]],
  ["utensilios-masa-y-corte", "salsa-blanca-ajo-asado-bbq-y-pistacho-pizza-gourmet", "salsas gourmet para pizza crema pistacho ajo asado", "Salsas Gourmet para Pizza: Crema de Pistacho, Ajo Asado y BBQ", "Tres bases listas en 10 minutos que convierten una reunión casera en pizzería de autor sin humedecer la masa.", ["Ooni Pizza Topping Station", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "equivalencia-harinas-espana-usa-latinoamerica-000-0000", "equivalencia harinas espana latinoamerica usa 000 0000 bread flour", "Equivalencia de Harinas para Pizza: España vs USA vs Latam", "Traductor exacto entre Harina de Fuerza española, 00 italiana, 000/0000 argentina y Bread Flour / All-Purpose de Estados Unidos.", ["Caputo Pizzeria 00", "Caputo Cuoco Roja"]],
  ["hornos-pizza-exterior", "tabla-temperaturas-y-tiempos-horneado-por-estilo-pizza", "temperatura y tiempo horneado pizza segun estilo", "Tabla de Temperaturas y Tiempos por Estilo (230 °C a 485 °C)", "Referencia rápida desde los 220–230 °C de una Chicago Deep Dish (30 min) hasta los 485 °C de una Napolitana en 60 segundos.", ["Etekcity Lasergrip 1080", "Ooni Koda 16"]],
  ["hornos-pizza-exterior", "pizza-margarita-autentica-napolitana-proporciones", "pizza margarita autentica napolitana receta proporciones", "Pizza Margarita Auténtica: Proporciones Exactas y Orden", "Gramos exactos de tomate San Marzano, fior di latte, albahaca fresca, Parmigiano y el hilo de aceite virgen extra en espiral.", ["Ooni Koda 12", "Caputo Pizzeria 00"]],
  ["hornos-pizza-exterior", "pizza-pepperoni-diavola-cup-and-char-sin-grasa", "pizza pepperoni cup and char sin grasa receta", "Pizza Pepperoni y Diavola: Cómo Lograr el Efecto Cup & Char", "Grosor de corte en tripa natural para que el pepperoni se curve y tueste en los bordes sin inundar de aceite la pizza.", ["Baking Steel Original", "OXO Good Grips 4 Pizza Wheel"]],
  ["hornos-pizza-electricos", "pizza-cuatro-quesos-quattro-formaggi-equilibrada", "pizza cuatro quesos receta que quesos usar", "Pizza Cuatro Quesos Equilibrada: Qué 4 Quesos Funden Mejor", "Combinación exacta de mozzarella, gorgonzola dulce, fontina/provolone y parmesano para lograr cremosidad sin que se corte la grasa.", ["G3 Ferrari Delizia G10006", "Unicook Cordierita 38x30"]],
  ["hornos-pizza-electricos", "pizza-carbonara-autentica-guanciale-vs-nata", "pizza carbonara autentica guanciale pecorino receta", "Pizza Carbonara Auténtica: Crema de Huevo Pasteurizada vs Nata", "Cómo lograr la crema sedosa de pecorino y yema al salir del horno sin que el huevo se cuaje como tortilla a 400 °C.", ["Ariete 909", "Ooni Dual Platform Scales"]],
  ["piedras-y-aceros-pizza", "pizza-prosciutto-e-funghi-champinones-sin-agua", "como poner champinones en pizza sin que suelten agua", "Pizza Prosciutto e Funghi: Cómo Evitar Champiñones Aguados", "Laminado extrafino, salteado previo a fuego vivo y colocación del jamón cocido para mantener la base seca y crujiente.", ["Unicook Cordierita 38x30", "Dreamfarm Scizza"]],
  ["hornos-pizza-electricos", "pizza-barbacoa-casera-sin-quemar-salsa", "pizza barbacoa casera receta sin quemar salsa", "Pizza Barbacoa Casera: Cómo No Quemar los Azúcares al Hornear", "Por qué la salsa BBQ se carboniza antes de cocer la masa y cómo aplicarla en base fina más remate en hilo al salir del horno.", ["Ariete 909", "Wilton Perfect Results 14"]],
  ["bandejas-y-moldes-pizza", "pizza-hawaiana-gourmet-pina-asada-crujiente", "pizza hawaiana casera truco pina sin agua", "Pizza Hawaiana Gourmet: Truco de Piña Asada Sin Humedad", "Cómo caramelizar la piña a la plancha antes de hornear y equilibrar el dulzor con jalapeño fresco y buen jamón o bacon crujiente.", ["Wilton Perfect Results 14", "OXO Good Grips 4 Pizza Wheel"]],
  ["hornos-pizza-exterior", "pizza-mortadela-burrata-y-pistacho-receta-viral", "pizza mortadela burrata y pistacho receta", "Pizza de Mortadela, Burrata y Pistacho: Receta Viral Italiana", "Paso a paso de la pizza blanca más buscada en tendencias: horneado de base con fior di latte y montaje en frío al salir del horno.", ["Ooni Koda 16", "Ooni Pizza Topping Station"]],
  ["hornos-pizza-exterior", "pizza-marinara-tradicional-sin-queso-examen", "pizza marinara tradicional receta autentica", "Pizza Marinara Tradicional: El Examen Real Sin Queso", "Cómo equilibrar ajo laminado fino (sin amargar), orégano de montaña, tomate triturado y AOVE en una pizza ligera y vegana.", ["Gozney Roccbox", "Caputo Pizzeria 00"]],
  ["hornos-pizza-electricos", "pizza-pesto-genoves-stracciatella-tomates-cherry", "pizza pesto genoves y burrata receta", "Pizza de Pesto Genovés, Stracciatella y Cherrys Confitados", "Por qué el pesto de albahaca nunca debe hornearse desde el minuto cero (se oxida y amarga) y cómo montarlo en 2 tiempos.", ["Unold Luigi 68816", "Ooni Pizza Topping Station"]],
  ["hornos-pizza-exterior", "panuozzo-de-gragnano-bocadillo-masa-pizza", "panuozzo receta bocadillo masa de pizza", "Panuozzo de Gragnano: El Bocadillo de Masa de Pizza al Horno", "Técnica tradicional napolitana de doble horneado (primero el pan alargado, luego relleno y gratinado 2 minutos) tendencia en redes.", ["Ooni Perforated Peel 12", "Ooni Koda 12"]],
  ["eventos-y-servicio-pizza", "pizzetas-mini-pizzas-cumpleanos-lotes-congelacion", "receta pizzetas mini pizzas para cumpleanos", "Pizzetas y Mini-Pizzas para Cumpleaños: Lotes y Congelación", "Cómo preparar 60 mini-pizzas de 45 g con antelación, precocinarlas con tomate y sacarlas recién fundidas en 4 minutos el día de la fiesta.", ["Wilton Perfect Results 14", "Tapete Calentador Silicona"]],
  ["eventos-y-servicio-pizza", "cuanta-harina-queso-tomate-comprar-para-30-pizzas", "ingredientes para hacer 20 30 50 pizzas caseras", "Lista de Compra al Por Mayor para Hacer 20, 30 o 50 Pizzas", "Tabla exacta en kilos de harina 00, mozzarella, tomate triturado, levadura y sal para eventos familiares, colegios o asociaciones.", ["Caputo Pizzeria 00", "Ooni Dual Platform Scales"]],
  ["piedras-y-aceros-pizza", "hornear-pizza-con-ventilador-o-calor-arriba-abajo", "hornear pizza con ventilador o sin ventilador", "Hornear Pizza: ¿Con Ventilador (Convección) o Arriba y Abajo?", "Cuándo el ventilador reseca el borde antes de tiempo y qué modo exacto elegir según uses piedra refractaria, acero o bandeja metálica.", ["Unicook Cordierita 38x30", "Baking Steel Original"]],
  ["piedras-y-aceros-pizza", "ladrillos-refractarios-ferreteria-vs-piedra-cordierita", "ladrillos refractarios para pizza horno seguridad", "Ladrillos Refractarios de Ferretería vs Piedra de Cordierita", "Análisis honesto de seguridad alimentaria (metales pesados), porosidad, peso en rejillas y por qué la cordierita certificada compensa.", ["Unicook Cordierita 38x30", "Hans Grill Piedra + Pala"]],
  ["utensilios-masa-y-corte", "cronograma-pizza-night-48-horas-paso-a-paso", "horarios fermentacion pizza 48 horas cronograma", "Cronograma Exacto para una Pizza Night de 48 Horas", "Calendario hora por hora desde el jueves por la noche (amasado) hasta el sábado a las 21:00 h (horneado) para llegar sin apuros.", ["Ooni Pizza Dough Proofing Trays", "Ooni Dual Platform Scales"]],
  ["utensilios-masa-y-corte", "levadura-panaderia-vs-polvo-hornear-royal-pizza", "se puede hacer masa de pizza con polvo de hornear royal", "Levadura de Panadería vs Polvo de Hornear (Royal) en Pizza", "Diferencia química entre fermentación biológica y gasificante químico, cuándo usar cada uno y cómo afecta al sabor y la textura.", ["Ooni Dual Platform Scales", "Caputo Pizzeria 00"]],
  ["utensilios-masa-y-corte", "amasado-manual-bertinet-vs-amasadora-masa-pizza", "como amasar masa de pizza a mano tecnica bertinet", "Amasado Manual Francés (Bertinet) vs Amasadora en Pizza", "Cómo evitar que la amasadora planetaria sobrecaliente la masa por encima de 25 °C y técnica manual rápida para hidrataciones altas.", ["OXO Multi-Purpose Scraper", "ThermoPro TP30"]],
  ["utensilios-masa-y-corte", "prueba-membrana-windowpane-test-masa-pizza", "prueba de la membrana gluten masa pizza", "La Prueba de la Membrana (Windowpane Test) en Masa de Pizza", "Cómo saber en 5 segundos si tu red de gluten está suficientemente desarrollada y cuándo parar para no romper la elasticidad por sobre-amasado.", ["Ooni Pizza Dough Proofing Trays", "Caputo Pizzeria 00"]],
  ["utensilios-masa-y-corte", "que-hacer-con-masa-de-pizza-sobrante-recetas", "que hacer con masa de pizza sobrante recetas", "Qué Hacer con Masa de Pizza Sobrante: 5 Ideas Irresistibles", "Aprovecha hasta el último bollo preparando grissini crujientes, nudos de ajo (garlic knots), pan naan a la sartén o calzoncillos dulces.", ["Lodge P14P3", "OXO Multi-Purpose Scraper"]],
];

// Verify raw counts
console.assert(TRANSACTIONAL_SPECS.length === 150, `Expected 150 transactional, got ${TRANSACTIONAL_SPECS.length}`);
console.assert(INFORMATIONAL_SPECS.length === 130, `Expected 130 informational, got ${INFORMATIONAL_SPECS.length}`);

// Build normalized items
const allItems = [];

for (const row of TRANSACTIONAL_SPECS) {
  const [cluster, subtype, slug, primaryKeyword, title, metaDescription, brandsModels, visualBrief] = row;
  const requiresImage = Boolean(visualBrief);
  allItems.push({
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      `${primaryKeyword} amazon`,
      `${primaryKeyword} espana`,
      `${brandsModels[0].toLowerCase()} opiniones`,
      `${brandsModels[1] ? brandsModels[1].toLowerCase() : "comparativa pizza"}`,
    ],
    searchIntentSummary: `Intención comercial (${subtype}) para posicionar "${primaryKeyword}" con análisis técnico real en Amazon España y USA/Latam.`,
    title,
    metaDescription,
    amazonBrandsModels: brandsModels,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage,
    uniqueVisualBrief: visualBrief || null,
  });
}

for (const row of INFORMATIONAL_SPECS) {
  const [cluster, slug, primaryKeyword, title, metaDescription, recommendedBrands] = row;
  allItems.push({
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      `${primaryKeyword} guia`,
      `${primaryKeyword} tabla`,
      `consejos ${cluster.replace(/-/g, " ")}`,
    ],
    searchIntentSummary: `Intención informativa/tendencia Google Trends para responder "${primaryKeyword}" con tablas prácticas, cálculo real y recomendación contextual de Amazon.`,
    title,
    metaDescription,
    amazonBrandsModels: recommendedBrands,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
  });
}

// =========================================================================
// ASSIGN EXACT 20% DAY-1 INDEXED (56 items: 8 per cluster, ALL 20 images included)
// AND 80% VAULT (224 items: 56/month smooth daily Round-Robin drip over 120 days)
// =========================================================================
const CLUSTERS_ORDER = [
  "hornos-pizza-exterior",
  "hornos-pizza-electricos",
  "piedras-y-aceros-pizza",
  "palas-y-accesorios-horno",
  "bandejas-y-moldes-pizza",
  "utensilios-masa-y-corte",
  "eventos-y-servicio-pizza",
];

// Group by cluster
const byCluster = new Map(CLUSTERS_ORDER.map((c) => [c, []]));
for (const item of allItems) {
  byCluster.get(item.cluster).push(item);
}

const indexedSet = new Set();

// Rule 1: ALL 20 requiresImage === true items MUST be Day-1 indexed
for (const item of allItems) {
  if (item.requiresImage) {
    indexedSet.add(item.slug);
  }
}

// Rule 2: Balance every cluster to EXACTLY 8 Day-1 indexed items (7 * 8 = 56 exact = 20% of 280)
// Ensuring each cluster has 4–5 transactional + 3–4 informational active Day 1!
for (const cId of CLUSTERS_ORDER) {
  const pool = byCluster.get(cId);
  const currentInCluster = pool.filter((x) => indexedSet.has(x.slug));
  let count = currentInCluster.length;

  // Pick 3–4 core informational guides per cluster first
  const targetInfoInCluster = cId === "eventos-y-servicio-pizza" || cId === "utensilios-masa-y-corte" ? 4 : 3;
  const infoPool = pool.filter((x) => x.type === "informational" && !indexedSet.has(x.slug));
  let infoAdded = 0;
  for (const inf of infoPool) {
    if (count >= 8 || infoAdded >= targetInfoInCluster) break;
    indexedSet.add(inf.slug);
    count++;
    infoAdded++;
  }

  // Fill remaining slots up to 8 with key transactional articles (preferring single-product & vs-comparison)
  const transPool = pool.filter((x) => x.type === "transactional" && !indexedSet.has(x.slug));
  for (const tr of transPool) {
    if (count >= 8) break;
    indexedSet.add(tr.slug);
    count++;
  }
  // If cluster still < 8 (e.g. fewer transactional left), top up with informational
  for (const inf of infoPool) {
    if (count >= 8) break;
    if (!indexedSet.has(inf.slug)) {
      indexedSet.add(inf.slug);
      count++;
    }
  }
}

// Separate indexed (56) and vault (224)
const indexedItems = allItems
  .filter((x) => indexedSet.has(x.slug))
  .sort((a, b) => Number(b.requiresImage) - Number(a.requiresImage));

// Round-Robin Vault Queue: rotate through clusters alternating transactional and informational
const vaultQueues = new Map(
  CLUSTERS_ORDER.map((c) => {
    const items = byCluster.get(c).filter((x) => !indexedSet.has(x.slug));
    const trans = items.filter((x) => x.type === "transactional");
    const info = items.filter((x) => x.type === "informational");
    const interleaved = [];
    const maxLen = Math.max(trans.length, info.length);
    for (let i = 0; i < maxLen; i++) {
      if (trans[i]) interleaved.push(trans[i]);
      if (info[i]) interleaved.push(info[i]);
    }
    return [c, interleaved];
  })
);

const vaultOrdered = [];
let remaining = true;
while (remaining) {
  remaining = false;
  for (const c of CLUSTERS_ORDER) {
    const q = vaultQueues.get(c);
    if (q.length > 0) {
      vaultOrdered.push(q.shift());
      remaining = true;
    }
  }
}

function addDaysIso(baseIso, daysToAdd) {
  const dt = new Date(`${baseIso}T12:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + daysToAdd);
  return dt.toISOString().slice(0, 10);
}

// Assign exact smooth daily drip: 56 articles per 30-day month across 120 days (224 total)
// Per 30-day block: 26 days get 2 articles, 4 evenly spaced days (day 7, 15, 22, 30) get 1 article -> 56/month exact!
const dailySlots = [];
for (let month = 0; month < 4; month++) {
  for (let d = 1; d <= 30; d++) {
    const dayOffset = month * 30 + d;
    const countForDay = d === 7 || d === 15 || d === 22 || d === 30 ? 1 : 2;
    for (let k = 0; k < countForDay; k++) {
      dailySlots.push(addDaysIso(LAUNCH_DATE, dayOffset));
    }
  }
}

const finalPlan = [];
let idCounter = 1;

for (const item of indexedItems) {
  finalPlan.push({
    id: idCounter++,
    ...item,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
    status: "pending",
  });
}

for (let i = 0; i < vaultOrdered.length; i++) {
  finalPlan.push({
    id: idCounter++,
    ...vaultOrdered[i],
    seoStatus: "vault",
    releaseAt: dailySlots[i] || addDaysIso(LAUNCH_DATE, 120),
    status: "pending",
  });
}

// Populate relatedClusterSlugs strictly respecting releaseAt <= self.releaseAt (ZERO links to future noindex!)
for (const item of finalPlan) {
  const candidates = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prefer top-ranking pillars & indexed items first
  candidates.sort((a, b) => {
    const scoreA = (a.requiresImage ? 3 : 0) + (a.seoStatus === "indexed" ? 2 : 0) + (a.type !== item.type ? 1 : 0);
    const scoreB = (b.requiresImage ? 3 : 0) + (b.seoStatus === "indexed" ? 2 : 0) + (b.type !== item.type ? 1 : 0);
    return scoreB - scoreA;
  });
  item.relatedClusterSlugs = candidates.slice(0, 4).map((c) => c.slug);
}

// Write compact 1-line-per-object JSON array to save tokens
const lines = ["["];
for (let i = 0; i < finalPlan.length; i++) {
  const comma = i < finalPlan.length - 1 ? "," : "";
  lines.push("  " + JSON.stringify(finalPlan[i]) + comma);
}
lines.push("]");

fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Generated ${finalPlan.length} SEO plan items -> ${OUT_PATH}`);
