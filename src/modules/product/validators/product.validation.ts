import { z } from "zod";


// ==============================
// Product Variant Schema
// ==============================
const productVariantSchema = z.object({

  // Variant color
  color: z.string().optional(),

  // Variant size
  size: z.string().optional(),

  // Variant SKU
  sku: z.string().optional(),

  // Variant stock
  stock: z.coerce
    .number()
    .min(0),

  // Variant custom price
  price: z.coerce
    .number()
    .min(0)
    .optional(),

  // Variant image
  image: z.string().optional(),
});


// ==============================
// Create Product Schema
// ==============================
const createProductSchema = z.object({
  body: z.object({

    // Product title
    title: z.string().min(1),

    // Product slug
    slug: z.string().optional(),

    // Product description
    description: z.string().min(1),

    // Base product price
    basePrice: z.coerce
      .number()
      .min(0),

    // Product thumbnail
    thumbnail: z.string().optional(),

    // Product category
    category: z.string().optional(),

    // Product brand
    brand: z.string().optional(),

    // Publish status
    isPublished: z.coerce
      .boolean()
      .optional(),

    // Vendor id
    vendorId: z.string().optional(),

    // Product variants
    variants: z
      .array(productVariantSchema)
      .min(1),
  }),
});


// ==============================
// Update Product Schema
// ==============================
const updateProductSchema = z.object({
  params: z.object({
    id: z.string(),
  }),

  body: z.object({
    // Product title
    title: z.string().optional(),

    // Product slug
    slug: z.string().optional(),

    // Product description
    description: z.string().optional(),

    // Base product price
    basePrice: z.coerce
      .number()
      .min(0)
      .optional(),

    // Product thumbnail
    thumbnail: z.string().optional(),

    // Product category
    category: z.string().optional(),

    // Product brand
    brand: z.string().optional(),

    // Publish status
    isPublished: z.coerce
      .boolean()
      .optional(),

    // Product variants
    variants: z
      .array(productVariantSchema)
      .optional(),
  }),
});

// ==============================
// Export Validation
// ==============================
export const ProductValidation = {
  createProductSchema,
  updateProductSchema,
};