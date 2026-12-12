import { Route, Routes } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProcessPage } from "./pages/ProcessPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:projectId" element={<ProjectDetailPage />} />
        {/* <Route path="about" element={<AboutPage />} /> */}
        {/* <Route path="process" element={<ProcessPage />} /> */}
        {/* <Route path="testimonials" element={<TestimonialsPage />} /> */}
        {/* <Route path="contact" element={<ContactPage />} /> */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
