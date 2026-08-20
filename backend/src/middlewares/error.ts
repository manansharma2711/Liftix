import type { ErrorRequestHandler } from "express";
import multer from "multer";
import { env } from "../config/env";
import { AppError } from "../utils/appError";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const isMulterError = error instanceof multer.MulterError;
  const statusCode = error instanceof AppError || isMulterError ? 400 : 500;
  const message =
    error instanceof AppError
      ? error.message
      : isMulterError && error.code === "LIMIT_FILE_SIZE"
        ? "Uploaded file is too large"
        : isMulterError
          ? error.message
          : "Internal server error";

  if (env.NODE_ENV === "development") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" ? { stack: error.stack } : {})
  });
};
