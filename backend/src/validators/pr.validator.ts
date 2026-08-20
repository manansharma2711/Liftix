import { z } from "zod";

export const createPrSubmissionSchema = z.object({
  body: z.object({
    exerciseId: z.string().trim().min(1, "Please select an exercise"),
    weight: z.coerce
      .number()
      .positive("Lift weight must be greater than 0")
      .max(1000, "Lift weight must be 1000 kg or less"),
    reps: z.coerce
      .number()
      .int("Reps must be a whole number")
      .positive("Reps must be greater than 0")
      .max(100, "Reps must be 100 or fewer")
  })
});

export type CreatePrSubmissionInput = z.infer<typeof createPrSubmissionSchema>["body"];
