import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Users,
  AlertCircle,
  MessageSquare,
  Settings,
  TrendingUp,
  Ban,
  MoreVertical,
  Search,
  Filter,
  CheckCircle,
  Clock,
  User,
} from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showChannelMenu, setShowChannelMenu] = useState<number | null>(null);

  const stats = {
    totalUsers: 1_243,
    activeChannels: 28,
    totalSignals: 54_321,
    monthlyRevenue: 18_750.5,
  };

  const channels = [
    {
      id: 1,
      name: "Gold Signals",
      owner: "Ahmed Trading",
      users: 342,
      signals: 1245,
      roi: 18.9,
      status: "active",
      banned: false,
    },
    {
      id: 2,
      name: "Crypto Pump",
      owner: "Bitcoin Lab",
      users: 1203,
      signals: 3421,
      roi: 8.7,
      status: "active",
      banned: false,
    },
    {
      id: 3,
      name: "Forex Masters",
      owner: "FX Pro",
      users: 89,
      signals: 542,
      roi: 25.3,
      status: "active",
      banned: false,
    },
    {
      id: 4,
      name: "Pump & Dump Channel",
      owner: "Suspicious User",
      users: 234,
      signals: 156,
      roi: -45.2,
      status: "suspended",
      banned: true,
    },
  ];

  const tickets = [
    {
      id: "TKT-001",
      user: "John Doe",
      subject: "License key not working",
      status: "open",
      priority: "high",
      date: "2024-01-15",
    },
    {
      id: "TKT-002",
      user: "Sarah Smith",
      subject: "Telegram connection issues",
      status: "in-progress",
      priority: "medium",
      date: "2024-01-14",
    },
    {
      id: "TKT-003",
      user: "Mike Chen",
      subject: "Feature request: Multi-account support",
      status: "open",
      priority: "low",
      date: "2024-01-13",
    },
    {
      id: "TKT-004",
      user: "Lisa Wang",
      subject: "Billing issue",
      status: "resolved",
      priority: "high",
      date: "2024-01-12",
    },
  ];

  const plans = [
    {
      id: 1,
      name: "Free",
      price: "Free",
      users: 234,
      revenue: 0,
    },
    {
      id: 2,
      name: "Professional",
      price: "$29/month",
      users: 567,
      revenue: 16_443,
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Custom",
      users: 32,
      revenue: 2_307.5,
    },
  ];

  const signalProviders = [
    {
      id: 1,
      name: "Ahmed Trading",
      email: "ahmed@example.com",
      channels: 3,
      subscribers: 1_234,
      monthlyEarnings: 3_702.0,
      status: "active",
    },
    {
      id: 2,
      name: "Bitcoin Lab",
      email: "bitcoin@example.com",
      channels: 5,
      subscribers: 5_678,
      monthlyEarnings: 17_034.0,
      status: "active",
    },
    {
      id: 3,
      name: "FX Pro",
      email: "fx@example.com",
      channels: 1,
      subscribers: 234,
      monthlyEarnings: 702.0,
      status: "active",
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
              Admin Panel
            </span>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card/50 min-h-screen overflow-y-auto">
          <div className="p-6 space-y-4">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "overview"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <BarChart3 size={18} />
                Dashboard Overview
              </button>
              <button
                onClick={() => setActiveTab("channels")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "channels"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <AlertCircle size={18} />
                Connected Channels
              </button>
              <button
                onClick={() => setActiveTab("tickets")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "tickets"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <MessageSquare size={18} />
                Ticketing System
              </button>
              <button
                onClick={() => setActiveTab("pricing")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "pricing"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <TrendingUp size={18} />
                Pricing & Plans
              </button>
              <button
                onClick={() => setActiveTab("providers")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "providers"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <Users size={18} />
                Signal Providers
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === "settings"
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                <Settings size={18} />
                Affiliate Settings
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-6xl mx-auto px-6 py-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Dashboard Overview
                  </h1>
                  <p className="text-muted-foreground">
                    System-wide statistics and monitoring
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="p-6 bg-card border border-border rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Users size={16} />
                      Total Users
                    </p>
                    <p className="text-3xl font-bold">
                      {stats.totalUsers.toLocaleString()}
                    </p>
                    <p className="text-xs text-green-600">↑ 12% this month</p>
                  </div>
                  <div className="p-6 bg-card border border-border rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <AlertCircle size={16} />
                      Active Channels
                    </p>
                    <p className="text-3xl font-bold">{stats.activeChannels}</p>
                    <p className="text-xs text-green-600">
                      All systems operational
                    </p>
                  </div>
                  <div className="p-6 bg-card border border-border rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <TrendingUp size={16} />
                      Total Signals
                    </p>
                    <p className="text-3xl font-bold">
                      {stats.totalSignals.toLocaleString()}
                    </p>
                    <p className="text-xs text-green-600">+2,341 today</p>
                  </div>
                  <div className="p-6 bg-card border border-border rounded-lg space-y-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <TrendingUp size={16} />
                      Monthly Revenue
                    </p>
                    <p className="text-3xl font-bold">
                      ${stats.monthlyRevenue.toFixed(0)}
                    </p>
                    <p className="text-xs text-green-600">↑ 8% vs last month</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                  <h2 className="text-lg font-bold">Recent System Events</h2>
                  <div className="space-y-3">
                    {[
                      {
                        icon: CheckCircle,
                        text: "3 new signal providers registered",
                        time: "2 hours ago",
                        color: "text-green-600",
                      },
                      {
                        icon: Clock,
                        text: "System backup completed successfully",
                        time: "4 hours ago",
                        color: "text-blue-600",
                      },
                      {
                        icon: AlertCircle,
                        text: "Suspicious channel detected and reviewed",
                        time: "6 hours ago",
                        color: "text-amber-600",
                      },
                      {
                        icon: Users,
                        text: "45 new users signed up",
                        time: "8 hours ago",
                        color: "text-primary",
                      },
                    ].map((event, idx) => {
                      const Icon = event.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-3 pb-3 border-b border-border last:border-b-0 last:pb-0"
                        >
                          <Icon className={`${event.color}`} size={20} />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{event.text}</p>
                            <p className="text-xs text-muted-foreground">
                              {event.time}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "channels" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Connected Channels
                  </h1>
                  <p className="text-muted-foreground">
                    Manage and monitor all Telegram signal channels
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="relative flex-1 max-w-sm">
                      <Search
                        className="absolute left-3 top-3 text-muted-foreground"
                        size={18}
                      />
                      <input
                        type="text"
                        placeholder="Search channels..."
                        className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <Filter size={18} />
                      Filter
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {channels.map((channel) => (
                      <div
                        key={channel.id}
                        className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {channel.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Owner: {channel.owner}
                            </p>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() =>
                                setShowChannelMenu(
                                  showChannelMenu === channel.id
                                    ? null
                                    : channel.id,
                                )
                              }
                              className="p-2 hover:bg-muted rounded-lg transition"
                            >
                              <MoreVertical size={20} />
                            </button>

                            {showChannelMenu === channel.id && (
                              <div className="absolute right-0 top-10 w-40 bg-card border border-border rounded-lg shadow-lg z-50">
                                {!channel.banned ? (
                                  <button className="w-full text-left px-4 py-2 hover:bg-muted transition text-sm text-destructive flex items-center gap-2 rounded-t-lg">
                                    <Ban size={16} />
                                    Ban Channel
                                  </button>
                                ) : (
                                  <button className="w-full text-left px-4 py-2 hover:bg-muted transition text-sm flex items-center gap-2 rounded-t-lg">
                                    <CheckCircle size={16} />
                                    Unban Channel
                                  </button>
                                )}
                                <button className="w-full text-left px-4 py-2 hover:bg-muted transition text-sm flex items-center gap-2">
                                  <AlertCircle size={16} />
                                  View Details
                                </button>
                                <button className="w-full text-left px-4 py-2 hover:bg-muted transition text-sm flex items-center gap-2 rounded-b-lg">
                                  <MessageSquare size={16} />
                                  Contact Owner
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-5 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Users
                            </p>
                            <p className="font-bold">
                              {channel.users.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Signals
                            </p>
                            <p className="font-bold">
                              {channel.signals.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              ROI
                            </p>
                            <p
                              className={`font-bold ${channel.roi > 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {channel.roi > 0 ? "+" : ""}
                              {channel.roi}%
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Status
                            </p>
                            <div
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
                                channel.status === "active"
                                  ? "bg-green-500/20 text-green-700 dark:text-green-400"
                                  : "bg-red-500/20 text-red-700 dark:text-red-400"
                              }`}
                            >
                              <span className="w-2 h-2 rounded-full bg-current"></span>
                              {channel.status === "active"
                                ? "Active"
                                : "Suspended"}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">
                              Action
                            </p>
                            {channel.banned ? (
                              <span className="text-xs font-semibold text-destructive">
                                BANNED
                              </span>
                            ) : (
                              <button className="text-xs font-semibold text-primary hover:underline">
                                Review
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "tickets" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Support Tickets</h1>
                  <p className="text-muted-foreground">
                    Manage customer support requests
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Open", count: 12, color: "text-blue-600" },
                      {
                        label: "In Progress",
                        count: 5,
                        color: "text-amber-600",
                      },
                      {
                        label: "Resolved",
                        count: 156,
                        color: "text-green-600",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-card border border-border rounded-lg"
                      >
                        <p className="text-sm text-muted-foreground mb-2">
                          {item.label}
                        </p>
                        <p className={`text-3xl font-bold ${item.color}`}>
                          {item.count}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {tickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-sm font-mono font-semibold">
                                {ticket.id}
                              </span>
                              <h3 className="font-semibold">
                                {ticket.subject}
                              </h3>
                              <div
                                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  ticket.priority === "high"
                                    ? "bg-red-500/20 text-red-700 dark:text-red-400"
                                    : ticket.priority === "medium"
                                      ? "bg-amber-500/20 text-amber-700 dark:text-amber-400"
                                      : "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                                }`}
                              >
                                {ticket.priority.toUpperCase()}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {ticket.user} • {ticket.date}
                            </p>
                          </div>
                          <div
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              ticket.status === "open"
                                ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                                : ticket.status === "in-progress"
                                  ? "bg-amber-500/20 text-amber-700 dark:text-amber-400"
                                  : "bg-green-500/20 text-green-700 dark:text-green-400"
                            }`}
                          >
                            {ticket.status === "in-progress"
                              ? "In Progress"
                              : ticket.status.charAt(0).toUpperCase() +
                                ticket.status.slice(1)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "pricing" && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Pricing & Plans</h1>
                    <p className="text-muted-foreground">
                      Manage subscription plans and pricing
                    </p>
                  </div>
                  <Button>Create New Plan</Button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className="p-6 bg-card border border-border rounded-lg space-y-4"
                    >
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                        <p className="text-primary font-semibold">
                          {plan.price}
                        </p>
                      </div>

                      <div className="space-y-3 border-t border-b border-border py-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Active Users
                          </p>
                          <p className="text-2xl font-bold">{plan.users}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Monthly Revenue
                          </p>
                          <p className="text-2xl font-bold text-accent">
                            ${plan.revenue.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full">
                        Edit Plan
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "providers" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Signal Providers</h1>
                  <p className="text-muted-foreground">
                    Track providers and their performance
                  </p>
                </div>

                <div className="space-y-4">
                  {signalProviders.map((provider) => (
                    <div
                      key={provider.id}
                      className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-lg flex items-center gap-2">
                            <User size={18} />
                            {provider.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {provider.email}
                          </p>
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            provider.status === "active"
                              ? "bg-green-500/20 text-green-700 dark:text-green-400"
                              : "bg-red-500/20 text-red-700 dark:text-red-400"
                          }`}
                        >
                          {provider.status === "active" ? "Active" : "Inactive"}
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Channels
                          </p>
                          <p className="font-bold text-lg">
                            {provider.channels}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Subscribers
                          </p>
                          <p className="font-bold text-lg">
                            {provider.subscribers.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Monthly Earnings
                          </p>
                          <p className="font-bold text-lg text-accent">
                            ${provider.monthlyEarnings.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">
                            Action
                          </p>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Affiliate Settings
                  </h1>
                  <p className="text-muted-foreground">
                    Configure affiliate program parameters
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="text-lg font-bold">Commission Structure</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Standard Commission Rate (%)
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            type="number"
                            value="30"
                            className="px-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary w-24"
                          />
                          <p className="text-sm text-muted-foreground">
                            Paid to affiliates for each referral
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Premium Commission Rate (%)
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            type="number"
                            value="40"
                            className="px-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary w-24"
                          />
                          <p className="text-sm text-muted-foreground">
                            For high-volume affiliates
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-card border border-border rounded-lg space-y-4">
                    <h3 className="text-lg font-bold">Payout Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Minimum Payout Amount ($)
                        </label>
                        <input
                          type="number"
                          value="100"
                          className="w-full px-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Payout Frequency
                        </label>
                        <select className="w-full px-4 py-2 border border-border rounded-lg bg-card focus:outline-none focus:ring-2 focus:ring-primary">
                          <option>Monthly</option>
                          <option>Bi-weekly</option>
                          <option>Weekly</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <Button>Save Changes</Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
