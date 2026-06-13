import express from "express";

import { NotificationController }
  from "../controllers/notification.controller";

import { NotificationValidation }
  from "../validators/notification.validation";

import { validateRequest } from "@/common/middlewares/validateRequest";

import { auth } from "@/common/middlewares/auth";

import { getIO }
  from "@/sockets/socket";



const router = express.Router();

// ==============================
// Get Notifications
// ==============================

router.get(
  "/",
  auth,

  NotificationController.getNotifications
);

// ==============================
// Get Unread Count
// ==============================

router.get(
  "/unread-count",
  auth,

  NotificationController.getUnreadCount
);

// ==============================
// Mark As Read
// ==============================

router.patch(
  "/:id/read",

  auth,

  validateRequest(
    NotificationValidation.markAsReadSchema
  ),

  NotificationController.markAsRead
);

// ==============================
// Mark All As Read
// ==============================

router.patch(
  "/read-all",

  auth,
  NotificationController.markAllAsRead
);

router.post(
  "/test",

  auth,

  NotificationController.createTestNotification
);




router.get(
  "/socket-test",

  (req, res) => {

    const io = getIO();

    io.to("admin123").emit(
      "notification",

      {
        title:
          "Socket Working 🚀",
      }
    );

    res.status(200).json({
      success: true,
      message:
        "Socket event emitted",
    });
  }
);

export const NotificationRoutes =
  router;