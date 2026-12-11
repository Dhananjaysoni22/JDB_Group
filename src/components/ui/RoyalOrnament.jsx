export function RoyalOrnament({ variant = 'hero', className = '' }) {
  if (variant === 'editorial') {
    return (
      <div
        className={`flex items-center justify-center gap-3 ${className}`}
        aria-hidden="true"
      >
        <span className="h-px w-14 sm:w-20 bg-current opacity-20" />
        <span className="w-3.5 h-3.5 border theme-accent-border rounded-[2px] flex items-center justify-center rotate-45">
          <span className="w-1.5 h-1.5 theme-accent-bg" />
        </span>
        <span className="h-px w-14 sm:w-20 bg-current opacity-20" />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 py-1 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-[#9B1B1B]/30" />
      <span className="w-2.5 h-2.5 border border-[#9B1B1B] rotate-45" />
      <span className="h-px w-16 bg-[#9B1B1B]/30" />
    </div>
  );
}
