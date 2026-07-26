import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { Testimonial, TestimonialStatus } from "../models/Testimonial";
import { AppError } from "../middleware/errorHandler";
import {
  isDuplicateSubmission,
  hasExcessiveSubmissions,
} from "../utils/spamDetection";

const isValidObjectId = (id: string): boolean => {
  return mongoose.Types.ObjectId.isValid(id);
};

const imageExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".avif",
  ".svg",
];

const isImageUrl = (url?: string | null): boolean => {
  if (!url) return false;
  try {
    const normalized = url.trim();
    const parsed = new URL(normalized);
    return imageExtensions.some((ext) =>
      parsed.pathname.toLowerCase().endsWith(ext),
    );
  } catch {
    return false;
  }
};

export const createTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, email, company, text, rating, photoUrl } = req.body;
    const trimmedPhotoUrl = photoUrl?.trim() || null;

    if (trimmedPhotoUrl && !isImageUrl(trimmedPhotoUrl)) {
      throw new AppError(
        "photoUrl must be a direct image URL ending in .jpg, .jpeg, .png, .gif, .webp, .avif, or .svg",
        400,
      );
    }

    const isDuplicate = await isDuplicateSubmission(email, text, 5);
    if (isDuplicate) {
      throw new AppError(
        "We detected an identical testimonial from your email submitted within the last 5 minutes. Please wait at least 5 minutes before submitting a similar testimonial.",
        429,
      );
    }

    const hasExcessiveSubmits = await hasExcessiveSubmissions(email, 3, 60);
    if (hasExcessiveSubmits) {
      throw new AppError(
        "You have reached the limit of 3 testimonials per hour. Please wait at least 1 hour before submitting another testimonial.",
        429,
      );
    }

    const testimonial = await Testimonial.create({
      name,
      email,
      company,
      text,
      rating,
      photoUrl: trimmedPhotoUrl,
      status: TestimonialStatus.PENDING,
    });

    res.status(201).json({
      success: true,
      message: "Testimonial submitted successfully",
      data: {
        testimonial: {
          id: testimonial._id,
          name: testimonial.name,
          email: testimonial.email,
          company: testimonial.company,
          text: testimonial.text,
          rating: testimonial.rating,
          photoUrl: testimonial.photoUrl,
          status: testimonial.status,
          createdAt: testimonial.createdAt,
        },
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ValidationError") {
      return next(new AppError(error.message, 400));
    }
    next(error);
  }
};

export const getPublicTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const testimonials = await Testimonial.find({
      status: TestimonialStatus.APPROVED,
    })
      .select("name company text rating photoUrl createdAt") // Exclude email and other sensitive fields
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Testimonial.countDocuments({
      status: TestimonialStatus.APPROVED,
    });

    const publicTestimonials = testimonials.map((t) => ({
      id: t._id,
      name: t.name,
      company: t.company || null,
      text: t.text,
      rating: t.rating,
      photoUrl: isImageUrl(t.photoUrl) ? t.photoUrl : null,
      createdAt: t.createdAt,
    }));

    res.status(200).json({
      success: true,
      data: {
        testimonials: publicTestimonials,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const status = req.query.status as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    let filter: any = {};

    if (status && status !== "all") {
      const validStatuses = Object.values(TestimonialStatus);
      if (!validStatuses.includes(status as TestimonialStatus)) {
        throw new AppError(
          "Invalid status value. Must be: pending, approved, rejected, or all",
          400,
        );
      }
      filter.status = status;
    }

    const testimonials = await Testimonial.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Testimonial.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        testimonials,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateTestimonialStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!isValidObjectId(id as string)) {
      throw new AppError("Invalid testimonial ID", 400);
    }

    const validStatuses = Object.values(TestimonialStatus);
    if (!status || !validStatuses.includes(status as TestimonialStatus)) {
      throw new AppError(
        `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
        400,
      );
    }

    const testimonial = await Testimonial.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true },
    );

    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }

    const statusMessages: Record<TestimonialStatus, string> = {
      [TestimonialStatus.APPROVED]: "Testimonial approved",
      [TestimonialStatus.REJECTED]: "Testimonial rejected",
      [TestimonialStatus.PENDING]: "Testimonial status updated to pending",
    };

    res.status(200).json({
      success: true,
      message:
        statusMessages[status as TestimonialStatus] ||
        "Testimonial status updated",
      data: {
        testimonial,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const approveTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id as string)) {
      throw new AppError("Invalid testimonial ID", 400);
    }

    const testimonial = await Testimonial.findByIdAndUpdate(
      id,
      { status: TestimonialStatus.APPROVED },
      { new: true, runValidators: true },
    );

    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Testimonial approved",
      data: {
        testimonial,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const rejectTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id as string)) {
      throw new AppError("Invalid testimonial ID", 400);
    }

    const testimonial = await Testimonial.findByIdAndUpdate(
      id,
      { status: TestimonialStatus.REJECTED },
      { new: true, runValidators: true },
    );

    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Testimonial rejected",
      data: {
        testimonial,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id as string)) {
      throw new AppError("Invalid testimonial ID", 400);
    }

    const testimonial = await Testimonial.findByIdAndDelete(id);

    if (!testimonial) {
      throw new AppError("Testimonial not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
