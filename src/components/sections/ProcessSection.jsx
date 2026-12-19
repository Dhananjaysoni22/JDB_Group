import { useState } from "react";
import { processData } from "../../data/processSteps";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";

export function ProcessSection({ variant = "primary", bordered = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = processData[activeIndex] ?? processData[0];

  return (
    <Section
      id="process"
      variant={variant}
      bordered={bordered}
      ariaLabelledby="process-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Heading & Active Stage Indicator */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#9B1B1B] mb-3.5">
              Advisory Blueprint
            </span>

            <h2
              id="process-heading"
              className="theme-display font-medium text-5xl sm:text-[3.5rem] leading-[1.04] tracking-[-0.015em] text-[#1A1615]"
            >
              The 6 Phase
              <br />
              <span className="italic font-normal text-[#9B1B1B]">
                Blueprint.
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] leading-[1.82] theme-text-muted font-light mt-5 max-w-sm">
              A structured six stage methodology guiding real estate projects
              from initial market research to full inventory liquidation.
            </p>

            <div className="border-t border-[#E6DFD7] mt-8 pt-7 flex items-center gap-5">
              <span className="theme-display text-5xl sm:text-[3.5rem] font-normal leading-none text-[#9B1B1B] tabular-nums shrink-0">
                {activeStep.num}
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A807D]">
                  Active Stage
                </span>
                <p className="theme-display text-xl sm:text-[1.35rem] font-medium text-[#1A1615] leading-snug mt-0.5 truncate">
                  {activeStep.title}
                </p>
              </div>
            </div>
          </div>

          {/* Right Expandable 6-Stage Accordion List */}
          <div className="lg:col-span-7 border-y border-[#E6DFD7] divide-y divide-[#E6DFD7]">
            {processData.map((step, idx) => {
              const isOpen = idx === activeIndex;

              return (
                <div key={step.num}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(idx)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`theme-display text-lg sm:text-xl tabular-nums shrink-0 transition-colors ${
                          isOpen
                            ? "text-[#9B1B1B] font-semibold"
                            : "text-[#8A807D] group-hover:text-[#9B1B1B]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <h3
                        className={`theme-display text-2xl sm:text-[1.9rem] font-normal leading-tight transition-colors ${
                          isOpen
                            ? "text-[#1A1615]"
                            : "text-[#574F4D] group-hover:text-[#1A1615]"
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-base leading-none transition-all duration-200 ${
                        isOpen
                          ? "bg-[#9B1B1B] text-white shadow-sm"
                          : "bg-white border border-[#E6DFD7] text-[#574F4D] group-hover:border-[#9B1B1B] group-hover:text-[#9B1B1B]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-8 sm:pl-11 pb-7 space-y-4">
                      <p className="text-sm sm:text-[15.5px] leading-[1.82] theme-text-muted font-light max-w-2xl">
                        {step.desc}
                      </p>

                      {step.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2.5 pt-0.5">
                          {step.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3.5 py-1.5 rounded-full bg-white border border-[#E6DFD7] text-xs font-medium text-[#574F4D]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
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
