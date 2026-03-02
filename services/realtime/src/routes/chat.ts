import express from "express";

import { isAuth } from "../middlewares/isAuth.js";
import { createChatRoom, getMessages, sendMessage } from "../controllers/chat.js";

const router = express.Router();


// routes/chat.routes.ts
router.post("/room",isAuth, createChatRoom);
router.post("/message/:chatRoomId",isAuth, sendMessage);
router.get("/messages/:orderId",isAuth, getMessages);

export default router;
