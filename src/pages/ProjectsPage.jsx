import { ProjectsHeroSection } from '../components/sections/ProjectsHeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';

export function ProjectsPage() {
  return (
    <>
      <ProjectsHeroSection />
      <ProjectsSection variant="secondary" bordered={false} />
    </>
  );
}
