import { Link } from "react-router-dom";
import { siteConfig } from "../../data/siteConfig";
import { Container } from "../ui/Container";
import { HeritageCard } from "../ui/HeritageCard";
import { RoyalOrnament } from "../ui/RoyalOrnament";

export function ContactHeroSection({ onSelectIntent }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleIntentClick = (topicValue) => {
    if (onSelectIntent) {
      onSelectIntent(topicValue);
    }
    scrollToSection("contact-form-section");
  };

  return (
    <section
      id="contact-hero"
      className="relative overflow-hidden bg-[#FBF9F6] border-b border-[#E6DFD7] pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-12"
    >
      {/* Subtle Architectural Vertical Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex justify-between opacity-50"
        aria-hidden="true"
      >
        <div className="w-px h-full bg-[#E6DFD7]" />
        <div className="hidden lg:block w-px h-full bg-[#E6DFD7]" />
        <div className="w-px h-full bg-[#E6DFD7]" />
      </div>

      <Container className="relative z-10">
        {/* Left-Aligned Breadcrumb (Matched x/y height with About Us & Projects) */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] mb-6"
        >
          <Link
            to="/"
            className="text-[#574F4D] hover:text-[#9B1B1B] transition-colors"
          >
            Home
          </Link>
          <span className="text-[#9B1B1B]">/</span>
          <span className="text-[#9B1B1B]">Contact JDB Group</span>
          <span className="h-px w-10 bg-[#9B1B1B]/40 hidden sm:inline-block" />
          <span className="text-[#574F4D] hidden sm:inline-block">
            Advisory Desk
          </span>
        </nav>

        {/* Centered Editorial Masthead */}
        <div className="max-w-3xl mx-auto text-center space-y-3.5 animate-reveal">
          <h1 className="theme-display font-medium text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-[-0.015em] text-[#1A1615]">
            Let&apos;s Build the Future of{" "}
            <span className="italic font-normal text-[#9B1B1B]">
              Real Estate Together
            </span>
          </h1>

          <p className="theme-display italic text-lg sm:text-[1.3rem] leading-[1.38] text-[#574F4D] max-w-2xl mx-auto">
            Looking to position your project strategically, accelerate sales, or
            explore the right real estate opportunity?
          </p>

          <RoyalOrnament variant="editorial" className="pt-0.5" />
        </div>

        {/* 3-Card Interactive Advisory Concierge Triad */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 mt-7 sm:mt-8 items-stretch">
          {/* Card 01: Jaipur Advisory Hours */}
          <HeritageCard className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B1B1B] whitespace-nowrap">
                  01 · Office Hours
                </span>
                <span className="w-9 h-9 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
              </div>

              <h2 className="theme-display text-2xl sm:text-[1.65rem] font-semibold text-[#1A1615] mb-2.5">
                Mansarovar Advisory Desk
              </h2>

              <div className="space-y-1.5 text-xs sm:text-[13px] text-[#574F4D] font-light">
                <div className="flex items-center justify-between py-1.5 border-b border-[#E6DFD7]/70">
                  <span>Monday – Saturday</span>
                  <strong className="font-semibold text-[#1A1615]">
                    10:00 AM – 7:00 PM
                  </strong>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span>Sunday Site Visits</span>
                  <strong className="font-semibold text-[#9B1B1B]">
                    By Appointment
                  </strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("office-map")}
              className="mt-5 pt-3.5 border-t border-[#E6DFD7] w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9B1B1B] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>View Jaipur Map</span>
              <span>→</span>
            </button>
          </HeritageCard>

          {/* Card 02: Signature Vermilion Developer Mandate Card */}
          <div className="bg-[#9B1B1B] text-white rounded-[1.25rem] p-6 sm:p-7 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 whitespace-nowrap">
                  02 · Developers &amp; Builders
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0">
                  B2B Mandate
                </span>
              </div>

              <h2 className="theme-display text-2xl sm:text-[1.65rem] font-semibold leading-snug mb-2.5">
                Project Positioning &amp; Sales
              </h2>

              <p className="text-xs sm:text-[13.5px] leading-[1.7] text-white/85 font-light">
                Partner with JDB Group for research-backed planning, brand
                positioning, and end to end sales execution across Jaipur.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                handleIntentClick("Project Positioning & Strategy")
              }
              className="mt-5 pt-3.5 border-t border-white/20 w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.15em] text-white hover:text-rose-100 transition-colors cursor-pointer"
            >
              <span>Start Mandate Inquiry</span>
              <span>→</span>
            </button>
          </div>

          {/* Card 03: Curated Site Visits & Homebuyer Desk */}
          <HeritageCard className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B1B1B] whitespace-nowrap">
                  03 · Buyers &amp; Investors
                </span>
                <span className="w-9 h-9 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819"
                    />
                  </svg>
                </span>
              </div>

              <h2 className="theme-display text-2xl sm:text-[1.65rem] font-semibold text-[#1A1615] mb-2.5">
                Guided Jaipur Site Visits
              </h2>

              <p className="text-xs sm:text-[13.5px] leading-[1.7] text-[#574F4D] font-light">
                Schedule a private walkthrough of featured JDA-approved
                residences including{" "}
                <strong className="font-medium text-[#1A1615]">
                  KDMS Skywalk
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-[#1A1615]">
                  Apna Aashiyana
                </strong>
                .
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleIntentClick("Homebuyer Property Inquiry")}
              className="mt-5 pt-3.5 border-t border-[#E6DFD7] w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9B1B1B] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>Schedule Site Visit</span>
              <span>→</span>
            </button>
          </HeritageCard>
        </div>

        {/* Subtle Signature Footer Strip inside Hero */}
        <p className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#574F4D]">
          {siteConfig.signatureLine}
        </p>
      </Container>
    </section>
  );
}
