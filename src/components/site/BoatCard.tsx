import { Link } from "@tanstack/react-router";
import { boatTypeLabel, formatPrice, type Boat } from "@/data/boats";
import { useLang } from "@/i18n";

export function BoatCard({ boat }: { boat: Boat }) {
  const { t, lang } = useLang();
  return (
    <Link to="/flota/$slug" params={{ slug: boat.slug }} className="group block">
      <div className="image-zoom aspect-[4/5] bg-sand-deep">
        <img
          src={boat.image}
          alt={boat.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <div>
          <div className="eyebrow text-ink-muted">
            {boatTypeLabel(boat.type, lang)} · {boat.base}
          </div>
          <h3 className="font-display text-2xl mt-2 text-navy transition-colors duration-500 group-hover:text-rope">
            {boat.name}
          </h3>
        </div>
        <div className="text-right text-sm text-ink-muted whitespace-nowrap transition-transform duration-500 group-hover:-translate-x-1">
          {boat.length} · {boat.capacity} {t("common.pax")}
        </div>
      </div>
      <div className="mt-3 text-sm text-ink-muted">
        {t("common.from")} {formatPrice(boat.priceFrom, lang)} {t("common.perWeek")}
      </div>
    </Link>
  );
}
