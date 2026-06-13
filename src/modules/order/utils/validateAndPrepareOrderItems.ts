import { prisma } from "@/lib/prisma/prisma";
import AppError from "@/common/errors/AppError";

export const validateAndPrepareOrderItems =
  async (
    items: any[]
  ) => {

    let totalPrice = 0;

    const validatedProducts = [];

    for (const item of items) {

      const variant =
        await prisma.productVariant.findUnique({
          where: {
            id: item.variantId,
          },

          include: {
            product: true,
          },
        });

      if (!variant) {
        throw new AppError(
          404,
          "Variant not found"
        );
      }

      if (
        variant.stock <
        item.quantity
      ) {
        throw new AppError(
          400,
          `Insufficient stock for ${variant.product.title}`
        );
      }

      totalPrice +=
        variant.price *
        item.quantity;

      validatedProducts.push({

        variantId:
          variant.id,

        quantity:
          item.quantity,

        price:
          variant.price,
      });
    }

    return {
      validatedProducts,
      totalPrice,
    };
  };