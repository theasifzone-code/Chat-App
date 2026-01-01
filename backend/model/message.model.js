import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,
        trim: true
    },
    media: {
        type: String
    },
    seen: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

export const Message = mongoose.model("Message", messageSchema)