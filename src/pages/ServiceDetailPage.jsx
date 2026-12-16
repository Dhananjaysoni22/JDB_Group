import { Link, useParams } from 'react-router-dom';
import { ServiceIcon } from '../components/layout/ServiceIcon';
import { ServiceFaqSection } from '../components/sections/ServiceFaqSection';
import { ServiceMetricsSection } from '../components/sections/ServiceMetricsSection';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { HeritageCard } from '../components/ui/HeritageCard';
import { Section } from '../components/ui/Section';
import { useModals } from '../context/useModals';
import { servicesData } from '../data/servicesData';

export function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const { openConsultModal } = useModals();

  const service = servicesData.find((item) => item.slug === serviceSlug);

  if (!service) {
    return (
      <Section variant="primary" bordered={false}>
        <Container className="text-center max-w-xl py-10 space-y-6">
          <Badge>Service Not Found</Badge>
          <h1 className="theme-display text-4xl sm:text-5xl">
            Service <span className="italic theme-accent-text">Unavailable</span>
          </h1>
          <p className="text-sm theme-text-muted font-light leading-relaxed">
            The requested advisory service could not be located. Explore all six
            JDB Group service verticals below.
          </p>
          <Button to="/services" className="px-7 py-3.5">
            View All Services
          </Button>
        </Container>
      </Section>
    );
  }

  const otherServices = servicesData.filter((item) => item.slug !== service.slug);
  const fallbackSrc = `https://placehold.co/1600x900/1A1615/FDF2F2?text=${encodeURIComponent(
    service.title
  )}`;

  return (
    <>
      {/* Full-Bleed Architectural Cover Hero with Text Overlay */}
      <section className="relative overflow-hidden min-h-[540px] sm:min-h-[560px] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-[#1A1615] border-b-4 border-[#9B1B1B]">
        {/* Full-Covering Background Image */}
        <img
          src={service.image}
          alt={service.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackSrc;
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Editorial Gradient Scrim for Crisp Readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A1615]/92 via-[#1A1615]/75 to-[#1A1615]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1615]/85 via-transparent to-[#1A1615]/40"
          aria-hidden="true"
        />

        <Container className="relative z-10 w-full">
          {/* Left-Aligned Breadcrumb (Matched top/left placement with other pages) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] mb-6"
          >
            <Link
              to="/"
              className="text-white/75 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="text-rose-300">/</span>
            <Link
              to="/services"
              className="text-white/75 hover:text-white transition-colors"
            >
              Services
            </Link>
            <span className="text-rose-300">/</span>
            <span className="text-rose-200">{service.title}</span>
            <span className="h-px w-10 bg-white/40 hidden sm:inline-block" />
            <span className="text-white/75 hidden sm:inline-block">
              Advisory Vertical {service.num}
            </span>
          </nav>

          <div className="max-w-4xl space-y-6 animate-reveal">
            {/* Vertical Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#9B1B1B] text-white text-[10.5px] font-bold uppercase tracking-[0.18em] shadow-md">
              <ServiceIcon type={service.icon} className="w-3.5 h-3.5" />
              <span>
                {service.num} · {service.tagline}
              </span>
            </div>

            {/* Display Heading Over Image */}
            <h1 className="theme-display font-medium text-5xl sm:text-6xl lg:text-[4.4rem] leading-[1.05] tracking-[-0.015em] text-white">
              {service.title}.
              <br />
              <span className="italic font-normal text-rose-200">
                {service.heroItalic}
              </span>
            </h1>

            {/* Overview Copy */}
            <p className="text-base sm:text-[17px] leading-[1.82] text-white/85 font-light max-w-2xl">
              {service.overview}
            </p>

            {/* Glass Metadata Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 max-w-2xl">
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  Who It Serves
                </span>
                <p className="text-sm font-medium text-white mt-1">
                  {service.audience}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  Engagement Model
                </span>
                <p className="text-sm font-medium text-white mt-1">
                  {service.engagementModel}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  openConsultModal(`Service Inquiry: ${service.title}`)
                }
                className="px-8 py-4 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-lg transition-all cursor-pointer"
              >
                Request {service.title} Advisory
              </button>
              <Link
                to="/services"
                className="px-8 py-4 rounded-full border border-white/40 text-white hover:bg-white/15 text-xs font-semibold uppercase tracking-[0.18em] text-center transition-all"
              >
                All Services
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Number Cards Section (Right Below Hero, Animated on Scroll) */}
      <ServiceMetricsSection key={`metrics-${service.slug}`} service={service} />

      {/* Scope of Execution — Full-Width Architectural Editorial Rows */}
      <Section variant="secondary">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-8 theme-accent-bg" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                  Scope of Execution
                </span>
              </div>
              <h2 className="theme-display text-4xl sm:text-5xl leading-[1.12]">
                Core <span className="italic theme-accent-text">{service.title}</span>{' '}
                Capabilities
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:pb-1">
              <p className="text-sm theme-text-muted font-light max-w-sm leading-relaxed">
                {service.shortDesc}
              </p>
              <button
                type="button"
                onClick={() =>
                  openConsultModal(`Capability Inquiry: ${service.title}`)
                }
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B1B1B] hover:underline whitespace-nowrap shrink-0 cursor-pointer text-left"
              >
                Discuss Mandate →
              </button>
            </div>
          </div>

          <div className="border-y border-[#D6CCC0] divide-y divide-[#D6CCC0]">
            {service.capabilities.map((cap) => (
              <div
                key={`${service.slug}-${cap.num}`}
                className="group py-7 sm:py-9 px-4 sm:px-6 -mx-4 sm:-mx-6 border-l-2 border-l-transparent hover:border-l-[#9B1B1B] hover:bg-white/60 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start lg:items-center"
              >
                <div className="lg:col-span-5 flex items-center gap-4">
                  <span
                    className="w-2.5 h-2.5 rotate-45 border border-[#9B1B1B] group-hover:bg-[#9B1B1B] shrink-0 transition-colors duration-300"
                    aria-hidden="true"
                  />
                  <h3 className="theme-display text-2xl sm:text-[1.95rem] font-semibold leading-tight text-[#1A1615] group-hover:text-[#9B1B1B] transition-colors">
                    {cap.title}
                  </h3>
                </div>

                <div className="lg:col-span-7 flex items-center justify-between gap-6 pl-6 lg:pl-0">
                  <p className="text-sm sm:text-[15.5px] theme-text-muted font-light leading-[1.82] max-w-2xl">
                    {cap.desc}
                  </p>
                  <span
                    className="hidden sm:inline-flex w-9 h-9 rounded-full border border-[#D6CCC0] text-[#9B1B1B] group-hover:border-[#9B1B1B] group-hover:bg-[#9B1B1B] group-hover:text-white items-center justify-center shrink-0 transition-all duration-300"
                    aria-hidden="true"
                  >
                    <ServiceIcon type={service.icon} className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Frequently Asked Questions */}
      <ServiceFaqSection
        key={`faq-${service.slug}`}
        service={service}
        onBookConsult={() => openConsultModal(`Service FAQ: ${service.title}`)}
      />

      {/* Explore Other Service Verticals (Below FAQ) */}
      <Section variant="secondary" bordered={false}>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                Advisory Suite
              </span>
              <h2 className="theme-display text-3xl sm:text-4xl mt-1">
                Explore Other <span className="italic theme-accent-text">Services</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="text-xs font-semibold uppercase tracking-[0.16em] theme-accent-text hover:underline"
            >
              View All Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {otherServices.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="block">
                <HeritageCard className="p-6 h-full flex flex-col justify-between group">
                  <div>
                    <span className="w-10 h-10 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] group-hover:bg-[#9B1B1B] group-hover:text-white flex items-center justify-center transition-colors mb-4">
                      <ServiceIcon type={item.icon} className="w-4 h-4" />
                    </span>
                    <h3 className="theme-display text-2xl font-semibold text-[#1A1615] group-hover:text-[#9B1B1B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs theme-text-muted font-light mt-2 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t theme-border text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B1B1B]">
                    Explore Service →
                  </div>
                </HeritageCard>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
