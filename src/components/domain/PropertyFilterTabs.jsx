import { propertyCategories } from '../../data/properties';

export function PropertyFilterTabs({ activeFilter, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter Properties by Type"
      className="inline-flex flex-wrap gap-2 p-1.5 theme-bg-card border theme-border self-start lg:self-end"
      style={{ borderRadius: 'var(--radius-card)' }}
    >
      {propertyCategories.map((cat) => {
        const isActive = activeFilter === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.key)}
            className={`px-4 py-2 theme-btn text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer ${
              isActive
                ? 'theme-accent-bg'
                : 'theme-text-muted hover:opacity-80'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
