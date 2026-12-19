import { useState } from 'react';
import { CareerApplicationSection } from '../components/sections/CareerApplicationSection';
import { CareersHeroSection } from '../components/sections/CareersHeroSection';
import { OpenPositionsSection } from '../components/sections/OpenPositionsSection';
import { Container } from '../components/ui/Container';
import { HeritageCard } from '../components/ui/HeritageCard';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { culturePillars } from '../data/careersData';

export function CareersPage() {
  const [selectedRoleSignal, setSelectedRoleSignal] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyRole = (title) => {
    setSelectedRoleSignal({ title, nonce: Date.now() });
    scrollToSection('career-application');
  };

  return (
    <>
      <CareersHeroSection
        onScrollToRoles={() => scrollToSection('open-positions')}
        onScrollToApply={() => scrollToSection('career-application')}
      />

      {/* Culture & Why Join JDB Group */}
      <Section variant="secondary" ariaLabelledby="culture-heading">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              id="culture-heading"
              eyebrow="Life at JDB Group"
              title="Why Build With"
              italicTitle="Our Team"
            />
            <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
              We cultivate strategic clarity, ownership, and client trust across
              every role—from on-site residential leadership to market feasibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {culturePillars.map((pillar) => (
              <HeritageCard
                key={pillar.title}
                className="p-7 flex flex-col justify-between border-t-2 border-t-[#9B1B1B]"
              >
                <div>
                  <span
                    className="inline-block w-2.5 h-2.5 rotate-45 border border-[#9B1B1B] bg-[#FDF2F2] mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="theme-display text-2xl font-semibold text-[#1A1615] mb-2.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm theme-text-muted font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </HeritageCard>
            ))}
          </div>
        </Container>
      </Section>

      <OpenPositionsSection onApplyRole={handleApplyRole} />

      <CareerApplicationSection
        key={selectedRoleSignal?.nonce ?? 'default'}
        initialRole={selectedRoleSignal?.title}
      />
    </>
  );
}
