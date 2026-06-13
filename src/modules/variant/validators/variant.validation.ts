import { OrderStatus } from "@prisma/client/wasm";
import { z } from "zod";


// ==============================
// Create Variant Schema
// ==============================
const createVariantSchema = z.object({
  body: z.object({

    // Product id
    productId: z.string().cuid(),

    // Variant color
    color: z.string().optional(),

    // Variant size
    size: z.string().optional(),


    // Variant stock
    stock: z.coerce
      .number()
      .int()
      .min(0),

    // Variant price
    price: z.coerce
      .number()
      .min(0),

    // Variant image
    image: z.string().url().optional(),
  }),
});


// ==============================
// Update Variant Schema
// ==============================
const updateVariantSchema = z.object({

  params: z.object({
    id: z.string(),
  }),

  body: z.object({
    color: z.string().optional(),
    size: z.string().optional(),

    stock: z.coerce
      .number()
      .int()
      .min(0)
      .optional(),

    price: z.coerce
      .number()
      .min(0)
      .optional(),

    image: z.string()
      .url()
      .optional(),
  }),
});
// ==============================
// Export Validation
// ==============================
export const VariantValidation = {
  createVariantSchema,
  updateVariantSchema,
};