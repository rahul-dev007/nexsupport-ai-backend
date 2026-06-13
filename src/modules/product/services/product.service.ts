import {
  Prisma,
} from "@prisma/client";

import slugify from "slugify";

import AppError from "@/common/errors/AppError";

import { ProductRepository }
  from "../repositories/product.repository";

import { generateSku }
  from "@/modules/variant/helpers/generateSku";


// ==============================
// Create Product
// ==============================
const createProduct = async (
  payload: any
) => {

  // Auto generate slug
  const slug = slugify(
    payload.title,
    {
      lower: true,
      strict: true,
    }
  );

  /*
  |--------------------------------------------------------------------------
  | Auto Generate SKU For Variants
  |--------------------------------------------------------------------------
  */

  if (
    payload.variants &&
    Array.isArray(payload.variants)
  ) {

    payload.variants =
      payload.variants.map(
        (
          variant: any,
          index: number
        ) => ({

          ...variant,

          sku: generateSku(
            variant.color,
            variant.size
          ),
        })
      );
  }

  // Create product
  const product =
    await ProductRepository.createProduct({
      ...payload,
      slug,
    });

  return product;
};


// ==============================
// Get All Products
// ==============================
const getAllProducts = async (
  query: Record<string, any>
) => {

  const products =
    await ProductRepository.getAllProducts(
      query
    );

  return products;
};


// ==============================
// Get Product
// slug OR id
// ==============================
const getProduct = async (
  identifier: string
) => {

  const product =
    await ProductRepository.findProduct({
      OR: [
        {
          id: identifier,
        },

        {
          slug: identifier,
        },
      ],
    });

  // Product not found
  if (!product) {
    throw new AppError(
      404,
      "Product not found"
    );
  }

  return product;
};


// ==============================
// Update Product
// ==============================
const updateProduct = async (
  id: string,
  payload: Prisma.ProductUpdateInput
) => {

  // Check existing product
  const existingProduct =
    await ProductRepository.findProduct({
      id,
    });

  // Product not found
  if (!existingProduct) {
    throw new AppError(
      404,
      "Product not found"
    );
  }

  // Auto update slug safely
  if (
    payload.title &&
    typeof payload.title === "string"
  ) {

    payload.slug = slugify(
      payload.title,
      {
        lower: true,
        strict: true,
      }
    );
  }

  // Update product
  const updatedProduct =
    await ProductRepository.updateProduct(
      id,
      payload
    );

  return updatedProduct;
};


// ==============================
// Delete Product
// ==============================
const deleteProduct = async (
  id: string
) => {

  // Check existing product
  const existingProduct =
    await ProductRepository.findProduct({
      id,
    });

  // Product not found
  if (!existingProduct) {
    throw new AppError(
      404,
      "Product not found"
    );
  }

  // Delete product
  const deletedProduct =
    await ProductRepository.deleteProduct(
      id
    );

  return deletedProduct;
};


// ==============================
// Export Service
// ==============================
export const ProductService = {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};