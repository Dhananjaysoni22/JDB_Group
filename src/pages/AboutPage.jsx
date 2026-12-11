import { AboutConnectSection } from '../components/sections/AboutConnectSection';
import { AboutHeroSection } from '../components/sections/AboutHeroSection';
import { FoundationalPillarsSection } from '../components/sections/FoundationalPillarsSection';
import { OurStorySection } from '../components/sections/OurStorySection';
import { PartnersSaySection } from '../components/sections/PartnersSaySection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';

export function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <OurStorySection />
      <FoundationalPillarsSection />
      <WhyChooseSection />
      <PartnersSaySection />
      <AboutConnectSection />
    </>
  );
}
