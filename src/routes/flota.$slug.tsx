import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { findBoat, boats, boatTypeLabel, formatPrice, type Boat } from "@/data/boats";
import { CTABand } from "@/components/site/CTABand";
import { useLang } from "@/i18n";

export const Route = createFileRoute("/flota/$slug")({
  loader: ({ params }) => {
    const boat = findBoat(params.slug);
    if (!boat) throw notFound();
    return { boat };
  },
  head: ({ loaderData }) => {
    const b = loaderData?.boat;
    return {
      meta: [
        { title: b ? `${b.name} · Marenostro Charter` : "Barco · Marenostro" },
        {
          name: "description",
          content: b ? `${b.tagline.es} ${b.length}, ${b.capacity} pax. Base ${b.base}.` : "",
        },
        { property: "og:title", content: b ? `${b.name} · Marenostro` : "" },
        { property: "og:description", content: b?.tagline.es ?? "" },
        ...(b ? [{ property: "og:image", content: b.image }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center px-6 text-center">
      <div>
        <div className="eyebrow">404</div>
        <h1 className="display-lg mt-4">
          Ese barco no está en la flota. / That boat isn't in the fleet.
        </h1>
        <Link to="/flota" className="mt-8 inline-block eyebrow link-underline">
          ← Volver a la flota
        </Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen flex items-center justify-center px-6">
      <p className="text-ink-muted">No se ha podido cargar el barco.</p>
    </div>
  ),
  component: BoatDetail,
});

function BoatDetail() {
  const { boat } = Route.useLoaderData() as { boat: Boat };
  const { t, lang } = useLang();
  const others = boats.filter((b) => b.slug !== boat.slug).slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: boat.name,
    image: `https://marenostro-charter.com${boat.image}`,
    description: boat.tagline.es,
    offers: {
      "@type": "Offer",
      url: `https://marenostro-charter.com/flota/${boat.slug}`,
      priceCurrency: "EUR",
      price: boat.priceFrom.toString(),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="bg-sand">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="pt-32 lg:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Link to="/flota" className="eyebrow link-underline text-ink-muted">
            {t("common.back")}
          </Link>
          <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="eyebrow">
                {boatTypeLabel(boat.type, lang)} · {boat.base}
              </div>
              <h1 className="display-xl mt-6">{boat.name}</h1>
              <p className="mt-6 max-w-xl font-display text-2xl italic font-light text-ink-muted">
                {boat.tagline[lang]}
              </p>
            </div>
            <div className="md:col-span-3 md:col-start-10 text-sm text-ink-muted">
              <div>{t("common.from")}</div>
              <div className="font-display text-3xl text-navy mt-1">
                {formatPrice(boat.priceFrom, lang)}
              </div>
              <div>{t("common.perWeek")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 mt-16">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-8 image-zoom aspect-[4/3] bg-sand-deep">
            <img src={boat.gallery[0]} alt={boat.name} className="h-full w-full object-cover" />
          </div>
          <div className="md:col-span-4 flex md:flex-col gap-4">
            {boat.gallery.slice(1, 3).map((g, i) => (
              <div key={i} className="image-zoom flex-1 aspect-[4/3] bg-sand-deep">
                <img
                  src={g}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-44 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="eyebrow">{t("boat.aboard")}</div>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-navy">
            {boat.description[lang].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="eyebrow">{t("boat.specs")}</div>
          <dl className="mt-8 divide-y divide-navy/10">
            {boat.specs.map((s) => (
              <div key={s.label.es} className="flex justify-between py-3 text-sm">
                <dt className="text-ink-muted">{s.label[lang]}</dt>
                <dd className="text-navy">{s.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="bg-sand-deep">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="eyebrow">{t("boat.equipment.eyebrow")}</div>
            <h2 className="display-md mt-6">{t("boat.equipment.title")}</h2>
          </div>
          <ul className="md:col-span-7 md:col-start-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 text-navy">
            {boat.equipment[lang].map((e) => (
              <li key={e} className="flex items-baseline gap-3 border-b border-navy/10 py-3">
                <span className="text-rope">·</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32">
        <div className="eyebrow">{t("boat.seasons.eyebrow")}</div>
        <h2 className="display-md mt-6">{t("boat.seasons.title")}</h2>
        <div className="mt-12 hairline">
          {boat.seasons.map((s) => (
            <div
              key={s.label.es}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline py-8 border-b border-navy/10"
            >
              <div className="md:col-span-4 font-display text-2xl text-navy">{s.label[lang]}</div>
              <div className="md:col-span-5 text-ink-muted">{s.weeks[lang]}</div>
              <div className="md:col-span-3 md:text-right font-display text-2xl text-navy">
                {s.price[lang]}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <Link to="/contacto" className="eyebrow link-underline">
            {t("common.requestAvailability")}
          </Link>
        </div>
      </section>

      <section className="bg-sand-deep">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32">
          <div className="eyebrow">{t("boat.others.eyebrow")}</div>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {others.map((b) => (
              <BoatCardLite
                key={b.slug}
                slug={b.slug}
                name={b.name}
                image={b.image}
                meta={`${boatTypeLabel(b.type, lang)} · ${b.length}`}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

function BoatCardLite({
  slug,
  name,
  image,
  meta,
}: {
  slug: string;
  name: string;
  image: string;
  meta: string;
}) {
  return (
    <Link to="/flota/$slug" params={{ slug }} className="block group">
      <div className="image-zoom aspect-[4/5] bg-sand">
        <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="mt-5">
        <div className="eyebrow text-ink-muted">{meta}</div>
        <h3 className="font-display text-xl mt-2">{name}</h3>
      </div>
    </Link>
  );
}
