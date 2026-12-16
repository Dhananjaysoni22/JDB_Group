import { useEffect, useState, useSyncExternalStore } from 'react';
import { projectLogosData } from '../../data/projectLogos';
import { Container } from '../ui/Container';

const LG_QUERY = '(min-width: 1024px)';
const SM_QUERY = '(min-width: 640px)';

function subscribeViewport(callback) {
  const lgMql = window.matchMedia(LG_QUERY);
  const smMql = window.matchMedia(SM_QUERY);
  lgMql.addEventListener('change', callback);
  smMql.addEventListener('change', callback);
  return () => {
    lgMql.removeEventListener('change', callback);
    smMql.removeEventListener('change', callback);
  };
}

function getVisibleCountSnapshot() {
  if (window.matchMedia(LG_QUERY).matches) return 7;
  if (window.matchMedia(SM_QUERY).matches) return 4;
  return 2;
}

export function ProjectLogosSection() {
  const visibleCount = useSyncExternalStore(
    subscribeViewport,
    getVisibleCountSnapshot,
    () => 7
  );
  const total = projectLogosData.length;
  const extendedLogos = [...projectLogosData, ...projectLogosData];

  const [slideIndex, setSlideIndex] = useState(0);
  const [isInstant, setIsInstant] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Clear instant-reset flag on the next animation frame after looping past total
  useEffect(() => {
    if (!isInstant) return undefined;
    const frameId = requestAnimationFrame(() => {
      setIsInstant(false);
    });
    return () => cancelAnimationFrame(frameId);
  }, [isInstant]);

  // Auto-advance the horizontal project logo strip smoothly
  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev >= total ? 1 : prev + 1));
    }, 2600);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handleStep = (delta) => {
    if (delta > 0) {
      setSlideIndex((prev) => (prev >= total ? 1 : prev + 1));
    } else {
      setSlideIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
    }
  };

  const handleTransitionEnd = () => {
    if (slideIndex >= total) {
      setIsInstant(true);
      setSlideIndex(0);
    }
  };

  const activeDot = slideIndex % total;

  return (
    <section
      id="project-logos"
      aria-label="Our Project Logos"
      className="bg-white border-b theme-border py-10 sm:py-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <Container>
        <div className="flex items-center justify-center gap-3 mb-7">
          <span className="h-px w-8 bg-[#9B1B1B]/35" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
            Projects &amp; Brand Associations
          </span>
          <span className="h-px w-8 bg-[#9B1B1B]/35" />
        </div>

        {/* Horizontal Logo Slider with Subtle Edge Chevrons */}
        <div className="relative px-7 sm:px-9">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous project logos"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[#8A807D] hover:text-[#9B1B1B] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
          >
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
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <div className="overflow-hidden">
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex items-center ${
                isInstant
                  ? ''
                  : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                transform: `translateX(-${(slideIndex * 100) / visibleCount}%)`,
              }}
            >
              {extendedLogos.map((logo, idx) => (
                <div
                  key={`${logo.id}-${idx}`}
                  className="shrink-0 px-3 sm:px-4 flex items-center justify-center"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="h-14 sm:h-16 w-full flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      className="max-h-12 sm:max-h-14 max-w-full w-auto object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next project logos"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center text-[#8A807D] hover:text-[#9B1B1B] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
          >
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
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>

        {/* Minimal Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-7">
          {projectLogosData.map((logo, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={logo.id}
                type="button"
                aria-label={`Show ${logo.name} logo`}
                onClick={() => setSlideIndex(idx)}
                className={`rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-2 h-2 bg-[#1A1615]'
                    : 'w-1.5 h-1.5 bg-[#D6CEC5] hover:bg-[#9B1B1B]/60'
                }`}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
