export function HeritageCard({
  children,
  onClick,
  className = '',
  style,
  as: Component = 'div',
}) {
  return (
    <Component
      onClick={onClick}
      style={style}
      className={`theme-card border ${className}`}
    >
      {children}
    </Component>
  );
}
