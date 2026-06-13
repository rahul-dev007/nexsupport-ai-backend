import {
  Request,
  Response,
  NextFunction,
} from "express";

import { RateLimiterRedis } from "rate-limiter-flexible";

import { redis } from "@/lib/redis/redis";

import AppError from "../errors/AppError";

type RateLimitOptions = {
  keyPrefix: string;
  points: number;
  duration: number;
  banDuration?: number;
};

// Reusable rate limiter factory
const createRateLimit = (
  options: RateLimitOptions
) => {
  const rateLimiter =
    new RateLimiterRedis({
      storeClient: redis,

      keyPrefix: options.keyPrefix,

      points: options.points,

      duration: options.duration,
    });

  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      // Prefer logged-in user id
      // fallback to IP
      const key =
        (req as any).user?.id ||
        req.ip ||
        "unknown-ip";

      // Consume request point
      await rateLimiter.consume(key);

      next();
    } catch (error) {
      const key =
        (req as any).user?.id ||
        req.ip ||
        "unknown-ip";

      // Track abuse
      const abuseKey = `abuse:${options.keyPrefix}:${key}`;

      const abuseCount =
        await redis.incr(abuseKey);

      // Abuse count TTL
      await redis.expire(
        abuseKey,
        60 * 60 * 24
      );

      // Auto temporary ban
      if (abuseCount >= 5) {
        await redis.set(
          `ban:${options.keyPrefix}:${key}`,
          "true",
          "EX",
          options.banDuration ||
            60 * 10
        );
      }

      throw new AppError(
        429,
        "Too many requests."
      );
    }
  };
};

/*
|--------------------------------------------------------------------------
| Export Ready-to-Use Rate Limiters
|--------------------------------------------------------------------------
*/

// Auth APIs
export const authRateLimit =
  createRateLimit({
    keyPrefix: "auth-limit",

    points: 5,

    duration: 60,

    banDuration: 60 * 10,   // 10 minutes ban after 5 failed attempts within 1 minute
  });

// Message APIs
export const messageRateLimit =
  createRateLimit({
    keyPrefix: "message-limit",

    points: 20,

    duration: 60,

    banDuration: 60 * 15,  // 15 minutes ban after 20 messages within 1 minute
  });

// Product APIs / Search
export const productRateLimit =
  createRateLimit({
    keyPrefix: "product-limit",

    points: 50,

    duration: 60,

    banDuration: 60 * 5,  // 5 minutes ban after 50 requests within 1 minute
  });

// Order APIs
export const orderRateLimit =
  createRateLimit({
    keyPrefix: "order-limit",

    points: 5,

    duration: 60 * 10,

    banDuration: 60 * 30,
  });

// AI APIs
export const aiRateLimit =
  createRateLimit({
    keyPrefix: "ai-limit",

    points: 10,

    duration: 60,

    banDuration: 60 * 60,   // 1 hour ban after 10 requests within 1 minute
  });