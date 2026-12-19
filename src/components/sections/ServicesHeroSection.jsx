import { Link } from "react-router-dom";
import { useModals } from "../../context/useModals";
import { servicesData } from "../../data/servicesData";
import { ServiceIcon } from "../layout/ServiceIcon";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function ServicesHeroSection() {
  const { openConsultModal } = useModals();

  const totalLabel = String(servicesData.length).padStart(2, "0");

  const scrollToVertical = (slug) => {
    const el = document.getElementById(`service-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services-hero"
      className="relative overflow-hidden bg-[#FBF9F6] border-b border-[#E6DFD7] py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Architectural Vertical Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex justify-between opacity-50"
        aria-hidden="true"
      >
        <div className="w-px h-full bg-[#E6DFD7]" />
        <div className="hidden lg:block w-px h-full bg-[#E6DFD7]" />
        <div className="w-px h-full bg-[#E6DFD7]" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 space-y-6 animate-reveal">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
            >
              <Link
                to="/"
                className="text-[#574F4D] hover:text-[#9B1B1B] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#9B1B1B]">/</span>
              <span className="text-[#9B1B1B]">Services</span>
              <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
              <span className="text-[#574F4D] hidden sm:inline-block">
                Advisory Verticals
              </span>
            </nav>

            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[3.7rem] xl:text-[4.2rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
              Real Estate Services.
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                Built for Scale.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light max-w-2xl">
              From exclusive residential sales mandates and open market
              transactions to business solutions, retail leasing, strategic land
              structuring, and market research &amp; feasibility advisory JDB
              Group delivers disciplined execution across Jaipur.
            </p>

            {/* Royal Diamond Ornament Rule */}
            <div
              className="flex flex-wrap items-center gap-3 pt-1"
              aria-hidden="true"
            >
              <span className="h-px w-12 bg-[#9B1B1B]/40" />
              <span className="w-2.5 h-2.5 border border-[#9B1B1B] rotate-45 flex items-center justify-center">
                <span className="w-1 h-1 bg-[#9B1B1B]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B1B1B]">
                {totalLabel} Integrated Real Estate Verticals
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <Button
                onClick={() =>
                  openConsultModal("Real Estate Advisory Services")
                }
                className="px-8 py-4 tracking-[0.18em]"
              >
                Book Advisory Consultation
              </Button>
              <Button
                onClick={() => scrollToVertical(servicesData[0].slug)}
                variant="outline"
                className="px-8 py-4 tracking-[0.18em]"
              >
                Explore All {totalLabel} Verticals
              </Button>
            </div>
          </div>

          {/* Right Minimal Quick-Index List of the 5 Service Verticals */}
          <div className="lg:col-span-6 lg:pt-2">
            <div className="bg-white border border-[#E6DFD7] rounded-2xl p-6 sm:p-7 shadow-lg">
              <div className="flex items-center justify-between pb-3.5 mb-1 border-b border-[#E6DFD7]/80">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B]">
                  Our Services
                </span>
              </div>

              <div className="divide-y divide-[#E6DFD7]/65">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group py-3.5 px-2.5 -mx-2.5 flex items-center justify-between gap-4 rounded-xl hover:bg-[#FBF9F6] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <ServiceIcon
                        type={service.icon}
                        className="w-4 h-4 text-[#9B1B1B]/75 group-hover:text-[#9B1B1B] shrink-0 transition-colors"
                      />
                      <div className="min-w-0">
                        <p className="text-[15px] font-medium text-[#1A1615] group-hover:text-[#9B1B1B] transition-colors truncate">
                          {service.title}
                        </p>
                        <p className="text-xs text-[#574F4D]/85 font-light truncate mt-0.5">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <span className="text-sm text-[#9B1B1B]/60 group-hover:text-[#9B1B1B] shrink-0 group-hover:translate-x-1 transition-all">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
