import type { NextFunction, Request, Response } from "express";
import fs from "fs/promises";
import type { AnyZodObject } from "zod";
import { AppError } from "../utils/appError";

export const validate =
  (schema: AnyZodObject) => (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params
    });

    if (!result.success) {
      if (req.file?.path) {
        fs.unlink(req.file.path).catch(() => undefined);
      }

      const message = result.error.errors.map((issue) => issue.message).join(", ");
      return next(new AppError(message, 400));
    }

    req.body = result.data.body;
    req.query = result.data.query ?? req.query;
    req.params = result.data.params ?? req.params;

    return next();
  };
