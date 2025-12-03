import "dotenv/config";
import express from "express";
import cors from "cors";
import { initializeDatabase } from "./db";
import { handleDemo } from "./routes/demo";
import {
  handleSignup,
  handleLogin,
  handleGetUser,
  handleLogout,
} from "./routes/auth";
import {
  getDashboardData,
  addTelegramChannel,
  getChannels,
  updateChannelStatus,
  deleteChannel,
  getTradingRules,
  updateTradingRules,
} from "./routes/dashboard";
import {
  handleSendOTP,
  handleVerifyOTP,
  handleAddChannels,
  handleUpdateChannel,
  handleRemoveChannel,
  handleGetUserChannels,
} from "./routes/telegram";
import {
  handleGetChannels as handleExploreChannels,
  handleSubscribe,
  handleGetSubscriptions,
  handleUnsubscribe,
} from "./routes/explore";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Initialize database on startup (non-blocking)
  initializeDatabase()
    .then(() => {
      console.log("✅ Database initialized successfully");
    })
    .catch((error) => {
      console.warn("⚠️  Database initialization warning:", error.message);
      console.warn(
        "Database may not be available. API routes will fail when accessing the database.",
      );
    });

  // Health check
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "pong";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // ==================== AUTH ROUTES ====================
  app.post("/api/auth/signup", handleSignup);
  app.post("/api/auth/login", handleLogin);
  app.get("/api/auth/user", handleGetUser);
  app.post("/api/auth/logout", handleLogout);

  // ==================== DASHBOARD ROUTES ====================
  app.get("/api/dashboard", getDashboardData);
  app.post("/api/channels", addTelegramChannel);
  app.get("/api/channels", getChannels);
  app.patch("/api/channels/:channelId/status", updateChannelStatus);
  app.delete("/api/channels/:channelId", deleteChannel);

  // ==================== TRADING RULES ROUTES ====================
  app.get("/api/trading-rules", getTradingRules);
  app.put("/api/trading-rules", updateTradingRules);

  // ==================== TELEGRAM ROUTES ====================
  app.post("/api/telegram/send-otp", handleSendOTP);
  app.post("/api/telegram/verify-otp", handleVerifyOTP);
  app.post("/api/telegram/add-channels", handleAddChannels);
  app.patch("/api/telegram/update-channel", handleUpdateChannel);
  app.delete("/api/telegram/remove-channel", handleRemoveChannel);
  app.get("/api/telegram/channels", handleGetUserChannels);

  // ==================== EXPLORE ROUTES ====================
  app.get("/api/explore/channels", handleExploreChannels);
  app.post("/api/explore/subscribe", handleSubscribe);
  app.get("/api/explore/subscriptions", handleGetSubscriptions);
  app.post("/api/explore/unsubscribe", handleUnsubscribe);

  // 404 handler for API routes only
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "API endpoint not found" });
  });

  return app;
}
