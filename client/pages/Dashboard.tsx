import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  Copy,
  Download,
  Settings,
  TrendingUp,
  AlertCircle,
  ChevronRight,
  Search,
  Eye,
  EyeOff,
  LogOut,
  User,
  Clock,
  Zap,
  Users,
  Award,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLicenseKey, setShowLicenseKey] = useState(false);
  const [searchChannels, setSearchChannels] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // User data from context
  const userProfile = {
    name:
      user?.firstName && user?.lastName
        ? `${user.firstName} ${user.lastName}`
        : "User",
    email: user?.email || "user@example.com",
    plan: user?.plan
      ? user.plan.charAt(0).toUpperCase() + user.plan.slice(1)
      : "Professional",
    daysLeft: 12,
    licenseKey: "TZ-PRO-2024-XXXXXXXXXXXX",
  };

  const channelData = [
    {
      id: 1,
      name: "Gold Signals",
      status: "active",
      signals: 1245,
      winRate: 76.5,
      roi: 18.9,
      users: 342,
    },
    {
      id: 2,
      name: "Crypto Pump",
      status: "active",
      signals: 3421,
      winRate: 62.1,
      roi: 8.7,
      users: 1203,
    },
    {
      id: 3,
      name: "Forex Masters",
      status: "paused",
      signals: 542,
      winRate: 81.2,
      roi: 25.3,
      users: 89,
    },
  ];

  const affiliateStats = {
    referrals: 12,
    activeClients: 8,
    monthlyCommission: 1_450.75,
    totalCommission: 8_920.5,
  };

  const filteredChannels = channelData.filter(
    (ch) =>
      ch.name.toLowerCase().includes(searchChannels.toLowerCase()) ||
      ch.status.includes(searchChannels.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
              TZ
            </div>
            <span className="font-bold text-lg hidden sm:inline">
              TradeZone
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <button className="text-sm hover:text-primary transition hidden sm:block">
              Contact Us
            </button>

            {/* Profile Button */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-semibold hover:opacity-90 transition"
                title={userProfile.name}
              >
                {user?.firstName?.[0]?.toUpperCase() || "U"}
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 top-12 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-4 border-b border-border">
                    <p className="font-semibold text-sm">{userProfile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {userProfile.email}
                    </p>
                  </div>
                  <div className="p-2 space-y-2">
                    <button className="w-full text-left px-3 py-2 rounded hover:bg-muted transition text-sm flex items-center gap-2">
                      <User size={16} />
                      Profile Settings
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded hover:bg-muted transition text-sm flex items-center gap-2">
                      <Settings size={16} />
                      Billing
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded hover:bg-muted transition text-sm flex items-center gap-2 text-destructive"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border bg-card/50 min-h-screen overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Main Navigation */}
            <nav className="space-y-2">
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Dashboard
              </div>
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === "overview"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("license")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === "license"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                License Key
              </button>
              <button
                onClick={() => setActiveTab("channels")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === "channels"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                Telegram Channels
              </button>
              <button
                onClick={() => setActiveTab("explore")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === "explore"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                Explore Channels
              </button>
              <button
                onClick={() => setActiveTab("affiliate")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === "affiliate"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                Affiliate System
              </button>
            </nav>

            {/* Settings Section */}
            <nav className="space-y-2">
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Settings
              </div>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition font-medium">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition font-medium">
                Billing & Plans
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted transition font-medium">
                Support
              </button>
            </nav>

            {/* CTA Card */}
            <div className="p-4 bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-lg space-y-3">
              <div className="text-sm font-semibold">Upgrade Your Plan</div>
              <p className="text-xs text-muted-foreground">
                Get unlimited channels and advanced features
              </p>
              <Button size="sm" className="w-full">
                Upgrade Now
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-6xl mx-auto px-6 py-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                  <p className="text-muted-foreground">
                    Welcome back! Here's your trading overview
                  </p>
                </div>

                {/* Plan Card */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Current Plan
                        </p>
                        <h3 className="text-2xl font-bold">
                          {userProfile.plan}
                        </h3>
                      </div>
                      <div className="px-3 py-1 bg-accent/20 border border-accent rounded-full">
                        <p className="text-xs font-semibold text-accent">
                          {userProfile.daysLeft} days trial left
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="text-green-500" size={18} />
                        Unlimited Telegram channels
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="text-green-500" size={18} />
                        Advanced parsing & AI
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="text-green-500" size={18} />
                        Trading rules configuration
                      </div>
                    </div>
                    <Button className="w-full">Go To Trading App</Button>
                  </div>

                  <div className="p-6 border border-border rounded-lg space-y-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      Quick Actions
                    </p>
                    <div className="space-y-3">
                      <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition flex items-center gap-2">
                        <Download size={18} />
                        Download MT5 EA
                      </button>
                      <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition flex items-center gap-2">
                        <Download size={18} />
                        Download MT4 EA
                      </button>
                      <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-muted transition flex items-center gap-2">
                        <Settings size={18} />
                        Configure Settings
                      </button>
                    </div>
                  </div>
                </div>

                {/* Active Channels */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">
                      Active Telegram Channels
                    </h2>
                    <Button variant="outline" size="sm">
                      Add Channel
                    </Button>
                  </div>

                  <div className="grid gap-4">
                    {filteredChannels
                      .filter((ch) => ch.status === "active")
                      .map((channel) => (
                        <div
                          key={channel.id}
                          className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition cursor-pointer group"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-lg group-hover:text-primary transition">
                                {channel.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {channel.signals} signals • {channel.users}{" "}
                                members
                              </p>
                            </div>
                            <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full">
                              <p className="text-xs font-semibold text-green-600 dark:text-green-400">
                                Active
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">
                                Win Rate
                              </p>
                              <p className="text-lg font-bold">
                                {channel.winRate}%
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">
                                ROI
                              </p>
                              <p className="text-lg font-bold text-accent">
                                +{channel.roi}%
                              </p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">
                                Status
                              </p>
                              <div className="flex gap-2">
                                <button className="px-2 py-1 text-xs bg-muted rounded hover:bg-primary/20 transition">
                                  Configure
                                </button>
                              </div>
                            </div>
                          </div>

                          <button className="w-full py-2 text-sm font-medium border border-border rounded hover:bg-muted transition flex items-center justify-center gap-2">
                            <Zap size={16} />
                            View Live Signals
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "license" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">License Key</h1>
                  <p className="text-muted-foreground">
                    Your license key connects your trading app and MT4/MT5 EAs
                  </p>
                </div>

                <div className="p-6 border border-border rounded-lg bg-card space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Your License Key
                    </label>
                    <div className="flex gap-3">
                      <div className="flex-1 px-4 py-3 bg-muted rounded-lg border border-border font-mono text-sm flex items-center">
                        {showLicenseKey
                          ? userProfile.licenseKey
                          : "•".repeat(32)}
                      </div>
                      <button
                        onClick={() => setShowLicenseKey(!showLicenseKey)}
                        className="px-4 py-3 border border-border rounded-lg hover:bg-muted transition"
                      >
                        {showLicenseKey ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                      <button className="px-4 py-3 border border-border rounded-lg hover:bg-muted transition flex items-center gap-2">
                        <Copy size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg space-y-2">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <AlertCircle size={18} className="text-blue-600" />
                      This key is read-only and auto-verified in your EA
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-6">
                      <li>• Key is automatically verified when EA starts</li>
                      <li>• Limits are enforced based on your plan</li>
                      <li>• Works across unlimited accounts</li>
                      <li>• Cannot be changed or regenerated</li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 border border-border rounded-lg bg-card space-y-4">
                  <h3 className="font-semibold text-lg">
                    How to Connect Your EA
                  </h3>
                  <ol className="space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                        1
                      </span>
                      <span>Download the EA file for MT4 or MT5</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                        2
                      </span>
                      <span>Place the EA in your Experts folder</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                        3
                      </span>
                      <span>Paste your license key in the EA settings</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                        4
                      </span>
                      <span>Restart MT4/MT5 and enable the EA</span>
                    </li>
                  </ol>
                </div>
              </div>
            )}

            {activeTab === "channels" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Telegram Channels</h1>
                  <p className="text-muted-foreground">
                    Manage and configure your connected channels
                  </p>
                </div>

                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-start gap-3">
                  <AlertCircle
                    size={20}
                    className="text-blue-600 flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-sm mb-1">
                      Need help connecting a channel?
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Click "Add Channel" below and follow the Telegram bot
                      connection process
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="relative flex-1 max-w-sm">
                      <Search
                        className="absolute left-3 top-3 text-muted-foreground"
                        size={18}
                      />
                      <input
                        type="text"
                        placeholder="Search channels..."
                        value={searchChannels}
                        onChange={(e) => setSearchChannels(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <Button className="ml-4">Add Channel</Button>
                  </div>

                  <div className="grid gap-4">
                    {filteredChannels.map((channel) => (
                      <div
                        key={channel.id}
                        className="p-4 bg-card border border-border rounded-lg space-y-4 hover:border-primary/50 transition"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {channel.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {channel.signals} signals captured
                            </p>
                          </div>
                          <div
                            className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                              channel.status === "active"
                                ? "bg-green-500/20 border-green-500/30 text-green-600 dark:text-green-400"
                                : "bg-amber-500/20 border-amber-500/30 text-amber-600 dark:text-amber-400"
                            }`}
                          >
                            {channel.status === "active" ? "Active" : "Paused"}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Win Rate
                            </p>
                            <p className="font-bold text-lg">
                              {channel.winRate}%
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              ROI
                            </p>
                            <p className="font-bold text-lg text-accent">
                              +{channel.roi}%
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Members
                            </p>
                            <p className="font-bold text-lg">{channel.users}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Status
                            </p>
                            <div className="flex gap-2">
                              <button className="px-2 py-1 text-xs bg-muted rounded hover:bg-primary/20 transition">
                                {channel.status === "active"
                                  ? "Pause"
                                  : "Resume"}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2 border-t border-border">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            Configure
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            Delete
                          </Button>
                          <Button size="sm" className="flex-1">
                            View Signals
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "explore" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Explore Channels</h1>
                  <p className="text-muted-foreground">
                    Discover and connect to more trading channels
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-3 text-muted-foreground"
                      size={18}
                    />
                    <input
                      type="text"
                      placeholder="Search channels by name, symbol, or provider..."
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="grid gap-4">
                    {[
                      {
                        name: "Crypto Signals Pro",
                        roi: 32.1,
                        users: 5203,
                        isConnected: false,
                      },
                      {
                        name: "Forex Daily",
                        roi: 15.8,
                        users: 2104,
                        isConnected: false,
                      },
                      {
                        name: "Commodities Experts",
                        roi: 22.5,
                        users: 1850,
                        isConnected: false,
                      },
                    ].map((channel, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition flex items-center justify-between"
                      >
                        <div>
                          <h3 className="font-semibold text-lg mb-2">
                            {channel.name}
                          </h3>
                          <div className="flex gap-4 text-sm text-muted-foreground">
                            <span>ROI: {channel.roi}%</span>
                            <span>{channel.users} members</span>
                          </div>
                        </div>
                        <Button>
                          {channel.isConnected ? "Connected" : "Connect"}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "affiliate" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Affiliate System</h1>
                  <p className="text-muted-foreground">
                    Earn 30% commission on every client you refer
                  </p>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="p-4 bg-card border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Total Referrals
                    </p>
                    <p className="text-3xl font-bold">
                      {affiliateStats.referrals}
                    </p>
                  </div>
                  <div className="p-4 bg-card border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Active Clients
                    </p>
                    <p className="text-3xl font-bold">
                      {affiliateStats.activeClients}
                    </p>
                  </div>
                  <div className="p-4 bg-card border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Monthly Commission
                    </p>
                    <p className="text-3xl font-bold text-accent">
                      ${affiliateStats.monthlyCommission.toFixed(2)}
                    </p>
                  </div>
                  <div className="p-4 bg-card border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Total Earnings
                    </p>
                    <p className="text-3xl font-bold text-accent">
                      ${affiliateStats.totalCommission.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Referral Link */}
                <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg space-y-4">
                  <h3 className="font-semibold text-lg">Your Referral Link</h3>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value="https://tradezone.io/ref/john-doe-12345"
                      readOnly
                      className="flex-1 px-4 py-2 border border-border rounded-lg bg-card font-mono text-sm"
                    />
                    <Button variant="outline">
                      <Copy size={18} />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Share this link with your network. Get 30% commission for
                    every new active subscriber.
                  </p>
                </div>

                {/* How it Works */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">How It Works</h3>
                  <div className="grid gap-4">
                    {[
                      {
                        title: "Share Your Link",
                        description:
                          "Share your unique referral link with friends and colleagues",
                      },
                      {
                        title: "They Sign Up",
                        description:
                          "New users sign up and choose any paid plan",
                      },
                      {
                        title: "Earn Commission",
                        description:
                          "Get 30% of their monthly subscription fee",
                      },
                      {
                        title: "Track Earnings",
                        description:
                          "Monitor referrals and earnings in real-time",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-card border border-border rounded-lg flex items-start gap-4"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// Check icon component
function Check({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
