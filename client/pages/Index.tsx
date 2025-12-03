import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  Zap,
  Shield,
  Users,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Index() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const pricingPlans = [
    {
      name: "Free",
      price: "Free",
      description: "Perfect for getting started with IB partnership",
      features: [
        "License key for EA connection",
        "1 Telegram channel integration",
        "Basic signal copying",
        "Up to 5 live accounts",
        "Community support",
      ],
      cta: "Get Started",
      highlighted: false,
      restricted: true,
    },
    {
      name: "Professional",
      price: "$29",
      billing: "/month",
      trial: "14 days free",
      description: "For active traders",
      features: [
        "License key for EA connection",
        "Unlimited Telegram channels",
        "Advanced parsing rules",
        "Multi-language AI support",
        "Unlimited live accounts",
        "Trading rules configuration",
        "News filter control",
        "Priority support",
        "Affiliate system (30% commission)",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For signal providers and bulk operations",
      features: [
        "Everything in Professional",
        "Custom API access",
        "Bulk client management",
        "Sub-IB partnership program",
        "White-label options",
        "Dedicated account manager",
        "Custom integration support",
        "Volume discounts",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-b from-background to-muted text-foreground">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  TZ
                </div>
                <span className="font-bold text-lg hidden sm:inline">
                  TradeZone
                </span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#features"
                  className="text-sm hover:text-primary transition"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-sm hover:text-primary transition"
                >
                  Pricing
                </a>
                <a
                  href="#how-it-works"
                  className="text-sm hover:text-primary transition"
                >
                  How It Works
                </a>
                <a
                  href="#faq"
                  className="text-sm hover:text-primary transition"
                >
                  FAQ
                </a>
              </div>

              {/* Right side */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="p-2 rounded-lg hover:bg-muted transition"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="hidden sm:flex gap-2">
                  <Link to="/signin">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button size="sm">
                      Get Started
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                </div>

                {/* Mobile menu button */}
                <button
                  className="md:hidden p-2"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
              <div className="md:hidden pb-4 border-t border-border space-y-3">
                <a
                  href="#features"
                  className="block text-sm hover:text-primary py-2"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="block text-sm hover:text-primary py-2"
                >
                  Pricing
                </a>
                <a
                  href="#how-it-works"
                  className="block text-sm hover:text-primary py-2"
                >
                  How It Works
                </a>
                <a
                  href="#faq"
                  className="block text-sm hover:text-primary py-2"
                >
                  FAQ
                </a>
                <div className="pt-2 border-t border-border flex flex-col gap-2">
                  <Link to="/signin" className="w-full">
                    <Button variant="ghost" size="sm" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup" className="w-full">
                    <Button size="sm" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-3 py-1 bg-accent/20 border border-accent rounded-full text-sm font-medium text-accent">
                  🚀 The Future of Trading Automation
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                  Copy Trading Signals Automatically
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Transform Telegram signals into live trades on MT4/MT5
                  instantly. Our cloud-based system eliminates manual execution
                  and human error.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link to="/signup" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full">
                      Start Free Trial (14 days)
                      <ArrowRight size={18} className="ml-2" />
                    </Button>
                  </Link>
                  <button className="px-6 py-3 border border-border rounded-lg hover:bg-muted transition font-medium">
                    Watch Demo
                  </button>
                </div>
              </div>

              {/* Animated hero graphic */}
              <div className="relative h-80 sm:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-3xl animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-border overflow-hidden h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    {/* Animated Trading Icon */}
                    <div className="flex justify-center gap-4">
                      <div className="relative w-16 h-16">
                        <TrendingUp
                          className="absolute inset-0 text-primary animate-bounce"
                          size={64}
                        />
                      </div>
                      <div className="flex items-center text-3xl">→</div>
                      <div className="relative w-16 h-16">
                        <Zap
                          className="absolute inset-0 text-accent animate-pulse"
                          size={64}
                        />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium">
                      Signals → Automated Trades
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="py-20 sm:py-32 border-t border-border bg-card/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Powerful Features
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Everything you need to automate trading signal execution across
                multiple accounts
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <TrendingUp size={32} className="text-primary" />,
                  title: "Multi-Channel Integration",
                  description:
                    "Connect unlimited Telegram channels and automatically detect trading signals with AI-powered parsing",
                },
                {
                  icon: <Zap size={32} className="text-accent" />,
                  title: "Instant Execution",
                  description:
                    "Real-time signal detection and automatic order placement on MT4/MT5 with sub-second latency",
                },
                {
                  icon: <Shield size={32} className="text-green-500" />,
                  title: "Risk Management",
                  description:
                    "Advanced stop-loss, take-profit, trailing stops, and drawdown controls to protect your capital",
                },
                {
                  icon: <Users size={32} className="text-blue-500" />,
                  title: "Partner Program",
                  description:
                    "Become a sub-IB and earn 30% commission on every client you bring to the platform",
                },
                {
                  icon: <Shield size={32} className="text-purple-500" />,
                  title: "Multi-Language Support",
                  description:
                    "AI-powered parsing supports English, Arabic, and any language with advanced grammar recognition",
                },
                {
                  icon: <TrendingUp size={32} className="text-orange-500" />,
                  title: "Live Performance Tracking",
                  description:
                    "Monitor channel performance metrics, signal accuracy, and ROI in real-time",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-border rounded-lg hover:border-primary transition group cursor-pointer"
                >
                  <div className="mb-4 p-3 bg-muted rounded-lg inline-block group-hover:bg-primary/10 transition">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 sm:py-32 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Simple, Transparent Pricing
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Choose the plan that's right for you. All plans include 14-day
                free trial.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-lg border transition-all ${
                    plan.highlighted
                      ? "border-primary bg-gradient-to-b from-primary/10 to-background scale-105 md:scale-110 shadow-2xl"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                      MOST POPULAR
                    </div>
                  )}
                  <div className="p-8 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <p className="text-muted-foreground text-sm">
                        {plan.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        {plan.billing && (
                          <span className="text-muted-foreground text-sm">
                            {plan.billing}
                          </span>
                        )}
                      </div>
                      {plan.trial && (
                        <p className="text-sm text-accent font-medium">
                          {plan.trial}
                        </p>
                      )}
                      {plan.restricted && (
                        <p className="text-sm text-muted-foreground italic">
                          *IB partnership required
                        </p>
                      )}
                    </div>

                    <Link to="/signup" className="w-full">
                      <Button
                        className="w-full"
                        variant={plan.highlighted ? "default" : "outline"}
                      >
                        {plan.cta}
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </Link>

                    <div className="space-y-3 pt-4">
                      {plan.features.map((feature, featureIdx) => (
                        <div
                          key={featureIdx}
                          className="flex items-start gap-3"
                        >
                          <Check
                            size={18}
                            className="text-green-500 flex-shrink-0 mt-0.5"
                          />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-20 sm:py-32 border-t border-border bg-card/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Get started in 4 simple steps
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Sign Up",
                  description:
                    "Create your account and choose a plan that fits your needs",
                },
                {
                  step: "2",
                  title: "Connect Telegram",
                  description:
                    "Link your Telegram channels using our bot with one click",
                },
                {
                  step: "3",
                  title: "Configure Rules",
                  description:
                    "Set parsing rules, symbols, lot size, and risk management settings",
                },
                {
                  step: "4",
                  title: "Start Trading",
                  description:
                    "Signals are instantly converted to trades on your MT4/MT5 accounts",
                },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-6 -right-3 text-primary font-bold text-2xl">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 sm:py-32 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "What are the system requirements?",
                  a: "You need a VPS to host the EA and your MT4/MT5 accounts. Our cloud-based trading engine handles signal processing automatically.",
                },
                {
                  q: "Can I use multiple Telegram channels?",
                  a: "Yes, all plans support unlimited Telegram channel integration with individual configuration for each channel.",
                },
                {
                  q: "How accurate is the signal parsing?",
                  a: "Our AI-powered system uses advanced NLP to detect trading signals with 95%+ accuracy, supporting multiple languages and writing styles.",
                },
                {
                  q: "What is the affiliate program?",
                  a: "Earn 30% commission on every client you refer. Signal providers can become sub-IBs with even better terms.",
                },
                {
                  q: "Is there a free trial?",
                  a: "Yes, all paid plans include a 14-day free trial. Free plan is available for IB partnership members.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="border border-border rounded-lg p-6 hover:border-primary/50 transition cursor-pointer group"
                >
                  <h3 className="font-semibold text-lg group-hover:text-primary transition mb-2">
                    {item.q}
                  </h3>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-32 border-t border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to Automate Your Trading?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of traders who have eliminated manual execution
              errors and saved countless hours
            </p>
            <Link to="/signup">
              <Button size="lg">
                Get Started Free
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-card/50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-lg"></div>
                  <span className="font-bold">TradeZone</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Automated trading signals for the modern trader.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="#features"
                      className="hover:text-foreground transition"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="hover:text-foreground transition"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#how-it-works"
                      className="hover:text-foreground transition"
                    >
                      How It Works
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <button className="hover:text-foreground transition">
                      About
                    </button>
                  </li>
                  <li>
                    <button className="hover:text-foreground transition">
                      Contact
                    </button>
                  </li>
                  <li>
                    <button className="hover:text-foreground transition">
                      Blog
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <button className="hover:text-foreground transition">
                      Terms
                    </button>
                  </li>
                  <li>
                    <button className="hover:text-foreground transition">
                      Privacy
                    </button>
                  </li>
                  <li>
                    <button className="hover:text-foreground transition">
                      Disclaimer
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
              <p className="text-sm text-muted-foreground">
                © 2024 TradeZone. All rights reserved.
              </p>
              <div className="flex gap-4 mt-4 sm:mt-0">
                <button className="text-muted-foreground hover:text-foreground transition">
                  Twitter
                </button>
                <button className="text-muted-foreground hover:text-foreground transition">
                  Discord
                </button>
                <button className="text-muted-foreground hover:text-foreground transition">
                  LinkedIn
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
