export function SpotlightQuote({ testimonial, totalCount = 9, onPrev, onNext }) {
  const formattedTotal = String(totalCount).padStart(2, '0');

  return (
    <div
      className="mt-10 theme-bg-tint border theme-accent-border p-7 sm:p-10"
      style={{ borderRadius: 'var(--radius-card)' }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] theme-accent-text">
            Featured Client Story • {testimonial.num} of {formattedTotal}
          </span>
          <blockquote className="theme-display italic text-2xl sm:text-3xl leading-[1.35] mt-2 mb-3">
            {testimonial.quote}
          </blockquote>
          <p className="text-xs sm:text-sm font-semibold">
            {testimonial.author} —{' '}
            <span className="font-light theme-text-muted">
              {testimonial.role} ({testimonial.project})
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous Testimonial"
            className="w-11 h-11 theme-btn border theme-border theme-bg-card flex items-center justify-center hover:opacity-80 cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next Testimonial"
            className="w-11 h-11 theme-btn theme-accent-bg flex items-center justify-center cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
