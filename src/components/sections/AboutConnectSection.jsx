import { siteConfig } from '../../data/siteConfig';
import { ContactPageForm } from '../domain/ContactPageForm';
import { Container } from '../ui/Container';

export function AboutConnectSection() {
  return (
    <section id="about-contact-us" className="py-20 sm:py-28 bg-[#F4EFEA]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Vision & Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#9B1B1B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
                Connect With JDB Group
              </span>
            </div>

            <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.1] text-[#1A1615]">
              Building Dreams.
              <br />
              <span className="italic text-[#9B1B1B]">Delivering Trust.</span>
            </h2>

            <p className="text-sm sm:text-base leading-[1.85] text-[#574F4D] font-light">
              At JDB Group, we don&apos;t just work on real estate, we shape
              experiences where families grow, dreams take shape, and lifestyles
              elevate.
            </p>

            <div className="space-y-3.5 pt-2">
              <a
                href={siteConfig.phoneHref}
                className="block bg-white border border-[#E6DFD7] hover:border-[#9B1B1B] rounded-2xl p-5 transition-colors"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B]">
                  Direct Phone
                </span>
                <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-0.5">
                  {siteConfig.phone}
                </p>
              </a>
              <a
                href={siteConfig.emailHref}
                className="block bg-white border border-[#E6DFD7] hover:border-[#9B1B1B] rounded-2xl p-5 transition-colors"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B]">
                  Official Email
                </span>
                <p className="theme-display text-2xl font-semibold text-[#1A1615] mt-0.5">
                  {siteConfig.email}
                </p>
              </a>
            </div>
          </div>

          {/* Right Inquiry Form (reusing ContactPageForm) */}
          <div className="lg:col-span-7">
            <ContactPageForm
              eyebrow="How Can We Help You?"
              title="Send Us a Message"
              subtitle=""
              borderedHeader={false}
              showTopics={false}
              messageLabel="Message"
              messagePlaceholder="Tell us about your project, partnership inquiry, or property requirements..."
              messageRows={4}
              successTitle="Message Received"
              successDescription="Thank you for reaching out to JDB Group. Our Jaipur strategic advisory team will connect with you shortly."
              showResetButton={false}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
