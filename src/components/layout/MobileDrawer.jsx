import { NavLink } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

export function MobileDrawer({ isOpen, onClose, onBookConsult }) {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden theme-bg-primary border-t theme-border px-6 py-5 space-y-3">
      <nav
        aria-label="Mobile Navigation"
        className="flex flex-col space-y-1 text-xs font-semibold uppercase tracking-[0.14em]"
      >
        {siteConfig.navLinks.map((link, idx) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={onClose}
            className={({ isActive }) =>
              `py-2.5 ${
                idx < siteConfig.navLinks.length - 1 ? 'border-b theme-border' : ''
              } transition-colors ${
                isActive ? 'theme-accent-text font-bold' : 'hover:opacity-75'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => {
          onClose();
          onBookConsult();
        }}
        className="w-full py-3.5 theme-btn theme-accent-bg text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
      >
        Book Consultation
      </button>
    </div>
  );
}
