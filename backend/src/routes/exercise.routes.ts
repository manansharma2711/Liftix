import { Router } from "express";
import { getExercise, getExercises } from "../controllers/exercise.controller";

export const exerciseRouter = Router();

exerciseRouter.get("/", getExercises);
exerciseRouter.get("/:id", getExercise);
