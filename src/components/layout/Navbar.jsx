import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useModals } from '../../context/useModals';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';
import { BrandLogo } from './BrandLogo';
import { MobileDrawer } from './MobileDrawer';
import { ServicesDropdown } from './ServicesDropdown';

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const { openConsultModal } = useModals();

  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [servicesOpen]);

  const toggleMobileMenu = () => {
    setMobileOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  const closeMobileMenu = () => {
    setMobileOpenPath(null);
  };

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 130);
  };

  const closeServicesImmediate = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 theme-bg-primary/95 backdrop-blur-md border-b theme-border transition-colors">
      <Container className="h-20 flex items-center justify-between gap-3 lg:gap-6">
        <BrandLogo onClick={closeMobileMenu} />

        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-8 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap"
        >
          {siteConfig.navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                  onFocus={openServicesMenu}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      closeServicesImmediate();
                    }
                  }}
                >
                  <NavLink
                    to={link.to}
                    onClick={closeServicesImmediate}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    className={({ isActive }) =>
                      `relative py-1 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                        isActive
                          ? 'theme-accent-text after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#9B1B1B]'
                          : 'hover:opacity-70'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180 text-[#9B1B1B]' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </NavLink>

                  <ServicesDropdown
                    isOpen={servicesOpen}
                    onClose={closeServicesImmediate}
                  />
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'theme-accent-text after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#9B1B1B]'
                      : 'hover:opacity-70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openConsultModal('Strategic Real Estate Consultation')}
            className="hidden sm:inline-flex items-center gap-2.5 px-5 py-3 theme-btn theme-accent-bg text-xs font-semibold uppercase tracking-[0.15em] shadow-sm cursor-pointer whitespace-nowrap"
          >
            <span>Book Consultation</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileOpen}
            onClick={toggleMobileMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 theme-btn border theme-border cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </Container>

      <MobileDrawer
        isOpen={mobileOpen}
        onClose={closeMobileMenu}
        onBookConsult={() => openConsultModal('Strategic Real Estate Consultation')}
      />
    </header>
  );
}
