
import fs from "fs/promises";
import path from "path";

import Upload from "../models/Upload.js";
import asyncHandler from "../utils/asyncHandler.js";

// Upload profile image for logged-in user
export const uploadProfileImage = asyncHandler(
    async (req, res) => {

        // Check uploaded file
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        // Find existing profile image
        // const existingUpload = await Upload.findOne({
        //     user: req.user._id
        // });

        // const imagePath = `/uploads/${req.file.filename}`;

        // Prepare upload details
        // const uploadData = {
        //     user: req.user._id,
        //     originalName: req.file.originalname,
        //     filename: req.file.filename,
        //     path: imagePath,
        //     mimetype: req.file.mimetype,
        //     size: req.file.size
        // };

        // let upload;

        // if (existingUpload) {
        //     // Update existing image record
        //     const oldImagePath = existingUpload.path;

        //     Object.assign(existingUpload, uploadData);

        //     upload = await existingUpload.save();

        //     // Delete previous image from folder
        //     if (oldImagePath) {
        //         const oldFilename = path.basename(oldImagePath);
        //         const oldFile = path.resolve("uploads", oldFilename);

        //         await fs.unlink(oldFile).catch((error) => {
        //             console.error("Old image cleanup failed:", error.message);
        //         });
        //     }

        // } else {
        //     // Create new image record
        //     upload = await Upload.create(uploadData);
        // }

        const upload = await Upload.create({
            user: req.user._id,
            originalName: req.file.originalname,
            filename: req.file.filename,
            path: `/uploads/${req.file.filename}`,
            mimetype: req.file.mimetype,
            size: req.file.size
        });

        res.status(200).json({
            success: true,
            message: "Profile image uploaded successfully",
            upload
        });
    }
);

// Get logged-in user's profile image
export const getMyProfileImage = asyncHandler(
    async (req, res) => {

        const upload = await Upload.findOne({
            user: req.user._id
        }).populate("user", "name email role");

        if (!upload) {
            return res.status(404).json({
                success: false,
                message: "Profile image not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile image fetched successfully",
            upload
        });
    }
);

// Get logged-in user's uploads
export const getMyUploads = asyncHandler(
  async (req, res) => {
    const uploads = await Upload.find({
      user: req.user._id
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: uploads.length,
      message: "Your uploads fetched successfully",
      uploads
    });
  }
);

// Get all uploads (admin only)
export const getAllUploads = asyncHandler(async (req, res) => {
    const uploads = await Upload.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: uploads.length,
        message: "All uploads fetched successfully",
        uploads
    });
});

// Delete logged-in user's profile image
export const deleteMyProfileImage = asyncHandler(async (req, res) => {
    // Find the logged-in user's image
    const upload = await Upload.findOne({
        user: req.user._id
    });

    if (!upload) {
        return res.status(404).json({
            success: false,
            message: "Profile image not found"
        });
    }

    // Build the image's local file path
    const filename = path.basename(upload.filename);
    const imagePath = path.resolve("uploads", filename);

    // Delete the physical image
    try {
        await fs.unlink(imagePath);
    } catch (error) {
        // Ignore if the physical file is already missing
        if (error.code !== "ENOENT") {
            throw error;
        }
    }

    // Delete the MongoDB record
    await Upload.deleteOne({
        _id: upload._id,
        user: req.user._id
    });

    return res.status(200).json({
        success: true,
        message: "Profile image deleted successfully"
    });
});

// Delete a specific upload by ID (logged-in user)
export const deleteUploadById = asyncHandler(
  async (req, res) => {
    const { id } = req.params;

    // Find upload belonging to logged-in user
    const upload = await Upload.findOne({
      _id: id,
      user: req.user._id
    });

    if (!upload) {
      return res.status(404).json({
        success: false,
        message: "Upload not found or you are not authorized to delete it"
      });
    }

    // Delete physical image from uploads folder
    const filename = path.basename(upload.filename);
    const imagePath = path.resolve("uploads", filename);

    try {
      await fs.unlink(imagePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    // Delete MongoDB document
    await Upload.deleteOne({
      _id: upload._id,
      user: req.user._id
    });

    res.status(200).json({
      success: true,
      message: "Upload deleted successfully"
    });
  }
);


