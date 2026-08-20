import { Router } from "express";
import { authRouter } from "./auth.routes";
import { exerciseRouter } from "./exercise.routes";
import { prRouter } from "./pr.routes";
import { profileRouter } from "./profile.routes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Liftix API is healthy"
  });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/profile", profileRouter);
apiRouter.use("/exercises", exerciseRouter);
apiRouter.use("/prs", prRouter);
