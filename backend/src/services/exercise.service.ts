import { prisma } from "../config/prisma";
import { AppError } from "../utils/appError";

export const listExercises = async () =>
  prisma.exercise.findMany({
    orderBy: { name: "asc" }
  });

export const getExerciseById = async (exerciseId: string) => {
  const exercise = await prisma.exercise.findUnique({
    where: { id: exerciseId }
  });

  if (!exercise) {
    throw new AppError("Exercise not found", 404);
  }

  return exercise;
};
