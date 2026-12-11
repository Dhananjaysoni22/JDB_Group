import { processData } from '../../data/processSteps';
import { ProcessStepCard } from '../domain/ProcessStepCard';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export function ProcessSection({ variant = 'primary', bordered = true }) {
  return (
    <Section id="process" variant={variant} bordered={bordered}>
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Advisory Blueprint"
          title="Our 01–06"
          italicTitle="Strategic Process"
          subtitle="A structured six-stage methodology guiding real estate projects from initial market research to full inventory liquidation."
          className="mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {processData.map((step) => (
            <ProcessStepCard key={step.num} step={step} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
