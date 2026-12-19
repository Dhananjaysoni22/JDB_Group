import { Link, useParams } from "react-router-dom";
import { PropertyCard } from "../components/domain/PropertyCard";
import { ArchFrame } from "../components/ui/ArchFrame";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { RoyalOrnament } from "../components/ui/RoyalOrnament";
import { Section } from "../components/ui/Section";
import { useModals } from "../context/useModals";
import { propertiesData } from "../data/properties";

const SPEC_LABELS = [
  { key: "approvals", label: "Approvals & Title" },
  { key: "configuration", label: "Configuration / Sizing" },
  { key: "possession", label: "Possession Status" },
  { key: "roadWidth", label: "Road Infrastructure" },
  { key: "utilities", label: "Water & Power Supply" },
  { key: "financing", label: "Home Loan & Finance" },
];

function NearbyIcon({ type }) {
  switch (type) {
    case "Hospital":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v12m6-6H6m15 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case "School":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
          />
        </svg>
      );
    case "Station":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
          />
        </svg>
      );
    case "Airport":
    case "Highway":
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
          />
        </svg>
      );
  }
}

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const { openConsultModal, openProjectModal } = useModals();

  const property = propertiesData.find((item) => item.id === projectId);

  if (!property) {
    return (
      <Section variant="primary" bordered={false}>
        <Container className="text-center max-w-xl py-10 space-y-6">
          <Badge>Project Not Found</Badge>
          <h1 className="theme-display text-4xl sm:text-5xl">
            Dossier{" "}
            <span className="italic theme-accent-text">Unavailable</span>
          </h1>
          <p className="text-sm theme-text-muted font-light leading-relaxed">
            The requested project dossier could not be located in our Jaipur
            archive.
          </p>
          <Button to="/projects" className="px-7 py-3.5">
            Return to Portfolio
          </Button>
        </Container>
      </Section>
    );
  }

  const related = propertiesData
    .filter((item) => item.id !== property.id)
    .slice(0, 4);

  return (
    <>
      {/* Dossier Overview Hero (Clean open canvas without overlapping center vertical lines) */}
      <section className="bg-[#FBF9F6] border-b border-[#E6DFD7] py-12 sm:py-16 lg:py-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] mb-7"
          >
            <Link
              to="/"
              className="text-[#574F4D] hover:text-[#9B1B1B] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#9B1B1B]">/</span>
            <Link
              to="/projects"
              className="text-[#574F4D] hover:text-[#9B1B1B] transition-colors"
            >
              Our Projects
            </Link>
            <span className="text-[#9B1B1B]">/</span>
            <span className="text-[#9B1B1B]">{property.name}</span>
            <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
            <span className="text-[#574F4D] hidden sm:inline-block">
              Project Dossier
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 flex justify-center lg:pt-1">
              <div className="w-full max-w-md">
                <ArchFrame
                  framed
                  src={property.image}
                  alt={property.name}
                  fallbackText={property.name}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 animate-reveal">
              <Badge>{property.status}</Badge>

              <h1 className="theme-display font-medium text-4xl sm:text-5xl lg:text-[4.1rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
                {property.name}
              </h1>

              <RoyalOrnament variant="hero" />

              <p className="text-base sm:text-[17px] leading-[1.82] theme-text-muted font-light max-w-2xl">
                {property.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 sm:p-5 bg-white border border-[#E6DFD7] rounded-2xl shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B1B1B]">
                    Category
                  </span>
                  <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-1">
                    {property.category}
                  </p>
                </div>

                <div className="p-4 sm:p-5 bg-white border border-[#E6DFD7] rounded-2xl shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B1B1B]">
                    Corridor &amp; City
                  </span>
                  <p className="theme-display text-xl sm:text-[1.35rem] font-semibold text-[#1A1615] leading-snug mt-1">
                    {property.location}
                  </p>
                </div>

                <div className="p-4 sm:p-5 bg-white border border-[#E6DFD7] rounded-2xl shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B1B1B]">
                    Advisory Desk
                  </span>
                  <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-1">
                    JDB Group
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  onClick={() =>
                    openConsultModal(
                      `Inquiry: ${property.name} (${property.category})`,
                    )
                  }
                  className="px-8 py-4"
                >
                  Request Floor Plan &amp; Details
                </Button>
                <Button to="/projects" variant="outline" className="px-8 py-4">
                  Back to All Projects
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Essential Buyer Specifications & Infrastructure */}
      {property.specs && (
        <Section variant="secondary">
          <Container>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-px w-8 theme-accent-bg" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                    Buyer Essentials
                  </span>
                </div>
                <h2 className="theme-display text-3xl sm:text-4xl lg:text-5xl text-[#1A1615]">
                  Project{" "}
                  <span className="italic theme-accent-text">
                    Specifications
                  </span>
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
                Key legal approvals, unit sizing, road infrastructure, and bank
                financing clarity reviewed before purchase.
              </p>
            </div>

            <div className="bg-white border border-[#E6DFD7] rounded-3xl overflow-hidden shadow-sm">
              <div className="bg-[#E6DFD7] p-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
                {SPEC_LABELS.map(({ key, label }) => (
                  <div key={key} className="bg-white p-6 sm:p-7">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#9B1B1B]">
                      {label}
                    </span>
                    <p className="text-base sm:text-[17px] font-medium text-[#1A1615] leading-snug mt-2">
                      {property.specs[key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities & On-Site Features */}
            {property.amenities?.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#D8CEC2]">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#9B1B1B] mb-4">
                  On-Site Amenities &amp; Infrastructure
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white border border-[#E6DFD7]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#FDF2F2] text-[#9B1B1B] flex items-center justify-center text-xs font-bold shrink-0">
                        ✓
                      </span>
                      <span className="text-sm font-medium text-[#1A1615]">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </Section>
      )}

      {/* Nearby Hospitals, Schools, Stations & Transit Landmarks */}
      {property.nearby?.length > 0 && (
        <Section variant="primary">
          <Container>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="h-px w-8 theme-accent-bg" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                    Connectivity &amp; Neighbourhood
                  </span>
                </div>
                <h2 className="theme-display text-3xl sm:text-4xl lg:text-5xl text-[#1A1615]">
                  Nearby{" "}
                  <span className="italic theme-accent-text">
                    Hospitals, Schools &amp; Transit
                  </span>
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
                Verified everyday social infrastructure, healthcare, schools,
                and station connectivity around {property.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {property.nearby.map((item) => (
                <div
                  key={`${item.type}-${item.name}`}
                  className="bg-white border border-[#E6DFD7] hover:border-[#9B1B1B]/45 rounded-2xl p-5 flex flex-col justify-between transition-colors shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-9 h-9 rounded-full bg-[#FDF2F2] text-[#9B1B1B] flex items-center justify-center shrink-0">
                        <NearbyIcon type={item.type} />
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FDF2F2] text-[#9B1B1B] text-[10px] font-bold uppercase tracking-[0.12em]">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#1A1615] leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <p className="mt-4 pt-3 border-t border-[#E6DFD7]/75 text-xs font-semibold text-[#574F4D]">
                    {item.distance}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Verification CTA Bar */}
            <div className="mt-10 bg-[#9B1B1B] text-white rounded-3xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-rose-200">
                  Due Diligence &amp; Guided Site Tour
                </span>
                <h3 className="theme-display text-2xl sm:text-3xl font-medium">
                  Want to Review JDA Documents, Pricing or Similar Options?
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  openConsultModal(
                    `Site Visit & Dossier Request: ${property.name}`,
                  )
                }
                className="px-7 py-3.5 rounded-full bg-white text-[#9B1B1B] hover:bg-[#FDF2F2] text-xs font-semibold uppercase tracking-[0.16em] shrink-0 transition-colors cursor-pointer"
              >
                Schedule Private Walkthrough →
              </button>
            </div>
          </Container>
        </Section>
      )}

      {/* Related Jaipur Developments */}
      <Section variant="secondary" bordered={false}>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                Portfolio Archive
              </span>
              <h2 className="theme-display text-3xl sm:text-4xl mt-1">
                More Jaipur{" "}
                <span className="italic theme-accent-text">Developments</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-xs font-semibold uppercase tracking-[0.16em] theme-accent-text hover:underline"
            >
              View All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {related.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                onInspect={openProjectModal}
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
