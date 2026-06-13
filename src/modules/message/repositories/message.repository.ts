import { prisma } from "@/lib/prisma/prisma";

import {
  Prisma,
} from "@prisma/client";

import { getCursorPagination }
  from "@/common/pagination/cursorPagination";


// =====================================
// Create Message
// =====================================
const createMessage = async (
  payload: Prisma.MessageUncheckedCreateInput
) => {

  console.log(
    "MESSAGE PAYLOAD:",
    payload
  );

  try {

    return await prisma.message.create({

      data: payload,

      include: {

        sender: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },

        replyTo: true,
      },
    });

  } catch (error) {

    console.log(
      "PRISMA CREATE ERROR:",
      error
    );

    throw error;
  }
};


// =====================================
// Get Conversation Messages
// =====================================
const getMessagesByConversation = async (
  conversationId: string,
  limit: number,
  cursor?: string
) => {

  return prisma.message.findMany({

    where: {
      conversationId,
      isDeleted: false,
    },

    ...getCursorPagination({
      limit,
      cursor,
    }),

    orderBy: {
      createdAt: "desc",
    },

    include: {

      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },

      replyTo: true,
    },
  });
};


// =====================================
// Get Single Message
// =====================================
const getMessageById = async (
  id: string
) => {

  return prisma.message.findUnique({

    where: {
      id,
    },

    include: {

      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },

      replyTo: true,
    },
  });
};


// =====================================
// Update Message
// =====================================
const updateMessage = async (
  id: string,
  payload: Prisma.MessageUpdateInput
) => {

  return prisma.message.update({

    where: {
      id,
    },

    data: {
      ...payload,

      isEdited: true,
      editedAt: new Date(),
    },

    include: {

      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },

      replyTo: true,
    },
  });
};


// =====================================
// Soft Delete Message
// =====================================
const softDeleteMessage = async (
  id: string
) => {

  return prisma.message.update({

    where: {
      id,
    },

    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};


// =====================================
// Mark Message As Seen
// =====================================
const markMessageAsSeen = async (
  id: string
) => {

  return prisma.message.update({

    where: {
      id,
    },

    data: {
      isSeen: true,
      seenAt: new Date(),
    },
  });
};


// =====================================
// Export Repository
// =====================================
export const MessageRepository = {
  createMessage,
  getMessagesByConversation,
  getMessageById,
  updateMessage,
  softDeleteMessage,
  markMessageAsSeen,
};