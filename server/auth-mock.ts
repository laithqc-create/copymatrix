import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "trading-signals-platform-secret-key-2024";

// In-memory user storage (will reset on server restart)
const users: Map<string, any> = new Map();

// Demo user
const demoUser = {
  id: 1,
  email: "demo@test.com",
  password: "password123",
  firstName: "Demo",
  lastName: "User",
  plan: "professional",
  licenseKey: "TZ-PRO-2024-DEMO",
};

users.set(demoUser.email, demoUser);

export function mockLogin(email: string, password: string) {
  const user = users.get(email);
  
  if (!user || user.password !== password) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "30d" }
  );

  return {
    success: true,
    message: "Login successful",
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      plan: user.plan,
      licenseKey: user.licenseKey,
    },
    token,
  };
}

export function mockSignup(
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  plan: string
) {
  if (users.has(email)) {
    throw new Error("Email already exists");
  }

  const id = users.size + 1;
  const newUser = {
    id,
    email,
    password,
    firstName,
    lastName,
    plan: plan || "professional",
    licenseKey: `TZ-${plan?.toUpperCase() || "PRO"}-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 15).toUpperCase()}`,
  };

  users.set(email, newUser);

  const token = jwt.sign(
    { userId: newUser.id, email: newUser.email },
    JWT_SECRET,
    { expiresIn: "30d" }
  );

  return {
    success: true,
    message: "Account created successfully",
    user: {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      plan: newUser.plan,
      licenseKey: newUser.licenseKey,
    },
    token,
  };
}

export function mockGetUser(token: string) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = Array.from(users.values()).find(u => u.id === decoded.userId);
    
    if (!user) {
      throw new Error("User not found");
    }

    return {
      success: true,
      message: "User fetched",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        plan: user.plan,
        licenseKey: user.licenseKey,
      },
    };
  } catch (error) {
    throw new Error("Invalid token");
  }
}
