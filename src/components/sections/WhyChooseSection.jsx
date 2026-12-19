import { whyChoosePoints } from "../../data/aboutData";
import { ArchFrame } from "../ui/ArchFrame";
import { Container } from "../ui/Container";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="py-20 sm:py-28 bg-[#F4EFEA] border-b border-[#E6DFD7]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Copy & 6 Differentiators */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#9B1B1B]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                  The JDB Advantage
                </span>
              </div>
              <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615] mb-5">
                Why Choose{" "}
                <span className="italic text-[#9B1B1B]">JDB Group?</span>
              </h2>
              <p className="text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light">
                JDB Group combines strategic planning, real estate expertise,
                and execution excellence to help developers build successful,
                market ready, and future focused projects. Our approach focuses
                on strong project positioning, impactful branding, and result
                driven sales strategies that create long term value and
                sustainable business growth.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChoosePoints.map((point) => (
                <div
                  key={point}
                  className="bg-white border border-[#E6DFD7] rounded-2xl p-5 flex items-start gap-3.5 hover:border-[#9B1B1B] transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FDF2F2] text-[#9B1B1B] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-sm font-medium text-[#1A1615] leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arched Visual & Signature Vermilion Plaque */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="p-3 bg-white border border-[#E6DFD7] heritage-arch-frame shadow-xl">
                <ArchFrame
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=950&q=85"
                  alt="Luxury Real Estate Partnership Jaipur"
                  fallbackText="Why+Choose+JDB"
                  aspectClass="aspect-[4/5]"
                  className="border-0 shadow-none"
                />
              </div>

              <div className="mt-6 bg-[#9B1B1B] text-white rounded-2xl px-7 py-5 text-center shadow-lg">
                <p className="theme-display italic text-2xl sm:text-3xl tracking-wide">
                  Strategic. Reliable. Future Ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
