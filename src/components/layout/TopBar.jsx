import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';

export function TopBar() {
  return (
    <div className="theme-accent-bg text-xs border-b border-white/15">
      <Container className="py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
              />
            </svg>
            <span>{siteConfig.phone}</span>
          </a>
          <span className="opacity-40 hidden sm:inline">|</span>
          <a
            href={siteConfig.emailHref}
            className="inline-flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            <span>{siteConfig.email}</span>
          </a>
        </div>
        <div className="hidden md:flex items-center gap-2 uppercase tracking-[0.18em] text-[10px] font-semibold">
          <span>{siteConfig.legacyNote}</span>
        </div>
      </Container>
    </div>
  );
}
