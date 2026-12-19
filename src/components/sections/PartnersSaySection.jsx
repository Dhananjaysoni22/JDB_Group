import { useState } from "react";
import { partnersData } from "../../data/aboutData";
import { Container } from "../ui/Container";
import { HeritageCard } from "../ui/HeritageCard";
import { RoyalOrnament } from "../ui/RoyalOrnament";

export function PartnersSaySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const cyclePartner = (delta) => {
    setActiveIndex(
      (prev) => (prev + delta + partnersData.length) % partnersData.length,
    );
  };

  const current = partnersData[activeIndex];

  return (
    <section
      id="partners-say"
      className="py-20 sm:py-28 bg-[#FBF9F6] border-b border-[#E6DFD7]"
    >
      <Container>
        <header className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#9B1B1B]" />
            <span className="theme-display italic text-2xl text-[#9B1B1B]">
              Partner Endorsements
            </span>
            <span className="h-px w-8 bg-[#9B1B1B]" />
          </div>

          <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615] mb-5">
            What Our Partners Say
          </h2>

          <RoyalOrnament variant="editorial" className="mb-6" />

          <p className="text-sm sm:text-[15.5px] leading-[1.8] text-[#574F4D] font-light">
            At JDB Group, our success is reflected through the trust and long
            term relationships we build with developers, investors, and real
            estate partners. From strategic planning to execution support, we
            focus on delivering measurable impact, market driven solutions, and
            sustainable project growth.
          </p>
        </header>

        {/* 3 Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {partnersData.map((partner, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <HeritageCard
                key={partner.num}
                as="article"
                onClick={() => setActiveIndex(idx)}
                style={
                  isSelected
                    ? {
                        borderColor: "#9B1B1B",
                        backgroundColor: "rgba(253, 242, 242, 0.5)",
                      }
                    : undefined
                }
                className={`p-7 sm:p-8 cursor-pointer flex flex-col justify-between ${
                  isSelected ? "shadow-md" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="theme-display italic text-3xl font-semibold text-[#9B1B1B]">
                      {partner.num}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isSelected
                          ? "bg-[#9B1B1B] text-white"
                          : "bg-[#F4EFEA] text-[#574F4D]"
                      }`}
                    >
                      {isSelected ? "Featured" : "Partner"}
                    </span>
                  </div>
                  <p className="theme-display italic text-[22px] leading-[1.45] text-[#1A1615] mb-6">
                    {partner.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E6DFD7]">
                  <h3 className="text-sm font-semibold text-[#1A1615]">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-[#574F4D] mt-0.5">
                    {partner.role}
                  </p>
                </div>
              </HeritageCard>
            );
          })}
        </div>

        {/* Featured Spotlight Editorial Banner */}
        <div className="mt-10 bg-[#FDF2F2] border border-[#9B1B1B]/25 rounded-3xl p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                Partner Story · {current.num} of 0{partnersData.length}
              </span>
              <blockquote className="theme-display italic text-2xl sm:text-3xl leading-[1.38] text-[#1A1615] mt-2.5 mb-3">
                {current.quote}
              </blockquote>
              <p className="text-xs sm:text-sm font-semibold text-[#1A1615]">
                {current.name} —{" "}
                <span className="font-light text-[#574F4D]">
                  {current.role}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => cyclePartner(-1)}
                aria-label="Previous Partner Testimonial"
                className="w-12 h-12 rounded-full bg-white border border-[#E6DFD7] hover:border-[#9B1B1B] text-[#1A1615] flex items-center justify-center transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => cyclePartner(1)}
                aria-label="Next Partner Testimonial"
                className="w-12 h-12 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
