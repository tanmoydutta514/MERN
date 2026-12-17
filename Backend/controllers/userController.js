
import bcrypt from "bcrypt";

import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

// CREATE USER
export const createUser = asyncHandler(async (req, res) => {
  const { name, email, age, role, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "Email already registered"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    age,
    role,
    password: hashedPassword
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role
    }
  });
});

//Get All Users
export const getAllUsers = asyncHandler(
  async (req, res) => {
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  }
);

//Get Single User
export const getUserById = asyncHandler(
  async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(
        new AppError("User not found", 404)
      );
    }

    res.status(200).json({
      success: true,
      data: user
    });
  }
);

//Update User
export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

//Delete User
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }
};



