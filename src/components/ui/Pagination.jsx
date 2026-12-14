export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  itemLabel = 'Properties',
}) {
  const totalPages = Math.ceil(totalItems / pageSize);
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="mt-12 pt-6 border-t border-[#E6DFD7] flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] theme-text-muted">
        Showing{' '}
        <span className="theme-accent-text font-bold">
          {startItem}–{endItem}
        </span>{' '}
        of {totalItems} {itemLabel}
      </p>

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous Page"
          className={`px-4 py-2 theme-btn border text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
            currentPage <= 1
              ? 'theme-border theme-text-muted opacity-40 cursor-not-allowed'
              : 'theme-border theme-bg-card hover:border-[#9B1B1B] hover:text-[#9B1B1B] cursor-pointer'
          }`}
        >
          ← Prev
        </button>

        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Page ${page}`}
              className={`w-10 h-10 theme-btn text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'theme-accent-bg shadow-xs'
                  : 'border theme-border theme-bg-card theme-text-muted hover:border-[#9B1B1B] hover:text-[#9B1B1B]'
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next Page"
          className={`px-4 py-2 theme-btn border text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
            currentPage >= totalPages
              ? 'theme-border theme-text-muted opacity-40 cursor-not-allowed'
              : 'theme-border theme-bg-card hover:border-[#9B1B1B] hover:text-[#9B1B1B] cursor-pointer'
          }`}
        >
          Next →
        </button>
      </nav>
    </div>
  );
}
