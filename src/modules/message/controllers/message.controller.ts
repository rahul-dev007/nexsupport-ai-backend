import {
  Request,
  Response,
} from "express";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";

import { MessageService }
  from "../services/message.service";


// ==============================
// Send Message
// ==============================
const sendMessage = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    // Attach authenticated user
    const payload = {
      ...req.body,

      // Secure sender from JWT
      senderId: req.user.userId,
    };

    const result =
      await MessageService.sendMessage(
        payload
      );

    sendResponse(res, {
      success: true,
      statusCode: 201,
      message:
        "Message sent successfully",
      data: result,
    });
  }
);


// ==============================
// Get Conversation Messages
// ==============================
const getConversationMessages = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    // Params
    const conversationId =
      req.params.conversationId as string;

    // Query
    const limit =
      Number(req.query.limit) || 20;

    const cursor =
      req.query.cursor as string;

    const result =
      await MessageService.getConversationMessages(
        conversationId,
        limit,
        cursor
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Messages fetched successfully",
      data: result,
    });
  }
);


// ==============================
// Edit Message
// ==============================
const editMessage = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const messageId =
      req.params.messageId as string;

    const result =
      await MessageService.editMessage(
        messageId,
        req.body
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Message updated successfully",
      data: result,
    });
  }
);


// ==============================
// Delete Message
// ==============================
const deleteMessage = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const messageId =
      req.params.messageId as string;

    const result =
      await MessageService.deleteMessage(
        messageId
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Message deleted successfully",
      data: result,
    });
  }
);


// ==============================
// Seen Message
// ==============================
const seenMessage = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const messageId =
      req.params.messageId as string;

    const result =
      await MessageService.seenMessage(
        messageId
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Message seen successfully",
      data: result,
    });
  }
);


// ==============================
// Export Controller
// ==============================
export const MessageController = {
  sendMessage,
  getConversationMessages,
  editMessage,
  deleteMessage,
  seenMessage,
};