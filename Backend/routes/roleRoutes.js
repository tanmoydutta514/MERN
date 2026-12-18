import express from "express";
import { createRole } from "../controllers/roleController.js";
import {
  assignRole,
  getMyRoles
} from "../controllers/userRoleController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createRole);
router.post("/assign", protect, assignRole);
router.get("/my-roles", protect, getMyRoles);

export default router;