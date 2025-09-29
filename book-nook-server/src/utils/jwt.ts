import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import type { StringValue } from 'ms';

const JWT_SECRET: Secret = (process.env.JWT_SECRET as string) || 'dev_secret_change_me';

const RAW_EXPIRES = process.env.JWT_EXPIRES_IN ?? '15m';
const JWT_EXPIRES_IN = RAW_EXPIRES as StringValue;

export type JwtPayload = { sub: string; username: string; iat?: number; exp?: number };

export const signAccessToken = (payload: Omit<JwtPayload, 'iat' | 'exp'>): string => {
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN };
  return jwt.sign(payload, JWT_SECRET, options);
};

export const verifyAccessToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
};
