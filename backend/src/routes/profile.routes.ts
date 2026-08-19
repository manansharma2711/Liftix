import { Router } from "express";
import {
  editMyProfile,
  getMyProfile,
  updateMyBodyWeight,
  uploadMyProfilePicture
} from "../controllers/profile.controller";
import { authenticate } from "../middlewares/auth";
import { profileImageUpload } from "../middlewares/upload";
import { validate } from "../middlewares/validate";
import { updateBodyWeightSchema, updateProfileSchema } from "../validators/profile.validator";

export const profileRouter = Router();

profileRouter.use(authenticate);

profileRouter.get("/", getMyProfile);
profileRouter.patch("/", validate(updateProfileSchema), editMyProfile);
profileRouter.post("/picture", profileImageUpload.single("profilePicture"), uploadMyProfilePicture);
profileRouter.post("/body-weight", validate(updateBodyWeightSchema), updateMyBodyWeight);
