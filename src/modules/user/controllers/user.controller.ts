import {
  Request,
  Response,
} from "express";

import {
  catchAsync,
} from "@/common/utils/catchAsync";

import {
  sendResponse,
} from "@/common/utils/sendResponse";

import {
  UserService,
} from "../services/user.service";


// ==============================
// Get Current User
// ==============================
export const getMe =
  catchAsync(

    async (
      req: Request,
      res: Response
    ) => {

      const userId =
        req.user.userId;

      const user =
        await UserService
          .getMeService(
            userId
          );

      sendResponse(res, {

        statusCode: 200,

        success: true,

        message:
          "User retrieved successfully",

        data: user,
      });
    }
  );


// ==============================
// Get All Users
// ==============================
export const getAllUsers =
  catchAsync(

    async (
      req: Request,
      res: Response
    ) => {

      const currentUserId =
        req.user.userId;

      const users =
        await UserService
          .getAllUsersService(
            currentUserId
          );

      sendResponse(res, {

        statusCode: 200,

        success: true,

        message:
          "Users retrieved successfully",

        data: users,
      });
    }
  );