// Import Server class from socket.io to create a WebSocket server
import { Server } from "socket.io";
import http from "http";
import jwt from "jsonwebtoken";
import ChatRoom from "./model/Chat.js";
import Message from "./model/Message.js";

let io: Server;

export const initSocket = (server: http.Server) => {

  io = new Server(server, {
    cors: {
      origin: "*", // ⚠️ Restrict in production
    },
  });

  // 🔐 Socket Authentication Middleware
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Unauthorized"));

      const decoded = jwt.verify(token, process.env.JWT_SEC!) as any;
      if (!decoded || !decoded.user) {
        return next(new Error("Unauthorized"));
      }

      socket.data.user = decoded.user;
      next();
    } catch (error) {
      console.log("❌ Socket auth failed:", error);
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.data.user;
    if (!user) {
      socket.disconnect();
      return;
    }

    const userId = user._id;
    console.log("Authenticated user connected:", user);

    // =====================================================
    // JOIN ORDER CHAT
    // =====================================================
    socket.on("join_order_chat", async ({ orderId }) => {
      try {
        const room = await ChatRoom.findOne({ orderId });
        if (!room) return socket.emit("error", "Chat room not found");

        const isCustomer = room.userId.toString() === userId;
        const isRider = room.riderUserId.toString() === userId;

        if (!isCustomer && !isRider) {
          return socket.emit("error", "Unauthorized");
        }

        if (room.status === "closed") {
          return socket.emit("error", "Chat closed");
        }

        socket.join(`order:${orderId}`);
        console.log(`User ${userId} joined order:${orderId}`);

        // Send previous messages when joining
        const messages = await Message.find({
          chatRoomId: room._id,
        }).sort({ createdAt: 1 });

        socket.emit("previous_messages", messages);

      } catch (err) {
        console.log(err);
      }
    });

    // =====================================================
    // SEND MESSAGE
    // =====================================================
    socket.on("send_order_message", async ({ orderId, text }) => {
      try {
        const room = await ChatRoom.findOne({ orderId });

        if (!room || room.status === "closed") {
          return socket.emit("error", "Chat unavailable");
        }

        const isCustomer = room.userId.toString() === userId;
        const isRider = room.riderUserId.toString() === userId;

        if (!isCustomer && !isRider) {
          return socket.emit("error", "Unauthorized");
        }

        // 🔥 Always take senderId from authenticated socket
        const newMessage = await Message.create({
          chatRoomId: room._id,
          text,
          senderId: userId,
        });

        console.log("Message saved:", newMessage);

        // Emit to everyone in order room
        io.to(`order:${orderId}`).emit("receive_order_message", newMessage);

      } catch (err) {
        console.log(err);
      }
    });

    // =====================================================
    // PRIVATE ROOMS
    // =====================================================
    socket.join(`user:${userId}`);

    if (user.restaurantId) {
      socket.join(`restaurant:${user.restaurantId}`);
    }

    console.log(`User connected: ${userId}`);
    console.log("Socket rooms:", [...socket.rooms]);

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${userId}`);
    });
  });

  return io;
};

// Safe getter
export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};