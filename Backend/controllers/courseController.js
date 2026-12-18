
import Course from "../models/Course.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createCourse = asyncHandler(async (req, res) => {
  const { title, description, price } = req.body;

  const course = await Course.create({
    title,
    description,
    price,
    instructor: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    course
  });
});

// Get all published courses
export const getAllCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ isPublished: true })
    .populate("instructor", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: courses.length,
    courses
  });
});

// Get a single course
export const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findOne({
    _id: req.params.id,
    isPublished: true
  }).populate("instructor", "name email");

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  res.status(200).json({
    success: true,
    course
  });
});
