import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { getPublicTestimonialsThunk } from "@/features/testimonial/testimonial-async-thunk";
import type { AppDispatch, RootState } from "@/app/store";
import type { PublicTestimonial } from "@/features/testimonial/testimonialTypes";
import Pagination from "@/components/common/Pagination";
import { dateFormatter } from "@/shared/utils/date-utils";
import PublicWallSkeleton from "@/components/common/PublicWallSkeleton";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Avatar from "@/components/common/Avatar";
import PublicWallCTA from "./components/PublicWallCTA";

const PublicWall = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { publicTestimonials, publicPagination, loading, error } = useSelector(
    (state: RootState) => state.testimonial,
  );

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(
      getPublicTestimonialsThunk({
        page: currentPage,
        limit: 12,
      }),
    );
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    dispatch(
      getPublicTestimonialsThunk({
        page: currentPage,
        limit: 12,
      }),
    );
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center justify-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={`text-lg ${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return <PublicWallSkeleton />;
  }

  if (error && publicTestimonials.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full">
          <ErrorState
            title="Oops! Something went wrong"
            message={error}
            onRetry={handleRetry}
            variant="large"
          />
        </div>
      </div>
    );
  }

  // Empty state
  if (publicTestimonials.length === 0 && !loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full">
          <EmptyState
            icon="💬"
            title="Be the First!"
            description="No testimonials have been shared yet. Be the first to share your experience with us!"
            action={{
              label: "Share Your Story",
              href: "/",
            }}
            variant="large"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            What Our Customers Say
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Real stories from real people who've experienced our service
          </p>
          {publicPagination && (
            <p className="text-sm text-gray-500 mt-4">
              {publicPagination.total} testimonial
              {publicPagination.total !== 1 ? "s" : ""} and counting
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {publicTestimonials.map((testimonial: PublicTestimonial) => (
            <div
              key={testimonial.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 relative overflow-hidden transform hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"></div>

              <div className="absolute top-6 right-6 opacity-10">
                <FaQuoteLeft className="text-5xl text-blue-600" />
              </div>

              <div className="relative z-10">
                <div className="mb-4">{renderStars(testimonial.rating)}</div>

                <p className="text-gray-700 leading-relaxed mb-6 text-base line-clamp-6">
                  "{testimonial.text}"
                </p>

                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6"></div>

                <div className="flex items-center gap-4">
                  <Avatar
                    photoUrl={testimonial.photoUrl}
                    name={testimonial.name}
                    size="md"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 truncate">
                      {testimonial.company || "Customer"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {dateFormatter(testimonial.createdAt, "MMMM YYYY")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {publicPagination && publicPagination.pages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={publicPagination.pages}
            onPageChange={handlePageChange}
            disabled={loading}
          />
        )}

        <PublicWallCTA />
      </div>
    </div>
  );
};

export default PublicWall;
