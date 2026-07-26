import { Router } from "express";
import {
  createTestimonial,
  getTestimonials,
  getPublicTestimonials,
  updateTestimonialStatus,
  approveTestimonial,
  rejectTestimonial,
  deleteTestimonial,
} from "../controllers/testimonial.controller";
import { validate } from "../middleware/validator";

const router = Router();

router.get("/public", getPublicTestimonials);

router.post(
  "/",
  validate([
    { field: "name", required: true, type: "string", min: 1, max: 100 },
    { field: "email", required: true, type: "email" },
    { field: "company", required: false, type: "string", max: 100 },
    { field: "text", required: true, type: "string", min: 10, max: 1000 },
    {
      field: "rating",
      required: true,
      type: "number",
      integer: true,
      minValue: 1,
      maxValue: 5,
    },
    { field: "photoUrl", required: false, type: "string" },
  ]),
  createTestimonial,
);

router.get("/", getTestimonials);

router.patch(
  "/:id/status",
  validate([{ field: "status", required: true, type: "string" }]),
  updateTestimonialStatus,
);

router.patch("/:id/approve", approveTestimonial);

router.patch("/:id/reject", rejectTestimonial);

router.delete("/:id", deleteTestimonial);

export default router;
