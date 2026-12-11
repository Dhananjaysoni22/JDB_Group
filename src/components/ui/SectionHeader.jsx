import { RoyalOrnament } from './RoyalOrnament';

export function SectionHeader({
  eyebrow,
  title,
  italicTitle,
  subtitle,
  align = 'left',
  serifEyebrow = false,
  withOrnament = false,
  headingId,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl'} ${className}`}>
      <div className="inline-flex items-center gap-3 mb-3">
        <span className={`h-px ${serifEyebrow ? 'w-7' : 'w-8'} theme-accent-bg`} />
        {serifEyebrow ? (
          <p className="theme-display italic text-xl sm:text-2xl tracking-wide theme-accent-text">
            {eyebrow}
          </p>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-[0.2em] theme-accent-text">
            {eyebrow}
          </span>
        )}
        {isCentered && <span className={`h-px ${serifEyebrow ? 'w-7' : 'w-8'} theme-accent-bg`} />}
      </div>

      <h2
        id={headingId}
        className={`theme-display ${serifEyebrow ? 'font-medium' : ''} text-4xl sm:text-5xl leading-[1.12] ${
          withOrnament ? 'mb-5' : subtitle ? 'mb-4' : ''
        }`}
      >
        {title}
        {italicTitle && (
          <>
            {' '}
            <span className="italic theme-accent-text">{italicTitle}</span>
          </>
        )}
      </h2>

      {withOrnament && <RoyalOrnament variant="editorial" className="mb-6" />}

      {subtitle && (
        <p
          className={`text-sm sm:text-[15.5px] theme-text-muted font-light leading-relaxed ${
            isCentered ? 'max-w-xl mx-auto' : 'max-w-xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
