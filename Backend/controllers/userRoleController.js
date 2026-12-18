import UserRole from "../models/UserRole.js";
import Role from "../models/Role.js";
import asyncHandler from "../utils/asyncHandler.js";

export const assignRole = asyncHandler(async (req, res) => {
  const { roleId } = req.body;

  const role = await Role.findById(roleId);

  if (!role) {
    return res.status(404).json({
      success: false,
      message: "Role not found"
    });
  }

  const existingRole = await UserRole.findOne({
    user: req.user._id,
    role: roleId
  });

  if (existingRole) {
    return res.status(409).json({
      success: false,
      message: "Role already assigned"
    });
  }

  const userRole = await UserRole.create({
    user: req.user._id,
    role: roleId
  });

  res.status(201).json({
    success: true,
    message: "Role assigned successfully",
    userRole
  });
});

export const getMyRoles = asyncHandler(async (req, res) => {
  const roles = await UserRole.find({
    user: req.user._id
  }).populate("role", "name description");

  res.status(200).json({
    success: true,
    count: roles.length,
    roles
  });
});