import { Router } from "express";

import { auth } from "@/common/middlewares/auth";

import { getAllUsers, getMe } from "../controllers/user.controller";

const router = Router();

// Current user
router.get(
  "/me",
  auth,
  getMe
);

// All users
router.get(
  "/",
  auth,
  getAllUsers
);

export default router;