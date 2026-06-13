import { prisma } from "@/lib/prisma/prisma";

// Find existing direct conversation
export const findExistingConversation =
  async (
    currentUserId: string,
    participantId: string
  ) => {
    return prisma.conversation.findFirst({
      where: {
        participants: {
          every: {
            userId: {
              in: [
                currentUserId,
                participantId,
              ],
            },
          },
        },
      },

      include: {
        participants: true,
      },
    });
  };

// Create conversation
export const createConversation =
  async () => {
    return prisma.conversation.create({
      data: {},
    });
  };

// Create participants
export const createParticipants =
  async (
    conversationId: string,
    userIds: string[]
  ) => {
    return prisma.conversationParticipant.createMany({
      data: userIds.map((userId) => ({
        userId,
        conversationId,
      })),
    });
  };

  // Get user conversations
export const getUserConversations =
  async (userId: string) => {
    return prisma.conversation.findMany({
      where: {
        participants: {
          some: {
            userId,
          },
        },
      },

      include: {
        participants: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
                isOnline: true,
              },
            },
          },
        },
      },

      orderBy: {
        updatedAt: "desc",
      },
    });
  };

// Get conversation participants

export const getConversationParticipants =
  async (
    conversationId: string
  ) => {

    return prisma.conversationParticipant.findMany({

      where: {
        conversationId,
      },

      select: {
        userId: true,
      },
    });
  };


  export const ConversationRepository = {
  findExistingConversation,
  createConversation,
  createParticipants,
  getUserConversations,
  getConversationParticipants,
};