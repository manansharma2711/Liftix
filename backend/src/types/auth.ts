export type JwtPayload = {
  userId: string;
  email: string;
};

export type SafeUser = {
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
  createdAt: Date;
  updatedAt: Date;
};
