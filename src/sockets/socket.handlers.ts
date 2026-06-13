import {
  Server,
  Socket,
} from "socket.io";

import {
  UserService,
} from "@/modules/user/services/user.service";


// ==============================
// Store socketId -> userId
// ==============================
const connectedUsers =
  new Map<string, string>();


export const registerSocketHandlers =
  (
    io: Server,
    socket: Socket
  ) => {

    console.log(
      "Socket Connected:",
      socket.id
    );

    // ==============================
    // User Join Room
    // ==============================
    socket.on(

      "join-user",

      async (
        userId: string
      ) => {

        socket.join(
          userId
        );

        connectedUsers.set(
          socket.id,
          userId
        );

        // Update online status
        await UserService
          .updateOnlineStatus(
            userId,
            true
          );

        // Notify all clients
        io.emit(
          "user-online",
          {
            userId,
          }
        );

        console.log(
          `User joined room: ${userId}`
        );
      }
    );


    // ==============================
    // Join Conversation Room
    // ==============================
    socket.on(

      "join-conversation",

      (
        conversationId: string
      ) => {

        socket.join(
          conversationId
        );

        console.log(
          `Joined Conversation: ${conversationId}`
        );
      }
    );


    // ==============================
    // Typing Indicator
    // ==============================
    socket.on(

      "typing",

      (
        data: {
          conversationId: string;
          userId: string;
        }
      ) => {

        socket
          .to(
            data.conversationId
          )
          .emit(
            "typing",
            {
              userId:
                data.userId,
            }
          );
      }
    );


    // ==============================
    // Stop Typing Indicator
    // ==============================
    socket.on(

      "stop-typing",

      (
        data: {
          conversationId: string;
          userId: string;
        }
      ) => {

        socket
          .to(
            data.conversationId
          )
          .emit(
            "stop-typing",
            {
              userId:
                data.userId,
            }
          );
      }
    );


    // ==============================
    // Disconnect
    // ==============================
    socket.on(

      "disconnect",

      async () => {

        const userId =
          connectedUsers.get(
            socket.id
          );

        if (userId) {

          await UserService
            .updateOnlineStatus(
              userId,
              false
            );

          io.emit(
            "user-offline",
            {
              userId,
            }
          );

          connectedUsers.delete(
            socket.id
          );
        }

        console.log(
          "Socket Disconnected:",
          socket.id
        );
      }
    );
  };