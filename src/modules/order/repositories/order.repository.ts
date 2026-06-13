import { prisma } from "@/lib/prisma/prisma";

import { Prisma } from "@prisma/client";

import { getCursorPagination } from "@/common/pagination/cursorPagination";


// ==============================
// Order Include
// ==============================
const orderInclude = {

  user: {
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      role: true,
    },
  },

  items: {
    include: {

      variant: {

        select: {

          id: true,
          color: true,
          size: true,
          sku: true,
          price: true,

          product: {
            select: {
              id: true,
              title: true,
              slug: true,
              thumbnail: true,
              basePrice: true,
              category: true,
              brand: true,
            },
          },
        },
      },
    },
  },
};

// ==============================
// Create Order
// ==============================
const createOrder = async (
  payload: Prisma.OrderCreateInput
) => {

  return prisma.order.create({
    data: payload,

    include: orderInclude,
  });
};


// ==============================
// Get All Orders
// ==============================
const getAllOrders = async (
  query: Record<string, any>
) => {

  const {
    status,
    userId,
    limit = 20,
    cursor,
  } = query;

  return prisma.order.findMany({

    where: {

      ...(status && {
        status,
      }),

      ...(userId && {
        userId,
      }),
    },

    // Cursor pagination
    ...getCursorPagination({
      limit: Number(limit),
      cursor,
    }),

    // Latest order first
    orderBy: {
      createdAt: "desc",
    },

    include: orderInclude,
  });
};


// ==============================
// Find Order
// Reusable Finder
// ==============================
const findOrder = async (
  where: Prisma.OrderWhereInput
) => {

  return prisma.order.findFirst({
    where,

    include: orderInclude,
  });
};


// ==============================
// Update Order
// ==============================
const updateOrder = async (
  id: string,
  payload: Prisma.OrderUpdateInput
) => {

  return prisma.order.update({
    where: {
      id,
    },

    data: payload,

    include: orderInclude,
  });
};


// ==============================
// Delete Order
// ==============================
const deleteOrder = async (
  id: string
) => {

  return prisma.order.delete({
    where: {
      id,
    },
  });
};


// ==============================
// Export Repository
// ==============================
export const OrderRepository = {
  createOrder,
  getAllOrders,
  findOrder,
  updateOrder,
  deleteOrder,
};