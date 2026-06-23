import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { boats } from "@/data/boats";
import { useLang } from "@/i18n";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto · Marenostro Charter" },
      {
        name: "description",
        content: "Cuéntanos cómo imaginas tu charter. Respondemos en menos de 24 horas.",
      },
      { property: "og:title", content: "Contacto · Marenostro Charter" },
      { property: "og:description", content: "Iniciar una conversación con Marenostro." },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-sand">
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-40 lg:pt-52 pb-20">
        <div className="eyebrow">{t("contact.eyebrow")}</div>
        <h1 className="display-xl mt-6 max-w-4xl">
          {t("contact.title.l1")}
          <br />
          <span className="italic font-light">{t("contact.title.l2")}</span>
        </h1>
        <p className="mt-8 max-w-xl text-ink-muted">{t("contact.body")}</p>
        <div className="mt-8 max-w-xl rounded bg-rope/10 p-4 border border-rope/20 text-sm text-navy">
          <strong>{t("contact.portfolio.warning")}</strong> {t("contact.portfolio.msg")}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-12 pb-32 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          {sent ? (
            <div className="hairline pt-10">
              <div className="eyebrow">{t("contact.sent.eyebrow")}</div>
              <h2 className="display-md mt-6">{t("contact.sent.title")}</h2>
              <p className="mt-6 text-ink-muted">{t("contact.sent.body")}</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-8"
            >
              <Row>
                <Field label={t("contact.f.name")} name="name" />
                <Field label={t("contact.f.surname")} name="surname" />
              </Row>
              <Row>
                <Field label={t("contact.f.email")} name="email" type="email" />
                <Field label={t("contact.f.phone")} name="phone" type="tel" />
              </Row>
              <Row>
                <Field
                  label={t("contact.f.dates")}
                  name="dates"
                  placeholder={t("contact.f.datesPh")}
                />
                <SelectField
                  label={t("contact.f.interest")}
                  name="interest"
                  options={[t("contact.f.interest.any"), ...boats.map((b) => b.name)]}
                />
              </Row>
              <div>
                <label htmlFor="message" className="eyebrow text-ink-muted">
                  {t("contact.f.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-3 w-full border-b border-navy/20 bg-transparent py-3 focus:border-navy outline-none resize-none"
                  placeholder={t("contact.f.messagePh")}
                />
              </div>
              <div className="pt-6">
                <button
                  type="submit"
                  className="eyebrow tracking-[0.3em] border-b border-navy pb-1 hover:text-rope hover:border-rope transition-colors"
                >
                  {t("contact.send")}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="md:col-span-4 md:col-start-9 hairline pt-10 space-y-10">
          <div>
            <div className="eyebrow text-ink-muted">{t("contact.aside.main")}</div>
            <p className="mt-4 font-display text-2xl">Palma de Mallorca</p>
            <p className="mt-1 text-ink-muted text-sm">Moll Vell, 12 · 07012</p>
          </div>
          <div>
            <div className="eyebrow text-ink-muted">{t("contact.aside.bcn")}</div>
            <p className="mt-4 font-display text-2xl">Port Vell</p>
            <p className="mt-1 text-ink-muted text-sm">Passeig Joan de Borbó, 88 · 08003</p>
          </div>
          <div className="hairline pt-6">
            <div className="eyebrow text-ink-muted">{t("contact.aside.direct")}</div>
            <p className="mt-4 text-navy">+34 971 000 000</p>
            <p className="text-navy">hola@marenostro.example</p>
            <p className="mt-4 text-ink-muted text-sm">{t("contact.aside.wa")}</p>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-8 sm:grid-cols-2">{children}</div>;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow text-ink-muted">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        className="mt-3 w-full border-b border-navy/20 bg-transparent py-3 focus:border-navy outline-none"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow text-ink-muted">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="mt-3 w-full border-b border-navy/20 bg-transparent py-3 focus:border-navy outline-none text-navy"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
