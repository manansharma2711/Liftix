import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
    email: z.string().trim().email("Please enter a valid email").toLowerCase(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/[a-z]/, "Password must contain a lowercase letter")
      .regex(/[0-9]/, "Password must contain a number"),
    profilePicture: z.string().url().optional().or(z.literal("")),
    studentId: z.string().trim().min(2).optional().or(z.literal("")),
    hostel: z.string().trim().optional().or(z.literal("")),
    branch: z.string().trim().optional().or(z.literal("")),
    year: z.coerce.number().int().min(1).max(8).optional(),
    gender: z.string().trim().optional().or(z.literal("")),
    bio: z.string().trim().max(280).optional().or(z.literal(""))
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email("Please enter a valid email").toLowerCase(),
    password: z.string().min(1, "Password is required")
  })
});

export type RegisterInput = z.infer<typeof registerSchema>["body"];
export type LoginInput = z.infer<typeof loginSchema>["body"];
