import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "trading-signals-platform-secret-key-2024";

// In-memory session storage for Telegram OTP
const telegramSessions: Map<string, any> = new Map();

// Mock channels storage (in real implementation, these come from Python backend)
const userChannels: Map<number, any[]> = new Map();

// Get user ID from token
function getUserIdFromToken(token: string): number | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return decoded.userId;
  } catch {
    return null;
  }
}

// Send OTP to phone number
export const handleSendOTP: RequestHandler = async (req, res) => {
  try {
    const { phone, userId } = req.body;

    if (!phone || !userId) {
      res.status(400).json({
        success: false,
        message: "Phone and userId required",
      });
      return;
    }

    // In production, this would call the Python backend via socket
    // For now, we simulate it
    const sessionId = `session_${userId}_${Date.now()}`;

    // Store session
    telegramSessions.set(sessionId, {
      phone,
      userId,
      otp: "12345", // In production, comes from Python/Telegram
      createdAt: Date.now(),
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    });

    console.log(`📱 OTP sent to ${phone} (session: ${sessionId})`);
    console.log(`   [DEV] OTP code: 12345`);

    res.json({
      success: true,
      message: "OTP sent to your Telegram account",
      sessionId,
    });
  } catch (error: any) {
    console.error("Send OTP error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};

// Verify OTP and get channels
export const handleVerifyOTP: RequestHandler = async (req, res) => {
  try {
    const { phone, otp, userId } = req.body;

    if (!phone || !otp || !userId) {
      res.status(400).json({
        success: false,
        message: "Phone, OTP, and userId required",
      });
      return;
    }

    // Find session
    let session = null;
    let sessionId = null;
    for (const [id, sess] of telegramSessions.entries()) {
      if (sess.phone === phone && sess.userId === userId) {
        session = sess;
        sessionId = id;
        break;
      }
    }

    if (!session) {
      res.status(401).json({
        success: false,
        message: "Invalid phone or session not found",
      });
      return;
    }

    if (session.expiresAt < Date.now()) {
      telegramSessions.delete(sessionId);
      res.status(401).json({
        success: false,
        message: "OTP expired, please try again",
      });
      return;
    }

    if (session.otp !== otp) {
      res.status(401).json({
        success: false,
        message: "Invalid OTP",
      });
      return;
    }

    // In production, this would call Python backend to get actual channels
    // For now, return mock channels
    const mockChannels = [
      {
        id: `ch_${userId}_1`,
        name: "Gold Signals",
        username: "goldsignals",
        members: 45000,
      },
      {
        id: `ch_${userId}_2`,
        name: "Crypto Pump",
        username: "cryptopump",
        members: 32000,
      },
      {
        id: `ch_${userId}_3`,
        name: "Forex Masters",
        username: "forexmasters",
        members: 78000,
      },
      {
        id: `ch_${userId}_4`,
        name: "Oil Trading",
        username: "oiltrading",
        members: 15000,
      },
      {
        id: `ch_${userId}_5`,
        name: "Bitcoin Signals",
        username: "bitcoinsignals",
        members: 120000,
      },
    ];

    // Clean up session
    telegramSessions.delete(sessionId!);

    console.log(
      `✅ OTP verified for ${phone}, returning ${mockChannels.length} channels`,
    );

    res.json({
      success: true,
      message: "OTP verified successfully",
      channels: mockChannels,
    });
  } catch (error: any) {
    console.error("Verify OTP error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to verify OTP",
    });
  }
};

// Add channels to monitor
export const handleAddChannels: RequestHandler = async (req, res) => {
  try {
    const { userId, channels } = req.body;

    if (!userId || !channels || !Array.isArray(channels)) {
      res.status(400).json({
        success: false,
        message: "userId and channels array required",
      });
      return;
    }

    // Store channels for user
    const userChans = userChannels.get(userId) || [];
    const newChannels = channels.map((chId: string) => ({
      id: chId,
      status: "active" as const,
      addedAt: new Date(),
    }));

    userChannels.set(userId, [...userChans, ...newChannels]);

    console.log(`✅ Added ${channels.length} channels for user ${userId}`);

    res.json({
      success: true,
      message: `Added ${channels.length} channel${channels.length !== 1 ? "s" : ""}`,
    });
  } catch (error: any) {
    console.error("Add channels error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add channels",
    });
  }
};

// Update channel status
export const handleUpdateChannel: RequestHandler = async (req, res) => {
  try {
    const { userId, channelId, status } = req.body;

    if (!userId || !channelId || !status) {
      res.status(400).json({
        success: false,
        message: "userId, channelId, and status required",
      });
      return;
    }

    const userChans = userChannels.get(userId) || [];
    const index = userChans.findIndex((c) => c.id === channelId);

    if (index === -1) {
      res.status(404).json({
        success: false,
        message: "Channel not found",
      });
      return;
    }

    userChans[index].status = status;
    userChannels.set(userId, userChans);

    console.log(`📝 Updated channel ${channelId} status to ${status}`);

    res.json({
      success: true,
      message: "Channel status updated",
    });
  } catch (error: any) {
    console.error("Update channel error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update channel",
    });
  }
};

// Remove channel
export const handleRemoveChannel: RequestHandler = async (req, res) => {
  try {
    const { userId, channelId } = req.body;

    if (!userId || !channelId) {
      res.status(400).json({
        success: false,
        message: "userId and channelId required",
      });
      return;
    }

    const userChans = userChannels.get(userId) || [];
    const filtered = userChans.filter((c) => c.id !== channelId);

    if (filtered.length === userChans.length) {
      res.status(404).json({
        success: false,
        message: "Channel not found",
      });
      return;
    }

    userChannels.set(userId, filtered);

    console.log(`🗑️ Removed channel ${channelId} for user ${userId}`);

    res.json({
      success: true,
      message: "Channel removed",
    });
  } catch (error: any) {
    console.error("Remove channel error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to remove channel",
    });
  }
};

// Get user's channels
export const handleGetUserChannels: RequestHandler = async (req, res) => {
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

    const channels = userChannels.get(userId) || [];

    res.json({
      success: true,
      channels,
    });
  } catch (error: any) {
    console.error("Get user channels error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get channels",
    });
  }
};
