import { Server }
  from "socket.io";

import {
  registerSocketHandlers,
} from "./socket.handlers";

// Socket Instance
let io: Server;


// ==============================
// Initialize Socket Server
// ==============================
export const initSocket =
  (server: any) => {

    io = new Server(server, {

      cors: {
        origin: "*",
      },
    });

    io.on(

      "connection",

      (socket) => {

        registerSocketHandlers(
          io,
          socket
        );
      }
    );

    return io;
  };


// ==============================
// Get Socket Instance
// ==============================
export const getIO =
  () => io;