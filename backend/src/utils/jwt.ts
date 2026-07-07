import jwt from "jsonwebtoken";
import { env } from "../config/env";
import type { JwtPayload } from "../types/auth";

const signOptions: jwt.SignOptions = {
  expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]
};

export const signAuthToken = (payload: JwtPayload) => jwt.sign(payload, env.JWT_SECRET, signOptions);

export const verifyAuthToken = (token: string) => jwt.verify(token, env.JWT_SECRET) as JwtPayload;
