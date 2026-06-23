import { createFileRoute, Link } from "@tanstack/react-router";
import { routes } from "@/data/routes";
import { CTABand } from "@/components/site/CTABand";
import { useLang } from "@/i18n";

export const Route = createFileRoute("/experiencias")({
  head: () => ({
    meta: [
      { title: "Experiencias y rutas · Marenostro Charter" },
      {
        name: "description",
        content: "Itinerarios de charter en Mallorca, Menorca, Ibiza, Formentera y Costa Brava.",
      },
      { property: "og:title", content: "Experiencias y rutas · Marenostro Charter" },
      {
        property: "og:description",
        content: "Rutas pensadas con calma por el Mediterráneo occidental.",
      },
      { property: "og:image", content: routes[0].image },
    ],
  }),
  component: Experiencias,
});

function Experiencias() {
  const { t, lang } = useLang();
  return (
    <div className="bg-sand">
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-40 lg:pt-52 pb-20">
        <div className="eyebrow">{t("exp.eyebrow")}</div>
        <h1 className="display-xl mt-6 max-w-4xl">
          {t("exp.title.l1")}
          <br />
          <span className="italic font-light">{t("exp.title.l2")}</span>
        </h1>
        <p className="mt-8 max-w-xl text-ink-muted">{t("exp.body")}</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pb-32 space-y-32">
        {routes.map((r, i) => (
          <div
            key={r.slug}
            className={`grid gap-12 md:grid-cols-12 md:items-center ${i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
          >
            <div className="md:col-span-7 image-zoom aspect-[16/10] bg-sand-deep">
              <img
                src={r.image}
                alt={r.name[lang]}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="eyebrow text-ink-muted">
                {r.region[lang]} · {r.duration[lang]}
              </div>
              <h2 className="display-md mt-5">{r.name[lang]}</h2>
              <p className="mt-6 text-ink-muted leading-relaxed">{r.excerpt[lang]}</p>
              <ol className="mt-8 hairline pt-6 space-y-3 text-sm">
                {r.stops[lang].map((s, idx) => (
                  <li key={s} className="flex gap-4">
                    <span className="text-rope font-display w-6">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex items-baseline justify-between">
                <span className="font-display text-2xl">{r.fromPrice[lang]}</span>
                <Link to="/contacto" className="eyebrow link-underline">
                  {t("common.request")}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CTABand />
    </div>
  );
}
