import {
    Request,
    Response,
} from "express";

import { catchAsync }
    from "@/common/utils/catchAsync";

import { sendResponse }
    from "@/common/utils/sendResponse";

import { NotificationService }
    from "../services/notification.service";

// ==============================
// Get Notifications
// ==============================

const getNotifications =
    catchAsync(
        async (
            req: Request,
            res: Response
        ) => {

            const result =
                await NotificationService.getNotifications(
                    req.user.userId
                );

            sendResponse(res, {
                success: true,
                statusCode: 200,
                message:
                    "Notifications fetched successfully",
                data: result,
            });
        }
    );

// ==============================
// Get Unread Count
// ==============================

const getUnreadCount =
    catchAsync(
        async (
            req: Request,
            res: Response
        ) => {

            const result =
                await NotificationService.getUnreadCount(
                    req.user.userId
                );

            sendResponse(res, {
                success: true,
                statusCode: 200,
                message:
                    "Unread count fetched successfully",
                data: result,
            });
        }
    );

// ==============================
// Mark As Read
// ==============================

const markAsRead =
    catchAsync(
        async (
            req: Request,
            res: Response
        ) => {

            const id =
                req.params.id as string;

            const result =
                await NotificationService.markAsRead(
                    id,
                    req.user.userId
                );

            sendResponse(res, {
                success: true,
                statusCode: 200,
                message:
                    "Notification marked as read",
                data: result,
            });
        }
    );

// ==============================
// Mark All As Read
// ==============================

const markAllAsRead =
    catchAsync(
        async (
            req: Request,
            res: Response
        ) => {

            const result =
                await NotificationService.markAllAsRead(
                    req.user.userId
                );

            sendResponse(res, {
                success: true,
                statusCode: 200,
                message:
                    "All notifications marked as read",
                data: result,
            });
        }
    );




    const createTestNotification =
  catchAsync(
    async (req, res) => {

      const result =
        await NotificationService.createTestNotification(
          req.user.userId
        );

      sendResponse(res, {
        success: true,
        statusCode: 201,
        message:
          "Notification created successfully",
        data: result,
      });
    }
  );
// ==============================
// Export Controller
// ==============================

export const NotificationController = {
    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    createTestNotification,
};