import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes/index.js";

const app = express();
let MONGODB_URI;
const PORT = process.env.PORT || 3000;
if (process.env.MODE === "development") {
  MONGODB_URI = process.env.MONGODB_DEV_URI;
} else if (process.env.MODE === "production") {
  MONGODB_URI = process.env.MONGODB_PROD_URI;
}

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use(routes);

// Global error handler
app.use((error, req, res, next) => {
  console.error("Global error handler:", error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: Object.values(error.errors).map((err) => err.message),
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Handle 404 for non-API routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  await mongoose.connection.close();
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received. Shutting down gracefully...");
  await mongoose.connection.close();
  process.exit(0);
});

if (process.env.MODE !== "test") {
  const startServer = async () => {
    // Database connection
    mongoose
      .connect(MONGODB_URI)
      .then(() => {
        console.log("✅ Connected to MongoDB");
      })
      .catch((error) => {
        console.error("❌ MongoDB connection error:", error);
        process.exit(1);
      });

    // Monitor database connection
    mongoose.connection.on("error", (error) => {
      console.error("❌ MongoDB connection error:", error);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️  MongoDB disconnected");
    });

    //resart app after 1 sec if crashed

    app.listen(PORT, "127.0.0.1", () => {
      console.log(
        `🚀 Game Haven server is running at http://127.0.0.1:${PORT}`,
      );
      console.log(`📊 Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`🗄️  Database: ${MONGODB_URI}`);
    });
  };

  startServer();
  process.on("uncaughtException", async (error) => {
    console.error("❌ Uncaught exception:", error);
    await mongoose.connection.close();
    process.exit(1);
    //start server after 1 sec if crashed
    setTimeout(() => {
      startServer();
    }, 1000);
  });

  process.on("unhandledRejection", async (reason) => {
    console.error("❌ Unhandled rejection:", reason);
    await mongoose.connection.close();
    process.exit(1);
    //start server after 1 sec if crashed
    setTimeout(() => {
      startServer();
    }, 1000);
  });
}

export default app;
