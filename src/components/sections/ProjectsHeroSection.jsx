import { Link } from 'react-router-dom';
import { useModals } from '../../context/useModals';
import { getPropertyStats, propertiesData } from '../../data/properties';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function ProjectsHeroSection() {
  const { openConsultModal, openProjectModal } = useModals();

  const stats = getPropertyStats(propertiesData);
  const padCount = (n) => String(n).padStart(2, '0');
  const featuredSkywalk = propertiesData.find((p) => p.id === 'kdms-skywalk');
  const featuredVilla = propertiesData.find((p) => p.id === 'apna-aashiyana');

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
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
          {/* Left Editorial Typography Column (Matched height & alignment with About/Contact) */}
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
                From gated luxury villas and master-planned JDA-approved townships to
                contemporary urban apartments, explore the residential developments JDB
                Group has strategically positioned, marketed, and delivered across
                Jaipur.
              </p>
            </div>

            {/* Royal Diamond Ornament Rule */}
            <div className="flex flex-wrap items-center gap-3 pt-2" aria-hidden="true">
              <span className="h-px w-12 bg-[#9B1B1B]/40" />
              <span className="w-2.5 h-2.5 border border-[#9B1B1B] rotate-45 flex items-center justify-center">
                <span className="w-1 h-1 bg-[#9B1B1B]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B1B1B]">
                100% Sold-Out Record · Villas · Plots · Apartments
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
                onClick={() => openConsultModal('Project Portfolio Inquiry')}
                className="px-8 py-4 tracking-[0.18em]"
              >
                Book Consultation
              </Button>
            </div>
          </div>

          {/* Right Distinct Portfolio Editorial Collage */}
          <div className="lg:col-span-6 lg:pt-2">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              {/* Featured Tall Architectural Card */}
              {featuredVilla && (
                <button
                  type="button"
                  onClick={() => openProjectModal(featuredVilla)}
                  className="col-span-12 sm:col-span-7 text-left group relative p-2.5 bg-white border border-[#9B1B1B]/30 rounded-[1.5rem] shadow-xl hover:border-[#9B1B1B] transition-all cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-[1.1rem] aspect-[4/5] bg-[#F4EFEA]">
                    <img
                      src={featuredVilla.image}
                      alt={featuredVilla.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          'https://placehold.co/800x1000/FDF2F2/9B1B1B?text=Apna+Aashiyana';
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#9B1B1B] text-white text-[10px] font-bold uppercase tracking-[0.16em] shadow-xs">
                      {featuredVilla.status}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-semibold">
                        Jaipur, Rajasthan
                      </p>
                      <div className="flex items-end justify-between gap-2 mt-0.5">
                        <h2 className="theme-display text-2xl sm:text-[1.75rem] font-medium leading-tight">
                          {featuredVilla.name}
                        </h2>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-200 whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                          Inspect →
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              )}

              {/* Right Stacked Portfolio Metrics & Secondary Landmark */}
              <div className="col-span-12 sm:col-span-5 flex flex-col justify-between gap-4">
                {/* Vermilion Sold-Out Metric Card */}
                <div className="bg-[#9B1B1B] text-white rounded-[1.25rem] p-5 sm:p-6 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <p className="theme-display italic text-4xl sm:text-5xl font-semibold leading-none">
                      100%
                    </p>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-white/80 font-semibold whitespace-nowrap">
                      {padCount(stats.soldOutCount)} Sold Out
                    </span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/90 mt-2.5 leading-relaxed">
                    Sold-Out Track Record Across Jaipur Mandates
                  </p>
                </div>

                {/* Secondary Featured Project Thumbnail */}
                {featuredSkywalk && (
                  <button
                    type="button"
                    onClick={() => openProjectModal(featuredSkywalk)}
                    className="text-left group p-2 bg-white border border-[#E6DFD7] hover:border-[#9B1B1B] rounded-[1.25rem] shadow-md transition-all cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-[0.9rem] aspect-[16/11] bg-[#F4EFEA]">
                      <img
                        src={featuredSkywalk.image}
                        alt={featuredSkywalk.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            'https://placehold.co/800x550/FDF2F2/9B1B1B?text=KDMS+Skywalk';
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#9B1B1B] text-white text-[9px] font-bold uppercase tracking-[0.15em]">
                        Featured
                      </span>
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                        <span className="theme-display text-lg font-medium leading-none">
                          {featuredSkywalk.name}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em] text-rose-200">
                          View →
                        </span>
                      </div>
                    </div>
                  </button>
                )}

                {/* Asset Mix Strip */}
                <div className="bg-[#FDF2F2] border border-[#9B1B1B]/20 rounded-[1.25rem] px-2 py-3.5 grid grid-cols-3 text-center divide-x divide-[#9B1B1B]/15">
                  <div className="px-1">
                    <p className="theme-display text-xl font-semibold text-[#9B1B1B] leading-none">
                      {padCount(stats.villaCount)}
                    </p>
                    <p className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.06em] text-[#574F4D] mt-1 font-semibold">
                      Villas
                    </p>
                  </div>
                  <div className="px-1">
                    <p className="theme-display text-xl font-semibold text-[#9B1B1B] leading-none">
                      {padCount(stats.plotCount)}
                    </p>
                    <p className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.06em] text-[#574F4D] mt-1 font-semibold">
                      Plots
                    </p>
                  </div>
                  <div className="px-1">
                    <p className="theme-display text-xl font-semibold text-[#9B1B1B] leading-none">
                      {padCount(stats.apartmentCount)}
                    </p>
                    <p className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.06em] text-[#574F4D] mt-1 font-semibold">
                      Apartments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
