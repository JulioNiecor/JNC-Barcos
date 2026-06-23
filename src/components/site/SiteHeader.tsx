import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLang } from "@/i18n";
import { isInitialLoad } from "@/lib/introState";

export function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const [animating, setAnimating] = useState(() => {
    if (typeof window !== "undefined") {
      const isHome = window.location.pathname === "/";
      const seen = sessionStorage.getItem("introSeen");
      return isInitialLoad && (isHome || !seen);
    }
    return false;
  });

  const nav = [
    { to: "/flota", label: t("nav.fleet") },
    { to: "/experiencias", label: t("nav.experiences") },
    { to: "/servicios", label: t("nav.services") },
    { to: "/nosotros", label: t("nav.about") },
    { to: "/contacto", label: t("nav.contact") },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (animating) {
      const timer = setTimeout(() => setAnimating(false), 5500);
      return () => clearTimeout(timer);
    }
  }, [animating]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-[1000ms] ease-out ${
        animating ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      } ${
        scrolled && !animating
          ? "bg-sand/90 backdrop-blur-md border-b border-rope/30"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-12 transition-[padding] duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <Link to="/" className="font-display text-2xl tracking-[0.2em] uppercase text-navy">
          Marenostro
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="eyebrow link-underline text-navy hover:text-navy"
              activeProps={{ className: "eyebrow link-underline text-navy [&::after]:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex" aria-label={t("header.langLabel")}>
          <LangButton active={lang === "es"} onClick={() => setLang("es")}>
            ES
          </LangButton>
          <span className="text-ink-muted text-xs">·</span>
          <LangButton active={lang === "en"} onClick={() => setLang("en")}>
            EN
          </LangButton>
        </div>

        <button
          className="cursor-pointer md:hidden eyebrow text-navy"
          onClick={() => setOpen((v) => !v)}
          aria-label={t("nav.menu")}
        >
          {open ? t("nav.close") : t("nav.menu")}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-rope/30 bg-sand">
          <nav className="flex flex-col px-6 py-6 gap-5">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-navy"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-4 border-t border-navy/10">
              <LangButton active={lang === "es"} onClick={() => setLang("es")}>
                ES
              </LangButton>
              <span className="text-ink-muted text-xs">·</span>
              <LangButton active={lang === "en"} onClick={() => setLang("en")}>
                EN
              </LangButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function LangButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer eyebrow text-xs tracking-[0.3em] transition-colors ${
        active ? "text-navy border-b border-navy pb-0.5" : "text-ink-muted hover:text-navy"
      }`}
    >
      {children}
    </button>
  );
}
