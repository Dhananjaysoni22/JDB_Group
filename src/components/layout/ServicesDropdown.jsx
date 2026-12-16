import { Link, NavLink } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import { ServiceIcon } from './ServiceIcon';

export function ServicesDropdown({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[300px] max-w-[90vw]"
      role="region"
      aria-label="JDB Group Services Menu"
    >
      <div className="bg-white border border-[#E6DFD7] rounded-2xl shadow-[0_18px_40px_-14px_rgba(26,22,21,0.16)] p-2 animate-reveal">
        <div className="space-y-0.5">
          {servicesData.map((service) => (
            <NavLink
              key={service.slug}
              to={`/services/${service.slug}`}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-[#FDF2F2] text-[#9B1B1B]'
                    : 'text-[#1A1615] hover:bg-[#FBF9F6] hover:text-[#9B1B1B]'
                }`
              }
            >
              <div className="flex items-center gap-3 min-w-0">
                <ServiceIcon
                  type={service.icon}
                  className="w-4 h-4 text-[#9B1B1B]/75 group-hover:text-[#9B1B1B] shrink-0 transition-colors"
                />
                <span className="text-[13px] font-medium tracking-normal normal-case whitespace-nowrap">
                  {service.shortLabel}
                </span>
              </div>

              <span className="text-xs text-[#9B1B1B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0">
                →
              </span>
            </NavLink>
          ))}
        </div>

        <div className="mt-1.5 pt-1.5 border-t border-[#E6DFD7]/70">
          <Link
            to="/services"
            onClick={onClose}
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] hover:text-[#9B1B1B] hover:bg-[#FBF9F6] transition-colors"
          >
            <span>All Services</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
