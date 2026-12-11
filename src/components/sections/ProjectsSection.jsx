import { useMemo, useState } from 'react';
import { useModals } from '../../context/useModals';
import { propertiesData } from '../../data/properties';
import { PropertyCard } from '../domain/PropertyCard';
import { PropertyFilterTabs } from '../domain/PropertyFilterTabs';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

export function ProjectsSection({ variant = 'secondary', bordered = true }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const { openProjectModal } = useModals();

  const filteredProperties = useMemo(() => {
    if (activeFilter === 'all') return propertiesData;
    return propertiesData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <Section id="projects" variant={variant} bordered={bordered}>
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="Proven Quality • Portfolio Archive"
            title="Sold & Featured"
            italicTitle="Properties"
            subtitle="Explore our 100% sold-out track record alongside featured Jaipur developments. Click any property card to inspect its project dossier."
          />

          <PropertyFilterTabs
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onInspect={openProjectModal}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
