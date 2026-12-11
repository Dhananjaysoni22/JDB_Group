import { useState, useSyncExternalStore } from 'react';
import { testimonialsData } from '../../data/testimonials';
import { SpotlightQuote } from '../domain/SpotlightQuote';
import { TestimonialCard } from '../domain/TestimonialCard';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeDesktop(callback) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export function TestimonialsSection({ variant = 'secondary', bordered = true }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    () => true
  );

  const total = testimonialsData.length;

  const cycleTestimonial = (delta) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const maxDesktopOffset = Math.max(0, total - 3);
  const trackOffset = isDesktop
    ? Math.min(Math.max(activeIndex - 1, 0), maxDesktopOffset)
    : activeIndex;

  const translatePercent = isDesktop ? trackOffset * (100 / 3) : trackOffset * 100;
  const currentTestimonial = testimonialsData[activeIndex];

  return (
    <Section
      id="testimonials"
      variant={variant}
      bordered={bordered}
      ariaLabelledby="testimonials-heading"
    >
      <Container>
        <header className="mb-12 sm:mb-14">
          <SectionHeader
            align="center"
            serifEyebrow
            withOrnament
            headingId="testimonials-heading"
            eyebrow="Testimonials"
            title="Clients Feedback"
            subtitle={
              <>
                Every testimonial reflects our commitment to quality and transparency.
                <br className="hidden sm:inline" /> Your trust is the foundation of
                everything we build.
              </>
            }
          />
        </header>

        {/* Carousel Viewport */}
        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client Testimonials Carousel"
        >
          <div className="overflow-hidden -mx-3.5 py-2">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${translatePercent}%)` }}
            >
              {testimonialsData.map((testimonial, idx) => (
                <div
                  key={testimonial.num}
                  className="w-full md:w-1/3 shrink-0 px-3.5 flex"
                >
                  <TestimonialCard
                    testimonial={testimonial}
                    isSelected={idx === activeIndex}
                    onSelect={() => setActiveIndex(idx)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls Bar */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] theme-text-muted">
              Story{' '}
              <span className="theme-accent-text font-bold">
                {currentTestimonial.num}
              </span>{' '}
              of {String(total).padStart(2, '0')}
            </div>

            {/* Pagination Dots */}
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Select Testimonial Slide"
            >
              {testimonialsData.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View testimonial ${item.num} by ${item.author}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#9B1B1B]'
                        : 'w-2.5 bg-[#9B1B1B]/25 hover:bg-[#9B1B1B]/55'
                    }`}
                  />
                );
              })}
            </div>

            {/* Carousel Arrow Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => cycleTestimonial(-1)}
                aria-label="Previous Carousel Slide"
                className="w-10 h-10 theme-btn border theme-border theme-bg-card flex items-center justify-center hover:border-[#9B1B1B] transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => cycleTestimonial(1)}
                aria-label="Next Carousel Slide"
                className="w-10 h-10 theme-btn theme-accent-bg flex items-center justify-center cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <SpotlightQuote
          testimonial={currentTestimonial}
          totalCount={total}
          onPrev={() => cycleTestimonial(-1)}
          onNext={() => cycleTestimonial(1)}
        />
      </Container>
    </Section>
  );
}
