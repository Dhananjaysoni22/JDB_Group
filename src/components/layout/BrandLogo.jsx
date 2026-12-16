import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export function BrandLogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-3 group focus:outline-none min-w-0 lg:shrink-0"
    >
      <img
        src="/jdb-logo.png"
        alt={`${siteConfig.brandName} ${siteConfig.brandHighlight}`}
        className="h-9 sm:h-10 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="hidden sm:block border-l border-[#E6DFD7] pl-3 text-[9.5px] uppercase tracking-[0.18em] theme-text-muted leading-snug whitespace-nowrap">
        Strategic Real
        <br />
        Estate Advisory
      </span>
    </Link>
  );
}
