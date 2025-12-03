import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  Loader2,
  CheckCircle,
  AlertCircle,
  Plus,
  Pause,
  Play,
  Trash2,
} from "lucide-react";

interface Channel {
  id: string;
  name: string;
  username: string;
  members: number;
  status: "active" | "paused";
}

export default function Trading() {
  const { user } = useAuth();
  const [step, setStep] = useState<"phone" | "otp" | "channels" | "connected">(
    "phone",
  );
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [monitoredChannels, setMonitoredChannels] = useState<Channel[]>([]);

  const handleSendOTP = async () => {
    if (!phone.trim()) {
      setError("Please enter a phone number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/telegram/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, userId: user?.id }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setStep("otp");
    } catch (err: any) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim()) {
      setError("Please enter OTP");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/telegram/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp, userId: user?.id }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Invalid OTP");
      }

      // Load channels
      setChannels(data.channels || []);
      setStep("channels");
    } catch (err: any) {
      setError(err.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleAddChannels = async () => {
    if (selectedChannels.length === 0) {
      setError("Please select at least one channel");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/telegram/add-channels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          channels: selectedChannels,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to add channels");
      }

      const addedChannels = channels.filter((c) =>
        selectedChannels.includes(c.id),
      );
      setMonitoredChannels(addedChannels);
      setStep("connected");
    } catch (err: any) {
      setError(err.message || "Failed to add channels");
    } finally {
      setLoading(false);
    }
  };

  const toggleChannel = (channelId: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channelId)
        ? prev.filter((id) => id !== channelId)
        : [...prev, channelId],
    );
  };

  const toggleMonitoredChannel = async (
    channelId: string,
    newStatus: "active" | "paused",
  ) => {
    try {
      const response = await fetch("/api/telegram/update-channel", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          channelId,
          status: newStatus,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMonitoredChannels((prev) =>
          prev.map((c) =>
            c.id === channelId ? { ...c, status: newStatus } : c,
          ),
        );
      }
    } catch (err) {
      setError("Failed to update channel");
    }
  };

  const removeChannel = async (channelId: string) => {
    try {
      const response = await fetch("/api/telegram/remove-channel", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          channelId,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMonitoredChannels((prev) => prev.filter((c) => c.id !== channelId));
      }
    } catch (err) {
      setError("Failed to remove channel");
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

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
            <AlertCircle
              size={20}
              className="text-red-600 flex-shrink-0 mt-0.5"
            />
            <div>
              <p className="font-semibold text-red-700 dark:text-red-400">
                Error
              </p>
              <p className="text-sm text-red-600 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}

        {/* Phone Step */}
        {step === "phone" && (
          <div className="bg-card border border-border rounded-lg p-8 space-y-6">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Phone size={32} className="text-blue-600" />
                </div>
              </div>
              <h2 className="text-3xl font-bold">Connect Telegram</h2>
              <p className="text-muted-foreground text-lg">
                Enter your phone number to login and access your channels
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-muted-foreground">
                    +
                  </span>
                  <input
                    type="tel"
                    placeholder="1234567890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Enter your Telegram account phone number (without + or spaces)
                </p>
              </div>

              <Button
                onClick={handleSendOTP}
                disabled={loading || !phone.trim()}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <MessageSquare size={18} />
                    Send OTP
                  </>
                )}
              </Button>
            </div>

            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm space-y-2">
              <p className="font-medium text-blue-700 dark:text-blue-400">
                How it works:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-blue-600 dark:text-blue-300 text-sm">
                <li>Enter your Telegram account phone number</li>
                <li>We'll send an OTP code to your Telegram app</li>
                <li>Enter the OTP to verify</li>
                <li>Select channels to monitor</li>
              </ol>
            </div>
          </div>
        )}

        {/* OTP Step */}
        {step === "otp" && (
          <div className="bg-card border border-border rounded-lg p-8 space-y-6">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                  <MessageSquare size={32} className="text-green-600" />
                </div>
              </div>
              <h2 className="text-3xl font-bold">Enter OTP</h2>
              <p className="text-muted-foreground text-lg">
                Check your Telegram app for the OTP code
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  OTP Code
                </label>
                <input
                  type="text"
                  placeholder="12345"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  maxLength={5}
                  className="w-full px-4 py-3 text-center text-2xl tracking-widest border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => {
                    setStep("phone");
                    setOtp("");
                  }}
                  variant="outline"
                  size="lg"
                >
                  Back
                </Button>
                <Button
                  onClick={handleVerifyOTP}
                  disabled={loading || otp.length !== 5}
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify OTP"
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Channels Selection Step */}
        {step === "channels" && (
          <div className="bg-card border border-border rounded-lg p-8 space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold">Select Channels</h2>
              <p className="text-muted-foreground text-lg">
                Choose which channels to monitor for trading signals
              </p>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {channels.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No channels found
                </div>
              ) : (
                channels.map((channel) => (
                  <label
                    key={channel.id}
                    className="flex items-center p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition"
                  >
                    <input
                      type="checkbox"
                      checked={selectedChannels.includes(channel.id)}
                      onChange={() => toggleChannel(channel.id)}
                      className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                    />
                    <div className="ml-4 flex-1">
                      <p className="font-semibold">{channel.name}</p>
                      <p className="text-sm text-muted-foreground">
                        @{channel.username} • {channel.members.toLocaleString()}{" "}
                        members
                      </p>
                    </div>
                  </label>
                ))
              )}
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 text-sm">
              <p className="text-amber-700 dark:text-amber-400">
                {selectedChannels.length} channel
                {selectedChannels.length !== 1 ? "s" : ""} selected
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => {
                  setStep("otp");
                  setSelectedChannels([]);
                }}
                variant="outline"
                size="lg"
              >
                Back
              </Button>
              <Button
                onClick={handleAddChannels}
                disabled={loading || selectedChannels.length === 0}
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Add Channels
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Connected Step */}
        {step === "connected" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-8 space-y-4 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
              </div>
              <h2 className="text-3xl font-bold">Connected!</h2>
              <p className="text-muted-foreground text-lg">
                Your Telegram account is now connected and monitoring{" "}
                {monitoredChannels.length} channel
                {monitoredChannels.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Monitored Channels */}
            {monitoredChannels.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-8 space-y-4">
                <h3 className="text-xl font-bold">Monitored Channels</h3>

                <div className="space-y-3">
                  {monitoredChannels.map((channel) => (
                    <div
                      key={channel.id}
                      className="p-4 border border-border rounded-lg flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <p className="font-semibold">{channel.name}</p>
                        <p className="text-sm text-muted-foreground">
                          @{channel.username}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            channel.status === "active"
                              ? "bg-green-600"
                              : "bg-amber-600"
                          }`}
                        />
                        <span className="text-xs font-semibold capitalize">
                          {channel.status}
                        </span>
                      </div>

                      <div className="flex gap-2 ml-4">
                        {channel.status === "active" ? (
                          <button
                            onClick={() =>
                              toggleMonitoredChannel(channel.id, "paused")
                            }
                            className="p-2 hover:bg-muted rounded transition"
                            title="Pause monitoring"
                          >
                            <Pause size={18} className="text-amber-600" />
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              toggleMonitoredChannel(channel.id, "active")
                            }
                            className="p-2 hover:bg-muted rounded transition"
                            title="Resume monitoring"
                          >
                            <Play size={18} className="text-green-600" />
                          </button>
                        )}
                        <button
                          onClick={() => removeChannel(channel.id)}
                          className="p-2 hover:bg-muted rounded transition"
                          title="Remove channel"
                        >
                          <Trash2 size={18} className="text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={() => {
                setStep("phone");
                setPhone("");
                setOtp("");
                setChannels([]);
                setSelectedChannels([]);
              }}
              className="w-full"
              size="lg"
            >
              Add More Channels
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
