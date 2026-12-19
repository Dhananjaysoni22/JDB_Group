import { aboutDisciplines } from "../../data/aboutData";
import { Container } from "../ui/Container";

export function OurStorySection() {
  const scrollToContact = () => {
    const el = document.getElementById("about-contact-us");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="our-story"
      className="py-20 sm:py-28 bg-[#F4EFEA] border-b border-[#E6DFD7]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#9B1B1B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                Our Story
              </span>
            </div>

            <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615]">
              Shaping Impactful Developments{" "}
              <span className="italic text-[#9B1B1B]">
                Designed for the Future
              </span>
            </h2>

            {/* Editorial Pull Quote Box */}
            <blockquote className="bg-white border-l-2 border-[#9B1B1B] rounded-r-2xl p-6 sm:p-7 shadow-xs">
              <p className="theme-display italic text-2xl leading-[1.4] text-[#1A1615]">
                “We believe successful real estate projects are not defined only
                by construction, but by the planning, positioning, branding, and
                strategy that shape them from the beginning.”
              </p>
            </blockquote>

            {/* Secondary Arched Vignette */}
            <div className="hidden lg:block pt-2">
              <div className="p-2.5 bg-white border border-[#E6DFD7] jaipur-arch-sm shadow-md max-w-sm">
                <div className="overflow-hidden jaipur-arch-sm aspect-[16/10] bg-[#F4EFEA]">
                  <img
                    src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=85"
                    alt="Modern Jaipur Residential Planning"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/800x500/FDF2F2/9B1B1B?text=Our+Story";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Long-Form Magazine Narrative */}
          <div className="lg:col-span-7 bg-white border border-[#E6DFD7] rounded-3xl p-7 sm:p-11 lg:p-14 shadow-xs space-y-6 text-[15.5px] sm:text-base leading-[1.9] text-[#574F4D] font-light">
            <p className="editorial-dropcap text-[#1A1615]">
              With years of industry experience and deep knowledge of the Jaipur
              real estate market, JDB Group works closely with developers and
              builders as a strategic growth partner. We help transform ideas
              into market ready projects that are commercially strong, customer
              focused, and built for long term success.
            </p>

            <p>
              Our expertise includes strategic consulting, project planning,
              branding, marketing, sales strategy, and end to end execution
              support—ensuring every project is backed by the right direction
              and practical execution.
            </p>

            <p>
              At JDB Group, we understand that every project has its own vision
              and potential. That&apos;s why we focus on research driven
              planning, strong market positioning, and result oriented
              strategies that create value for developers, investors, and
              homebuyers alike.
            </p>

            <p className="text-[#1A1615] font-normal">
              What truly defines us is our commitment to transparency,
              innovation, and sustainable growth. We don&apos;t just support
              projects, we help shape impactful real estate developments
              designed for the future.
            </p>

            {/* Expertise Scope Tags */}
            <div className="pt-5 border-t border-[#E6DFD7]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B] mb-3.5">
                Core Advisory Disciplines
              </p>
              <div className="flex flex-wrap gap-2.5">
                {aboutDisciplines.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-xs font-medium text-[#9B1B1B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                <span>Contact Us Today</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
