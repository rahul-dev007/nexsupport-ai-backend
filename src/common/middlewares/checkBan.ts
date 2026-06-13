import {
  NextFunction,
  Request,
  Response,
} from "express";

import { redis } from "@/lib/redis/redis";

import AppError from "../errors/AppError";

export const checkBan =
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const key =
      (req as any).user?.id ||
      req.ip ||
      "unknown-ip";

    // Check all possible bans
    const banKeys = [
      `ban:auth-limit:${key}`,
      `ban:message-limit:${key}`,
      `ban:product-limit:${key}`,
      `ban:ai-limit:${key}`,
      `ban:order-limit:${key}`,
    ];

    for (const banKey of banKeys) {
      const banned =
        await redis.get(banKey);

      if (banned) {
        throw new AppError(
          403,
          "Too many attempts. Temporarily banned."
        );
      }
    }

    next();
  };