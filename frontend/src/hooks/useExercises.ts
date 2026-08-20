import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "../lib/api";
import type { Exercise } from "../types/pr";

export const exercisesQueryKey = ["exercises"];

export const useExercises = () =>
  useQuery({
    queryKey: exercisesQueryKey,
    queryFn: () => apiRequest<{ exercises: Exercise[] }>("/exercises")
  });

export const useExercise = (exerciseId?: string) =>
  useQuery({
    queryKey: [...exercisesQueryKey, exerciseId],
    queryFn: () => apiRequest<{ exercise: Exercise }>(`/exercises/${exerciseId}`),
    enabled: Boolean(exerciseId)
  });
