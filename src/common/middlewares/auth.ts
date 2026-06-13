import {
  NextFunction,
  Request,
  Response,
} from "express";

import jwt from "jsonwebtoken";

import { redis } from "@/lib/redis/redis";

import AppError from "../errors/AppError";

// Auth middleware
export const auth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Get authorization header
  const authorization =
    req.headers.authorization;

  // No authorization header
  if (!authorization) {
    throw new AppError(
      401,
      "You are not authorized"
    );
  }

  // Extract token
  const token =
    authorization.split(" ")[1];

  // No token
  if (!token) {
    throw new AppError(
      401,
      "Access token missing"
    );
  }

  try {
    // Verify access token
    const decoded = jwt.verify(
      token,
      process.env
        .JWT_ACCESS_SECRET as string
    ) as {
      userId: string;
      email: string;
      role: string;
    };

    // Check Redis session
    const session =
      await redis.get(
        `session:${decoded.userId}`
      );

    // Session not found
    if (!session) {
      throw new AppError(
        401,
        "Session expired. Please login again"
      );
    }

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    throw new AppError(
      401,
      "Invalid or expired token"
    );
  }
};