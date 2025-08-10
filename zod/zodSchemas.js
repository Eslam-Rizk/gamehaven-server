import { z } from "zod";

export const idSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ObjectId"),
});

export const userSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters")
    .trim(),
  email: z
    .string()
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(50, "Email must be at most 50 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be at most 50 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    ),
  birthDate: z
    .string()
    .datetime("Invalid date format, expected ISO string") //example: "2023-01-01T00:00:00.000Z"
    .refine((date) => {
      const parsedDate = new Date(date);
      return parsedDate >= new Date(1950, 0, 1);
    }, "Birth date must be after January 1, 1950")
    .refine((date) => {
      const parsedDate = new Date(date);
      const maxDate = new Date();
      return parsedDate <= maxDate;
    }, "Birth date cannot be in the future")
    .refine((date) => {
      const parsedDate = new Date(date);
      const minAgeDate = new Date();
      minAgeDate.setFullYear(minAgeDate.getFullYear() - 14);
      return parsedDate <= minAgeDate;
    }, "User must be at least 14 years old"),
  role: z
    .enum(["user", "admin"], { message: "Role must be 'user' or 'admin'" })
    .optional()
    .default("user"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(50, "Email must be at most 50 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be at most 50 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    ),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token is required"),
});
