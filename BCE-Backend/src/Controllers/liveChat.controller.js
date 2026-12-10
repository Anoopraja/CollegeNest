
import LiveChat from "../Models/liveChat.model.js";
// import User from "../Models/user.model.js";

// Start Live Chat
export const startLiveChat = async (req, res) => {
  try {
    const userId = req.user._id;
    const branch = req.body.branch?.trim() || "General";

    if (branch.length > 30) {
      return res.status(400).json({
        success: false,
        message: "Branch name must be 30 characters or fewer",
      });
    }

    // Check existing active chat
    let liveChat = await LiveChat.findOne({
      userId,
      branch,
      status: "active",
    });

    if (liveChat) {
      return res.status(200).json({
        success: true,
        message: "Live chat already active",
        liveChat,
      });
    }

    // Create new chat
    liveChat = await LiveChat.create({
      userId,
      branch,
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Live chat started successfully",
      liveChat,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to start live chat",
      error: error.message,
    });
  }
};

// Get My Active Live Chat
export const getMyLiveChat = async (req, res) => {
  try {
    const userId = req.user._id;

    const liveChat = await LiveChat.findOne({
      userId,
      ...(req.query.branch ? { branch: req.query.branch } : {}),
      status: "active",
    });

    if (!liveChat) {
      return res.status(404).json({
        success: false,
        message: "No active live chat found",
      });
    }

    return res.status(200).json({
      success: true,
      liveChat,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch live chat",
      error: error.message,
    });
  }
};

// Close Live Chat
export const closeLiveChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user._id;

    const liveChat = await LiveChat.findOne({
      _id: chatId,
      userId,
      status: "active",
    });

    if (!liveChat) {
      return res.status(404).json({
        success: false,
        message: "Active live chat not found",
      });
    }

    liveChat.status = "closed";
    liveChat.endedAt = new Date();

    await liveChat.save();

    return res.status(200).json({
      success: true,
      message: "Live chat closed successfully",
      liveChat,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to close live chat",
      error: error.message,
    });
  }
};

// Get All Live Chats (Admin)
export const getAllLiveChats = async (req, res) => {
  try {
    const liveChats = await LiveChat.find()
      .populate("userId", "username gmail branch")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: liveChats.length,
      liveChats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch live chats",
      error: error.message,
    });
  }
};

// Get Single Live Chat (Admin)
export const getLiveChatById = async (req, res) => {
  try {
    const { chatId } = req.params;

    const liveChat = await LiveChat.findById(chatId)
      .populate("userId", "username gmail branch");

    if (!liveChat) {
      return res.status(404).json({
        success: false,
        message: "Live chat not found",
      });
    }

    return res.status(200).json({
      success: true,
      liveChat,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch live chat",
      error: error.message,
    });
  }
};

export const getLiveChatMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const liveChat = await LiveChat.findById(chatId);

    if (!liveChat) {
      return res.status(404).json({
        success: false,
        message: "Live chat not found",
      });
    }

    const isOwner = liveChat.userId.equals(req.user._id);
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this live chat",
      });
    }

    return res.status(200).json({
      success: true,
      status: liveChat.status,
      messages: liveChat.messages,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch live chat messages",
      error: error.message,
    });
  }
};

const addLiveChatMessage = async (req, res, isAdminReply = false) => {
  try {
    const { chatId } = req.params;
    const text = req.body.message?.trim();

    if (!text || text.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message must contain 1 to 2000 characters",
      });
    }

    const liveChat = await LiveChat.findOne({ _id: chatId, status: "active" });
    if (!liveChat) {
      return res.status(404).json({
        success: false,
        message: "Active live chat not found",
      });
    }

    if (!isAdminReply && !liveChat.userId.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this live chat",
      });
    }

    liveChat.messages.push({
      senderId: req.user._id,
      senderName: req.user.username,
      senderRole: isAdminReply ? "admin" : "user",
      text,
    });
    await liveChat.save();

    return res.status(201).json({
      success: true,
      message: "Message sent",
      chatMessage: liveChat.messages[liveChat.messages.length - 1],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to send live chat message",
      error: error.message,
    });
  }
};

export const sendLiveChatMessage = (req, res) =>
  addLiveChatMessage(req, res);

export const sendAdminLiveChatMessage = (req, res) =>
  addLiveChatMessage(req, res, true);
