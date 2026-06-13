import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma/prisma";


// ==============================
// Create Variant
// ==============================
const createVariant = async (
  payload: Prisma.ProductVariantUncheckedCreateInput
) => {

  return prisma.productVariant.create({
    data: payload,

    include: {
      product: true,
    },
  });
};

// ==============================
// Get Single Variant
// ==============================
const getVariant = async (
  id: string
) => {

  return prisma.productVariant.findUnique({
    where: {
      id,
    },

    include: {
      product: true,
    },
  });
};


// ==============================
// Get Product Variants
// ==============================
const getProductVariants = async (
  productId: string
) => {

  return prisma.productVariant.findMany({
    where: {
      productId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};


// ==============================
// Update Variant
// ==============================
const updateVariant = async (
  id: string,
  payload: Prisma.ProductVariantUpdateInput
) => {

  console.log(
    "=== UPDATE VARIANT REPOSITORY ==="
  );

  console.log(
    "id =",
    id
  );

  console.log(
    "payload =",
    payload
  );

  return prisma.productVariant.update({
    where: {
      id,
    },

    data: payload,

    include: {
      product: true,
    },
  });
};

// ==============================
// Delete Variant
// ==============================
const deleteVariant = async (
  id: string
) => {

  return prisma.productVariant.delete({
    where: {
      id,
    },
  });
};


// ==============================
// Find Variant
// Reusable Query
// ==============================
const findVariant = async (
  where: Prisma.ProductVariantWhereInput
) => {

  return prisma.productVariant.findFirst({
    where,
  });
};
// ==============================
// Count Variants for a Product
// ==============================


const countVariants = async (
  productId: string
) => {

  return prisma.productVariant.count({
    where: {
      productId,
    },
  });
};


// ==============================
// Export Repository
// ==============================
export const VariantRepository = {
  createVariant,

  getVariant,

  getProductVariants,

  updateVariant,

  deleteVariant,

  findVariant,

  countVariants,
};