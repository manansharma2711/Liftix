import type { User } from "./auth";

export type WeightHistory = {
  id: string;
  weight: number;
  weightCategory: string;
  verificationVideoUrl: string | null;
  createdAt: string;
};

export type Profile = {
  user: User;
  currentWeight: WeightHistory | null;
  weightHistory: WeightHistory[];
  canUpdateBodyWeight: boolean;
  nextBodyWeightUpdateAt: string | null;
};

export type UpdateProfilePayload = {
  fullName?: string;
  hostel?: string;
  branch?: string;
  year?: number;
  gender?: "Male" | "Female";
  bio?: string;
  profilePicture?: string;
};

export type UpdateBodyWeightPayload = {
  weight: number;
};
