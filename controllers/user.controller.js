import userService from "../services/user.service.js";
import { idSchema, userSchema } from "../zod/zodSchemas.js";

const createUserValidation = userSchema;
const updateUserValidation = userSchema.partial();
const idValidation = idSchema;

class UserController {
  static async createUser(req, res) {
    try {
      const validatedData = await createUserValidation.parseAsync(req.body);
      const user = await userService.createUser(validatedData);

      if (user) {
        const { password, ...userWithoutPassword } = user.toObject();
        res.status(201).json({
          success: true,
          message: "User created successfully",
          data: userWithoutPassword,
        });
      } else {
        res.status(400).json({
          success: false,
          message: "Failed to create user",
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

  static async getUserById(req, res) {
    try {
      const { id } = await idValidation.parseAsync(req.params);
      const user = await userService.getUserById(id);

      if (user) {
        const { password, ...userWithoutPassword } = user.toObject();
        res.status(200).json({
          success: true,
          data: userWithoutPassword,
        });
      } else {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({
          success: false,
          message: "Invalid user ID format",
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

  static async getAllUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json({
        success: true,
        data: users,
        count: users.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  }

  static async updateUser(req, res) {
    try {
      console.log("request:", req.params);
      const { id } = await idValidation.parseAsync(req.params);
      const updateData = await updateUserValidation.parseAsync(req.body);

      const user = await userService.updateUser(id, updateData);

      if (user) {
        const { password, ...userWithoutPassword } = user.toObject();
        res.status(200).json({
          success: true,
          message: "User updated successfully",
          data: userWithoutPassword,
        });
      } else {
        res.status(404).json({
          success: false,
          message: "User not found",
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

  static async deleteUser(req, res) {
    try {
      const { id } = await idValidation.parseAsync(req.params);
      const user = await userService.deleteUser(id);

      if (user) {
        res.status(200).json({
          success: true,
          message: "User deleted successfully",
        });
      } else {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
    } catch (error) {
      if (error.name === "ZodError") {
        res.status(400).json({
          success: false,
          message: "Invalid user ID format",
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
}

export default UserController;
