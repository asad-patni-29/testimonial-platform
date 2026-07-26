import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllTestimonialsThunk,
  approveTestimonialThunk,
  rejectTestimonialThunk,
  deleteTestimonialThunk,
} from "@/features/testimonial/testimonial-async-thunk";
import { TestimonialStatus } from "@/features/testimonial/testimonialTypes";
import type { AppDispatch, RootState } from "@/app/store";
import Pagination from "@/components/common/Pagination";
import { DashboardTestimonialSkeleton } from "@/components/common/LoadingSkeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import { ConfirmDialog } from "@/components/common";
import { DashboardHeader, TestimonialList } from "./components";

type FilterStatus = "all" | TestimonialStatus;

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { testimonials, pagination, loading, error } = useSelector(
    (state: RootState) => state.testimonial,
  );

  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    testimonialId: null as string | null,
    testimonialName: "",
  });

  const fetchTestimonialsList = () => {
    dispatch(
      getAllTestimonialsThunk({
        status: statusFilter,
        page: currentPage,
        limit: 10,
      }),
    );
  };
  useEffect(() => {
    fetchTestimonialsList();
  }, [dispatch, statusFilter, currentPage]);

  const handleStatusFilterChange = (status: FilterStatus) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleApprove = useCallback(
    async (id: string) => {
      if (actionLoading) return;

      setActionLoading(id);
      try {
        await dispatch(approveTestimonialThunk(id));
      } finally {
        setActionLoading(null);
      }
    },
    [dispatch, actionLoading],
  );

  const handleReject = useCallback(
    async (id: string) => {
      if (actionLoading) return;

      setActionLoading(id);
      try {
        await dispatch(rejectTestimonialThunk(id));
      } finally {
        setActionLoading(null);
      }
    },
    [dispatch, actionLoading],
  );

  const handleDelete = useCallback(
    (id: string, name: string) => {
      if (actionLoading) return;

      setConfirmDialog({
        isOpen: true,
        testimonialId: id,
        testimonialName: name,
      });
    },
    [actionLoading],
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (!confirmDialog.testimonialId) return;

    setActionLoading(confirmDialog.testimonialId);
    try {
      await dispatch(deleteTestimonialThunk(confirmDialog.testimonialId));
      handleDeleteCancel();
    } finally {
      setActionLoading(null);
    }
  }, [dispatch, confirmDialog.testimonialId]);

  const handleDeleteCancel = useCallback(() => {
    setConfirmDialog({
      isOpen: false,
      testimonialId: null,
      testimonialName: "",
    });
  }, []);

  const handleRetry = () => {
    dispatch(
      getAllTestimonialsThunk({
        status: statusFilter,
        page: currentPage,
        limit: 10,
      }),
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-48"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 bg-gray-200 rounded w-24"></div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <DashboardTestimonialSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error && testimonials.length === 0) {
    return (
      <ErrorState
        title="Failed to Load Testimonials"
        message={error}
        onRetry={handleRetry}
      />
    );
  }
  console.log(
    "pagination:",
    pagination,
    "currentPage:",
    currentPage,
    "testimonials.length:",
    testimonials.length,
  );

  return (
    <div className="space-y-6">
      <DashboardHeader
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        totalCount={pagination?.total}
        currentCount={testimonials.length}
        loading={loading}
      />

      {testimonials.length === 0 ? (
        <EmptyState
          icon="📭"
          title="No Testimonials Found"
          description={
            statusFilter === "all"
              ? "No testimonials have been submitted yet. They will appear here once users start submitting feedback."
              : `No ${statusFilter} testimonials found. Try adjusting your filter to see other testimonials.`
          }
          action={
            statusFilter !== "all"
              ? {
                  label: "View All Testimonials",
                  onClick: () => handleStatusFilterChange("all"),
                }
              : undefined
          }
        />
      ) : (
        <TestimonialList
          testimonials={testimonials}
          onApprove={handleApprove}
          onReject={handleReject}
          onDelete={handleDelete}
          isLoading={loading}
          actionLoading={actionLoading}
        />
      )}

      {pagination && testimonials.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={pagination.pages}
          onPageChange={handlePageChange}
          disabled={loading}
        />
      )}

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Testimonial"
        message={`Are you sure you want to delete the testimonial from "${confirmDialog.testimonialName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        loading={actionLoading === confirmDialog.testimonialId}
      />
    </div>
  );
};

export default Dashboard;
