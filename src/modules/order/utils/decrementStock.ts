import { Prisma } from "@prisma/client";


// ==============================
// Decrement Stock
// ==============================
export const decrementStock =
  async (
    tx: Prisma.TransactionClient,
    products: any[]
  ) => {

    for (const item of products) {

      await tx.productVariant.update({
        where: {
          id: item.variantId,
        },

        data: {
          stock: {
            decrement:
              item.quantity,
          },
        },
      });
    }
  };