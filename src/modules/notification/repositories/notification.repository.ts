import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma/prisma";

// ==============================
// Create Notification
// ==============================

const createNotification = (
  payload: Prisma.NotificationUncheckedCreateInput
) => {

  return prisma.notification.create({
    data: payload,
  });
};
// ==============================
// Get User Notifications
// ==============================

const findManyByUser = (
  userId: string
) => {

  return prisma.notification.findMany({

    where: {
      userId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};

// ==============================
// Count Unread Notifications
// ==============================

const countUnread = (
  userId: string
) => {

  return prisma.notification.count({

    where: {
      userId,

      isRead: false,
    },
  });
};

// ==============================
// Find Notification
// ==============================

const findNotification = (
  where: Prisma.NotificationWhereUniqueInput
) => {

  return prisma.notification.findUnique({
    where,
  });
};

// ==============================
// Mark As Read
// ==============================

const markAsRead = (
  id: string
) => {

  return prisma.notification.update({

    where: {
      id,
    },

    data: {
      isRead: true,
    },
  });
};

// ==============================
// Mark All As Read
// ==============================

const markAllAsRead = (
  userId: string
) => {

  return prisma.notification.updateMany({

    where: {
      userId,

      isRead: false,
    },

    data: {
      isRead: true,
    },
  });
};

// ==============================
// Export Repository
// ==============================

export const NotificationRepository = {
  createNotification,
  findManyByUser,
  countUnread,
  findNotification,
  markAsRead,
  markAllAsRead,
};