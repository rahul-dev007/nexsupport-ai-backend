import {
  Request,
  Response,
} from "express";

import { catchAsync } from "@/common/utils/catchAsync";

import { sendResponse } from "@/common/utils/sendResponse";

import { OrderService } from "../services/order.service";


// ==============================
// Create Order
// ==============================
const createOrder = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const result =
      await OrderService.createOrder({
        ...req.body,

        // Logged in user
        userId:
          req.user.userId,
          
      });
console.log(req.params);
console.log(req.body);

    sendResponse(res, {
      success: true,
      statusCode: 201,
      message:
        "Order created successfully",
      data: result,
    });
  }
);


// ==============================
// Get All Orders
// ==============================
const getAllOrders = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const result =
      await OrderService.getAllOrders(
        req.query
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Orders fetched successfully",
      data: result,
    });
  }
);


// ==============================
// Get Single Order
// ==============================
const getOrder = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const id =
      req.params.id as string;

    const result =
      await OrderService.getOrder(
        id
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Order fetched successfully",
      data: result,
    });
  }
);


// ==============================
// Update Order Status
// ==============================
const updateOrderStatus = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const id =
      req.params.id as string;

    const {
      status,
    } = req.body;

    const result =
      await OrderService.updateOrderStatus(
        id,
        status
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Order updated successfully",
      data: result,
    });
  }
);


// ==============================
// Delete Order
// ==============================
const deleteOrder = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const id =
      req.params.id as string;

    const result =
      await OrderService.deleteOrder(
        id
      );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message:
        "Order deleted successfully",
      data: result,
    });
  }
);


// ==============================
// Export Controller
// ==============================
export const OrderController = {
  createOrder,
  getAllOrders,
  getOrder,
  updateOrderStatus,
  deleteOrder,
};