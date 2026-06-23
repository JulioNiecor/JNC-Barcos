import menorca from "@/assets/route-menorca.webp";
import capdecreus from "@/assets/route-capdecreus.webp";
import tramuntana from "@/assets/route-tramuntana.webp";
import ibiza from "@/assets/route-ibiza.webp";

type Bi<T> = { es: T; en: T };

export type Route = {
  slug: string;
  name: Bi<string>;
  region: Bi<string>;
  duration: Bi<string>;
  stops: Bi<string[]>;
  fromPrice: Bi<string>;
  image: string;
  excerpt: Bi<string>;
};

export const routes: Route[] = [
  {
    slug: "menorca-calas",
    name: { es: "Menorca, calas vírgenes", en: "Menorca, hidden coves" },
    region: { es: "Islas Baleares", en: "Balearic Islands" },
    duration: { es: "7 días", en: "7 days" },
    stops: {
      es: ["Maó", "Cala Pregonda", "Cala Macarella", "Cala en Porter", "Ciutadella"],
      en: ["Maó", "Cala Pregonda", "Cala Macarella", "Cala en Porter", "Ciutadella"],
    },
    fromPrice: { es: "desde 8.400 €", en: "from €8,400" },
    image: menorca,
    excerpt: {
      es: "Una semana navegando el norte y el sur de Menorca, durmiendo en calas accesibles solo desde el mar.",
      en: "A week sailing both the north and south of Menorca, sleeping in coves only reachable from the sea.",
    },
  },
  {
    slug: "cap-de-creus",
    name: { es: "Cap de Creus & Costa Brava", en: "Cap de Creus & Costa Brava" },
    region: { es: "Catalunya", en: "Catalonia" },
    duration: { es: "5 días", en: "5 days" },
    stops: {
      es: ["Palamós", "Cadaqués", "Cap de Creus", "Port Lligat", "Roses"],
      en: ["Palamós", "Cadaqués", "Cap de Creus", "Port Lligat", "Roses"],
    },
    fromPrice: { es: "desde 6.200 €", en: "from €6,200" },
    image: capdecreus,
    excerpt: {
      es: "El paisaje que pintó Dalí desde el agua: rocas rojizas, fondos vírgenes y cenas tardías en Cadaqués.",
      en: "The landscape Dalí painted, seen from the water: reddish rocks, pristine seabeds and late dinners in Cadaqués.",
    },
  },
  {
    slug: "tramuntana",
    name: { es: "Mallorca · Serra de Tramuntana", en: "Mallorca · Serra de Tramuntana" },
    region: { es: "Islas Baleares", en: "Balearic Islands" },
    duration: { es: "6 días", en: "6 days" },
    stops: {
      es: ["Palma", "Andratx", "Sa Foradada", "Sóller", "Cala Tuent"],
      en: ["Palma", "Andratx", "Sa Foradada", "Sóller", "Cala Tuent"],
    },
    fromPrice: { es: "desde 9.800 €", en: "from €9,800" },
    image: tramuntana,
    excerpt: {
      es: "La costa más espectacular del Mediterráneo occidental, con acantilados que caen a 400 m sobre el mar.",
      en: "The most spectacular coast in the western Mediterranean, with cliffs falling 400 m to the sea.",
    },
  },
  {
    slug: "ibiza-formentera",
    name: { es: "Ibiza & Formentera", en: "Ibiza & Formentera" },
    region: { es: "Islas Baleares", en: "Balearic Islands" },
    duration: { es: "5 días", en: "5 days" },
    stops: {
      es: ["Eivissa", "Cala Saona", "Espalmador", "Es Caló", "Cala d'Hort"],
      en: ["Eivissa", "Cala Saona", "Espalmador", "Es Caló", "Cala d'Hort"],
    },
    fromPrice: { es: "desde 11.500 €", en: "from €11,500" },
    image: ibiza,
    excerpt: {
      es: "Aguas transparentes que cambian de turquesa a esmeralda según la hora. Atardeceres frente a Es Vedrà.",
      en: "Clear waters that shift from turquoise to emerald with the hour. Sunsets facing Es Vedrà.",
    },
  },
];

export const findRoute = (slug: string) => routes.find((r) => r.slug === slug);
