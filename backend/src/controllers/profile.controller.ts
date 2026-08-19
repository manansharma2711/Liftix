import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getProfile, updateBodyWeight, updateProfile, updateProfilePicture } from "../services/profile.service";

export const getMyProfile = asyncHandler(async (req: Request, res: Response) => {
  const profile = await getProfile(req.user!.userId);

  res.status(200).json({
    success: true,
    data: { profile }
  });
});

export const editMyProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await updateProfile(req.user!.userId, req.body);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: { user }
  });
});

export const uploadMyProfilePicture = asyncHandler(async (req: Request, res: Response) => {
  const user = await updateProfilePicture(req.user!.userId, req.file);

  res.status(200).json({
    success: true,
    message: "Profile picture updated successfully",
    data: { user }
  });
});

export const updateMyBodyWeight = asyncHandler(async (req: Request, res: Response) => {
  const weightHistory = await updateBodyWeight(req.user!.userId, req.body);

  res.status(201).json({
    success: true,
    message: "Body weight updated successfully",
    data: { weightHistory }
  });
});
