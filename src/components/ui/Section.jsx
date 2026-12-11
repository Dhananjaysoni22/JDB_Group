export function Section({
  id,
  variant = 'primary',
  bordered = true,
  ariaLabelledby,
  className = '',
  children,
}) {
  const bgClass = variant === 'secondary' ? 'theme-bg-secondary' : 'theme-bg-primary';
  const borderClass = bordered ? 'border-b theme-border' : '';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`py-20 sm:py-28 ${bgClass} ${borderClass} ${className}`}
    >
      {children}
    </section>
  );
}
