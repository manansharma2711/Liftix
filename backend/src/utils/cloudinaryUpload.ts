import sharp from "sharp";
import { cloudinary } from "../config/cloudinary";
import { env } from "../config/env";
import { AppError } from "./appError";

export const uploadProfileImage = async (file: Express.Multer.File, userId: string) => {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    throw new AppError("Cloudinary is not configured. Please set Cloudinary environment variables.", 500);
  }

  const compressedImage = await sharp(file.buffer)
    .rotate()
    .resize({ width: 600, height: 600, fit: "cover" })
    .webp({ quality: 82 })
    .toBuffer();

  return new Promise<string>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: env.CLOUDINARY_PROFILE_FOLDER,
        public_id: `user-${userId}-${Date.now()}`,
        resource_type: "image",
        overwrite: true
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload failed"));
          return;
        }

        resolve(result.secure_url);
      }
    );

    uploadStream.end(compressedImage);
  });
};
