import mongoose, { Document, Schema } from "mongoose";

export enum TestimonialStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface ITestimonial extends Document {
  name: string;
  email: string;
  company?: string;
  text: string;
  rating: number;
  photoUrl?: string;
  status: TestimonialStatus;
  createdAt: Date;
  updatedAt: Date;
}

const testimonialSchema = new Schema<ITestimonial>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    company: {
      type: String,
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    text: {
      type: String,
      required: [true, "Testimonial text is required"],
      trim: true,
      minlength: [10, "Testimonial must be at least 10 characters"],
      maxlength: [1000, "Testimonial cannot exceed 1000 characters"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
      validate: {
        validator: Number.isInteger,
        message: "Rating must be an integer",
      },
    },
    photoUrl: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: Object.values(TestimonialStatus),
        message: "Status must be either pending, approved, or rejected",
      },
      default: TestimonialStatus.PENDING,
    },
  },
  {
    timestamps: true,
  },
);

testimonialSchema.index({ status: 1, createdAt: -1 });

testimonialSchema.index({ status: 1, rating: -1 });

testimonialSchema.index({ email: 1, createdAt: -1 });
testimonialSchema.index({ email: 1, text: 1, createdAt: -1 });

export const Testimonial = mongoose.model<ITestimonial>(
  "Testimonial",
  testimonialSchema,
);
