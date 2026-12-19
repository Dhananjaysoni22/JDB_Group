export function PillarCard({ pillar }) {
  return (
    <article className="bg-white hover:bg-[#FBF9F6] transition-colors duration-300 p-8 sm:p-11 lg:p-12 group">
      <span className="block theme-display text-sm sm:text-base tracking-wider text-[#B09579] group-hover:text-[#9B1B1B] transition-colors">
        {pillar.num}
      </span>

      <h3 className="theme-display text-2xl sm:text-[1.95rem] font-normal text-[#1A1615] group-hover:text-[#9B1B1B] transition-colors mt-5 mb-3.5 leading-snug">
        {pillar.title}
      </h3>

      <p className="text-sm sm:text-[15px] theme-text-muted font-light leading-[1.82] max-w-lg">
        {pillar.desc}
      </p>
    </article>
  );
}
