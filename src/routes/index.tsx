import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-yacht.webp";
import manifestoImg from "@/assets/manifesto.webp";
import { boats } from "@/data/boats";
import { routes } from "@/data/routes";
import { testimonials } from "@/data/testimonials";
import { BoatCard } from "@/components/site/BoatCard";
import { CTABand } from "@/components/site/CTABand";
import { Reveal } from "@/components/site/Section";
import { useLang } from "@/i18n";
import { isInitialLoad } from "@/lib/introState";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Marenostro · Charter privado en el Mediterráneo" },
      {
        name: "description",
        content:
          "Alquiler de veleros, catamaranes y yates en Baleares y Costa Brava. Una flota seleccionada, gestión discreta, semanas a medida.",
      },
      { property: "og:title", content: "Marenostro · Charter privado en el Mediterráneo" },
      {
        property: "og:description",
        content: "Una flota seleccionada para navegar el Mediterráneo con calma.",
      },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, lang } = useLang();
  const featured = boats.slice(0, 3);
  const featuredRoutes = routes.slice(0, 3);

  const [introDelay] = useState(() => {
    if (typeof window !== "undefined") {
      const isHome = window.location.pathname === "/";
      const seen = sessionStorage.getItem("introSeen");
      const introWillPlay = isInitialLoad && (isHome || !seen);
      return introWillPlay ? 5500 : 0;
    }
    return 0;
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Marenostro Charter",
    image: "https://marenostro-charter.com" + heroImg,
    description: "Alquiler de veleros, catamaranes y yates en Baleares y Costa Brava.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Palma de Mallorca",
      addressCountry: "ES",
    },
    telephone: "+34971000000",
  };

  return (
    <div className="bg-sand">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImg}
            alt="Velero clásico al atardecer en el Mediterráneo"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/15 to-navy/30" />
        <div className="relative mx-auto max-w-[1400px] w-full px-6 pb-20 lg:px-12 lg:pb-32 text-sand">
          <div
            className="eyebrow text-sand/80 hero-rise"
            style={{ ["--rise-delay" as never]: `${introDelay + 100}ms` }}
          >
            {t("home.hero.eyebrow")}
          </div>
          <h1
            className="display-xl mt-8 max-w-4xl text-sand hero-rise"
            style={{ ["--rise-delay" as never]: `${introDelay + 260}ms` }}
          >
            {t("home.hero.title.l1")}
            <br />
            <span className="italic font-light text-sand/90">{t("home.hero.title.l2")}</span>
          </h1>
          <p
            className="mt-8 max-w-xl text-base leading-relaxed text-sand/80 hero-rise"
            style={{ ["--rise-delay" as never]: `${introDelay + 520}ms` }}
          >
            {t("home.hero.body")}
          </p>
          <div
            className="mt-12 flex flex-wrap items-center gap-10 hero-rise"
            style={{ ["--rise-delay" as never]: `${introDelay + 720}ms` }}
          >
            <Link
              to="/flota"
              className="eyebrow text-sand border-b border-sand pb-1 hover:text-rope hover:border-rope transition-colors"
            >
              {t("common.viewFleet")}
            </Link>
            <Link to="/contacto" className="eyebrow text-sand/80 link-underline">
              {t("common.checkAvailability")}
            </Link>
          </div>
        </div>
      </section>

      {/* FLOTA DESTACADA */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-48">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">{t("home.fleet.eyebrow")}</div>
            <h2 className="display-lg mt-6">
              {t("home.fleet.title.l1")}
              <br />
              <span className="italic">{t("home.fleet.title.l2")}</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 text-sm text-ink-muted leading-relaxed">
            {t("home.fleet.intro")}
          </div>
        </div>

        <Reveal stagger className="mt-20 grid gap-12 md:grid-cols-3">
          {featured.map((b) => (
            <BoatCard key={b.slug} boat={b} />
          ))}
        </Reveal>

        <div className="mt-16 text-center">
          <Link to="/flota" className="eyebrow link-underline">
            {t("common.viewAllFleet")}
          </Link>
        </div>
      </section>

      {/* MANIFIESTO */}
      <section className="bg-sand-deep">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-48 grid gap-16 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-5">
            <div className="image-zoom aspect-[4/5]">
              <img
                src={manifestoImg}
                alt="Detalle de cubierta de teca"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={200} className="md:col-span-6 md:col-start-7">
            <div className="eyebrow">{t("home.manifesto.eyebrow")}</div>
            <p className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight italic font-light mt-8 text-navy">
              {t("home.manifesto.quote")}
            </p>
            <div className="hairline mt-10 pt-6 text-sm text-ink-muted">
              {t("home.manifesto.sign")}
            </div>
          </Reveal>
        </div>
      </section>

      {/* RUTAS */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-48">
        <div className="flex items-end justify-between gap-8 mb-16">
          <div>
            <div className="eyebrow">{t("home.routes.eyebrow")}</div>
            <h2 className="display-lg mt-6">{t("home.routes.title")}</h2>
          </div>
          <Link
            to="/experiencias"
            className="hidden md:inline eyebrow link-underline whitespace-nowrap"
          >
            {t("common.viewAll")}
          </Link>
        </div>

        <Reveal stagger className="grid gap-12 md:grid-cols-3">
          {featuredRoutes.map((r) => (
            <Link to="/experiencias" key={r.slug} className="group block">
              <div className="image-zoom aspect-[4/5] bg-sand-deep">
                <img
                  src={r.image}
                  alt={r.name[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-6">
                <div className="eyebrow text-ink-muted">
                  {r.region[lang]} · {r.duration[lang]}
                </div>
                <h3 className="font-display text-2xl mt-2 transition-colors duration-500 group-hover:text-rope">
                  {r.name[lang]}
                </h3>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">{r.excerpt[lang]}</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* SERVICIO INCLUIDO */}
      <section className="bg-sand-deep">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-48 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="eyebrow">{t("home.included.eyebrow")}</div>
            <h2 className="display-md mt-6">
              {t("home.included.title.l1")} <br />
              <span className="italic">{t("home.included.title.l2")}</span>
            </h2>
          </div>
          <Reveal as="ul" stagger className="md:col-span-7 md:col-start-6 divide-y divide-navy/10">
            {(["1", "2", "3", "4", "5", "6"] as const).map((n, i) => (
              <li key={n} className="flex items-baseline gap-8 py-6">
                <span className="font-display text-rope text-xl w-10">
                  {["I", "II", "III", "IV", "V", "VI"][i]}
                </span>
                <span className="text-lg text-navy">{t(`home.included.${n}` as const)}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="mx-auto max-w-[1100px] px-6 lg:px-12 py-32 lg:py-48">
        <Reveal stagger className="space-y-24">
          {testimonials.map((te) => (
            <figure key={te.author}>
              <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight font-light text-navy">
                <span className="italic text-rope">“</span>
                {te.quote[lang]}
                <span className="italic text-rope">”</span>
              </blockquote>
              <figcaption className="hairline mt-10 pt-5 text-sm text-ink-muted">
                {te.author} · {te.context[lang]}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <CTABand />
    </div>
  );
}
