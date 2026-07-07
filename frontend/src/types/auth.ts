export type User = {
  id: string;
  fullName: string;
  email: string;
  profilePicture: string | null;
  studentId: string | null;
  hostel: string | null;
  branch: string | null;
  year: number | null;
  gender: string | null;
  bio: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AuthResponse = {
  user: User;
  token: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
  studentId?: string;
  hostel: string;
  branch?: string;
  year: number;
  gender: "Male" | "Female";
};
