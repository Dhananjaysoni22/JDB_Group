import { Badge } from "../ui/Badge";
import { HeritageCard } from "../ui/HeritageCard";

export function PropertyCard({ property, onInspect }) {
  const fallbackSrc = `https://placehold.co/800x550/FDF2F2/9B1B1B?text=${encodeURIComponent(
    property.name,
  )}`;

  return (
    <HeritageCard
      as="article"
      onClick={() => onInspect(property)}
      className="overflow-hidden cursor-pointer flex flex-col justify-between group"
    >
      <div>
        <div className="relative aspect-[16/11] overflow-hidden theme-bg-secondary">
          <img
            src={property.image}
            alt={property.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackSrc;
            }}
            className="arch-img-zoom w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <Badge className="absolute top-3 left-3">{property.status}</Badge>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] theme-accent-text mb-1">
            {property.location}
          </p>
          <h3 className="theme-display text-2xl font-semibold">
            {property.name}
          </h3>
          <p className="text-xs theme-text-muted font-light leading-relaxed mt-2 line-clamp-2">
            {property.desc}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3.5 border-t theme-border flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span>EXPLORE PROJECT</span>
        <span className="theme-accent-text">Inspect →</span>
      </div>
    </HeritageCard>
  );
}
