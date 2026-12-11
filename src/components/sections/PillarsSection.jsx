import { pillarsData } from '../../data/pillars';
import { PillarCard } from '../domain/PillarCard';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export function PillarsSection({ variant = 'secondary', bordered = true }) {
  return (
    <Section id="expertise" variant={variant} bordered={bordered}>
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Core Strategic Pillars"
            title="End-to-End Real Estate"
            italicTitle="Advisory & Execution"
          />
          <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
            Four integrated disciplines engineered to turn architectural blueprints into
            high-velocity, sold-out landmarks across Jaipur.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {pillarsData.map((pillar) => (
            <PillarCard key={pillar.num} pillar={pillar} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
