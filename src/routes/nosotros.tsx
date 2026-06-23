import { createFileRoute } from "@tanstack/react-router";
import manifesto from "@/assets/manifesto.webp";
import { CTABand } from "@/components/site/CTABand";
import { useLang } from "@/i18n";
import type { DictKey } from "@/i18n/dict";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros · Marenostro Charter" },
      {
        name: "description",
        content: "Una pequeña empresa familiar de charter náutico nacida en Palma en 2014.",
      },
      { property: "og:title", content: "Nosotros · Marenostro Charter" },
      { property: "og:description", content: "Historia, equipo y bases de operación." },
    ],
  }),
  component: Nosotros,
});

const team: { name: string; roleKey: DictKey; lineKey: DictKey }[] = [
  { name: "Marta Vives", roleKey: "about.team.1.role", lineKey: "about.team.1.line" },
  { name: "Jordi Bonet", roleKey: "about.team.2.role", lineKey: "about.team.2.line" },
  { name: "Hèctor Coll", roleKey: "about.team.3.role", lineKey: "about.team.3.line" },
];

function Nosotros() {
  const { t } = useLang();
  return (
    <div className="bg-sand">
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-40 lg:pt-52 pb-20">
        <div className="eyebrow">{t("about.eyebrow")}</div>
        <h1 className="display-xl mt-6 max-w-4xl">
          {t("about.title.l1")}
          <br />
          <span className="italic font-light">{t("about.title.l2")}</span>
        </h1>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pb-32 grid gap-16 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5 image-zoom aspect-[4/5]">
          <img
            src={manifesto}
            alt="Detalle de cubierta"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-6 text-lg leading-relaxed text-navy">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <p className="font-display text-2xl italic font-light text-ink-muted">
            {t("about.quote")}
          </p>
        </div>
      </section>

      <section className="bg-sand-deep">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32">
          <div className="eyebrow">{t("about.team.eyebrow")}</div>
          <h2 className="display-md mt-6">{t("about.team.title")}</h2>
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {team.map((m) => (
              <div key={m.name} className="hairline pt-8">
                <h3 className="font-display text-2xl">{m.name}</h3>
                <div className="eyebrow text-ink-muted mt-2">{t(m.roleKey)}</div>
                <p className="mt-6 text-ink-muted leading-relaxed">{t(m.lineKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32">
        <div className="grid gap-12 md:grid-cols-3 text-sm">
          {[
            ["Palma de Mallorca", "Moll Vell, 12 · 07012", "+34 971 000 000"],
            ["Barcelona", "Passeig Joan de Borbó, 88 · 08003", "+34 932 000 000"],
            ["Maó, Menorca", "Moll de Llevant, 220 · 07701", "+34 971 100 000"],
          ].map(([city, addr, phone]) => (
            <div key={city} className="hairline pt-6">
              <div className="eyebrow text-ink-muted">{t("about.bases.eyebrow")}</div>
              <h3 className="font-display text-2xl mt-2">{city}</h3>
              <p className="mt-4 text-ink-muted">{addr}</p>
              <p className="text-ink-muted">{phone}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </div>
  );
}
