import { Router } from 'express';
import healthRoutes from './healthRoutes';
import authRoutes from './authRoutes';
import testimonialRoutes from './testimonialRoutes';

const router = Router();

// Health check route
router.use('/', healthRoutes);

// Auth routes
router.use('/auth', authRoutes);

// Testimonial routes
router.use('/testimonials', testimonialRoutes);

// Future routes will be added here
// Example:
// router.use('/users', userRoutes);
// router.use('/employees', employeeRoutes);

export default router;
