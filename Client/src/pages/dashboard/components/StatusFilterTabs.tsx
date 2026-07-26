import { TestimonialStatus } from '@/features/testimonial/testimonialTypes';

type FilterStatus = 'all' | TestimonialStatus;

interface StatusFilterTabsProps {
  activeFilter: FilterStatus;
  onFilterChange: (status: FilterStatus) => void;
  disabled?: boolean;
}

/**
 * Status filter tabs component for filtering testimonials by status
 */
export const StatusFilterTabs = ({
  activeFilter,
  onFilterChange,
  disabled = false,
}: StatusFilterTabsProps) => {
  const filterOptions = [
    {
      key: 'all' as FilterStatus,
      label: 'All',
      activeClass: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    },
    {
      key: TestimonialStatus.PENDING,
      label: 'Pending',
      activeClass: 'bg-yellow-500 text-white',
    },
    {
      key: TestimonialStatus.APPROVED,
      label: 'Approved',
      activeClass: 'bg-green-500 text-white',
    },
    {
      key: TestimonialStatus.REJECTED,
      label: 'Rejected',
      activeClass: 'bg-red-500 text-white',
    },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filterOptions.map((option) => (
        <button
          key={option.key}
          onClick={() => onFilterChange(option.key)}
          disabled={disabled}
          className={`px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            activeFilter === option.key
              ? option.activeClass
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default StatusFilterTabs;