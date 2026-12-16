import { useEffect, useState } from 'react';
import { siteConfig } from '../../data/siteConfig';

export function BrandPreloader() {
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1200);

    const unmountTimer = setTimeout(() => {
      setIsMounted(false);
    }, 1850);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading JDB Group"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#FBF9F6] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Vertical Architectural Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex justify-between opacity-45"
        aria-hidden="true"
      >
        <div className="w-px h-full bg-[#E6DFD7]" />
        <div className="hidden lg:block w-px h-full bg-[#E6DFD7]" />
        <div className="w-px h-full bg-[#E6DFD7]" />
      </div>

      {/* Centered Royal Heritage Brand Crest */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 animate-crest">
        {/* Official JDB Logo Crest */}
        <div className="relative px-8 py-5 rounded-2xl border border-[#9B1B1B]/20 bg-white shadow-xl mb-6">
          <img
            src="/jdb-logo.png"
            alt={`${siteConfig.brandName} ${siteConfig.brandHighlight}`}
            className="h-14 sm:h-16 w-auto mx-auto object-contain"
          />
        </div>

        <p className="text-[11px] uppercase tracking-[0.26em] text-[#574F4D] font-medium">
          {siteConfig.tagline} · Jaipur
        </p>

        {/* Royal Diamond Divider */}
        <div className="flex items-center gap-3 my-5" aria-hidden="true">
          <span className="h-px w-10 bg-[#9B1B1B]/30" />
          <span className="w-2.5 h-2.5 border border-[#9B1B1B] rotate-45 flex items-center justify-center">
            <span className="w-1 h-1 bg-[#9B1B1B]" />
          </span>
          <span className="h-px w-10 bg-[#9B1B1B]/30" />
        </div>

        {/* Smooth Hairline Progress Bar */}
        <div className="w-52 sm:w-60 h-[2px] rounded-full bg-[#E6DFD7] overflow-hidden">
          <div className="h-full w-full bg-[#9B1B1B] animate-loader-bar" />
        </div>

        <p className="theme-display italic text-base text-[#574F4D] mt-3.5">
          Strategic Thinking. Real Estate Success.
        </p>
      </div>
    </div>
  );
}
