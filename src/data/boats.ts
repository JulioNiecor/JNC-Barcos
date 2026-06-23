import boat1 from "@/assets/boat-1.webp";
import boat2 from "@/assets/boat-2.webp";
import boat3 from "@/assets/boat-3.webp";
import boat4 from "@/assets/boat-4.webp";
import boat5 from "@/assets/boat-5.webp";
import boat6 from "@/assets/boat-6.webp";
import type { Lang } from "@/i18n/dict";

export type BoatType = "sail" | "cat" | "motor";

type Bi<T> = { es: T; en: T };

export type Boat = {
  slug: string;
  name: string;
  type: BoatType;
  length: string;
  year: number;
  capacity: number;
  cabins: number;
  baths: number;
  base: string;
  priceFrom: number;
  image: string;
  gallery: string[];
  tagline: Bi<string>;
  description: Bi<string[]>;
  specs: { label: Bi<string>; value: Bi<string> }[];
  equipment: Bi<string[]>;
  seasons: { label: Bi<string>; weeks: Bi<string>; price: Bi<string> }[];
};

const seasonsTemplate = (low: string, mid: string, high: string): Boat["seasons"] => [
  {
    label: { es: "Temporada baja", en: "Low season" },
    weeks: { es: "Abr · May · Oct", en: "Apr · May · Oct" },
    price: { es: `desde ${low}`, en: `from ${low}` },
  },
  {
    label: { es: "Temporada media", en: "Mid season" },
    weeks: { es: "Jun · Sep", en: "Jun · Sep" },
    price: { es: `desde ${mid}`, en: `from ${mid}` },
  },
  {
    label: { es: "Temporada alta", en: "High season" },
    weeks: { es: "Jul · Ago", en: "Jul · Aug" },
    price: { es: `desde ${high}`, en: `from ${high}` },
  },
];

const specLabels = {
  length: { es: "Eslora", en: "Length" },
  beam: { es: "Manga", en: "Beam" },
  draft: { es: "Calado", en: "Draft" },
  cabins: { es: "Camarotes", en: "Cabins" },
  baths: { es: "Baños", en: "Heads" },
  engine: { es: "Motor", en: "Engine" },
  year: { es: "Año", en: "Year" },
  base: { es: "Base", en: "Base" },
};

const same = (v: string) => ({ es: v, en: v });

