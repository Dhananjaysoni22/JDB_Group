import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import { ContactPageForm } from "../domain/ContactPageForm";
import { Container } from "../ui/Container";
import { HeritageCard } from "../ui/HeritageCard";

export function ContactDetailsAndFormSection({ prefillTopic = null }) {
  const [copyStatus, setCopyStatus] = useState("Copy Address");
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(siteConfig.corporateAddress);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = siteConfig.corporateAddress;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopyStatus("Address Copied ✓");
    } catch {
      setCopyStatus("Copy Unavailable");
    }

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopyStatus("Copy Address");
    }, 2500);
  };

  return (
    <section
      id="get-in-touch"
      className="py-20 sm:py-28 bg-[#F4EFEA] border-b border-[#E6DFD7]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Get in Touch Narrative & Contact Information Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[#9B1B1B]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                  Direct Channels
                </span>
              </div>

              <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615]">
                Get in <span className="italic text-[#9B1B1B]">Touch</span>
              </h2>

              <p className="text-sm sm:text-[15.5px] leading-[1.85] text-[#574F4D] font-light">
                At JDB Group, we don&apos;t just deal in real estate, we help
                developers, investors, and homebuyers create long term value
                through strategy, market intelligence, and execution driven
                planning.
              </p>
              <p className="text-sm sm:text-[15.5px] leading-[1.85] text-[#574F4D] font-light">
                From project positioning and branding to sales strategy and
                investment guidance, our approach is built to transform real
                estate opportunities into impactful developments with
                confidence, clarity, and lasting growth.
              </p>
            </div>

            {/* Contact Information Cards */}
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                Contact Information
              </p>

              {/* Phone Card */}
              <a href={siteConfig.phoneHref} className="block">
                <HeritageCard className="p-5 sm:p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#574F4D]">
                      Phone Number
                    </span>
                    <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-0.5">
                      {siteConfig.phone}
                    </p>
                  </div>
                </HeritageCard>
              </a>

              {/* Email Card */}
              <a href={siteConfig.emailHref} className="block">
                <HeritageCard className="p-5 sm:p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#574F4D]">
                      Email Address
                    </span>
                    <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-0.5">
                      {siteConfig.email}
                    </p>
                  </div>
                </HeritageCard>
              </a>

              {/* Jaipur Corporate Office Card with Copy Action */}
              <HeritageCard className="p-5 sm:p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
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
                </div>
                <div className="space-y-2.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#574F4D]">
                    Corporate Office
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#1A1615] font-medium">
                    {siteConfig.corporateAddress}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B1B1B] hover:underline cursor-pointer"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75"
                        />
                      </svg>
                      <span>{copyStatus}</span>
                    </button>
                    <span className="text-[#E6DFD7]">|</span>
                    <a
                      href={siteConfig.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] hover:text-[#9B1B1B]"
                    >
                      <span>Open in Maps →</span>
                    </a>
                  </div>
                </div>
              </HeritageCard>

              {/* Follow Us Strip */}
              <div
                id="follow-us"
                className="bg-white border border-[#E6DFD7] rounded-2xl px-6 py-4 flex items-center justify-between"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#574F4D]">
                  Follow Us
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow JDB Group on Facebook"
                    className="w-10 h-10 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] hover:bg-[#9B1B1B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow JDB Group on Instagram"
                    className="w-10 h-10 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[#9B1B1B] hover:bg-[#9B1B1B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Contact Us Form */}
          <div id="contact-form-section" className="lg:col-span-7 scroll-mt-24">
            <ContactPageForm
              key={
                prefillTopic
                  ? `${prefillTopic.value}-${prefillTopic.nonce}`
                  : "default"
              }
              initialTopic={prefillTopic?.value || null}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
