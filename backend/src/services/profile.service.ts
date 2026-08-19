import type { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import type { UpdateBodyWeightInput, UpdateProfileInput } from "../validators/profile.validator";
import { AppError } from "../utils/appError";
import { addDays, daysBetween } from "../utils/date";
import { getWeightCategory } from "../utils/weightCategory";
import { sanitizeUser } from "../utils/sanitizeUser";
import { uploadProfileImage } from "../utils/cloudinaryUpload";

const BODY_WEIGHT_UPDATE_LOCK_DAYS = 30;

const normalizeOptionalString = (value?: string) => {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const serializeWeightHistory = (weightHistory: {
  id: string;
  weight: Prisma.Decimal;
  weightCategory: string;
  verificationVideoUrl: string | null;
  createdAt: Date;
}) => ({
  id: weightHistory.id,
  weight: weightHistory.weight.toNumber(),
  weightCategory: weightHistory.weightCategory,
  verificationVideoUrl: weightHistory.verificationVideoUrl,
  createdAt: weightHistory.createdAt
});

export const getProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      weightHistory: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!user) {
    throw new AppError("Authenticated user was not found", 404);
  }

  const [currentWeight, ...previousWeights] = user.weightHistory;

  return {
    user: sanitizeUser(user),
    currentWeight: currentWeight ? serializeWeightHistory(currentWeight) : null,
    weightHistory: [currentWeight, ...previousWeights].filter(Boolean).map(serializeWeightHistory),
    canUpdateBodyWeight: !currentWeight || daysBetween(currentWeight.createdAt) >= BODY_WEIGHT_UPDATE_LOCK_DAYS,
    nextBodyWeightUpdateAt: currentWeight ? addDays(currentWeight.createdAt, BODY_WEIGHT_UPDATE_LOCK_DAYS) : null
  };
};

export const updateProfile = async (userId: string, input: UpdateProfileInput) => {
  const data = {
    ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
    ...(input.hostel !== undefined ? { hostel: input.hostel } : {}),
    ...(input.branch !== undefined ? { branch: normalizeOptionalString(input.branch) } : {}),
    ...(input.year !== undefined ? { year: input.year } : {}),
    ...(input.gender !== undefined ? { gender: input.gender } : {}),
    ...(input.bio !== undefined ? { bio: normalizeOptionalString(input.bio) } : {}),
    ...(input.profilePicture !== undefined ? { profilePicture: normalizeOptionalString(input.profilePicture) } : {})
  };

  const user = await prisma.user.update({
    where: { id: userId },
    data
  });

  return sanitizeUser(user);
};

export const updateProfilePicture = async (userId: string, file?: Express.Multer.File) => {
  if (!file) {
    throw new AppError("Profile picture file is required", 400);
  }

  const profilePicture = await uploadProfileImage(file, userId);

  const user = await prisma.user.update({
    where: { id: userId },
    data: { profilePicture }
  });

  return sanitizeUser(user);
};

export const updateBodyWeight = async (userId: string, input: UpdateBodyWeightInput) => {
  const latestWeight = await prisma.weightHistory.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });

  if (latestWeight && daysBetween(latestWeight.createdAt) < BODY_WEIGHT_UPDATE_LOCK_DAYS) {
    throw new AppError("Body weight can only be updated once every 30 days.", 429);
  }

  const weightCategory = getWeightCategory(input.weight);

  const weightHistory = await prisma.weightHistory.create({
    data: {
      userId,
      weight: input.weight,
      weightCategory
    }
  });

  return serializeWeightHistory(weightHistory);
};
