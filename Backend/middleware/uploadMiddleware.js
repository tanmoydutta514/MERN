
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

// Create uploads directory if it doesn't exist
const uploadDir = path.resolve("uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Allowed image types
const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const uniqueName = `${crypto.randomUUID()}${extension}`;

        cb(null, uniqueName);
    }
});

// Validate file type
const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        const error = new Error(
            "Only JPG, PNG and WEBP images are allowed"
        );

        error.statusCode = 400;
        cb(error);
    }
};

// Configure multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2 MB
        files: 1
    }
});

export default upload;
