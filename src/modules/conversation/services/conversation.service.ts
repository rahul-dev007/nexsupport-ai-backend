import { prisma } from "@/lib/prisma/prisma";

import AppError from "@/common/errors/AppError";

import {
  createConversation,
  createParticipants,
  findExistingConversation,
  getUserConversations,
  
} from "../repositories/conversation.repository";

// Create direct conversation
export const createConversationService =
  async (
    currentUserId: string,
    participantId: string
  ) => {
    // Prevent self conversation
    if (
      currentUserId === participantId
    ) {
      throw new AppError(
        400,
        "You cannot chat with yourself"
      );
    }

    // Check existing conversation
    const existingConversation =
      await findExistingConversation(
        currentUserId,
        participantId
      );

    // Return existing conversation
    if (existingConversation) {
      return existingConversation;
    }

    // Create conversation transaction
    const conversation =
      await prisma.$transaction(
        async (tx) => {
          // Create conversation
          const newConversation =
            await tx.conversation.create({
              data: {},
            });

          // Create participants
          await tx.conversationParticipant.createMany({
            data: [
              {
                userId:
                  currentUserId,

                conversationId:
                  newConversation.id,
              },

              {
                userId:
                  participantId,

                conversationId:
                  newConversation.id,
              },
            ],
          });

          return newConversation;
        }
      );

    return conversation;
  };

  // Get all conversations
export const getConversationsService =
  async (userId: string) => {
    return getUserConversations(
      userId
    );
  };