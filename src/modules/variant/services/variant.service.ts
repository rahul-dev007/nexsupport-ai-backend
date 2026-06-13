import { ProductVariant } from "@prisma/client";

import AppError from "@/common/errors/AppError";

import { ProductRepository }
  from "@/modules/product/repositories/product.repository";

import { VariantRepository }
  from "../repositories/variant.repository";

import { generateSku }
  from "../helpers/generateSku";


// ==============================
// Create Variant
// ==============================
const createVariant = async (
  payload: ProductVariant,
  userId: string
) => {

  /*
  |--------------------------------------------------------------------------
  | Check product exists
  |--------------------------------------------------------------------------
  */

  const product =
    await ProductRepository.findProduct({
      id: payload.productId,
    });

  if (!product) {
    throw new AppError(
      404,
      "Product not found."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Vendor ownership check
  |--------------------------------------------------------------------------
  */

  if (
    product.vendorId &&
    product.vendorId !== userId
  ) {
    throw new AppError(
      403,
      "Unauthorized product access."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Stock validation
  |--------------------------------------------------------------------------
  */

  if (payload.stock < 0) {
    throw new AppError(
      400,
      "Stock cannot be negative."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Auto Generate SKU
  |--------------------------------------------------------------------------
  */

  const variantCount =
    await VariantRepository.countVariants(
      payload.productId
    );

  payload.sku = generateSku(
    payload.color || undefined,
    payload.size || undefined
  );

  /*
  |--------------------------------------------------------------------------
  | Create variant
  |--------------------------------------------------------------------------
  */

  const variant =
    await VariantRepository.createVariant(
      payload
    );

  return variant;
};


// ==============================
// Get Product Variants
// ==============================
const getProductVariants = async (
  productId: string
) => {

  return VariantRepository
    .getProductVariants(productId);
};


// ==============================
// Update Variant
// ==============================
const updateVariant = async (
  id: string,
  payload: Partial<ProductVariant>,
  userId: string
) => {

  /*
  |--------------------------------------------------------------------------
  | Check Variant Exists
  |--------------------------------------------------------------------------
  */

  const existingVariant =
    await VariantRepository.getVariant(id);

  if (!existingVariant) {
    throw new AppError(
      404,
      "Variant not found."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Vendor Ownership Check
  |--------------------------------------------------------------------------
  */

  if (
    existingVariant.product.vendorId &&
    existingVariant.product.vendorId !== userId
  ) {
    throw new AppError(
      403,
      "Unauthorized variant access."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Update Variant
  |--------------------------------------------------------------------------
  */

  const updatedVariant =
    await VariantRepository.updateVariant(
      id,
      payload
    );

  return updatedVariant;
};


// ==============================
// Delete Variant
// ==============================
const deleteVariant = async (
  id: string,
  userId: string
) => {

  /*
  |--------------------------------------------------------------------------
  | Check variant exists
  |--------------------------------------------------------------------------
  */

  const existingVariant =
    await VariantRepository.getVariant(id);

  if (!existingVariant) {
    throw new AppError(
      404,
      "Variant not found."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Vendor ownership check
  |--------------------------------------------------------------------------
  */

  if (
    existingVariant.product.vendorId &&
    existingVariant.product.vendorId !== userId
  ) {
    throw new AppError(
      403,
      "Unauthorized variant access."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Delete variant
  |--------------------------------------------------------------------------
  */

  const deletedVariant =
    await VariantRepository.deleteVariant(id);

  return deletedVariant;
};


// ==============================
// Export Service
// ==============================
export const VariantService = {
  createVariant,

  getProductVariants,

  updateVariant,

  deleteVariant,
};