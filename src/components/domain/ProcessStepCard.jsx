import { HeritageCard } from '../ui/HeritageCard';

export function ProcessStepCard({ step }) {
  return (
    <HeritageCard className="p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center justify-center w-11 h-11 theme-btn theme-accent-bg theme-display text-xl font-bold">
            {step.num}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] theme-text-muted">
            Phase {step.num}
          </span>
        </div>
        <h3 className="theme-display text-2xl font-semibold mb-2.5">{step.title}</h3>
        <p className="text-sm theme-text-muted font-light leading-relaxed">
          {step.desc}
        </p>
      </div>
    </HeritageCard>
  );
}
