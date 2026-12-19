import { siteConfig } from "../../data/siteConfig";
import { ConsultationForm } from "../domain/ConsultationForm";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";

export function ContactSection({ variant = "primary", bordered = false }) {
  return (
    <Section id="contact" variant={variant} bordered={bordered}>
      <Container>
        <div className="rounded-[1.75rem] overflow-hidden border border-[#E6DFD7] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vermilion Direct Advisory Desk Panel */}
          <div className="lg:col-span-5 bg-[#A61B1B] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/80">
                Direct Advisory Desk
              </p>

              <h2 className="theme-display font-medium text-4xl sm:text-[2.85rem] leading-[1.08] mt-4">
                Let&apos;s Build Your Next
                <br />
                <span className="italic font-normal">Landmark</span> Together.
              </h2>

              <p className="text-sm sm:text-[15px] leading-[1.75] text-white/85 font-light mt-5 max-w-sm">
                Speak directly with our senior real estate strategists in Jaipur
                for project mandates, feasibility studies, or curated site
                visits.
              </p>
            </div>

            <div className="space-y-7">
              <div className="space-y-3.5 text-sm text-white/95">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3.5 hover:text-white/80 transition-opacity"
                >
                  <svg
                    className="w-4 h-4 text-white/85 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <span>{siteConfig.phone}</span>
                </a>

                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3.5 hover:text-white/80 transition-opacity"
                >
                  <svg
                    className="w-4 h-4 text-white/85 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  <span>{siteConfig.email}</span>
                </a>

                <div className="flex items-center gap-3.5">
                  <svg
                    className="w-4 h-4 text-white/85 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <span>{siteConfig.officeLocation}</span>
                </div>
              </div>

              {/* Circular Social Links */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="JDB Group on Facebook"
                  className="w-10 h-10 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="JDB Group on Instagram"
                  className="w-10 h-10 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Warm Ivory Inquiry Form Panel */}
          <div className="lg:col-span-7 bg-[#FDFBF7] p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <ConsultationForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
