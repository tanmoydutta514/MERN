import Role from "../models/Role.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createRole = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const role = await Role.create({
    name,
    description
  });

  res.status(201).json({
    success: true,
    message: "Role created successfully",
    role
  });
});