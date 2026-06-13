// src/modules/auth/services/auth.service.ts

import jwt from "jsonwebtoken";
import { redis } from "@/lib/redis/redis";

import AppError from "@/common/errors/AppError";

import {
  comparePassword,
  hashPassword,
} from "@/common/helpers/bcrypt";

import { generateAccessToken } from "@/common/utils/jwt";

import { createToken } from "../helpers/createToken";

import {
  createUserIntoDB,
  findUserByEmail,
} from "../repositories/auth.repository";

// Register service
export const registerUserService =
  async (payload: {
    name: string;
    email: string;
    password: string;
  }) => {
    // Check existing user
    const existingUser =
      await findUserByEmail(
        payload.email
      );

    // User already exists
    if (existingUser) {
      throw new AppError(
        409,
        "User already exists"
      );
    }

    // Hash password
    const hashedPassword =
      await hashPassword(
        payload.password
      );

    // Create user
    const user =
      await createUserIntoDB({
        ...payload,
        password: hashedPassword,
      });

    // Generate tokens
    const {
      accessToken,
      refreshToken,
    } = createToken(user);

    // Store session in Redis
    await redis.set(
      `session:${user.id}`,

      JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
      }),

      "EX",
      60 * 60 * 24 * 7
    );

    // Return auth response
    return {
      accessToken,
      refreshToken,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  };

// Login service
export const loginUserService =
  async (payload: {
    email: string;
    password: string;
  }) => {
    // Find user
    const user =
      await findUserByEmail(
        payload.email
      );

    // User not found
    if (!user) {
      throw new AppError(
        404,
        "User not found"
      );
    }

    // Compare password
    const isPasswordMatched =
      await comparePassword(
        payload.password,
        user.password
      );

    // Wrong password
    if (!isPasswordMatched) {
      throw new AppError(
        401,
        "Invalid credentials"
      );
    }

    // Generate tokens
    const {
      accessToken,
      refreshToken,
    } = createToken(user);

    // Store session in Redis
    await redis.set(
      `session:${user.id}`,

      JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
      }),

      "EX",
      60 * 60 * 24 * 7    // 7 days
    );

    // Return auth response
    return {
      accessToken,
      refreshToken,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  };

// Refresh token service
export const refreshTokenService =
  async (
    refreshToken: string
  ) => {
    // Verify refresh token
    const decoded =
      jwt.verify(
        refreshToken,

        process.env
          .JWT_REFRESH_SECRET as string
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

    // Generate new access token
    const accessToken =
      generateAccessToken({
        userId:
          decoded.userId,

        email:
          decoded.email,

        role:
          decoded.role,
      });

    return {
      accessToken,
    };
  };

  

// Logout service
export const logoutUserService =
  async (
    refreshToken: string
  ) => {
    // Verify refresh token
    const decoded =
      jwt.verify(
        refreshToken,

        process.env
          .JWT_REFRESH_SECRET as string
      ) as {
        userId: string;
      };

    // Delete Redis session
    await redis.del(
      `session:${decoded.userId}`
    );

    return null;
  };