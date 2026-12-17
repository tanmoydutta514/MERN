
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {

    let token;

    // Check Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        throw new AppError("Not authorized. Token missing", 401);
    }

    // Verify token
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
    );

    // Find current user
    const user = await User.findById(decoded.id);

    if (!user) {
        throw new AppError("User no longer exists", 401);
    }

    // Attach user to request
    req.user = user;

    next();
});


export const authorize = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) {
            return next(
                new AppError("Authentication required", 401)
            );
        }

        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new AppError("You are not authorized", 403)
            );
        }

        next();
    };
};

