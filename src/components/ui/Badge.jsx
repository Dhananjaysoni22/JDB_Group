export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-block px-3 py-1 theme-btn theme-accent-bg text-[10px] font-bold uppercase tracking-[0.15em] shadow-xs ${className}`}
    >
      {children}
    </span>
  );
}
