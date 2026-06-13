import { Request, Response } from "express";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";

import { createConversationSchema } from "../validators/conversation.validation";



import {
  createConversationService,
  getConversationsService,
} from "../services/conversation.service";

// Create conversation
export const createConversationController =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      // Validate body
      const validatedData =
        createConversationSchema.parse(
          req.body
        );

      // Current logged-in user
      const currentUserId =
        req.user.userId;

      // Create conversation
      const result =
        await createConversationService(
          currentUserId,
          validatedData.participantId
        );

      sendResponse(res, {
        success: true,
        statusCode: 201,
        message:
          "Conversation created successfully",
        data: result,
      });
    }
  );


// Get conversations
export const getConversationsController =
  catchAsync(
    async (
      req: Request,
      res: Response
    ) => {
      const userId =
        req.user.userId;

      const result =
        await getConversationsService(
          userId
        );

      sendResponse(res, {
        success: true,
        statusCode: 200,
        message:
          "Conversations retrieved successfully",
        data: result,
      });
    }
  );