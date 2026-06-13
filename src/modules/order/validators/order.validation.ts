import { z } from "zod";

import { OrderStatus } from "@prisma/client";


// ==============================
// Create Order Schema
// ==============================
const createOrderSchema = z.object({

  body: z.object({

    shippingAddress:
      z.string()
        .min(
          5,
          "Shipping address is too short"
        ),

    items: z.array(
      z.object({
        variantId: z.string().min(
          1,
          "Variant ID is required"
        ),

        quantity: z.number().min(
          1,
          "Quantity must be at least 1"
        ),
      })
    )
      .min(
        1,
        "At least one item is required"
      ),
  }),
});


// ==============================
// Update Order Status Schema
// ==============================
const updateOrderStatusSchema =
  z.object({

    params: z.object({
      id: z.string(),
    }),

    body: z.object({
      status: z.nativeEnum(OrderStatus),
    }),
  });


// ==============================
// Export Validation
// ==============================
export const OrderValidation = {
  createOrderSchema,
  updateOrderStatusSchema,
};