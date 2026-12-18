
import mongoose from "mongoose";

import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import asyncHandler from "../utils/asyncHandler.js";

// Enroll logged-in user in a course
export const enrollInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid course ID"
    });
  }

  const course = await Course.findOne({
    _id: courseId,
    isPublished: true
  });

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  const existingEnrollment = await Enrollment.findOne({
    user: req.user._id,
    course: courseId
  });

  if (existingEnrollment) {
    return res.status(409).json({
      success: false,
      message: "You are already enrolled in this course"
    });
  }

  const enrollment = await Enrollment.create({
    user: req.user._id,
    course: courseId
  });

  res.status(201).json({
    success: true,
    message: "Successfully enrolled in course",
    enrollment
  });
});

// Get all courses of logged-in user
export const getMyCourses = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    user: req.user._id,
    status: "active"
  })
    .populate({
      path: "course",
      populate: {
        path: "instructor",
        select: "name email"
      }
    })
    .sort({ enrolledAt: -1 });

  res.status(200).json({
    success: true,
    count: enrollments.length,
    enrollments
  });
});

// Get all students enrolled in a course
export const getCourseStudents = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid course ID"
    });
  }

  const course = await Course.findById(courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  const enrollments = await Enrollment.find({
    course: courseId,
    status: "active"
  })
    .populate("user", "name email")
    .sort({ enrolledAt: -1 });

  res.status(200).json({
    success: true,
    course: course.title,
    count: enrollments.length,
    enrollments
  });
});

// Cancel my enrollment
export const cancelEnrollment = asyncHandler(async (req, res) => {
  const { enrollmentId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(enrollmentId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid enrollment ID"
    });
  }

  const enrollment = await Enrollment.findOne({
    _id: enrollmentId,
    user: req.user._id,
    status: "active"
  });

  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: "Active enrollment not found"
    });
  }

  enrollment.status = "cancelled";
  await enrollment.save();

  res.status(200).json({
    success: true,
    message: "Enrollment cancelled successfully",
    enrollment
  });
});
