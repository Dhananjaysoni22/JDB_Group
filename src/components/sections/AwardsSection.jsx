import { awardsData, awardsSummary } from '../../data/awardsData';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

function AwardPhotoCard({ award, className = '' }) {
  const fallbackSrc = `https://placehold.co/900x580/FBF9F6/9B1B1B?text=${encodeURIComponent(
    award.title
  )}`;

  return (
    <figure
      tabIndex={0}
      className={`group relative overflow-hidden rounded-2xl bg-white shadow-xl focus:outline-none focus:ring-2 focus:ring-[#9B1B1B] ${className}`}
    >
      <img
        src={award.image}
        alt={`${award.title} (${award.year})`}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackSrc;
        }}
        className="w-full h-full object-cover object-center grayscale contrast-105 group-hover:grayscale-0 group-focus:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      {/* Subtle Hover Caption Overlay */}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A1615]/90 via-[#1A1615]/55 to-transparent opacity-0 translate-y-1 group-hover:opacity-100 group-focus:opacity-100 group-hover:translate-y-0 group-focus:translate-y-0 transition-all duration-300">
        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-rose-200">
          {award.year}
        </span>
        <p className="theme-display text-lg font-semibold text-white leading-tight mt-0.5">
          {award.title}
        </p>
        <p className="text-[11px] text-white/80 font-light truncate">
          {award.subtitle}
        </p>
      </figcaption>
    </figure>
  );
}

export function AwardsSection({ variant = 'secondary', bordered = true }) {
  const [
    topLeftAward,
    centerFeatureAward,
    topRightAward,
    bottomLeftAward,
    bottomCenterTallAward,
    bottomRightWideAward,
  ] = awardsData;

  return (
    <Section
      id="awards"
      variant={variant}
      bordered={bordered}
      ariaLabelledby="awards-heading"
    >
      <Container>
        {/* Mobile & Tablet Clean Grid Layout */}
        <div className="lg:hidden space-y-6">
          <div className="bg-[#9B1B1B] text-white rounded-[1.5rem] p-7 sm:p-9 shadow-xl">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-rose-200 mb-2">
              {awardsSummary.eyebrow}
            </span>
            <h2
              id="awards-heading-mobile"
              className="theme-display font-medium text-3xl sm:text-4xl leading-[1.1] text-white"
            >
              {awardsSummary.title}{' '}
              <span className="italic font-normal text-rose-200">
                {awardsSummary.italicTitle}
              </span>
            </h2>
            <p className="text-sm leading-[1.75] text-white/85 font-light mt-3">
              {awardsSummary.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {awardsData.map((award) => (
              <AwardPhotoCard
                key={award.id}
                award={award}
                className="aspect-[16/10]"
              />
            ))}
          </div>
        </div>

        {/* Desktop Proportional Architectural Collage (Matched to Reference Placement) */}
        <div className="hidden lg:block relative w-full aspect-[1200/740]">
          {/* Top-Left Vermilion Plaque */}
          <div
            className="absolute bg-[#9B1B1B] text-white rounded-[1.4rem] p-6 xl:p-8 shadow-xl"
            style={{ left: '7%', top: '0%', width: '44%', height: '48%' }}
          >
            <div className="max-w-[70%]">
              <h2
                id="awards-heading"
                className="theme-display font-medium text-[1.95rem] xl:text-[2.55rem] leading-[1.06] text-white"
              >
                {awardsSummary.title}{' '}
                <span className="italic font-normal text-rose-200">
                  {awardsSummary.italicTitle}
                </span>
              </h2>
              <p className="text-[12px] xl:text-[13.5px] leading-[1.65] text-white/85 font-light mt-2.5">
                {awardsSummary.description}
              </p>
            </div>
          </div>

          {/* Top-Right Muted Slate Backdrop Box */}
          <div
            className="absolute rounded-[1.4rem] bg-[#5E5856]"
            style={{ left: '56.5%', top: '8%', width: '37.5%', height: '38%' }}
            aria-hidden="true"
          />

          {/* Card 1: Top-Left Overlapping Lower-Left of Plaque */}
          <div
            className="absolute z-10"
            style={{ left: '1.5%', top: '28.5%', width: '36%', height: '26%' }}
          >
            <AwardPhotoCard award={topLeftAward} className="w-full h-full" />
          </div>

          {/* Card 2: Center Feature Card Overlapping Plaque & Slate Backdrop */}
          <div
            className="absolute z-20"
            style={{ left: '39.2%', top: '6.5%', width: '28.5%', height: '48%' }}
          >
            <AwardPhotoCard
              award={centerFeatureAward}
              className="w-full h-full shadow-2xl"
            />
          </div>

          {/* Card 3: Top-Right Overlapping Slate Backdrop */}
          <div
            className="absolute z-10"
            style={{ left: '69.5%', top: '26%', width: '28.5%', height: '28.5%' }}
          >
            <AwardPhotoCard award={topRightAward} className="w-full h-full" />
          </div>

          {/* Card 4: Bottom-Left Indented Inward */}
          <div
            className="absolute z-10"
            style={{ left: '5.5%', top: '57%', width: '28.5%', height: '29%' }}
          >
            <AwardPhotoCard award={bottomLeftAward} className="w-full h-full" />
          </div>

          {/* Card 5: Bottom-Center Taller Vertical Card */}
          <div
            className="absolute z-10"
            style={{ left: '36%', top: '57%', width: '23%', height: '42%' }}
          >
            <AwardPhotoCard
              award={bottomCenterTallAward}
              className="w-full h-full"
            />
          </div>

          {/* Card 6: Bottom-Right Wide Landscape Card */}
          <div
            className="absolute z-10"
            style={{ left: '61%', top: '57%', width: '38%', height: '30.5%' }}
          >
            <AwardPhotoCard
              award={bottomRightWideAward}
              className="w-full h-full"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
