import { Link } from 'react-router-dom';
import { useModals } from '../../context/useModals';
import { servicesData } from '../../data/servicesData';
import { ServiceIcon } from '../layout/ServiceIcon';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { HeritageCard } from '../ui/HeritageCard';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export function ServicesShowcaseSection() {
  const { openConsultModal } = useModals();

  return (
    <Section variant="secondary" bordered={false}>
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Comprehensive Capabilities"
            title="Five Pillars of"
            italicTitle="Real Estate Execution"
          />
          <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
            Dedicated vertical specialists supporting developers, landowners, retail
            brands, and families across every transaction lifecycle.
          </p>
        </div>

        <div className="space-y-8">
          {servicesData.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <HeritageCard
                key={service.slug}
                as="article"
                className="overflow-hidden p-6 sm:p-8 lg:p-10 scroll-mt-24"
              >
                <div
                  id={`service-${service.slug}`}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-28"
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="relative overflow-hidden rounded-[1.15rem] aspect-[16/11] bg-[#F4EFEA] border border-[#E6DFD7]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `https://placehold.co/900x620/FDF2F2/9B1B1B?text=${encodeURIComponent(
                            service.title
                          )}`;
                        }}
                        className="arch-img-zoom w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-[#9B1B1B] text-white text-[10px] font-bold uppercase tracking-[0.16em] shadow-xs">
                        {service.num} · {service.title}
                      </span>
                    </div>
                  </div>

                  {/* Narrative & Capabilities Column */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                        <ServiceIcon type={service.icon} className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9B1B1B]">
                          {service.tagline}
                        </span>
                        <h2 className="theme-display text-3xl sm:text-4xl font-semibold text-[#1A1615] leading-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15.5px] leading-[1.8] text-[#574F4D] font-light">
                      {service.overview}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap.num}
                          className="p-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] flex items-start gap-2.5"
                        >
                          <span className="text-[11px] font-bold text-[#9B1B1B] mt-0.5 shrink-0">
                            {cap.num}
                          </span>
                          <span className="text-xs font-semibold text-[#1A1615] leading-snug">
                            {cap.title}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Button
                        to={`/services/${service.slug}`}
                        className="px-6 py-3"
                      >
                        Explore {service.title} →
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() =>
                          openConsultModal(`Service Inquiry: ${service.title}`)
                        }
                        className="px-6 py-3"
                      >
                        Request Advisory
                      </Button>
                    </div>
                  </div>
                </div>
              </HeritageCard>
            );
          })}
        </div>

        {/* Bottom Mandate Banner */}
        <div className="mt-14 bg-[#9B1B1B] text-white rounded-[1.5rem] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl space-y-2">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/80">
              Tailored Advisory Desk
            </span>
            <h3 className="theme-display text-3xl sm:text-4xl font-medium leading-tight">
              Need a Custom Real Estate Mandate or Land Partnership?
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openConsultModal('Custom Service Mandate')}
              className="px-7 py-3.5 rounded-full bg-white text-[#9B1B1B] hover:bg-[#FDF2F2] text-xs font-semibold uppercase tracking-[0.16em] shadow-md transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
            <Link
              to="/contact"
              className="px-7 py-3.5 rounded-full border border-white/40 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
