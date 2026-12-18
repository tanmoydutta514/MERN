
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import path from "path";

// import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import rateLimiter from "./middleware/rateLimiter.js";
import logger from "./middleware/logger.js";
import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(helmet());

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  // methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));

// 3. Logging
app.use(logger);

app.use("/api", rateLimiter);

// User API routes
app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

app.use("/uploads", express.static(path.resolve("uploads")));
app.use("/api/uploads", uploadRoutes);

app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/roles", roleRoutes);

// Register after all routes
app.use(notFound);

// Register error handler LAST
app.use(errorHandler);

// 8. Database and server startup
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

startServer();
