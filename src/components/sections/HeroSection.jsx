import { useEffect, useState } from "react";
import { useModals } from "../../context/useModals";
import { propertiesData } from "../../data/properties";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { RoyalOrnament } from "../ui/RoyalOrnament";

export function HeroSection() {
  const { openConsultModal, openProjectModal } = useModals();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalProjects = propertiesData.length;
  const currentProject = propertiesData[activeIndex];

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalProjects);
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, totalProjects]);

  const stepProject = (delta) => {
    setActiveIndex((prev) => (prev + delta + totalProjects) % totalProjects);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b theme-border theme-bg-primary py-10 sm:py-12 lg:py-14 animate-reveal"
    >
      {/* Decorative Vertical Hairlines (Centered in the Column Gutter) */}
      <div
        className="pointer-events-none absolute inset-0 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 opacity-45"
        aria-hidden="true"
      >
        <div className="relative w-full h-full flex justify-between">
          <div className="w-px h-full bg-[#E6DFD7]" />
          <div className="hidden lg:block absolute inset-y-0 left-[58%] w-px bg-[#E6DFD7]" />
          <div className="w-px h-full bg-[#E6DFD7]" />
        </div>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6 lg:pt-2">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#9B1B1B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9B1B1B]">
                TRUSTED PROPERTY ADVISORS
              </span>
            </div>

            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
              Find Your Dream Space.
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                Invest With Confidence.
              </span>
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.8] text-[#574F4D] font-light max-w-xl">
              No legal risks. No endless site visits. Just 100% JDA & RERA
              approved plots and homes across Jaipur, backed by honest pricing
              and 25+ years of trust.
            </p>

            <RoyalOrnament variant="hero" />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                onClick={() =>
                  openConsultModal("Developer Strategic Partnership")
                }
                className="px-8 py-4 tracking-[0.18em]"
              >
                Book Consultation
              </Button>
              <Button
                to="/projects"
                variant="outline"
                className="px-8 py-4 tracking-[0.18em]"
              >
                Explore Sold Portfolio
              </Button>
            </div>
          </div>

          {/* Jaipur Architectural Arched Visual Frame — Auto-Cycling All 8 Projects */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div
              className="relative w-full max-w-md"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="p-3 border border-[#9B1B1B]/35 heritage-arch-frame bg-white shadow-xl">
                <div className="relative overflow-hidden heritage-arch-frame aspect-[3/4] bg-[#F4EFEA]">
                  {propertiesData.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <img
                        key={project.id}
                        src={project.image}
                        alt={project.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `https://placehold.co/800x1050/FDF2F2/9B1B1B?text=${encodeURIComponent(
                            project.name,
                          )}`;
                        }}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 pointer-events-none"
                        }`}
                      />
                    );
                  })}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                  {/* Top Centered Status Pill (Clear of Arch Curves) */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-3.5 py-1 rounded-full bg-[#9B1B1B]/95 text-white text-[10px] font-bold uppercase tracking-[0.16em] shadow-md whitespace-nowrap">
                      {currentProject.status}
                    </span>
                  </div>

                  {/* Bottom-Right Project Caption & Controls (Clear of Bottom-Left Seal) */}
                  <div className="absolute bottom-4 right-4 z-10 text-right max-w-[54%] space-y-2">
                    <button
                      type="button"
                      onClick={() => openProjectModal(currentProject)}
                      className="block w-full text-right group cursor-pointer focus:outline-none"
                    >
                      <span className="block text-[9.5px] uppercase tracking-[0.18em] text-white/75 font-semibold">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(totalProjects).padStart(2, "0")} · Jaipur
                      </span>
                      <span className="block theme-display text-xl sm:text-2xl font-semibold text-white leading-tight mt-0.5 group-hover:text-rose-200 transition-colors">
                        {currentProject.name}
                      </span>
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-200 mt-1">
                        EXPLORE PROJECT →
                      </span>
                    </button>

                    {/* Compact Dots + Prev/Next Controls */}
                    <div className="flex items-center justify-end gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => stepProject(-1)}
                        aria-label="Previous Hero Project"
                        className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 text-white text-xs flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        ‹
                      </button>
                      <div className="flex items-center gap-1">
                        {propertiesData.map((project, idx) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Show ${project.name}`}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              idx === activeIndex
                                ? "w-4 bg-white"
                                : "w-1.5 bg-white/45 hover:bg-white/75"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => stepProject(1)}
                        aria-label="Next Hero Project"
                        className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 text-white text-xs flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        ›
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Heritage Seal */}
              <div className="absolute -bottom-1 -left-4 sm:-left-8 z-20 bg-white border border-[#9B1B1B]/25 rounded-2xl px-6 py-4 shadow-xl">
                <p className="theme-display italic text-3xl font-semibold text-[#9B1B1B] leading-none">
                  25+ Years
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#574F4D] mt-1">
                  Jaipur Market Mastery
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
