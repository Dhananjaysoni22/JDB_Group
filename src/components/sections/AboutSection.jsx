import { useModals } from "../../context/useModals";
import { ArchFrame } from "../ui/ArchFrame";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";

export function AboutSection({ variant = "primary" }) {
  const { openConsultModal } = useModals();

  return (
    <Section id="about" variant={variant}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Architectural Visuals */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8">
                <ArchFrame
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=85"
                  alt="Luxury Jaipur Residence Architecture"
                  fallbackText="JDB+Impact"
                  aspectClass="aspect-[4/5]"
                />
              </div>

              <div className="col-span-4 space-y-4">
                <div
                  className="theme-accent-bg p-6 shadow-lg"
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <p className="theme-display italic text-3xl sm:text-4xl font-semibold leading-none mb-2">
                    100%
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-white/90 leading-relaxed">
                    JDA & RERA VERIFIED PROPERTIES
                  </p>
                </div>

                <div
                  className="overflow-hidden border theme-border shadow-md aspect-[3/4] bg-[#F4EFEA]"
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=700&q=85"
                    alt="Modern Villa Craftsmanship"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/600x800/FAFAFA/9B1B1B?text=Craft";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 theme-accent-bg" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                WHY BUYERS & INVESTORS CHOOSE JDB
              </span>
            </div>

            <h2 className="theme-display text-4xl sm:text-5xl leading-[1.12]">
              We Don't Just Show Properties
              <span className="italic theme-accent-text">
                We Protect Your Investment
              </span>
            </h2>

            <div className="border-l-2 theme-accent-border pl-6 space-y-4 theme-text-muted text-base leading-[1.8] font-light">
              <p>
                With{" "}
                <strong className="font-semibold text-current">
                  25+ years of on ground experience in Jaipur
                </strong>
                , JDB Group takes the stress, hidden risks, and guesswork out of
                buying real
              </p>
              <p>
                Because we work directly with top builders from the ground up,
                we know every project inside out. You get early access to the
                best locations, 100% JDA & RERA verified titles, and direct
                developer pricing with zero brokerage surprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div
                className="p-4 border theme-border theme-bg-secondary"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] theme-accent-text">
                  For Developers &amp; Builders
                </p>
                <p className="text-xs theme-text-muted mt-1 leading-relaxed">
                  Turnkey project positioning, pricing architecture, and sole
                  selling execution mandates.
                </p>
              </div>
              <div
                className="p-4 border theme-border theme-bg-secondary"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] theme-accent-text">
                  For Homebuyers &amp; Investors
                </p>
                <p className="text-xs theme-text-muted mt-1 leading-relaxed">
                  Verified JDA approved villas, residential plots, and high rise
                  apartments in prime Jaipur corridors.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Button
                onClick={() => openConsultModal("Developer Mandate Discussion")}
                className="px-7 py-3.5"
              >
                EXPLORE VERIFIED PROJECTS
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
