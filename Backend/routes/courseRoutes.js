
import express from "express";

import {
  createCourse,
  getAllCourses,
  getCourseById
} from "../controllers/courseController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create course (authenticated user)
router.post("/", protect, createCourse);

// Get all published courses (public)
router.get("/", getAllCourses);

// Get course by ID (public)
router.get("/:id", getCourseById);

export default router;
