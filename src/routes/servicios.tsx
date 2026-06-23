import { createFileRoute } from "@tanstack/react-router";
import { CTABand } from "@/components/site/CTABand";
import { useLang } from "@/i18n";
import type { DictKey } from "@/i18n/dict";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios · Marenostro Charter" },
      {
        name: "description",
        content: "Charter con patrón, bareboat, gestión integral, transfers y catering a bordo.",
      },
      { property: "og:title", content: "Servicios · Marenostro Charter" },
      { property: "og:description", content: "Todo lo que rodea a una buena semana en el mar." },
    ],
  }),
  component: Servicios,
});

const services: { n: string; titleKey: DictKey; bodyKey: DictKey }[] = [
  { n: "I", titleKey: "srv.1.title", bodyKey: "srv.1.body" },
  { n: "II", titleKey: "srv.2.title", bodyKey: "srv.2.body" },
  { n: "III", titleKey: "srv.3.title", bodyKey: "srv.3.body" },
  { n: "IV", titleKey: "srv.4.title", bodyKey: "srv.4.body" },
  { n: "V", titleKey: "srv.5.title", bodyKey: "srv.5.body" },
  { n: "VI", titleKey: "srv.6.title", bodyKey: "srv.6.body" },
];

function Servicios() {
  const { t } = useLang();
  return (
    <div className="bg-sand">
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-40 lg:pt-52 pb-20">
        <div className="eyebrow">{t("srv.eyebrow")}</div>
        <h1 className="display-xl mt-6 max-w-4xl">
          {t("srv.title.l1")}
          <br />
          <span className="italic font-light">{t("srv.title.l2")}</span>
        </h1>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 lg:px-12 pb-32">
        <ul className="divide-y divide-navy/10">
          {services.map((s) => (
            <li key={s.n} className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10">
              <div className="md:col-span-1 font-display text-rope text-3xl">{s.n}</div>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl">{t(s.titleKey)}</h3>
              </div>
              <div className="md:col-span-7 text-ink-muted leading-relaxed">{t(s.bodyKey)}</div>
            </li>
          ))}
        </ul>
      </section>

      <CTABand />
    </div>
  );
}
