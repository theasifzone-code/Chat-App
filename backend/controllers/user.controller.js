import {User} from "../model/user.model.js";

// User Registration
export const userRegister = async (req, res) => {
    try {
        const { name, email, password, phoneNumber } = req.body;
        const user = new User({ name, email, password, phoneNumber });
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
           res.status(500).json({ message: "Server error" });       
    }
}

// User Login
export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        res.status(200).json({ message: "Login successful",userId: user._id, });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

// Get User Profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

// Update User Profile
export const updateUserProfile = async (req, res) => {
    try {
        const { name, avatar, phoneNumber } = req.body; 
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        user.name = name;
        user.avatar = avatar;
        user.phoneNumber = phoneNumber;
        await user.save();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}
