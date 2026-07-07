import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { verifyAuthToken } from "../utils/jwt";

export const authenticate = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return next(new AppError("Authentication token is required", 401));
  }

  try {
    req.user = verifyAuthToken(token);
    return next();
  } catch {
    return next(new AppError("Invalid or expired authentication token", 401));
  }
};
