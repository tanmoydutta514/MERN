
import express from "express";

import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Only authenticated admin can view all users
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllUsers
);

// Authenticated users can access these routes
router.get("/:id", protect, getUserById);

router.put("/:id", protect, updateUser);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteUser
);

export default router;
