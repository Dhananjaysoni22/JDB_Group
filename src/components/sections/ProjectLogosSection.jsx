import { projectLogosData } from '../../data/projectLogos';
import { Container } from '../ui/Container';

export function ProjectLogosSection() {
  const repeatedLogos = [...projectLogosData, ...projectLogosData];

  return (
    <section
      id="project-logos"
      aria-label="Our Project Logos"
      className="bg-white border-b theme-border py-10 sm:py-12"
    >
      <Container>
        <div className="flex items-center justify-center gap-3 mb-7">
          <span className="h-px w-8 bg-[#9B1B1B]/35" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
            Projects &amp; Brand Associations
          </span>
          <span className="h-px w-8 bg-[#9B1B1B]/35" />
        </div>

        {/* Continuous Seamless Horizontal Marquee */}
        <div className="marquee-wrapper relative overflow-hidden py-1">
          {/* Soft Left & Right Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
            aria-hidden="true"
          />

          <div className="animate-logo-marquee">
            {repeatedLogos.map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                aria-hidden={idx >= projectLogosData.length}
                className="w-[165px] sm:w-[195px] lg:w-[215px] px-5 sm:px-7 shrink-0 flex items-center justify-center"
              >
                <div className="h-14 sm:h-16 w-full flex items-center justify-center">
                  <img
                    src={logo.src}
                    alt={idx < projectLogosData.length ? logo.name : ''}
                    className="max-h-12 sm:max-h-14 max-w-full w-auto object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
