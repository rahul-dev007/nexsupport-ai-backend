import express from "express";

import { auth } from "@/common/middlewares/auth";

import { requireRole } from "@/common/middlewares/requireRole";

import { validateRequest } from "@/common/middlewares/validateRequest";

import { checkBan } from "@/common/middlewares/checkBan";

import {
  orderRateLimit,
} from "@/common/middlewares/rateLimit";

import { OrderController }
  from "../controllers/order.controller";

import { OrderValidation }
  from "../validators/order.validation";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Create Order
|--------------------------------------------------------------------------
*/

router.post(
  "/",

  auth,

  checkBan,

  orderRateLimit,

  validateRequest(
    OrderValidation.createOrderSchema
  ),

  OrderController.createOrder
);

/*
|--------------------------------------------------------------------------
| Get All Orders
|--------------------------------------------------------------------------
*/

router.get(
  "/",

  auth,

  checkBan,

  orderRateLimit,

  requireRole(
    "ADMIN",
    "SUPPORT"
  ),

  OrderController.getAllOrders
);

/*
|--------------------------------------------------------------------------
| Get Single Order
|--------------------------------------------------------------------------
*/

router.get(
  "/:id",

  auth,

  checkBan,

  orderRateLimit,

  OrderController.getOrder
);

/*
|--------------------------------------------------------------------------
| Update Order Status for a Specific Order for Admin and Support Roles
|--------------------------------------------------------------------------
*/

router.patch(
  "/:id/status",

  auth,

  checkBan,

  orderRateLimit,

  requireRole(
    "ADMIN",
    "SUPPORT"
  ),

  validateRequest(
    OrderValidation.updateOrderStatusSchema
  ),

  OrderController.updateOrderStatus
);

/*
|--------------------------------------------------------------------------
| Delete Order for a Specific Order for Admin Role
|--------------------------------------------------------------------------
*/

router.delete(
  "/:id",

  auth,

  checkBan,

  requireRole(
    "ADMIN"
  ),

  OrderController.deleteOrder
);

/*
|--------------------------------------------------------------------------
| Export Routes
|--------------------------------------------------------------------------
*/

export default router;