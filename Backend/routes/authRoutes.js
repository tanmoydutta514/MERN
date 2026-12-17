
import express from "express";

import {
    register,
    login
} from "../controllers/authController.js";

import {
    protect
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public APIs
router.post("/register", register);
router.post("/login", login);

// Protected API
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.post("/logout", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Logged out successfully. Clear your token on the client."
    });
});

export default router;
