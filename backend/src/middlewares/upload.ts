import multer from "multer";
import fs from "fs/promises";
import path from "path";
import { AppError } from "../utils/appError";
import { env } from "../config/env";

const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const allowedVideoTypes = ["video/mp4", "video/quicktime", "video/webm"];

export const profileImageUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    if (!allowedImageTypes.includes(file.mimetype)) {
      callback(new AppError("Profile picture must be a JPG, PNG, or WebP image", 400));
      return;
    }

    callback(null, true);
  }
});

export const prVideoUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, callback) => {
      fs.mkdir(env.VIDEO_TEMP_DIR, { recursive: true })
        .then(() => callback(null, env.VIDEO_TEMP_DIR))
        .catch((error) => callback(error, env.VIDEO_TEMP_DIR));
    },
    filename: (_req, file, callback) => {
      const extension = path.extname(file.originalname);
      callback(null, `pr-${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`);
    }
  }),
  limits: {
    fileSize: 100 * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    if (!allowedVideoTypes.includes(file.mimetype)) {
      callback(new AppError("PR video must be an MP4, MOV, or WebM file", 400));
      return;
    }

    callback(null, true);
  }
});
