import { memo } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  pageRangeDisplayed?: number;
  marginPagesDisplayed?: number;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
  pageRangeDisplayed = 3,
  marginPagesDisplayed = 1,
}: PaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  // Generate page numbers to display
  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    let startPage = 1;
    let endPage = totalPages;

    // Calculate the range of pages to show around current page
    if (totalPages > pageRangeDisplayed) {
      const halfRange = Math.floor(pageRangeDisplayed / 2);
      startPage = Math.max(1, currentPage - halfRange);
      endPage = Math.min(totalPages, startPage + pageRangeDisplayed - 1);

      if (endPage - startPage + 1 < pageRangeDisplayed) {
        startPage = Math.max(1, endPage - pageRangeDisplayed + 1);
      }
    }

    // Add margin pages at the start
    for (let i = 1; i <= Math.min(marginPagesDisplayed, totalPages); i++) {
      pages.push(i);
    }

    // Add ellipsis if there's a gap
    if (startPage > marginPagesDisplayed + 1) {
      pages.push('...');
    }

    // Add page range
    for (let i = startPage; i <= endPage; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    // Add ellipsis if there's a gap before the end
    if (endPage < totalPages - marginPagesDisplayed) {
      pages.push('...');
    }

    // Add margin pages at the end
    for (let i = Math.max(endPage + 1, totalPages - marginPagesDisplayed + 1); i <= totalPages; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    return pages;
  };

  const handlePreviousClick = () => {
    if (currentPage > 1 && !disabled) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages && !disabled) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    if (!disabled) {
      onPageChange(page);
    }
  };

  const pageNumbers = getPageNumbers();
  const isPreviousDisabled = disabled || currentPage === 1;
  const isNextDisabled = disabled || currentPage === totalPages;

  const buttonBaseClass = 'px-4 py-2 rounded-lg border transition-colors';
  const buttonActiveClass = 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent';
  const buttonInactiveClass = 'border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300';
  const buttonDisabledClass = 'opacity-50 cursor-not-allowed';

  return (
    <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
      {/* Previous Button */}
      <button
        onClick={handlePreviousClick}
        disabled={isPreviousDisabled}
        className={`${buttonBaseClass} ${isPreviousDisabled ? buttonDisabledClass : buttonInactiveClass}`}
        aria-label="Previous page"
      >
        <span className="flex items-center gap-2">
          <FaChevronLeft className="text-sm" /> Previous
        </span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-2">
        {pageNumbers.map((page, index) => (
          <div key={`page-${index}`}>
            {page === '...' ? (
              <span className="hidden sm:block px-4 py-2 text-gray-500">...</span>
            ) : (
              <button
                onClick={() => handlePageClick(page as number)}
                disabled={disabled}
                className={`hidden sm:block ${buttonBaseClass} ${
                  page === currentPage ? buttonActiveClass : buttonInactiveClass
                } ${disabled ? buttonDisabledClass : ''}`}
                aria-label={`Go to page ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                {page}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNextClick}
        disabled={isNextDisabled}
        className={`${buttonBaseClass} ${isNextDisabled ? buttonDisabledClass : buttonInactiveClass}`}
        aria-label="Next page"
      >
        <span className="flex items-center gap-2">
          Next <FaChevronRight className="text-sm" />
        </span>
      </button>
    </div>
  );
};

export default memo(Pagination);
