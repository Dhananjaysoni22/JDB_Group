import { useEffect, useRef, useState } from 'react';
import { Container } from '../ui/Container';
import { HeritageCard } from '../ui/HeritageCard';
import { Section } from '../ui/Section';

function parseMetricValue(value) {
  const match = String(value).match(/^(\d+)(.*)$/);
  if (!match) {
    return { numeric: null, suffix: String(value) };
  }
  return {
    numeric: Number.parseInt(match[1], 10),
    suffix: match[2],
  };
}

function AnimatedMetricNumber({ value, playTrigger }) {
  const { numeric, suffix } = parseMetricValue(value);
  const [animatedCount, setAnimatedCount] = useState(0);

  useEffect(() => {
    if (numeric === null || playTrigger === 0) return undefined;

    const duration = 1500;
    let startTime = null;
    let frameId = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedCount(Math.round(numeric * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [numeric, playTrigger]);

  if (numeric === null) {
    return <span className="tabular-nums">{value}</span>;
  }

  const displayed = playTrigger > 0 ? animatedCount : 0;
  return (
    <span className="tabular-nums">
      {displayed}
      {suffix}
    </span>
  );
}

export function ServiceMetricsSection({ service }) {
  const cardsRef = useRef(null);
  const wasInViewRef = useRef(false);
  const [playTrigger, setPlayTrigger] = useState(0);

  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return undefined;

    let delayTimer = null;

    const triggerAnimation = () => {
      const preloaderVisible = Boolean(
        document.querySelector('[aria-label="Loading JDB Group"]')
      );
      if (preloaderVisible) {
        clearTimeout(delayTimer);
        delayTimer = setTimeout(() => {
          setPlayTrigger((prev) => prev + 1);
        }, 1250);
      } else {
        setPlayTrigger((prev) => prev + 1);
      }
    };

    if (!('IntersectionObserver' in window)) {
      delayTimer = setTimeout(triggerAnimation, 50);
      return () => clearTimeout(delayTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !wasInViewRef.current) {
            wasInViewRef.current = true;
            triggerAnimation();
          } else if (!entry.isIntersecting && wasInViewRef.current) {
            wasInViewRef.current = false;
            clearTimeout(delayTimer);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      clearTimeout(delayTimer);
      observer.disconnect();
    };
  }, []);

  if (!service?.metrics?.length) return null;

  return (
    <Section variant="primary">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 theme-accent-bg" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
                By The Numbers
              </span>
            </div>
            <h2 className="theme-display text-4xl sm:text-5xl leading-[1.12]">
              {service.title}{' '}
              <span className="italic theme-accent-text">in Numbers</span>
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] theme-text-muted font-light max-w-md leading-relaxed">
            Measurable advisory standards and Jaipur execution discipline backing
            our {service.title.toLowerCase()} vertical.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          {service.metrics.map((metric) => (
            <HeritageCard
              key={`${service.slug}-${metric.label}`}
              className="p-7 sm:p-8 flex flex-col justify-between border-t-2 border-t-[#9B1B1B]"
            >
              <div>
                <div className="theme-display text-5xl sm:text-[3.4rem] font-semibold leading-none tracking-tight text-[#9B1B1B]">
                  <AnimatedMetricNumber
                    key={`${service.slug}-${metric.label}`}
                    value={metric.value}
                    playTrigger={playTrigger}
                  />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#1A1615] mt-4">
                  {metric.label}
                </h3>
                <p className="text-sm theme-text-muted font-light leading-relaxed mt-2.5">
                  {metric.note}
                </p>
              </div>
            </HeritageCard>
          ))}
        </div>
      </Container>
    </Section>
  );
}
