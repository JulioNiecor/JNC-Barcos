import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { boats, type BoatType } from "@/data/boats";
import { BoatCard } from "@/components/site/BoatCard";
import { CTABand } from "@/components/site/CTABand";
import { Reveal } from "@/components/site/Section";
import { useLang } from "@/i18n";

export const Route = createFileRoute("/flota/")({
  head: () => ({
    meta: [
      { title: "La flota · Marenostro Charter" },
      {
        name: "description",
        content: "Veleros, catamaranes y yates a motor disponibles en Baleares y Costa Brava.",
      },
      { property: "og:title", content: "La flota · Marenostro Charter" },
      {
        property: "og:description",
        content: "Una flota seleccionada para navegar el Mediterráneo.",
      },
    ],
  }),
  component: FlotaIndex,
});

const TYPES: {
  key: BoatType | "all";
  tKey: "fleet.type.all" | "fleet.type.sail" | "fleet.type.cat" | "fleet.type.motor";
}[] = [
  { key: "all", tKey: "fleet.type.all" },
  { key: "sail", tKey: "fleet.type.sail" },
  { key: "cat", tKey: "fleet.type.cat" },
  { key: "motor", tKey: "fleet.type.motor" },
];

const BASES = [
  "all",
  "Palma de Mallorca",
  "Eivissa",
  "Barcelona",
  "Maó, Menorca",
  "Palamós",
] as const;

function FlotaIndex() {
  const { t } = useLang();
  const [type, setType] = useState<BoatType | "all">("all");
  const [base, setBase] = useState<(typeof BASES)[number]>("all");

  const filtered = useMemo(
    () =>
      boats.filter(
        (b) => (type === "all" || b.type === type) && (base === "all" || b.base === base),
      ),
    [type, base],
  );

  return (
    <div className="bg-sand">
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-40 lg:pt-52 pb-16">
        <div className="eyebrow">{t("fleet.eyebrow")}</div>
        <h1 className="display-xl mt-6 max-w-4xl">
          {t("fleet.title.l1")}
          <br />
          <span className="italic font-light">{t("fleet.title.l2")}</span>
        </h1>
        <p className="mt-8 max-w-xl text-ink-muted">{t("fleet.intro")}</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pb-16">
        <div className="hairline pt-8 flex flex-wrap items-center gap-x-10 gap-y-6 text-sm">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-ink-muted">{t("fleet.filter.type")}</span>
            {TYPES.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setType(opt.key)}
                className={`cursor-pointer pb-0.5 border-b transition-colors ${
                  type === opt.key
                    ? "border-navy text-navy"
                    : "border-transparent text-ink-muted hover:text-navy"
                }`}
              >
                {t(opt.tKey)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="eyebrow text-ink-muted">{t("fleet.filter.base")}</span>
            {BASES.map((b) => (
              <button
                key={b}
                onClick={() => setBase(b)}
                className={`cursor-pointer pb-0.5 border-b transition-colors ${
                  base === b
                    ? "border-navy text-navy"
                    : "border-transparent text-ink-muted hover:text-navy"
                }`}
              >
                {b === "all" ? t("fleet.base.all") : b}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pb-32">
        {filtered.length === 0 ? (
          <p className="text-ink-muted py-20 text-center">{t("fleet.empty")}</p>
        ) : (
          <Reveal
            stagger
            key={`${type}-${base}`}
            className="grid gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((b) => (
              <BoatCard key={b.slug} boat={b} />
            ))}
          </Reveal>
        )}
      </section>

      <CTABand />
    </div>
  );
}
