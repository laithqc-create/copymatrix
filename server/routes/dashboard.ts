import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "trading-signals-platform-secret-key-2024";

// Mock data storage
const mockChannels: Map<number, any> = new Map();
const mockTradingRules: Map<number, any> = new Map();

// Get user ID from token
function getUserIdFromToken(token: string): number | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded.userId;
  } catch {
    return null;
  }
}

// Get user dashboard data
export const getDashboardData: RequestHandler = async (req, res) => {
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

    const channels = Array.from(mockChannels.values()).filter(c => c.user_id === userId);

    res.json({
      success: true,
      user: {
        id: userId,
        email: "demo@test.com",
        firstName: "Demo",
        lastName: "User",
        plan: "professional",
        licenseKey: "TZ-PRO-2024-DEMO",
        trialDaysLeft: 12,
      },
      channels: channels,
      affiliate: {
        referrals: 0,
        activeClients: 0,
        totalCommission: 0,
        monthlyCommission: 0,
      },
    });
  } catch (error) {
    console.error("Dashboard data error:", error);
    res.status(500).json({ success: false, message: "Failed to get dashboard data" });
  }
};

// Add telegram channel
export const addTelegramChannel: RequestHandler = async (req, res) => {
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

    const { channelName, channelUsername, channelId } = req.body;
    const id = Math.max(...mockChannels.keys(), 0) + 1;

    mockChannels.set(id, {
      id,
      user_id: userId,
      channel_name: channelName,
      channel_username: channelUsername,
      channel_id: channelId,
      status: "monitoring",
      total_signals: 0,
      win_rate: 0,
      roi: 0,
      total_members: 0,
      created_at: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Channel added successfully",
      channelId: id,
    });
  } catch (error) {
    console.error("Add channel error:", error);
    res.status(500).json({ success: false, message: "Failed to add channel" });
  }
};

// Get user's channels
export const getChannels: RequestHandler = async (req, res) => {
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

    const channels = Array.from(mockChannels.values())
      .filter(c => c.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    res.json({ success: true, channels });
  } catch (error) {
    console.error("Get channels error:", error);
    res.status(500).json({ success: false, message: "Failed to get channels" });
  }
};

// Update channel status
export const updateChannelStatus: RequestHandler = async (req, res) => {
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

    const { channelId } = req.params;
    const { status } = req.body;
    const id = parseInt(channelId);

    const channel = mockChannels.get(id);
    if (channel && channel.user_id === userId) {
      channel.status = status;
      res.json({ success: true, message: "Channel status updated" });
    } else {
      res.status(404).json({ success: false, message: "Channel not found" });
    }
  } catch (error) {
    console.error("Update channel error:", error);
    res.status(500).json({ success: false, message: "Failed to update channel" });
  }
};

// Delete channel
export const deleteChannel: RequestHandler = async (req, res) => {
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

    const { channelId } = req.params;
    const id = parseInt(channelId);

    const channel = mockChannels.get(id);
    if (channel && channel.user_id === userId) {
      mockChannels.delete(id);
      res.json({ success: true, message: "Channel deleted" });
    } else {
      res.status(404).json({ success: false, message: "Channel not found" });
    }
  } catch (error) {
    console.error("Delete channel error:", error);
    res.status(500).json({ success: false, message: "Failed to delete channel" });
  }
};

// Get trading rules
export const getTradingRules: RequestHandler = async (req, res) => {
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

    const rules = mockTradingRules.get(userId) || null;

    res.json({
      success: true,
      rules,
    });
  } catch (error) {
    console.error("Get trading rules error:", error);
    res.status(500).json({ success: false, message: "Failed to get trading rules" });
  }
};

// Update or create trading rules
export const updateTradingRules: RequestHandler = async (req, res) => {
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

    mockTradingRules.set(userId, {
      user_id: userId,
      ...req.body,
      updated_at: new Date(),
    });

    res.json({ success: true, message: "Trading rules saved" });
  } catch (error) {
    console.error("Update trading rules error:", error);
    res.status(500).json({ success: false, message: "Failed to update trading rules" });
  }
};
