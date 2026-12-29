import type { ErrorRequestHandler, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import multer from "multer";
import { AppError } from "../errors/AppError.js";

interface ErrorResponse {
  status: number;
  message: string;
}

const toErrorResponse = (error: unknown): ErrorResponse => {
  if (error instanceof AppError) {
    return { status: error.statusCode, message: error.message };
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const message = Object.values(error.errors)
      .map((issue) => issue.message)
      .join(", ");
    return { status: 400, message };
  }

  if (error instanceof mongoose.Error.CastError) {
    return { status: 400, message: `Invalid ${error.path}` };
  }

  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "Image is too large (max 2 MB)"
        : error.message;
    return { status: 400, message };
  }

  // TokenExpiredError زیرمجموعه‌ی JsonWebTokenError است، پس اول بررسی می‌شود
  if (error instanceof jwt.TokenExpiredError) {
    return { status: 401, message: "Session expired" };
  }

  if (error instanceof jwt.JsonWebTokenError) {
    return { status: 401, message: "Invalid token" };
  }

  if (typeof error === "object" && error !== null) {
    const { type, code } = error as { type?: string; code?: number };

    if (type === "entity.parse.failed") {
      return { status: 400, message: "Invalid JSON body" };
    }
    if (code === 11000) {
      return { status: 409, message: "This value already exists" };
    }
  }

  return { status: 500, message: "Internal server error" };
};

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const { status, message } = toErrorResponse(error);

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({ message });
};