// Reusable loading skeleton components

export const TestimonialCardSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-lg p-8 animate-pulse">
    {/* Rating skeleton */}
    <div className="flex justify-center gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="w-5 h-5 bg-gray-200 rounded"></div>
      ))}
    </div>
    
    {/* Text skeleton */}
    <div className="space-y-3 mb-6">
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
    </div>
    
    {/* Divider */}
    <div className="h-px bg-gray-200 mb-6"></div>
    
    {/* Author skeleton */}
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 bg-gray-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
        <div className="h-3 bg-gray-200 rounded w-20"></div>
      </div>
    </div>
  </div>
);

export const DashboardTestimonialSkeleton = () => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 animate-pulse h-full flex flex-col">
    {/* Header */}
    <div className="mb-3">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <div className="h-6 bg-gray-200 rounded w-32"></div>
          <div className="h-5 bg-gray-200 rounded w-16"></div>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-3 h-3 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="flex gap-4">
          <div className="h-3 bg-gray-200 rounded w-20"></div>
          <div className="h-3 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
    </div>
    
    {/* Content */}
    <div className="flex-1 space-y-3 mb-3">
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>
    </div>
    
    {/* Actions */}
    <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
      <div className="flex gap-2">
        <div className="h-7 bg-gray-200 rounded-lg w-20"></div>
        <div className="h-7 bg-gray-200 rounded-lg w-18"></div>
      </div>
      <div className="h-7 bg-gray-200 rounded-lg w-16"></div>
    </div>
  </div>
);

export const FormSkeleton = () => (
  <div className="max-w-2xl mx-auto">
    <div className="bg-white rounded-xl shadow-lg p-8 animate-pulse">
      {/* Header */}
      <div className="mb-8">
        <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded w-full"></div>
      </div>
      
      {/* Form fields */}
      <div className="space-y-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i}>
            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
            <div className="h-12 bg-gray-200 rounded w-full"></div>
          </div>
        ))}
        
        {/* Submit button */}
        <div className="pt-4">
          <div className="h-14 bg-gray-200 rounded-lg w-full"></div>
        </div>
      </div>
    </div>
  </div>
);
