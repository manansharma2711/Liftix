import { cloudinary } from "../config/cloudinary";
import { env } from "../config/env";
import { AppError } from "./appError";

export type CloudinaryVideoResult = {
  videoUrl: string;
  videoPublicId: string;
};

export const uploadPrVideo = async (filePath: string, userId: string): Promise<CloudinaryVideoResult> => {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    throw new AppError("Cloudinary is not configured. Please set Cloudinary environment variables.", 500);
  }

  const result = await cloudinary.uploader.upload(filePath, {
    folder: env.CLOUDINARY_PR_VIDEO_FOLDER,
    public_id: `user-${userId}-pr-${Date.now()}`,
    resource_type: "video"
  });

  return {
    videoUrl: result.secure_url,
    videoPublicId: result.public_id
  };
};
