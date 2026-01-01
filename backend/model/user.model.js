import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 20
    },
    email:{
        type:String,
        trime:true,
        lowercase:true,
        unique:true
    },
    about:{
        type:String,
        maxlength:100,
        default:"Hey there! I am using Chat App."
    },
    avatar: {
        type: String,
        default: "https://res.cloudinary.com/dcvoocbzd/image/upload/v1764915661/uploads/ibfzv3q7z7lqfrcjno5d.png"
    },
    password:{
        type:String
    },
    phoneNumber: {
        type: String,
        unique:true,
        sparse:true
    },
    otp: {
        type: Number,
    },
    isOnline:{
        type:Boolean,
        default:false
    },
    lastSeen: {
        type: Date,
    },
    contacts:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
}, { timestamps: true })

export const User = mongoose.model("User", userSchema)