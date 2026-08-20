import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getExerciseById, listExercises } from "../services/exercise.service";

export const getExercises = asyncHandler(async (_req: Request, res: Response) => {
  const exercises = await listExercises();

  res.status(200).json({
    success: true,
    data: { exercises }
  });
});

export const getExercise = asyncHandler(async (req: Request, res: Response) => {
  const exercise = await getExerciseById(String(req.params.id));

  res.status(200).json({
    success: true,
    data: { exercise }
  });
});
