import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message"
    },
    isGroupChat: {
        type: Boolean,
        default: false
    },
    groupName: {
        type: String
    },
    groupAvater: {
        type: String
    }
}, { timestamps: true });

export const Chat = mongoose.model("Chat", chatSchema);
