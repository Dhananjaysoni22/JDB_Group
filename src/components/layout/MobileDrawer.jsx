import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import { siteConfig } from '../../data/siteConfig';

export function MobileDrawer({ isOpen, onClose, onBookConsult }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden mt-2.5 max-w-[1360px] mx-auto rounded-3xl bg-[#FBF9F6]/98 backdrop-blur-lg border border-[#E6DFD7] shadow-2xl px-6 py-5 space-y-3 animate-reveal">
      <nav
        aria-label="Mobile Navigation"
        className="flex flex-col space-y-1 text-xs font-semibold uppercase tracking-[0.14em]"
      >
        {siteConfig.navLinks.map((link, idx) => {
          const isLast = idx === siteConfig.navLinks.length - 1;

          if (link.hasDropdown) {
            return (
              <div
                key={link.to}
                className={!isLast ? 'border-b theme-border' : ''}
              >
                <div className="flex items-center justify-between">
                  <NavLink
                    to={link.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `py-2.5 flex-1 transition-colors ${
                        isActive ? 'theme-accent-text font-bold' : 'hover:opacity-75'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-expanded={servicesExpanded}
                    aria-label="Toggle Services Submenu"
                    onClick={() => setServicesExpanded((prev) => !prev)}
                    className="p-2 text-[#9B1B1B] cursor-pointer"
                  >
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        servicesExpanded ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </button>
                </div>

                {servicesExpanded && (
                  <div className="pl-3 pb-3 space-y-1.5">
                    {servicesData.map((service) => (
                      <NavLink
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex items-center gap-2 py-1.5 text-[11px] tracking-[0.1em] ${
                            isActive
                              ? 'theme-accent-text font-bold'
                              : 'theme-text-muted hover:text-[#9B1B1B]'
                          }`
                        }
                      >
                        <span className="text-[#9B1B1B]">{service.num}</span>
                        <span>{service.title}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) =>
                `py-2.5 ${!isLast ? 'border-b theme-border' : ''} transition-colors ${
                  isActive ? 'theme-accent-text font-bold' : 'hover:opacity-75'
                }`
              }
            >
              {link.label}
            </NavLink>
          );
        })}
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
