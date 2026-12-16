import { useState } from 'react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

export function ServiceFaqSection({ service, onBookConsult }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!service?.faqs?.length) return null;

  return (
    <Section variant="primary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 theme-accent-bg" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                Frequently Asked Questions
              </span>
            </div>

            <h2 className="theme-display text-4xl sm:text-5xl leading-[1.12] text-[#1A1615]">
              Common{' '}
              <span className="italic theme-accent-text">{service.title}</span>{' '}
              Questions
            </h2>

            <p className="text-sm sm:text-[15.5px] leading-[1.82] theme-text-muted font-light max-w-md">
              Direct answers on how JDB Group structures mandates, protects buyer
              clarity, and executes {service.title.toLowerCase()} transactions across
              Jaipur.
            </p>

            <div className="pt-2">
              <Button
                onClick={onBookConsult}
                className="px-7 py-3.5 tracking-[0.16em]"
              >
                Ask Our Advisory Desk →
              </Button>
            </div>
          </div>

          {/* Right Interactive Accordion List */}
          <div className="lg:col-span-7 space-y-3.5">
            {service.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`bg-white rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#9B1B1B]/45 shadow-lg'
                      : 'border-[#E6DFD7] hover:border-[#9B1B1B]/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base sm:text-[17px] font-semibold text-[#1A1615] leading-snug">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? 'bg-[#9B1B1B] text-white rotate-180'
                          : 'bg-[#FDF2F2] text-[#9B1B1B] border border-[#9B1B1B]/20'
                      }`}
                      aria-hidden="true"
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
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-3.5 border-t border-[#E6DFD7]/65 text-sm sm:text-[15px] leading-[1.82] text-[#574F4D] font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
