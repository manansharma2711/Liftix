import { z } from "zod";

const hostelOptions = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "PG", "Q"] as const;
const genderOptions = ["Male", "Female"] as const;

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
    hostel: z.enum(hostelOptions, {
      required_error: "Please select a hostel",
      invalid_type_error: "Please select a valid hostel"
    }),
    branch: z.string().trim().optional().or(z.literal("")),
    year: z.coerce.number().int().refine((year) => [1, 2, 3, 4].includes(year), {
      message: "Please select a valid academic year"
    }),
    gender: z.enum(genderOptions, {
      required_error: "Please select a gender",
      invalid_type_error: "Please select Male or Female"
    }),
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
