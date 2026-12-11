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
        {/* Outer Delicate Ring + JDB Emblem */}
        <div className="relative w-24 h-24 rounded-full border border-[#9B1B1B]/25 bg-white shadow-xl flex items-center justify-center mb-6">
          <span
            className="absolute inset-1.5 rounded-full border border-[#9B1B1B]/15 animate-ping"
            style={{ animationDuration: '2.2s' }}
            aria-hidden="true"
          />
          <svg
            className="w-12 h-12 relative z-10"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 4L42 22C43.1 23.1 43.1 24.9 42 26L26 42C24.9 43.1 23.1 43.1 22 42L6 26C4.9 24.9 4.9 23.1 6 22L24 4Z"
              fill="#9B1B1B"
            />
            <path
              d="M24 4L42 22C43.1 23.1 43.1 24.9 42 26L26 42L24 4Z"
              fill="#C81E1E"
              fillOpacity="0.55"
            />
            <path d="M24 12L32 21H27V36H21V21H16L24 12Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Brand Wordmark */}
        <p className="theme-display font-semibold text-4xl sm:text-5xl leading-none tracking-tight text-[#1A1615]">
          {siteConfig.brandName}{' '}
          <span className="text-[#9B1B1B]">{siteConfig.brandHighlight}</span>
        </p>

        <p className="text-[11px] uppercase tracking-[0.26em] text-[#574F4D] font-medium mt-2.5">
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
