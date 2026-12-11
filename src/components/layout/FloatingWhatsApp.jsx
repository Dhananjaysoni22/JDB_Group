import { siteConfig } from '../../data/siteConfig';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp — ${siteConfig.whatsappPrompt}`}
        className="group relative flex items-center gap-3 focus:outline-none"
      >
        {/* Hover / Focus Greeting Bubble */}
        <span
          className="pointer-events-none opacity-0 translate-x-2 scale-95 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#E6DFD7] shadow-xl whitespace-nowrap"
        >
          <span className="w-2 h-2 rounded-full bg-[#25D366] shrink-0" />
          <span className="text-xs sm:text-[13px] font-semibold text-[#1A1615]">
            {siteConfig.whatsappPrompt}
          </span>
        </span>

        {/* WhatsApp Circular Button */}
        <span className="relative w-14 h-14 rounded-full bg-[#25D366] group-hover:bg-[#1EBE5D] text-white shadow-xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-2xl">
          <span
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
            style={{ animationDuration: '2.6s' }}
            aria-hidden="true"
          />
          <svg
            className="w-7 h-7 fill-current relative z-10"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 2C6.51 2 2.017 6.494 2.017 12.015c0 1.766.462 3.49 1.339 5.012L2 22l5.095-1.336a9.97 9.97 0 004.936 1.301h.004c5.52 0 10.014-4.494 10.014-10.015C22.049 6.494 17.552 2 12.031 2zm5.829 14.23c-.246.693-1.43 1.326-1.978 1.409-.498.075-1.128.106-1.819-.114-.42-.134-.959-.313-1.649-.611-2.899-1.252-4.793-4.173-4.938-4.366-.145-.193-1.179-1.569-1.179-2.993 0-1.424.746-2.123 1.011-2.413.265-.29.579-.362.772-.362.193 0 .386.002.555.01.178.009.417-.068.652.498.246.591.833 2.027.906 2.172.072.145.121.314.024.507-.096.193-.145.314-.29.483-.145.169-.305.377-.435.507-.145.145-.296.302-.127.592.169.29.751 1.239 1.613 2.008 1.109.988 2.043 1.294 2.333 1.439.29.145.459.121.628-.072.169-.193.725-.845.918-1.135.193-.29.386-.242.652-.145.265.097 1.689.797 1.978.942.29.145.483.217.555.338.072.121.072.701-.174 1.394z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
