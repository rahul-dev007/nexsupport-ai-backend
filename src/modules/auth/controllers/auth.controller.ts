import { Request, Response } from "express";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";

import { refreshTokenCookieOptions } from "@/modules/auth/constants/auth.constants";

import {
  loginUserService,
  registerUserService,
  refreshTokenService,
  logoutUserService,
} from "../services/auth.service";

import {
  loginValidationSchema,
  registerValidationSchema,
} from "../validators/auth.validation";

// Register controller
export const registerUser =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      const validatedData =
        registerValidationSchema.parse(
          req.body
        );

      const result =
        await registerUserService(
          validatedData
        );

      // Set refresh token cookie
      res.cookie(
        "refreshToken",

        result.refreshToken,

        refreshTokenCookieOptions
      );

      sendResponse(res, {
        statusCode: 201,

        success: true,

        message:
          "User registered successfully",

        data: {
          accessToken:
            result.accessToken,

          user: result.user,
        },
      });
    }
  );

// Login controller
export const loginUser =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      const validatedData =
        loginValidationSchema.parse(
          req.body
        );

      const result =
        await loginUserService(
          validatedData
        );

      // Set refresh token cookie
      res.cookie(
        "refreshToken",

        result.refreshToken,

        refreshTokenCookieOptions
      );

      sendResponse(res, {
        statusCode: 200,

        success: true,

        message:
          "User logged in successfully",

        data: {
          accessToken:
            result.accessToken,

          user: result.user,
        },
      });
    }
  );

// Refresh token controller
export const refreshToken =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      // Get refresh token cookie
      const refreshToken =
        req.cookies.refreshToken;

      // Generate new access token
      const result =
        await refreshTokenService(
          refreshToken
        );

      sendResponse(res, {
        statusCode: 200,

        success: true,

        message:
          "Access token refreshed",

        data: result,
      });
    }
  );


  // Logout controller
export const logoutUserController =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      // Get refresh token from cookie
      const refreshToken =
        req.cookies.refreshToken;

      // No refresh token
      if (!refreshToken) {
        throw new Error(
          "Refresh token missing"
        );
      }

      // Logout user
      await logoutUserService(
        refreshToken
      );

      // Clear cookie
      res.clearCookie(
        "refreshToken"
      );

      sendResponse(res, {
        success: true,
        statusCode: 200,
        message:
          "Logout successful",
        data: null,
      });
    }
  );