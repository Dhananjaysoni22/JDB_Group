import { foundationalPillars } from '../../data/aboutData';
import { Container } from '../ui/Container';
import { HeritageCard } from '../ui/HeritageCard';

function PillarIcon({ type }) {
  if (type === 'shield') {
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    );
  }

  if (type === 'trend') {
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
        />
      </svg>
    );
  }

  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
      />
    </svg>
  );
}

export function FoundationalPillarsSection() {
  return (
    <section
      id="pillars"
      className="py-20 sm:py-28 bg-[#FBF9F6] border-b border-[#E6DFD7]"
    >
      <Container>
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#9B1B1B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
              Foundational Values
            </span>
            <span className="h-px w-8 bg-[#9B1B1B]" />
          </div>
          <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615]">
            The Pillars Behind{' '}
            <span className="italic text-[#9B1B1B]">Every Mandate</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
          {foundationalPillars.map((pillar) => (
            <HeritageCard
              key={pillar.num}
              as="article"
              className="p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-7">
                  <span className="theme-display italic text-4xl font-semibold text-[#9B1B1B]">
                    {pillar.num}
                  </span>
                  <div className="w-11 h-11 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 flex items-center justify-center text-[#9B1B1B]">
                    <PillarIcon type={pillar.icon} />
                  </div>
                </div>
                <h3 className="theme-display text-3xl font-semibold text-[#1A1615] mb-4">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.82] text-[#574F4D] font-light">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#E6DFD7] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B]">
                {pillar.footer}
              </div>
            </HeritageCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
