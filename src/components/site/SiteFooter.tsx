import { Link } from "@tanstack/react-router";
import { useLang } from "@/i18n";

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="bg-navy text-sand">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-3xl tracking-[0.2em] uppercase">Marenostro</div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-sand/70">
              {t("footer.tagline")}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow text-sand/60">{t("footer.navigate")}</div>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/flota" className="link-underline">
                  {t("nav.fleet")}
                </Link>
              </li>
              <li>
                <Link to="/experiencias" className="link-underline">
                  {t("nav.experiences")}
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="link-underline">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="link-underline">
                  {t("nav.about")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="eyebrow text-sand/60">{t("footer.contact")}</div>
            <ul className="mt-5 space-y-3 text-sm text-sand/85">
              <li>Moll Vell, 12 · 07012 Palma</li>
              <li>Passeig Joan de Borbó, 88 · 08003 Barcelona</li>
              <li>+34 971 000 000</li>
              <li>
                <a href="mailto:hola@marenostro.example" className="link-underline">
                  hola@marenostro.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded bg-rope/20 p-4 text-xs text-sand/80 text-center border border-rope/30">
          <strong>{t("footer.portfolio.warning")}</strong> {t("footer.portfolio.msg")}
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-sand/15 pt-8 text-xs text-sand/60 md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} Marenostro Charter. JNC. {t("footer.rights")}
          </span>
          <div className="flex gap-6">
            <a href="#" className="link-underline">
              {t("footer.legal")}
            </a>
            <a href="#" className="link-underline">
              {t("footer.privacy")}
            </a>
            <a href="#" className="link-underline">
              {t("footer.cookies")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
