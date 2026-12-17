
import multer from "multer";

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Handle Multer file upload errors
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      status: "error",
      message: err.message
    });
  }

  // Handle other errors
  res.status(statusCode).json({
    success: false,
    status: err.status || "error",
    message: err.message || "Internal Server Error"
  });
};

export default errorHandler;
