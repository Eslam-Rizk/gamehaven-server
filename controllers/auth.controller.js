import bcrypt from "bcrypt";
import { z } from "zod";
import UserService from "../services/user.service.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../middleware/auth.middleware.js";
import {
  loginSchema,
  refreshTokenSchema,
  userSchema,
} from "../zod/zodSchemas.js";

// Validation schemas
const registerValidation = userSchema;
const loginValidation = loginSchema;
const refreshTokenValidation = refreshTokenSchema;

class AuthController {
  static async register(req, res) {
    try {
      const validatedData = await registerValidation.parseAsync(req.body);

      // Check if user already exists
      const existingUser = await UserService.getUserByEmail(
        validatedData.email,
      );
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User with this email already exists",
        });
      }

      // Create new user
      const user = await UserService.createUser(validatedData);

      if (user) {
        // Generate tokens
        const accessToken = generateAccessToken(user._id, user.role);
        const refreshToken = generateRefreshToken(user._id);

        // Remove password from response
        const { password, ...userWithoutPassword } = user.toObject();

        res.status(201).json({
          success: true,
          message: "User registered successfully",
          data: {
            user: userWithoutPassword,
            accessToken,
            refreshToken,
          },
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Failed to register user",
        });
      }
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else if (error.code === 11000) {
        res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      } else {
        res.status(500).json({
          success: false,
          message: error.message || "Internal server error",
        });
      }
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = await loginValidation.parseAsync(req.body);

      // Find user by email
      const user = await UserService.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      // Generate tokens
      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      // Remove password from response
      const { password: userPassword, ...userWithoutPassword } =
        user.toObject();

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          user: userWithoutPassword,
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: error.message || "Internal server error",
        });
      }
    }
  }

  static async logout(req, res) {
    try {
      // In a production app, you might want to blacklist the token
      // or store refresh tokens in a database to invalidate them
      res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  }

  static async getCurrentUser(req, res) {
    try {
      // User is already attached to req by authenticate middleware
      const { password, ...userWithoutPassword } = req.user.toObject();

      res.status(200).json({
        success: true,
        data: userWithoutPassword,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  }

  static async refreshToken(req, res) {
    try {
      const { refreshToken } = await refreshTokenValidation.parseAsync(
        req.body,
      );

      // Verify refresh token
      const decoded = verifyRefreshToken(refreshToken);

      // Get user from database
      const user = await UserService.getUserById(decoded.userId);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid refresh token - user not found",
        });
      }

      // Generate new access token
      const newAccessToken = generateAccessToken(user._id, user.role);

      res.status(200).json({
        success: true,
        message: "Token refreshed successfully",
        data: {
          accessToken: newAccessToken,
        },
      });
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else if (error.message === "Invalid refresh token") {
        res.status(401).json({
          success: false,
          message: "Invalid or expired refresh token",
        });
      } else {
        res.status(500).json({
          success: false,
          message: error.message || "Internal server error",
        });
      }
    }
  }
}

export default AuthController;
