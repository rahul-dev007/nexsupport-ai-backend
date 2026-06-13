import {
  OrderStatus,
} from "@prisma/client";

import AppError from "@/common/errors/AppError";

import { prisma } from "@/lib/prisma/prisma";

import { OrderRepository } from "../repositories/order.repository";

import { validateAndPrepareOrderItems }
  from "../utils/validateAndPrepareOrderItems";

import { safeUserSelect }
  from "@/common/prisma/selects/user.select";

import { decrementStock }
  from "../utils/decrementStock";

import { safeProductSelect }
  from "@/common/prisma/selects/product.select";
  
import { checkLowStock }
  from "../utils/checkLowStock";

  import { NotificationService }
  from "@/modules/notification/services/notification.service";

import { Role }
  from "@prisma/client";

import { getIO }
  from "@/sockets/socket";



// ==============================
// Create Order
// ==============================
const createOrder = async (
  payload: any
) => {

  const {
    userId,
    items,
    shippingAddress,
  } = payload;

  // Validate
  const {
    validatedProducts,
    totalPrice,
  } =
    await validateAndPrepareOrderItems(
      items
    );

  // Transaction
  const order =
    await prisma.$transaction(

      async (tx) => {

        // Decrease stock
        await decrementStock(
          tx,
          validatedProducts
        );

        // Create order
        return tx.order.create({

          data: {

            user: {
              connect: {
                id: userId,
              },
            },

            shippingAddress,

            totalPrice,

            items: {
              create:
                validatedProducts.map(
                  (item) => ({
                    variant: {
                      connect: {
                        id: item.variantId,
                      },
                    },

                    quantity:
                      item.quantity,

                    price:
                      item.price,
                  })
                ),
            },
          },

          include: {
            user: {
              select:
                safeUserSelect,
            },

            items: {
              include: {
                variant: {
                  include: {
                    product: {
                      select:
                        safeProductSelect,
                    },
                  },
                },
              },
            },
          },
        });
      },

      {
        timeout: 15000,
      }
    );

    // ==============================
// Order Notification
// ==============================

const admin =
  await prisma.user.findFirst({
    where: {
      role: Role.ADMIN,
    },

    select: {
      id: true,
    },
  });

if (admin) {

  try {

    const notification =
      await NotificationService.createNotification({

        userId: admin.id,

        title: "New Order",

        message:
          `New order #${order.id} created`,

        type: "ORDER",

        orderId: order.id,
      });

    const io = getIO();

    io.to(admin.id).emit(
      "notification",
      notification
    );

  } catch (error) {

    console.error(
      "Order notification error:",
      error
    );
  }
}
  // ==============================
  // Low Stock Check
  // ==============================

  await checkLowStock(
    validatedProducts.map(
      (item) =>
        item.variantId
    )
  );

  return order;
};

// ==============================
// Get All Orders
// ==============================
const getAllOrders = async (
  query: Record<string, any>
) => {

  const orders =
    await OrderRepository.getAllOrders(
      query
    );

  return orders;
};


// ==============================
// Get Order
// ==============================
const getOrder = async (
  id: string
) => {

  const order =
    await OrderRepository.findOrder({
      id,
    });

  if (!order) {
    throw new AppError(
      404,
      "Order not found"
    );
  }

  return order;
};


// ==============================
// Update Order Status
// ==============================
const updateOrderStatus = async (
  id: string,
  status: OrderStatus
) => {

  // Find order
  const existingOrder =
    await OrderRepository.findOrder({
      id,
    });

  if (!existingOrder) {
    throw new AppError(
      404,
      "Order not found"
    );
  }

  // Update order
  const updatedOrder =
    await OrderRepository.updateOrder(
      id,
      {
        status,

      

        ...(status ===
          "DELIVERED" && {
          deliveredAt:
            new Date(),
        }),
      }
    );

  return updatedOrder;
};


// ==============================
// Delete Order
// ==============================
const deleteOrder = async (
  id: string
) => {

  const existingOrder =
    await OrderRepository.findOrder({
      id,
    });

  if (!existingOrder) {
    throw new AppError(
      404,
      "Order not found"
    );
  }

  return OrderRepository.deleteOrder(
    id
  );
};


// ==============================
// Export Service
// ==============================
export const OrderService = {
  createOrder,
  getAllOrders,
  getOrder,
  updateOrderStatus,
  deleteOrder,
};