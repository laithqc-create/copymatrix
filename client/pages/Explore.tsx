import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { ArrowLeft, Search, Users, Activity, Play, Plus } from "lucide-react";

interface Channel {
  id: string;
  name: string;
  username: string;
  owner: string;
  ownerEmail: string;
  members: number;
  status: "active" | "paused";
  totalSignals: number;
  winRate: number;
  roi: number;
}

export default function Explore() {
  const { user } = useAuth();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [filteredChannels, setFilteredChannels] = useState<Channel[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "roi" | "winrate" | "signals">(
    "roi",
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChannels();
  }, []);

  useEffect(() => {
    filterAndSortChannels();
  }, [channels, searchQuery, sortBy]);

  const loadChannels = async () => {
    try {
      const response = await fetch("/api/explore/channels", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setChannels(data.channels || []);
      }
    } catch (error) {
      console.error("Failed to load channels:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortChannels = () => {
    let filtered = channels.filter(
      (channel) =>
        channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        channel.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        channel.owner.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    // Sort
    switch (sortBy) {
      case "roi":
        filtered.sort((a, b) => b.roi - a.roi);
        break;
      case "winrate":
        filtered.sort((a, b) => b.winRate - a.winRate);
        break;
      case "signals":
        filtered.sort((a, b) => b.totalSignals - a.totalSignals);
        break;
      case "name":
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredChannels(filtered);
  };

  const addChannel = async (channelId: string) => {
    try {
      const response = await fetch("/api/explore/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          userId: user?.id,
          channelId,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Channel added to your monitored list!");
        loadChannels();
      }
    } catch (error) {
      console.error("Failed to add channel:", error);
    }
  };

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
            <Link to="/dashboard">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-3">Explore Channels</h1>
          <p className="text-xl text-muted-foreground">
            Discover and subscribe to trading signal channels from the community
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-3 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search channels, owners, or usernames..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Sort */}
          <div className="flex gap-3 flex-wrap">
            {(["roi", "winrate", "signals", "name"] as const).map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  sortBy === sort
                    ? "bg-primary text-white"
                    : "border border-border hover:bg-muted"
                }`}
              >
                {sort === "roi"
                  ? "Top ROI"
                  : sort === "winrate"
                    ? "Win Rate"
                    : sort === "signals"
                      ? "Most Signals"
                      : "A-Z"}
              </button>
            ))}
          </div>
        </div>

        {/* Channels Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading channels...</p>
          </div>
        ) : filteredChannels.length === 0 ? (
          <div className="text-center py-12 border border-border rounded-lg bg-muted/50">
            <Search size={48} className="mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-semibold">No channels found</p>
            <p className="text-muted-foreground">
              {searchQuery
                ? "Try adjusting your search"
                : "No channels available yet"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChannels.map((channel) => (
              <div
                key={channel.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition space-y-4"
              >
                {/* Channel Header */}
                <div>
                  <h3 className="text-lg font-bold">{channel.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    @{channel.username}
                  </p>
                </div>

                {/* Owner */}
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Owner</p>
                  <p className="font-semibold text-sm">{channel.owner}</p>
                  <p className="text-xs text-muted-foreground">
                    {channel.ownerEmail}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Activity size={14} />
                      Members
                    </p>
                    <p className="font-bold">
                      {(channel.members / 1000).toFixed(1)}K
                    </p>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Status</p>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          channel.status === "active"
                            ? "bg-green-600"
                            : "bg-amber-600"
                        }`}
                      />
                      <span className="text-sm font-semibold capitalize">
                        {channel.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Win Rate
                    </p>
                    <p className="font-bold text-green-600">
                      {channel.winRate.toFixed(1)}%
                    </p>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">ROI</p>
                    <p
                      className={`font-bold ${
                        channel.roi >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {channel.roi >= 0 ? "+" : ""}
                      {channel.roi.toFixed(1)}%
                    </p>
                  </div>
                </div>

                {/* Signals Count */}
                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-400 font-semibold">
                    📊 {channel.totalSignals.toLocaleString()} signals
                  </p>
                </div>

                {/* Add Button */}
                <Button
                  onClick={() => addChannel(channel.id)}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Subscribe
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Stats Summary */}
        {channels.length > 0 && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-card border border-border rounded-lg">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {channels.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Channels</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {(
                  channels.reduce((sum, c) => sum + c.winRate, 0) /
                  channels.length
                ).toFixed(1)}
                %
              </p>
              <p className="text-sm text-muted-foreground">Avg Win Rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                +
                {(
                  channels.reduce((sum, c) => sum + c.roi, 0) / channels.length
                ).toFixed(1)}
                %
              </p>
              <p className="text-sm text-muted-foreground">Avg ROI</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {channels
                  .reduce((sum, c) => sum + c.totalSignals, 0)
                  .toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Signals</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
