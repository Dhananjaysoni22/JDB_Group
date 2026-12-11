import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export function BrandLogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none min-w-0 lg:shrink-0"
    >
      <div className="w-10 h-10 sm:w-11 sm:h-11 theme-btn theme-accent-bg flex items-center justify-center shadow-sm shrink-0">
        <svg className="w-6 h-6 text-white" viewBox="0 0 32 32" fill="none">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M12 9V19C12 21.2091 10.2091 23 8 23"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M17 9H21.5C23.433 9 25 10.567 25 12.5C25 14.433 23.433 16 21.5 16H17V9Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M17 16H22C23.933 16 25.5 17.567 25.5 19.5C25.5 21.433 23.933 23 22 23H17V16Z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div>
        <span className="block theme-display font-semibold text-2xl leading-none tracking-tight">
          {siteConfig.brandName}{' '}
          <span className="theme-accent-text">{siteConfig.brandHighlight}</span>
        </span>
        <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.22em] theme-text-muted mt-1 truncate">
          {siteConfig.tagline}
        </span>
      </div>
    </Link>
  );
}
