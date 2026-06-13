import AppError from "@/common/errors/AppError";

import { NotificationRepository }
  from "../repositories/notification.repository";

// ==============================
// Get Notifications
// ==============================

const getNotifications = async (
  userId: string
) => {

  return NotificationRepository.findManyByUser(
    userId
  );
};

// ==============================
// Get Unread Count
// ==============================

const getUnreadCount = async (
  userId: string
) => {

  const count =
    await NotificationRepository.countUnread(
      userId
    );

  return {
    unread: count,
  };
};

// ==============================
// Mark Notification As Read
// ==============================

const markAsRead = async (
  id: string,
  userId: string
) => {

  const notification =
    await NotificationRepository.findNotification({
      id,
    });

  if (!notification) {
    throw new AppError(
      404,
      "Notification not found"
    );
  }

  if (
    notification.userId !== userId
  ) {
    throw new AppError(
      403,
      "Forbidden"
    );
  }

  return NotificationRepository.markAsRead(
    id
  );
};

// ==============================
// Mark All Notifications As Read
// ==============================

const markAllAsRead = async (
  userId: string
) => {

  await NotificationRepository.markAllAsRead(
    userId
  );

  return null;
};

// ==============================
// Create Notification
// ==============================

const createNotification = async (
  payload: {
    userId: string;

    title: string;

    message: string;

    type: any;

    orderId?: string;

    productId?: string;

    conversationId?: string;
  }
) => {

  return NotificationRepository.createNotification(
    payload
  );
};




const createTestNotification = async (
  userId: string
) => {

  return NotificationRepository.createNotification({
    userId,

    title: "Test Notification",

    message:
      "Notification module working",

    type: "SYSTEM",
  });
};
// ==============================
// Export Service
// ==============================

export const NotificationService = {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  createNotification,
  createTestNotification,
};