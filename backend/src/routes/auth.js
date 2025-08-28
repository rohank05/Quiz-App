import express from "express";
import payloadValidator from "../middleware/payloadValidator.js";
import { registerSchema } from "../schema/auth";
import authController from "../controllers/authController.js";
const router = express.Router();

router.post("/register", payloadValidator(registerSchema), authController.register);

export default router;