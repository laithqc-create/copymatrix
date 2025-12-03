import { RequestHandler } from "express";
import { mockLogin, mockSignup, mockGetUser } from "../auth-mock";

interface AuthResponse {
  success: boolean;
  message: string;
  user?: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    plan: string;
    licenseKey: string;
  };
  token?: string;
}

// Signup endpoint
export const handleSignup: RequestHandler = async (req, res) => {
  try {
    const { email, password, firstName, lastName, plan } = req.body;

    // Validate input
    if (!email || !password || !firstName || !lastName) {
      res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as AuthResponse);
      return;
    }

    const result = mockSignup(email, password, firstName, lastName, plan);
    res.status(201).json(result as AuthResponse);
  } catch (error: any) {
    console.error("Signup error:", error);
    if (error.message.includes("already exists")) {
      res.status(409).json({
        success: false,
        message: error.message,
      } as AuthResponse);
    } else {
      res.status(500).json({
        success: false,
        message: "Signup failed",
      } as AuthResponse);
    }
  }
};

// Login endpoint
export const handleLogin: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password required",
      } as AuthResponse);
      return;
    }

    const result = mockLogin(email, password);
    res.json(result as AuthResponse);
  } catch (error: any) {
    console.error("Login error:", error);
    res.status(401).json({
      success: false,
      message: error.message || "Login failed",
    } as AuthResponse);
  }
};

// Verify token and get user endpoint
export const handleGetUser: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({
        success: false,
        message: "No token provided",
      } as AuthResponse);
      return;
    }

    const result = mockGetUser(token);
    res.json(result as AuthResponse);
  } catch (error: any) {
    console.error("Get user error:", error);
    res.status(401).json({
      success: false,
      message: error.message || "Invalid token",
    } as AuthResponse);
  }
};

// Logout endpoint
export const handleLogout: RequestHandler = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Logout successful",
    } as AuthResponse);
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      success: false,
      message: "Logout failed",
    } as AuthResponse);
  }
};
