import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';

export function OfficeMapSection() {
  return (
    <section id="office-map" className="py-20 sm:py-24 bg-[#FBF9F6] scroll-mt-20">
      <Container>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#9B1B1B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
              Jaipur Headquarters
            </span>
            <span className="h-px w-8 bg-[#9B1B1B]" />
          </div>

          <h2 className="theme-display font-medium text-4xl sm:text-5xl leading-[1.12] text-[#1A1615]">
            Visit Us at{' '}
            <span className="italic text-[#9B1B1B]">Mansarovar, Jaipur</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#574F4D] font-light mt-3">
            {siteConfig.corporateAddress}
          </p>
        </div>

        {/* Framed Map Container */}
        <div className="bg-white border border-[#E6DFD7] rounded-3xl p-3 sm:p-4 shadow-lg">
          <div className="rounded-2xl overflow-hidden bg-[#F4EFEA] aspect-[16/9] sm:aspect-[21/9]">
            <iframe
              title="JDB Group Jaipur Corporate Office Map"
              src={siteConfig.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Bottom Signature Vermilion Strip */}
        <div className="mt-8 bg-[#9B1B1B] text-white rounded-2xl px-7 py-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
          <p className="theme-display italic text-2xl sm:text-3xl text-center md:text-left">
            {siteConfig.signatureLine}
          </p>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-white text-[#9B1B1B] hover:bg-[#FDF2F2] text-xs font-semibold uppercase tracking-[0.16em] shrink-0 transition-colors"
          >
            Get Directions
          </a>
        </div>
      </Container>
    </section>
  );
}
