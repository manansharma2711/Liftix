import type { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import type { CreatePrSubmissionInput } from "../validators/pr.validator";
import { AppError } from "../utils/appError";
import { compressVideoTo720p, removeFileIfExists } from "../utils/videoProcessing";
import { uploadPrVideo } from "../utils/cloudinaryVideoUpload";

const serializePrSubmission = (submission: {
  id: string;
  weight: Prisma.Decimal;
  reps: number;
  videoUrl: string;
  videoPublicId: string;
  status: string;
  bodyWeightAtSubmission: Prisma.Decimal;
  weightCategoryAtSubmission: string;
  submittedAt: Date;
  updatedAt: Date;
  exercise: {
    id: string;
    name: string;
    slug: string;
    description: string;
    rules: string[];
  };
}) => ({
  id: submission.id,
  weight: submission.weight.toNumber(),
  reps: submission.reps,
  videoUrl: submission.videoUrl,
  videoPublicId: submission.videoPublicId,
  status: submission.status,
  bodyWeightAtSubmission: submission.bodyWeightAtSubmission.toNumber(),
  weightCategoryAtSubmission: submission.weightCategoryAtSubmission,
  submittedAt: submission.submittedAt,
  updatedAt: submission.updatedAt,
  exercise: submission.exercise
});

const getCurrentWeightSnapshot = async (userId: string) => {
  const currentWeight = await prisma.weightHistory.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });

  if (!currentWeight) {
    throw new AppError("Please complete your profile and add your current body weight before submitting a PR.", 400);
  }

  return currentWeight;
};

const ensureProfileCanSubmitPr = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new AppError("Authenticated user was not found", 404);
  }

  if (!user.fullName || !user.hostel || !user.branch || !user.year || !user.gender) {
    throw new AppError("Please complete your profile before submitting a PR.", 400);
  }
};

export const createPrSubmission = async (
  userId: string,
  input: CreatePrSubmissionInput,
  file?: Express.Multer.File
) => {
  if (!file) {
    throw new AppError("A PR video is required.", 400);
  }

  const exercise = await prisma.exercise.findUnique({
    where: { id: input.exerciseId }
  });

  if (!exercise) {
    throw new AppError("Selected exercise was not found.", 404);
  }

  await ensureProfileCanSubmitPr(userId);
  const currentWeight = await getCurrentWeightSnapshot(userId);

  let processedVideoPath: string | undefined;

  try {
    processedVideoPath = await compressVideoTo720p(file.path);
    const uploadedVideo = await uploadPrVideo(processedVideoPath, userId);

    const submission = await prisma.pRSubmission.create({
      data: {
        userId,
        exerciseId: input.exerciseId,
        weight: input.weight,
        reps: input.reps,
        videoUrl: uploadedVideo.videoUrl,
        videoPublicId: uploadedVideo.videoPublicId,
        bodyWeightAtSubmission: currentWeight.weight,
        weightCategoryAtSubmission: currentWeight.weightCategory
      },
      include: {
        exercise: true
      }
    });

    return serializePrSubmission(submission);
  } finally {
    await Promise.all([removeFileIfExists(file.path), removeFileIfExists(processedVideoPath)]);
  }
};

export const listMyPrSubmissions = async (userId: string) => {
  const submissions = await prisma.pRSubmission.findMany({
    where: { userId },
    orderBy: { submittedAt: "desc" },
    include: {
      exercise: true
    }
  });

  return submissions.map(serializePrSubmission);
};

export const getMyPrSubmissionById = async (userId: string, submissionId: string) => {
  const submission = await prisma.pRSubmission.findFirst({
    where: {
      id: submissionId,
      userId
    },
    include: {
      exercise: true
    }
  });

  if (!submission) {
    throw new AppError("PR submission not found", 404);
  }

  return serializePrSubmission(submission);
};