export const boats: Boat[] = [
  {
    slug: "alboran-58",
    name: "Alborán 58",
    type: "sail",
    length: "17.8 m",
    year: 2021,
    capacity: 8,
    cabins: 4,
    baths: 3,
    base: "Palma de Mallorca",
    priceFrom: 12500,
    image: boat1,
    gallery: [boat1, boat5, boat4],
    tagline: {
      es: "Velero performance cruiser para travesías serenas.",
      en: "A performance cruiser for serene passages.",
    },
    description: {
      es: [
        "Diseñado para quienes buscan navegar con elegancia sin renunciar a la deportividad. El Alborán 58 combina líneas modernas con un interior de roble claro y detalles en latón cepillado.",
        "Cuatro camarotes en suite, comedor exterior bajo bimini y un cockpit despejado que invita a pasar las tardes fondeados frente a una cala desierta.",
      ],
      en: [
        "Designed for those who want to sail with elegance without giving up performance. The Alborán 58 pairs modern lines with a light oak interior and brushed brass details.",
        "Four en-suite cabins, an outdoor dining area under the bimini and a clear cockpit that invites long afternoons anchored in front of a deserted cove.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("17.8 m") },
      { label: specLabels.beam, value: same("5.2 m") },
      { label: specLabels.draft, value: same("2.4 m") },
      { label: specLabels.cabins, value: same("4") },
      { label: specLabels.baths, value: same("3") },
      { label: specLabels.engine, value: same("Volvo 110 hp") },
      { label: specLabels.year, value: same("2021") },
      { label: specLabels.base, value: same("Palma") },
    ],
    equipment: {
      es: [
        "Aire acondicionado",
        "Watermaker 180 l/h",
        "Generador 11 kVA",
        "Tender 3.4 m",
        "Equipo de snorkel",
        "Paddle surf",
        "Wifi satélite",
        "Sonido Bose interior y exterior",
      ],
      en: [
        "Air conditioning",
        "Watermaker 180 l/h",
        "11 kVA generator",
        "Tender 3.4 m",
        "Snorkelling gear",
        "Paddleboard",
        "Satellite Wi-Fi",
        "Bose sound, indoor and outdoor",
      ],
    },
    seasons: seasonsTemplate("12.500 €", "15.800 €", "19.400 €"),
  },
  {
    slug: "lumen-46",
    name: "Lumen 46",
    type: "cat",
    length: "14.0 m",
    year: 2023,
    capacity: 10,
    cabins: 4,
    baths: 4,
    base: "Eivissa",
    priceFrom: 14200,
    image: boat2,
    gallery: [boat2, boat6, boat1],
    tagline: {
      es: "Catamarán contemporáneo con flybridge solárium.",
      en: "A contemporary catamaran with a sun-deck flybridge.",
    },
    description: {
      es: [
        "Estable, luminoso y silencioso. El Lumen 46 ofrece la sensación de un loft flotante: ventanales de suelo a techo, cocina abierta y un flybridge pensado para mirar el horizonte.",
        "Ideal para familias o dos parejas que comparten travesía sin renunciar a intimidad.",
      ],
      en: [
        "Stable, light-filled and quiet. The Lumen 46 feels like a floating loft: floor-to-ceiling windows, an open galley and a flybridge built for the horizon.",
        "Perfect for families or two couples sharing a trip without giving up privacy.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("14.0 m") },
      { label: specLabels.beam, value: same("7.7 m") },
      { label: specLabels.draft, value: same("1.3 m") },
      { label: specLabels.cabins, value: same("4") },
      { label: specLabels.baths, value: same("4") },
      { label: specLabels.engine, value: same("2 x Yanmar 57 hp") },
      { label: specLabels.year, value: same("2023") },
      { label: specLabels.base, value: same("Eivissa") },
    ],
    equipment: {
      es: [
        "Aire acondicionado integral",
        "Placas solares 1.200 W",
        "Tender con motor 25 hp",
        "Equipo de buceo (4 pax)",
        "Paddle surf y kayak",
        "Cocina vitrocerámica y horno",
        "Wifi 4G dual",
        "Bimini eléctrico",
      ],
      en: [
        "Full air conditioning",
        "1,200 W solar panels",
        "Tender with 25 hp engine",
        "Dive gear (4 guests)",
        "Paddleboard and kayak",
        "Ceramic hob and oven",
        "Dual 4G Wi-Fi",
        "Electric bimini",
      ],
    },
    seasons: seasonsTemplate("14.200 €", "17.500 €", "22.000 €"),
  },
  {
    slug: "mistral-72",
    name: "Mistral 72",
    type: "motor",
    length: "22.0 m",
    year: 2019,
    capacity: 10,
    cabins: 4,
    baths: 4,
    base: "Barcelona",
    priceFrom: 28000,
    image: boat3,
    gallery: [boat3, boat6, boat2],
    tagline: {
      es: "Yate de motor con flybridge para travesías rápidas.",
      en: "A flybridge motor yacht built for swift passages.",
    },
    description: {
      es: [
        "Construcción italiana con interiores en nogal oscuro y cuero crema. El Mistral 72 conecta puertos con discreción: salir de Barcelona después de comer y dormir en Cadaqués.",
        "Capitán y marinera incluidos. Chef opcional.",
      ],
      en: [
        "Italian build with dark walnut interiors and cream leather. The Mistral 72 connects ports with discretion: leave Barcelona after lunch and sleep in Cadaqués.",
        "Captain and stewardess included. Chef on request.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("22.0 m") },
      { label: specLabels.beam, value: same("5.6 m") },
      { label: specLabels.draft, value: same("1.6 m") },
      { label: specLabels.cabins, value: { es: "4 + 2 trip.", en: "4 + 2 crew" } },
      { label: specLabels.baths, value: same("4") },
      { label: specLabels.engine, value: same("2 x MAN 1.000 hp") },
      { label: specLabels.year, value: same("2019") },
      { label: specLabels.base, value: same("Barcelona") },
    ],
    equipment: {
      es: [
        "Tripulación profesional (2)",
        "Estabilizadores giroscópicos",
        "Tender Williams jet 385",
        "Seabobs",
        "Equipo de buceo completo",
        "Jacuzzi en proa",
        "Sistema Crestron",
        "Catering a la carta",
      ],
      en: [
        "Professional crew (2)",
        "Gyroscopic stabilisers",
        "Williams jet 385 tender",
        "Seabobs",
        "Full dive gear",
        "Bow jacuzzi",
        "Crestron system",
        "À la carte catering",
      ],
    },
    seasons: seasonsTemplate("28.000 €", "34.000 €", "42.000 €"),
  },
  {
    slug: "cefiro-44",
    name: "Céfiro 44",
    type: "sail",
    length: "13.4 m",
    year: 2018,
    capacity: 6,
    cabins: 3,
    baths: 2,
    base: "Maó, Menorca",
    priceFrom: 6800,
    image: boat4,
    gallery: [boat4, boat1, boat5],
    tagline: {
      es: "Velero clásico de líneas atemporales, perfecto para Menorca.",
      en: "A timeless classic sailboat, perfect for Menorca.",
    },
    description: {
      es: [
        "Casco azul cobalto, cubierta de teca y un interior de caoba que huele a madera barnizada. El Céfiro 44 es un velero para escuchar el viento.",
        "Tres camarotes confortables y un cockpit profundo, ideal para travesías cortas entre calas.",
      ],
      en: [
        "Cobalt-blue hull, teak deck and a mahogany interior that smells of varnished wood. The Céfiro 44 is a sailboat for listening to the wind.",
        "Three comfortable cabins and a deep cockpit, ideal for short hops between coves.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("13.4 m") },
      { label: specLabels.beam, value: same("4.2 m") },
      { label: specLabels.draft, value: same("2.1 m") },
      { label: specLabels.cabins, value: same("3") },
      { label: specLabels.baths, value: same("2") },
      { label: specLabels.engine, value: same("Yanmar 75 hp") },
      { label: specLabels.year, value: same("2018") },
      { label: specLabels.base, value: same("Maó") },
    ],
    equipment: {
      es: [
        "Velas North Sails",
        "Piloto automático",
        "Plotter B&G",
        "Nevera y congelador",
        "Tender 2.7 m",
        "Equipo de snorkel",
        "Bluetooth Fusion",
        "Toldo de fondeo",
      ],
      en: [
        "North Sails",
        "Autopilot",
        "B&G plotter",
        "Fridge and freezer",
        "Tender 2.7 m",
        "Snorkelling gear",
        "Fusion Bluetooth",
        "Anchor awning",
      ],
    },
    seasons: seasonsTemplate("6.800 €", "8.400 €", "10.900 €"),
  },
  {
    slug: "boreal-52",
    name: "Boreal 52",
    type: "sail",
    length: "15.8 m",
    year: 2022,
    capacity: 8,
    cabins: 3,
    baths: 2,
    base: "Palamós",
    priceFrom: 10400,
    image: boat5,
    gallery: [boat5, boat1, boat4],
    tagline: {
      es: "Crucero rápido para regatas suaves y travesías largas.",
      en: "A fast cruiser for soft racing and long passages.",
    },
    description: {
      es: [
        "Construido en composite ligero, el Boreal 52 alcanza los 9 nudos con facilidad. Su interior nórdico —fresno blanqueado, textiles en lino crudo— acompaña la calma de las jornadas largas.",
        "Recomendado para tripulaciones con experiencia previa o con patrón a bordo.",
      ],
      en: [
        "Built in light composite, the Boreal 52 reaches 9 knots with ease. Its Nordic interior — bleached ash, raw linen textiles — matches the calm of long days at sea.",
        "Recommended for experienced crews or with a skipper on board.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("15.8 m") },
      { label: specLabels.beam, value: same("4.8 m") },
      { label: specLabels.draft, value: same("2.6 m") },
      { label: specLabels.cabins, value: same("3") },
      { label: specLabels.baths, value: same("2") },
      { label: specLabels.engine, value: same("Volvo 80 hp") },
      { label: specLabels.year, value: same("2022") },
      { label: specLabels.base, value: same("Palamós") },
    ],
    equipment: {
      es: [
        "Quilla retráctil",
        "Velas Code 0",
        "Watermaker",
        "Aire acondicionado",
        "Tender 3.1 m",
        "Stand-up paddle",
        "Wifi 4G",
        "Cafetera espresso",
      ],
      en: [
        "Retractable keel",
        "Code 0 sails",
        "Watermaker",
        "Air conditioning",
        "Tender 3.1 m",
        "Stand-up paddleboard",
        "4G Wi-Fi",
        "Espresso machine",
      ],
    },
    seasons: seasonsTemplate("10.400 €", "12.600 €", "16.200 €"),
  },
  {
    slug: "siroco-62",
    name: "Siroco 62",
    type: "motor",
    length: "18.9 m",
    year: 2020,
    capacity: 8,
    cabins: 3,
    baths: 3,
    base: "Palma de Mallorca",
    priceFrom: 18900,
    image: boat6,
    gallery: [boat6, boat3, boat2],
    tagline: {
      es: "Power catamarán con plataforma de baño extendida.",
      en: "A power catamaran with an extended swim platform.",
    },
    description: {
      es: [
        "Catamarán a motor de líneas suaves y cubierta ancha. Su plataforma de baño se convierte en una pequeña playa privada cuando se fondea.",
        "Perfecto para una semana de relax entre calas de Mallorca y Cabrera.",
      ],
      en: [
        "A power catamaran with soft lines and a wide deck. The swim platform turns into a small private beach at anchor.",
        "Perfect for a relaxed week between the coves of Mallorca and Cabrera.",
      ],
    },
    specs: [
      { label: specLabels.length, value: same("18.9 m") },
      { label: specLabels.beam, value: same("8.4 m") },
      { label: specLabels.draft, value: same("1.4 m") },
      { label: specLabels.cabins, value: same("3") },
      { label: specLabels.baths, value: same("3") },
      { label: specLabels.engine, value: same("2 x Volvo 480 hp") },
      { label: specLabels.year, value: same("2020") },
      { label: specLabels.base, value: same("Palma") },
    ],
    equipment: {
      es: [
        "Tripulación (capitán + marinera)",
        "Tender 3.8 m con 60 hp",
        "Seabob",
        "Equipo snorkel premium",
        "Hidromasaje en proa",
        "Cocina exterior",
        "Sonido JL Audio",
        "Wifi satélite",
      ],
      en: [
        "Crew (captain + stewardess)",
        "Tender 3.8 m with 60 hp",
        "Seabob",
        "Premium snorkelling gear",
        "Bow hydromassage",
        "Outdoor galley",
        "JL Audio sound",
        "Satellite Wi-Fi",
      ],
    },
    seasons: seasonsTemplate("18.900 €", "23.500 €", "29.800 €"),
  },
];

export const findBoat = (slug: string) => boats.find((b) => b.slug === slug);

export const TYPE_LABEL: Record<BoatType, Bi<string>> = {
  sail: { es: "Velero", en: "Sailing yacht" },
  cat: { es: "Catamarán", en: "Catamaran" },
  motor: { es: "Motor", en: "Motor yacht" },
};

export function boatTypeLabel(t: BoatType, lang: Lang): string {
  return TYPE_LABEL[t][lang];
}

export function formatPrice(value: number, lang: Lang): string {
  if (lang === "en") return `€${value.toLocaleString("en-GB")}`;
  return `${value.toLocaleString("es-ES")} €`;
}
