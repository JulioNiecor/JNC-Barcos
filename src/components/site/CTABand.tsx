import { Link } from "@tanstack/react-router";
import { useLang } from "@/i18n";

export function CTABand() {
  const { t } = useLang();
  return (
    <section className="bg-navy text-sand">
      <div className="mx-auto max-w-[1400px] px-6 py-32 lg:px-12 lg:py-44 text-center">
        <div className="eyebrow text-sand/60">{t("cta.eyebrow")}</div>
        <h2 className="display-lg mt-6 text-sand">
          {t("cta.title.l1")}
          <br />
          <span className="italic font-light text-sand/80">{t("cta.title.l2")}</span>
        </h2>
        <div className="mt-12">
          <Link
            to="/contacto"
            className="inline-block border-b border-sand pb-1 eyebrow tracking-[0.3em] hover:text-rope hover:border-rope transition-colors"
          >
            {t("common.startInquiry")}
          </Link>
        </div>
      </div>
    </section>
  );
}
