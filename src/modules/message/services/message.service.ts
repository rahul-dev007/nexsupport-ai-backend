import {
  NotificationType,
} from "@prisma/client";

import AppError from "@/common/errors/AppError";

import { MessageRepository }
  from "../repositories/message.repository";

import { getIO }
  from "@/sockets/socket";

import {
  ConversationRepository,
} from "@/modules/conversation/repositories/conversation.repository";

import {
  NotificationService,
} from "@/modules/notification/services/notification.service";


// ==============================
// Send Message
// ==============================
const sendMessage = async (
  payload: any
) => {

  // Save Message
  const message =
    await MessageRepository.createMessage(
      payload
    );

  // =================================
  // Get Conversation Participants
  // =================================

  const participants =
    await ConversationRepository
      .getConversationParticipants(
        payload.conversationId
      );

  console.log(
    "Participants:",
    participants
  );

  // =================================
  // Exclude Sender
  // =================================

  const receiverIds =
    participants
      .map(
        (participant) =>
          participant.userId
      )
      .filter(
        (userId) =>
          userId !==
          payload.senderId
      );

  console.log(
    "Receiver IDs:",
    receiverIds
  );

  // No Receiver
  if (
    receiverIds.length === 0
  ) {

    console.log(
      "No receivers found"
    );

    return message;
  }

  // =================================
  // Socket Instance
  // =================================

  try {

    const io = getIO();

    // =================================
    // Emit Message + Notification
    // =================================

    for (const receiverId of receiverIds) {

      console.log(
        "Sending Socket To:",
        receiverId
      );

      // Realtime Message
      io.to(receiverId).emit(
        "new-message",
        message
      );

      try {

        // Create Notification
        const notification =
          await NotificationService
            .createNotification({

              userId:
                receiverId,

              title:
                "New Message",

              message:
                payload.text ||
                "You received a message",

              type:
                NotificationType.MESSAGE,

              conversationId:
                payload.conversationId,
            });

        // Realtime Notification
        io.to(receiverId).emit(
          "notification",
          notification
        );

        console.log(
          `Notification sent to ${receiverId}`
        );

      } catch (error) {

        console.error(
          "Notification error:",
          error
        );
      }
    }

  } catch (error) {

    console.error(
      "Socket error:",
      error
    );
  }

  return message;
};


// ==============================
// Get Conversation Messages
// ==============================
const getConversationMessages = async (
  conversationId: string,
  limit: number,
  cursor?: string
) => {

  return MessageRepository
    .getMessagesByConversation(
      conversationId,
      limit,
      cursor
    );
};


// ==============================
// Edit Message
// ==============================
const editMessage = async (
  messageId: string,
  payload: any
) => {

  const existingMessage =
    await MessageRepository.getMessageById(
      messageId
    );

  if (!existingMessage) {

    throw new AppError(
      404,
      "Message not found"
    );
  }

  return MessageRepository
    .updateMessage(
      messageId,
      payload
    );
};


// ==============================
// Delete Message
// ==============================
const deleteMessage = async (
  messageId: string
) => {

  const existingMessage =
    await MessageRepository.getMessageById(
      messageId
    );

  if (!existingMessage) {

    throw new AppError(
      404,
      "Message not found"
    );
  }

  return MessageRepository
    .softDeleteMessage(
      messageId
    );
};


// ==============================
// Seen Message
// ==============================
const seenMessage = async (
  messageId: string
) => {

  // Find Message
  const existingMessage =
    await MessageRepository.getMessageById(
      messageId
    );

  // Not Found
  if (!existingMessage) {

    throw new AppError(
      404,
      "Message not found"
    );
  }

  // Mark Seen
  const message =
    await MessageRepository
      .markMessageAsSeen(
        messageId
      );

  console.log(
    "SEEN MESSAGE:",
    message.id
  );

  console.log(
    "SENDER ID:",
    existingMessage.senderId
  );

  try {

    const io = getIO();

    // Send realtime seen status
    if (
      existingMessage.senderId
    ) {

      console.log(
        "EMITTING MESSAGE-SEEN..."
      );

      io.to(
        existingMessage.senderId
      ).emit(
        "message-seen",
        {
          messageId:
            message.id,

          conversationId:
            message.conversationId,

          seenAt:
            message.seenAt,
        }
      );

      console.log(
        "MESSAGE-SEEN EMITTED"
      );
    }

  } catch (error) {

    console.error(
      "Seen Socket Error:",
      error
    );
  }

  return message;
};



// ==============================
// Export Service
// ==============================
export const MessageService = {
  sendMessage,
  getConversationMessages,
  editMessage,
  deleteMessage,
  seenMessage,
};