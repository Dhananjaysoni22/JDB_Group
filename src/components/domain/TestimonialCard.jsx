import { Badge } from '../ui/Badge';
import { HeritageCard } from '../ui/HeritageCard';

export function TestimonialCard({ testimonial, isSelected, onSelect }) {
  return (
    <HeritageCard
      as="article"
      onClick={onSelect}
      style={isSelected ? { borderColor: 'var(--accent)' } : undefined}
      className={`w-full h-full p-5 cursor-pointer flex flex-col justify-between ${
        isSelected ? 'ring-2 ring-offset-1 ring-[#9B1B1B]/30' : ''
      }`}
    >
      <div>
        <div
          className="relative aspect-[16/10] overflow-hidden mb-5 bg-[#F4EFEA]"
          style={{ borderRadius: 'calc(var(--radius-card) * 0.7)' }}
        >
          <img
            src={testimonial.image}
            alt={testimonial.project}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                'https://placehold.co/800x500/FDF2F2/9B1B1B?text=Client+Story';
            }}
            className="arch-img-zoom w-full h-full object-cover"
          />
          <Badge className="absolute top-3 left-3 px-2.5 py-0.5 tracking-[0.16em]">
            {testimonial.num}
          </Badge>
        </div>
        <p className="theme-display italic text-xl leading-[1.42] mb-5">
          {testimonial.quote}
        </p>
      </div>

      <div className="pt-4 border-t theme-border flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold">{testimonial.author}</h3>
          <p className="text-[11px] theme-text-muted">{testimonial.project}</p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] theme-accent-text">
          {isSelected ? 'Selected' : 'Read'}
        </span>
      </div>
    </HeritageCard>
  );
}
