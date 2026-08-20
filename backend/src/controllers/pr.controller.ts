import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { createPrSubmission, getMyPrSubmissionById, listMyPrSubmissions } from "../services/pr.service";

export const submitPr = asyncHandler(async (req: Request, res: Response) => {
  const submission = await createPrSubmission(req.user!.userId, req.body, req.file);

  res.status(201).json({
    success: true,
    message: "PR submitted successfully",
    data: { submission }
  });
});

export const getMyPrs = asyncHandler(async (req: Request, res: Response) => {
  const submissions = await listMyPrSubmissions(req.user!.userId);

  res.status(200).json({
    success: true,
    data: { submissions }
  });
});

export const getMyPr = asyncHandler(async (req: Request, res: Response) => {
  const submission = await getMyPrSubmissionById(req.user!.userId, String(req.params.id));

  res.status(200).json({
    success: true,
    data: { submission }
  });
});
