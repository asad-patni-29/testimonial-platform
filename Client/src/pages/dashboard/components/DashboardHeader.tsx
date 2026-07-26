import { TestimonialStatus } from '@/features/testimonial/testimonialTypes';
import { StatusFilterTabs } from './StatusFilterTabs';

type FilterStatus = 'all' | TestimonialStatus;

interface DashboardHeaderProps {
  statusFilter: FilterStatus;
  onStatusFilterChange: (status: FilterStatus) => void;
  totalCount?: number;
  currentCount: number;
  loading?: boolean;
}

/**
 * Dashboard header component containing title, count info, and status filters
 */
export const DashboardHeader = ({
  statusFilter,
  onStatusFilterChange,
  totalCount,
  currentCount,
  loading = false,
}: DashboardHeaderProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Testimonials Dashboard
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Manage and moderate user testimonials
          </p>
        </div>
        {totalCount !== undefined && (
          <div className="text-sm text-gray-600">
            Showing {currentCount} of {totalCount} testimonials
          </div>
        )}
      </div>

      {/* Status Filter Tabs */}
      <StatusFilterTabs
        activeFilter={statusFilter}
        onFilterChange={onStatusFilterChange}
        disabled={loading}
      />
    </div>
  );
};

export default DashboardHeader;