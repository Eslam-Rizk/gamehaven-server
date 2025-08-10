import express from "express";
import UserController from "../controllers/user.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes
router.post("/", UserController.createUser);

//todo: remove and use in auth/me or keep and delete auth/me
// Protected routes - require authentication
router.get("/profile/:id", authenticate, UserController.getUserById);
router.put("/profile/:id", authenticate, UserController.updateUser);
router.delete("/profile/:id", authenticate, UserController.deleteUser);

// Admin only routes - require authentication and admin role
router.get("/", authenticate, authorize(["admin"]), UserController.getAllUsers);
router.get(
  "/:id",
  authenticate,
  authorize(["admin"]),
  UserController.getUserById,
);
router.put(
  "/:id",
  authenticate,
  authorize(["admin"]),
  UserController.updateUser,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["admin"]),
  UserController.deleteUser,
);

export default router;
