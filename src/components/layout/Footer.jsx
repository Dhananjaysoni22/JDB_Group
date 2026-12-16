import { useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';

const policyContent = {
  privacy: {
    title: 'Privacy Policy',
    body: 'JDB Group respects your privacy. Contact details submitted through our consultation, site visit, or newsletter forms are used solely by our Jaipur advisory team to respond to your inquiry and share requested project updates. We never sell or share your personal data with unauthorized third parties.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'All project descriptions, portfolio milestones, and advisory information displayed on the JDB Group website are provided for general informational purposes. Availability, pricing, and specifications for featured Jaipur developments are subject to formal booking documentation.',
  },
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const currentPolicy = activePolicy ? policyContent[activePolicy] : null;

  return (
    <>
      <footer className="relative overflow-hidden bg-[#F4EFEA] border-t border-[#E6DFD7]">
        {/* Subtle Architectural Skyline Backdrop on Right */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-3/5 opacity-25"
          aria-hidden="true"
        >
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80"
            alt=""
            className="w-full h-full object-cover object-center grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4EFEA] via-[#F4EFEA]/75 to-[#F4EFEA]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F4EFEA]/70 via-transparent to-[#F4EFEA]/60" />
        </div>

        {/* Main 5-Column Footer */}
        <Container className="relative z-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-0">
            {/* Column 1: Brand Crest, Description & Contact */}
            <div className="sm:col-span-2 lg:col-span-3 lg:pr-7 space-y-5">
              <Link to="/" className="inline-flex flex-col items-start gap-2 group">
                <img
                  src="/jdb-logo.png"
                  alt={`${siteConfig.brandName} ${siteConfig.brandHighlight}`}
                  className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#574F4D]">
                  {siteConfig.footerTagline}
                </span>
              </Link>

              <p className="text-sm leading-relaxed text-[#574F4D] font-light max-w-xs">
                {siteConfig.footerDescription}
              </p>

              <div className="pt-3 border-t border-[#E6DFD7] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#1A1615]">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#9B1B1B] transition-colors font-medium whitespace-nowrap"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#574F4D]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <span>{siteConfig.phone}</span>
                </a>

                <span className="text-[#D6CEC5]">|</span>

                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#9B1B1B] transition-colors font-medium whitespace-nowrap"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#574F4D]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>{siteConfig.email}</span>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E6DFD7] lg:px-5">
              <h3 className="text-sm font-bold text-[#1A1615] tracking-wide mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#574F4D]">
                {siteConfig.footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-start gap-2 hover:text-[#9B1B1B] transition-colors group"
                    >
                      <span className="text-[#9B1B1B] text-xs mt-0.5 transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E6DFD7] lg:px-5">
              <h3 className="text-sm font-bold text-[#1A1615] tracking-wide mb-4">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#574F4D]">
                {servicesData.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-start gap-2 hover:text-[#9B1B1B] transition-colors group"
                    >
                      <span className="text-[#9B1B1B] text-xs mt-0.5 transition-transform group-hover:translate-x-0.5 shrink-0">
                        →
                      </span>
                      <span className="leading-snug">{service.shortLabel}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Our Projects */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#E6DFD7] lg:px-5">
              <h3 className="text-sm font-bold text-[#1A1615] tracking-wide mb-4">
                Our Projects
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#574F4D]">
                {siteConfig.footerProjects.map((project) => (
                  <li key={project.to}>
                    <Link
                      to={project.to}
                      className="inline-flex items-start gap-2 hover:text-[#9B1B1B] transition-colors group"
                    >
                      <span className="text-[#9B1B1B] text-xs mt-0.5 transition-transform group-hover:translate-x-0.5 shrink-0">
                        →
                      </span>
                      <span>{project.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Subscribe Newsletter */}
            <div className="lg:col-span-3 lg:border-l lg:border-[#E6DFD7] lg:pl-7">
              <h3 className="text-sm font-bold text-[#1A1615] tracking-wide mb-2">
                Subscribe
              </h3>
              <p className="text-sm text-[#574F4D] font-light mb-5">
                Get the latest updates on our projects
              </p>

              <form
                onSubmit={handleSubscribe}
                className="relative flex items-center bg-white rounded-xl border border-[#E6DFD7] shadow-sm p-1.5 focus-within:border-[#9B1B1B] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your Email Address"
                  aria-label="Your Email Address"
                  className="flex-1 min-w-0 px-3.5 py-2.5 bg-transparent text-sm text-[#1A1615] placeholder:text-[#8A807D] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Newsletter"
                  className="w-10 h-10 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white flex items-center justify-center shrink-0 shadow-xs transition-colors cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>
              </form>

              {subscribed && (
                <p className="mt-2.5 text-xs font-medium text-[#9B1B1B]">
                  ✓ Thank you for subscribing to JDB Group project updates.
                </p>
              )}

              {/* JDA & RERA Regulatory Approval Seals */}
              <div className="mt-6 pt-5 border-t border-[#E6DFD7] flex items-center gap-4">
                <img
                  src="/jda-seal.png"
                  alt="JDA Approved — Jaipur Development Authority"
                  loading="lazy"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-xs"
                />
                <img
                  src="/rera-seal.png"
                  alt="RERA Approved"
                  loading="lazy"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-xs"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9B1B1B]">
                    Verified Compliance
                  </p>
                  <p className="text-[11.5px] text-[#574F4D] font-light leading-snug mt-0.5">
                    JDA Approved &amp; RERA Compliant Developments
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Dark Espresso Copyright & Legal Bar */}
        <div className="relative z-10 bg-[#3E3835] text-white/85 text-xs">
          <Container className="py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="tracking-wide text-[11.5px]">{siteConfig.copyright}</p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-[11.5px]">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-white/30">|</span>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>

              <span className="hidden sm:inline text-white/30">|</span>

              <div className="flex items-center gap-3.5">
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="JDB Group on Facebook"
                  className="hover:text-white transition-colors"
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
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="JDB Group on YouTube"
                  className="hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </Container>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      <Modal
        isOpen={Boolean(currentPolicy)}
        onClose={() => setActivePolicy(null)}
        maxWidthClass="max-w-lg"
        className="p-6 sm:p-8"
      >
        {currentPolicy && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] theme-accent-text">
                  JDB Group · Jaipur
                </span>
                <h3 className="theme-display text-3xl font-semibold mt-1">
                  {currentPolicy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close Policy Modal"
                className="w-8 h-8 rounded-full theme-bg-secondary flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-[#FDF2F2]"
              >
                ✕
              </button>
            </div>
            <p className="text-sm theme-text-muted font-light leading-relaxed">
              {currentPolicy.body}
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
