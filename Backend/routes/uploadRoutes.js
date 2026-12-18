
import express from "express";

import { protect, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
    uploadProfileImage,
    getMyProfileImage,
    getAllUploads,
    deleteMyProfileImage,
    getMyUploads,
    deleteUploadById
} from "../controllers/uploadController.js";

const router = express.Router();

// Profile image upload route
router.post(
    "/profile-image",
    protect,
    upload.single("image"),
    uploadProfileImage
);

// Get logged-in user's image
router.get(
    "/my-image",
    protect,
    getMyProfileImage
);

// Get logged-in user's uploads
router.get(
    "/my-uploads",
    protect,
    getMyUploads
);

// Get all uploads (Admin only)
router.get(
    "/",
    protect,
    authorize("admin"),
    getAllUploads
);

// Delete logged-in user's image
router.delete(
    "/my-image",
    protect,
    deleteMyProfileImage
);

// Delete upload by ID (Admin only)
router.delete(
    "/:id", 
    protect, 
    deleteUploadById
);

export default router;
