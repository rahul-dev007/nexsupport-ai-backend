import express from "express";

import { auth } from "@/common/middlewares/auth";

import { createConversationController, getConversationsController } from "../controllers/conversation.controller";

const router = express.Router();

router.post(
  "/",
  auth,
  createConversationController
);

router.get(
  "/",
  auth,
  getConversationsController
);

export default router;