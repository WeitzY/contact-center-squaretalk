import { FiChevronLeft, FiChevronRight, FiMoreHorizontal } from 'react-icons/fi';
import { useMemo } from 'react';

interface PaginationControlsProps {
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

type PageItem = number | 'ellipsis';

const PaginationControls = ({
  currentPage,
  lastPage,
  total,
  perPage,
  onPageChange,
  loading = false,
}: PaginationControlsProps) => {
  const pageItems = useMemo<PageItem[]>(() => {
    if (lastPage <= 7) {
      return Array.from({ length: lastPage }, (_, index) => index + 1);
    }

    const pages: PageItem[] = [1];
    const showLeftEllipsis = currentPage > 4;
    const showRightEllipsis = currentPage < lastPage - 3;

    const startPage = showLeftEllipsis ? currentPage - 1 : 2;
    const endPage = showRightEllipsis ? currentPage + 1 : lastPage - 1;

    if (showLeftEllipsis) {
      pages.push('ellipsis');
    }

    for (let page = startPage; page <= endPage; page += 1) {
      pages.push(page);
    }

    if (showRightEllipsis) {
      pages.push('ellipsis');
    }

    pages.push(lastPage);

    return pages;
  }, [currentPage, lastPage]);

  const startItem = total === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, total);

  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left text-xs text-muted-foreground sm:text-sm">
        Showing <span className="font-medium text-foreground">{startItem}</span> to{' '}
        <span className="font-medium text-foreground">{endItem}</span> of{' '}
        <span className="font-medium text-foreground">{total}</span> entries
      </div>

      <div className="flex w-full items-center justify-center gap-2 sm:w-auto">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-input bg-background text-muted-foreground transition-all hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          title="Previous page"
        >
          <FiChevronLeft />
        </button>

        <div className="flex items-center gap-1">
          {pageItems.map((item, index) => {
            if (item === 'ellipsis') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="flex h-9 w-9 items-center justify-center text-muted-foreground"
                >
                  <FiMoreHorizontal />
                </span>
              );
            }

            const isActive = item === currentPage;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                disabled={loading}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
                  isActive
                    ? 'border-transparent bg-primary-500 text-primary-foreground hover:bg-primary-600'
                    : 'border-input bg-background text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === lastPage || lastPage === 0 || loading}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-input bg-background text-muted-foreground transition-all hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          title="Next page"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default PaginationControls;
