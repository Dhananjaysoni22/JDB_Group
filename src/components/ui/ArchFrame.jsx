export function ArchFrame({
  src,
  alt,
  fallbackText = 'JDB+Royal+Heritage',
  framed = false,
  aspectClass = 'aspect-[3/4]',
  className = '',
}) {
  const fallbackSrc = `https://placehold.co/800x1050/FDF2F2/9B1B1B?text=${encodeURIComponent(
    fallbackText
  )}`;

  const imageContent = (
    <div
      className={`overflow-hidden heritage-arch-frame ${aspectClass} bg-[#F4EFEA] ${
        framed ? '' : `border theme-border shadow-lg ${className}`
      }`}
    >
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackSrc;
        }}
        className="w-full h-full object-cover"
      />
    </div>
  );

  if (!framed) {
    return imageContent;
  }

  return (
    <div className={`p-3 border border-[#9B1B1B]/35 heritage-arch-frame bg-white shadow-xl ${className}`}>
      {imageContent}
    </div>
  );
}
