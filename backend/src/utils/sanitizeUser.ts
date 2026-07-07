import type { User } from "@prisma/client";
import type { SafeUser } from "../types/auth";

export const sanitizeUser = (user: User): SafeUser => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  profilePicture: user.profilePicture,
  studentId: user.studentId,
  hostel: user.hostel,
  branch: user.branch,
  year: user.year,
  gender: user.gender,
  bio: user.bio,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});
