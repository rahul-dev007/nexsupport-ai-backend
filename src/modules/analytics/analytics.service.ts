import { OrderStatus } from "@prisma/client";

import { startOfDay } from "date-fns";

import { toZonedTime } from "date-fns-tz";

import { prisma } from "@/lib/prisma/prisma";

import {
    generateDailyReportHtml,
} from "@/services/email/templates/dailyReport.template";

import { EmailService }
    from "@/services/email/email.service";

import {
    generateLowStockAlertHtml,
} from "@/services/email/templates/lowStockAlert.template";



// ==============================
// Get Dashboard Summary
// ==============================

const getSummary = async () => {

    const dhakaNow =
        toZonedTime(
            new Date(),
            "Asia/Dhaka"
        );

    const startToday =
        startOfDay(
            dhakaNow
        );

    const [
        totalUsers,
        totalProducts,
        lowStockProducts,

        totalOrders,
        pendingOrders,
        confirmedOrders,
        processingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,

        totalRevenue,
        todayRevenue,
    ] = await Promise.all([

        // Users
        prisma.user.count(),

        // Products
        prisma.product.count(),

        // Low Stock Variants
        prisma.productVariant.count({
            where: {
                stock: {
                    lte: 5,
                },
            },
        }),

        // Orders
        prisma.order.count(),

        prisma.order.count({
            where: {
                status: OrderStatus.PENDING,
            },
        }),

        prisma.order.count({
            where: {
                status: OrderStatus.CONFIRMED,
            },
        }),

        prisma.order.count({
            where: {
                status: OrderStatus.PROCESSING,
            },
        }),

        prisma.order.count({
            where: {
                status: OrderStatus.SHIPPED,
            },
        }),

        prisma.order.count({
            where: {
                status: OrderStatus.DELIVERED,
            },
        }),

        prisma.order.count({
            where: {
                status: OrderStatus.CANCELLED,
            },
        }),

        // Total Revenue
        prisma.order.aggregate({
            _sum: {
                totalPrice: true,
            },

            where: {
                status: OrderStatus.DELIVERED,
            },
        }),

        // Today Revenue
        prisma.order.aggregate({
            _sum: {
                totalPrice: true,
            },

            where: {
                status: OrderStatus.DELIVERED,

                deliveredAt: {
                    gte: startToday,
                },
            },
        }),
    ]);

    return {
        users: {
            total: totalUsers,
        },

        products: {
            total: totalProducts,
            lowStock: lowStockProducts,
        },

        orders: {
            total: totalOrders,
            pending: pendingOrders,
            confirmed: confirmedOrders,
            processing: processingOrders,
            shipped: shippedOrders,
            delivered: deliveredOrders,
            cancelled: cancelledOrders,
        },

        revenue: {
            total:
                totalRevenue._sum.totalPrice || 0,

            today:
                todayRevenue._sum.totalPrice || 0,
        },
    };
};

// ==============================
// Top Selling Products
// ==============================

const getTopProducts = async () => {
    const topProducts =
        await prisma.orderItem.groupBy({
            by: ["variantId"],

            _sum: {
                quantity: true,
            },

            orderBy: {
                _sum: {
                    quantity: "desc",
                },
            },

            take: 10,
        });

    const result = await Promise.all(
        topProducts.map(async (item) => {
            const variant =
                await prisma.productVariant.findUnique({
                    where: {
                        id: item.variantId,
                    },

                    include: {
                        product: true,
                    },
                });

            return {
                variantId: item.variantId,

                sold:
                    item._sum.quantity || 0,

                product: {
                    id:
                        variant?.product.id,

                    title:
                        variant?.product.title,

                    slug:
                        variant?.product.slug,

                    thumbnail:
                        variant?.product.thumbnail,
                },

                variant: {
                    color:
                        variant?.color,

                    size:
                        variant?.size,
                },
            };
        })
    );

    return result;
};

// ==============================
// Send Daily Report
// ==============================

const sendDailyReport = async () => {

    const summary =
        await getSummary();

    const topProducts =
        await getTopProducts();

    const html =
        generateDailyReportHtml(
            summary,
            topProducts
        );

    return EmailService.sendEmail({
        to:
            process.env.ADMIN_REPORT_EMAIL ||
            "rahul2026b@gmail.com",

        subject:
            `NexSupport Daily Report - ${new Date()
                .toISOString()
                .split("T")[0]
            }`,

        html,
    });
};

// ==============================
// Send Low Stock Alert
// ==============================

const sendLowStockAlert =
  async () => {

    const lowStockProducts =
      await prisma.productVariant.findMany({
        where: {
          stock: {
            lte: 5,
          },
        },

        include: {
          product: true,
        },
      });

    if (
      lowStockProducts.length === 0
    ) {
      return null;
    }

    const html =
      generateLowStockAlertHtml(
        lowStockProducts
      );

    return EmailService.sendEmail({
      to:
        process.env.ADMIN_REPORT_EMAIL ||
        "rahul2026b@gmail.com",

      subject:
        "⚠️ Low Stock Alert",

      html,
    });
  };



export const AnalyticsService = {
    getSummary,
    getTopProducts,
    sendDailyReport,
    sendLowStockAlert,
};