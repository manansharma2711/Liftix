import multer from "multer";
import { AppError } from "../utils/appError";

const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];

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
