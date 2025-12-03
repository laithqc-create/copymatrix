import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "trading-signals-platform-secret-key-2024";

// Mock public channels database (would be persistent in production)
const publicChannels = [
  {
    id: "pub_1",
    name: "Gold Signals",
    username: "goldsignals",
    owner: "Ahmed Trading",
    ownerEmail: "ahmed@example.com",
    ownerId: 1,
    members: 45000,
    status: "active" as const,
    totalSignals: 234,
    winRate: 78.5,
    roi: 125.3,
    description: "Premium gold and precious metals trading signals",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "pub_2",
    name: "Crypto Pump",
    username: "cryptopump",
    owner: "Crypto Master",
    ownerEmail: "crypto@example.com",
    ownerId: 2,
    members: 32000,
    status: "active" as const,
    totalSignals: 567,
    winRate: 65.2,
    roi: 89.7,
    description: "Bitcoin and altcoin signals",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "pub_3",
    name: "Forex Masters",
    username: "forexmasters",
    owner: "FX Pro",
    ownerEmail: "fxpro@example.com",
    ownerId: 3,
    members: 78000,
    status: "active" as const,
    totalSignals: 892,
    winRate: 72.1,
    roi: 156.8,
    description: "Forex pair signals and analysis",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "pub_4",
    name: "Oil Trading",
    username: "oiltrading",
    owner: "Energy Trader",
    ownerEmail: "energy@example.com",
    ownerId: 4,
    members: 15000,
    status: "active" as const,
    totalSignals: 145,
    winRate: 81.3,
    roi: 198.5,
    description: "Crude oil and energy markets signals",
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "pub_5",
    name: "Bitcoin Signals",
    username: "bitcoinsignals",
    owner: "Crypto Signal",
    ownerEmail: "signal@example.com",
    ownerId: 5,
    members: 120000,
    status: "active" as const,
    totalSignals: 1234,
    winRate: 68.9,
    roi: 112.4,
    description: "Exclusive Bitcoin trading signals and analysis",
    createdAt: new Date("2024-02-28"),
  },
  {
    id: "pub_6",
    name: "Stock Signals",
    username: "stocksignals",
    owner: "Stock Master",
    ownerEmail: "stock@example.com",
    ownerId: 6,
    members: 55000,
    status: "active" as const,
    totalSignals: 456,
    winRate: 74.6,
    roi: 134.2,
    description: "US stock market trading signals",
    createdAt: new Date("2024-03-01"),
  },
];

// User subscriptions (userId -> array of subscribed channel IDs)
const userSubscriptions: Map<number, string[]> = new Map();

// Get user ID from token
function getUserIdFromToken(token: string): number | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded.userId;
  } catch {
    return null;
  }
}

// Get all public channels
export const handleGetChannels: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    let userId: number | null = null;
    if (token) {
      userId = getUserIdFromToken(token);
    }

    // Get user's subscriptions
    const userSubs = userId ? userSubscriptions.get(userId) || [] : [];

    // Mark channels as subscribed by current user
    const channelsWithStatus = publicChannels.map((ch) => ({
      ...ch,
      isSubscribed: userSubs.includes(ch.id),
    }));

    res.json({
      success: true,
      channels: channelsWithStatus,
    });
  } catch (error: any) {
    console.error("Get channels error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get channels",
    });
  }
};

// Subscribe to a channel
export const handleSubscribe: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ success: false, message: "No token provided" });
      return;
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      res.status(401).json({ success: false, message: "Invalid token" });
      return;
    }

    const { channelId } = req.body;

    if (!channelId) {
      res.status(400).json({
        success: false,
        message: "Channel ID required",
      });
      return;
    }

    // Check if channel exists
    const channel = publicChannels.find((ch) => ch.id === channelId);
    if (!channel) {
      res.status(404).json({
        success: false,
        message: "Channel not found",
      });
      return;
    }

    // Add subscription
    const subs = userSubscriptions.get(userId) || [];
    if (!subs.includes(channelId)) {
      subs.push(channelId);
      userSubscriptions.set(userId, subs);
    }

    console.log(`✅ User ${userId} subscribed to channel ${channelId}`);

    res.json({
      success: true,
      message: `Subscribed to ${channel.name}`,
    });
  } catch (error: any) {
    console.error("Subscribe error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to subscribe",
    });
  }
};

// Get user's subscriptions
export const handleGetSubscriptions: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ success: false, message: "No token provided" });
      return;
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      res.status(401).json({ success: false, message: "Invalid token" });
      return;
    }

    const subs = userSubscriptions.get(userId) || [];
    const subscribedChannels = publicChannels.filter((ch) =>
      subs.includes(ch.id),
    );

    res.json({
      success: true,
      channels: subscribedChannels,
    });
  } catch (error: any) {
    console.error("Get subscriptions error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get subscriptions",
    });
  }
};

// Unsubscribe from channel
export const handleUnsubscribe: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ success: false, message: "No token provided" });
      return;
    }

    const userId = getUserIdFromToken(token);
    if (!userId) {
      res.status(401).json({ success: false, message: "Invalid token" });
      return;
    }

    const { channelId } = req.body;

    if (!channelId) {
      res.status(400).json({
        success: false,
        message: "Channel ID required",
      });
      return;
    }

    const subs = userSubscriptions.get(userId) || [];
    const filtered = subs.filter((id) => id !== channelId);

    userSubscriptions.set(userId, filtered);

    console.log(`✅ User ${userId} unsubscribed from channel ${channelId}`);

    res.json({
      success: true,
      message: "Unsubscribed from channel",
    });
  } catch (error: any) {
    console.error("Unsubscribe error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to unsubscribe",
    });
  }
};
