
import express from "express";
import {
  startLiveChat,
  getMyLiveChat,
  closeLiveChat,
  getAllLiveChats,
  getLiveChatById,
  getLiveChatMessages,
  sendLiveChatMessage,
  sendAdminLiveChatMessage,
} from "../Controllers/liveChat.controller.js";

import requireUser from "../middleware/auth.middleware.js";
import adminOnly from "../middleware/route.middleware.js";

const router = express.Router();

// User routes
router.post("/start", requireUser, startLiveChat);
router.get("/my-chat", requireUser, getMyLiveChat);
router.put("/close/:chatId", requireUser, closeLiveChat);
router.get("/:chatId/messages", requireUser, getLiveChatMessages);
router.post("/:chatId/messages", requireUser, sendLiveChatMessage);

// Admin routes
router.get("/all", requireUser, adminOnly, getAllLiveChats);
router.post("/admin/:chatId/messages", requireUser, adminOnly, sendAdminLiveChatMessage);
router.get("/:chatId", requireUser, adminOnly, getLiveChatById);

export default router;
