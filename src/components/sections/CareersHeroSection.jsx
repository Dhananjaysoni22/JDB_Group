import { Link } from "react-router-dom";
import { openRolesData } from "../../data/careersData";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function CareersHeroSection({ onScrollToRoles, onScrollToApply }) {
  const openCount = String(openRolesData.length).padStart(2, "0");

  return (
    <section
      id="careers-hero"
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
              <span className="text-[#9B1B1B]">Careers</span>
              <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
              <span className="text-[#574F4D] hidden sm:inline-block">
                Join Our Team
              </span>
            </nav>

            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[3.7rem] xl:text-[4.2rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
              Build Your Career.
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                Shape Jaipur Landmarks.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light max-w-2xl">
              Join JDB Group’s growing real estate advisory, sales mandate,
              digital marketing, CRM, and feasibility teams in Mansarovar,
              Jaipur where strategic thinking meets execution excellence.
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
                {openCount} Open Positions · Jaipur Corporate &amp; Site Desks
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <Button
                onClick={onScrollToRoles}
                className="px-8 py-4 tracking-[0.18em]"
              >
                View Open Positions
              </Button>
              <Button
                variant="outline"
                onClick={onScrollToApply}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Submit Your Resume
              </Button>
            </div>
          </div>

          {/* Right Framed Team Culture & Hiring Overview Card */}
          <div className="lg:col-span-6 lg:pt-2 space-y-4">
            <div className="p-2.5 bg-white border border-[#9B1B1B]/25 rounded-[1.5rem] shadow-xl">
              <div className="relative overflow-hidden rounded-[1.1rem] aspect-[16/10] bg-[#F4EFEA]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                  alt="JDB Group Real Estate Advisory Team Collaboration"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/1000x625/FDF2F2/9B1B1B?text=JDB+Group+Careers";
                  }}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-200">
                      Hiring Across Verticals
                    </span>
                    <p className="theme-display italic text-2xl sm:text-[1.7rem] leading-tight mt-0.5">
                      People Who Drive Real Estate Value
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#9B1B1B] text-[10px] font-bold uppercase tracking-[0.16em] shrink-0">
                    Jaipur · IN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
