import { prisma } from "@/lib/prisma/prisma";

import { productInclude } from "@/common/prisma/includes/product.include";

import {
  Prisma,
} from "@prisma/client";

import { getCursorPagination } from "@/common/pagination/cursorPagination";


// ==============================
// Create Product
// ==============================
const createProduct = async (
  payload: any
) => {

  const {
    variants,
    ...productData
  } = payload;

  return prisma.product.create({
    data: {

      ...productData,

      // Nested variant create
      variants: {
        create: variants || [],
      },
    },

    include: productInclude,
  });
};


// ==============================
// Get All Products
// ==============================
const getAllProducts = async (
  query: Record<string, any>
) => {

  const {
    searchTerm,
    category,
    minPrice,
    maxPrice,
    color,
    size,
    limit = 20,
    cursor,
  } = query;

  return prisma.product.findMany({

    where: {

      // Only published products
      isPublished: true,

      // Search
      ...(searchTerm && {
        OR: [
          {
            title: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },

          {
            description: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
        ],
      }),

      // Category filter
      ...(category && {
        category,
      }),

      // Price filter
      ...(minPrice || maxPrice
        ? {
            basePrice: {
              ...(minPrice && {
                gte: Number(minPrice),
              }),

              ...(maxPrice && {
                lte: Number(maxPrice),
              }),
            },
          }
        : {}),

      // Variant filters
      variants: {
        some: {

          ...(color && {
            color,
          }),

          ...(size && {
            size,
          }),
        },
      },
    },

    // Cursor Pagination
    ...getCursorPagination({
      limit: Number(limit),
      cursor,
    }),

    // Latest first
    orderBy: {
      createdAt: "desc",
    },

    include: productInclude,
  });
};


// ==============================
// Find Product
// Reusable Product Finder
// ==============================
const findProduct = async (
  where: Prisma.ProductWhereInput
) => {

  return prisma.product.findFirst({
    where,

    include: productInclude,
  });
};


// ==============================
// Update Product
// ==============================
const updateProduct = async (
  id: string,
  payload: Prisma.ProductUpdateInput
) => {

  return prisma.product.update({
    where: {
      id,
    },

    data: payload,

    include: productInclude,
  });
};


// ==============================
// Delete Product
// ==============================
const deleteProduct = async (
  id: string
) => {

  return prisma.product.delete({
    where: {
      id,
    },
  });
};


// ==============================
// Export Repository
// ==============================
export const ProductRepository = {
  createProduct,
  getAllProducts,
  findProduct,
  updateProduct,
  deleteProduct,
};