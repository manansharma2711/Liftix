import { Router } from "express";
import { getMyPr, getMyPrs, submitPr } from "../controllers/pr.controller";
import { authenticate } from "../middlewares/auth";
import { prVideoUpload } from "../middlewares/upload";
import { validate } from "../middlewares/validate";
import { createPrSubmissionSchema } from "../validators/pr.validator";
import { ensureVideoTempDir } from "../utils/videoProcessing";

export const prRouter = Router();

ensureVideoTempDir().catch((error) => {
  console.error("Failed to prepare video upload directory", error);
});

prRouter.use(authenticate);

prRouter.post("/", prVideoUpload.single("video"), validate(createPrSubmissionSchema), submitPr);
prRouter.get("/mine", getMyPrs);
prRouter.get("/mine/:id", getMyPr);
