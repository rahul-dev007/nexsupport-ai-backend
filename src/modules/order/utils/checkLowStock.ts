import { prisma } from "@/lib/prisma/prisma";

import { Role } from "@prisma/client";

import { AnalyticsService }
  from "@/modules/analytics/analytics.service";

import { NotificationService }
  from "@/modules/notification/services/notification.service";

import { getIO }
  from "@/sockets/socket";

export const checkLowStock =
  async (
    variantIds: string[]
  ) => {

    const lowStockVariants =
      await prisma.productVariant.findMany({

        where: {
          id: {
            in: variantIds,
          },

          stock: {
            lte: 5,
          },
        },

        include: {
          product: true,
        },
      });

    if (
      lowStockVariants.length === 0
    ) {
      return;
    }

    // Email Alert
    await AnalyticsService.sendLowStockAlert();

    // Admin Notifications
    const admins =
      await prisma.user.findMany({
        where: {
          role: Role.ADMIN,
        },

        select: {
          id: true,
        },
      });

   const io = getIO();

for (const variant of lowStockVariants) {

  for (const admin of admins) {

    try {

      const notification =
        await NotificationService.createNotification({
          userId: admin.id,
          title: "Low Stock Alert",
          message:
            `${variant.product.title} stock is ${variant.stock}`,
          type: "LOW_STOCK",
          productId: variant.productId,
        });

      io.to(admin.id).emit(
        "notification",
        notification
      );

    } catch (error) {

      console.error(
        "Low stock notification error:",
        error
      );
    }
  }
}
  };