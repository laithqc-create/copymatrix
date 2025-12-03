import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Moon, Sun, ArrowRight } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  onDarkModeToggle?: () => void;
  showAuthButtons?: boolean;
  userProfile?: {
    name: string;
    email: string;
    initials: string;
  };
  onProfileClick?: (option: string) => void;
}

export function Navbar({
  isDark,
  onDarkModeToggle,
  showAuthButtons = false,
  userProfile,
  onProfileClick,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
              TZ
            </div>
            <span className="font-bold text-lg hidden sm:inline">
              TradeZone
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {showAuthButtons ? (
              <>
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
              </>
            ) : null}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {onDarkModeToggle && (
              <button
                onClick={onDarkModeToggle}
                className="p-2 rounded-lg hover:bg-muted transition"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {userProfile ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-semibold hover:opacity-90 transition"
                >
                  {userProfile.initials}
                </button>

                {showProfileMenu && onProfileClick && (
                  <div className="absolute right-0 top-12 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b border-border">
                      <p className="font-semibold text-sm">
                        {userProfile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {userProfile.email}
                      </p>
                    </div>
                    <div className="p-2 space-y-2">
                      <button
                        onClick={() => onProfileClick("profile")}
                        className="w-full text-left px-4 py-2 rounded hover:bg-muted transition text-sm"
                      >
                        Profile Settings
                      </button>
                      <button
                        onClick={() => onProfileClick("billing")}
                        className="w-full text-left px-4 py-2 rounded hover:bg-muted transition text-sm"
                      >
                        Billing
                      </button>
                      <button
                        onClick={() => onProfileClick("signout")}
                        className="w-full text-left px-4 py-2 rounded hover:bg-muted transition text-sm text-destructive"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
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
            )}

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
        {isMenuOpen && showAuthButtons && (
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
            <a href="#faq" className="block text-sm hover:text-primary py-2">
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
  );
}
