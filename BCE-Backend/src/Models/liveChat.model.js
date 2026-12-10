
import mongoose from "mongoose";

const liveChatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    branch: {
      type: String,
      trim: true,
      maxlength: 30,
      default: "General",
    },

    messages: [
      {
        senderId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        senderName: {
          type: String,
          required: true,
          trim: true,
        },
        senderRole: {
          type: String,
          enum: ["user", "admin"],
          required: true,
        },
        text: {
          type: String,
          required: true,
          trim: true,
          maxlength: 2000,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active",
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    endedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

liveChatSchema.index({ userId: 1, branch: 1, status: 1 });

const LiveChat = mongoose.model("LiveChat", liveChatSchema);

export default LiveChat;
