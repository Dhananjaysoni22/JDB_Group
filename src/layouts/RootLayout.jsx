import { Outlet } from 'react-router-dom';
import { BrandPreloader } from '../components/layout/BrandPreloader';
import { FloatingWhatsApp } from '../components/layout/FloatingWhatsApp';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { TopBar } from '../components/layout/TopBar';
import { ConsultationModal } from '../components/modals/ConsultationModal';
import { ProjectDossierModal } from '../components/modals/ProjectDossierModal';

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F6] text-[#1A1615]">
      <BrandPreloader />
      <ScrollToTop />
      <TopBar />
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <ProjectDossierModal />
      <ConsultationModal />
    </div>
  );
}
