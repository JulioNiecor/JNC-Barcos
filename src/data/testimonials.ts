type Bi<T> = { es: T; en: T };

export type Testimonial = {
  quote: Bi<string>;
  author: string;
  context: Bi<string>;
};

export const testimonials: Testimonial[] = [
  {
    quote: {
      es: "Reservamos por una semana y acabamos extendiendo tres días más. El barco impecable, pero lo que marca la diferencia es la atención: discreta, anticipatoria, nunca invasiva.",
      en: "We booked for a week and ended up extending three more days. The boat was impeccable, but what makes the difference is the attention: discreet, anticipatory, never intrusive.",
    },
    author: "Laura M.",
    context: {
      es: "Charter en Alborán 58 · Julio 2024",
      en: "Charter on Alborán 58 · July 2024",
    },
  },
  {
    quote: {
      es: "Llevábamos años buscando una compañía que entendiera el lujo sin estridencias. Marenostro lo ha conseguido. Volveremos.",
      en: "We had been looking for years for a company that understood quiet luxury. Marenostro got it right. We'll be back.",
    },
    author: "Andrés & Beatriz",
    context: {
      es: "Charter en Mistral 72 · Agosto 2024",
      en: "Charter on Mistral 72 · August 2024",
    },
  },
];
