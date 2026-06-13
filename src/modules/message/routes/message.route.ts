import express from "express";

import { auth } from "@/common/middlewares/auth";

import { validateRequest } from "@/common/middlewares/validateRequest";

import { checkBan } from "@/common/middlewares/checkBan";

import {
  messageRateLimit,
} from "@/common/middlewares/rateLimit";

import { MessageController }
  from "../controllers/message.controller";

import { MessageValidation }
  from "../validators/message.validation";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Send Message
|--------------------------------------------------------------------------
*/

router.post(
  "/send",

  auth,

  checkBan,

  messageRateLimit,

  validateRequest(
    MessageValidation.sendMessageSchema
  ),

  MessageController.sendMessage
);

/*
|--------------------------------------------------------------------------
| Get Conversation Messages
|--------------------------------------------------------------------------
*/

router.get(
  "/:conversationId",

  auth,

  checkBan,

  messageRateLimit,

  MessageController.getConversationMessages
);

/*
|--------------------------------------------------------------------------
| Edit Message
|--------------------------------------------------------------------------
*/

router.patch(
  "/:messageId",

  auth,

  checkBan,

  messageRateLimit,

  MessageController.editMessage
);

/*
|--------------------------------------------------------------------------
| Delete Message
|--------------------------------------------------------------------------
*/

router.delete(
  "/:messageId",

  auth,

  checkBan,

  messageRateLimit,

  MessageController.deleteMessage
);

/*
|--------------------------------------------------------------------------
| Seen Message
|--------------------------------------------------------------------------
*/

router.patch(
  "/seen/:messageId",

  auth,

  checkBan,

  messageRateLimit,

  MessageController.seenMessage
);

/*
|--------------------------------------------------------------------------
| Export Router
|--------------------------------------------------------------------------
*/

export const MessageRoutes = router;