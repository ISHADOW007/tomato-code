// controllers/chat.controller.ts

import { AuthenticatedRequest } from "../middlewares/isAuth.js";
import TryCatch from "../middlewares/trycatch.js";
import ChatRoom from "../model/Chat.js";
import Message from "../model/Message.js";

import { Types } from "mongoose";

 export const createChatRoom = TryCatch(async (req: AuthenticatedRequest, res) => {

     try {
    const { orderId, customerId, riderId ,riderUserId} = req.body;

    console.log(
      "Creating chat room with data:",
      orderId,
      customerId,
      riderId,
      riderUserId
    )

    const existing = await ChatRoom.findOne({ orderId });
    if (existing) {
      return res.status(200).json(existing);
    }

    console.log("satyam", riderUserId);

    const room = await ChatRoom.create({
      userId: customerId,
      orderId,
      riderId,
      riderUserId
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: "Failed to create room" });
  }
})

















export const sendMessage = TryCatch(async (req: AuthenticatedRequest, res) => {

 try {
    const { orderId, senderId, text } = req.body;

    const room = await ChatRoom.findOne({ orderId });
    if (!room) {
      return res.status(404).json({ message: "Chat room not found" });
    }

    const message = await Message.create({
      chatRoomId: room._id,
      senderId,
      text,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: "Failed to send message" });
  }



})





export const getMessages = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    const { orderId } = req.params;

    // 1️⃣ Validate
    const orderIdString = Array.isArray(orderId) ? orderId[0] : orderId;
    if (!orderIdString || !Types.ObjectId.isValid(orderIdString)) {
      return res.status(400).json({ message: "Invalid orderId" });
    }

    // 2️⃣ Convert to ObjectId
    const objectOrderId = new Types.ObjectId(orderIdString);

    // 3️⃣ Query using ObjectId
    const room = await ChatRoom.findOne({ orderId: objectOrderId });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const messages = await Message.find({
      chatRoomId: room._id,
    }).sort({ createdAt: 1 });

    res.json(messages);
  }
);







