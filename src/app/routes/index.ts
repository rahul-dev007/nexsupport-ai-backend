import { Router } from "express";

import authRoutes from "@/modules/auth/routes/auth.route";

import userRoutes from "@/modules/user/routes/user.route";

import conversationRoutes from "@/modules/conversation/routes/conversation.route";

import { MessageRoutes } from "@/modules/message/routes/message.route";

import productRoutes from "@/modules/product/routes/product.route";

import orderRoutes from "@/modules/order/routes/order.route";

import variantRoutes from "@/modules/variant/routes/variant.route";

import analyticsRoutes from "@/modules/analytics/analytics.route";

import {
  NotificationRoutes,
} from "@/modules/notification/routes/notification.route";

const router = Router();


// All module routes
const moduleRoutes = [
  {
    path: "/auth",
    route: authRoutes,
  },

  {
    path: "/users",
    route: userRoutes,
  },

  {
    path: "/conversations",
    route: conversationRoutes,
  },

  {
    path: "/messages",
    route: MessageRoutes,
  },

  {
    path: "/products",
    route: productRoutes,
  },

  {
    path: "/orders",
    route: orderRoutes,
  },

  {
    path: "/variants",
    route: variantRoutes,
  },

  {
    path: "/analytics",
    route: analyticsRoutes,
  },

  {
    path: "/notifications",
    route: NotificationRoutes,
  },

];


// Dynamic route register
moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});


export default router;