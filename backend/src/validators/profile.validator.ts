import { z } from "zod";
import { GENDER_OPTIONS, HOSTEL_OPTIONS, YEAR_OPTIONS } from "../utils/profileOptions";

export const updateProfileSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2, "Full name must be at least 2 characters").optional(),
    hostel: z.enum(HOSTEL_OPTIONS).optional(),
    branch: z.string().trim().max(80, "Branch must be 80 characters or fewer").optional().or(z.literal("")),
    year: z.coerce
      .number()
      .int()
      .refine((year) => YEAR_OPTIONS.includes(year as (typeof YEAR_OPTIONS)[number]), {
        message: "Please select a valid academic year"
      })
      .optional(),
    gender: z.enum(GENDER_OPTIONS).optional(),
    bio: z.string().trim().max(280, "Bio must be 280 characters or fewer").optional().or(z.literal("")),
    profilePicture: z.string().url("Profile picture must be a valid URL").optional().or(z.literal(""))
  })
});

export const updateBodyWeightSchema = z.object({
  body: z.object({
    weight: z.coerce
      .number()
      .positive("Body weight must be greater than 0")
      .min(30, "Body weight must be at least 30 kg")
      .max(300, "Body weight must be 300 kg or less")
  })
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>["body"];
export type UpdateBodyWeightInput = z.infer<typeof updateBodyWeightSchema>["body"];
