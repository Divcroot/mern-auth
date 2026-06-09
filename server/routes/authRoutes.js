import { Router } from "express";
import TryCatch from "../utils/TryCatch.js";
import { loginUser, registerUser } from "../controllers/authController.js";

export const authRouter = Router();

authRouter.post('/register', TryCatch(registerUser));
authRouter.post('/login', TryCatch(loginUser));