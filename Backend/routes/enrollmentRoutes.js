
import express from "express";

import {
  enrollInCourse,
  getMyCourses,
  getCourseStudents,
  cancelEnrollment
} from "../controllers/enrollmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Enroll in a course
router.post("/", protect, enrollInCourse);

// Get logged-in user's courses
router.get("/my-courses", protect, getMyCourses);

// Get students enrolled in a course
router.get(
  "/course/:courseId/students",
  protect,
  getCourseStudents
);

// Cancel an enrollment
router.patch("/:enrollmentId/cancel", protect, cancelEnrollment);

export default router;
