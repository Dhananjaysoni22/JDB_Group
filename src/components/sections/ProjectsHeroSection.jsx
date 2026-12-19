import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { useModals } from "../../context/useModals";
import { getPropertyStats, propertiesData } from "../../data/properties";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

const CityModelViewer = lazy(() =>
  import("../domain/CityModelViewer").then((m) => ({
    default: m.CityModelViewer,
  })),
);

function ViewerFallback() {
  return (
    <div className="p-2.5 bg-white border border-[#9B1B1B]/30 rounded-[1.5rem] shadow-xl">
      <div className="relative overflow-hidden rounded-[1.1rem] h-[420px] sm:h-[465px] bg-[radial-gradient(circle_at_50%_38%,#FBF9F6_0%,#EFE7DD_100%)] flex flex-col items-center justify-center text-center px-6">
        <div className="w-12 h-12 rounded-full border border-[#9B1B1B]/25 bg-white shadow-sm flex items-center justify-center mb-4">
          <span className="w-3 h-3 border-2 border-[#9B1B1B] rotate-45 animate-spin" />
        </div>
        <p className="theme-display italic text-2xl font-semibold text-[#1A1615]">
          Preparing 3D Stage
        </p>
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#574F4D] mt-1">
          Initializing Viewer...
        </p>
      </div>
    </div>
  );
}

export function ProjectsHeroSection() {
  const { openConsultModal } = useModals();
  const stats = getPropertyStats(propertiesData);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="projects-hero"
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
              <span className="text-[#9B1B1B]">Our Projects</span>
              <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
              <span className="text-[#574F4D] hidden sm:inline-block">
                Jaipur Portfolio
              </span>
            </nav>

            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[3.85rem] xl:text-[4.35rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
              Our Projects.
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                Proven Jaipur Landmarks.
              </span>
            </h1>

            <div className="space-y-4 text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light max-w-2xl">
              <p>
                From gated luxury villas and master planned JDA approved
                townships to contemporary urban apartments, explore the
                residential developments JDB Group has strategically positioned,
                marketed, and delivered across Jaipur.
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
                100% Sold Out Record · Villas · Plots · Apartments
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                onClick={scrollToProjects}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Explore Properties
              </Button>
              <Button
                variant="outline"
                onClick={() => openConsultModal("Project Portfolio Inquiry")}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Book Consultation
              </Button>
            </div>
          </div>

          {/* Right Interactive 3D Building & City Showcase */}
          <div className="lg:col-span-6 lg:pt-2">
            <Suspense fallback={<ViewerFallback />}>
              <CityModelViewer modelUrl="/project.glb" stats={stats} />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
