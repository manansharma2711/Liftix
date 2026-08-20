export type Exercise = {
  id: string;
  name: string;
  slug: string;
  description: string;
  rules: string[];
  createdAt: string;
  updatedAt: string;
};

export type PRSubmissionStatus = "PENDING" | "APPROVED" | "REJECTED";

export type PRSubmission = {
  id: string;
  weight: number;
  reps: number;
  videoUrl: string;
  videoPublicId: string;
  status: PRSubmissionStatus;
  bodyWeightAtSubmission: number;
  weightCategoryAtSubmission: string;
  submittedAt: string;
  updatedAt: string;
  exercise: Exercise;
};

export type SubmitPrPayload = {
  exerciseId: string;
  weight: number;
  reps: number;
  video: File;
};
