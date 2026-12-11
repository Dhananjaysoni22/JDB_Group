import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { PillarsSection } from '../components/sections/PillarsSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PillarsSection variant="secondary" />
      <AboutSection variant="primary" />
      <ProjectsSection variant="secondary" />
      <ProcessSection variant="primary" />
      <TestimonialsSection variant="secondary" />
      <ContactSection variant="primary" bordered={false} />
    </>
  );
}
