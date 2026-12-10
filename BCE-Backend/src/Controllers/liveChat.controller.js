
import LiveChat from "../Models/liveChat.model.js";
import User from "../Models/user.model.js";

// Start Live Chat
export const startLiveChat = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check existing active chat
    let liveChat = await LiveChat.findOne({
      userId,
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
      .populate("userId", "name email")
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
      .populate("userId", "name email");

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
