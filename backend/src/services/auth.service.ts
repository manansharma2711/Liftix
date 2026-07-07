import { prisma } from "../config/prisma";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";
import { AppError } from "../utils/appError";
import { hashPassword, verifyPassword } from "../utils/password";
import { sanitizeUser } from "../utils/sanitizeUser";
import { signAuthToken } from "../utils/jwt";

const normalizeOptionalString = (value?: string) => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const registerUser = async (input: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email }
  });

  if (existingUser) {
    throw new AppError("An account with this email already exists", 409);
  }

  const password = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      password,
      profilePicture: normalizeOptionalString(input.profilePicture),
      studentId: normalizeOptionalString(input.studentId),
      hostel: normalizeOptionalString(input.hostel),
      branch: normalizeOptionalString(input.branch),
      year: input.year ?? null,
      gender: normalizeOptionalString(input.gender),
      bio: normalizeOptionalString(input.bio)
    }
  });

  const safeUser = sanitizeUser(user);
  const token = signAuthToken({ userId: user.id, email: user.email });

  return { user: safeUser, token };
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email }
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordMatches = await verifyPassword(input.password, user.password);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const safeUser = sanitizeUser(user);
  const token = signAuthToken({ userId: user.id, email: user.email });

  return { user: safeUser, token };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new AppError("Authenticated user was not found", 404);
  }

  return sanitizeUser(user);
};
