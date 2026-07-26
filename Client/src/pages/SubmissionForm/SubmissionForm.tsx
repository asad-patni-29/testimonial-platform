import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { FaPaperPlane } from "react-icons/fa";
import StarRating from "@/components/common/StarRating";
import ErrorState from "@/components/common/ErrorState";
import { Input, Textarea } from "@/components/common";
import { createTestimonialThunk } from "@/features/testimonial/testimonial-async-thunk";
import type { AppDispatch } from "@/app/store";
import type { CreateTestimonialData } from "@/features/testimonial/testimonialTypes";
import SubmissionSuccess from "./components/SubmissionSuccess";

const SubmissionForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<CreateTestimonialData>({
    defaultValues: {
      name: "",
      email: "",
      company: "",
      text: "",
      rating: 0,
      photoUrl: "",
    },
  });

  const rating = watch("rating");

  const onSubmit = async (data: CreateTestimonialData) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload: CreateTestimonialData = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        text: data.text.trim(),
        rating: data.rating,
      };

      if (data.company?.trim()) {
        payload.company = data.company.trim();
      }

      if (data.photoUrl?.trim()) {
        payload.photoUrl = data.photoUrl.trim();
      }

      const result = await dispatch(createTestimonialThunk(payload));

      if (createTestimonialThunk.fulfilled.match(result)) {
        setIsSubmitted(true);
        reset();
      } else if (createTestimonialThunk.rejected.match(result)) {
        console.log(result.payload, "1212");

        setSubmitError(
          (result.payload as string) ||
            "Failed to submit testimonial. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetrySubmit = () => {
    setSubmitError(null);
  };

  const handleSubmitAnother = () => {
    setIsSubmitted(false);
    reset();
  };

  if (isSubmitted) {
    return <SubmissionSuccess handleSubmitAnother={handleSubmitAnother} />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Add Your Testimonial
          </h1>
          <p className="text-gray-600">
            Share your experience with us. Your feedback helps us improve and
            inspires others.
          </p>
        </div>

        {submitError && (
          <div className="mb-6">
            <ErrorState
              title="Submission Failed"
              message={submitError}
              onRetry={handleRetrySubmit}
              variant="default"
            />
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Name"
            required
            type="text"
            register={register("name", {
              required: "Name is required",
              maxLength: {
                value: 100,
                message: "Name cannot exceed 100 characters",
              },
              validate: {
                notEmpty: (value) =>
                  value.trim().length > 0 || "Name cannot be empty",
              },
            })}
            error={errors.name?.message}
            isSubmitting={isSubmitting}
            placeholder="Your full name"
          />

          <Input
            label="Email"
            required
            type="email"
            register={register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Please provide a valid email address",
              },
            })}
            error={errors.email?.message}
            isSubmitting={isSubmitting}
            placeholder="your.email@example.com"
          />

          <Input
            label="Company"
            optional
            type="text"
            register={register("company", {
              maxLength: {
                value: 100,
                message: "Company name cannot exceed 100 characters",
              },
            })}
            error={errors.company?.message}
            isSubmitting={isSubmitting}
            placeholder="Your company or organization"
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Rating <span className="text-red-500">*</span>
            </label>
            <input
              type="hidden"
              {...register("rating", {
                required: "Please select a rating",
                min: { value: 1, message: "Rating must be at least 1" },
                max: { value: 5, message: "Rating cannot exceed 5" },
              })}
            />
            <StarRating
              value={rating}
              onChange={(value) =>
                setValue("rating", value, { shouldValidate: true })
              }
              error={errors.rating?.message}
              disabled={isSubmitting}
            />
          </div>

          <Textarea
            label="Your Testimonial"
            required
            rows={6}
            register={register("text", {
              required: "Testimonial text is required",
              minLength: {
                value: 10,
                message: "Testimonial must be at least 10 characters",
              },
              maxLength: {
                value: 1000,
                message: "Testimonial cannot exceed 1000 characters",
              },
              validate: {
                notEmpty: (value) =>
                  value.trim().length >= 10 ||
                  "Testimonial must be at least 10 characters",
              },
            })}
            error={errors.text?.message}
            isSubmitting={isSubmitting}
            placeholder="Share your experience... What did you like? How did we help you?"
            showCharCount
            maxLength={1000}
            currentLength={watch("text")?.length || 0}
          />

          <Input
            label="Photo URL"
            optional
            type="url"
            register={register("photoUrl")}
            error={errors.photoUrl?.message}
            isSubmitting={isSubmitting}
            placeholder="https://example.com/your-photo.jpg"
            helpText="Provide a URL to your photo (e.g., LinkedIn profile picture, Gravatar, etc.)"
          />

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg transition-all duration-200 ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:from-blue-700 hover:to-purple-700 hover:shadow-lg transform hover:-translate-y-0.5"
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  <span>Submit Testimonial</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 text-center">
            Your testimonial will be reviewed before being published on our
            wall.
            <br />
            We respect your privacy and will never share your email publicly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubmissionForm;
