import { Link } from 'react-router-dom';

const variantClasses = {
  primary: 'theme-btn theme-accent-bg shadow-md',
  outline:
    'theme-btn border border-[#9B1B1B]/40 text-[#9B1B1B] hover:bg-[#FDF2F2] bg-transparent',
  secondary:
    'theme-btn border theme-border theme-bg-card text-[#1A1615] hover:opacity-85',
};

export function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  onClick,
  className = '',
  ...rest
}) {
  const baseClass = `inline-flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer ${
    variantClasses[variant] || variantClasses.primary
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClass} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass} {...rest}>
      {children}
    </button>
  );
}
