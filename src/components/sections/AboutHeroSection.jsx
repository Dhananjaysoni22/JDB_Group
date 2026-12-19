import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function AboutHeroSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about-hero"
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
              <span className="text-[#9B1B1B]">About Us</span>
              <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
              <span className="text-[#574F4D] hidden sm:inline-block">
                Our Story
              </span>
            </nav>

            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[3.45rem] xl:text-[4.15rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
              From Vision to Value.
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                From Strategy to Success.
              </span>
            </h1>

            <div className="space-y-4 text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light max-w-2xl">
              <p>
                JDB Group was founded with a clear vision to bring strategic
                thinking, market understanding, and execution excellence into
                modern real estate development across Jaipur.
              </p>
            </div>

            {/* Royal Diamond Ornament Rule */}
            <div
              className="flex flex-wrap items-center gap-3 pt-2"
              aria-hidden="true"
            >
              <span className="h-px w-12 bg-[#9B1B1B]/40" />
              <span className="w-2.5 h-2.5 border border-[#9B1B1B] rotate-45 flex items-center justify-center">
                <span className="w-1 h-1 bg-[#9B1B1B]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B1B1B]">
                Strategic · Reliable · Future Ready
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                onClick={() => scrollToSection("about-contact-us")}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Contact Us Today
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("our-story")}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Read Our Story
              </Button>
            </div>
          </div>

          {/* Right Distinct Heritage Manifesto & Panoramic Architectural Showcase */}
          <div className="lg:col-span-6 lg:pt-2 space-y-4">
            {/* Panoramic Framed Residence */}
            <div className="p-2.5 bg-white border border-[#9B1B1B]/25 rounded-[1.5rem] shadow-xl">
              <div className="relative overflow-hidden rounded-[1.1rem] aspect-[16/10] bg-[#F4EFEA]">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1100&q=85"
                  alt="JDB Group Jaipur Luxury Architectural Showcase"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/1000x625/FDF2F2/9B1B1B?text=JDB+Group+Jaipur";
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-white/95 text-[#9B1B1B] text-[10px] font-bold uppercase tracking-[0.18em] shadow-xs">
                  Jaipur Advisory Heritage
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-semibold">
                      Strategic Growth Partner
                    </p>
                    <p className="theme-display text-2xl sm:text-[1.65rem] font-medium leading-tight mt-0.5">
                      Transforming Ideas Into Market-Ready Landmarks
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Editorial Manifesto + Deep Vermilion Legacy Split */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 bg-[#FDF2F2] border border-[#9B1B1B]/20 rounded-[1.25rem] p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rotate-45 bg-[#9B1B1B]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B1B1B]">
                    Our Philosophy
                  </span>
                </div>
                <p className="theme-display italic text-xl sm:text-[1.35rem] leading-[1.38] text-[#1A1615]">
                  “Transparency, innovation, and sustainable growth at the heart
                  of every development.”
                </p>
              </div>

              <div className="sm:col-span-5 bg-[#9B1B1B] text-white rounded-[1.25rem] p-5 sm:p-6 shadow-lg flex flex-col justify-between">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="theme-display italic text-4xl font-semibold leading-none">
                    25+
                  </p>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-white/80 font-semibold whitespace-nowrap">
                    Years
                  </span>
                </div>
                <div className="pt-3 mt-3 border-t border-white/20">
                  <p className="text-[10.5px] uppercase tracking-[0.15em] text-white/90 leading-relaxed font-medium">
                    Jaipur Market Mastery · 1,000+ Families Served
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
