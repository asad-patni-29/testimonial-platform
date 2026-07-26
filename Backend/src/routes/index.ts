import { Router } from "express";
import healthRoutes from "./healthRoutes";
import authRoutes from "./authRoutes";
import testimonialRoutes from "./testimonialRoutes";

const router = Router();

router.use("/", healthRoutes);

router.use("/auth", authRoutes);

router.use("/testimonials", testimonialRoutes);

export default router;
