import { Link, useParams } from 'react-router-dom';
import { PropertyCard } from '../components/domain/PropertyCard';
import { ArchFrame } from '../components/ui/ArchFrame';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { RoyalOrnament } from '../components/ui/RoyalOrnament';
import { Section } from '../components/ui/Section';
import { useModals } from '../context/useModals';
import { propertiesData } from '../data/properties';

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
            Dossier <span className="italic theme-accent-text">Unavailable</span>
          </h1>
          <p className="text-sm theme-text-muted font-light leading-relaxed">
            The requested project dossier could not be located in our Jaipur archive.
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
      <section className="relative overflow-hidden bg-[#FBF9F6] border-b border-[#E6DFD7] py-12 sm:py-16 lg:py-20">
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
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] mb-6"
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

              <p className="text-base sm:text-[17px] leading-[1.8] theme-text-muted font-light max-w-2xl">
                {property.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div
                  className="p-4 border theme-border theme-bg-secondary"
                  style={{ borderRadius: 'var(--radius-card)' }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] theme-accent-text">
                    Category
                  </span>
                  <p className="theme-display text-2xl font-semibold mt-0.5">
                    {property.category}
                  </p>
                </div>
                <div
                  className="p-4 border theme-border theme-bg-secondary"
                  style={{ borderRadius: 'var(--radius-card)' }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] theme-accent-text">
                    Location
                  </span>
                  <p className="theme-display text-2xl font-semibold mt-0.5">
                    {property.location}
                  </p>
                </div>
                <div
                  className="p-4 border theme-border theme-bg-secondary"
                  style={{ borderRadius: 'var(--radius-card)' }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] theme-accent-text">
                    Advisory
                  </span>
                  <p className="theme-display text-2xl font-semibold mt-0.5">
                    JDB Group
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  onClick={() =>
                    openConsultModal(`Inquiry: ${property.name} (${property.category})`)
                  }
                  className="px-8 py-4"
                >
                  Inquire About Similar Projects
                </Button>
                <Button to="/projects" variant="outline" className="px-8 py-4">
                  Back to All Projects
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section variant="secondary" bordered={false}>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                Portfolio Archive
              </span>
              <h2 className="theme-display text-3xl sm:text-4xl mt-1">
                More Jaipur <span className="italic theme-accent-text">Developments</span>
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
