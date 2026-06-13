import { Router } from "express";

import {
  refreshToken,
  loginUser,
  registerUser,
  logoutUserController,
} from "../controllers/auth.controller";

import {
  authRateLimit,
} from "@/common/middlewares/rateLimit";

import { checkBan }
  from "@/common/middlewares/checkBan";

const router = Router();

/*
|--------------------------------------------------------------------------
| Register
|--------------------------------------------------------------------------
*/

router.post(
  "/register",

  checkBan,

  authRateLimit,

  registerUser
);

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

router.post(
  "/login",

  checkBan,

  authRateLimit,

  loginUser
);

/*
|--------------------------------------------------------------------------
| Refresh Token
|--------------------------------------------------------------------------
*/

router.post(
  "/refresh-token",

  checkBan,

  authRateLimit,

  refreshToken
);

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

router.post(
  "/logout",

  logoutUserController
);

export default router;