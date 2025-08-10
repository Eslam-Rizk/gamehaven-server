import express from "express";
import AuthController from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public authentication routes
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// Protected routes - require authentication
router.post("/logout", authenticate, AuthController.logout);
router.get("/me", authenticate, AuthController.getCurrentUser);
router.post("/refresh", AuthController.refreshToken);

export default router;
