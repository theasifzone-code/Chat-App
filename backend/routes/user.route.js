import express from "express";
import { userRegister,userLogin,getUserProfile,updateUserProfile } from "../controllers/user.controller.js";
const router = express.Router();

router.post("/register", userRegister);
router.post("/login", userLogin);
router.get("/profile/:id", getUserProfile);
router.put("/profile/:id", updateUserProfile);

export default router;