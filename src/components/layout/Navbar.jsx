import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useModals } from "../../context/useModals";
import { siteConfig } from "../../data/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { MobileDrawer } from "./MobileDrawer";
import { ServicesDropdown } from "./ServicesDropdown";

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
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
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
    }, 140);
  };

  const closeServicesImmediate = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-2.5 sm:top-3.5 z-40 pointer-events-none px-3 sm:px-6 lg:px-10 my-2.5 sm:my-3">
      <div className="pointer-events-auto max-w-[1360px] mx-auto h-16 sm:h-[68px] px-4 sm:px-6 lg:px-7 rounded-full bg-[#FBF9F6]/92 backdrop-blur-lg border border-[#E6DFD7] shadow-[0_14px_38px_-14px_rgba(26,22,21,0.16)] flex items-center justify-between gap-3 lg:gap-5">
        <BrandLogo onClick={closeMobileMenu} />

        {/* Capsule Navigation Links Rail */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-white/80 border border-[#E6DFD7]/80 rounded-full p-1 text-[11.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap"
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
                      `px-3.5 xl:px-4 py-2 rounded-full inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
                        isActive
                          ? "bg-[#9B1B1B] text-white shadow-xs"
                          : "text-[#1A1615] hover:bg-[#FDF2F2] hover:text-[#9B1B1B]"
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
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
                  `px-3.5 xl:px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[#9B1B1B] text-white shadow-xs"
                      : "text-[#1A1615] hover:bg-[#FDF2F2] hover:text-[#9B1B1B]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              openConsultModal("Strategic Real Estate Consultation")
            }
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full theme-accent-bg hover:bg-[#7A1414] text-xs font-semibold uppercase tracking-[0.14em] shadow-sm transition-colors cursor-pointer whitespace-nowrap"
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
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border theme-border bg-white/80 hover:border-[#9B1B1B] transition-colors cursor-pointer"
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
      </div>

      <div className="pointer-events-auto">
        <MobileDrawer
          isOpen={mobileOpen}
          onClose={closeMobileMenu}
          onBookConsult={() =>
            openConsultModal("Strategic Real Estate Consultation")
          }
        />
      </div>
    </header>
  );
}
