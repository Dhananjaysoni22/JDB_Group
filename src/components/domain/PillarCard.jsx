import { HeritageCard } from '../ui/HeritageCard';

export function PillarCard({ pillar }) {
  return (
    <HeritageCard className="p-7 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="theme-display text-3xl font-bold theme-accent-text">
            {pillar.num}
          </span>
          <span className="h-px w-10 theme-accent-bg opacity-40" />
        </div>
        <h3 className="theme-display text-2xl font-semibold mb-3">{pillar.title}</h3>
        <p className="text-sm theme-text-muted font-light leading-relaxed">
          {pillar.desc}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t theme-border text-[10px] font-bold uppercase tracking-[0.18em] theme-accent-text">
        JDB Advisory Pillar
      </div>
    </HeritageCard>
  );
}
