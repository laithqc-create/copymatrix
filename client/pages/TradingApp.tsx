import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  Settings,
  Link as LinkIcon,
  Activity,
  TrendingUp,
  Copy,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Clock,
  Eye,
  EyeOff,
  Plus,
  ExternalLink,
} from "lucide-react";

export default function TradingApp() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("setup");
  const [showLicense, setShowLicense] = useState(false);
  const [telegramBotUsername] = useState("Copymatrixbot");
  const [telegramBotInfo, setTelegramBotInfo] = useState({
    connected: false,
    userId: user?.id || "123456789",
    username: user?.firstName || "User",
    connectedTime: new Date().toLocaleTimeString(),
  });

  // Generate Telegram deeplink for bot
  const getTelegramBotLink = () => {
    const token = `user_${user?.id}_${Date.now()}`;
    return `https://t.me/${telegramBotUsername}?start=${token}`;
  };

  const licenseKey = "TZ-PRO-2024-XXXXXXXXXXXX";

  const channels = [
    {
      id: 1,
      name: "Gold Signals",
      status: "monitoring",
      symbols: ["EURUSD", "GBPUSD", "USDJPY"],
      parseRules: "Custom",
      tp: "TP1, TP2",
    },
    {
      id: 2,
      name: "Crypto Pump",
      status: "monitoring",
      symbols: ["BTCUSD", "ETHUSD"],
      parseRules: "Default",
      tp: "All",
    },
  ];

  const tradingRules = {
    lotSize: "Auto (2% risk)",
    trailingStop: "Enabled - 5%",
    breakEven: "Enabled",
    riskPerTrade: "2%",
    profitPerTrade: "5%",
    dailyDrawdown: "100 USD",
    dailyProfit: "500 USD",
    partialClose: "30%",
    newsFilter: "Disabled",
  };

  const liveSignals = [
    {
      id: 1,
      channel: "Gold Signals",
      time: "14:23:45",
      signal: "BUY EURUSD",
      entry: 1.095,
      sl: 1.092,
      tp1: 1.098,
      tp2: 1.101,
      status: "Pending Order",
    },
    {
      id: 2,
      channel: "Crypto Pump",
      time: "14:22:10",
      signal: "SELL BTCUSD",
      entry: 42150,
      sl: 42350,
      tp1: 42000,
      tp2: 41800,
      status: "In Trade",
    },
    {
      id: 3,
      channel: "Gold Signals",
      time: "14:20:33",
      signal: "CLOSE GBPUSD",
      entry: 1.265,
      sl: null,
      tp1: null,
      tp2: 1.2695,
      status: "Closed",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
              TZ
            </div>
            <span className="font-bold text-lg hidden sm:inline">
              Trading App
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 border border-green-500/30 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              <span className="text-xs font-semibold text-green-700 dark:text-green-400">
                Connected
              </span>
            </div>
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border bg-card/50 min-h-screen overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Configuration */}
            <nav className="space-y-2">
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Configuration
              </div>
              <button
                onClick={() => setActiveTab("setup")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "setup"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <Settings size={18} />
                Setup
              </button>
              <button
                onClick={() => setActiveTab("channels")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "channels"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <LinkIcon size={18} />
                Channels
              </button>
              <button
                onClick={() => setActiveTab("rules")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "rules"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <TrendingUp size={18} />
                Trading Rules
              </button>
              <button
                onClick={() => setActiveTab("signals")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "signals"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <Activity size={18} />
                Live Signals
              </button>
            </nav>

            {/* Navigation */}
            <nav className="space-y-2">
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Navigation
              </div>
              <Link
                to="/trading"
                className="w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 hover:bg-muted"
              >
                <LinkIcon size={18} />
                Trading Tab
              </Link>
              <Link
                to="/explore"
                className="w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 hover:bg-muted"
              >
                <Activity size={18} />
                Explore
              </Link>
            </nav>

            {/* Status */}
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-600"></span>
                Application Status
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">License</span>
                  <span className="font-semibold text-green-600">✓ Valid</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Telegram</span>
                  <span className="font-semibold text-green-600">
                    ✓ Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">MT4/MT5</span>
                  <span className="font-semibold text-green-600">
                    ✓ Running
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-6xl mx-auto px-6 py-8">
            {activeTab === "setup" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Setup</h1>
                  <p className="text-muted-foreground">
                    Configure your license and Telegram connection
                  </p>
                </div>

                {/* License Key Section */}
                <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-600" />
                    License Key
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Your license key is auto-verified and cannot be changed
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Active License
                      </label>
                      <div className="flex gap-3">
                        <div className="flex-1 px-4 py-3 bg-muted rounded-lg border border-border font-mono text-sm flex items-center cursor-pointer">
                          {showLicense ? licenseKey : "•".repeat(32)}
                        </div>
                        <button
                          onClick={() => setShowLicense(!showLicense)}
                          className="px-4 py-3 border border-border rounded-lg hover:bg-muted transition"
                        >
                          {showLicense ? (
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

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">
                          Status
                        </p>
                        <p className="font-semibold flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-600"></span>
                          Valid
                        </p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">
                          Expires
                        </p>
                        <p className="font-semibold">45 days</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">
                          Accounts
                        </p>
                        <p className="font-semibold">3 / Unlimited</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-sm">
                    <p className="text-green-700 dark:text-green-400 font-medium">
                      ✓ License is automatically verified on EA startup
                    </p>
                  </div>
                </div>

                {/* Telegram Connection */}
                <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <LinkIcon size={20} />
                    Telegram Connection
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Connect your Telegram account to start monitoring signal
                    channels. The bot will authenticate your user and allow you
                    to link channels.
                  </p>

                  {telegramBotInfo.connected ? (
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg space-y-3">
                      <p className="text-sm font-medium flex items-center gap-2">
                        <CheckCircle size={18} className="text-green-600" />
                        Connected User Information:
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            User ID:
                          </span>
                          <span className="font-mono font-semibold">
                            {telegramBotInfo.userId}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Username:
                          </span>
                          <span className="font-mono font-semibold">
                            @{telegramBotInfo.username}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Connected:
                          </span>
                          <span className="font-semibold text-green-600">
                            ✓ Active
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Time:</span>
                          <span className="font-mono text-xs">
                            {telegramBotInfo.connectedTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg space-y-3">
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                        Not connected yet
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Click the button below to start the Telegram bot and
                        connect your account.
                      </p>
                    </div>
                  )}

                  <a
                    href={getTelegramBotLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button className="w-full flex items-center justify-center gap-2">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.328-.373-.115l-6.869 4.332-2.96-.924c-.643-.204-.658-.643.136-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                      </svg>
                      Open Telegram Bot @{telegramBotUsername}
                      <ExternalLink size={16} />
                    </Button>
                  </a>

                  <div className="p-4 bg-muted rounded-lg text-sm space-y-2">
                    <p className="font-medium">How to Connect:</p>
                    <ol className="space-y-1 ml-4 list-decimal text-muted-foreground">
                      <li>Click the button above to open Telegram bot</li>
                      <li>Click /start or Start button in the bot</li>
                      <li>The bot authenticates your account</li>
                      <li>Return here and add your signal channels</li>
                      <li>Monitor signals in real-time</li>
                    </ol>
                  </div>
                </div>

                {/* Application Status */}
                <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Activity size={20} />
                    Application Status
                  </h3>

                  <div className="space-y-3">
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-semibold">EA Running</p>
                        <p className="text-sm text-muted-foreground">
                          Connected to MT5 Platform
                        </p>
                      </div>
                      <div className="w-3 h-3 rounded-full bg-green-600"></div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-semibold">License Valid</p>
                        <p className="text-sm text-muted-foreground">
                          Valid until Feb 2025
                        </p>
                      </div>
                      <div className="w-3 h-3 rounded-full bg-green-600"></div>
                    </div>

                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Telegram Connected</p>
                        <p className="text-sm text-muted-foreground">
                          2 channels monitored
                        </p>
                      </div>
                      <div className="w-3 h-3 rounded-full bg-green-600"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "channels" && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Channels</h1>
                    <p className="text-muted-foreground">
                      Manage and configure your connected Telegram channels
                    </p>
                  </div>
                  <Button className="flex items-center gap-2">
                    <Plus size={18} />
                    Add Channel
                  </Button>
                </div>

                <div className="space-y-4">
                  {channels.map((channel) => (
                    <div
                      key={channel.id}
                      className="p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition space-y-4"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{channel.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Status:{" "}
                            {channel.status === "monitoring"
                              ? "🟢 Monitoring"
                              : "⏸ Paused"}
                          </p>
                        </div>
                        <button className="p-2 hover:bg-muted rounded-lg transition">
                          <MoreVertical size={20} />
                        </button>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Symbols
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {channel.symbols.map((sym) => (
                              <span
                                key={sym}
                                className="px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded"
                              >
                                {sym}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Parsing Rules
                          </p>
                          <p className="font-semibold">{channel.parseRules}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Take Profit Levels
                          </p>
                          <p className="font-semibold">{channel.tp}</p>
                        </div>
                        <div className="flex gap-2 justify-end">
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                          <Button variant="outline" size="sm">
                            {channel.status === "monitoring"
                              ? "Pause"
                              : "Resume"}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "rules" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Trading Rules</h1>
                  <p className="text-muted-foreground">
                    Configure automated trading parameters and risk management
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Lot Sizing */}
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="font-bold text-lg">Lot Sizing</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Mode
                        </label>
                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary">
                          <option>Auto (Risk Based)</option>
                          <option>Manual Fixed</option>
                          <option>Percent of Equity</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Risk Percentage
                        </label>
                        <input
                          type="number"
                          value="2"
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Risk Management */}
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="font-bold text-lg">Risk Management</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-4 h-4 rounded border-border"
                          />
                          <span className="text-sm font-medium">
                            Trailing Stop Loss
                          </span>
                        </label>
                        <input
                          type="number"
                          value="5"
                          className="w-full mt-2 px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                          placeholder="Percentage %"
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-4 h-4 rounded border-border"
                          />
                          <span className="text-sm font-medium">
                            Break Even
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Daily Limits */}
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="font-bold text-lg">Daily Limits</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Daily Drawdown Max
                        </label>
                        <input
                          type="number"
                          value="100"
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="USD"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Daily Profit Target
                        </label>
                        <input
                          type="number"
                          value="500"
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="USD"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Advanced Settings */}
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="font-bold text-lg">Advanced</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Partial Close (%)
                        </label>
                        <input
                          type="number"
                          value="30"
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-border"
                          />
                          <span className="text-sm font-medium">
                            News Filter (Premium)
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="w-full md:w-auto">Save Rules</Button>
              </div>
            )}

            {activeTab === "signals" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Live Signals</h1>
                  <p className="text-muted-foreground">
                    Real-time signals from your connected channels
                  </p>
                </div>

                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-600 animate-pulse"></div>
                  <p className="text-sm font-medium text-green-700 dark:text-green-400">
                    Monitoring {channels.length} channels • Last updated 5
                    seconds ago
                  </p>
                </div>

                <div className="space-y-4">
                  {liveSignals.map((signal) => (
                    <div
                      key={signal.id}
                      className="p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition space-y-4"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold">{signal.signal}</h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <Clock size={14} />
                            {signal.time} • {signal.channel}
                          </p>
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            signal.status === "Pending Order"
                              ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                              : signal.status === "In Trade"
                                ? "bg-green-500/20 text-green-700 dark:text-green-400"
                                : "bg-gray-500/20 text-gray-700 dark:text-gray-400"
                          }`}
                        >
                          {signal.status}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4 border-b border-border">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Entry
                          </p>
                          <p className="font-mono font-bold">{signal.entry}</p>
                        </div>
                        {signal.sl && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Stop Loss
                            </p>
                            <p className="font-mono font-bold text-red-600">
                              {signal.sl}
                            </p>
                          </div>
                        )}
                        {signal.tp1 && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              TP1
                            </p>
                            <p className="font-mono font-bold text-green-600">
                              {signal.tp1}
                            </p>
                          </div>
                        )}
                        {signal.tp2 && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              TP2
                            </p>
                            <p className="font-mono font-bold text-green-600">
                              {signal.tp2}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {signal.status === "In Trade" && (
                          <>
                            <Button size="sm" variant="outline">
                              Modify SL
                            </Button>
                            <Button size="sm" variant="outline">
                              Close Partial
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive"
                            >
                              Close All
                            </Button>
                          </>
                        )}
                        {signal.status === "Pending Order" && (
                          <>
                            <Button size="sm">Execute</Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive"
                            >
                              Cancel
                            </Button>
                          </>
                        )}
                        {signal.status === "Closed" && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle size={16} className="text-green-600" />
                            Order Closed
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
